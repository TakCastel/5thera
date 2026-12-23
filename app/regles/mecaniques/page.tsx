import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Compétences' }

interface Competence {
  nom: string
  usage: string
  exemple: string
}

const MARTIALES: readonly Competence[] = [
  {
    nom: 'Combat au contact',
    usage: 'Frapper à l’épée, à la hache, à la masse, à la lance, à la dague ou à coups de poing.',
    exemple: 'Attaquer un ennemi (le DD est sa Garde), ou désarmer un ivrogne sans lui faire de mal (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'Tirer à l’arc, à l’arbalète ou à la fronde, lancer un javelot.',
    exemple: 'Attaquer de loin (le DD est la Garde de la cible), ou couper une corde d’une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'Parer, bloquer au bouclier, encaisser et bouger en armure lourde.',
    exemple: 'Éviter un coup (le DD est l’Attaque de l’ennemi), ou tenir une porte pendant que les autres passent (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'Courir, grimper, nager, sauter, porter, tenir malgré la fatigue, esquiver sans armure lourde.',
    exemple: 'Escalader un mur humide (DD 10), ou traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'Trouver son chemin, pister, chasser, camper, faire un bandage, préparer une potion.',
    exemple: 'Trouver de l’eau dans des collines sèches (DD 10), ou relever un compagnon tombé au combat (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher sans bruit, disparaître dans une foule, préparer une attaque surprise.',
    exemple: 'Passer derrière une sentinelle distraite (DD 10), ou derrière une sentinelle qui vous cherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Ouvrir une serrure, désamorcer un piège, saboter un mécanisme.',
    exemple: 'Ouvrir un coffre de marchand (DD 10), ou bloquer une herse sans que ça se voie (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Faire les poches, escamoter un objet, échanger deux papiers sous le nez de quelqu’un.',
    exemple: 'Prendre une clé à une ceinture (DD 12), puis la remettre sans se faire voir (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Convaincre, marchander, mentir, faire peur, commander des hommes.',
    exemple: 'Faire baisser un prix (DD 10), ou rallier des soldats qui s’enfuient (DD 13).'
  },
  {
    nom: 'Perception',
    usage: 'Remarquer un détail, fouiller une pièce, sentir un mensonge, réagir avant l’ennemi.',
    exemple: 'Agir en premier au combat (DD 12), ou repérer une dalle piégée (DD 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Lancer du feu, du givre ou de la foudre sur un ennemi ou sur un obstacle.',
    exemple: 'Attaquer (le DD est la Garde de la cible), ou dégager une chaîne prise dans la glace (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Refermer les plaies, chasser un poison, repousser les morts-vivants.',
    exemple: 'Soigner en plein combat (DD 10), ou refermer une Blessure pendant une nuit sûre (DD 12).'
  },
  {
    nom: 'Illusion',
    usage: 'Tromper les yeux et les oreilles, calmer, effrayer, disparaître un instant.',
    exemple: 'Étouffer le bruit de vos pas (DD 10), ou traverser une cour en étant invisible (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Appeler un serviteur ou une arme d’Oblivion, le monde des Daedra (des démons, ou presque), et les y renvoyer. Relever un mort.',
    exemple: 'Faire apparaître une dague magique dans votre main au fond d’un cachot (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'Durcir la peau, faire de la lumière, déplacer un objet à distance, forcer une serrure sans outil.',
    exemple: 'Faire voler un trousseau de clés jusqu’à vous (DD 10), ou marcher sur l’eau (DD 15).'
  }
]

