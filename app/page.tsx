import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export default function Page() {
  return (
    <BookPage>
      <Hero
        tall
        art="home"
        eyebrow="Jeu de rôle dans l’univers des Elder Scrolls"
        title="Au-delà de Nirn"
        subtitle="Une campagne en quinze scénarios, d’une prison de montagne jusqu’à la lune."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Créer un personnage
        </Link>
        <Link href="/regles" className="ui-button">
          Lire les règles
        </Link>
        <Link href="/campagne" className="ui-button">
          Maître du jeu
        </Link>
      </div>

      <BookSection title="Introduction">
        <p>
          Au-delà de Nirn est une campagne de jeu de rôle, c’est-à-dire une longue aventure que l’on joue à plusieurs, autour d’une table, en une quinzaine de soirées. Ce site contient tout ce qu’elle demande : les règles du jeu, la description du monde, la création des personnages et les quinze scénarios destinés au maître du jeu.
        </p>
        <p>
          L’histoire se déroule dans le monde des jeux vidéo The Elder Scrolls, dont le plus connu est Skyrim. C’est un monde médiéval où la magie existe, où des ruines abritent des machines plus vieilles que les royaumes et où deux lunes éclairent la nuit. Il n’est pas nécessaire d’avoir joué à ces jeux.
        </p>

        <BookHeading>L’aventure</BookHeading>
        <p>
          Les personnages sont prisonniers d’une forteresse isolée dans les montagnes. Une nuit, des soldats venus d’un royaume voisin l’attaquent, avec l’ordre de ne laisser aucun témoin. Les personnages profitent de l’assaut pour s’évader, et leurs poursuivants ne tardent pas à retrouver leurs traces.
        </p>
        <p>
          Au cours de leur fuite, ils découvrent la raison de cette attaque. La faction qui l’a ordonnée reconstruit en secret une arme ancienne, assez puissante pour décider seule de l’issue d’une guerre. Le moyen de l’arrêter se trouve sur la plus grande des deux lunes. Pour l’atteindre, les fugitifs doivent réunir des alliés, retrouver un savoir perdu et construire un navire capable de quitter le monde.
        </p>
        <p>
          Ce monde s’appelle Nirn, et il donne son titre à la campagne.
        </p>
      </BookSection>

      <BookSection title="Qu’est-ce qu’un jeu de rôle ?">
        <p>
          Dans un jeu de rôle, les participants racontent une histoire ensemble. Chaque joueur interprète un seul personnage, dont il décide les actes et les paroles. L’un des participants tient une place différente, celle du maître du jeu, ou MJ. Il décrit les lieux, joue tous les autres habitants du monde et applique les règles.
        </p>
        <p>
          La partie prend la forme d’une conversation. Le MJ expose une situation, les joueurs annoncent ce que font leurs personnages, et le MJ décrit ce qui en résulte. Lorsqu’une action peut échouer et que cet échec aurait des conséquences, le joueur lance un dé à vingt faces, y ajoute la compétence de son personnage et compare le total à un degré de difficulté, ou DD. Plus l’action est difficile, plus ce nombre est élevé.
        </p>
        <p>
          Personne ne gagne ni ne perd la partie. Les joueurs forment un groupe qui poursuit un but commun, et le MJ n’est pas leur adversaire. Les choix du groupe modifient la suite de l’histoire, et un allié sauvé ou abandonné dans un scénario peut reparaître plusieurs soirées plus tard.
        </p>

        <RuleBox label="Exemple" title="Un moment de jeu">
          <p>
            Louise joue Hilde, une guerrière du nord. Bastien joue Dro’zhan, un voleur du peuple des hommes-chats. Leurs personnages dînent dans une auberge.
          </p>
          <p>
            <strong>Le MJ.</strong> « Deux soldats entrent. Ils cherchent des fidèles de Talos, un dieu interdit, et fouillent les clients table après table. La vôtre est la prochaine. Que faites-vous ? »
          </p>
          <p>
            <strong>Louise.</strong> « Hilde porte une amulette de Talos. Je la glisse dans ma botte. »
          </p>
          <p>
            <strong>Le MJ.</strong> « Fais un jet de Furtivité, DD 12. »
          </p>
          <p>
            <strong>Louise.</strong> « J’ai obtenu 7 au dé, et 2 en Furtivité. Cela fait 9. »
          </p>
          <p>
            <strong>Le MJ.</strong> « Il te manque 3 points. L’action réussit, avec une complication. Les soldats n’ont rien vu, mais ton voisin de table a suivi ton geste, et il te regarde fixement. »
          </p>
          <p>
            <strong>Bastien.</strong> « Dro’zhan se penche vers lui et pose une pièce d’or devant son verre. »
          </p>
          <p>
            Lorsqu’il manque de 1 à 4 points pour atteindre le DD, l’action réussit malgré tout, mais entraîne une complication. Au-delà, elle échoue.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut pour jouer">
        <p>
          La campagne est conçue pour trois à six participants, maître du jeu compris. Le matériel se limite à des crayons, du papier, une fiche par personnage et un jeu de dés à 4, 6, 8, 10 et 20 faces, que toute la table peut partager.
        </p>
        <p>
          Les quinze scénarios se jouent dans l’ordre. Chacun dure de trois à cinq heures, soit une soirée. Un groupe qui souhaite une campagne plus courte peut s’arrêter après le septième, qui offre une première conclusion à l’histoire. Le voyage vers la lune occupe la seconde moitié.
        </p>
      </BookSection>

      <BookSection title="Par où commencer">
        <BookHeading>Les joueurs</BookHeading>
        <p>
          Chaque joueur commence par <Link href="/creation-kit">créer son personnage</Link>. L’assistant le guide étape par étape et lui propose au besoin une histoire toute prête. Il faut compter un quart d’heure. Le personnage est déjà en prison au début de l’aventure, et son joueur décide de ce qui l’y a conduit : un vol, une prière à un dieu interdit ou une erreur des juges.
        </p>
        <p>
          Il est conseillé de lire ensuite les premières parties des <Link href="/regles">règles</Link>, puis la présentation du peuple de son personnage dans <Link href="/univers/cultures">Peuples et cultures</Link>. Les autres pages de <Link href="/univers">l’univers</Link> peuvent être lues à tout moment et ne révèlent rien de l’intrigue.
        </p>
        <p>
          La partie « Maître du jeu » du menu est réservée à celui qui dirige la campagne. Elle en dévoile tous les événements, y compris la fin.
        </p>

        <BookHeading>Le maître du jeu</BookHeading>
        <p>
          Le maître du jeu lit d’abord les <Link href="/regles">règles</Link>, puis <Link href="/campagne">la présentation de la campagne</Link>, qui résume l’intrigue et explique comment préparer la première séance. Il lui suffit ensuite de lire chaque scénario avant la soirée où il sera joué.
        </p>
      </BookSection>
    </BookPage>
  )
}
