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
    usage: 'Se battre de près, avec une épée, une hache, une dague ou ses poings.',
    exemple: 'Frapper un ennemi (le DD est sa Garde). Désarmer un ivrogne sans lui faire de mal (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'Se battre de loin, avec un arc, une arbalète, une fronde ou un javelot.',
    exemple: 'Tirer sur un ennemi (le DD est sa Garde). Couper une corde avec une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'Parer les coups, se protéger avec un bouclier, porter une armure lourde sans être gêné.',
    exemple: 'Parer un coup (le DD est l’Attaque de l’ennemi). Défendre une porte pendant que les autres passent (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'Courir, grimper, nager, porter quelque chose de lourd. Sert aussi à esquiver les coups, si vous ne portez pas d’armure lourde.',
    exemple: 'Escalader un mur humide (DD 10). Traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'Se débrouiller dans la nature : trouver son chemin, suivre des traces, chasser. Sert aussi à faire un bandage ou à préparer une potion.',
    exemple: 'Trouver de l’eau dans des collines sèches (DD 10). Relever un ami tombé au combat (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher sans bruit, disparaître dans une foule, attaquer un ennemi par surprise.',
    exemple: 'Passer derrière un garde distrait (DD 10). Passer derrière un garde qui vous cherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Ouvrir une serrure sans la clé, désarmer un piège, bloquer une machine.',
    exemple: 'Ouvrir le coffre d’un marchand (DD 10). Bloquer la grille d’un château sans que ça se voie (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Faire les poches de quelqu’un, cacher un objet dans sa manche, échanger deux papiers sans que personne le voie.',
    exemple: 'Prendre une clé à la ceinture d’un garde (DD 12). La remettre à sa place sans qu’il le sente (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Convaincre, mentir, faire peur, faire baisser un prix, donner des ordres.',
    exemple: 'Payer moins cher au marché (DD 10). Faire revenir des soldats qui s’enfuient (DD 13).'
  },
  {
    nom: 'Perception',
    usage: 'Remarquer un détail, fouiller une pièce, deviner que quelqu’un ment, réagir avant l’ennemi.',
    exemple: 'Jouer en premier dans un combat (DD 12). Voir qu’une dalle du sol est piégée (DD 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Lancer du feu, de la glace ou de la foudre, sur un ennemi ou sur un objet.',
    exemple: 'Attaquer un ennemi (le DD est sa Garde). Faire fondre la glace autour d’une chaîne (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Refermer les plaies, arrêter un poison, repousser les morts-vivants.',
    exemple: 'Rendre de la Santé à un ami avec un sort (DD 10). Soigner une Blessure, qui est plus grave, pendant une nuit de repos (DD 12, sans dépenser de Magie).'
  },
  {
    nom: 'Illusion',
    usage: 'Faire voir ou entendre des choses fausses, calmer quelqu’un ou lui faire peur, devenir invisible.',
    exemple: 'Étouffer le bruit de vos pas (DD 10). Traverser une cour en étant invisible (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Faire venir une arme ou une créature d’Oblivion, puis la renvoyer. Oblivion est le monde des Daedra, qui sont à peu près des démons. Sert aussi à relever un mort.',
    exemple: 'Faire apparaître une dague dans votre main quand on vous a pris vos armes (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'Changer les choses autour de vous : faire de la lumière, durcir votre peau, déplacer un objet à distance, ouvrir une serrure sans outil.',
    exemple: 'Faire voler des clés jusqu’à votre main (DD 10). Marcher sur l’eau (DD 15).'
  }
]

