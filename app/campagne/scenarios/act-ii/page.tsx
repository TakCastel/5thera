import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct } from '@/lib/scenarios'

export const metadata = { title: 'Acte II : La Conspiration de l’aube' }

export default function Page() {
  const act = getAct('act-ii')!
  return (
    <BookPage>
      <Hero art="act-ii" eyebrow="Acte II" title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Quatre scénarios, 14 à 15 heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          À l’acte I, les personnages se sont évadés d’un fort impérial attaqué par le Thalmor, c’est-à-dire par les Hauts-Elfes
          qui dirigent le Domaine aldmeri, le grand ennemi de l’Empire. Ils possèdent tout ou partie d’un dossier que ces
          attaquants cherchaient. À l’acte II, ils découvrent ce que contient ce dossier. Le Thalmor construit une machine
          gigantesque sur la côte d’Alinor, sa capitale, et il va aussi piller l’Airain creux, une ruine perdue dans la
          montagne.
        </p>
        <p>
          Le but des joueurs est d’atteindre cette ruine avant lui et d’en ressortir avec les plans d’un vaisseau capable de
          voyager jusqu’aux lunes. L’acte se termine quand ils ont affronté, convaincu ou semé les mercenaires qui les
          attendent à la sortie. Ils partent alors pour la Cité impériale, où l’on saura peut-être lire ces plans.
        </p>
      </BookSection>

      <BookSection title="Où en sont les personnages">
        <p>
          Ils sont libres, ils n’ont pas d’argent et leur tête est mise à prix. Ils transportent des papiers qu’ils ne comprennent pas
          bien : une liste d’achats de pièces de machines dwemers, l’emplacement codé d’une ruine et un ordre signé d’un
          archimage, Vaelion Sul. Les Dwemers étaient un peuple d’ingénieurs, disparu depuis des milliers d’années. À la fin de
          l’acte I, quelqu’un leur a donné le nom d’une personne capable de leur expliquer tout cela. Elle vit dans une grande
          ville, où ils vont devoir entrer sous un faux nom.
        </p>
        <p>
          Après les courses et les incendies de l’acte précédent, le rythme change. On commence par une enquête, avec des
          auberges, des registres et des gens qu’il faut convaincre de parler. Puis on prend la route des montagnes, on descend
          dans la ruine, et l’on en ressort avec les plans d’un vaisseau conçu pour quitter Nirn, le monde où vivent les personnages.
        </p>
        <ALire>
          <p>
            Depuis trois jours, plus personne ne vous court après. La route s’est élargie, les bornes portent de nouveau des
            noms de villes, et vous croisez des charrettes, des familles, un prêtre sur un âne. Vous devriez être soulagés.
            Pourtant, vous dormez moins bien que dans les collines, et le soir vous choisissez encore la table qui permet de
            voir la porte.
          </p>
          <p>
            Ce matin, un colporteur vous a vendu du pain et un peu de fromage. C’était un bavard. Il vous a parlé du temps, du
            prix de la farine, de son gendre qui ne fait rien de bon. Puis, en vous rendant la monnaie, il vous a demandé si
            vous veniez de la frontière. Vous avez dit que non. Il a hoché la tête, il vous a souhaité bonne route, et vous
            l’avez regardé repartir jusqu’à ce qu’il disparaisse derrière la colline.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Haltevoie ou Sentinelle">
        <p>
          Les joueurs ont choisi leur destination à la fin de l’acte I, et vous ne jouerez que l’une des deux villes.
          L’histoire y est la même, avec une ambiance et des dangers très différents.
        </p>
        <p>
          Haltevoie, en Hauteroche, est une cité de cour et d’archives. Elle appartient à l’Empire. Or l’Empire a signé avec le Thalmor un accord de paix, le Traité de l’Or Blanc, qui
          autorise ses agents à enquêter sur son territoire. Ils se promènent donc en plein jour avec un mandat, et la garde est
          obligée de les aider. Le contact s’y nomme <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>.
          Elle est archiviste et elle a remarqué que le Thalmor lui prenait tous ses livres sur les Dwemers. La montagne où se trouve la ruine est, de ce côté, humide et noyée de brouillard.
        </p>
        <p>
          Sentinelle, en Lenclume, est un grand port rougegarde qui a chassé les Hauts-Elfes par les armes. Le Thalmor n’a pas
          le droit d’y mettre les pieds, et ses agents s’y font passer pour des savants ou des acheteurs d’antiquités. Le
          contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un courtier en caravanes qui a vu passer sur son quai des caisses de pièces dwemers, déclarées comme des chaudrons. La montagne, de ce côté, est sèche et battue par le vent.
        </p>
      </BookSection>

      <BookSection title="L’histoire de l’acte">
        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives">4. La Ville de papier et de couteaux</Link>
        </BookHeading>
        <p>
          Les personnages passent la porte de la ville, trouvent où dormir et cherchent à rencontrer leur contact, qui se cache parce qu’il a peur du Thalmor. Une fois en confiance, le contact lit le dossier et leur explique que quelqu’un construit une
          machine énorme sur la côte d’Alinor. Il sait aussi que des agents du Thalmor doivent se réunir en secret le lendemain soir. En allant les espionner, le groupe apprend qu’une expédition se prépare à partir pour une ruine appelée l’Airain creux.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/quiet-work-and-sharp-teeth">5. Travail discret, dents longues</Link>
        </BookHeading>
        <p>
          Il leur manque l’emplacement exact de cette ruine, que l’on mesure à partir d’une vieille borne de pierre perdue dans la
          campagne. Leur contact connaît des gens qui peuvent les aider à la trouver, à condition qu’on leur rende service. Il
          propose trois affaires : un hameau pillé chaque nuit, une auberge où l’on vole les clients et une caravane bloquée
          devant un col fermé. Une seule suffit pour obtenir l’emplacement. En accepter une deuxième rapporte une récompense et un
          allié, mais fait perdre des jours, et le Thalmor risque d’arriver à la ruine en premier.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/the-hollow-brass">6. L’Airain creux</Link>
        </BookHeading>
        <p>
          C’est le donjon de l’acte. La ruine fonctionne encore, et il faut comprendre ses mécanismes en écoutant et en
          observant. Au fond, le groupe trouve les plans d’un vaisseau, gravés sur une tablette de métal, le journal de ceux qui le construisaient
          et un fragment d’éthérium, un petit cristal bleu très rare. C’est lui qui alimente toutes les machines. Les joueurs
          doivent choisir entre éteindre la ruine avant de le prendre, ou l’arracher et s’enfuir avec les machines à leurs
          trousses.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/courtesy-of-steel">7. La Politesse de l’acier</Link>
        </BookHeading>
        <p>
          Les mercenaires engagés par le Thalmor sont arrivés entre-temps. Leur
          capitaine, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, attend à la sortie et demande poliment qu’on
          lui remette les trouvailles. Le groupe peut l’affronter, négocier ou s’enfuir par une pente d’éboulis. Ce que Cassian
          rapporte à son employeur, et la façon dont on l’a traité, auront des conséquences aux actes III et IV.
        </p>
      </BookSection>

      <BookSection title="Ceux d’en face">
        <p>
          Les adversaires de cet acte ne ressemblent pas à la justicière Larethil, qui a attaqué le fort au scénario 1. Ils
          préfèrent acheter ce dont ils ont besoin, et ils restent courtois même quand ils font arrêter quelqu’un. Pour qu’ils
          inquiètent vraiment vos joueurs, montrez d’abord les traces de leur passage. Des rayons d’archives ont été vidés
          pendant la nuit. Un artisan que l’on venait interroger refuse soudain d’ouvrir sa porte. Un ferrailleur raconte qu’un
          inconnu lui a payé trois fois son prix un vieux tuyau dwemer.
        </p>
        <p>
          L’inquisiteur <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> dirige les recherches du Thalmor en ville. Il a besoin
          de savants pour traduire les textes dwemers et il les force à travailler pour lui, en leur parlant gentiment et en
          menaçant leurs proches.
        </p>
        <p>
          L’agent <Pnj slug="agent-vaelor">Vaelor</Pnj> est chargé de retrouver le dossier des personnages. Il suit les gens et
          prend des notes. Si on le blesse, il s’en va, et il revient plus tard en s’étant mieux préparé.
        </p>
        <p>
          Cassian Vel, lui, n’appartient pas au Thalmor. C’est un mercenaire qu’on paie pour cette seule mission. Il a reçu
          l’ordre de ne laisser aucun témoin, il ne veut pas l’exécuter, et les joueurs peuvent s’en servir pour le faire
          changer de camp.
        </p>
        <p>
          Au-dessus d’eux, l’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> dirige tout le projet. C’est le grand
          adversaire de la campagne, mais les joueurs ne connaissent encore que sa signature. Il termine ses ordres par une
          phrase, toujours la même : « Le ciel n’attend pas les empires. » Elle est écrite dans la lettre que porte Cassian au
          scénario 7. Arrangez-vous pour que les joueurs la lisent avant la fin de l’acte. Au scénario 9, ils entendront
          l’archimage la prononcer, et ils comprendront aussitôt que c’est lui.
        </p>
        <RuleBox title="Deux nombres à suivre" label="Règle">
          <p>
            L’Attention apparaît au scénario 4 et sert jusqu’au 5. Elle mesure ce que le Thalmor sait des personnages. Plus elle
            monte, plus ils risquent d’être arrêtés.
          </p>
          <p>
            L’Avance apparaît au scénario 5 et sert jusqu’au 7. Elle compte les jours que le groupe a gagnés sur l’expédition du
            Thalmor. Plus elle est haute, moins il y aura d’ennemis à la sortie de la ruine. Vous pouvez noter les deux
            à la vue des joueurs, cela les aide à décider.
          </p>
          <p>
            Les tests de l’acte ont un DD de 10 à 15, et aucune compétence ne peut dépasser 6 avant l’acte III.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de passer à la suite">
        <p>
          À la fin du scénario 7, faites parler les joueurs de ce qu’ils ont découvert et vérifiez qu’ils ont compris
          l’essentiel. Les Dwemers ont dessiné un vaisseau pour traverser le Vide, l’espace entre les mondes, et atteindre Masser, la plus
          grande des deux lunes. Le fragment d’éthérium est une clé, qui ouvre quelque chose au bout du voyage. Il est trop petit
          pour faire voler le navire, et il faudra trouver un second morceau d’éthérium, bien plus gros, qui servira de cœur.
        </p>
        <p>
          Ils doivent aussi comprendre que le Thalmor poursuit deux projets différents. Il veut le vaisseau, et c’est pour cela
          qu’il envoyait une expédition à l’Airain creux. Mais les pièces dwemers qu’il achète partout, celles de la liste du
          dossier, servent à autre chose. Ce sont les articulations d’un géant de métal, qu’il construit sur la côte d’Alinor.
          Si les joueurs ont mélangé les deux, leur contact peut le leur expliquer dans le message qu’il envoie à la fin du
          scénario 7. Vous savez, vous, que ce géant est le Numidium. Eux ne l’apprendront qu’à l’acte III.
        </p>
        <p>
          S’il leur manque un des trois objets rapportés de la ruine, la tablette des plans, le journal ou le fragment, le scénario 7 explique où ils pourront le retrouver. Même avec le seul journal, ils
          ont une bonne raison d’aller à la Cité impériale, la capitale de l’Empire. Plusieurs personnes influentes y ont entendu
          parler de leur découverte et voudront les recevoir.
          Pendant le trajet, glissez quelques conversations d’auberge. On y parle des soldats que l’Empire recrute en vitesse, parce que la guerre approche, et des astrologues qui annoncent la fin de l’ère sans réussir à se mettre d’accord sur la date.
        </p>
      </BookSection>
    </BookPage>
  )
}
