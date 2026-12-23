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
    usage: 'L’épée, la hache, la dague et les poings.',
    exemple: 'Toucher un ennemi (DD : sa Garde). Désarmer un ivrogne sans le blesser (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'L’arc, l’arbalète, la fronde et le javelot.',
    exemple: 'Toucher un ennemi de loin (DD : sa Garde). Trancher une corde d’une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'La parade, le bouclier et l’armure lourde, portée sans gêne.',
    exemple: 'Parer un coup (DD : l’Attaque de l’ennemi). Tenir une porte pendant la fuite des autres (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'La course, l’escalade, la nage et la force. Sans armure lourde, sert aussi à esquiver.',
    exemple: 'Escalader un mur humide (DD 10). Traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'L’orientation, la chasse, les traces et les nuits dehors. Sert aussi pour les bandages et les potions.',
    exemple: 'Trouver une source dans des collines sèches (DD 10). Relever un ami tombé à 0 Santé (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher en silence, se fondre dans une foule, attaquer par surprise.',
    exemple: 'Contourner un garde distrait (DD 10) ou un garde à votre recherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Les serrures sans clé, les pièges et les mécanismes.',
    exemple: 'Ouvrir le coffre d’un marchand (DD 10). Bloquer discrètement la grille d’un château (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Vider une poche, cacher un objet dans sa manche, échanger deux papiers sous le nez de leur propriétaire.',
    exemple: 'Voler la clé d’un garde à sa ceinture (DD 12). La lui rendre à son insu (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Persuader, mentir, menacer, marchander, commander.',
    exemple: 'Payer moins cher au marché (DD 10). Rallier des soldats en fuite (DD 13).'
  },
  {
    nom: 'Perception',
    usage: 'Repérer un détail, un mensonge ou une embuscade, fouiller une pièce, réagir le premier.',
    exemple: 'Jouer avant les ennemis dans un combat (DD 12). Remarquer une dalle piégée (DD 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Le feu, la glace et la foudre, contre un ennemi ou un objet.',
    exemple: 'Toucher un ennemi (DD : sa Garde). Dégager une chaîne prise dans la glace (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Les plaies, les poisons et la lutte contre les morts-vivants.',
    exemple: 'Rendre de la Santé avec un sort (DD 10). Soigner une Blessure pendant une nuit sûre (DD 12, sans Magie).'
  },
  {
    nom: 'Illusion',
    usage: 'Les mirages, les faux bruits, le calme, la peur et l’invisibilité.',
    exemple: 'Étouffer ses pas (DD 10). Traverser une cour, invisible (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Appeler une arme ou une créature de l’Oblivion, le monde des Daedra, puis la renvoyer. Sert aussi à relever un mort.',
    exemple: 'Faire apparaître une dague dans sa main vide (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'La lumière, la peau dure comme du bois, les objets déplacés à distance et les serrures ouvertes sans outil.',
    exemple: 'Attirer des clés jusqu’à sa main (DD 10). Marcher sur l’eau (DD 15).'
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
          En Tamriel, tout s’apprend, l’épée comme le mensonge, et même l’art de faire naître une flamme dans sa main. Dans le jeu, ces talents tiennent en quinze compétences, chacune avec son niveau. Voici ce que valent un +2 et un 0 quand il faut quitter une auberge en vitesse.
        </p>
        <RuleBox label="Exemple" title="Deux façons de quitter une auberge">
          <p>
            Nadia joue Iszara, une guerrière. Chloé joue Oriane, une mage. Des soldats montent l’escalier de l’auberge, et il ne reste que la fenêtre.
          </p>
          <p>
            « Je descends le long du mur », dit Nadia. Il a plu et la pierre glisse. Le MJ demande de l’Athlétisme, DD 10. Iszara a +2 et le dé fait 9. Ça donne 11, elle touche le sol sans une égratignure.
          </p>
          <p>« Et moi, je saute, dit Chloé. J’ai combien en Athlétisme ? Ah. Zéro. »</p>
          <p>
            C’est aussi DD 10, et elle fait 7. Il lui manque 3 points, donc elle réussit avec un prix, un petit ennui.
          </p>
          <p>« Tu tombes sur quelque chose de mou, dit le MJ. Tu n’as rien. L’odeur, par contre, va rester un moment. »</p>
        </RuleBox>
        <p>
          Le dé, le DD et les réussites avec un prix sont expliqués dans <Link href="/regles">les règles</Link>. Un débutant a trois compétences à +4, trois à +2 et neuf à 0.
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
                <td>C’est votre métier, et on vous paie bien</td>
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
                <td>Vous êtes une légende, même en dehors de Tamriel</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Tout se tente, même à 0, sauf les sorts, qui demandent au moins +1 dans leur école. Les bandages et les points de suture ne sont pas des sorts, donc n’importe qui peut les essayer avec Guérison.
        </p>
      </BookSection>

      <BookSection title="Combat et terrain">
        <p>
          Voici les compétences des guerriers et des voyageurs. Deux mots du tableau viennent du combat : la <strong>Garde</strong> d’un ennemi est le DD pour le toucher, et son <strong>Attaque</strong> le DD pour éviter ses coups.
        </p>
        <Tableau liste={MARTIALES} />
        <p>
          Prenez au moins un pisteur dans le groupe, avec de la Survie, car vous dormirez souvent dehors.
        </p>
        <RuleBox label="Exemple" title="Un feu sous la pluie">
          <p>« Vous êtes trempés, dit le MJ. Tout le bois est mouillé, et Dro’zhan sent le chien. »</p>
          <p>« Le chat », corrige Bastien.</p>
          <p>
            « Je cherche une souche morte et je prends le bois sec à l’intérieur », dit Nadia. L’idée est bonne, et le MJ demande de la Survie, DD 12. Iszara a +4. Le dé fait 11, ça donne 15, et ils dorment au chaud.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ruse et parole">
        <p>
          Voici les compétences des voleurs, des espions et des ambassadeurs. En cas d’hésitation, choisissez Perception, utile à chaque séance et dès le début de chaque combat. Pensez aussi à un beau parleur, avec du Discours.
        </p>
        <Tableau liste={DISCRETES} />
        <RuleBox label="Exemple" title="L’aubergiste n’a plus de chambre">
          <p>« Complet, dit l’aubergiste sans lever les yeux. Essayez au village suivant. »</p>
          <p>« Est-ce qu’il ment ? » demande Bastien.</p>
          <p>
            C’est à la Perception de le dire. Le DD est de 10 + le Discours du menteur, et l’aubergiste a +2, donc il faut faire 12. Dro’zhan a +4 et le dé fait 10. Ça donne 14, c’est réussi.
          </p>
          <p>
            « Derrière lui, il y a six clés accrochées au mur, dit le MJ. Et il regarde tes oreilles. Il ne loue pas aux Khajiits. »
          </p>
          <p>« Dro’zhan s’assoit au comptoir, dit Bastien. Il a tout son temps. »</p>
        </RuleBox>
      </BookSection>

      <BookSection title="Écoles de magie">
        <p>
          Il existe cinq écoles de magie, et chacune est une compétence séparée. Une seule peut suffire, comme à ces soldats qui ne connaissent que la Guérison, apprise pour leurs camarades. Le groupe a d’ailleurs besoin d’au moins un guérisseur.
        </p>
        <Tableau liste={MAGIQUES} />
        <RuleBox label="Exemple" title="Les clés sont de l’autre côté des barreaux">
          <p>« Je fais voler les clés jusqu’à moi », dit Bastien.</p>
          <p>« Avec quoi ? Tu as 0 en Altération, répond le MJ. Tu tends la main, et les clés te regardent. »</p>
          <p>
            Oriane, elle, a +4 en Altération. Le DD est de 10. Chloé fait 9, plus 4, ça donne 13, et le trousseau traverse la pièce.
          </p>
          <p>« J’allais y arriver », dit Bastien.</p>
        </RuleBox>
        <p>
          Un sort coûte des points de Magie, et ils sont limités. Les prix et d’autres exemples sont dans la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          Le Savoir est le sujet favori de votre personnage, appris dans son métier, en famille ou dans les livres. Il a +4 dans ce domaine et 0 dans les autres. Choisissez-le dans cette liste, ou inventez le vôtre avec l’accord du MJ.
        </p>
        <ul>
          <li>les Dwemers, un peuple d’inventeurs disparu, aux ruines pleines de machines</li>
          <li>la politique impériale</li>
          <li>les Daedra, les êtres puissants et dangereux de l’Oblivion</li>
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
          Devant un vieux texte, un objet étrange ou une machine de votre domaine, le MJ vous donne l’essentiel sans jet. Le dé sert à en apprendre davantage.
        </p>
        <RuleBox label="Exemple" title="Une porte qui souffle">
          <p>
            Au fond d’une ruine, une porte de métal bloque le passage. Elle est tiède, et elle souffle par le bas. Dro’zhan, le voleur joué par Bastien, connaît ses constructeurs, les Dwemers.
          </p>
          <p>« Pas besoin de dé, dit le MJ à Bastien. Cette porte marche à la vapeur, et la vapeur arrive encore. »</p>
          <p>« Après presque quatre mille ans ? Bon. Comment je l’ouvre ? »</p>
          <p>
            Là, il en demande plus, donc il lance le dé. Le DD est de 12, il fait 10, plus 4, ça donne 14. Le MJ lui montre du doigt un coin de la table. « Il y a trois robinets. C’est celui du milieu. Les deux autres, n’y touche pas. »
          </p>
          <p>« Il se passe quoi, avec les deux autres ? » demande Chloé.</p>
        </RuleBox>
        <RuleBox label="Règle" title="Quand on rate un jet de Savoir">
          <p>
            Cette règle est pour le MJ. Un indice indispensable à l’histoire est toujours donné, même après un échec. L’échec ajoute seulement un ennui, par exemple :
          </p>
          <ul>
            <li>le texte a demandé des heures de lecture ;</li>
            <li>le personnage a consulté un libraire, et ce libraire va tout raconter au quartier ;</li>
            <li>une partie de l’indice est fausse, et vous prévenez les joueurs qu’une erreur s’y cache, pour leur laisser une chance de la trouver.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Un mort se relève, un démon appelle quelqu’un par son nom, et même un vieux soldat peut paniquer. Le MJ demande alors un test de Sang-froid et annonce un DD.
        </p>
        <p>
          Le Sang-froid s’ajoute aux quinze compétences, sans rien à choisir. Il est égal à votre Perception ou à votre meilleure école de magie, la plus haute des deux, et l’assistant de création le calcule pour vous.
        </p>
        <ul>
          <li><strong>Réussite :</strong> votre personnage tient bon.</li>
          <li><strong>Échec, même d’un point :</strong> il est sous le choc, avec -2 à tous ses jets. Une deuxième frayeur n’aggrave pas ce malus.</li>
          <li><strong>Pour le ramener à lui :</strong> un autre personnage lui parle, et cela prend son action en plein combat. Son joueur prononce à voix haute, à la table, une phrase importante pour le personnage effrayé, et le -2 disparaît sans jet.</li>
          <li><strong>Sans aide :</strong> le -2 disparaît après dix minutes de repos, une fois le danger passé.</li>
        </ul>
        <p>
          Votre personnage reste à vous, même terrifié, et vous choisissez la forme de sa peur.
        </p>
        <RuleBox label="Exemple" title="Le mort de la crypte">
          <p>
            « Le couvercle du tombeau glisse, dit le MJ. Une main sort, puis une épaule. Il porte encore son casque. Sang-froid, tout le monde, DD 12. »
          </p>
          <p>
            Bastien et Chloé réussissent. Nadia fait 6 et ajoute les +2 de sa Perception, ça donne 8. C’est raté, et Iszara a -2 à tous ses jets.
          </p>
          <p>« Comment elle a peur ? » demande le MJ.</p>
          <p>« Elle rit, dit Nadia. Elle rit et elle n’arrive plus à s’arrêter. »</p>
          <p>
            Bastien pourrait tirer sur le mort. Il dépense son action autrement. « Dro’zhan l’attrape par les épaules et lui dit : Regarde-moi. Ta fille t’attend, et tu lui as promis de rentrer. »
          </p>
          <p>
            Nadia avait parlé de cette fille une seule fois, le premier soir. Le MJ laisse passer un moment, puis il enlève le -2. « Le mort est debout, maintenant. À qui le tour ? »
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Quelle compétence lancer ?">
        <p>Les hésitations les plus courantes sont dans ce tableau.</p>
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
                <td>Perception, contre 10 + le Discours du menteur</td>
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
                <td>Survie ou Guérison pour relever un ami à 0 Santé, Guérison seulement pour une Blessure</td>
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
          Si deux compétences conviennent, le joueur choisit la sienne, et le MJ adapte le DD et les conséquences.
        </p>
        <RuleBox label="Exemple" title="Une porte et deux idées">
          <p>« La porte est fermée à clé, dit le MJ. Et vous entendez des bottes à l’étage du dessous. »</p>
          <p>« Je l’enfonce », dit Nadia.</p>
          <p>« Je l’ouvre », dit Bastien en même temps.</p>
          <p>
            Le MJ leur dit ce que chaque idée coûte. « Avec Athlétisme, vous êtes dehors tout de suite, mais tout le couloir vous entend. Avec Crochetage, personne n’entend rien, mais c’est long, et les bottes montent. »
          </p>
          <p>« Combien de bottes ? » demande Chloé.</p>
          <p>« Beaucoup. »</p>
          <p>« Nadia, enfonce la porte. »</p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
