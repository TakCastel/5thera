import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'L’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="Situation">
        <p>
          À une demi-journée au nord de la borne sept, un puits descend dans une ruine dwemer encore sous pression. Au
          fond, un atelier garde les plans d’un vaisseau conçu pour quitter Nirn et un fragment d’éthérium. L’expédition du
          Thalmor vient chercher les deux. Les PJ doivent comprendre les mécanismes, se servir et ressortir avant elle.
        </p>
      </BookSection>

      <ALire>
        <p>
          Le vent tombe d’un coup quand vous passez la crête. Sous vos semelles, la roche rend un son creux, et aucun
          oiseau ne se pose de ce côté. Au bord du puits, l’air qui monte est tiède et sent l’huile. Très loin en bas,
          quelque chose fredonne trois notes, s’arrête, puis recommence.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            <strong>L’Avance.</strong> À 2 ou plus, les PJ sont seuls et peuvent préparer leur sortie. À 1, des feux
            brûlent dans la vallée. À 0 ou moins, des cordes fraîches pendent déjà au bord du puits, et leurs
            propriétaires surveillent la crête. Laissez les PJ descendre : c’est ce qu’on attend d’eux.
          </li>
          <li>
            <strong>L’entrée.</strong> La grande porte, une arche dans la falaise, est condamnée de l’extérieur. Ceux
            qui n’ont pas appris le passage par le puits perdent une heure devant elle.
          </li>
          <li>
            <strong>Les avantages du scénario 5.</strong> La tige d’Odran donne +2 à un test sur un mécanisme, la notice
            de Celinne +2 à un test de Savoir. Les mules et les cordes de Salim évitent tout test de voyage.
          </li>
          <li>
            <strong>Les trois guides disparus.</strong> Le Thalmor les a envoyés en éclaireurs il y a neuf jours. Deux
            sont morts. Le troisième, Tamsin à Haltevoie ou Iddar à Sentinelle, est enfermé en bas.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="Le Bruit" label="Règle">
        <p>
          La ruine écoute. Le Bruit part de 0 et monte de 1 quand une énigme échoue, quand on force une porte ou quand un
          combat dure plus de deux tours. Une même salle ne l’augmente qu’une fois.
        </p>
        <ul>
          <li>
            <strong>À 1 :</strong> l’araignée de la salle du Veilleur est réveillée.
          </li>
          <li>
            <strong>À 2 :</strong> le centurion est debout à l’arrivée des PJ.
          </li>
          <li>
            <strong>À 3 :</strong> un second centurion se met en marche. On entend ses pas deux tours avant de le voir.
            Dites-le clairement : celui-là, on le fuit.
          </li>
        </ul>
      </RuleBox>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Le puits.</strong> Trente mètres d’échelons, dont un sur cinq tourne sous la main.
          </li>
          <li>
            <strong>Le Seuil.</strong> Cinq barres de métal au mur, et une bouche à vapeur à hauteur de visage.
          </li>
          <li>
            <strong>Le couloir des Lames.</strong> Des croix tracées à la craie sur le sol, jusqu’à la moitié.
          </li>
          <li>
            <strong>Le Carrefour.</strong> Un pupitre et trois portes à iris. Le bourdon y fait vibrer les dents.
          </li>
          <li>
            <strong>La salle du Veilleur.</strong> Un établi, un tabouret renversé, une pince posée au milieu d’un geste.
            Aucun ossement.
          </li>
          <li>
            <strong>La Garde.</strong> Trois cubes sur trois socles, devant une porte sans poignée.
          </li>
          <li>
            <strong>La galerie des Centurions.</strong> Six géants dans leurs niches, reliés au mur par des conduits.
          </li>
          <li>
            <strong>L’Atelier du Cœur.</strong> Une porte haute d’un mètre cinquante. Les centurions n’y passent pas.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="Des Dwemers si loin de Bordeciel ?" label="Canon">
        <p>
          Le clan Rourken s’est installé en Lenclume, et des ruines dwemers existent aussi à Hauteroche. Ce peuple
          travaillait le son autant que le métal, puis il a disparu d’un seul coup, sans laisser de corps. L’éthérium
          hors de Bordeciel et la ruine elle-même sont des inventions de campagne.
        </p>
      </RuleBox>

      <BookSection title="Scènes">
        <BookHeading>1. La corde de Yara</BookHeading>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> mène les PJ jusqu’au puits et refuse d’y descendre. La
          veille au soir, elle leur a montré Masser et Secunda, si proches qu’on aurait cru une seule lune : ce soir-là,
          dit-elle, les bêtes ne dorment pas. Placez ce détail, il servira au fond. Puis elle attache une corde bleue à
          l’anneau du puits.
        </p>
        <Replique de="Yara Stonepath">
          « Jusqu’à la crête, je réponds de vous. Une fois que ça bourdonne, c’est votre affaire. Regardez ma corde en
          remontant. Si elle est coupée, c’est moi qui l’ai coupée, et vous sortez par un autre côté. »
        </Replique>
        <p>
          Les PJ peuvent la payer pour qu’elle guette (une arme ou trente septims), ou la renvoyer à l’abri. Si elle
          guette, elle coupera la corde à l’arrivée des mercenaires. Si elle part, la corde restera intacte, et ne
          voudra rien dire.
        </p>

        <BookHeading>2. Le Seuil : trois notes et un silence</BookHeading>
        <p>
          Cinq barres sont fixées au mur, de la plus longue à la plus courte. Un motif se répète dans les murs. Jouez-le
          sur la table : un coup grave du poing, un tintement aigu sur un verre, un coup moyen du plat de la main. Puis
          deux respirations de silence.
        </p>
        <ul>
          <li>
            <strong>Solution.</strong> Frapper la barre la plus longue, la plus courte, celle du milieu, puis ne toucher
            à rien pendant deux respirations. La porte s’ouvre à la fin du silence.
          </li>
          <li>
            <strong>Indices.</strong> Ces trois barres brillent d’usure, les deux autres sont ternies. Un Savoir
            (Dwemers) DD 10 rappelle que chez eux un silence compte comme une note.
          </li>
          <li>
            <strong>Erreur.</strong> Une fausse note, ou une main impatiente pendant le silence, libère un jet de vapeur
            (2 dégâts au plus proche). Bruit +1.
          </li>
          <li>
            <strong>Sortie de secours.</strong> La grille de vapeur se dévisse (Crochetage DD 12) et donne sur le même
            couloir. Compter un quart d’heure et des mains brûlées : 1 dégât.
          </li>
        </ul>

        <BookHeading>3. Le couloir des Lames</BookHeading>
        <p>
          Seize rangées de dalles. À la première, un homme a laissé une craie. Des croix marquent la troisième, la
          sixième et la neuvième rangée. Son corps est couché sur la onzième, les jambes tranchées. Entre la huitième et
          la neuvième, une bande de cuivre traverse le sol.
        </p>
        <ul>
          <li>
            <strong>Solution.</strong> Chaque troisième rangée est piégée, et la bande de cuivre remet le compte à zéro.
            Il faut donc éviter la 3, la 6, la 11 et la 14. Le guide avait compris la règle, il a manqué la bande. Un
            groupe qui annonce le bon compte traverse sans test.
          </li>
          <li>
            <strong>Indices.</strong> Les dalles piégées dépassent d’un ongle et sonnent plus aigu (Perception DD 12).
            Les fentes des murs sont en face d’elles.
          </li>
          <li>
            <strong>Erreur.</strong> Des lames à hauteur de tibia : 1d8 dégâts, Bruit +1.
          </li>
          <li>
            <strong>Sortie de secours.</strong> Une trappe dans le mur contient le levier d’arrêt (Crochetage DD 12). Il
            peut aussi réarmer les lames. Un joueur malin s’en souviendra au moment de la fuite.
          </li>
        </ul>

        <BookHeading>4. Le Carrefour : frapper au bon moment</BookHeading>
        <p>
          Trois iris, trois marques : un point, un cercle vide, un cercle plein. Au centre, un pupitre dont la surface se
          frappe comme un tambour. Une vague est gravée sur le rebord, avec le point sur la pente qui monte, le cercle
          vide dans le creux et le cercle plein sur la crête. Le bourdon enfle, culmine, puis s’éteint toutes les dix
          secondes.
        </p>
        <p>
          <strong>Solution.</strong> Un seul coup, au moment du bourdon que montre la marque. À la table, levez puis
          baissez lentement la main et laissez un joueur frapper. Un seul iris reste ouvert à la fois.
        </p>
        <ul>
          <li>
            <strong>Point : la galerie d’entretien.</strong> On y rampe, sac poussé devant soi, jusqu’à une passerelle
            au-dessus des centurions. Elle évite la Garde. Un PJ en armure lourde doit la quitter pour passer.
          </li>
          <li>
            <strong>Cercle vide : la salle du Veilleur.</strong> Une impasse, avec une araignée, et Tamsin (ou Iddar).
          </li>
          <li>
            <strong>Cercle plein : la Garde.</strong> La voie large et debout, avec la porte aux trois cubes.
          </li>
        </ul>
        <p>
          <strong>Erreur.</strong> Le pupitre claque, Bruit +1, et il faut attendre le cycle suivant.{' '}
          <strong>Sortie de secours.</strong> Forcer un iris (Athlétisme DD 14, Bruit +1). Il restera ouvert derrière les
          PJ, pour eux et pour ceux qui les suivent.
        </p>

        <BookHeading>5. La salle du Veilleur</BookHeading>
        <p>
          L’araignée entretient la pièce et prend toute personne debout pour un intrus. Le guide vit depuis neuf jours
          sous l’établi, en léchant la condensation des tuyaux. On peut combattre la machine, ou entrer à quatre pattes
          et lentement, comme il le conseille par gestes : elle ne réagit pas. L’établi porte un abécédaire gravé qui
          traduit trois mots utiles à la Garde : pousser, porter, retenir.
        </p>
        <p>
          Sauvé, le guide montre l’arche : de l’intérieur, deux verrous suffisent à ouvrir la grande porte. Il est faible
          et il faut décider qui l’aide à marcher. Si les PJ le laissent sur place avec de l’eau et une promesse, il
          demande leurs noms.
        </p>

        <BookHeading>6. La Garde : trois cubes</BookHeading>
        <p>
          Le premier cube crache de la vapeur quand on le soulève. Le deuxième pèse le poids d’un homme. Le troisième
          attire les lames et les boucles de ceinture. Dans la porte, trois logements, un mot dwemer sous chacun. Le deuxième guide est mort devant celui du milieu, un cube fumant contre la poitrine : il s’était trompé de place.
        </p>
        <ul>
          <li>
            <strong>Solution.</strong> La vapeur dans « pousse », le lourd dans « porte », l’aimant dans « retient ».
          </li>
          <li>
            <strong>Indices.</strong> Même sans lire, on voit un tuyau au fond du premier logement, un pilier sous le
            deuxième et de la limaille collée dans le troisième. L’abécédaire ou un Savoir (Dwemers) DD 12 traduit les
            mots.
          </li>
          <li>
            <strong>Porter les cubes.</strong> Un tissu mouillé protège de la vapeur, sinon 2 dégâts. Le lourd se porte à
            deux. L’aimant se confie à quelqu’un sans métal, ou il arrache l’arme du porteur.
          </li>
          <li>
            <strong>Erreur.</strong> La porte recrache le cube : 1d6 dégâts à qui se tient devant, Bruit +1.
          </li>
          <li>
            <strong>Sortie de secours.</strong> Revenir au Carrefour et prendre le point, ou lever la porte à la barre
            (Athlétisme DD 15, Bruit +1).
          </li>
        </ul>

        <BookHeading>7. Le centurion</BookHeading>
        <p>
          À Bruit 0 ou 1, il dort. Il s’éveille si l’on court, si une lumière vive passe devant lui ou si le test de
          groupe échoue. Un lourd portail à contrepoids coupe la galerie en deux. Trois façons de passer :
        </p>
        <ul>
          <li>
            <strong>Se glisser</strong> (test de groupe, Furtivité DD 13).
          </li>
          <li>
            <strong>Couper son conduit</strong> au mur ou depuis la passerelle : une action et un test, il perd un tour.
            Chaque conduit ne sert qu’une fois, et il y en a trois.
          </li>
          <li>
            <strong>L’attirer sous le portail</strong> et lâcher la chaîne : 2d6 dégâts, et il reste coincé deux tours.
            La voie est alors coupée pour le retour.
          </li>
        </ul>

        <BookHeading>8. L’Atelier du Cœur</BookHeading>
        <ALire>
          <p>
            La porte basse s’ouvre avant que vous la touchiez. Sur des tréteaux repose une carcasse courbe comme une
            coque, assez longue pour quarante rameurs, sans mât ni quille. Au-dessus, trois sphères tournent au bout de
            bras de cuivre, une grande et deux petites. Une lumière bleue bat dans un berceau de métal, au rythme des
            trois notes.
          </p>
        </ALire>
        <p>
          La tablette du vaisseau éthernautique est serrée dans un cadre, sous les sphères. Le journal est ouvert à côté.
          Un PJ qui a le bon Savoir, ou la notice de Celinne, en déchiffre deux lignes sans test.
        </p>
        <Replique de="Le journal dwemer">
          « Départ quand les deux lunes n’en font qu’une. Un fragment ouvre la route. Pour porter la coque, il faut un
          cœur. »
        </Replique>
        <ul>
          <li>
            <strong>Solution.</strong> La grande sphère est Nirn. Il faut amener les deux lunes sur une même ligne,
            Secunda contre Masser, telles que Yara les a montrées. Le cadre s’ouvre et une aiguille se fixe sur un point
            de Masser.
          </li>
          <li>
            <strong>Indices.</strong> Le journal, le ciel de la veille, et deux butées usées au même endroit des rails.
            Un Khajiit, élevé avec les lunes, le voit tout de suite.
          </li>
          <li>
            <strong>Sortie de secours.</strong> Forcer le cadre (Crochetage DD 14). En cas d’échec, la tablette vient
            quand même, sans le coin qui porte la route. Le schéma céleste du scénario 11 comblera ce manque ; d’ici là, les calculs d’Irius Quill seront moins sûrs.
          </li>
        </ul>
        <p>
          <strong>Ce que les PJ apprennent.</strong> Les Dwemers préparaient un voyage dans le Vide avec des étapes, des
          rations et un port d’attache sur Masser. Rien ne dit s’ils sont partis. Le fragment du berceau est une clé, trop
          petit pour mouvoir un vaisseau. Il faudra trouver ailleurs une seconde source d’éthérium.
        </p>

        <BookHeading>9. Prendre le fragment</BookHeading>
        <p>
          Il est froid, il bourdonne dans la paume, et toute la ruine lui doit son énergie. Dites-le aux joueurs avant
          qu’ils tendent la main.
        </p>
        <ul>
          <li>
            <strong>Éteindre d’abord.</strong> Rejouer les trois notes sur les barres du berceau, à l’envers : milieu, courte, longue, silence. Le journal montre le motif et, au-dessous, le même retourné. Tout s’arrête, pièges compris. Les PJ peuvent dormir ici (une nuit sûre, Avance -1),
            et personne ne pourra plus retourner la ruine contre l’ennemi.
          </li>
          <li>
            <strong>Arracher et courir.</strong> Le Bruit passe à 3. Les pièges gardent leur pression jusqu’à l’aube. Le
            second centurion arrive par la galerie : une trappe de l’Atelier rejoint la passerelle, puis le Carrefour.
          </li>
          <li>
            <strong>Le laisser.</strong> Possible. L’expédition le prendra demain, et les PJ devront le lui reprendre au
            scénario suivant.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Descendre le puits',
            competence: 'Athlétisme',
            dd: 10,
            reussite: 'On repère les échelons qui tournent et on les signale aux autres.',
            echec: 'Chute retenue par la corde : 1d6 dégâts, et un objet du sac part au fond.'
          },
          {
            situation: 'Traverser les Lames sans avoir compris',
            competence: 'Athlétisme',
            dd: 14,
            reussite: 'Le PJ passe entre deux battements.',
            echec: '1d8 dégâts et Bruit +1. De 1 à 4 points, il est de l’autre côté ; au-delà, il est revenu au départ.'
          },
          {
            situation: 'Passer devant le centurion endormi',
            competence: 'Furtivité (test de groupe)',
            dd: 13,
            reussite: 'Sa tête pivote sur leur passage, puis revient à sa place.',
            echec: 'Il descend de sa niche. Les PJ qui ont réussi leur test agissent avant lui.'
          },
          {
            situation: 'Couper un conduit',
            competence: 'Crochetage ou Athlétisme',
            dd: 13,
            reussite: 'Le bras du centurion retombe : il perd son prochain tour.',
            echec: 'De 1 à 4 points, même effet, et la vapeur inflige 1d6 dégâts. Au-delà, le conduit tient bon.'
          },
          {
            situation: 'Comprendre la coque et les plans',
            competence: 'Savoir (Dwemers, ciel et étoiles)',
            dd: 13,
            reussite: 'Le PJ repère les deux berceaux du vaisseau, un petit et un énorme : +2 pour convaincre un savant à l’acte III.',
            echec: 'Il emporte les bonnes planches, en se trompant sur ce qu’elles montrent. Un savant devra le corriger.'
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
            note: 'Armure 1. Ne quitte pas la salle du Veilleur. On y récupère une fiole d’huile : +2 à un test sur un mécanisme.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, un second à Bruit 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Perd un tour quand on coupe son conduit. Ne passe ni la porte de l’Atelier, ni la galerie d’entretien.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Trois chemins remontent. Le puits, avec sa corde bleue, intacte ou coupée. La grande porte, que l’on ouvre de
          l’intérieur depuis le Carrefour si on a appris l’existence des verrous ou fouillé une heure. La ruine
          elle-même, où l’on peut attendre l’ennemi. Laissez les joueurs choisir, puis enchaînez sur le scénario 7.
        </p>
        <ul>
          <li>
            <strong>Tout est pris.</strong> Tablette, journal, fragment : ils ont une route, une clé et la certitude qu’il
            manque un cœur.
          </li>
          <li>
            <strong>La fuite a été trop rapide.</strong> S’ils n’ont sauvé qu’un objet, que ce soit le journal. Il suffit
            à ouvrir les portes de la Cité impériale.
          </li>
          <li>
            <strong>Les trois guides.</strong> Les PJ connaissent maintenant leur sort : le premier est mort sur les Lames, le deuxième devant la Garde, le troisième vit s’ils l’ont sorti de la salle du Veilleur. Un berger du col attend la réponse au bord du plateau. La vérité tient la promesse du scénario 5, même si tous sont morts. Un guide ramené vivant fait mieux : les gens du col ont une dette. Un mensonge ou un silence ferme le col derrière les PJ. L’effet est donné au scénario 7.
          </li>
        </ul>
        <p>
          <strong>À reporter sur votre feuille :</strong> l’Avance, l’état de la ruine (éteinte ou sous pression), les iris forcés, la route complète ou non, la réponse faite aux gens du col et ce que Yara a décidé. Chaque PJ gagne +1 dans une compétence utilisée avec enjeu. </p>
      </BookSection>
    </ScenarioPage>
  )
}
