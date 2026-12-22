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

      <BookSection title="Où en sont les personnages">
        <p>
          Ils sont libres, ils n’ont pas d’argent et leur tête est mise à prix. Ils transportent aussi des papiers pour
          lesquels le Thalmor a attaqué un fort de la Légion, et ils ne comprennent pas bien ce qu’ils contiennent. À la fin de
          l’acte I, quelqu’un leur a donné le nom d’une personne qui pourrait les leur expliquer. Elle vit dans une grande
          ville, où ils vont devoir entrer sous un faux nom.
        </p>
        <p>
          Après les courses et les incendies de l’acte précédent, le rythme change. On commence par une enquête, avec des
          auberges, des registres et des gens qu’il faut convaincre de parler. Puis on prend la route des montagnes, on descend
          dans une ruine dwemer, et l’on en ressort avec les plans d’un vaisseau qui pouvait quitter Nirn.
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
          Haltevoie, en Hauteroche, est une cité de cour et d’archives. Elle appartient à l’Empire, et le Traité de l’Or Blanc y autorise la présence du Thalmor. Ses agents se promènent en plein jour avec un mandat en règle, et la
          garde est obligée de les aider. Le contact s’y nomme <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>.
          Elle est archiviste et elle a remarqué qu’on vidait ses rayons. Quand viendra le moment de partir en montagne, il y
          fera humide et on n’y verra rien dans le brouillard.
        </p>
        <p>
          Sentinelle, en Lenclume, est un grand port rougegarde qui a chassé les Hauts-Elfes par les armes. Le Thalmor n’a pas
          le droit d’y mettre les pieds, et ses agents s’y font passer pour des savants ou des acheteurs d’antiquités. Le
          contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un courtier en caravanes qui a vu des caisses bizarres
          passer sur son quai. La montagne, de ce côté, est sèche et battue par le vent.
        </p>
      </BookSection>

      <BookSection title="L’histoire de l’acte">
        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/city-of-paper-and-quiet-knives">4. La Ville de papier et de couteaux</Link>
        </BookHeading>
        <p>
          Les personnages passent la porte de la ville, trouvent où dormir et cherchent à rencontrer leur contact, qui ne reçoit
          pas n’importe qui. Une fois en confiance, celui-ci lit le dossier et leur explique que quelqu’un construit une
          machine énorme sur la côte d’Alinor. Il sait aussi qu’une réunion secrète doit avoir lieu le lendemain soir. En allant
          l’écouter, le groupe apprend qu’une expédition se prépare à partir pour une ruine appelée l’Airain creux.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/quiet-work-and-sharp-teeth">5. Travail discret, dents longues</Link>
        </BookHeading>
        <p>
          Il leur manque l’emplacement exact de cette ruine. Leur contact connaît des gens qui pourraient le leur donner, à
          condition qu’on leur rende service. Il propose trois affaires : un hameau pillé chaque nuit, une auberge où
          les bourses disparaissent et une caravane bloquée devant un col fermé. Une seule suffit pour avancer. En accepter une deuxième
          rapporte de l’argent et un allié, mais fait perdre des jours pendant que l’expédition boucle ses bagages.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/the-hollow-brass">6. L’Airain creux</Link>
        </BookHeading>
        <p>
          C’est le donjon de l’acte. La ruine fonctionne encore, et il faut comprendre ses mécanismes en écoutant et en
          observant. Au fond, le groupe trouve la tablette d’un vaisseau éthernautique, le journal de ceux qui le construisaient
          et un fragment d’éthérium. Il devra décider comment prendre ce cristal, sachant que toute la ruine en dépend.
        </p>

        <BookHeading>
          <Link href="/campagne/scenarios/act-ii/courtesy-of-steel">7. La Politesse de l’acier</Link>
        </BookHeading>
        <p>
          L’expédition est arrivée entre-temps. Le capitaine <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> attend
          à la sortie et demande poliment qu’on lui remette les trouvailles. On peut l’affronter, négocier ou s’enfuir par les
          éboulis. Chaque solution a un prix, que la suite de la campagne fera payer.
        </p>
      </BookSection>

      <BookSection title="Ceux d’en face">
        <p>
          Les adversaires de cet acte ne ressemblent pas à la justicière du fort. Ils préfèrent payer ce qui s’achète, et ils
          restent courtois même quand ils font arrêter quelqu’un. Pour qu’ils inquiètent vraiment vos joueurs, montrez d’abord
          les traces de leur passage. Un rayon d’archives a été vidé pendant la nuit, un artisan qu’on venait voir ne reçoit
          plus personne, un ferrailleur raconte qu’on lui a payé trois fois le prix d’un vieux tuyau.
        </p>
        <p>
          C’est <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> qui dirige les recherches en ville. Il a besoin de traducteurs
          et il les veut vivants, ce qui l’amène à les traiter avec des égards un peu effrayants.{' '}
          <Pnj slug="agent-vaelor">Vaelor</Pnj> travaille pour lui. Il suit les gens, il prend des notes et il récupère ce qu’on
          lui demande de récupérer. Si on le blesse, il s’en va, et il revient plus tard en s’étant mieux préparé. Cassian Vel,
          lui, n’appartient pas au Thalmor. On le paie à la tâche, et la tâche commence à lui déplaire.
        </p>
        <p>
          Au-dessus d’eux, <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> n’est encore qu’une signature au bas d’un ordre.
          Arrangez-vous pour que les joueurs lisent sa formule au moins une fois avant la fin de l’acte : « Le ciel n’attend pas
          les empires. » Ils la réentendront au scénario 9, et ce sera bien plus fort s’ils la connaissent déjà.
        </p>
        <RuleBox title="Deux nombres à suivre" label="Règle">
          <p>
            L’Attention apparaît au scénario 4 et sert jusqu’au 5. Elle mesure ce que le Thalmor sait des personnages.
            L’Avance apparaît au scénario 5 et sert jusqu’au 7. Elle compte les jours que le groupe a gagnés sur l’expédition.
            Vous pouvez noter les deux à la vue des joueurs, cela les aide à décider.
          </p>
          <p>
            Les tests de l’acte ont un DD de 10 à 15, et aucune compétence ne peut dépasser 6 avant l’acte III.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de passer à la suite">
        <p>
          À la fin du scénario 7, faites parler les joueurs de ce qu’ils ont découvert et vérifiez qu’ils ont compris
          l’essentiel. Les Dwemers ont dessiné un vaisseau pour traverser le Vide, avec une route qui mène à Masser. Le fragment
          d’éthérium est une clé, qui ouvre quelque chose au bout du voyage, mais il est trop petit pour faire voler le navire.
          Il faudra une seconde source, qui servira de cœur.
        </p>
        <p>
          Ils doivent savoir également que le chantier d’Alinor sert à autre chose. Les pièces achetées en ville sont des
          articulations de géant, et aucune ne correspond à la coque de l’Airain creux. S’ils ont mélangé les deux projets,
          leur contact peut le leur faire remarquer dans son dernier message.
        </p>
        <p>
          S’il leur manque un objet, le scénario 7 explique où il reparaît. Même les mains presque vides, ils ont une bonne
          raison d’aller à la Cité impériale, où plusieurs personnes influentes se disputent déjà le droit de les recevoir.
          Pendant le trajet, glissez quelques conversations d’auberge. On y parle de levées de troupes, et des étoiles qui
          brillent trop fort depuis quelque temps.
        </p>
      </BookSection>
    </BookPage>
  )
}
