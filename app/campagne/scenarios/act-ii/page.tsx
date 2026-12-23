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
          Une carte au trésor, une ruine sous la montagne et des ennemis qui veulent y arriver les premiers. Cet acte est une course, même quand les personnages sont assis à l’auberge.
        </p>
        <p>
          À l’acte I, les personnages se sont évadés de prison pendant une attaque. Ils en sont sortis avec une carte volée aux Hauts-Elfes. Elle mène à une vieille ruine, l’Airain creux, mais elle est pleine de signes qu’ils ne comprennent pas.
        </p>
        <p>
          Pendant cet acte, ils vont en ville et trouvent quelqu’un qui sait la lire. Ils apprennent alors que le Thalmor, le parti qui gouverne les Hauts-Elfes, veut fouiller la même ruine. Ils décident d’y arriver les premiers.
        </p>
        <p>
          Au fond de la ruine, ils découvrent les plans d’un navire capable de voler jusqu’à la lune. En ressortant, ils tombent sur des mercenaires envoyés pour tout leur prendre.
        </p>
        <p>
          Le Thalmor se prépare de son côté, et chaque jour passé en ville lui profite. Les joueurs devront donc souvent choisir. S’ils prennent le temps de se renseigner ou d’aider quelqu’un, ils seront mieux préparés, mais l’ennemi se rapproche.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La ruine a été construite par les Dwemers. C’était un peuple d’ingénieurs très doués pour les machines, et il a disparu d’un seul coup il y a des milliers d’années. Juste avant, il construisait dans l’Airain creux un navire pour aller sur Masser, la plus grande des deux lunes.
        </p>
        <p>
          Les Dwemers savaient qu’il y a là-haut une machine encore plus vieille qu’eux. Ils avaient taillé une clé pour la mettre en marche. C’est un petit cristal bleu, gros comme un pouce, et il est toujours au fond de la ruine.
        </p>
        <p>
          Le grand méchant de la campagne, l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, a besoin de cette machine. Il a déjà un navire volant. Il lui manque la clé, et aussi la route de la lune, qui est gravée sur une tablette dans la ruine. Voilà pourquoi le Thalmor y envoie des hommes.
        </p>
        <p>
          Les joueurs vont comprendre pendant l’acte que le Thalmor veut aller sur la lune. Par contre, ils ne sauront pas encore ce qu’il compte y faire. Ils l’apprendront petit à petit, à partir du scénario 10.
        </p>
        <BookHeading>Les deux elfes qui s’occupent de l’affaire</BookHeading>
        <p>
          À l’acte I, c’est la justicière Larethil qui poursuivait les personnages. Elle les a laissés filer, alors ses chefs l’ont punie. Deux hommes plus discrets ont pris la suite.
        </p>
        <p>
          Le premier est l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe très poli. Il doit retrouver les évadés. Il ne leur court pas après. Il interroge les aubergistes et les marchands, il prend des notes, et il attend que le groupe fasse une erreur. Dès qu’il est blessé, il s’en va, et il revient plus tard. Attention à ne pas le confondre avec Vaelion, son maître.
        </p>
        <p>
          Le second est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>. Il a les cheveux blancs et une voix douce. Il cherche des vieilles pièces dwemers et des savants capables de lire cette langue. Si les personnages se font arrêter, c’est lui qui les interroge. Il les relâche ensuite, pour les faire suivre.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          Les personnages ont quitté le village de Puits-Maigre il y a dix jours. Ils ont voyagé tranquillement, ils ont dormi, et leurs blessures sont guéries. Ce texte montre aux joueurs que plus personne ne leur court après, mais qu’on les cherche toujours.
        </p>
        <ALire>
          <p>
            Il y a dix jours, vous couriez dans la montagne avec des soldats derrière vous. Aujourd’hui, vous marchez sur une grande route, au milieu des charrettes et des familles. Un prêtre vous a salués du haut de son âne. Le soir, à l’auberge, vous choisissez quand même la table d’où l’on voit la porte.
          </p>
          <p>
            Ce matin, un colporteur vous a vendu du pain. Il a parlé du temps, puis de son gendre qui ne fait rien de bon. En vous rendant la monnaie, il a demandé si vous veniez de la frontière. Vous avez dit non. Il a hoché la tête et il est reparti.
          </p>
        </ALire>
        <BookHeading>Vous ne jouez qu’une des deux villes</BookHeading>
        <p>
          À la fin de l’acte I, les joueurs ont choisi où aller. Dans chaque ville, il y a une personne qui peut lire leur carte. Comme les scénarios servent pour les deux villes, on appelle cette personne « le contact ». L’histoire est la même dans les deux cas, et la ruine est toujours à deux jours de marche.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville de Hauteroche, une province de l’Empire. Depuis que l’Empire a signé la paix avec les Hauts-Elfes, le Thalmor a le droit d’y mener ses enquêtes, et la garde est obligée de l’aider. Le contact s’appelle <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Elle travaille aux archives, et elle a remarqué que le Thalmor lui prenait tous ses livres sur les Dwemers.
        </p>
        <p>
          <strong>Sentinelle</strong> est un grand port de Lenclume, le pays des Rougegardes. Ici, le Thalmor est interdit, donc ses espions se font passer pour des savants ou des acheteurs d’antiquités. Le contact s’appelle <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. C’est un marchand, et il a vu passer sur son quai des pièces de machines que quelqu’un avait déclarées comme des chaudrons.
        </p>
      </BookSection>

      <BookSection title="Les quatre scénarios">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          Les personnages entrent en ville sous un faux nom et cherchent leur contact. Il a peur et il se cache. Quand ils ont gagné sa confiance, il lit leurs papiers et comprend deux choses. Quelqu’un construit une énorme machine près d’Alinor, la capitale des Hauts-Elfes. Et le chemin de la ruine part d’une vieille borne de pierre, la borne numéro sept.
        </p>
        <p>
          Le contact a aussi entendu parler d’une réunion secrète du Thalmor, le lendemain soir. Les personnages vont l’écouter en cachette. Ils apprennent qu’une expédition va bientôt partir pour l’Airain creux. Trois bergers ont été envoyés devant pour repérer l’entrée, et ils ne sont pas revenus.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Il faut maintenant trouver la borne sept, et plus personne ne sait où elle est. Le contact a reçu trois lettres de gens qui demandent de l’aide. Dans un hameau, des pillards viennent toutes les nuits. Dans une auberge, quelqu’un vole les voyageurs. Sous un col, des bergers en colère bloquent une caravane.
        </p>
        <p>
          Chacune de ces trois affaires mène à la borne, donc une seule suffit. S’ils en règlent une deuxième, les personnages gagnent de l’argent, un objet ou des amis, mais ils perdent un jour ou deux.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          Les personnages descendent dans la ruine. Les machines y marchent encore, et chaque salle est protégée par un mécanisme. S’ils prennent le temps de comprendre comment il fonctionne, ils passent sans danger. S’ils forcent le passage, le bruit réveille des gardiens de métal.
        </p>
        <p>
          Tout au fond, ils trouvent la coque du navire que les Dwemers n’ont jamais fini. Il y a trois choses à emporter : une tablette avec les plans et la route de la lune, le journal des ingénieurs, et le petit cristal bleu. C’est ce cristal qui fait marcher la ruine. Si on l’arrache sans avoir éteint les machines, il faut courir.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Dehors, un capitaine de mercenaires bloque le sentier avec ses compagnons. Il s’appelle <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> et le Thalmor le paie pour rapporter la tablette et le cristal. Il a aussi reçu l’ordre de tuer les témoins, et il n’en a aucune envie.
        </p>
        <p>
          Les joueurs peuvent se battre, discuter ou s’enfuir. Si Cassian leur prend quelque chose, ils ont encore la nuit pour aller le reprendre. Il doit le remettre avant l’aube à un messager du Thalmor, dans une auberge de montagne.
        </p>
        <p>
          L’acte se termine le lendemain soir, autour d’un feu, avec le contact. Il leur conseille d’aller à la Cité impériale, la capitale de l’Empire, parce que les seuls mages capables de construire un tel navire sont là-bas. L’acte III commence quand ils y arrivent, trois semaines plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Prenez cinq minutes à la fin de chaque séance pour répondre à ces questions. Les réponses vont compter pendant l’acte III.
        </p>
        <BookHeading>Qui a la tablette et le petit cristal ?</BookHeading>
        <p>
          La tablette montre les plans du navire et la route de Masser. Si elle est perdue, l’histoire continue quand même, car le journal des ingénieurs décrit le même navire et le groupe garde toujours ce journal. Il aura seulement plus de mal à calculer la route, au scénario 10.
        </p>
        <p>
          Le petit cristal est fait d’éthérium, une pierre magique très rare. Dans la suite, on l’appelle « le fragment ». Les joueurs doivent absolument l’avoir sur la lune. S’il part avec le Thalmor, pas de panique, ils pourront le reprendre à Anvil, un port de l’Empire, au scénario 9.
        </p>
        <p>
          Notez aussi si le Thalmor a la tablette, ou une copie avec la route. Dans ce cas, Vaelion saura où se poser sur la lune, et il agira le premier pendant la bataille du scénario 14.
        </p>
        <BookHeading>Est-ce que Cassian leur en veut ?</BookHeading>
        <p>
          Le capitaine des mercenaires peut revenir au scénario 9. Si les personnages l’ont convaincu, épargné ou aidé, il viendra leur demander un abri pour ses deux compagnons. S’ils acceptent, il se battra à leurs côtés.
        </p>
        <p>
          Mais ils ont pu l’humilier, en lui prenant ses armes et ses mules après l’avoir battu, ou tuer un de ses compagnons qui se rendait. Dans ce cas, il sera dans le camp d’en face. S’il ne s’est rien passé de tout ça, on ne le revoit plus.
        </p>
        <BookHeading>Est-ce qu’ils ont encore leurs preuves ?</BookHeading>
        <p>
          À la capitale, il faudra convaincre des gens méfiants. Les trois feuilles du dossier, trouvées à l’acte I, les aideront beaucoup. La lettre qui donne ses ordres à Cassian aussi. Elle est signée « V. S. », pour Vaelion Sul.
        </p>
        <p>
          Cette lettre finit par une phrase que les joueurs doivent entendre avant la fin de l’acte : « Le ciel n’attend pas les empires. » C’est la phrase préférée de Vaelion. Au scénario 9, une voix la dira en pleine bataille, et les joueurs comprendront qui parle. S’ils n’ont pas vu la lettre, le contact leur montre un billet avec la même phrase.
        </p>
        <BookHeading>Qui ont-ils aidé en chemin ?</BookHeading>
        <p>
          Les nouvelles vont vite. Si le groupe a débarrassé le hameau de ses pillards, ou ramené un berger vivant de la ruine, des gens importants de la capitale le sauront et l’écouteront mieux.
        </p>
        <p>
          Notez aussi si le contact a été arrêté au scénario 4, parce que le groupe l’a dénoncé. La libraire de la ville, Nahla, le remplace alors jusqu’à la fin de l’acte.
        </p>
        <p>
          Regardez enfin si le groupe doit un service à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le faussaire de Puits-Maigre. Si c’est le cas, Riven vient le réclamer à la fin du scénario 5. Il veut le nom de l’homme qui a fait tuer son ami Tobin.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Les deux compteurs de cet acte" label="Règle">
          <p>
            Vous allez suivre deux chiffres. Écrivez-les sur une feuille que les joueurs peuvent voir.
          </p>
          <p>
            <strong>L’Attention</strong> sert aux scénarios 4 et 5. Elle va de 0 à 6 et montre ce que le Thalmor sait du groupe. Elle commence à 0, ou à 1 si l’ennemi connaît déjà leurs visages. Elle monte quand les personnages sont maladroits en ville. À 6, le Thalmor s’en prend à eux directement.
          </p>
          <p>
            <strong>L’Avance</strong> sert aux scénarios 5 à 7. Elle compte les jours que le groupe a d’avance sur l’expédition du Thalmor. Plus il en garde, moins il y aura de mercenaires à la sortie de la ruine.
          </p>
        </RuleBox>
        <RuleBox title="La difficulté monte un peu" label="Conseil">
          <p>
            Dans cet acte, le chiffre à atteindre aux dés, le DD, va de 10 à 16. Une compétence peut monter jusqu’à 6.
          </p>
          <p>
            Après la fuite de l’acte I, le rythme ralentit. Laissez les joueurs se promener en ville et parler aux gens. Pour leur rappeler le danger, montrez-leur des traces du Thalmor, par exemple une étagère vidée pendant la nuit ou un artisan qui n’ose plus ouvrir sa porte.
          </p>
        </RuleBox>
        <RuleBox title="Ce que tout le monde doit avoir compris à la fin" label="Conseil">
          <p>
            Pendant la scène du feu, au scénario 7, demandez aux joueurs de raconter ce qu’ils ont appris. Vérifiez qu’ils ont retenu ceci.
          </p>
          <p>
            Les Dwemers voulaient aller sur la lune, et le Thalmor veut y aller aussi. Le petit cristal est la clé d’une machine qui se trouve là-haut. Pour faire voler le navire, il faudra un autre cristal d’éthérium, beaucoup plus gros. Et le Thalmor construit en même temps une machine énorme près d’Alinor.
          </p>
          <p>
            Vous, vous savez que cette machine est le Numidium, un géant de métal. Gardez-le pour vous, ils le verront au scénario 10.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
