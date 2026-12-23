import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'La campagne' }

/** Lien vers un scénario, toujours sous son titre actuel. */
function Scenario({ num }: { num: number }) {
  const s = SCENARIOS.find((x) => x.num === num)!
  return <Link href={scenarioHref(s.id)}>{s.title}</Link>
}

function TitreActe({ id }: { id: ActId }) {
  const act = ACTS.find((a) => a.id === id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(act.id)}>
        Acte {act.roman}. {act.title}
      </Link>
    </BookHeading>
  )
}

const FIL: readonly { num: number; gain: React.ReactNode }[] = [
  {
    num: 1,
    gain: 'Les personnages sont libres et ils ont vu le Thalmor attaquer un fort de l’Empire. Ils ont peut-être le dossier. Sinon, la contrebandière S’rifa garde une copie de la feuille qui mène à la ruine.'
  },
  {
    num: 2,
    gain: 'Ils ont passé la frontière de Lenclume avant le jour. Ils savent que Larethil les poursuit parce qu’ils ont vu l’attaque et qu’ils ont pu lire le dossier.'
  },
  {
    num: 3,
    gain: 'Ils ont la position de la ruine, écrite dans un langage qu’ils ne savent pas lire, et le nom de quelqu’un qui saura la déchiffrer dans une grande ville.'
  },
  {
    num: 4,
    gain: 'Ils savent que le Thalmor construit une machine énorme près d’Alinor et qu’il envoie une expédition à l’Airain creux, une ruine dwemer de la montagne voisine.'
  },
  {
    num: 5,
    gain: 'Ils ont trouvé la borne sept, le point de départ à partir duquel on mesure le chemin de la ruine. Ils y ont aussi gagné un peu d’argent ou un allié.'
  },
  {
    num: 6,
    gain: 'Ils rapportent de la ruine les plans d’un navire et la route de Masser, gravés sur une tablette, le journal des ingénieurs et le fragment d’éthérium, un petit cristal bleu.'
  },
  {
    num: 7,
    gain: 'Ils ont échappé au capitaine Cassian Vel. Ils connaissent la phrase par laquelle Vaelion Sul termine ses ordres : « Le ciel n’attend pas les empires. »'
  },
  {
    num: 8,
    gain: 'Ils ont une forteresse à eux, le bastion, où l’on commence à construire leur navire. Ils savent que la grosse pierre qui le fera voler se trouve au port d’Anvil.'
  },
  {
    num: 9,
    gain: 'Ils ont la grosse pierre d’éthérium, intacte ou fêlée, et ils ont récupéré le fragment s’ils l’avaient perdu. Ils ont entendu la voix de Vaelion.'
  },
  {
    num: 10,
    gain: 'Ils ont vu le Numidium marcher. Ils savent qu’il s’arrête quand on voit la lune Masser, et qu’une machine installée là-haut pourrait l’arrêter pour de bon.'
  },
  {
    num: 11,
    gain: 'Le navire est complet. Le saboteur a été pris, ou bien le vaisseau part avec les défauts qu’il y a laissés.'
  },
  {
    num: 12,
    gain: 'Ils se posent sur Masser. L’état du navire à l’arrivée dira s’il pourra les ramener.'
  },
  {
    num: 13,
    gain: 'Ils ont trouvé l’entrée du puits qui descend au Pylône. Le fantôme de Jazhira leur a appris que la machine ne marche longtemps que si quelqu’un reste assis dedans.'
  },
  {
    num: 14,
    gain: 'Vaelion Sul est vaincu, et le Pylône tient le colosse immobile jusqu’au lever du jour.'
  },
  {
    num: 15,
    gain: 'Ils ont choisi le sort de la machine en connaissant le prix de chaque solution. Chacun raconte ce qu’il est devenu un an plus tard.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="Réservé au maître du jeu"
        title="La campagne"
        subtitle="Des prisonniers s’évadent d’un fort en flammes et finiront par marcher sur la lune."
      />
      <p className="gm-note">
        Cette page raconte toute l’intrigue, y compris la fin. Si vous êtes joueur, allez plutôt lire les règles et l’univers.
      </p>

      <BookSection title="L’essentiel">
        <p>
          Les personnages commencent la campagne dans les cachots d’un fort perdu et la terminent sur Masser, la plus grande des deux lunes. Entre les deux, ils découvrent que le Thalmor, le parti qui dirige les Hauts-Elfes, a reconstruit le Numidium, un colosse de métal que personne ne peut combattre. Une seule chose arrête ce colosse, et c’est la lumière de Masser. Ils vont donc construire un navire volant pour aller là-haut et mettre en marche la très vieille machine qui commande les lunes.
        </p>
        <p>
          L’histoire compte quinze scénarios répartis en quatre actes. Il faut environ une séance pour chacun, soit de 55 à 60 heures de jeu en tout. Vous les jouerez dans l’ordre, parce que chaque scénario naît de ce qui s’est passé dans le précédent.
        </p>
        <p>
          Le même choix revient presque partout, sous des formes différentes. Les joueurs peuvent aller vite, et arriver avant l’ennemi. Ils peuvent aussi prendre le temps d’aider quelqu’un ou de chercher quelque chose, et cela leur servira plus tard. Ils n’auront jamais le temps de tout faire, et vous leur direz toujours ce que coûte chaque arrêt avant qu’ils décident.
        </p>
        <p>
          Lisez cette page en entier une première fois, sans prendre de notes. Elle est faite pour que vous puissiez ensuite raconter l’histoire à quelqu’un avec vos propres mots. Quand vous y arriverez, vous serez prêt à improviser, car vous saurez toujours pourquoi les choses arrivent.
        </p>
      </BookSection>

      <BookSection title="Le chagrin de l’archimage">
        <p>
          Avant de suivre les personnages, il faut comprendre leur grand adversaire, puisque tout vient de lui. Il s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un Haut-Elfe, et il enseignait la magie à Alinor, la capitale de son peuple. Les joueurs n’apprendront son histoire qu’au scénario 14, mais vous en aurez besoin dès le premier soir.
        </p>
        <p>
          Il y a une trentaine d’années, le Domaine aldmeri, qui est l’État des Hauts-Elfes, a fait la guerre à l’Empire. On a demandé à Vaelion ses meilleurs élèves pour l’armée. Il en a choisi soixante lui-même, et quatre seulement sont rentrés. Il a cherché pendant des années à qui en vouloir, et il a fini par en vouloir à l’Empire tout entier. Si l’Empire n’avait jamais existé, se dit-il, cette guerre n’aurait pas eu lieu et ses élèves seraient encore vivants. Il a donc décidé de changer l’histoire du monde pour que l’Empire n’y soit jamais né.
        </p>
        <p>
          C’est possible, parce que ce monde, qu’on appelle Nirn, pourrait avoir plusieurs histoires. Ses deux lunes l’obligent à n’en garder qu’une. Or il existe sur Masser une machine plus ancienne que tous les peuples connus, et cette machine commande les lunes. On la nomme le Pylône d’Aetherius. Les Mananautes, des explorateurs que l’Empire envoyait autrefois dans le ciel, l’appelaient la Clé du Treillis, et il s’agit bien de la même chose. Celui qui la tient peut donc demander aux lunes de garder une autre histoire que la nôtre.
        </p>

        <BookHeading>Le colosse né de plusieurs histoires</BookHeading>
        <p>
          Il faut pourtant que le monde soit déjà ébranlé pour qu’on puisse le faire changer d’histoire. C’est à cela que sert le Numidium. Il a été conçu par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Bien plus tard, Tiber Septim, le fondateur de l’Empire, s’en est servi pour soumettre les Hauts-Elfes. Ce colosse dérègle la réalité partout où il marche. La dernière fois qu’on l’a réveillé, il y a plus de deux siècles, plusieurs versions des mêmes jours ont existé ensemble et sont toutes restées vraies. On appelle cet événement la Distorsion de l’Ouest.
        </p>
        <p>
          Le Numidium a été détruit à ce moment-là. Mais comme il y avait plusieurs versions du monde, il est resté un morceau de lui dans chacune, et Vaelion est allé les ramasser. Il les fait assembler sur un chantier secret, sur la côte d’Alinor, et il achète partout de vieilles pièces dwemers pour remplacer ce qui manque. Le colosse ainsi reconstruit tient mal, puisque ses morceaux ne viennent pas de la même histoire. Il apparaît et il disparaît, et deux témoins placés côte à côte ne racontent pas la même chose. Cela convient très bien à Vaelion, qui veut justement un monde où tout se mélange.
        </p>

        <BookHeading>Ce qu’il manque pour atteindre Masser</BookHeading>
        <p>
          Une fois le monde ébranlé, il faudra que Vaelion aille lui-même sur Masser pour prendre les commandes du Pylône. Il possède déjà un vieux navire volant des Elfes, l’Oiseau du soleil. Il lui manque la route de la lune et la clé qui met la machine en marche. Les deux dorment dans une ruine dwemer appelée l’Airain creux, parce que les Dwemers avaient eux aussi préparé ce voyage. Il lui faudrait enfin une grosse pierre d’éthérium, un cristal bleu plein d’énergie, pour que son navire vole sans l’épuiser.
        </p>
        <p>
          Retenez bien que ces recherches servent deux projets différents. Les pièces dwemers que le Thalmor achète sont pour le colosse. La ruine et l’éthérium sont pour le voyage. Les personnages ne connaissent d’abord ni l’un ni l’autre. Ils vont pourtant prendre à Vaelion la route, la clé et la pierre, l’une après l’autre, et c’est pour cela qu’il finira par venir les chercher jusque sur la lune.
        </p>
      </BookSection>

      <BookSection title="Le voyage de la cellule à la lune">
        <p>
          Voici maintenant ce que vivent les personnages, dans l’ordre où ils le vivent. Il s’écoule environ douze semaines entre leur évasion et le décollage de leur navire. On commence au début de l’automne et l’on quitte Nirn au début de l’hiver.
        </p>

        <TitreActe id="act-i" />
        <p>
          Un commis aux écritures nommé <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> travaillait chez un marchand de Sentinelle qui livrait des pièces au chantier d’Alinor. À force de recopier des factures étranges, il a pris peur. Il a volé trois feuilles et les a apportées à l’Empire. Mais l’Empire et le Thalmor sont officiellement en paix, et le Conseil des Anciens, qui gouverne avec l’empereur, a craint de déclencher une nouvelle guerre. Il a donc fait enfermer l’homme et le dossier en secret, à Fort Brisegrès. Les personnages sont prisonniers dans ce même fort, pour des raisons qui n’ont rien à voir avec cette affaire.
        </p>
        <p>
          Tout commence avec <Scenario num={1} />. Le Thalmor a appris où se trouvait son dossier et il envoie la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> le reprendre. Comme cette attaque viole la paix, elle a l’ordre de ne laisser aucun témoin en vie. Les personnages profitent du désordre pour s’évader. En chemin, ils peuvent prendre le dossier, sauver Ammar et aider des gens du fort, mais le bâtiment s’écroule et ils n’auront pas le temps de tout faire.
        </p>
        <p>
          Dans <Scenario num={2} />, Larethil les poursuit toute la nuit, parce qu’ils ont vu l’attaque et qu’ils ont pu lire les papiers. Ils courent vers Lenclume, le pays des Rougegardes, car on y déteste les Hauts-Elfes et les soldats du Thalmor n’oseront pas s’y montrer en plein jour.
        </p>
        <p>
          Au matin, ils trouvent un <Scenario num={3} />, l’auberge d’un petit village nommé Puits-Maigre. Ils ont deux ou trois heures pour se soigner et s’équiper avant l’arrivée de trois ennemis déguisés en marchands. C’est là qu’on leur explique ce qu’ils transportent. L’une des trois feuilles indique une ruine, mais dans un langage d’arpenteur que personne ne sait lire au village. On leur donne donc le nom de deux personnes qui sauraient, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier à Sentinelle. Ils choisissent la ville où ils iront, et l’acte se termine sur leur départ.
        </p>

        <TitreActe id="act-ii" />
        <p>
          Dix jours de route plus tard, ils entrent en ville sous un faux nom et entendent les premiers <Scenario num={4} />. Leur contact déchiffre les papiers et leur explique que le Thalmor bâtit une machine énorme près d’Alinor. Il leur apprend aussi que ses agents se réunissent en secret le lendemain soir. En allant les écouter, les personnages découvrent qu’une expédition va partir pour l’Airain creux. Ils décident d’y arriver avant elle, puisque c’est la seule façon de savoir ce que cherchent les gens qui veulent les tuer.
        </p>
        <p>
          Il leur manque encore un renseignement. Le chemin de la ruine se mesure à partir d’une vieille borne qui porte le numéro sept, et plus personne ne sait où elle se trouve. Dans <Scenario num={5} />, leur contact leur propose trois affaires à régler dans la région, et chacune mène à cette borne. Une seule suffit. S’ils en règlent une deuxième, ils y gagnent un allié ou de l’argent, mais ils perdent des jours pendant que l’ennemi se prépare.
        </p>
        <p>
          Ils descendent ensuite <Scenario num={6} />. La ruine fonctionne encore, et le Thalmor y a déjà envoyé trois bergers qui ne sont pas revenus. Au fond, les personnages découvrent ce que préparaient les Dwemers. Ces ingénieurs voulaient aller sur Masser. Une tablette de métal montre les plans de leur navire et la route à suivre, un journal raconte leur travail, et un petit cristal bleu alimente toute la ruine. C’est le fragment d’éthérium, la clé du Pylône, mais les joueurs ne le savent pas encore.
        </p>
        <p>
          Quand le groupe ressort, il tombe dans une <Scenario num={7} />. Le Thalmor a remarqué son départ et a envoyé derrière lui un capitaine mercenaire, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, qui doit rapporter la tablette et le cristal. Cassian a aussi l’ordre de tuer les témoins, et il ne veut pas y obéir. On peut donc se battre contre lui, lui échapper ou s’entendre avec lui.
        </p>
        <p>
          Les personnages ont maintenant les plans d’un navire qu’ils ne peuvent pas construire seuls. Leur contact leur conseille d’aller à la Cité impériale, la capitale de l’Empire, où se trouvent les seuls mages capables de les comprendre. Ils se méfient, avec raison, puisque ce même Empire avait enfermé Ammar.
        </p>

        <TitreActe id="act-iii" />
        <p>
          Trois semaines plus tard, ils arrivent à la capitale, et <Scenario num={8} /> commence. La lettre de leur contact a été ouverte avant d’arriver, si bien que tout le palais connaît leur découverte. Cinq personnes puissantes veulent les aider, parce qu’aucune ne veut laisser le Thalmor arriver seul sur la lune. Chacune demande quelque chose en échange, et le groupe a deux jours pour choisir ses alliés. Il y gagne un bastion, c’est-à-dire une forteresse discrète qu’il baptise lui-même et où l’on commence à construire le navire. Pour faire voler ce navire, il faut une grosse pierre d’éthérium. On en signale justement une dans un entrepôt d’Anvil, un port de l’ouest. Elle appartenait au Thalmor, et la douane l’a saisie par hasard.
        </p>
        <p>
          Les personnages vont la chercher, mais le Thalmor vient la reprendre avec toute une flotte. C’est la <Scenario num={9} />. Vaelion attaque Anvil pour deux raisons. Il veut la pierre pour son propre navire, et il veut que l’Empire soit trop occupé pour remarquer que le colosse est presque terminé. Au milieu de la bataille, le groupe doit choisir entre la caisse qui contient la pierre et quarante habitants enfermés dans un bâtiment en feu. Quoi qu’il choisisse, il repartira avec la pierre, qui sera parfois fêlée.
        </p>
        <p>
          Sur la route du retour, <Scenario num={10} /> lui apprend enfin ce que le Thalmor construisait. Le Numidium est entier depuis la bataille d’Anvil et il marche vers la Cité impériale. Après l’avoir croisé, les personnages se réveillent avec deux souvenirs différents de la même nuit. Ils comprennent aussi que le géant s’arrête chaque fois qu’on voit Masser dans le ciel. Au bastion, un savant nommé <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> leur en donne la raison. Les lunes obligent le monde à garder une seule histoire, et le colosse ne peut plus avancer dans un monde qui se tient droit. Il leur parle alors de la machine de Masser, qui pourrait l’arrêter pour toujours.
        </p>
        <p>
          Ils n’ont que trois semaines pour partir. À la nouvelle lune, Masser ne se verra plus et le géant marchera plusieurs jours sans s’arrêter. Ce sera la première fois depuis qu’il est entier, et le monde n’aura plus le temps de se réparer entre deux de ses pas. Or le journal des Dwemers dit qu’on ne peut faire le voyage que le soir où les deux lunes s’alignent, et ce soir tombe deux jours avant la nouvelle lune. La date du départ est donc fixée d’avance.
        </p>
        <p>
          Dans <Scenario num={11} />, qui est aussi le nom de leur navire, ils vont chercher les trois pièces qui manquent encore. Pendant ce temps, un employé du chantier payé par le Thalmor abîme le vaisseau en cachette, et une armée ennemie cherche le bastion. Le soir prévu, le navire décolle et met le <Scenario num={12} />. Le voyage dure une nuit. Le chant de la grosse pierre attire des Daedra, les démons de cet univers, qui montent à l’abordage. Au matin, les personnages se posent sur Masser.
        </p>

        <TitreActe id="act-iv" />
        <p>
          Ils font leurs <Scenario num={13} />, où il n’y a pas d’air et où l’on pèse presque rien. Sous la cendre, ils découvrent un observatoire abandonné depuis des siècles. Le fantôme d’une Khajiite, Jazhira, y attend encore le retour des siens. Elle leur explique comment marche le Pylône. La petite pierre bleue le réveille pour quelques heures seulement. Pour qu’il continue, quelqu’un doit rester assis dans le siège de la machine jusqu’à la fin de sa vie, et c’est ce qu’elle a fait.
        </p>
        <p>
          Vaelion arrive le même soir, parce que l’alignement des lunes l’a obligé à partir en même temps qu’eux ou presque. Il n’a pas la clé du Pylône, puisqu’ils la lui ont prise, et il vient donc la leur reprendre. Sous <Scenario num={14} />, il leur raconte ses élèves et leur demande de le laisser finir son travail. Les personnages doivent réveiller la machine tout en se battant contre lui. S’ils y parviennent, le Numidium s’immobilise au milieu d’une plaine de Cyrodiil.
        </p>
        <p>
          Cela ne tiendra que jusqu’au lever du jour, car la lumière du soleil effacera alors le mince croissant de Masser. Les personnages ont une nuit pour trouver une solution définitive, et ils vont découvrir <Scenario num={15} />.
        </p>
        <p>
          Ils peuvent détruire le Pylône pendant qu’il tient le colosse. Le colosse se brise avec lui et tout le monde rentre, mais les lunes reçoivent le même choc. Des marées noieront des ports et la magie faiblira pendant des années, si bien que des malades qu’on soignait par des sorts mourront. Ils peuvent aussi changer le réglage du Pylône pour qu’il démonte le colosse pièce par pièce, sans rien abîmer d’autre. Il faut alors que l’un d’eux, ou un allié qui accepte, reste assis dans le siège sur Masser jusqu’à sa mort.
        </p>
        <p>
          Il n’y a pas de bonne réponse, et les joueurs doivent connaître les deux prix avant de choisir. Quand ils se sont décidés, chacun raconte la vie de son personnage un an plus tard. Les gens qu’ils ont aidés, trahis ou oubliés viennent frapper à leur porte, et la campagne se termine là.
        </p>
        <RuleBox title="Une première fin sous la falaise" label="Conseil">
          <p>
            Les deux premiers actes forment une petite campagne qui tient toute seule. Si votre groupe ne peut pas s’engager plus longtemps, arrêtez-vous à la fin du scénario 7. Les personnages remettent les plans à leur contact, qui les cache là où le Thalmor ne les trouvera pas, et la table aura eu une vraie fin.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Un conte à redire en dix phrases">
        <p>
          Essayez maintenant de raconter la campagne à voix haute, sans regarder le texte plus haut. Ces dix phrases vous donnent les causes, dans l’ordre. Relisez-les avant chaque séance, car presque toutes les questions des joueurs trouvent leur réponse ici.
        </p>
        <ol>
          <li>Vaelion Sul veut effacer l’Empire de l’histoire, parce que la guerre contre l’Empire a tué ses élèves.</li>
          <li>Il reconstruit le Numidium, parce que ce colosse mélange les histoires du monde et rend la nôtre plus facile à changer.</li>
          <li>Il cherche la route de Masser, parce que la machine qui commande les lunes, et donc l’histoire du monde, se trouve là-haut.</li>
          <li>Ammar vole une partie de ses papiers, donc le Thalmor attaque le fort où l’Empire les a cachés avec lui.</li>
          <li>Les personnages s’évadent pendant l’attaque, et on les poursuit parce qu’ils ont vu l’ennemi et peut-être lu ses papiers.</li>
          <li>Une feuille du dossier les conduit à l’Airain creux, où ils prennent la route de la lune et la clé avant le Thalmor.</li>
          <li>Ils construisent un navire à partir des plans dwemers, et ils prennent à Anvil la grosse pierre qui le fera voler.</li>
          <li>Le Numidium se met en marche et ne s’arrête que lorsqu’on voit Masser, donc il faut partir avant la nouvelle lune.</li>
          <li>Vaelion les suit sur Masser, parce qu’ils ont la clé dont il a besoin.</li>
          <li>La machine réveillée ne retient le colosse que jusqu’à l’aube, donc il faut la détruire avant ou lui donner un gardien pour toujours.</li>
        </ol>

        <BookHeading>Deux pierres bleues et deux navires</BookHeading>
        <p>
          Presque toutes les tables confondent les deux pierres d’éthérium, alors prenez l’habitude de les nommer toujours de la même façon. La petite s’appelle le fragment. Elle vient de l’Airain creux, elle a la taille d’un pouce et elle met le Pylône en marche. C’est une clé. La grosse vient d’Anvil et fait voler le navire. C’est un cœur. Si les joueurs hésitent, rapprochez-les dans une scène au bastion. Elles se mettent à chanter ensemble, et la petite chante plus haut que la grosse.
        </p>
        <p>
          Il y a aussi deux navires. L’Espoir de Cyrodiil est celui des personnages, bâti sur une vieille coque dwemer que l’Empire gardait dans un hangar sans savoir ce que c’était. L’Oiseau du soleil est celui de Vaelion. Comme on lui a pris la grosse pierre, l’archimage doit le porter avec sa propre magie, et il arrivera sur Masser quelques heures après le groupe, déjà fatigué.
        </p>
      </BookSection>

      <BookSection title="Les trésors de chaque étape">
        <p>
          Vos joueurs vont faire des choses imprévues, et c’est très bien. Pour ne pas perdre l’histoire en route, vérifiez seulement qu’à la fin de chaque scénario ils ont obtenu ce qui figure dans ce tableau. Tout le reste peut changer.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scénario</th>
                <th>Durée</th>
                <th>Où en est le groupe à la fin</th>
              </tr>
            </thead>
            <tbody>
              {FIL.map((f) => {
                const s = SCENARIOS.find((x) => x.num === f.num)!
                return (
                  <tr key={f.num}>
                    <td>
                      <Link href={scenarioHref(s.id)}>
                        {s.num}. {s.title}
                      </Link>
                    </td>
                    <td>{s.duree}</td>
                    <td>{f.gain}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p>
          Un dessin relie tous ces épisodes. C’est le cachet du Thalmor pour cette opération secrète, qui représente trois plumes autour d’un œil. Montrez-le dès le premier soir sur le dossier, et dessinez-le si vous le pouvez. Il reviendra sur un avis de recherche, sur des caisses et au bas d’une lettre. N’en dites rien quand il reparaît. Un joueur finira par le reconnaître et comprendra que tout vient des mêmes gens.
        </p>

        <RuleBox label="Conseil" title="Quand un trésor se perd en route">
          <p>
            Si le Thalmor a repris le dossier, la campagne continue. <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite enfermée en face des personnages, avait trouvé l’étui trois semaines avant l’attaque. Elle avait recopié la feuille de la ruine, parce qu’elle la prenait pour une carte au trésor, puis elle avait recollé le cachet. Elle donne cette copie au scénario 2 ou 3. Si elle est fâchée ou absente, c’est qu’elle l’a vendue à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de passage à Puits-Maigre, et c’est lui qui la donne au groupe. La copie suffit pour trouver la ruine. Les originaux servent à prouver ce qu’on raconte, et le groupe qui les a perdus sera moins facilement cru.
          </p>
          <p>
            Si Ammar a été emmené par Larethil, il ne peut plus dire à qui s’adresser. S’rifa ou Riven donnent alors les deux noms à sa place.
          </p>
          <p>
            Au scénario 7, Cassian peut prendre la tablette et le fragment. Il doit les remettre avant l’aube à un courrier du Thalmor, dans un relais de poste, et le groupe a donc une nuit pour les reprendre. S’il n’y parvient pas, le journal des Dwemers suffit pour construire le navire, et une carte du ciel trouvée au scénario 11 remplacera la route gravée sur la tablette. Quant au fragment, il est parti pour Anvil, et les personnages le retrouveront là-bas au scénario 9. C’est le seul objet qu’ils doivent absolument avoir en arrivant sur la lune.
          </p>
          <p>
            Quand un PNJ important meurt, confiez ce qu’il savait à un collègue, à un rival ou à un carnet, et faites payer cette aide un peu plus cher. Quand c’est un personnage joueur qui meurt, un compagnon reprend ce qu’il portait. Son joueur choisit un PNJ que la table connaît déjà, ou un nouveau venu envoyé par un allié, avec autant de points de compétence que les autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Des visages qu’on retrouvera">
        <BookHeading>Les chasseurs du Thalmor</BookHeading>
        <p>
          Tous les ennemis de la campagne travaillent pour Vaelion Sul, et ils se succèdent parce que chacun échoue à son tour. La première est Larethil, la justicière qui attaque Fort Brisegrès au scénario 1 et poursuit le groupe au scénario 2. Comme elle a laissé fuir des témoins, on la rappelle et on la punit. Les personnages la retrouvent au scénario 11, au fond d’un marais, où elle récupère du matériel pour le navire de son maître. Si elle y survit, elle l’accompagne sur Masser.
        </p>
        <p>
          <Pnj slug="agent-vaelor">Vaelor</Pnj> reprend l’enquête à sa place dès l’acte II. Il suit les gens, il paie des informateurs, et à l’acte III c’est lui qui cherche le bastion. L’inquisiteur <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, qu’on voit à la même réunion secrète au scénario 4, achète les pièces du colosse et force des savants à traduire pour lui. Il reparaît à Anvil, où il vient chercher la grosse pierre.
        </p>
        <p>
          Cassian Vel, le capitaine du scénario 7, n’est qu’un mercenaire payé pour une mission. S’il a été bien traité, il se bat au côté des personnages à Anvil. S’il leur en veut, il commande la troupe ennemie. Vaelion, lui, se rapproche peu à peu. Les joueurs lisent son nom au bas d’un ordre dans l’acte I, sa phrase préférée au scénario 7, et ils entendent sa voix au 9. Ils ne le rencontrent qu’au 14.
        </p>

        <BookHeading>Les puissants de la Cité impériale</BookHeading>
        <p>
          On rencontre au scénario 8 les cinq personnes qui veulent aider le groupe. La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande la Légion, l’armée de l’Empire, et elle veut une réponse à l’arme du Thalmor. Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> siège au Conseil des Anciens. C’est lui qui avait fait enfermer Ammar, et il tient par-dessus tout à ce que l’affaire reste secrète. La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> étudie l’éthérium au Synode, la grande assemblée de mages reconnue par l’Empire. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est une espionne du Collège des Murmures, l’assemblée rivale. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir, représente la Maison Redoran, une grande famille de Morrowind, et il voudrait lui rapporter une copie du journal des Dwemers.
        </p>
        <p>
          La guerre finit par réunir ces rivaux. Calara et Silene sont à bord du navire même si le groupe n’a rien signé avec elles, parce que Calara propose une trêve quand elle apprend l’existence du Numidium. Vedran ne fait le voyage que s’il est resté un allié. Notez ce que chacun a donné et ce qu’on lui a promis, car ils viendront en parler dans les épilogues.
        </p>

        <BookHeading>Les amis qui réclament leur dû</BookHeading>
        <p>
          Plusieurs petites gens rendent service aux personnages en échange d’une faveur, et chacun viendra la réclamer. Riven Sloane se présente à la fin du scénario 5, S’rifa au scénario 8 et Cassian au scénario 9. La sergente <Pnj slug="sergeant-dalia-cassia">Dalia Cassia</Pnj>, qui défend ses blessés à Fort Brisegrès, se retrouve plus tard à Anvil puis au bastion. Vos joueurs seront heureux de revoir ces gens, à condition que vous leur rappeliez où ils les ont connus.
        </p>
        <p>
          Tous les autres sont dans la galerie des <Link href="/campagne/personnages">PNJ</Link>, et les objets importants ont aussi <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Votre première veillée">
        <p>
          Quand vous aurez fini cette page, lisez <Scenario num={1} /> en entier et parcourez <Scenario num={2} />, car un groupe rapide peut y arriver dès le premier soir. Relisez ensuite <Link href="/regles">les règles</Link> et l’exemple de la page <Link href="/regles/combat">Combat et blessures</Link>. Vous n’avez pas besoin d’en savoir davantage pour commencer.
        </p>
        <p>
          Créez les personnages tous ensemble. Cela prend une demi-heure, et le groupe existe déjà un peu avant de jouer. Demandez à chacun pourquoi on l’a arrêté et notez le nom d’une personne liée à cette affaire. Vous glisserez deux de ces noms dans les trois premiers scénarios. La sœur d’un personnage peut très bien tenir l’étable de Puits-Maigre, et le juge qui en a condamné un autre peut être de passage à l’auberge ce matin-là.
        </p>
        <p>
          Si vous ne devez fabriquer qu’un accessoire, prenez le dossier, avec ses trois feuilles et son cachet de cire. Les joueurs le ressortiront pendant des mois. Le soir venu, commencez dans les cellules, quelques minutes avant l’attaque. Laissez à chacun le temps de dire quelque chose à son voisin de cachot, puis faites trembler les murs.
        </p>
        <RuleBox label="Conseil" title="Ce qu’on peut dire aux joueurs">
          <p>
            Prévenez-les que la campagne commence par une évasion et qu’ensuite ils voyageront beaucoup, jusqu’à quitter leur pays pour de bon. Cela ne gâche rien et leur évitera de créer un aubergiste qui refuse de voyager. Gardez pour vous le colosse et la lune.
          </p>
        </RuleBox>

        <BookHeading>Parler des sujets difficiles</BookHeading>
        <p>
          Avant de jouer, demandez à chacun ce qu’il ne veut pas voir dans la partie, en privé si nécessaire. On distingue d’habitude les lignes et les voiles. Une ligne est un sujet qui n’existera pas du tout à votre table. Un voile est un sujet qui existe dans l’histoire mais qu’on ne décrit pas, en passant directement à la scène suivante. Personne n’a à se justifier.
        </p>
        <p>
          Dites à voix haute ce que la campagne aborde. On y parle de prison, d’interrogatoires et de torture. On y croise des gens persécutés pour leur religion, puisque le culte du dieu Talos est interdit, et des préjugés entre les peuples, avec le souvenir de l’esclavage en Morrowind. Le scénario 9 est une bataille où des civils sont en danger. À partir du scénario 10, les personnages ont des souvenirs qui se contredisent et peuvent craindre de perdre la raison. Prévenez enfin que l’un d’eux pourra choisir de se sacrifier dans la dernière scène.
        </p>
        <p>
          Nous vous conseillons de placer d’office un voile sur la torture et de ne jamais la jouer en détail, quel que soit celui qui la pratique. Convenez aussi d’un mot ou d’un geste qui arrête aussitôt une scène. Il sert aux joueurs, et il doit pouvoir vous servir à vous.
        </p>
      </BookSection>

      <BookSection title="Garder le feu allumé">
        <p>
          Une fois la campagne lancée, trois habitudes suffisent pour que l’histoire reste claire et que les choix des joueurs comptent.
        </p>
        <p>
          La première consiste à laisser l’histoire avancer quand un jet est raté. Faites payer quelque chose au personnage, puis continuez par un chemin plus difficile. Les scénarios sont écrits dans cet esprit, et chaque test indique ce que coûte l’échec.
        </p>
        <p>
          La deuxième consiste à rappeler les raisons. Au début de chaque séance, demandez à un joueur de dire où va le groupe et pourquoi il y va. Quand un PNJ revient, redites en une phrase qui il est et où on l’a connu. À la fin, relisez avec la table la liste des choix qui termine chaque scénario, et gardez les lignes qui vous concernent. Au scénario 8, par exemple, les puissants de la Cité impériale se seront renseignés sur la façon dont le groupe a traité les gens de l’acte II.
        </p>
        <p>
          La troisième consiste à montrer le temps. Beaucoup de scénarios utilisent une horloge, c’est-à-dire un cercle coupé en parts que vous cochez devant les joueurs. Celle qui commence au scénario 10 mérite une explication, car elle est facile à mal comprendre. Le jour du départ pour la lune ne bouge pas. L’horloge mesure l’approche de l’armée ennemie, qui cherche le bastion. Si elle est pleine le soir du départ, le navire décolle sous les tirs.
        </p>
        <p>
          Enfin, ne cachez jamais ce que coûte le dernier choix. Les joueurs auront besoin de le savoir pour en discuter entre eux, et toute la campagne avance vers cette discussion.
        </p>
        <RuleBox label="Invention de campagne" title="Le retour du Numidium">
          <p>
            Dans les jeux, le Numidium est détruit après la Distorsion de l’Ouest. Les morceaux récoltés dans plusieurs réalités, le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil sont inventés pour la campagne. L’idée d’un voyage vers Masser s’appuie sur les Mananautes et sur les Oiseaux du soleil, les navires volants des Hauts-Elfes, qui viennent bien des jeux, ainsi que sur des textes apocryphes, écrits en dehors d’eux.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
