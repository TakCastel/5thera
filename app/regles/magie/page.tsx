import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Magie' }

interface Sort {
  palier: string
  nom: string
  effet: string
}

const DESTRUCTION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Trait de feu, de givre ou de foudre', effet: 'Inflige 1d6 dégâts à une cible.' },
  { palier: 'Mineur', nom: 'Étincelle', effet: 'Enflamme à distance une torche, une mèche ou une flaque d’huile.' },
  { palier: 'Majeur', nom: 'Lance de glace', effet: 'Inflige 2d6 dégâts à une cible.' },
  { palier: 'Majeur', nom: 'Boule de feu', effet: 'Inflige 1d6 dégâts à toutes les créatures d’un groupe rassemblé, y compris les alliés qui s’y trouvent.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: 'Une succession d’éclairs inflige 4d6 dégâts à une cible. Le sort peut aussi détruire un pont, une porte ou une machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Mains guérisseuses', effet: 'Rend 1d6 points de Santé à une créature que le lanceur touche.' },
  { palier: 'Mineur', nom: 'Purge', effet: 'Neutralise un poison, ou une fièvre qui vient de se déclarer.' },
  { palier: 'Majeur', nom: 'Guérison profonde', effet: 'Rend à distance 2d6 points de Santé à une créature, ou 1d6 à tout le groupe.' },
  {
    palier: 'Majeur',
    nom: 'Cercle de protection',
    effet: 'Trace un cercle de lumière autour du lanceur. Les morts-vivants ne peuvent y entrer tant que le lanceur y reste et n’attaque pas.'
  },
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 points de Santé, à répartir librement entre les créatures qui entourent le lanceur.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Fait apparaître un son ou une lumière à l’endroit choisi, ce qui attire l’attention des personnes présentes.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'Étouffe les pas du groupe. Chaque personnage reçoit un bonus de +2 à son prochain jet de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Rend une personne invisible quelques instants, le temps de traverser une cour. L’effet cesse si elle attaque.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une personne cesse de se battre tant qu’elle n’est pas menacée. Un officier ou un chef ne s’interrompt que pendant un tour.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Met en fuite, ou apaise, une foule ou une troupe entière jusqu’à la fin de la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Fait apparaître une arme légère (1d6) dans la main du lanceur jusqu’à la fin de la scène. Elle s’emploie avec Combat au contact.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit part observer un lieu voisin, par exemple derrière une porte, et revient décrire ce qu’il a vu.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Une créature de feu, de glace ou de foudre combat pour le lanceur jusqu’à la fin du combat (voir « Combattre avec un atronach »).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Renvoie dans l’Oblivion une créature de puissance modérée qui en est issue.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle un être très puissant, ou le renvoie dans son monde. Un être appelé demande la raison de sa venue et exige un paiement.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Crée une lumière qui demeure une heure à l’endroit choisi.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace à distance un objet assez léger pour être porté d’une main, comme un trousseau de clés.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Durcit la peau du lanceur et retire 2 dégâts à chaque coup reçu, jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Permet au groupe de traverser à pied un lac ou une rivière.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Ouvre un passage dans un mur, change du fer en argent, ou arrête une chute.' }
]

