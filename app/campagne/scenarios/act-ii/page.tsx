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

      <BookSection title="Présentation">
        <p>
          Les personnages possèdent la carte de l’Airain creux, volée aux Hauts-Elfes à l’acte I, mais ne savent pas la lire. Ils se rendent en ville pour la faire déchiffrer et y apprennent que le Thalmor, la faction qui gouverne les Hauts-Elfes, prépare une expédition vers la même ruine.
        </p>
        <p>
          S’ils y parviennent les premiers, ils découvrent sous la montagne les plans d’un navire capable de voler jusqu’à la lune. À la sortie, des mercenaires les attendent pour s’en emparer.
        </p>
        <p>
          Cet acte est une course contre le Thalmor. Chaque jour consacré à se renseigner ou à aider quelqu’un renforce les personnages, mais donne aussi un jour de plus à l’expédition ennemie. Veillez à ce que les joueurs le sachent et décident eux-mêmes du moment du départ.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <p>
          Les Dwemers, un peuple d’ingénieurs, avaient découvert sur Masser, la grande lune rouge, une machine plus ancienne qu’eux, le Pylône d’Aetherius. Ils construisaient dans l’Airain creux un navire pour l’atteindre et en avaient déjà taillé la clé, un cristal bleu gros comme un pouce. Ils ont tous disparu au même instant, au milieu d’une journée de travail. La clé est restée dans la ruine, avec une tablette de métal où est gravée la route de la lune.
        </p>
        <p>
          L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, l’adversaire principal de la campagne, veut utiliser cette machine. Il possède déjà un navire volant, mais il lui manque la route et la clé. C’est pour les obtenir que le Thalmor envoie une expédition dans la ruine.
        </p>
        <p>
          Le Pylône ne doit pas être confondu avec la machine en construction près d’Alinor, la capitale des Hauts-Elfes, dont il est également question dans cet acte. Celle-ci est le Numidium, un géant de métal. Vaelion a besoin des deux pour réécrire l’histoire du monde.
        </p>
        <p>
          À la fin de l’acte, les personnages savent que le Thalmor vise la lune. Ils ne découvrent ses intentions qu’à partir du scénario 10.
        </p>
        <BookHeading>Les nouveaux poursuivants</BookHeading>
        <p>
          La justicière Larethil, qui poursuivait le groupe à l’acte I, a été punie pour son échec. Le Thalmor a confié l’affaire à deux hommes plus discrets.
        </p>
        <p>
          L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe d’une grande politesse, est chargé de retrouver les évadés. Il interroge les aubergistes et les marchands, prend des notes et attend qu’un personnage se trompe de nom. S’il est blessé, il se retire et réapparaît plus tard. Ne le confondez pas avec Vaelion, son maître.
        </p>
        <p>
          L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un elfe aux cheveux blancs et à la voix douce, recherche des pièces dwemers et des savants capables d’en lire les inscriptions. Il interroge lui-même les personnages qui se font arrêter, puis les relâche et les fait suivre.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          Dix jours se sont écoulés depuis le départ de Puits-Maigre. Les blessures sont guéries et le voyage s’est déroulé sans incident. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            La route s’est élargie. Des charrettes chargées de pommes et de tonneaux vous dépassent, et un prêtre vous salue du haut de son âne. L’air est doux. Derrière vous, le chemin est tranquille.
          </p>
          <p>
            Un colporteur marche à vos côtés depuis ce matin. Il vous a vendu du pain et compte votre monnaie dans le creux de sa main. Avant de vous la rendre, il regarde vos poignets. « Et vous, d’où venez-vous ? De la frontière ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs répondre. L’homme est un véritable colporteur. Il leur souhaite bonne route, et sa curiosité n’a aucune conséquence. Les personnages entendront toutefois la même question en ville, posée par des informateurs du Thalmor.
        </p>
        <BookHeading>Haltevoie ou Sentinelle</BookHeading>
        <p>
          Les personnages ont choisi leur destination à la fin de l’acte I. Seule cette ville est jouée. Les scénarios conviennent aux deux et désignent l’érudit sous le nom de <strong>contact</strong>. Dans les deux cas, la ruine se trouve à deux jours de marche.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville de Hauteroche, une province de l’Empire. Le traité de paix y autorise les enquêtes du Thalmor, et la garde est tenue de l’assister. Le contact est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste dont les ouvrages sur les Dwemers disparaissent un à un.
        </p>
        <p>
          <strong>Sentinelle</strong> est le grand port de Lenclume, le pays des Rougegardes. Le Thalmor y est interdit, et ses espions se font passer pour des savants ou des acheteurs d’antiquités. Le contact est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand qui a vu transiter sur son quai des pièces de machines déclarées comme des chaudrons.
        </p>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          Le groupe entre en ville sous de faux noms. Le contact se cache, et il faut gagner sa confiance pour qu’il accepte d’examiner les documents. Il en déduit qu’une machine énorme est en construction près d’Alinor et que le chemin de l’Airain creux part d’une ancienne borne de pierre, la borne numéro sept.
        </p>
        <p>
          Il signale aussi une réunion secrète prévue le lendemain soir. Les personnages qui l’espionnent surprennent Syllandil en train d’organiser l’expédition vers la ruine. Trois bergers envoyés en éclaireurs pour en trouver l’entrée n’ont plus donné signe de vie.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Personne en ville ne connaît plus l’emplacement de la borne sept. Le contact montre au groupe trois lettres d’habitants de la montagne qui demandent de l’aide. Un hameau est pillé chaque nuit, les clients d’une auberge sont volés dans leurs chambres fermées à clé, et des bergers bloquent une caravane sous un col pour réclamer leurs trois disparus.
        </p>
        <p>
          Chacune de ces affaires conduit à la borne, et une seule suffit pour poursuivre. En résoudre une deuxième rapporte de l’argent, un objet ou des alliés, mais coûte un jour ou deux.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          Les machines de l’Airain creux fonctionnent toujours, et chaque salle est défendue par un mécanisme. Un groupe patient qui en comprend le principe passe sans danger. Un groupe qui force les portes fait du bruit et réveille des gardiens de métal.
        </p>
        <p>
          La coque inachevée du navire repose au fond de la ruine, dans son atelier. Le groupe peut y prendre la tablette, où sont gravés les plans et la route, le journal des ingénieurs et le petit cristal bleu. Ce cristal alimente toute la ruine. L’arracher sans avoir éteint les machines oblige les personnages à fuir jusqu’à la sortie.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj> et ses mercenaires attendent le groupe à l’extérieur. Ils doivent rapporter au Thalmor la tablette et le cristal. Cassian est le seul à savoir que l’ordre prévoit aussi de tuer les témoins. Il souhaite éviter toute effusion de sang, mais a besoin d’être payé.
        </p>
        <p>
          Les personnages peuvent se battre, négocier ou s’enfuir. S’ils perdent l’un des deux objets, ils ont la nuit pour le reprendre, avant que Cassian ne le remette à un messager du Thalmor, à l’aube, dans une auberge de montagne.
        </p>
        <p>
          Le lendemain soir, le groupe retrouve son contact et lui montre ses découvertes. Seuls les mages de la Cité impériale, la capitale de l’Empire, peuvent aider à construire un tel navire. Le voyage dure trois semaines, et l’acte III commence à l’arrivée.
        </p>
      </BookSection>

      <BookSection title="Informations à noter">
        <p>
          À la fin de chaque séance, relevez les réponses aux questions suivantes. L’acte III y fait souvent référence.
        </p>
        <BookHeading>Qui possède la tablette et le cristal ?</BookHeading>
        <p>
          Si la tablette est perdue, le groupe conserve le journal des ingénieurs, qui décrit le même navire, mais le calcul de la route est plus difficile au scénario 10. Notez également si le Thalmor a la tablette ou une copie de la route. Vaelion saura alors où se poser sur la lune et agira le premier dans la bataille du scénario 14.
        </p>
        <p>
          Le petit cristal est en éthérium, une pierre magique très rare. La suite de la campagne l’appelle <strong>le fragment</strong>, et le groupe doit impérativement l’avoir sur la lune. S’il est tombé aux mains du Thalmor, les personnages peuvent le reprendre au scénario 9, à Anvil, un port de l’Empire.
        </p>
        <BookHeading>En quels termes le groupe a-t-il quitté Cassian ?</BookHeading>
        <p>
          Si les personnages l’ont convaincu, épargné ou payé, ou s’ils ont conclu un marché avec lui, Cassian vient au scénario 9 leur demander un abri pour ses deux compagnons. S’ils acceptent, il combat à leurs côtés.
        </p>
        <p>
          S’ils l’ont humilié en lui prenant ses armes et ses mules après l’avoir vaincu, ou s’ils ont tué un de ses compagnons qui se rendait, il rejoint leurs adversaires. Dans les autres cas, il ne réapparaît pas.
        </p>
        <BookHeading>Le groupe a-t-il conservé ses preuves ?</BookHeading>
        <p>
          Dans la capitale, deux éléments aident à convaincre des interlocuteurs méfiants : le dossier, qui contient les trois documents volés par Ammar, et l’ordre écrit que Cassian a reçu, signé « V. S. » pour Vaelion Sul.
        </p>
        <p>
          Cet ordre se termine par la devise de l’archimage, « Le ciel n’attend pas les empires ». Les personnages doivent la connaître avant la fin de l’acte, car une voix la prononce au cours de la bataille du scénario 9 et leur permet d’identifier Vaelion. S’ils n’ont pas vu l’ordre, le contact leur montre un billet qui porte la même phrase.
        </p>
        <BookHeading>Qui le groupe a-t-il aidé ?</BookHeading>
        <p>
          Si les personnages ont délivré le hameau de ses pillards ou ramené un berger vivant de la ruine, la nouvelle les précède dans la capitale et les puissants les écoutent plus volontiers. S’ils ont caché Kesta, la voleuse de l’auberge, ou si elle ment pour eux au Thalmor, l’espionne Silene leur accorde plus facilement sa confiance au scénario 8.
        </p>
        <p>
          Si le contact a été arrêté au scénario 4 parce que le groupe l’a dénoncé, Nahla, la libraire de la ville, le remplace jusqu’à la fin de l’acte. Vérifiez enfin si le groupe doit un service à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le faussaire de Puits-Maigre. Celui-ci vient le réclamer à la fin du scénario 5 et demande le nom de l’homme qui a fait tuer son ami Tobin.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="Attention et Avance" label="Règle">
          <p>
            Cet acte utilise deux compteurs. Notez leurs valeurs à la vue des joueurs.
          </p>
          <p>
            <strong>L’Attention</strong> sert surtout aux scénarios 4 et 5. Elle va de 0 à 6 et mesure ce que le Thalmor sait du groupe. Elle commence à 0, ou à 1 si l’ennemi connaît déjà le visage des personnages, et augmente lorsque ceux-ci se font remarquer. À 6, le Thalmor s’en prend directement à eux. Conservez sa valeur finale : si elle est de 3 ou plus, Cassian reconnaît immédiatement les personnages au scénario 7.
          </p>
          <p>
            <strong>L’Avance</strong> sert aux scénarios 5 à 7. Elle indique le nombre de jours d’avance du groupe sur l’expédition du Thalmor. Plus elle est élevée, moins il y a de mercenaires à la sortie de la ruine.
          </p>
        </RuleBox>
        <RuleBox title="Difficulté et rythme" label="Conseil">
          <p>
            Les DD de cet acte vont de 10 à 15, et une compétence peut atteindre 6.
          </p>
          <p>
            Après la fuite de l’acte I, laissez aux personnages le temps d’explorer la ville et d’en rencontrer les habitants. La menace se manifeste d’abord par ses traces, comme une étagère d’archives vidée pendant la nuit ou un artisan qui n’ose plus ouvrir sa porte.
          </p>
        </RuleBox>
        <RuleBox title="Ce que les personnages doivent savoir à la fin de l’acte" label="Conseil">
          <p>
            Au scénario 7, pendant la scène du feu de camp, demandez aux joueurs de résumer ce que leurs personnages ont appris, et complétez si nécessaire.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Les Dwemers voulaient se rendre sur la lune, et le Thalmor en a également l’intention.</li>
            <li>Le petit cristal est la clé d’une machine qui s’y trouve.</li>
            <li>Un autre cristal d’éthérium, beaucoup plus gros, est nécessaire pour faire voler le navire.</li>
            <li>Le Thalmor construit en même temps une machine énorme près d’Alinor.</li>
          </ul>
          <p>
            Ne révélez pas encore le nom de cette dernière machine, le Numidium. Les personnages la voient marcher au scénario 10.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
