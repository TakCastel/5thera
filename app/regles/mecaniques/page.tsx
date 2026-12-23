import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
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
    usage: 'Attaquer à l’épée, à la hache, à la dague ou à mains nues.',
    exemple: 'Toucher un adversaire (DD : sa Garde). Désarmer un ivrogne sans le blesser (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'Attaquer à l’arc, à l’arbalète, à la fronde ou au javelot.',
    exemple: 'Toucher un adversaire à distance (DD : sa Garde). Trancher une corde d’une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'Parer un coup, se protéger avec un bouclier, porter une armure lourde sans être gêné.',
    exemple: 'Parer un coup (DD : l’Attaque de l’adversaire). Tenir une porte pendant que le groupe s’enfuit (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'Courir, escalader, nager, soulever une charge. Permet aussi d’esquiver, sauf en armure lourde.',
    exemple: 'Escalader un mur humide (DD 10). Traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'S’orienter, chasser, suivre des traces et camper. Permet aussi de poser un bandage et de préparer une potion.',
    exemple: 'Trouver une source dans des collines arides (DD 10). Relever un personnage tombé à 0 point de Santé (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher en silence, se fondre dans une foule, attaquer par surprise.',
    exemple: 'Contourner un garde distrait (DD 10) ou un garde qui vous recherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Ouvrir une serrure sans clé, désarmer un piège, dérégler un mécanisme.',
    exemple: 'Ouvrir le coffre d’un marchand (DD 10). Bloquer discrètement la grille d’un château (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Vider une poche, dissimuler un objet dans sa manche, échanger deux documents à l’insu de leur propriétaire.',
    exemple: 'Voler la clé qu’un garde porte à la ceinture (DD 12). La remettre en place à son insu (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Persuader, mentir, intimider, marchander, commander.',
    exemple: 'Obtenir un meilleur prix au marché (DD 10). Rallier des soldats en fuite (DD 13).'
  },
  {
    nom: 'Perception',
    usage: 'Repérer un détail, un mensonge ou une embuscade, fouiller une pièce, réagir le premier.',
    exemple: 'Agir avant les adversaires au début d’un combat (DD 12). Remarquer une dalle piégée (DD 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Produire du feu, de la glace ou de la foudre, contre un adversaire ou un objet.',
    exemple: 'Toucher un adversaire (DD : sa Garde). Dégager une chaîne prise dans la glace (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Soigner les plaies et les poisons, combattre les morts-vivants.',
    exemple: 'Rendre des points de Santé avec un sort (DD 10). Soigner une Blessure pendant une nuit sûre (DD 12, sans dépenser de Magie).'
  },
  {
    nom: 'Illusion',
    usage: 'Créer des mirages et de faux bruits, apaiser ou effrayer, rendre invisible.',
    exemple: 'Étouffer le bruit de ses pas (DD 10). Traverser une cour en étant invisible (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Appeler une arme ou une créature de l’Oblivion, le monde des Daedra, et la renvoyer. Permet aussi de relever un mort.',
    exemple: 'Faire apparaître une dague dans sa main (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'Produire de la lumière, durcir sa peau, déplacer un objet à distance, ouvrir une serrure sans outil.',
    exemple: 'Attirer un trousseau de clés jusqu’à sa main (DD 10). Marcher sur l’eau (DD 15).'
  }
]

