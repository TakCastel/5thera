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
  { palier: 'Majeur', nom: 'Boule de feu', effet: 'Sort de zone. 1d6 dégâts à tous les gens rassemblés au même endroit, vos amis aussi.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: '4d6 dégâts à une cible. Peut aussi détruire un pont, une porte ou une machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Mains guérisseuses', effet: 'Vous touchez quelqu’un et vous lui rendez 1d6 Santé.' },
  { palier: 'Mineur', nom: 'Purge', effet: 'Arrête un poison ou une fièvre récente.' },
  { palier: 'Majeur', nom: 'Guérison profonde', effet: 'Rend 2d6 Santé, ou 1d6 à tout le groupe.' },
  {
    palier: 'Majeur',
    nom: 'Cercle de protection',
    effet: 'Les morts-vivants n’entrent pas dans le cercle tant que vous y restez sans attaquer.'
  },
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 Santé, à partager comme vous voulez entre les gens autour de vous.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Attire l’attention là où vous voulez.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'Étouffe les pas du groupe. +2 à un test de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Une personne disparaît quelques instants. Si elle attaque, on la revoit.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une cible cesse de se battre tant qu’on ne la menace pas.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Une foule ou une troupe entière s’enfuit, ou se calme, jusqu’à la fin de la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Une arme légère (1d6) apparaît dans votre main jusqu’à la fin de la scène.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit va voir derrière une porte et revient tout vous raconter.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Une créature de feu, de glace ou de foudre se bat avec vous jusqu’à la fin du combat (voir plus bas).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Une créature d’Oblivion peu puissante retourne d’où elle vient.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle ou bannit une entité puissante. Si vous l’appelez, elle voudra savoir pourquoi, et elle se fera payer.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Une lumière reste une heure là où vous l’avez posée.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace un objet que vous pourriez porter d’une main.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Chaque coup reçu inflige 2 dégâts de moins jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Le groupe traverse un lac ou une rivière à pied.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Vous changez la matière. Un mur s’ouvre, une chute s’arrête, du fer devient de l’argent.' }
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
          En Tamriel, le continent où se passe l’histoire, la magie s’apprend, comme la menuiserie ou le violon. Certains l’étudient dans un collège, d’autres la tiennent d’une grand-mère.
        </p>
        <p>
          Il y a cinq écoles de magie, et chacune est une compétence sur votre fiche. Les sorts sont mineurs, majeurs ou grands, c’est ce qu’on appelle leur palier. Dès que vous avez +1 dans une école, vous pouvez lancer ses sorts mineurs et majeurs. Pour les grands, il faut +6. À 0, vous ne lancez rien.
        </p>
        <p>
          Vous n’avez pas de liste de sorts à apprendre. Ceux de cette page sont des exemples. Si vous voulez geler une flaque sous les pieds d’un garde, décrivez l’effet au MJ et il vous dira le palier.
        </p>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Pour connaître vos points de Magie, additionnez vos niveaux dans les cinq écoles et ajoutez 4. Si vous n’avez aucune école, vous en avez 0. Chaque sort coûte quelques points, et en combat il prend votre action.
        </p>
        <p>
          Payez d’abord le coût du sort. Lancez ensuite 1d20, ajoutez votre niveau dans l’école et essayez d’atteindre le DD du tableau. Si vous ratez, les points sont perdus quand même.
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
                <td>2d6 sur une cible, 1d6 sur tout un groupe, ou un effet qui change la situation d’un personnage</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>il faut +6 dans l’école</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, ou un effet qui change la situation de tout le monde</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Il fait noir dans la cave et vous avez +4 en Altération. Vous lancez Lumière, un sort mineur, et vous payez 1 point de Magie. Le dé donne 8, ça fait 12. Il fallait 10, et la cave s’éclaire.
        </p>
        <BookHeading>Attaquer et soigner</BookHeading>
        <p>
          Pour blesser quelqu’un, oubliez le DD du tableau. Il faut atteindre la Garde de la cible, comme avec une épée.
        </p>
        <p>
          Un sort de zone, comme Boule de feu, frappe tous les gens rassemblés au même endroit. Lancez le dé une seule fois et comparez votre total à la Garde de chacun. Si vous faites 12, le garde qui a 11 en Garde brûle et le mage qui a 13 y échappe.
        </p>
        <p>
          Pour soigner en plein combat, le DD est toujours 10, même avec un sort majeur ou un grand.
        </p>
        <BookHeading>Quand la cible résiste</BookHeading>
        <p>
          Un officier furieux n’a aucune envie qu’on l’apaise. Regardez le DD du sort, puis 10 + la compétence de l’officier, et gardez le plus haut des deux. Apaisement est un sort majeur, son DD est de 15. L’officier a +4, ce qui donne 14. Il faut donc faire 15.
        </p>
        <BookHeading>Les sorts qui tournent mal</BookHeading>
        <p>
          Un sort qui n’attaque personne suit la règle habituelle. S’il vous manque de 1 à 4 points, il marche quand même, avec un prix. Votre lumière s’allume, mais toute la vallée l’a vue. Ou alors votre Apaisement touche aussi le guerrier du groupe, qui pose son arme et sourit bêtement.
        </p>
        <BookHeading>Armure lourde et repos</BookHeading>
        <p>
          L’armure lourde gêne les gestes de ceux qui n’ont pas appris à la porter. Si votre Défense est à 0, elle donne -2 à tous vos sorts.
        </p>
        <p>
          La Magie revient avec le repos. Vous récupérez 2 points quand vous soufflez dix minutes après un combat, et tous vos points après une nuit sûre, avec un toit, un feu et quelqu’un qui veille.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <p>
          Dans ces tableaux, la fin de la scène arrive quand le groupe change d’endroit ou passe à autre chose.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          Vous lancez du feu, du givre ou de la foudre, et l’armée adore ça. Choisissez selon la cible. Le feu effraie les bêtes et les foules, le givre ralentit, et les mages ont horreur de la foudre.
        </p>
        <Sorts liste={DESTRUCTION} />

        <BookHeading>Guérison</BookHeading>
        <p>
          On l’apprend le plus souvent dans un temple. Les guérisseurs sont bien reçus partout, surtout par les armées.
        </p>
        <p>
          Cette magie brûle aussi les morts-vivants. Lancez le dé contre leur Garde. Si vous touchez, le sort fait les dégâts de son palier et 1d6 de plus, soit 2d6 pour un sort mineur et 3d6 pour un majeur. Le squelette qui vous barrait l’escalier va regretter de s’être levé.
        </p>
        <Sorts liste={GUERISON} />

        <BookHeading>Illusion</BookHeading>
        <p>
          L’illusion trompe l’esprit des gens. Un garde entendra des pas dans une pièce vide. Une machine dwemer, elle, n’a pas d’esprit et continuera sa ronde. Beaucoup se méfient des illusionnistes. Allez savoir ce qu’ils vous ont déjà fait croire.
        </p>
        <Sorts liste={ILLUSION} />

        <BookHeading>Conjuration</BookHeading>
        <p>
          Vous faites venir une arme ou un serviteur d’Oblivion, le monde des Daedra, puis vous les renvoyez quand vous n’en avez plus besoin. C’est pratique quand on vous a pris votre épée à l’entrée du palais.
        </p>
        <p>
          On peut aussi relever les morts, mais c’est très mal vu dans presque toutes les provinces. Parlez-en avant aux autres joueurs, leurs personnages risquent de mal le prendre.
        </p>
        <Sorts liste={CONJURATION} />

        <BookHeading>Altération</BookHeading>
        <p>
          Vous tordez les lois de la matière. Votre peau durcit, une clé traverse la pièce jusqu’à votre main, vous marchez sur un lac.
        </p>
        <p>
          Tout le monde finit par demander si on peut voler. L’Empire a interdit la lévitation il y a plus de deux siècles, et presque plus aucun mage ne sait s’en servir.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Règle" title="Jouer un atronach">
        <p>
          L’atronach est la créature de feu, de glace ou de foudre que vous appelez avec la Conjuration. Il a 12 en Garde, 12 en Attaque, 8 points de Santé et inflige 1d6 dégâts. Vous ne pouvez en commander qu’un à la fois.
        </p>
        <p>
          Il agit juste après vous et ne vous coûte pas d’action. C’est vous qui lancez ses dés, avec +2 pour attaquer et +2 pour se défendre. Vous envoyez un éclair au chef des bandits, puis votre géant de glace lui tombe dessus.
        </p>
      </RuleBox>

      <RuleBox label="Règle" title="Peau de chêne et armure">
        <p>
          Le sort Peau de chêne ne s’ajoute pas à une armure. Gardez la meilleure des deux protections. Si votre armure légère retire 1 dégât et le sort 2, vous en retirez 2. Un coup qui touche fait toujours au moins 1 dégât.
        </p>
      </RuleBox>

      <BookSection title="Potions et enchantements">
        <p>
          Avec les bonnes plantes et une heure devant soi, n’importe qui peut préparer une potion. Testez Survie ou Guérison DD 12.
        </p>
        <p>
          Une potion ordinaire rend 1d6 points de Santé ou 3 points de Magie. En combat, la boire prend votre action. Elle ne soigne pas les Blessures, il faut une nuit sûre pour ça.
        </p>
        <p>
          On peut aussi enfermer un effet magique dans un objet, et on dit alors qu’il est enchanté. Il faut un atelier, un mage qui connaît la bonne école et une pierre d’âme, un cristal plein de magie. Le travail prend plusieurs jours. Gardez-le pour les pauses entre deux scénarios.
        </p>
        <p>
          Un objet enchanté donne en général +1 dans une situation précise, comme des bottes qui aident à grimper, ou un sort mineur gratuit par jour.
        </p>
      </BookSection>
    </BookPage>
  )
}