function Tableau({ liste }: { liste: readonly Competence[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Compétence</th>
            <th>À quoi elle sert</th>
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
          Grimper sur un mur mouillé, mentir à un garde qui a l’air malin, ouvrir une serrure pendant que quelqu’un arrive dans le couloir. Tout ça, ce sont des compétences. Il y en a quinze, et votre fiche donne un chiffre à côté de chacune, son niveau. Plus il est haut, plus vous avez de chances de réussir.
        </p>
        <p>
          Quand votre personnage tente quelque chose de risqué, le MJ, qui dirige la partie, vous dit quelle compétence utiliser. Il vous donne aussi un chiffre à atteindre, le DD. Vous lancez un dé à vingt faces, vous ajoutez votre niveau, et vous essayez d’atteindre ce chiffre. Les détails sont dans <Link href="/regles">la page des règles</Link>.
        </p>
        <p>
          Par exemple, vous voulez grimper sur un mur mouillé. Le MJ demande de l’Athlétisme avec un DD de 10. Vous avez +2 et le dé donne 9. Ça fait 11, et vous arrivez en haut.
        </p>
        <p>
          Vous avez le droit de tout tenter, même avec un niveau de 0. Un mage qui passe sa vie assis peut sauter par la fenêtre. Il a juste moins de chances de bien retomber. La seule exception, c’est la magie. Pour lancer un sort, il faut au moins +1 dans son école. Par contre, tout le monde peut faire un bandage ou recoudre une plaie avec Guérison, parce que ce n’est pas un sort.
        </p>
        <p>
          Voici à quoi correspondent les niveaux. Un personnage qui débute a trois compétences à +4, trois à +2 et le reste à 0.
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
                <td>Vous êtes vraiment bon, on vous paie pour ça</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>Vous êtes connu dans tout le pays</td>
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

      <BookSection title="Combat et terrain">
        <p>
          Ces cinq compétences servent à se battre et à voyager. Dans le tableau, vous verrez deux mots qui viennent des règles de combat. La <strong>Garde</strong> d’un ennemi est le chiffre à atteindre pour le toucher. Son <strong>Attaque</strong> est le chiffre à atteindre pour éviter ses coups.
        </p>
        <p>
          Même si personne dans le groupe n’aime la bagarre, prenez au moins quelqu’un qui a de la Survie. Vous serez contents de l’avoir le jour où il faudra allumer un feu sous la pluie.
        </p>
        <Tableau liste={MARTIALES} />
      </BookSection>

      <BookSection title="Ruse et parole">
        <p>
          Ces cinq compétences servent à passer inaperçu et à se débrouiller avec les gens. Elles plaisent aux voleurs et aux diplomates, qui ont plus de points communs qu’ils ne veulent l’admettre.
        </p>
        <p>
          Si vous ne savez pas laquelle prendre, prenez Perception. On s’en sert à toutes les séances, et c’est elle qui dit si vous jouez en premier dans un combat.
        </p>
        <Tableau liste={DISCRETES} />
      </BookSection>

      <BookSection title="Écoles de magie">
        <p>
          La magie est divisée en cinq écoles, selon ce qu’on veut faire. Chaque école est une compétence à part. Vous n’avez pas besoin de les prendre toutes. Un soldat peut très bien avoir appris un peu de Guérison pour soigner ses camarades, et rien d’autre.
        </p>
        <Tableau liste={MAGIQUES} />
        <p>
          Chaque sort coûte des points de Magie, et vous n’en avez pas une quantité illimitée. La page <Link href="/regles/magie">Magie</Link> donne les prix et des exemples de sorts.
        </p>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          En plus des quinze compétences, votre personnage connaît très bien un sujet. On appelle ça son domaine de Savoir. Il l’a peut-être appris dans son métier, avec sa famille, ou avec des gens qu’il n’aurait pas dû fréquenter.
        </p>
        <p>
          Il a +4 dans ce domaine et 0 dans tous les autres. Voici ceux que propose l’assistant de création. Vous pouvez aussi en inventer un autre, si le MJ est d’accord.
        </p>
        <ul>
          <li>les Dwemers, un peuple d’inventeurs qui a disparu il y a très longtemps en laissant des ruines pleines de machines</li>
          <li>la politique impériale</li>
          <li>les Daedra, des êtres puissants et souvent dangereux qui vivent dans un autre monde, l’Oblivion</li>
          <li>le ciel et les étoiles</li>
          <li>le commerce</li>
          <li>la guerre</li>
          <li>la religion</li>
          <li>les ruines ayléides, que des elfes d’autrefois ont laissées en Cyrodiil</li>
          <li>la mer et les navires</li>
          <li>les plantes et les poisons</li>
          <li>les lois et les prisons</li>
          <li>l’histoire elfique</li>
        </ul>
        <p>
          Le Savoir sert à lire un vieux texte, à reconnaître un objet ou à comprendre une machine. Si on tombe en plein dans votre sujet, le MJ vous dit le plus important sans vous faire lancer le dé. Vous faites un jet seulement si vous voulez en apprendre plus.
        </p>
        <p>
          Par exemple, votre personnage connaît les Dwemers, et une de leurs portes en métal bloque le passage. Le MJ vous dit tout de suite qu’elle marche à la vapeur. Vous demandez comment l’ouvrir, et là il vous fait lancer le dé. Si vous réussissez, vous trouvez quel robinet tourner.
        </p>
        <RuleBox label="Règle" title="Quand on rate un jet de Savoir">
          <p>
            Cette règle est pour le MJ. Si le groupe a besoin d’un indice pour continuer l’histoire, donnez-le même si le jet est raté. Rester bloqué toute une soirée à cause d’un mauvais dé, ce n’est drôle pour personne.
          </p>
          <p>
            Ajoutez simplement un ennui. Par exemple, il a fallu des heures pour déchiffrer le texte. Ou alors le personnage a demandé de l’aide à un libraire, et ce libraire va le raconter à tout le quartier.
          </p>
          <p>
            Vous pouvez aussi décider que le personnage a mal compris un passage. Dans ce cas, prévenez les joueurs qu’il y a une erreur quelque part, pour qu’ils aient une chance de la trouver.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Dans cette histoire, les personnages vont voir des choses effrayantes. Un mort se relève, ou un démon les appelle par leur nom. Dans ces moments-là, même un vieux soldat peut paniquer. Le MJ demande alors un test de Sang-froid et il annonce un DD.
        </p>
        <p>
          Le Sang-froid ne fait pas partie des quinze compétences et vous n’avez pas à le choisir. Vous lancez 1d20 et vous ajoutez votre Perception ou votre meilleure école de magie, la plus haute des deux. Ce chiffre est déjà calculé sur la fiche de l’assistant de création. Quelqu’un qui observe bien, ou qui a l’habitude de la magie, se laisse moins facilement surprendre.
        </p>
        <p>
          Si vous réussissez, votre personnage tient bon. Si vous ratez, il est sous le choc et il a -2 à tous ses jets. Si une deuxième chose lui fait peur ensuite, le malus reste à -2.
        </p>
        <p>
          Pour l’aider, il faut qu’un autre personnage aille lui parler. Si vous êtes en plein combat, ça prend son action. Son joueur dit alors une phrase qui compte vraiment pour le personnage qui a peur, et il la dit à voix haute, autour de la table. Le -2 disparaît, sans lancer de dé. Si personne ne s’en occupe, il disparaît tout seul quand le danger est passé et que le personnage peut s’asseoir dix minutes.
        </p>
        <p>
          Par exemple, l’ami du personnage le prend par les épaules : « Regarde-moi. Tu as promis à ta fille de rentrer. » Laissez-lui le temps de le dire, ce sont souvent les plus beaux moments de la partie.
        </p>
        <p>
          Même quand vous ratez, votre personnage reste à vous. C’est vous qui décidez comment il a peur. Il peut trembler, crier, ou se mettre à raconter des blagues.
        </p>
      </BookSection>

      <BookSection title="Quelle compétence lancer ?">
        <p>
          Parfois, on ne sait pas trop quelle compétence utiliser. Voici les cas où l’on hésite le plus souvent.
        </p>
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
                <td>Perception. Le DD est de 10 + le Discours du menteur</td>
              </tr>
              <tr>
                <td>Lire un texte ancien, reconnaître un symbole</td>
                <td>Savoir</td>
              </tr>
              <tr>
                <td>Désarmer un piège</td>
                <td>Perception pour le voir, Crochetage pour l’arrêter</td>
              </tr>
              <tr>
                <td>Soigner sans magie</td>
                <td>Survie ou Guérison pour relever quelqu’un qui est tombé à 0 point de Santé. Guérison pour soigner une Blessure pendant la nuit</td>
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
          Si deux compétences peuvent marcher, c’est le joueur qui choisit. Le MJ peut changer le DD et ce qui se passe ensuite. Par exemple, une porte est fermée à clé. Vous pouvez l’enfoncer avec Athlétisme, et ça va vite, mais tout le couloir vous entend. Vous pouvez aussi ouvrir la serrure avec Crochetage. C’est plus long, mais plus discret.
        </p>
      </BookSection>
    </BookPage>
  )
}