function Sorts({ liste }: { liste: readonly Sort[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Palier</th>
            <th>Sort</th>
            <th>Effet</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((s) => (
            <tr key={s.nom}>
              <td>{s.palier}</td>
              <td>
                <strong>{s.nom}</strong>
              </td>
              <td>{s.effet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Magie</h1>

      <BookSection>
        <p>
          Selon les mages, la magie provient du soleil, une déchirure ouverte dans le ciel par le dieu Magnus lorsqu’il s’enfuit au commencement du monde. Cette énergie se répand depuis sur toutes choses, et ceux qui l’ont étudiée savent la façonner en sorts.
        </p>
        <p>
          La magie s’apprend dans une académie, dans un temple ou auprès d’un parent. Elle n’est pas réservée aux mages, et un soldat ou un voleur peut connaître quelques sorts.
        </p>
        <p>
          Elle se divise en cinq <strong>écoles</strong>, qui sont autant de compétences sur la fiche de votre personnage. La Destruction blesse, la Guérison soigne, l’Illusion trompe les sens, la Conjuration appelle des armes et des créatures, et l’Altération transforme la matière.
        </p>
      </BookSection>

      <BookSection title="Les sorts connus">
        <p>
          Les sorts sont répartis en trois <strong>paliers</strong> selon leur puissance : mineur, majeur et grand. Le bonus de votre personnage dans une école détermine les paliers auxquels il a accès. À partir de +1, il connaît tous les sorts mineurs et majeurs de cette école. À partir de +6, il connaît aussi les grands sorts. Avec un bonus de 0, il ne peut lancer aucun sort de l’école.
        </p>
        <p>
          Les sorts décrits dans ce chapitre sont des exemples. Vous pouvez en proposer d’autres, qui correspondent au domaine d’une école. Le maître du jeu (MJ) détermine alors l’école et le palier du sort en le comparant à ceux des tableaux.
        </p>
        <RuleBox label="Exemple" title="Un sort improvisé">
          <p>
            Un garde se tient sur des pavés mouillés, et Oriane souhaite geler la flaque sous ses bottes. Aucun tableau ne décrit cet effet. Le MJ décide qu’il s’agit d’un sort mineur de Destruction.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Chaque sort coûte des <strong>points de Magie</strong>. Leur maximum est égal à la somme de vos bonus dans les cinq écoles, plus 4. Un personnage qui a +4 en Altération et +2 en Illusion dispose ainsi de 10 points. Un personnage dont les cinq écoles sont à 0 n’en a aucun.
        </p>
        <p>Pour lancer un sort, suivez ces étapes.</p>
        <ol>
          <li>Dépensez les points de Magie indiqués pour son palier.</li>
          <li>Lancez 1d20, un dé à vingt faces, et ajoutez votre bonus dans l’école.</li>
          <li>Comparez le total au degré de difficulté, ou DD. S’il l’égale ou le dépasse, le sort produit son effet.</li>
        </ol>
        <p>
          Le tableau suivant indique le coût, le DD et la puissance de chaque palier. Son DD s’applique aux sorts qui n’infligent pas de dégâts et ne rendent pas de points de Santé. Les sorts d’attaque et de soin suivent les règles particulières décrites plus loin.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Palier</th>
                <th>Coût</th>
                <th>DD</th>
                <th>Puissance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mineur</td>
                <td>1</td>
                <td>10</td>
                <td>1d6, ou un effet utile de faible ampleur</td>
              </tr>
              <tr>
                <td>Majeur</td>
                <td>3</td>
                <td>15</td>
                <td>2d6 sur une cible, 1d6 sur tout un groupe, ou un effet important sur une personne</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>exige un bonus de +6 dans l’école</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, ou un effet important sur toutes les personnes présentes</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Les points de Magie sont dépensés même si le sort échoue. En combat, lancer un sort est une action. Un sort atteint toute cible visible, sauf si sa description exige de la toucher, et votre personnage peut le lancer avec une arme à la main.
        </p>
        <RuleBox label="Exemple" title="Éclairer une cave">
          <p>
            Oriane lance Lumière, un sort mineur d’Altération, dans une cave obscure. Elle dépense 1 point de Magie. Le dé donne 8, et son bonus de +4 porte le total à 12, contre un DD de 10. La cave s’éclaire pendant une heure.
          </p>
        </RuleBox>

        <BookHeading>Réussite avec complication</BookHeading>
        <p>
          Lorsqu’il manque de 1 à 4 points à un sort qui n’attaque personne, il produit son effet, mais le MJ y ajoute une complication mineure.
        </p>
        <RuleBox label="Exemple" title="Un apaisement trop étendu">
          <p>
            Un garde furieux charge le groupe, et Oriane lance Apaisement, un sort majeur de DD 15. Elle obtient 13. Le garde abaisse son épée, mais l’effet s’étend à Iszara, qui pose également son arme.
          </p>
        </RuleBox>

        <BookHeading>Les sorts d’attaque</BookHeading>
        <p>
          Le DD d’un sort qui inflige des dégâts est la <strong>Garde</strong> de la cible, c’est-à-dire la valeur à atteindre pour la toucher, comme pour une attaque à l’arme. Ce jet est strict : un seul point manquant suffit pour que le sort manque sa cible. Un 20 naturel, c’est-à-dire un dé qui affiche 20, inflige le maximum de dégâts.
        </p>
        <p>
          Un sort de zone, comme Boule de feu, vise tout un groupe. Effectuez un seul jet et comparez le total à la Garde de chaque cible.
        </p>
        <RuleBox label="Exemple" title="Un jet, deux cibles">
          <p>
            Oriane lance Boule de feu sur un soldat et un mage qui se tiennent côte à côte. Son total est de 12. Le soldat, dont la Garde est de 11, est touché. Le mage, dont la Garde est de 13, se met à l’abri.
          </p>
        </RuleBox>

        <BookHeading>Les sorts de soin</BookHeading>
        <p>
          Le DD d’un sort qui rend des points de Santé est toujours de 10, quel que soit son palier. Son coût reste celui du tableau. Votre personnage peut se soigner lui-même ou relever un compagnon tombé à 0 point de Santé.
        </p>
        <p>
          Aucun sort ne soigne les <strong>Blessures</strong>, les séquelles que laisse une chute à 0 point de Santé. Leur traitement exige une nuit sûre et figure dans <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <RuleBox label="Exemple" title="Relever un compagnon">
          <p>
            Dro’zhan est à 0 point de Santé. Oriane le touche et lance Mains guérisseuses pour 1 point de Magie. Elle obtient un total de 13, contre un DD de 10, puis 4 sur 1d6. Dro’zhan se relève avec 4 points de Santé.
          </p>
        </RuleBox>

        <BookHeading>Les cibles qui résistent</BookHeading>
        <p>
          Lorsqu’un adversaire peut résister au sort, comparez le DD du palier à 10 plus le bonus de la compétence avec laquelle il résiste. Le DD est la plus élevée de ces deux valeurs.
        </p>
        <RuleBox label="Exemple" title="Tromper un officier">
          <p>
            Oriane lance Bruit ou lueur pour éloigner un officier d’une porte. Le DD d’un sort mineur est de 10. L’officier résiste avec un bonus de +4, ce qui donne 14. Le DD est donc de 14.
          </p>
        </RuleBox>

        <BookHeading>Apaiser un officier ou un chef</BookHeading>
        <p>
          Le sort Apaisement ne suffit pas à neutraliser un meneur. Un officier ou un chef abaisse son arme pendant un seul tour, puis reprend le combat. Ses soldats continuent de se battre pendant ce temps. Ce répit permet par exemple de relever un blessé, de fermer une porte ou de poser une question.
        </p>

        <BookHeading>Lancer un sort en armure lourde</BookHeading>
        <p>
          Les sorts demandent des gestes précis. Un personnage qui porte une armure lourde et dont le bonus en Défense est de 0 subit un malus de -2 à tous ses sorts.
        </p>

        <BookHeading>Récupérer des points de Magie</BookHeading>
        <p>
          Un court repos, soit dix minutes au calme après un combat, rend 2 points de Magie. Une nuit sûre, passée avec un toit, un feu et un guetteur, les rend tous.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <p>
          Chaque école est présentée avec quelques sorts de chaque palier. Un effet qui dure « jusqu’à la fin de la scène » cesse lorsque le groupe change de lieu ou passe à une autre activité.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          La Destruction manipule le feu, le givre et la foudre pour blesser ou détruire. Les armées recrutent ses praticiens à prix d’or, tandis que les villageois redoutent leur présence près des granges.
        </p>
        <p>
          Les trois éléments infligent les mêmes dégâts, mais le MJ tient compte de leur nature dans ses descriptions. Le feu effraie les animaux et les foules, le givre ralentit ceux qu’il touche, et la foudre est particulièrement crainte des mages. Un loup brûlé peut ainsi reculer, et un soldat givré perdre du terrain dans une poursuite.
        </p>
        <Sorts liste={DESTRUCTION} />
        <BookHeading>Guérison</BookHeading>
        <p>
          La Guérison referme les plaies, combat les poisons et repousse les morts-vivants. Elle est surtout enseignée dans les temples, et les guérisseurs sont bien accueillis dans la plupart des villages.
        </p>
        <p>
          Ses sorts peuvent aussi blesser les morts-vivants. Effectuez un jet de Guérison dont le DD est la Garde de la cible. Un sort mineur lui inflige 2d6 dégâts et un sort majeur 3d6, soit 1d6 de plus que la puissance habituelle du palier.
        </p>
        <Sorts liste={GUERISON} />
        <RuleBox label="Exemple" title="Repousser un squelette">
          <p>
            Un squelette dont la Garde est de 12 barre l’escalier d’une crypte. Oriane dépense 1 point de Magie pour un sort mineur. Le dé donne 10, et son bonus de +4 en Guérison porte le total à 14. Elle lance 2d6 et inflige 9 dégâts.
          </p>
        </RuleBox>
        <BookHeading>Illusion</BookHeading>
        <p>
          L’Illusion altère les perceptions et les émotions. Elle sert à détourner l’attention d’un garde, à dissimuler une personne ou à calmer une foule. Ses praticiens inspirent la méfiance et passent volontiers pour des voleurs.
        </p>
        <p>
          Elle n’agit que sur les êtres pensants. Elle est donc sans effet sur les machines qui gardent les ruines anciennes.
        </p>
        <Sorts liste={ILLUSION} />
        <BookHeading>Conjuration</BookHeading>
        <p>
          La Conjuration appelle des armes et des créatures de l’Oblivion, le monde des Daedra, des êtres puissants comparables à des démons. Une arme ainsi appelée y retourne à la fin de la scène. Elle permet notamment d’être armé dans un lieu où les armes sont interdites.
        </p>
        <p>
          Un sort majeur de cette école permet aussi d’interroger un mort, ou de le relever pour lui donner des ordres. S’il combat, il suit les règles de l’atronach décrites plus bas. Cette pratique est considérée comme un sacrilège dans presque tout Tamriel, le continent où se déroule la campagne. Consultez les autres joueurs avant d’y recourir.
        </p>
        <Sorts liste={CONJURATION} />
        <RuleBox label="Règle" title="Combattre avec un atronach">
          <p>
            Un atronach est un géant de feu, de glace ou de foudre. Un sort majeur de Conjuration l’appelle jusqu’à la fin du combat. Un lanceur ne peut en diriger qu’un seul à la fois.
          </p>
          <p>
            Vous dirigez l’atronach, qui agit juste après votre personnage sans lui coûter d’action. Il a 8 points de Santé et inflige 1d6 dégâts. Il ajoute un bonus de +2 à ses jets, pour attaquer comme pour éviter un coup. Si le MJ a besoin de ces valeurs, sa Garde et son Attaque, le DD à atteindre pour éviter ses coups, sont de 12.
          </p>
        </RuleBox>
        <BookHeading>Altération</BookHeading>
        <p>
          L’Altération modifie les propriétés de la matière. Elle durcit la peau, déplace les objets et permet de marcher sur l’eau.
        </p>
        <p>
          Elle permettait autrefois de voler, et certains mages habitaient des tours dépourvues d’escaliers. L’Empire a interdit ces sorts il y a plus de deux cents ans, et presque plus personne ne les connaît. Votre personnage ne peut donc pas les lancer.
        </p>
        <Sorts liste={ALTERATION} />
        <RuleBox label="Règle" title="Peau de chêne et armure">
          <p>
            La protection de Peau de chêne ne s’ajoute pas à celle d’une armure : seule la meilleure des deux s’applique. Avec une armure légère, qui retire 1 dégât, le sort porte la réduction à 2 dégâts en tout. Un coup qui touche inflige toujours au moins 1 dégât.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Préparer une potion">
        <p>
          Tout personnage peut préparer une potion, même s’il ne connaît aucun sort. Il doit disposer des plantes nécessaires et d’une heure de calme, puis réussir un jet de Survie ou de Guérison DD 12.
        </p>
        <p>
          Choisissez avant le jet l’effet de la potion, qui rend soit 1d6 points de Santé, soit 3 points de Magie. En combat, la boire est une action. Aucune potion ne soigne les Blessures.
        </p>
        <RuleBox label="Exemple" title="Une potion préparée au campement">
          <p>
            Iszara prépare une potion de soin près d’un marais et obtient un total de 10. Il lui manque 2 points, ce qui constitue une réussite avec complication. La potion est efficace, mais la casserole du groupe en garde un goût amer qui gâtera le repas du lendemain.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Enchanter un objet">
        <p>
          Un objet enchanté tire son pouvoir d’une âme. Au moment où une créature meurt, un mage peut capturer son âme dans un cristal appelé <strong>pierre d’âme</strong>. L’enchantement transfère ensuite cette âme dans une arme, un vêtement ou un bijou, et le cristal tombe en poussière. L’usage d’âmes humaines est un sujet que les mages évitent d’aborder.
        </p>
        <p>
          La fabrication exige une pierre d’âme, un atelier et un mage qui pratique l’école correspondant à l’effet souhaité. Elle prend plusieurs jours et se déroule donc entre deux scénarios.
        </p>
        <p>
          Un objet enchanté donne en général un bonus de +1 dans une situation précise, comme des bottes qui facilitent l’escalade. Il peut aussi permettre de lancer un sort mineur une fois par jour, sans dépenser de points de Magie, comme une bague qui produit de la lumière.
        </p>
      </BookSection>
    </BookPage>
  )
}
