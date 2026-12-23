import Link from 'next/link'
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
        subtitle="Une campagne de jeu de rôle dans le monde de Skyrim, d’une prison de montagne jusqu’à la lune."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/creation-kit" className="ui-button ui-button--primary">
          Créer un personnage
        </Link>
        <Link href="/regles" className="ui-button">
          Lire les règles
        </Link>
        <Link href="/campagne" className="ui-button">
          Je suis le maître du jeu
        </Link>
      </div>

      <BookSection>
        <p>
          Deux lunes se lèvent chaque soir au-dessus de Tamriel, le continent de cette histoire. La plus grande est rouge, elle s’appelle Masser, et l’Empire des hommes y envoyait autrefois des navires volants. Ces voyages demandaient tant de magie qu’on a dû y renoncer, et aujourd’hui, l’Empire n’arrive même plus à garder ses routes.
        </p>
        <p>
          Il y a soixante ans, les Hauts-Elfes ont failli l’écraser. Pour obtenir la paix, il leur a cédé des terres et il a interdit à son propre peuple de prier Talos, son dieu le plus aimé. Depuis, on le prie la nuit, dans les caves. Pendant ce temps, le Thalmor, le parti au pouvoir chez les Hauts-Elfes, rachète en secret les machines des Dwemers, un peuple disparu depuis des millénaires, et personne ne sait ce qu’il construit avec.
        </p>
        <p>
          Et puis, il y a vous, enfermé à Fort Brisegrès, une prison perdue dans la montagne. Cette nuit, le Thalmor attaque le fort et massacre les gardes et les prisonniers. Si vous arrivez à sortir, il vous poursuivra à travers tout le continent. En chemin, vous découvrirez que le seul moyen de l’arrêter se trouve sur Masser, et il vous faudra reprendre la route des anciens navires.
        </p>
        <p>
          Nirn est le nom de ce monde, d’où le titre de la campagne. On y joue autour d’une table, avec des dés, de trois à six personnes en comptant le maître du jeu, le narrateur de l’histoire.
        </p>
      </BookSection>

      <BookSection title="Qui vous serez dans cette histoire">
        <p>
          Quand la première partie commence, votre personnage dort déjà en prison, et c’est vous qui décidez pourquoi. Il a pu voler un cheval, prier Talos devant le mauvais voisin, ou être arrêté à la place d’un autre. Les gardes lui ont pris ses affaires, et ses compagnons de cellule sont les personnages de vos amis.
        </p>
        <p>
          Vous choisissez aussi son peuple, et l’accueil des gens en dépend beaucoup. Les Rougegardes, par exemple, sont des humains de Lenclume, un pays désertique. Ils ont continué la guerre sans l’Empire et chassé les Hauts-Elfes de chez eux. Un personnage rougegarde y trouvera facilement un toit. Un Haut-Elfe est peut-être un fugitif, chassé par le Thalmor avec toute sa famille, mais personne ne le devine, et beaucoup de portes se fermeront à son arrivée.
        </p>
        <p>
          Si vous n’avez pas d’idée, la page <Link href="/creation-kit">Créer un personnage</Link> vous guide pas à pas et vous propose une histoire toute prête. Comptez un quart d’heure.
        </p>
      </BookSection>

      <BookSection title="À quoi ressemble une partie">
        <p>
          Chaque joueur s’occupe d’un seul personnage et décide de ses actions. Le maître du jeu, ou MJ, décrit les lieux et joue tous les autres personnages. Voici un petit morceau de partie, inventé pour l’exemple, où Louise joue Hilde, une Nordique, et Bastien joue Dro’zhan, un homme-chat.
        </p>
        <p>
          <b>Le MJ.</b> « Il neige et l’auberge est pleine. La porte s’ouvre, et deux justiciers du Thalmor entrent en robe noire. Ils cherchent des fidèles de Talos. Ils vont de table en table et demandent très poliment à voir les amulettes des clients. Votre table est la prochaine. Qu’est-ce que vous faites ? »
        </p>
        <p>
          <b>Louise.</b> « Hilde a une amulette de Talos. Je la décroche et je la laisse tomber dans ma soupe. »
        </p>
        <p>
          <b>Le MJ.</b> « Avec tout ce monde, on pourrait te voir. Lance le dé à vingt faces et ajoute ta Furtivité. Il te faut 12. »
        </p>
        <p>
          <b>Louise.</b> « J’ai fait 7, et j’ai 2 en Furtivité. Ça fait 9. »
        </p>
        <p>
          <b>Le MJ.</b> « Il te manque trois points. C’est tout près, alors tu réussis quand même, mais il t’arrive un petit ennui. Les justiciers n’ont rien remarqué. Ton voisin de table, lui, a reçu de la soupe dans la barbe, et il a vu l’amulette couler au fond de ton bol. »
        </p>
        <p>
          <b>Bastien.</b> « Dro’zhan ramasse le bol de Hilde et tend le sien au voisin. “Prends ma soupe, l’ami. Tu n’as rien vu.” »
        </p>
        <p>
          <b>Le MJ.</b> « Il accepte ta soupe sans te quitter des yeux. Tu as maintenant l’amulette devant toi, et l’un des justiciers vient de s’arrêter derrière ta chaise. »
        </p>
        <p>
          La suite dépend de la réponse de Louise et de Bastien, et le MJ ne la connaît pas plus qu’eux.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on raconte sur les deux lunes">
        <p>
          À côté de Masser, les habitants de Tamriel voient Secunda, une lune plus petite et toute pâle.
        </p>
        <p>
          Les Khajiits, le peuple des hommes-chats, prient les deux lunes. Chez eux, la forme des lunes le jour d’une naissance décide du corps de l’enfant. La plupart ont la taille d’un humain, mais certains restent petits comme des chats, et d’autres sont assez forts pour porter un cavalier. Alors, avant chaque naissance, toute la famille surveille le ciel.
        </p>
        <p>
          Il y a plus d’un siècle, les lunes ont disparu pendant deux ans. À leur retour, le Thalmor a déclaré que c’était grâce à lui. Beaucoup de Khajiits l’ont cru et lui en sont encore reconnaissants. D’autres se demandent comment il pouvait en être aussi sûr.
        </p>
        <p>
          Entre Nirn et les lunes s’étend un grand espace noir, le Vide. Les explorateurs de l’Empire, les Mananautes, devaient s’y préparer longtemps, car un esprit humain le supporte très mal. Bien avant eux, des Elfes avaient déjà volé jusque dans le ciel, et la page <Link href="/univers/histoire">Histoire</Link> raconte leurs voyages.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut pour jouer">
        <p>
          Prévoyez des crayons, du papier et un jeu de dés de jeu de rôle, avec des dés à 4, 6, 8, 10 et 20 faces. Un seul jeu suffit pour toute la table. Vous n’avez pas besoin de connaître les jeux vidéo The Elder Scrolls, car on vous explique le monde au fur et à mesure.
        </p>
        <p>
          La campagne compte quinze scénarios, à jouer dans l’ordre. Chacun dure de trois à cinq heures, donc une bonne soirée. Si quinze soirées vous font peur, on peut s’arrêter après la septième. L’histoire a alors une fin, mais vos personnages n’iront pas sur la lune.
        </p>
        <p>
          Si vous êtes joueur, commencez par créer votre personnage, puis lisez les <Link href="/regles">règles</Link> avant la première partie. Et si vous êtes curieux de la vie des Argoniens ou des repas des Elfes des bois, allez vous promener dans <Link href="/univers">l’univers</Link>. Vous pouvez tout y lire sans rien apprendre de la suite.
        </p>
        <p>
          N’ouvrez pas la partie « Maître du jeu » du menu. Elle raconte toute l’histoire jusqu’à la dernière scène, et seul le MJ doit la connaître. Si c’est vous, commencez par <Link href="/campagne">la page de la campagne</Link>.
        </p>
      </BookSection>
    </BookPage>
  )
}
