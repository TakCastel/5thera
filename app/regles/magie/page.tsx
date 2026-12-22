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
  { palier: 'Mineur', nom: 'Étincelle', effet: 'Allume une torche, une mèche ou une flaque d’huile à distance.' },
  { palier: 'Majeur', nom: 'Lance de glace', effet: '2d6 dégâts à une cible.' },
  { palier: 'Majeur', nom: 'Boule de feu', effet: '1d6 dégâts à tous ceux qui se trouvent dans la zone, amis compris.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: '4d6 dégâts à une cible, ou un pont, une porte ou une machine détruits.' }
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
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 Santé, à répartir comme vous voulez entre ceux qui vous entourent.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Attire l’attention à l’endroit de votre choix.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'Étouffe les pas du groupe : +2 à un test de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Une personne disparaît quelques instants, ou jusqu’à ce qu’elle attaque.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une cible cesse de se battre tant qu’on ne la menace pas.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Une foule ou une troupe entière fuit, ou se calme, pour toute la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Une arme légère (1d6) dans votre main jusqu’à la fin de la scène.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit va voir ce qu’il y a derrière la porte et revient.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Un serviteur combat à vos côtés jusqu’à la fin du combat (voir plus bas).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Une créature invoquée de faible rang retourne d’où elle vient.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle ou bannit une entité puissante. Elle voudra savoir pourquoi.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Une lumière stable, posée où vous voulez, pendant une heure.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace un objet que vous pourriez porter d’une main.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Chaque coup reçu inflige 2 dégâts de moins jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Le groupe traverse un lac ou une rivière à pied.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Un mur s’ouvre, une chute s’arrête, le fer devient argent.' }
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
          Chaque école de magie est une compétence. Dès que vous avez un point dans une école, vous connaissez ses petits
          tours et vous pouvez tenter ses sorts majeurs. À 0, vous ne lancez aucun sort de cette école. Les listes ci-dessous sont des exemples : décrivez l’effet voulu, le
          MJ vous dit de quel palier il relève.
        </p>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Votre Magie vaut 4 + la somme de vos écoles. Payez le coût, puis lancez 1d20 + l’école. Le coût est payé même si le
          sort échoue.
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
        <ul>
          <li>
            <strong>Sort offensif :</strong> il vise la Garde de la cible, à la place du DD du tableau. Pour un sort de zone,
            lancez une seule fois et comparez le total à la Garde de chacun.
          </li>
          <li>
            <strong>Soigner en combat :</strong> toujours DD 10, quel que soit le palier.
          </li>
          <li>
            <strong>Raté de 1 à 4 points :</strong> comme pour toute action, un sort non offensif réussit avec un prix. Il
            s’éteint trop tôt, il se voit de loin, il touche aussi la mauvaise personne.
          </li>
          <li>
            <strong>Sur quelqu’un qui résiste :</strong> pour apaiser un officier, prenez le plus haut entre le DD du sort et
            10 + la compétence de l’officier.
          </li>
          <li>
            <strong>En armure lourde :</strong> -2 à tous les sorts si votre Défense est à 0.
          </li>
        </ul>
        <p>
          La Magie revient avec le repos : 2 points quand on souffle dix minutes après un combat, tout après une nuit sûre.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <BookHeading>Destruction</BookHeading>
        <p>La plus directe. Le feu effraie, le givre ralentit, la foudre fait peur aux mages.</p>
        <Sorts liste={DESTRUCTION} />

        <BookHeading>Guérison</BookHeading>
        <p>
          Les temples l’enseignent, les armées la recrutent. Contre un mort-vivant, un sort de Guérison sert d’arme : il
          vise sa Garde et ajoute 1d6 aux dégâts de son palier.
        </p>
        <Sorts liste={GUERISON} />

        <BookHeading>Illusion</BookHeading>
        <p>
          Elle agit sur ceux qui regardent, jamais sur les choses. Une machine dwemer se moque de vos illusions ; un
          fonctionnaire, beaucoup moins.
        </p>
        <Sorts liste={ILLUSION} />

        <BookHeading>Conjuration</BookHeading>
        <p>
          Elle fait venir ce qui n’est pas d’ici. Relever les morts en fait partie : c’est mal vu presque partout, et vos
          compagnons auront un avis.
        </p>
        <Sorts liste={CONJURATION} />

        <BookHeading>Altération</BookHeading>
        <p>
          Elle discute avec les lois du monde. Voler reste la chose que tout le monde demande : la lévitation a été interdite dans l’Empire à la fin de la Troisième Ère, et bien peu de mages savent encore s’en servir.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Règle" title="Jouer un atronach">
        <p>
          Garde 12, Attaque 12, 8 Santé, 1d6 dégâts. Il agit juste après vous sans vous coûter d’action, et vous lancez les
          dés pour lui avec +2 pour attaquer comme pour se défendre. Vous ne pouvez en commander qu’un à la fois.
        </p>
      </RuleBox>

      <RuleBox label="Règle" title="Peau de chêne et armure">
        <p>
          Les deux protections ne s’additionnent pas : gardez la meilleure. Un coup qui touche inflige toujours au moins 1
          dégât.
        </p>
      </RuleBox>

      <BookSection title="Potions et enchantements">
        <p>
          Préparer une potion se teste avec Survie ou Guérison, DD 12, avec les bonnes plantes et une heure devant soi. Une
          potion ordinaire rend 1d6 Santé ou 3 Magie et se boit en une action. Une potion ne soigne pas les Blessures.
        </p>
        <p>
          Enchanter demande une pierre d’âme, un atelier et l’école qui correspond à l’effet. C’est un travail de plusieurs
          jours, à jouer entre deux scénarios. Un objet enchanté donne en général +1 dans une situation précise, ou un sort
          mineur gratuit par jour.
        </p>
      </BookSection>
    </BookPage>
  )
}