function Tableau({ liste }: { liste: readonly Competence[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Compétence</th>
            <th>Elle sert à</th>
            <th>Exemples de jets</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((c) => (
            <tr key={c.nom}>
              <td>
                <strong>{c.nom}</strong>
              </td>
              <td>{c.usage}</td>
              <td>{c.exemple}</td>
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
      <h1 className="page-title">Compétences</h1>

      <BookSection>
        <p>
          Il y a quinze compétences, rangées en trois familles. Quand vous faites un jet, vous lancez un dé à vingt faces et vous ajoutez votre niveau dans celle qui sert. Si le mot DD ne vous dit rien, commencez par <Link href="/regles">la page des règles</Link>.
        </p>
        <p>
          Vous pouvez tout tenter, même avec 0. Un mage sans Athlétisme a le droit de sauter par la fenêtre, il a juste moins de chances de bien retomber. Seuls les sorts demandent au moins 1 dans leur école de magie.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Niveau</th>
                <th>Ce que ça représente</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>Vous n’avez jamais appris</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>Vous avez de bonnes bases</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>C’est votre métier et on vous paie pour ça</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>On connaît votre nom dans la province</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>Vous êtes parmi les meilleurs de Tamriel</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>On chantera encore vos exploits dans cent ans</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Compétences martiales">
        <p>
          Elles servent à se battre et à voyager. Même un groupe de savants est content d’avoir avec lui quelqu’un qui sait allumer un feu sous la pluie.
        </p>
        <Tableau liste={MARTIALES} />
      </BookSection>

      <BookSection title="Compétences discrètes">
        <p>
          Les voleurs et les diplomates se partagent cette famille, et ils ont plus de points communs qu’ils ne veulent l’admettre. Si vous hésitez, prenez Perception, elle sert à toutes les séances.
        </p>
        <Tableau liste={DISCRETES} />
      </BookSection>

      <BookSection title="Écoles de magie">
        <p>
          Il y en a cinq, et chacune est une compétence à part. Vous pouvez n’en prendre qu’une, comme un soldat qui aurait appris à refermer les plaies entre deux batailles.
        </p>
        <Tableau liste={MAGIQUES} />
        <p>
          Lancer un sort coûte des points de Magie. La page <Link href="/regles/magie">Magie</Link> donne les prix et les effets.
        </p>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          En plus des quinze compétences, votre personnage connaît à fond un sujet. Il le tient de son métier, de sa famille ou de mauvaises fréquentations. Il a +4 dans ce domaine et 0 dans les autres. Choisissez dans cette liste, ou proposez autre chose au MJ.
        </p>
        <ul>
          <li>les Dwemers, un peuple d’ingénieurs disparu dont on fouille les ruines</li>
          <li>les Daedra, des êtres souvent dangereux qui vivent en Oblivion</li>
          <li>la politique</li>
          <li>le ciel et les étoiles</li>
          <li>le commerce</li>
          <li>la guerre</li>
          <li>la religion</li>
          <li>l’histoire elfique</li>
        </ul>
        <p>
          On s’en sert pour déchiffrer un texte, reconnaître un objet ou comprendre une machine. Quand le sujet est en plein dans votre domaine, le MJ vous dit l’essentiel sans jet. Vous lancez le dé si vous voulez en apprendre plus.
        </p>
        <p>
          Par exemple, vous connaissez les Dwemers et une de leurs portes en métal vous barre la route. Le MJ vous dit qu’elle marche à la vapeur. Si vous réussissez un jet, vous trouvez aussi quel robinet tourner.
        </p>
        <RuleBox label="Règle" title="Rater un jet de Savoir">
          <p>
            Un mauvais dé ne doit pas bloquer l’histoire. Si le groupe a besoin d’un indice pour continuer, le MJ le donne quand même et ajoute un ennui. La lecture a pris des heures, ou il a fallu demander à un libraire qui ira tout répéter.
          </p>
          <p>
            Le MJ peut aussi décider que le personnage a mal compris un passage. Dans ce cas, il prévient les joueurs qu’il y a une erreur quelque part.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Un mort se relève, ou un Daedra vous appelle par votre nom. Même un vieux soldat peut perdre ses moyens. Le MJ demande alors un test de Sang-froid et annonce un DD. Le Sang-froid n’a pas de niveau à lui sur votre fiche : lancez 1d20 et ajoutez votre meilleure école de magie ou votre Perception, comme vous préférez.
        </p>
        <p>
          Si vous réussissez, vous tenez bon. Si vous ratez, vous avez -2 à tous vos jets jusqu’à ce qu’un allié vienne vous aider. Il y passe son action et vous dit une phrase qui compte pour vous. Son joueur la dit vraiment, à voix haute, et le -2 disparaît.
        </p>
        <p>
          « Regarde-moi. Tu as promis à ta fille de rentrer. » Prenez votre temps, ce sont souvent les plus beaux moments de la partie.
        </p>
        <p>
          Votre personnage reste toujours à vous. S’il a peur, vous décidez s’il tremble, s’il crie ou s’il se met à faire des blagues.
        </p>
      </BookSection>

      <BookSection title="Quelle compétence lancer ?">
        <p>On hésite souvent entre deux compétences. Voici les cas les plus fréquents.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Vous voulez</th>
                <th>Compétence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mentir, bluffer, donner un ordre</td>
                <td>Discours</td>
              </tr>
              <tr>
                <td>Savoir si on vous ment</td>
                <td>Perception. Le DD est 10 + le Discours du menteur</td>
              </tr>
              <tr>
                <td>Lire un texte ancien, reconnaître un symbole</td>
                <td>Savoir</td>
              </tr>
              <tr>
                <td>Désarmer un piège</td>
                <td>Perception pour le voir, Crochetage pour le neutraliser</td>
              </tr>
              <tr>
                <td>Soigner sans magie</td>
                <td>Survie, seulement pour relever quelqu’un qui est à terre</td>
              </tr>
              <tr>
                <td>Enfoncer une porte, porter un blessé</td>
                <td>Athlétisme</td>
              </tr>
              <tr>
                <td>Résister à la peur ou à une vision</td>
                <td>Sang-froid</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Si deux compétences conviennent, le joueur choisit. Le MJ peut changer le DD et les conséquences. Enfoncer une porte va plus vite que crocheter sa serrure, mais tout le couloir l’entend.
        </p>
      </BookSection>
    </BookPage>
  )
}
