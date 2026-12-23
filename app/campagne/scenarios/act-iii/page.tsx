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
          Jusqu’ici, les personnages se cachaient. À l’acte I, ils se sont évadés d’une prison impériale. À
          l’acte II, ils ont enquêté dans une ville pleine d’espions, puis ils sont descendus dans une ruine des
          Dwemers, un peuple d’ingénieurs disparu. Ils en ont rapporté les plans d’un vaisseau capable de
          traverser le Vide, l’espace noir qui sépare leur monde, Nirn, de ses deux lunes. Ils savent aussi que
          le Thalmor, le gouvernement des Hauts-Elfes et l’ennemi de l’Empire, construit quelque chose d’énorme
          sur la côte d’Alinor, sa capitale. Ils ignorent encore quoi.
        </p>
        <p>
          Leur découverte a fait du bruit. Des gens importants veulent maintenant les rencontrer, et le Thalmor
          connaît leurs visages. Dans cet acte, ils vont construire le vaisseau, découvrir ce que préparait
          l’ennemi et s’envoler vers la lune.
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
          Tout commence à la Cité impériale, la capitale de l’Empire,
          avec <Link href={scenarioHref('act-iii/the-weight-of-thrones')}>Le Poids des trônes</Link>. Cinq
          personnes puissantes proposent d’aider le groupe à construire son vaisseau, et chacune demande quelque
          chose en échange. Nous les appelons les commanditaires. Les joueurs ont deux jours pour choisir avec
          qui ils s’allient. Ils peuvent négocier avec chacun, mentir, ou refuser tout le monde. À la fin, ils
          s’installent dans une forteresse discrète, le bastion, à laquelle ils donnent un nom, et le chantier
          commence. Il manque pourtant une pièce essentielle, une grosse pierre d’éthérium, le cristal bleu dont
          l’énergie fera voler le navire. On l’appelle le cœur, et on en signale une dans un entrepôt d’Anvil,
          un port de l’ouest.
        </p>
        <p>
          Les personnages attendent depuis trois jours à Anvil quand la flotte des Hauts-Elfes attaque la ville.
          C’est <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, la grande
          bataille de l’acte. Ils défendent une porte ou vont saboter des machines de guerre, et ils comprennent
          en chemin que cette attaque est une diversion. L’ennemi est venu voler la même pierre qu’eux. Au plus
          fort des combats, ils doivent choisir entre récupérer la caisse qui la contient et sauver quarante
          habitants enfermés dans un bâtiment en feu. C’est la scène à préparer avec le plus de soin.
        </p>
        <p>
          Dans <Link href={scenarioHref('act-iii/the-rumor-of-walk-brass')}>La Rumeur de Marche-Airain</Link>,
          ils apprennent enfin ce que cachait le chantier d’Alinor. Le Thalmor a remonté le Numidium, un géant
          de laiton construit par les Dwemers, avec lequel Tiber Septim, le premier empereur, avait autrefois
          conquis tout le continent. On ne peut pas le blesser. Il dérègle aussi le monde autour de lui, au
          point que le groupe se réveille un matin avec deux souvenirs différents de la même nuit. En
          interrogeant des témoins, les personnages comprennent que le géant s’arrête chaque fois que Masser, la
          grande lune rouge, est dans le ciel. Un savant
          nommé <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> leur explique qu’il existe sur cette
          lune une machine ancienne, la Clé du Treillis, qui pourrait l’arrêter pour de bon.
        </p>
        <p>
          Il faut donc finir le vaisseau, et vite. Dans trois semaines, à la nouvelle lune, Masser disparaîtra
          du ciel et plus rien ne retiendra le géant. C’est le sujet
          de <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>. Le groupe va
          chercher trois pièces dans trois endroits dangereux, et pendant ce temps un employé du chantier, payé
          par le Thalmor, sabote le navire.
          Enfin, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> raconte le
          décollage au-dessus d’un pays en guerre, puis la traversée du Vide, où des Daedra, des créatures
          démoniaques, attaquent l’équipage. Le vaisseau se pose sur Masser, et l’acte IV commence.
        </p>
      </BookSection>

      <BookSection title="Ce que je vous conseille">
        <p>
          Prenez une feuille pour chacun des cinq commanditaires. Écrivez-y ce qu’il a donné au groupe, ce qu’on
          lui a promis et ce qu’il ne pardonnerait pas. Au scénario 15, le dernier de la campagne, ils viendront
          demander des comptes, et les joueurs seront stupéfaits qu’on leur rappelle une phrase lâchée deux mois
          plus tôt.
        </p>
        <p>
          Soignez aussi le bastion. C’est la première maison du groupe, il y revient aux scénarios 10 et 11, et
          plus il y sera attaché, plus le sabotage lui fera mal. Donnez un nom au cuisinier, laissez les joueurs
          choisir leurs chambres, et reparlez des détails qu’ils inventent, comme une porte qui grince.
        </p>
        <p>
          Une confusion revient à presque toutes les tables, parce qu’il y a deux pierres d’éthérium. La petite,
          qu’on appelle le fragment, a été trouvée à l’acte II dans la ruine de l’Airain creux. C’est une clé,
          qui servira sur Masser à mettre en marche la machine ancienne. La grosse, trouvée à Anvil, est le cœur
          du vaisseau et le fait voler. Si vos joueurs s’y perdent, rapprochez les deux dans une scène. Elles se
          mettent à vibrer ensemble, la petite avec un son plus aigu. Ils ne les mélangeront plus.
        </p>
        <p>
          La machine de Masser a d’ailleurs deux noms, elle aussi. Les anciens explorateurs l’appelaient la Clé
          du Treillis, et son vrai nom est le Pylône d’Aetherius. C’est la même chose.
        </p>
        <p>
          Quant au Numidium, montrez-le le moins possible. Au scénario 8, un personnage raconte seulement qu’une
          patrouille a vu un bras de métal dans la brume. Le géant est absent de la bataille du scénario 9, même
          si vos joueurs s’attendent à l’y voir. Au scénario 10, ils aperçoivent son genou, et surtout ce qui
          arrive aux gens après son passage. Des témoins qui se contredisent inquiètent bien plus qu’une
          description complète.
        </p>

        <RuleBox title="Deux choses à compter" label="Règle">
          <p>
            La première est la Coque, c’est-à-dire l’état du vaisseau. Elle commence à 6 et perd 1 point à
            chaque avarie, sans descendre sous 2 avant le décollage. Une avarie est un défaut que le navire
            garde. Le groupe en récolte une s’il a refusé tous les commanditaires, si la pierre d’Anvil s’est
            fêlée ou si le saboteur a pu agir sans être vu. Le scénario 11 en ajoute d’autres.
          </p>
          <p>
            La seconde est l’horloge de la nouvelle lune, qui commence au scénario 10. C’est un cercle divisé en
            huit cases, que vous cochez quand le groupe perd du temps. Il y en a neuf si les personnages ont
            gardé la dépêche de Livia, une lettre du scénario 10 qui leur fait gagner du temps. Le scénario 10
            coche deux cases au maximum, et les trois voyages du scénario 11 en prennent cinq. Il reste donc un
            peu de marge, que les erreurs et les détours viennent réduire. Quand toutes les cases sont cochées,
            le vaisseau doit partir sous les tirs de l’ennemi et subit une avarie. Cela n’arrive pas si le
            groupe a fait attaquer Alinor pour occuper l’armée du Thalmor.
          </p>
          <p>
            Pendant cet acte, les DD vont de 12 à 17 et les compétences peuvent monter jusqu’à 8. À la fin du
            dernier scénario, chaque personnage gagne un +1 supplémentaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de quitter Nirn">
        <p>
          Gardez un quart d’heure, juste avant le décollage, pour faire le point avec la table. Il faut savoir
          dans quel état est le vaisseau, qui embarque et qui reste au sol. Rappelez aussi ce que le groupe a
          promis de faire de la Clé du Treillis, puisque certains alliés veulent la détruire et d’autres la
          garder.
        </p>
        <p>
          Demandez ensuite à chaque joueur ce que son personnage regarde en dernier avant de monter à bord. Une
          ville, un visage, le toit du bastion, peu importe. Notez les réponses et gardez-les pour l’acte IV,
          quand le groupe verra Nirn tout entière depuis Masser et que la maison lui paraîtra très loin.
        </p>
      </BookSection>
    </BookPage>
  )
}
