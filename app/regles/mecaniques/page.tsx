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
    exemple: 'Attaquer un ennemi (contre sa Garde), désarmer un ivrogne sans le blesser (DD 12).'
  },
  {
    nom: 'Archerie',
    usage: 'Tirer à l’arc et à l’arbalète, lancer un javelot, se servir d’une fronde.',
    exemple: 'Attaquer à distance (contre la Garde), trancher une corde d’une flèche (DD 15).'
  },
  {
    nom: 'Défense',
    usage: 'Parer, bloquer au bouclier, encaisser et bouger en armure lourde.',
    exemple: 'Se défendre (contre l’Attaque), tenir une porte pendant que les autres passent (DD 12).'
  },
  {
    nom: 'Athlétisme',
    usage: 'Courir, grimper, nager, sauter, porter, résister à la fatigue, esquiver sans armure lourde.',
    exemple: 'Escalader un mur humide (DD 10), traverser une rivière en crue (DD 13).'
  },
  {
    nom: 'Survie',
    usage: 'S’orienter, pister, chasser, camper, soigner avec des bandages et des plantes.',
    exemple: 'Trouver de l’eau dans des collines sèches (DD 10), stabiliser un compagnon à terre (DD 10).'
  }
]

const DISCRETES: readonly Competence[] = [
  {
    nom: 'Furtivité',
    usage: 'Se cacher, marcher sans bruit, se fondre dans une foule, préparer une attaque surprise.',
    exemple: 'Contourner une sentinelle distraite (DD 10), une sentinelle qui vous cherche (DD 13).'
  },
  {
    nom: 'Crochetage',
    usage: 'Ouvrir une serrure, désamorcer un piège, saboter un mécanisme.',
    exemple: 'Ouvrir un coffre de marchand (DD 10), bloquer une herse sans que cela se voie (DD 14).'
  },
  {
    nom: 'Vol à la tire',
    usage: 'Faire les poches, escamoter un objet, échanger deux documents sous le nez de quelqu’un.',
    exemple: 'Prendre une clé à une ceinture (DD 12), la remettre en place ensuite (DD 14).'
  },
  {
    nom: 'Discours',
    usage: 'Convaincre, marchander, mentir, intimider, commander des hommes.',
    exemple: 'Faire baisser un prix (DD 10), rallier des soldats qui fuient (DD 13).'
  },
  {
    nom: 'Perception',
    usage: 'Remarquer un détail, fouiller une pièce, sentir un mensonge, réagir avant l’ennemi.',
    exemple: 'Agir en premier au combat (DD 12), repérer une dalle piégée (DD 12).'
  }
]

const MAGIQUES: readonly Competence[] = [
  {
    nom: 'Destruction',
    usage: 'Feu, givre, foudre : blesser à distance ou détruire un obstacle.',
    exemple: 'Attaquer (contre la Garde), faire fondre une chaîne prise dans la glace (DD 10).'
  },
  {
    nom: 'Guérison',
    usage: 'Refermer les plaies, purger un poison, repousser les morts-vivants.',
    exemple: 'Soigner en plein combat (DD 10), refermer une Blessure pendant une nuit sûre (DD 12).'
  },
  {
    nom: 'Illusion',
    usage: 'Tromper les sens, apaiser, effrayer, disparaître un instant.',
    exemple: 'Étouffer le bruit de vos pas (DD 10), devenir invisible le temps de traverser une cour (DD 15).'
  },
  {
    nom: 'Conjuration',
    usage: 'Appeler un serviteur ou une arme d’Oblivion, relever un mort, renvoyer ce qui a été appelé.',
    exemple: 'Faire apparaître une dague daedrique dans une cellule vide (DD 10).'
  },
  {
    nom: 'Altération',
    usage: 'Durcir la peau, éclairer, déplacer un objet à distance, forcer une serrure sans outil.',
    exemple: 'Faire venir à soi un trousseau de clés (DD 10), marcher sur l’eau (DD 15).'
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
          Il y a quinze compétences, réparties en trois familles. On peut tenter un jet dans une compétence à 0, sauf pour lancer un sort : il faut au moins un point dans l’école. Leur niveau va de 0 à 10.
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
                <td>Un métier : on vous paie pour cela</td>
              </tr>
              <tr>
                <td>+6</td>
                <td>Un nom connu dans la province</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>Un des meilleurs de Tamriel</td>
              </tr>
              <tr>
                <td>+10</td>
                <td>Une légende, on en fera des chansons fausses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Compétences martiales">
        <Tableau liste={MARTIALES} />
      </BookSection>

      <BookSection title="Compétences discrètes">
        <Tableau liste={DISCRETES} />
      </BookSection>

      <BookSection title="Écoles de magie">
        <Tableau liste={MAGIQUES} />
        <p>
          Lancer un sort coûte de la Magie. Les coûts et les effets sont dans la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Le Savoir">
        <p>
          Chaque personnage connaît vraiment un sujet, grâce à son métier, son temple, sa famille ou ses mauvaises
          fréquentations. Il a +4 dans ce domaine et 0 dans les autres. Exemples de domaines : Dwemers, politique, Daedra,
          ciel et étoiles, commerce, guerre, religion, histoire elfique.
        </p>
        <p>
          On teste le Savoir pour déchiffrer, identifier, se souvenir ou comprendre à quoi sert une machine. Si votre domaine
          touche le sujet de près, vous apprenez l’essentiel sans lancer le dé ; le jet sert à obtenir le détail qui donne un
          avantage.
        </p>
        <RuleBox label="Règle" title="Rater un jet de Savoir">
          <p>
            Un indice indispensable n’est jamais perdu. En cas d’échec, le MJ le donne quand même avec une complication :
            la réponse prend des heures, il faut interroger quelqu’un qui parlera, ou une partie du texte est mal comprise et
            le MJ le dit.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Sang-froid">
        <p>
          Certaines choses font lâcher une arme à un vétéran : un Daedra qui prononce votre nom, un mort qui se relève, une voix dans une pièce vide. Le MJ demande alors un test de Sang-froid. Le joueur lance
          1d20 et ajoute sa meilleure école de magie ou sa Perception, au choix.
        </p>
        <ul>
          <li>
            <strong>Réussite :</strong> le personnage tient bon.
          </li>
          <li>
            <strong>Échec :</strong> il subit -2 à tous ses jets jusqu’à ce qu’un allié le ramène, par une action et une
            phrase qui compte pour lui.
          </li>
        </ul>
        <p>On ne perd jamais le contrôle de son personnage : le joueur décide comment la peur se voit.</p>
      </BookSection>

      <BookSection title="Laquelle lancer ?">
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
          Si deux compétences conviennent, le joueur choisit et raconte en conséquence. Le MJ peut changer le DD : forcer une
          porte à l’épaule va plus vite que la crocheter, et tout le couloir est au courant.
        </p>
      </BookSection>
    </BookPage>
  )
}
