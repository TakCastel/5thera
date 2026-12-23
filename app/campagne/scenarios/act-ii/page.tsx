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
          Sous une montagne de l’ouest, une ruine attend depuis des milliers d’années qu’on vienne finir le travail de ses habitants. Elle s’appelle l’Airain creux. Les personnages en possèdent la carte, volée aux Hauts-Elfes pendant leur évasion, à l’acte I, et ils ne savent pas la lire.
        </p>
        <p>
          Ils se rendent donc en ville pour trouver un savant. Ils y apprennent que le Thalmor, le parti qui gouverne les Hauts-Elfes, prépare une expédition vers la même ruine. S’ils partent les premiers, ils découvriront au fond de la montagne les plans d’un navire capable de voler jusqu’à la lune. À la sortie, des mercenaires les attendront pour les leur prendre.
        </p>
        <p>
          Cet acte est une course, même quand les personnages sont assis à l’auberge. Chaque jour passé à se renseigner ou à aider quelqu’un les rend plus forts, et donne aussi un jour de plus au Thalmor. Les joueurs doivent le savoir et décider eux-mêmes quand il est temps de partir.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Les Dwemers étaient les plus grands ingénieurs du monde. Ils avaient découvert que, sur Masser, la grande lune rouge, dormait une machine encore plus ancienne que leur peuple, le Pylône d’Aetherius. Ils construisaient dans l’Airain creux un navire pour aller la voir, et ils avaient déjà taillé sa clé, un cristal bleu gros comme un pouce. Puis ils ont tous disparu au même instant, au milieu d’une journée de travail. La clé est restée dans la ruine, avec une tablette de métal où ils avaient gravé la route de la lune.
        </p>
        <p>
          L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, l’ennemi de toute la campagne, veut se servir de cette machine. Il a son propre navire volant. Il lui manque la route et la clé, et c’est pour les trouver que le Thalmor envoie des hommes sous la montagne.
        </p>
        <p>
          Ne confondez pas le Pylône avec l’autre machine dont on parlera pendant cet acte. Celle-là se construit près d’Alinor, la capitale des Hauts-Elfes. C’est le Numidium, un géant de métal, et Vaelion a besoin des deux pour réécrire l’histoire du monde.
        </p>
        <p>
          À la fin de l’acte, les joueurs auront compris que le Thalmor vise la lune. Ce qu’il compte y faire, ils ne l’apprendront qu’à partir du scénario 10.
        </p>
        <BookHeading>Deux elfes ont repris la chasse</BookHeading>
        <p>
          À l’acte I, la justicière Larethil poursuivait le groupe avec des soldats et des torches. Elle a échoué, et ses chefs l’ont punie. Ils ont confié l’affaire à deux hommes qui n’ont pas besoin de courir.
        </p>
        <p>
          L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj> doit retrouver les évadés. Ce jeune Haut-Elfe très poli fait le tour des aubergistes et des marchands, prend des notes, et attend que quelqu’un se trompe de nom. S’il est blessé, il s’en va, et on le revoit plus tard. Ne le confondez pas avec Vaelion, son maître.
        </p>
        <p>
          L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, cheveux blancs et voix douce, cherche des pièces dwemers et des savants capables d’en lire les inscriptions. Si des personnages se font arrêter, c’est lui qui les interroge. Il les relâche ensuite, et les fait suivre.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          Dix jours ont passé depuis que le groupe a quitté le village de Puits-Maigre. Les blessures sont guéries, et la route a été tranquille. Lisez ce texte pour que les joueurs profitent du calme, et qu’ils sentent qu’on les cherche encore.
        </p>
        <ALire>
          <p>
            La route est large, maintenant, et vous n’y êtes plus seuls. Des charrettes vous dépassent, chargées de pommes et de tonneaux. Un prêtre vous a salués du haut de son âne. Il fait doux, et personne ne court derrière vous.
          </p>
          <p>
            Un colporteur marche à côté de vous depuis ce matin. Il vous a vendu du pain, il vous a parlé du temps, puis de son gendre, qui ne fait rien de bon. Il compte votre monnaie dans le creux de sa main, pièce par pièce. Avant de vous la rendre, il lève les yeux vers vos poignets.
          </p>
          <p>
            « Et vous, vous arrivez d’où, comme ça ? De la frontière ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs répondre. L’homme est un vrai colporteur, il hoche la tête et leur souhaite bonne route. Sa curiosité n’a pas de conséquence. Mais les joueurs vont entendre la même question en ville, posée par des informateurs du Thalmor.
        </p>
        <BookHeading>Vous ne jouez qu’une des deux villes</BookHeading>
        <p>
          À la fin de l’acte I, les joueurs ont choisi où faire lire leur carte. Les scénarios fonctionnent pour les deux villes, et leur savant s’y appelle « le contact ». Dans les deux cas, la ruine est à deux jours de marche.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville de Hauteroche, une province de l’Empire. Le traité de paix y autorise le Thalmor à mener ses enquêtes, et la garde est obligée de l’aider. Le contact est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste qui voit disparaître un à un ses livres sur les Dwemers.
        </p>
        <p>
          <strong>Sentinelle</strong> est le grand port de Lenclume, le pays des Rougegardes. Le Thalmor y est interdit, et ses espions s’y font passer pour des savants ou des acheteurs d’antiquités. Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand qui a vu passer sur son quai des morceaux de machines déclarés comme des chaudrons.
        </p>
      </BookSection>

      <BookSection title="Les quatre scénarios">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          Le groupe entre en ville sous de faux noms. Le contact a peur, il se cache, et il faut gagner sa confiance avant qu’il accepte de lire les papiers. Il y découvre alors qu’on construit une machine énorme près d’Alinor, la capitale des Hauts-Elfes, et que le chemin de l’Airain creux part d’une vieille borne de pierre, la borne numéro sept.
        </p>
        <p>
          Il a aussi entendu parler d’une réunion secrète, le lendemain soir. Si les personnages vont l’écouter, ils surprennent Syllandil en train d’organiser l’expédition vers la ruine. Trois bergers ont été envoyés devant pour en trouver l’entrée. On est sans nouvelles d’eux.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Personne en ville ne sait plus où se dresse la borne sept. Le contact montre alors trois lettres de gens de la montagne qui demandent de l’aide. Un hameau est pillé toutes les nuits. Dans une auberge, on vole les clients dans leurs chambres fermées à clé. Sous un col, des bergers en colère bloquent une caravane, et ils réclament leurs trois disparus.
        </p>
        <p>
          Chacune de ces affaires conduit à la borne, une seule suffit donc pour continuer. Si le groupe en règle une deuxième, il y gagne de l’argent, un objet ou des amis, et il y perd un jour ou deux.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          Dans la ruine, les lampes s’allument encore et les machines font toujours leur ronde. Chaque salle est défendue par un mécanisme. Un groupe patient qui en comprend le principe passe sans danger. Un groupe qui force les portes fait du bruit, et réveille des gardiens de métal.
        </p>
        <p>
          Au bout du chemin, la coque du navire repose dans son atelier, telle que les ouvriers l’ont laissée. Trois trésors l’entourent : la tablette avec les plans et la route, le journal des ingénieurs, et le petit cristal bleu. Ce cristal alimente toute la ruine. Si quelqu’un l’arrache sans avoir éteint les machines, il faudra courir jusqu’à la sortie.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Dehors, un homme poli attend au milieu du sentier. Le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj> et ses mercenaires doivent rapporter au Thalmor la tablette et le cristal. Ils ont aussi reçu l’ordre de tuer les témoins, et Cassian est le seul à le savoir. Il voudrait que tout le monde rentre vivant, mais il a besoin d’être payé.
        </p>
        <p>
          Les joueurs peuvent se battre, négocier ou s’échapper. S’ils perdent un des deux objets, ils ont la nuit pour le reprendre, avant que Cassian ne le remette à un messager du Thalmor, à l’aube, dans une auberge de montagne.
        </p>
        <p>
          Le lendemain soir, le groupe retrouve son contact autour d’un feu et lui montre ce qu’il a trouvé. Pour construire un tel navire, il faut les mages de la Cité impériale, la capitale de l’Empire. Le voyage prendra trois semaines, et l’acte III commence à l’arrivée.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Répondez à ces questions à la fin de chaque séance. L’acte III s’en servira beaucoup.
        </p>
        <BookHeading>Qui a la tablette et le petit cristal ?</BookHeading>
        <p>
          Si la tablette est perdue, le groupe garde toujours le journal des ingénieurs, qui décrit le même navire. Il aura seulement plus de mal à calculer la route, au scénario 10. Si le Thalmor a la tablette, ou une copie avec la route, notez-le aussi. Vaelion saura où se poser sur la lune, et il agira le premier dans la bataille du scénario 14.
        </p>
        <p>
          Le petit cristal est en éthérium, une pierre magique très rare. La suite de la campagne l’appelle « le fragment », et le groupe doit absolument l’avoir sur la lune. S’il part avec le Thalmor, les personnages pourront le reprendre au scénario 9, à Anvil, un port de l’Empire.
        </p>
        <BookHeading>Comment ont-ils quitté Cassian ?</BookHeading>
        <p>
          Si les personnages l’ont convaincu, épargné ou payé, ou s’ils ont conclu un marché avec lui, il revient au scénario 9 leur demander un abri pour ses deux compagnons. S’ils acceptent, il se battra à leurs côtés.
        </p>
        <p>
          S’ils l’ont humilié en lui prenant ses armes et ses mules après l’avoir battu, ou s’ils ont tué un de ses compagnons qui se rendait, il sera dans le camp d’en face. Dans les autres cas, on ne le revoit plus.
        </p>
        <BookHeading>Ont-ils encore leurs preuves ?</BookHeading>
        <p>
          À la capitale, il faudra convaincre des gens méfiants. Les trois feuilles d’Ammar, volées au Thalmor et rangées dans l’étui qu’on appelle « le dossier », les aideront beaucoup. L’ordre écrit que Cassian a reçu aussi. Il est signé « V. S. », pour Vaelion Sul.
        </p>
        <p>
          Cet ordre se termine par la phrase préférée de l’archimage : « Le ciel n’attend pas les empires. » Les joueurs doivent la connaître avant la fin de l’acte, parce qu’au scénario 9, une voix la prononcera au milieu d’une bataille et ils sauront qui parle. S’ils n’ont pas vu l’ordre, le contact leur montre un billet qui porte la même phrase.
        </p>
        <BookHeading>Qui ont-ils aidé en chemin ?</BookHeading>
        <p>
          Si le groupe a débarrassé le hameau de ses pillards ou ramené un berger vivant de la ruine, la nouvelle arrive à la capitale avant lui, et des gens importants l’écouteront mieux. S’il a caché Kesta, la voleuse de l’auberge, ou si elle ment pour lui au Thalmor, l’espionne Silene lui fera plus facilement confiance au scénario 8.
        </p>
        <p>
          Notez aussi si le contact a été arrêté au scénario 4 parce que le groupe l’a dénoncé. Nahla, la libraire de la ville, le remplace jusqu’à la fin de l’acte. Vérifiez enfin si le groupe doit un service à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le faussaire de Puits-Maigre. Riven vient le réclamer à la fin du scénario 5. Il veut le nom de l’homme qui a fait tuer son ami Tobin.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Les deux compteurs de cet acte" label="Règle">
          <p>
            Vous allez suivre deux chiffres. Écrivez-les sur une feuille que les joueurs peuvent voir.
          </p>
          <p>
            <strong>L’Attention</strong> sert surtout aux scénarios 4 et 5. Elle va de 0 à 6 et mesure ce que le Thalmor sait du groupe. Elle commence à 0, ou à 1 si l’ennemi connaît déjà leurs visages. Elle monte quand les personnages se font remarquer. À 6, le Thalmor s’en prend à eux directement. Notez sa valeur finale, car à 3 ou plus, Cassian les reconnaîtra du premier coup d’œil au scénario 7.
          </p>
          <p>
            <strong>L’Avance</strong> sert aux scénarios 5 à 7. Elle compte les jours que le groupe a d’avance sur l’expédition du Thalmor. Plus il en garde, moins il y aura de mercenaires à la sortie de la ruine.
          </p>
        </RuleBox>
        <RuleBox title="Laissez-les vivre en ville" label="Conseil">
          <p>
            Dans cet acte, le chiffre à atteindre aux dés, le DD, va de 10 à 15, et une compétence peut monter jusqu’à 6.
          </p>
          <p>
            Après la fuite de l’acte I, donnez aux joueurs le temps de se promener et de parler aux gens. Le danger se montrera par ses traces : une étagère d’archives vidée pendant la nuit, ou un artisan qui n’ose plus ouvrir sa porte.
          </p>
        </RuleBox>
        <RuleBox title="Ce que tout le monde doit avoir compris à la fin" label="Conseil">
          <p>
            Pendant la scène du feu, au scénario 7, demandez aux joueurs de raconter ce qu’ils ont appris, et complétez s’il manque quelque chose.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Les Dwemers voulaient aller sur la lune, et le Thalmor veut y aller aussi.</li>
            <li>Le petit cristal est la clé d’une machine qui se trouve là-haut.</li>
            <li>Pour faire voler le navire, il faudra un autre cristal d’éthérium, beaucoup plus gros.</li>
            <li>Le Thalmor construit en même temps une machine énorme près d’Alinor.</li>
          </ul>
          <p>
            Ne leur donnez pas encore le nom de cette dernière machine, le Numidium. Ils la verront marcher au scénario 10.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
