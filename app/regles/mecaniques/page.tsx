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
    usage: 'Frapper avec une épée, une hache, une masse, une lance, une dague ou les poings.',
    exemple: 'Attaquer un ennemi (contre sa Garde), ou désarmer un ivrogne sans lui faire de mal (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'Tirer à l’arc et à l’arbalète, lancer un javelot, se servir d’une fronde.',
    exemple: 'Attaquer à distance (contre la Garde), ou trancher une corde d’une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'Parer, bloquer au bouclier, encaisser et bouger en armure lourde.',
    exemple: 'Se défendre (contre l’Attaque), ou tenir une porte pendant que les autres passent (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'Courir, grimper, nager, sauter, porter, résister à la fatigue, esquiver sans armure lourde.',
    exemple: 'Escalader un mur humide (DD 10), ou traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'S’orienter, pister, chasser, camper, soigner avec des bandages et des plantes.',
    exemple: 'Trouver de l’eau dans des collines sèches (DD 10), ou stabiliser un compagnon à terre (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher sans bruit, se fondre dans une foule, préparer une attaque surprise.',
    exemple: 'Contourner une sentinelle qui pense à autre chose (DD 10), ou une sentinelle qui vous cherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Ouvrir une serrure, désamorcer un piège, saboter un mécanisme.',
    exemple: 'Ouvrir un coffre de marchand (DD 10), ou bloquer une herse sans que cela se voie (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Faire les poches, escamoter un objet, échanger deux documents sous le nez de quelqu’un.',
    exemple: 'Prendre une clé à une ceinture (DD 12), puis la remettre en place une fois que l’on s’en est servi (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Convaincre, marchander, mentir, intimider, commander des hommes.',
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
    usage: 'Lancer le feu, le givre ou la foudre pour blesser à distance ou détruire un obstacle.',
    exemple: 'Attaquer (contre la Garde), ou libérer une chaîne prise dans la glace (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Refermer les plaies, purger un poison, repousser les morts-vivants.',
    exemple: 'Soigner en plein combat (DD 10), ou refermer une Blessure pendant une nuit sûre (DD 12).'
  },
  {
    nom: 'Illusion',
    usage: 'Tromper les sens, apaiser, effrayer, disparaître un instant.',
    exemple: 'Étouffer le bruit de vos pas (DD 10), ou devenir invisible le temps de traverser une cour (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Faire venir un serviteur ou une arme d’Oblivion, le monde des démons, relever un mort, renvoyer ce que l’on a appelé.',
    exemple: 'Faire apparaître une dague magique dans sa main alors qu’on est enfermé sans arme (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'Durcir la peau, éclairer, déplacer un objet à distance, forcer une serrure sans outil.',
    exemple: 'Faire venir à soi un trousseau de clés (DD 10), ou marcher sur l’eau (DD 15).'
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
          Les quinze compétences décrivent tout ce que votre personnage sait faire, depuis l’escalade jusqu’à la nécromancie.
          Elles sont réparties en trois familles et leur niveau va de 0 à 10. On peut tenter un jet même dans une compétence à
          0, sauf pour lancer un sort, car il faut au moins un point dans l’école concernée. Le tableau suivant vous aidera à
          vous représenter ce que valent ces chiffres.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Niveau</th>
                <th>Ce que cela représente</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>Aucune formation</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>Des bases solides</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>Un vrai métier, pour lequel on vous paie</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>Un nom connu dans la province</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>L’un des meilleurs de Tamriel</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>Une légende dont on parlera longtemps</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Compétences martiales">
        <p>
          Elles servent à se battre, mais aussi à voyager et à s’en sortir quand le terrain est mauvais. Même un groupe de
          savants aura besoin que quelqu’un sache allumer un feu sous la pluie.
        </p>
        <Tableau liste={MARTIALES} />
      </BookSection>

      <BookSection title="Compétences discrètes">
        <p>
          Vous trouverez ici les compétences des voleurs, et aussi celles des diplomates, qui ont plus de points communs qu’ils
          ne veulent bien l’admettre. Perception est la plus demandée de toutes, prenez-la si vous hésitez.
        </p>
        <Tableau liste={DISCRETES} />
      </BookSection>

      <BookSection title="Écoles de magie">
        <p>
          Chaque école est une compétence à part entière. On peut très bien n’en pratiquer qu’une, comme un soldat qui aurait
          appris à refermer les plaies.
        </p>
        <Tableau liste={MAGIQUES} />
        <p>
          Lancer un sort coûte des points de Magie. Les coûts et les effets sont expliqués dans la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          Chaque personnage connaît vraiment un sujet. Il l’a appris dans son métier, au temple, auprès de sa famille ou en fréquentant des gens qu’il aurait mieux fait d’éviter. Il a +4 dans ce domaine et 0 dans tous les autres. Vous pouvez choisir les Dwemers (un peuple d’ingénieurs disparu, dont on fouille les ruines), les Daedra (les êtres souvent dangereux qui vivent en Oblivion, un autre monde), la politique, le ciel et les étoiles, le commerce, la guerre, la religion, l’histoire elfique, ou proposer autre chose au MJ.
        </p>
        <p>
          On teste le Savoir pour déchiffrer un texte, reconnaître un objet, se souvenir d’un détail ou comprendre à quoi sert
          une machine. Si votre domaine touche le sujet de près, le MJ vous donne l’essentiel sans vous faire lancer le dé,
          puisque vous l’avez étudié. Le jet sert alors à obtenir le détail supplémentaire, celui qui donne un avantage.
        </p>
        <RuleBox label="Règle" title="Rater un jet de Savoir">
          <p>
            Une enquête ne doit pas s’arrêter parce que quelqu’un a mal lancé son dé. Si l’indice est indispensable pour continuer, le MJ le donne quand même et ajoute une complication. Le personnage peut y passer des heures, être obligé d’interroger quelqu’un qui ira tout répéter, ou mal comprendre une partie du texte. Dans ce dernier cas, le MJ prévient les joueurs qu’il y a une erreur quelque part.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Il y a des choses auxquelles même un vétéran n’est pas préparé, comme un Daedra qui prononce son nom ou un mort qui
          se relève. Le MJ demande alors un test de Sang-froid. Le joueur lance 1d20 et ajoute, au choix, sa meilleure école de
          magie ou sa Perception, car on supporte mieux ce que l’on comprend ou ce que l’on a vu venir.
        </p>
        <p>
          Si le test est réussi, le personnage tient bon. S’il est raté, il subit -2 à tous ses jets jusqu’à ce qu’un allié l’aide à se reprendre. Cet allié y passe son action et lui dit une phrase qui compte pour lui, par exemple le nom de sa fille ou une promesse qu’il lui a faite. Son joueur prononce vraiment cette phrase à la table, et le -2 disparaît. Ces moments sont souvent parmi les plus beaux de la partie, alors ne les expédiez pas.
        </p>
        <p>
          Personne ne perd jamais le contrôle de son personnage. C’est le joueur qui décide comment la peur se voit, et s’il
          préfère trembler, crier ou se mettre à plaisanter.
        </p>
      </BookSection>

      <BookSection title="Laquelle lancer ?">
        <p>Voici les cas qui font hésiter le plus souvent en cours de partie.</p>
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
                <td>Perception, DD 10 + le Discours du PNJ</td>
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
                <td>Survie, pour stabiliser seulement</td>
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
          Si deux compétences conviennent, laissez le joueur choisir et raconter la scène en conséquence. Le MJ peut adapter le
          DD et les suites. Une porte enfoncée à l’épaule s’ouvre plus vite qu’une serrure crochetée, par exemple, mais tout le
          couloir l’aura entendue.
        </p>
      </BookSection>
    </BookPage>
  )
}
