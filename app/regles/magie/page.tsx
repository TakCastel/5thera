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
  { palier: 'Mineur', nom: 'Trait de feu, de givre ou de foudre', effet: '1d6 dégâts à une cible.' },
  { palier: 'Mineur', nom: 'Étincelle', effet: 'Allume à distance une torche, une mèche ou une flaque d’huile.' },
  { palier: 'Majeur', nom: 'Lance de glace', effet: '2d6 dégâts à une cible.' },
  { palier: 'Majeur', nom: 'Boule de feu', effet: '1d6 dégâts à tous ceux qui se trouvent dans la zone, amis compris.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: '4d6 dégâts à une cible. Le sort peut aussi détruire un pont, une porte ou une machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Mains guérisseuses', effet: 'Rend 1d6 Santé à une personne que vous touchez.' },
  { palier: 'Mineur', nom: 'Purge', effet: 'Arrête un poison ou une fièvre récente.' },
  { palier: 'Majeur', nom: 'Guérison profonde', effet: 'Rend 2d6 Santé, ou 1d6 à tout le groupe.' },
  {
    palier: 'Majeur',
    nom: 'Cercle de protection',
    effet: 'Les morts-vivants n’entrent pas dans le cercle tant que vous y restez sans attaquer.'
  },
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 Santé, que vous répartissez comme vous voulez entre ceux qui vous entourent.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Attire l’attention à l’endroit de votre choix.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'Étouffe les pas du groupe : +2 à un test de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Une personne disparaît quelques instants, ou jusqu’à ce qu’elle attaque.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une cible cesse de se battre tant qu’on ne la menace pas.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Une foule ou une troupe entière fuit, ou se calme, pour toute la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Une arme légère (1d6) apparaît dans votre main jusqu’à la fin de la scène.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit va regarder derrière une porte et revient vous dire ce qu’il a vu.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Une créature faite de feu, de glace ou de foudre combat à vos côtés jusqu’à la fin du combat (voir plus bas).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Une créature invoquée de faible rang retourne d’où elle vient.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle ou bannit une entité puissante. Si vous l’appelez, elle voudra savoir pourquoi et demandera quelque chose en échange.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Une lumière stable reste où vous l’avez posée pendant une heure.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace un objet que vous pourriez porter d’une main.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Chaque coup reçu inflige 2 dégâts de moins jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Le groupe traverse un lac ou une rivière à pied.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Vous modifiez la matière, par exemple pour ouvrir un mur, arrêter une chute ou changer du fer en argent.' }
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
          À Tamriel, le continent où se passe l’histoire, la magie s’apprend, comme la menuiserie ou le violon. Certains l’étudient dans un collège, d’autres la tiennent d’une grand-mère. Elle se divise en cinq écoles, et dans les règles, chaque école est une compétence. Les sorts ont trois paliers, mineur, majeur et grand, du plus simple au plus puissant. Dès que vous avez un point dans une école, vous pouvez lancer ses sorts mineurs et tenter ses sorts majeurs. Les grands demandent au moins 6. À 0, vous n’en lancez aucun.
        </p>
        <p>
          Les listes de cette page sont des exemples et vous n’êtes pas obligé de vous y tenir. Décrivez l’effet que vous
          cherchez à obtenir, et le MJ vous dira de quel palier il relève.
        </p>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Vos points de Magie valent 4 + la somme de vos écoles. Pour lancer un sort, payez d’abord son coût, puis lancez 1d20
          + l’école concernée contre le DD du tableau. Le coût est perdu même si le sort échoue.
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
                <td>1d6, ou un petit effet utile</td>
              </tr>
              <tr>
                <td>Majeur</td>
                <td>3</td>
                <td>15</td>
                <td>2d6, 1d6 en zone, ou un effet qui change la situation d’un personnage</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>école à 6 ou plus</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, ou un effet qui change toute la scène</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Quand un sort sert à blesser quelqu’un, on oublie le DD du tableau et l’on vise la Garde de la cible. Pour un sort de
          zone, lancez une seule fois et comparez le total à la Garde de chacun. Soigner quelqu’un en plein combat se fait
          toujours contre DD 10, quel que soit le palier.
        </p>
        <p>
          Il arrive que la cible n’ait aucune envie de se laisser faire. Pour apaiser un officier en colère, par exemple,
          prenez le plus haut des deux nombres entre le DD du sort et 10 + la compétence de l’officier. Souvenez-vous aussi que
          l’armure lourde gêne les gestes. Si votre Défense est à 0, elle vous donne -2 à tous vos sorts.
        </p>
        <p>
          Un sort qui n’est pas offensif et que l’on rate de 1 à 4 points réussit avec un prix, comme n’importe quelle action.
          La lumière s’éteint plus tôt que prévu, tout le monde l’a vue depuis la vallée, ou l’apaisement touche aussi le
          guerrier du groupe, qui pose son arme et sourit bêtement.
        </p>
        <p>
          La Magie revient avec le repos. Vous récupérez 2 points quand vous soufflez dix minutes après un combat, et la
          totalité après une nuit sûre.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <BookHeading>Destruction</BookHeading>
        <p>
          C’est l’école que l’on enseigne aux soldats, parce que ses effets se comprennent tout de suite. Choisissez votre
          élément selon l’occasion. Le feu effraie les bêtes et les foules, le givre ralentit celui qu’il touche, et les mages
          redoutent particulièrement la foudre.
        </p>
        <Sorts liste={DESTRUCTION} />

        <BookHeading>Guérison</BookHeading>
        <p>
          Elle s’apprend le plus souvent dans un temple, et ceux qui la pratiquent sont bien accueillis partout, surtout par les armées. Elle peut aussi servir d’arme contre les morts-vivants, car la magie qui soigne les vivants les brûle. Vous visez alors la Garde du mort, et vous infligez les dégâts du palier (1d6 pour un sort mineur, 2d6 pour un majeur) avec 1d6 de plus.
        </p>
        <Sorts liste={GUERISON} />

        <BookHeading>Illusion</BookHeading>
        <p>
          Une illusion agit sur l’esprit de celui qui regarde et ne change rien au monde lui-même. Une machine dwemer n’a pas
          d’esprit, elle continuera donc sa ronde quoi que vous fassiez. Sur les gens, en revanche, l’école est redoutable, et
          c’est pour cela qu’ils se méfient des mages qui la pratiquent.
        </p>
        <Sorts liste={ILLUSION} />

        <BookHeading>Conjuration</BookHeading>
        <p>
          Le mage fait venir une arme ou un serviteur d’Oblivion, le monde où vivent les Daedra, et le renvoie quand il n’en a plus besoin. L’école comprend aussi l’art de relever les morts, qui est très mal vu dans presque toutes les provinces. Parlez-en avec les autres joueurs avant de vous en servir, car leurs personnages risquent de ne pas l’accepter.
        </p>
        <Sorts liste={CONJURATION} />

        <BookHeading>Altération</BookHeading>
        <p>
          Elle modifie les règles auxquelles obéit la matière. On peut durcir sa peau, déplacer un objet sans le toucher ou
          marcher sur un lac. Tout le monde demande un jour s’il est possible de voler. La lévitation a été interdite dans
          l’Empire à la fin de la Troisième Ère, et bien peu de mages savent encore s’en servir.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Règle" title="Jouer un atronach">
        <p>
          Un atronach a une Garde de 12, une Attaque de 12 et 8 points de Santé, et il inflige 1d6 dégâts. Il agit juste après
          vous, sans que cela vous coûte d’action. C’est vous qui lancez les dés pour lui, avec +2 pour attaquer comme pour se
          défendre. Vous ne pouvez en commander qu’un à la fois.
        </p>
      </RuleBox>

      <RuleBox label="Règle" title="Peau de chêne et armure">
        <p>
          Les deux protections ne s’additionnent pas, et vous gardez seulement la meilleure. Dans tous les cas, un coup qui
          touche inflige au moins 1 dégât.
        </p>
      </RuleBox>

      <BookSection title="Potions et enchantements">
        <p>
          N’importe qui peut préparer une potion avec les bonnes plantes et une heure devant soi. On teste Survie ou Guérison
          contre DD 12. Une potion ordinaire rend 1d6 Santé ou 3 Magie, et la boire prend une action. Elle ne guérit pas les
          Blessures, pour lesquelles il faut vraiment du repos.
        </p>
        <p>
          Enchanter un objet, c’est-à-dire y enfermer un effet magique, demande bien plus de travail. Il faut une pierre d’âme, un cristal qui sert de réserve de magie, un atelier et l’école qui correspond à l’effet recherché, et cela prend plusieurs jours. Gardez ce travail pour le temps qui s’écoule entre deux scénarios. Un objet enchanté donne en général +1 dans une situation précise, ou bien un sort mineur gratuit par jour.
        </p>
      </BookSection>
    </BookPage>
  )
}