function Tableau({ liste }: { liste: readonly Competence[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Compétence</th>
            <th>Utilisation</th>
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
          Les capacités d’un personnage sont réparties en quinze <strong>compétences</strong>, classées en trois groupes : combat et terrain, ruse et parole, écoles de magie. Le Savoir et le Sang-froid, présentés à la fin de cette page, les complètent.
        </p>
        <p>
          Lorsqu’une action peut échouer, vous lancez un dé à vingt faces (1d20) et ajoutez le <strong>bonus</strong> de votre personnage dans la compétence choisie par le maître du jeu (MJ). Le total doit atteindre le degré de difficulté, ou DD. La page <Link href="/regles">Les règles</Link> décrit ces jets en détail.
        </p>

        <BookHeading>Les bonus</BookHeading>
        <p>
          Un personnage débutant a trois compétences à +4, trois à +2 et neuf à 0. La table suivante indique ce que représentent ces valeurs.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Bonus</th>
                <th>Niveau du personnage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>Il n’a reçu aucune formation</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>Il possède de bonnes bases</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>Il en a fait son métier</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>Sa réputation s’étend à tout le pays</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>Il compte parmi les meilleurs de Tamriel, le continent où se déroule la campagne</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>Il est une légende, même au-delà de Tamriel</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Un personnage peut utiliser une compétence dans laquelle il a 0. Seuls les sorts font exception : ils exigent un bonus d’au moins +1 dans l’école de magie correspondante. Poser un bandage ou recoudre une plaie n’est pas un sort, et tout personnage peut donc le tenter avec Guérison.
        </p>
        <RuleBox label="Exemple" title="La fenêtre de l’auberge">
          <p>
            La guerrière Iszara et la mage Oriane fuient des soldats par la fenêtre d’une auberge. Descendre le long du mur mouillé demande un jet d’Athlétisme DD 10. Iszara a un bonus de +2 et obtient 9 sur le dé. Avec un total de 11, elle atteint le sol sans difficulté.
          </p>
          <p>
            Oriane a 0 en Athlétisme et obtient 7. Comme il lui manque moins de 5 points, elle réussit avec une complication, c’est-à-dire un ennui mineur : elle tombe dans un tas de fumier, dont l’odeur la suivra jusqu’au lendemain.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Combat et terrain">
        <p>
          Ces compétences servent aux guerriers, aux chasseurs et aux voyageurs. Trois termes de la table viennent des règles de combat. La <strong>Garde</strong> d’un adversaire est le DD à atteindre pour le toucher, et son <strong>Attaque</strong> le DD à atteindre pour éviter ses coups. La <strong>Santé</strong> représente les points de vie.
        </p>
        <Tableau liste={MARTIALES} />
        <p>
          Le groupe voyage beaucoup et dort souvent à l’extérieur. Au moins un personnage devrait avoir un bonus en Survie.
        </p>
        <RuleBox label="Exemple" title="Un feu sous la pluie">
          <p>
            Le groupe campe sous la pluie et tout le bois est mouillé. Iszara cherche une souche morte pour en extraire le bois resté sec, et le MJ demande un jet de Survie DD 12. Elle a un bonus de +4 et obtient 11 sur le dé. Avec un total de 15, elle parvient à allumer un feu.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ruse et parole">
        <p>
          Ces compétences servent aux voleurs, aux espions et aux diplomates. La Perception est utile à tous les personnages, car elle détermine aussi qui agit en premier au début d’un combat. Le groupe devrait également compter un personnage doué en Discours.
        </p>
        <Tableau liste={DISCRETES} />
        <RuleBox label="Exemple" title="Le mensonge de l’aubergiste">
          <p>
            Un aubergiste affirme que toutes ses chambres sont prises, et le voleur Dro’zhan le soupçonne de mentir. Le DD de son jet de Perception est égal à 10 + le bonus de Discours de l’aubergiste, qui est de +2, soit 12. Dro’zhan a un bonus de +4 et obtient 10 sur le dé, pour un total de 14.
          </p>
          <p>
            Il remarque six clés accrochées au mur. Dro’zhan est un Khajiit, un homme-chat, et l’aubergiste refuse de loger les siens.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Écoles de magie">
        <p>
          La magie se divise en cinq écoles, et chacune est une compétence distincte. Un personnage peut en apprendre une seule ou plusieurs, quel que soit son métier : certains soldats ne connaissent que la Guérison. Le groupe a besoin d’au moins un personnage formé à cette école.
        </p>
        <p>
          Lancer un sort coûte des points de <strong>Magie</strong>, dont chaque personnage possède une réserve limitée. Les coûts et la liste des sorts se trouvent dans la page <Link href="/regles/magie">Magie</Link>.
        </p>
        <p>
          La table emploie deux autres termes. Une <strong>Blessure</strong> est une lésion grave, reçue lorsque la Santé tombe à 0. Une <strong>nuit sûre</strong> est une nuit de repos avec un toit, un feu et un guetteur. Ces règles sont expliquées dans la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <Tableau liste={MAGIQUES} />
        <RuleBox label="Exemple" title="Les clés du geôlier">
          <p>
            Un trousseau de clés est posé hors de portée, de l’autre côté des barreaux. Dro’zhan a 0 en Altération et ne peut pas lancer de sort de cette école. Oriane y a un bonus de +4. Elle effectue un jet d’Altération DD 10 et obtient 9 sur le dé, pour un total de 13. Le trousseau traverse la pièce jusqu’à sa main.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          Le <strong>Savoir</strong> représente un sujet que votre personnage a étudié dans son métier, dans sa famille ou dans les livres. Il a un bonus de +4 dans ce domaine et de 0 dans tous les autres. Choisissez un domaine dans la liste suivante, ou proposez-en un autre au MJ.
        </p>
        <ul>
          <li>les Dwemers, un peuple d’inventeurs disparu, dont les ruines abritent encore des machines</li>
          <li>la politique impériale</li>
          <li>les Daedra, les êtres puissants et dangereux qui peuplent l’Oblivion</li>
          <li>le ciel et les étoiles</li>
          <li>le commerce</li>
          <li>la guerre</li>
          <li>la religion</li>
          <li>les ruines des Ayléides, d’anciens elfes de Cyrodiil</li>
          <li>la mer et les navires</li>
          <li>les plantes et les poisons</li>
          <li>les lois et les prisons</li>
          <li>l’histoire elfique</li>
        </ul>
        <p>
          Face à un texte, un objet ou une machine qui relève de son domaine, votre personnage en comprend l’essentiel sans jet. Le MJ demande un jet de Savoir s’il cherche à en apprendre davantage.
        </p>
        <RuleBox label="Exemple" title="La porte dwemer">
          <p>
            Une porte de métal tiède bloque un couloir, au fond d’une ruine. Dro’zhan a pour domaine de Savoir les Dwemers, qui l’ont construite. Le MJ lui apprend sans jet qu’elle fonctionne à la vapeur et que le mécanisme est encore actif.
          </p>
          <p>
            Pour découvrir comment l’ouvrir, Dro’zhan effectue un jet de Savoir DD 12. Il obtient 10 sur le dé et ajoute +4, soit 14. Il comprend que la porte se commande avec le robinet du milieu, et qu’il ne faut pas toucher aux deux autres.
          </p>
        </RuleBox>
        <RuleBox label="Règle" title="L’échec d’un jet de Savoir">
          <p>
            Cette règle s’adresse au MJ. Un indice indispensable à la suite de l’histoire est toujours donné aux joueurs, même en cas d’échec. L’échec entraîne alors une conséquence défavorable, par exemple :
          </p>
          <ul>
            <li>la lecture du texte a demandé plusieurs heures ;</li>
            <li>le personnage a dû consulter un libraire, qui en parlera dans tout le quartier ;</li>
            <li>une partie de l’indice est fausse. Prévenez les joueurs qu’il contient une erreur, afin qu’ils puissent la chercher.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Le <strong>Sang-froid</strong> mesure la résistance d’un personnage à la peur. Le MJ demande un jet de Sang-froid lorsque votre personnage est confronté à un événement terrifiant, comme un mort qui se relève, et en annonce le DD.
        </p>
        <p>
          Le Sang-froid n’est pas une compétence que l’on choisit. Son bonus est égal à celui de la Perception ou de la meilleure école de magie du personnage, selon le plus élevé des deux. L’assistant de création le calcule automatiquement.
        </p>
        <p>
          Il s’agit d’un jet strict : tout total inférieur au DD est un échec, même s’il ne manque qu’un point. En cas de réussite, votre personnage garde son calme. En cas d’échec, il est en <strong>état de choc</strong>.
        </p>

        <BookHeading>L’état de choc</BookHeading>
        <p>
          Un personnage en état de choc subit un malus de -2 à tous ses jets. Ce malus ne s’aggrave pas s’il échoue à un nouveau jet de Sang-froid. Vous gardez le contrôle de votre personnage et décidez de la façon dont sa peur se manifeste.
        </p>
        <p>L’état de choc prend fin de l’une des deux manières suivantes.</p>
        <ul>
          <li>
            <strong>Avec l’aide d’un autre personnage.</strong> Celui-ci lui parle, ce qui coûte son action en combat. Son joueur prononce à voix haute une phrase qui compte pour le personnage effrayé. Aucun jet n’est nécessaire.
          </li>
          <li>
            <strong>Avec du repos.</strong> L’état de choc disparaît après dix minutes de repos, une fois le danger écarté.
          </li>
        </ul>
        <RuleBox label="Exemple" title="Le mort de la crypte">
          <p>
            Dans une crypte, un mort sort de son tombeau. Le MJ demande à chacun un jet de Sang-froid DD 12. Dro’zhan et Oriane réussissent. Iszara obtient 6 sur le dé et ajoute les +2 de sa Perception. Son total de 8 est un échec, et sa joueuse décide qu’elle est prise d’un rire nerveux qu’elle ne peut plus arrêter.
          </p>
          <p>
            À son tour, Dro’zhan renonce à attaquer. Il saisit Iszara par les épaules, et son joueur lui rappelle à voix haute qu’elle a promis à sa fille de rentrer. L’état de choc prend fin aussitôt, et Iszara peut combattre sans malus.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Choisir la bonne compétence">
        <p>La table suivante répond aux hésitations les plus courantes.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Compétence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mentir, bluffer, donner un ordre</td>
                <td>Discours</td>
              </tr>
              <tr>
                <td>Déceler un mensonge</td>
                <td>Perception, DD 10 + le bonus de Discours du menteur</td>
              </tr>
              <tr>
                <td>Lire un texte ancien, reconnaître un symbole</td>
                <td>Savoir</td>
              </tr>
              <tr>
                <td>Déjouer un piège</td>
                <td>Perception pour le repérer, Crochetage pour le désarmer</td>
              </tr>
              <tr>
                <td>Soigner sans magie</td>
                <td>Survie ou Guérison pour relever un personnage à 0 point de Santé, Guérison seulement pour soigner une Blessure</td>
              </tr>
              <tr>
                <td>Enfoncer une porte, porter un blessé</td>
                <td>Athlétisme</td>
              </tr>
              <tr>
                <td>Résister à la peur</td>
                <td>Sang-froid</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Si deux compétences conviennent à une même action, le joueur choisit celle qu’il préfère. Le MJ adapte alors le DD et les conséquences à la méthode employée.
        </p>
        <RuleBox label="Exemple" title="Une porte fermée à clé">
          <p>
            Le groupe est poursuivi et arrive devant une porte fermée à clé. Iszara peut l’enfoncer avec Athlétisme : la porte cède aussitôt, mais tout le couloir l’entend. Dro’zhan peut la crocheter : personne n’entend rien, mais l’opération est longue et les poursuivants se rapprochent. Le MJ annonce ces conséquences, et les joueurs choisissent.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
