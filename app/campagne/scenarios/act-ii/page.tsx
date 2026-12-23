import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte II. La Conspiration de l’aube' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-ii')!
  return (
    <BookPage>
      <Hero art="act-ii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Quatre scénarios, 14 à 15 heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          À l’acte I, les personnages se sont évadés d’un fort impérial attaqué par le Thalmor, c’est-à-dire par les Hauts-Elfes qui dirigent le Domaine aldmeri, le grand ennemi de l’Empire. Ils possèdent le dossier que ces attaquants cherchaient, ou au moins la copie d’une de ses feuilles. Elle donne la position d’une ruine nommée l’Airain creux. À l’acte II, ils découvrent que le Thalmor va y envoyer une expédition, et ils décident d’y arriver les premiers pour savoir ce qu’il y cherche.
        </p>
        <p>
          Ils en ressortiront avec les plans d’un navire capable de voler jusqu’aux lunes. L’acte se termine quand ils ont échappé aux mercenaires qui les attendent dehors. Pendant ces quatre scénarios, les joueurs choisissent sans cesse entre se renseigner davantage et garder de l’avance sur l’ennemi.
        </p>
      </BookSection>

      <BookSection title="Des fugitifs sur la grande route">
        <p>
          Dix jours ont passé depuis Puits-Maigre, le village où l’acte I s’est terminé. Les personnages sont libres, mais ils n’ont presque pas d’argent et leur tête est mise à prix. Ils portent des papiers qu’ils ne savent pas lire, car la position de la ruine est écrite dans un langage d’arpenteur. Ils viennent donc en ville pour une seule raison, qui est de rencontrer la personne dont on leur a donné le nom à la fin de l’acte I.
        </p>
        <p>
          Le rythme change avec eux. Après la nuit de fuite, on commence par une enquête, avec des auberges, des registres et des gens qu’il faut convaincre de parler. Puis on prend la route des montagnes et l’on descend dans la ruine.
        </p>
        <ALire>
          <p>
            Depuis plusieurs jours, plus personne ne vous court après. La route s’est élargie, les bornes portent de nouveau des noms de villes, et vous croisez des charrettes, des familles, un prêtre sur un âne. Vous devriez être soulagés. Pourtant, vous dormez moins bien que dans les collines, et le soir vous choisissez encore la table qui permet de voir la porte.
          </p>
          <p>
            Ce matin, un colporteur vous a vendu du pain et un peu de fromage. C’était un bavard. Il vous a parlé du temps, du prix de la farine et de son gendre qui ne fait rien de bon. Puis, en vous rendant la monnaie, il vous a demandé si vous veniez de la frontière. Vous avez dit que non. Il a hoché la tête, il vous a souhaité bonne route, et vous l’avez regardé repartir jusqu’à ce qu’il disparaisse derrière la colline.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Sous les brumes ou face à la mer">
        <p>
          Les joueurs ont choisi leur destination à la fin de l’acte I, et vous ne jouerez que l’une des deux villes. L’histoire y est la même, avec une ambiance et des dangers très différents. L’Airain creux se trouve toujours dans les montagnes voisines de la ville choisie, à deux jours de marche.
        </p>
        <BookHeading>Les archives de Haltevoie</BookHeading>
        <p>
          Haltevoie, en Hauteroche, est une cité de cour et d’archives qui appartient à l’Empire. Or l’Empire a signé avec le Thalmor un accord de paix, le Traité de l’Or Blanc, qui autorise ses agents à enquêter sur son territoire. Ils s’y promènent donc en plein jour avec un mandat, et la garde est obligée de les aider. Le contact s’y nomme <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Elle est archiviste, et elle a remarqué que le Thalmor lui prenait tous ses livres sur les Dwemers, le peuple d’ingénieurs disparu qui a bâti la ruine. De ce côté, la montagne est humide et noyée de brouillard.
        </p>
        <BookHeading>Les quais de Sentinelle</BookHeading>
        <p>
          Sentinelle, en Lenclume, est un grand port rougegarde qui a chassé les Hauts-Elfes par les armes. Le Thalmor n’a pas le droit d’y mettre les pieds, et ses agents s’y font passer pour des savants ou des acheteurs d’antiquités. Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un courtier en caravanes qui a vu passer sur son quai des caisses de pièces dwemers déclarées comme des chaudrons. De ce côté, la montagne est sèche et battue par le vent.
        </p>
      </BookSection>

      <BookSection title="De la ville à la ruine">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          Les personnages entrent en ville sous un faux nom et cherchent leur contact, qui se cache parce que les espions du Thalmor surveillent déjà ses livres ou son quai. Une fois en confiance, il lit les papiers et leur explique que quelqu’un construit une machine énorme sur la côte d’Alinor, la capitale des Hauts-Elfes. Il déchiffre aussi la position de la ruine.
        </p>
        <p>
          Il sait que des agents du Thalmor doivent se réunir en secret le lendemain soir. En allant les écouter, le groupe apprend qu’une expédition va partir pour l’Airain creux. Trois bergers, engagés comme guides, y sont déjà partis depuis une semaine et l’on n’a plus de nouvelles d’eux. Les personnages ressortent de cette nuit avec une course à gagner.
        </p>

        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Il leur manque le point de départ du chemin. On le mesure à partir d’une vieille borne qui porte le numéro sept, et plus personne ne sait où elle se dresse. Leur contact connaît des gens qui possèdent un indice sans le savoir et qui ont tous besoin d’aide. Un hameau est pillé chaque nuit, des voyageurs se font voler à l’auberge de la Lanterne sourde et une caravane est bloquée devant un col fermé.
        </p>
        <p>
          Une seule de ces affaires suffit pour trouver la borne. En accepter une deuxième rapporte de l’argent, un allié ou un avantage pour explorer la ruine. Mais chaque affaire prend un jour ou deux, et le Thalmor risque d’arriver là-bas avant eux. La veille du départ, <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le faussaire rencontré à Puits-Maigre, vient réclamer la faveur que le groupe lui doit peut-être.
        </p>

        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          Le groupe descend dans la montagne. La ruine fonctionne encore depuis la disparition des Dwemers, et ses machines obéissent aux sons. Les joueurs peuvent écouter et comprendre chaque mécanisme, ou forcer le passage en faisant du bruit, ce qui réveille des automates. En chemin, ils découvrent ce qui est arrivé aux trois bergers que le Thalmor avait envoyés en avant pour repérer les pièges.
        </p>
        <p>
          Dans l’atelier du fond dort la coque d’un navire que les Dwemers n’ont pas eu le temps de terminer. Elle est bien trop grande pour sortir, mais on peut emporter la tablette de métal où sont gravés ses plans et sa route, le journal de ceux qui le construisaient et un fragment d’éthérium. Ce petit cristal bleu alimente toutes les machines. Les joueurs choisissent donc entre éteindre la ruine avant de le prendre, ce qui demande du temps, et l’arracher en laissant tous les pièges en marche.
        </p>

        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Le Thalmor a remarqué que le groupe avait quitté la ville. Il a aussitôt envoyé derrière lui le capitaine <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, un mercenaire qui devait escorter l’expédition. Plus les personnages ont été rapides, moins il a eu le temps de réunir de monde. Il les attend au pied de la falaise et leur demande la tablette et le cristal.
        </p>
        <p>
          Les joueurs peuvent l’affronter, négocier ou s’enfuir par une pente d’éboulis. S’ils lui cèdent une copie de la tablette, ils évitent le combat, mais l’archimage Vaelion Sul connaîtra la route de la lune. S’ils perdent le fragment, ils devront le reprendre au scénario 9, pendant la bataille du port d’Anvil. Cassian se souviendra aussi de la façon dont on l’a traité, et il peut revenir dans cette bataille comme allié ou comme ennemi.
        </p>
      </BookSection>

      <BookSection title="Des ennemis qui savent attendre">
        <p>
          Les adversaires de cet acte ne ressemblent pas à la justicière Larethil, qui avait attaqué le fort au scénario 1. Comme elle a laissé fuir des témoins, on l’a rappelée et punie, et l’affaire est passée à des gens plus discrets. Ils préfèrent acheter ce dont ils ont besoin et ils restent courtois même quand ils font arrêter quelqu’un. Pour qu’ils inquiètent vraiment vos joueurs, montrez d’abord les traces de leur passage. Des rayons d’archives ont été vidés pendant la nuit. Un artisan que l’on venait interroger refuse soudain d’ouvrir sa porte.
        </p>
        <BookHeading>Vaelor et Syllandil</BookHeading>
        <p>
          L’agent <Pnj slug="agent-vaelor">Vaelor</Pnj> a repris la chasse aux évadés. Il les attend justement en ville, parce qu’il pense que ceux qui ont lu le dossier viendront y poser des questions sur les Dwemers. Il suit les gens et prend des notes. Si on le blesse, il s’en va et revient plus tard en s’étant mieux préparé. Si le Thalmor a déjà récupéré ses trois feuilles, il a vu que le cachet avait été recollé. L’agent cherche alors la copie et ceux qui l’ont lue.
        </p>
        <p>
          L’inquisiteur <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> s’occupe des achats pour le chantier d’Alinor. Il a besoin de savants pour traduire les textes dwemers et il les force à travailler pour lui, en leur parlant gentiment et en menaçant leurs proches. Si le groupe est arrêté, c’est lui qui l’interroge. Il veut savoir qui d’autre a lu les papiers, et il relâche souvent les gens pour les faire suivre.
        </p>
        <BookHeading>La signature de l’archimage</BookHeading>
        <p>
          Au-dessus d’eux, l’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> dirige tout le projet. C’est le grand adversaire de la campagne, mais les joueurs ne connaissent encore que son nom, écrit au bas d’un ordre du dossier. Il termine ses lettres par une phrase, toujours la même : « Le ciel n’attend pas les empires. » On la trouve sur l’ordre que porte Cassian au scénario 7. Si le groupe n’a pas pu le lire, son contact lui parlera d’un billet perdu en ville où elle figure aussi. Au scénario 9, les joueurs entendront une voix la prononcer, et ils sauront aussitôt à qui elle appartient.
        </p>
        <RuleBox title="Deux nombres à suivre" label="Règle">
          <p>
            L’Attention apparaît au scénario 4 et sert jusqu’à la fin du 5. Elle mesure ce que le Thalmor sait des personnages. Elle commence à 0, ou à 1 s’il a obtenu une bonne description d’eux pendant l’acte I. Plus elle monte, plus ils risquent d’être arrêtés.
          </p>
          <p>
            L’Avance apparaît au scénario 5 et sert jusqu’au 7. Elle compte les jours que le groupe a gagnés sur l’ennemi. Plus elle est haute, moins il y aura d’adversaires à la sortie de la ruine. Vous pouvez noter les deux à la vue des joueurs, car cela les aide à décider.
          </p>
          <p>
            Les tests de l’acte ont un DD de 10 à 15, et aucune compétence ne peut dépasser 6 avant l’acte III.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="En route vers la Cité impériale">
        <p>
          À la fin du scénario 7, faites parler les joueurs de ce qu’ils ont découvert et vérifiez qu’ils ont compris l’essentiel. Les Dwemers ont dessiné un navire pour traverser le Vide, l’espace noir qui sépare leur monde des étoiles, et atteindre Masser, la plus grande des deux lunes. Le fragment d’éthérium est la clé d’une machine qui se trouve là-haut, et personne ne sait encore à quoi elle sert. Il est trop petit pour faire voler le navire, et il faudra trouver un autre morceau d’éthérium bien plus gros.
        </p>
        <p>
          Ils doivent aussi comprendre que le Thalmor poursuit deux projets. Les pièces dwemers qu’il achète partout, celles de la première feuille du dossier, servent à la machine géante d’Alinor. L’expédition vers l’Airain creux devait lui rapporter autre chose, la route de Masser et la clé. Si les joueurs ont mélangé les deux, leur contact les démêle quand il les retrouve autour d’un feu, à la fin du scénario 7. Vous savez, vous, que la machine géante est un colosse nommé le Numidium. Eux ne l’apprendront qu’au scénario 10.
        </p>
        <p>
          Il peut leur manquer la tablette ou le fragment, si Cassian les a pris et qu’ils n’ont pas réussi à les récupérer. Ce n’est pas grave. Le journal des Dwemers leur reste toujours, il suffit pour intéresser les mages de l’Empire, et le fragment les attend à Anvil. Ils partent donc pour la Cité impériale, où se trouvent les seules personnes capables de comprendre ces plans jusqu’au bout.
        </p>
        <p>
          Le voyage dure trois semaines. Glissez-y quelques conversations d’auberge. On y parle des soldats que l’Empire recrute en vitesse parce que la guerre approche, et des astrologues qui annoncent la fin de l’ère sans réussir à se mettre d’accord sur la date. Pendant ce temps, la lettre de leur contact les précède, et des gens importants la lisent avant son destinataire.
        </p>
      </BookSection>
    </BookPage>
  )
}
