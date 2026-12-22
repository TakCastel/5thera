import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: "Acte III. L'Ombre du Numidium" }

export default function Page() {
  const act = getAct('act-iii')!
  return (
    <BookPage>
      <Hero art="act-iii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Cinq scénarios, soit cinq ou six séances.</p>

      <BookSection title="Où en sont vos joueurs">
        <p>
          Jusqu’ici, les personnages se cachaient. Ils ont fui une prison, enquêté dans une ville où tout le monde
          les surveillait, puis ils sont descendus dans une ruine dwemer dont ils ont rapporté les plans d’un
          vaisseau capable de traverser le Vide. Ils savent que le Thalmor construit quelque chose d’énorme sur la
          côte d’Alinor, sans savoir quoi. Et ils commencent à être connus, ce qui change beaucoup de choses.
        </p>
        <ALire>
          <p>
            Il y a quelques mois, on vous apportait de la soupe froide à travers des barreaux et personne,
            au-dehors, ne savait que vous étiez encore en vie. Aujourd’hui, vous êtes assis dans une salle chauffée.
            On vous a servi du vin. Les gens qui vous font face possèdent des forts et des flottes, et ils vous
            écoutent parler sans vous interrompre.
          </p>
          <p>
            Vous devriez être rassurés. Mais l’un d’eux a posé une feuille devant vous, avec une plume, et il la
            rapproche un peu chaque fois que vous reprenez votre souffle. Par la fenêtre, vous voyez un cavalier
            quitter la cour au galop, puis un deuxième. Vous n’avez pas encore dit oui, et l’on prévient déjà des
            gens que vous ne connaissez pas.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="L’histoire, du début à la fin">
        <p>
          Tout commence à la Cité impériale, avec <Link href={scenarioHref('act-iii/the-weight-of-thrones')}>Le
          Poids des trônes</Link>. Cinq personnes puissantes veulent la même découverte, et le groupe a deux jours
          pour choisir à qui il va la devoir. Il peut négocier avec chacun, mentir, ou envoyer promener tout le
          monde. À la fin, il s’installe dans une forteresse discrète, il lui donne un nom, et le chantier du
          vaisseau commence. Il manque pourtant une pierre d’éthérium pour servir de cœur au navire, et on en
          signale une dans un entrepôt d’Anvil.
        </p>
        <p>
          Les personnages y sont depuis trois jours quand la flotte aldmeri attaque.
          C’est <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, la grande
          bataille de l’acte. Ils défendent une porte ou vont saboter des balistes, et ils s’aperçoivent en chemin
          que l’ennemi se moque un peu de la ville. Il est venu pour la même pierre qu’eux. Au plus fort des
          combats, ils doivent choisir entre la caisse et quarante habitants pris au piège dans un incendie. C’est
          la scène à préparer avec le plus de soin.
        </p>
        <p>
          Dans <Link href={scenarioHref('act-iii/the-rumor-of-walk-brass')}>La Rumeur de Marche-Airain</Link>, ils
          apprennent enfin ce que cachait le chantier d’Alinor. Le Domaine aldmeri a réassemblé le Numidium, le
          géant de laiton dont Tiber Septim s’était servi pour conquérir Tamriel. On ne peut pas le vaincre par les
          armes. Il dérègle le monde autour de lui, au point que le groupe se réveille un matin avec deux souvenirs
          différents de la même nuit. En interrogeant des témoins, les personnages comprennent que le colosse
          s’arrête quand Masser se lève. Un savant nommé <Pnj slug="mananaut-savant-irius-quill">Irius
          Quill</Pnj> connaît l’existence d’un ouvrage ancien, là-haut, qui pourrait l’arrêter pour de bon.
        </p>
        <p>
          Il faut donc finir le vaisseau, et vite, car à la nouvelle lune plus rien ne retiendra le géant. C’est le
          sujet de <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>. Trois pièces
          manquent, qu’il faut aller chercher dans trois endroits dangereux, et pendant ce temps quelqu’un du
          chantier abîme le navire. Enfin, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les
          étoiles</Link> raconte le décollage au-dessus d’un pays en guerre, puis la traversée du Vide, où des
          créatures ont remarqué l’équipage.
        </p>
      </BookSection>

      <BookSection title="Ce que je vous conseille">
        <p>
          Prenez une feuille pour chaque commanditaire. Écrivez-y ce qu’il a donné, ce qu’on lui a promis et ce qu’il ne
          pardonnera pas. Vous en aurez besoin jusqu’au tout dernier scénario, et les joueurs seront stupéfaits qu’on leur
          rappelle une phrase lâchée deux mois plus tôt.
        </p>
        <p>
          Soignez aussi le bastion. C’est la première maison du groupe, il y revient aux scénarios 10 et 11, et plus
          il y sera attaché, plus le sabotage lui fera mal. Donnez un nom au cuisinier, laissez les joueurs
          s’attribuer des chambres, faites revenir la porte qui grince.
        </p>
        <p>
          Une confusion revient à presque toutes les tables, celle des deux pierres d’éthérium. Le fragment de
          l’Airain creux est une clé et servira sur Masser, au Pylône d’Aetherius. La pierre d’Anvil est le cœur du
          vaisseau. Si vos joueurs s’y perdent, faites réagir les deux l’une à l’autre dans une scène : le fragment
          répond au cœur, une note plus haut. Ils ne les mélangeront plus.
        </p>
        <p>
          Quant au Numidium, montrez-le le moins possible. Au scénario 8, quelqu’un raconte avoir aperçu un bras
          dans la brume. Il est absent de la bataille du 9, même si vos joueurs s’attendent à l’y voir. Au 10, ils
          aperçoivent un genou, et surtout ce qui arrive aux gens après son passage. Des témoins qui se contredisent
          inquiètent bien plus qu’une description complète.
        </p>

        <RuleBox title="Deux choses à compter" label="Règle">
          <p>
            La première est l’état du vaisseau. Sa Coque part de 6 et perd 1 point par avarie, sans descendre sous 2
            avant le décollage. Le groupe récolte une avarie s’il travaille sans commanditaire, s’il repêche une
            pierre fêlée ou s’il laisse faire le saboteur.
          </p>
          <p>
            La seconde est l’horloge de la nouvelle lune, à partir du scénario 10. Elle compte huit cases, ou neuf
            si les personnages ont gardé la dépêche de Livia. Le scénario 10 en coche deux au maximum et les trois
            voyages du scénario 11 en prennent cinq, de sorte que ce sont les erreurs et les détours qui la
            remplissent. Quand elle est pleine, le vaisseau part sous les tirs du Domaine et subit une avarie, sauf
            si une attaque sur Alinor a fait diversion.
          </p>
          <p>
            Pendant cet acte, les DD vont de 12 à 17 et les compétences peuvent monter jusqu’à 8. À la fin du
            dernier scénario, chaque personnage gagne un +1 supplémentaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de quitter Nirn">
        <p>
          Gardez un quart d’heure, juste avant le décollage, pour faire le point avec la table. Il faut savoir dans
          quel état est le vaisseau, qui embarque, et ce que le groupe a promis au sujet de la Clé du Treillis, cet
          ouvrage qu’il part chercher. Parlez aussi de ceux qui restent au sol.
        </p>
        <p>
          Demandez ensuite à chaque joueur ce que son personnage regarde en dernier. Une ville, un visage, le toit
          du bastion, peu importe. Notez les réponses et gardez-les pour l’acte IV, quand le groupe verra Nirn tout
          entière depuis Masser et que la maison lui paraîtra très loin.
        </p>
      </BookSection>
    </BookPage>
  )
}
