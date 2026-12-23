import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'

export default function Page() {
  return (
    <BookPage>
      <Hero
        tall
        art="home"
        eyebrow="Jeu de rôle dans l’univers des Elder Scrolls"
        title="Au-delà de Nirn"
        subtitle="Ce soir, vous dormez en prison. Un jour, vous marcherez sur la lune."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Créer un personnage
        </Link>
        <Link href="/regles" className="ui-button">
          Lire les règles
        </Link>
        <Link href="/campagne" className="ui-button">
          Je suis le MJ
        </Link>
      </div>

      <ALire titre="La première nuit">
        <p>
          Au début, vous comptiez les jours en faisant des marques sur le mur. Puis vous avez été malade, vous en avez
          raté quelques-uns, et vous avez laissé tomber. On vous donne une soupe le matin et du pain le soir, quand le
          gardien y pense. Votre voisin de cellule tousse. Vous ne lui avez jamais demandé son nom.
        </p>
        <p>
          Cette nuit, il pleut et vous n’arrivez pas à dormir. Des gens marchent au-dessus de vous. Depuis le temps, vous
          reconnaissez le pas de chaque garde, et ce n’est aucun d’eux. Vous vous redressez dans le noir. Votre voisin ne tousse plus. Il écoute, lui aussi.
        </p>
      </ALire>

      <BookSection title="Ce qui vous attend">
        <p>
          Cette nuit, des soldats attaquent le fort où vous êtes enfermé. Ils tuent tous ceux qu’ils croisent, et vous, vous vous enfuyez. Seulement, vous avez vu leurs visages. À partir de maintenant, on vous cherche partout.
        </p>
        <p>
          Vous vous cacherez dans un village au bord du désert, où l’on peint des yeux bleus au-dessus des portes. Vous descendrez dans une ruine qui fredonne toute seule depuis des milliers d’années. Vous mangerez du pain chaud sur un quai, un matin, juste avant que l’horizon se remplisse de voiles. Et quand il n’y aura plus un seul endroit où fuir, il restera la lune.
        </p>
        <p>
          « Au-delà de Nirn » est une campagne de jeu de rôle. On y joue à plusieurs autour d’une table, avec des dés, dans le monde des jeux vidéo The Elder Scrolls, celui de Skyrim. Vous n’avez pas besoin de les connaître.
        </p>
      </BookSection>

      <BookSection title="Le monde où vous allez jouer">
        <p>
          L’histoire se passe sur un continent qui s’appelle Tamriel. On y trouve des humains, des elfes, des hommes-chats, des hommes-lézards, de la magie et des épées.
        </p>
        <p>
          Deux grandes puissances s’y détestent. D’un côté, il y a l’Empire, dirigé par des humains depuis le centre du continent. De l’autre, il y a le royaume des Hauts-Elfes, sur des îles au sud-ouest. Le parti qui gouverne les Hauts-Elfes s’appelle le Thalmor. Il pense que les elfes valent mieux que tout le monde et qu’ils devraient commander partout.
        </p>
        <p>
          Du temps de vos grands-parents, l’Empire et les Hauts-Elfes se sont fait la guerre. L’Empire a failli perdre. Pour que ça s’arrête, il a donné des terres aux Hauts-Elfes, et il a même accepté d’interdire à son peuple de prier Talos, un dieu que les gens aimaient beaucoup. Dans les villages, certains le prient encore en cachette.
        </p>
        <p>
          Depuis, c’est la paix, mais personne n’y croit vraiment. Le soir, à l’auberge, on raconte de drôles de choses. Un pêcheur dit qu’il a vu passer des navires sans drapeau. Un savant est parti en voyage au printemps et sa femme n’a jamais reçu de lettre.
        </p>
      </BookSection>

      <BookSection title="Pourquoi la lune">
        <p>
          Dans l’univers des Elder Scrolls, voyager dans le ciel n’a rien d’absurde. Le monde où vivent les personnages s’appelle Nirn, et c’est de là que vient le titre. Il y a deux lunes dans son ciel. Tout autour, il y a un grand espace noir qu’on appelle le Vide.
        </p>
        <p>
          Des gens y sont déjà allés. Il y a très longtemps, des elfes ont construit des vaisseaux magiques, les Oiseaux du soleil. Bien plus tard, l’Empire a envoyé ses propres explorateurs. Mais chaque voyage demandait une quantité folle de magie, et on a fini par abandonner.
        </p>
        <p>
          Aujourd’hui, presque tout le monde a oublié. Il reste des carnets que plus personne ne sait lire et de vieilles machines dont on ne connaît plus l’usage. Un aubergiste en a une chez lui. Il y accroche les manteaux.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut pour jouer">
        <p>
          Il faut entre trois et six personnes. L’une d’elles raconte l’histoire et joue tous les gens que les autres rencontrent. On l’appelle le maître du jeu, ou MJ. Les autres sont les joueurs, et chacun crée un personnage.
        </p>
        <p>
          Il faut aussi un jeu de dés de jeu de rôle, avec des dés à 4, 6, 8, 10 et 20 faces. Dans les règles, on les appelle d4, d6, d8, d10 et d20.
        </p>
        <p>
          La campagne complète compte quinze scénarios. Chacun se joue en trois à cinq heures, donc comptez une bonne soirée à chaque fois.
        </p>
        <p>
          Si vous êtes joueur, commencez par les <Link href="/regles">règles</Link>, puis allez <Link href="/creation-kit">créer votre personnage</Link>. Ça prend un quart d’heure. Si vous voulez en savoir plus sur le monde, il y a une partie sur <Link href="/univers">l’univers</Link>.
        </p>
        <p>
          Par contre, n’ouvrez pas la partie « Maître du jeu » dans le menu. Elle raconte toute l’histoire et vous n’auriez plus de surprise.
        </p>
      </BookSection>
    </BookPage>
  )
}
