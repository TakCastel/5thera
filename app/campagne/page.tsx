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
    gain: 'Ils sont libres et ils ont vu le Thalmor attaquer un fort de l’Empire. S’ils n’ont pas pu prendre le dossier, S’rifa garde une copie de la carte.'
  },
  {
    num: 2,
    gain: 'Ils ont passé la frontière de Lenclume avant le jour. Ils savent que Larethil les veut à cause de ce qu’ils ont vu.'
  },
  {
    num: 3,
    gain: 'Ils ont une carte qu’ils ne savent pas lire et le nom de quelqu’un qui saura, dans une grande ville.'
  },
  {
    num: 4,
    gain: 'Ils savent que le Thalmor construit une machine énorme près d’Alinor et qu’il envoie une expédition à l’Airain creux.'
  },
  {
    num: 5,
    gain: 'Ils ont trouvé la borne sept, le point de départ du chemin vers la ruine. Ils y ont gagné un peu d’argent ou un allié.'
  },
  {
    num: 6,
    gain: 'Ils ont la tablette avec les plans du navire et la route de Masser, le journal des ingénieurs et le fragment d’éthérium.'
  },
  {
    num: 7,
    gain: 'Ils ont échappé au capitaine Cassian Vel. Ils connaissent la phrase que Vaelion Sul met au bas de ses ordres : « Le ciel n’attend pas les empires. »'
  },
  {
    num: 8,
    gain: 'Ils ont une forteresse à eux, le bastion, et un navire en chantier. Ils savent que la grosse pierre qui le fera voler se trouve à Anvil.'
  },
  {
    num: 9,
    gain: 'Ils ont la grosse pierre, intacte ou fêlée. S’ils avaient perdu le fragment, ils l’ont récupéré. Ils ont aussi entendu la voix de Vaelion.'
  },
  {
    num: 10,
    gain: 'Ils ont vu marcher le Numidium. Ils savent qu’il s’arrête quand on voit Masser et qu’une machine, là-haut, peut l’arrêter pour de bon.'
  },
  {
    num: 11,
    gain: 'Le navire est complet. Le saboteur est pris, ou le vaisseau part avec les défauts qu’il y a laissés.'
  },
  {
    num: 12,
    gain: 'Ils sont sur Masser. Si le navire n’est pas trop abîmé, il pourra les ramener.'
  },
  {
    num: 13,
    gain: 'Ils ont trouvé le puits qui descend au Pylône. Ils savent que la machine a besoin de quelqu’un dans son siège.'
  },
  {
    num: 14,
    gain: 'Vaelion Sul est vaincu. Le Pylône tient le colosse immobile jusqu’au lever du jour.'
  },
  {
    num: 15,
    gain: 'Ils ont choisi le sort de la machine en connaissant le prix. Chacun raconte ce qu’il est devenu un an plus tard.'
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
        Cette page raconte toute l’histoire, y compris la fin. Si vous êtes joueur, allez plutôt lire les règles et l’univers.
      </p>

      <BookSection title="L’essentiel">
        <p>
          Au premier scénario, les personnages sont enfermés dans un fort perdu. Au dernier, ils marchent sur Masser, la
          plus grande des deux lunes. Entre les deux, ils découvrent que le Thalmor, le parti qui dirige les
          Hauts-Elfes, a reconstruit un colosse de métal, le Numidium. Aucune armée ne peut le battre.
        </p>
        <p>
          Il s’arrête seulement quand Masser brille au-dessus de lui. Les personnages vont construire un navire volant et
          monter là-haut réveiller la vieille machine qui commande les lunes.
        </p>
        <p>
          Il y a quinze scénarios en quatre actes, à jouer dans l’ordre. Comptez une séance pour chacun, soit 55 à 60
          heures.
        </p>
        <p>
          Presque partout, les joueurs auront le même choix à faire. S’ils foncent, ils gardent leur avance. S’ils s’arrêtent pour aider quelqu’un, on le leur rendra plus tard. Annoncez toujours le prix d’un arrêt avant qu’ils décident.
        </p>
      </BookSection>

      <BookSection title="Le chagrin de l’archimage">
        <p>
          Tout commence avec un professeur. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> enseignait la magie à
          Alinor, la capitale des Hauts-Elfes. Il y a une soixantaine d’années, pendant la Grande Guerre contre l’Empire, l’armée lui a demandé ses meilleurs élèves. Il en a choisi soixante lui-même. Quatre sont rentrés.
        </p>
        <p>
          Il a longtemps cherché un coupable et il a fini par choisir l’Empire. Sans l’Empire, il n’y aurait
          pas eu de guerre et ses élèves seraient vivants. Il veut un monde où l’Empire n’est jamais né.
        </p>
        <p>
          Dans cet univers, on peut y arriver. Plusieurs histoires du monde pourraient exister en même temps, mais les deux lunes l’obligent à n’en garder qu’une. Sur Masser, une machine très ancienne commande les lunes. On l’appelle le
          Pylône d’Aetherius, ou la Clé du Treillis dans les vieux carnets de l’Empire. Avec elle, Vaelion pourra
          choisir une autre histoire.
        </p>

        <BookHeading>Le colosse né de plusieurs histoires</BookHeading>
        <p>
          Mais le monde ne change pas d’histoire si facilement. Il faut d’abord le secouer très fort, et Vaelion compte sur le Numidium. Les
          Dwemers, un peuple d’ingénieurs disparu, l’ont conçu il y a des milliers d’années, et Tiber Septim, le
          fondateur de l’Empire, s’en est servi pour écraser les Hauts-Elfes.
        </p>
        <p>
          Partout où ce géant marche, la réalité se dérègle. Il y a plus de deux siècles, on l’a réveillé une dernière fois, et les mêmes jours se sont passés de plusieurs façons à la fois. On appelle ça la Distorsion de
          l’Ouest.
        </p>
        <p>
          Le colosse a été détruit, et chaque version du monde en a gardé un morceau. Vaelion les a tous ramassés. Il
          les assemble sur un chantier secret, près d’Alinor, et il achète de vieilles pièces dwemers pour boucher les
          trous. Le géant tient mal. Il apparaît, il disparaît, et deux témoins au même endroit ne racontent pas la même
          nuit.
        </p>

        <BookHeading>Ce qu’il manque pour atteindre Masser</BookHeading>
        <p>
          Il faut encore aller là-haut. Vaelion a un vieux navire volant des Elfes, l’Oiseau du soleil. Il lui manque la route de la lune et la clé du Pylône, qui dorment dans une ruine dwemer, l’Airain creux.
        </p>
        <p>
          Il voudrait aussi une grosse pierre d’éthérium, un cristal bleu plein d’énergie. Sans elle, il doit porter le navire avec sa propre magie, et ça l’épuise.
        </p>
        <p>
          Les personnages vont lui prendre la pierre et la clé. Pour récupérer la clé, il les suivra jusque sur la lune.
        </p>
      </BookSection>

      <BookSection title="Le voyage de la cellule à la lune">
        <p>
          L’histoire commence au début de l’automne. Le navire décollera une douzaine de semaines plus tard, au début de
          l’hiver.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand de Sentinelle qui livrait des
          pièces au chantier d’Alinor. Les factures étaient bizarres et il a pris peur. Il a volé trois feuilles et les a portées à l’Empire.
        </p>
        <p>
          L’Empire ne veut pas d’une nouvelle guerre. Il a enfermé l’homme et le dossier à Fort
          Brisegrès, où les personnages sont prisonniers pour de tout autres raisons.
        </p>
        <p>
          <Scenario num={1} />, le Thalmor vient récupérer ses papiers. La <Pnj slug="justiciar-larethil">justicière
          Larethil</Pnj> a l’ordre de ne laisser aucun témoin. Les personnages s’évadent en pleine attaque. Ils peuvent
          emporter le dossier, sauver Ammar, aider des blessés, mais le fort s’écroule et ils n’auront pas le temps de
          tout faire.
        </p>
        <p>
          Larethil leur court après jusqu’au matin. C’est la <Scenario num={2} />. Ils foncent vers la frontière de
          Lenclume, le pays des Rougegardes, où des soldats du Thalmor n’iront pas se montrer en plein jour.
        </p>
        <p>
          À l’aube, ils trouvent un <Scenario num={3} />, l’auberge du village de Puits-Maigre. Ils ont deux ou trois
          heures pour manger, se soigner et s’équiper avant l’arrivée de trois ennemis déguisés en marchands.
        </p>
        <p>
          Une des feuilles est une carte. Deux personnes savent la lire, <Pnj slug="archivist-celinne-fairmont">Celinne
          Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier à
          Sentinelle. Les joueurs choisissent leur ville et prennent la route.
        </p>

        <TitreActe id="act-ii" />
        <p>
          Dix jours plus tard, ils entrent en ville sous un faux nom. Dans <Scenario num={4} />, leur contact déchiffre
          les papiers. Le Thalmor bâtit une machine énorme près d’Alinor, et ses espions se réunissent en secret le
          lendemain soir. Les personnages vont écouter. Une expédition part bientôt pour l’Airain creux, et ils décident
          d’y être les premiers.
        </p>
        <p>
          Le chemin de la ruine part d’une vieille borne, la borne sept, et plus personne ne sait où elle est.
          Dans <Scenario num={5} />, le contact propose trois affaires à régler dans la région. Chacune mène à la borne.
          En régler une deuxième rapporte de l’argent ou un allié, mais fait perdre des jours.
        </p>
        <p>
          Ils descendent alors <Scenario num={6} />. Les machines tournent encore, et trois bergers envoyés par le
          Thalmor n’en sont pas revenus. Tout en bas, les personnages découvrent que les Dwemers voulaient aller sur
          Masser.
        </p>
        <p>
          Ils remontent avec une tablette qui montre la route et les plans du navire, un journal, et un petit cristal
          bleu. Ce fragment d’éthérium est la clé du Pylône. Ils ne le savent pas encore.
        </p>
        <p>
          Dehors, on les attend. L’<Scenario num={7} /> est menée par un capitaine mercenaire,{' '}
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Le Thalmor le paie pour rapporter la tablette et
          le cristal, et pour tuer les témoins. Ça, il n’en a aucune envie. On peut le combattre, le semer ou s’entendre
          avec lui.
        </p>
        <p>
          Les voilà avec les plans d’un navire qu’ils sont incapables de construire. Les seuls mages qui sauraient sont
          à la Cité impériale, la capitale de l’Empire. Ils y vont, en se méfiant.
        </p>

        <TitreActe id="act-iii" />
        <p>
          Trois semaines plus tard commencent les <Scenario num={8} />. Quelqu’un a ouvert la lettre de leur contact et
          tout le palais est au courant. Cinq puissants veulent les aider à atteindre la lune avant le Thalmor, et
          chacun a son prix. Le groupe a deux jours pour choisir. Il y gagne un bastion, une forteresse discrète où le chantier du navire commence.
        </p>
        <p>
          Pour voler, il faut une grosse pierre d’éthérium. Il y en a une dans un entrepôt d’Anvil, un port de l’ouest,
          où la douane l’a saisie au Thalmor par hasard. Le groupe y va, et la flotte des Hauts-Elfes aussi. C’est la{' '}
          <Scenario num={9} />. Vaelion veut sa pierre, et il veut que l’Empire regarde ailleurs pendant qu’on termine
          le colosse.
        </p>
        <p>
          En pleine bataille, le groupe doit choisir entre la pierre et quarante habitants enfermés dans une halle en
          feu. Il repartira avec la pierre de toute façon, un peu fêlée peut-être.
        </p>
        <p>
          Au retour, ils croisent le Numidium. <Scenario num={10} /> a commencé, droit vers la Cité impériale. Le
          lendemain, chacun se souvient de deux nuits différentes. Ils remarquent aussi que le géant s’immobilise dès
          qu’on voit Masser dans le ciel.
        </p>
        <p>
          Au bastion, le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> leur explique pourquoi. Le
          colosse n’existe que là où plusieurs histoires se mélangent, et les lunes n’en laissent qu’une. La machine de
          Masser pourrait l’arrêter pour toujours.
        </p>
        <p>
          Il reste trois semaines. À la nouvelle lune, Masser disparaîtra du ciel et le géant marchera plusieurs jours
          sans s’arrêter. On ne peut faire la traversée que le soir où les deux lunes s’alignent, deux jours avant. La
          date du départ est fixée.
        </p>
        <p>
          Dans <Scenario num={11} />, qui est aussi le nom de leur navire, ils courent chercher les trois dernières
          pièces. Au chantier, un traître payé par le Thalmor abîme le vaisseau en cachette, et une armée ennemie
          cherche le bastion.
        </p>
        <p>
          Le soir venu, ils mettent le <Scenario num={12} />. La traversée dure une nuit. Le chant de la grosse pierre
          attire des Daedra, les démons de cet univers, qui montent à l’abordage. Au matin, le navire se pose sur
          Masser.
        </p>

        <TitreActe id="act-iv" />
        <p>
          Les personnages font leurs <Scenario num={13} />. Il n’y a pas d’air et ils pèsent presque rien. Sous la
          cendre, ils trouvent un observatoire abandonné et le fantôme d’une Khajiite, Jazhira, qui attend toujours le
          retour des siens.
        </p>
        <p>
          Elle connaît le Pylône. Le petit cristal le réveille pour une nuit. Après, quelqu’un doit s’asseoir dans son siège et y rester jusqu’à sa mort. Jazhira y a passé sa vie.
        </p>
        <p>
          Vaelion se pose quelques heures après eux et vient leur prendre la clé. Dans <Scenario num={14} />, il leur parle
          de ses élèves et leur demande de le laisser finir. Ils doivent réveiller la machine tout en se battant contre
          lui. S’ils réussissent, le Numidium se fige au milieu d’une plaine de Cyrodiil.
        </p>
        <p>
          Au lever du jour, le soleil effacera le mince croissant de Masser et le géant repartira. Il leur reste une
          nuit pour choisir <Scenario num={15} />.
        </p>
        <p>
          Ils peuvent détruire le Pylône. Le colosse se brise avec lui et tout le monde rentre. Mais les lunes prennent
          le même choc. Des marées noieront des ports, la magie faiblira pendant des années, et des malades que des sorts gardaient en vie mourront.
        </p>
        <p>
          Ils peuvent aussi régler le Pylône pour qu’il démonte le colosse pièce par pièce. En bas, personne n’en
          souffre. Là-haut, l’un d’eux, ou un allié volontaire, reste assis dans le siège jusqu’à la fin de ses jours.
        </p>
        <p>
          Donnez les deux prix aux joueurs et laissez-les en discuter. Ensuite, chacun raconte la vie de son personnage
          un an plus tard. Les gens qu’ils ont aidés, trahis ou oubliés viennent frapper à leur porte.
        </p>
        <RuleBox title="Une première fin sous la falaise" label="Conseil">
          <p>
            Si votre groupe ne peut pas jouer aussi longtemps, arrêtez-vous à la fin du scénario 7. Les personnages
            remettent les plans à leur contact, qui les cache loin du Thalmor.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Un conte à redire en dix phrases">
        <p>
          Voici toute la campagne en dix phrases. Relisez-les avant chaque séance, et essayez un jour de la raconter à quelqu’un avec vos mots.
        </p>
        <ol>
          <li>Vaelion Sul a perdu ses élèves à la guerre et veut un monde où l’Empire n’a jamais existé.</li>
          <li>Il reconstruit le Numidium, un colosse qui mélange les histoires du monde.</li>
          <li>Pour choisir la nouvelle histoire, il doit aller sur Masser et prendre la machine qui commande les lunes.</li>
          <li>Ammar lui vole trois feuilles, l’Empire les cache dans un fort et le Thalmor attaque ce fort.</li>
          <li>Les personnages s’évadent cette nuit-là. Ils ont tout vu, et on les poursuit.</li>
          <li>Une des feuilles les mène à l’Airain creux, où ils prennent la route de la lune et la clé avant le Thalmor.</li>
          <li>Ils font construire un navire et vont chercher à Anvil la grosse pierre qui le fera voler.</li>
          <li>Le Numidium se met en marche. Seule la vue de Masser l’arrête, et il faut partir avant la nouvelle lune.</li>
          <li>Vaelion a besoin de la clé et les suit jusque sur Masser.</li>
          <li>Le Pylône ne retient le colosse que jusqu’à l’aube. Il faut le détruire avant, ou lui laisser un gardien.</li>
        </ol>

        <BookHeading>Deux pierres bleues et deux navires</BookHeading>
        <p>
          Toutes les tables confondent les deux pierres. La petite s’appelle le fragment. Elle vient de l’Airain creux,
          elle est grande comme un pouce et elle réveille le Pylône. La grosse vient d’Anvil et fait voler le navire.
          Quand on les rapproche, elles se mettent à chanter, la petite plus haut que la grosse.
        </p>
        <p>
          Il y a aussi deux navires. L’Espoir de Cyrodiil est celui des personnages, bâti sur une vieille coque dwemer
          qui dormait dans un hangar de l’Empire. L’Oiseau du soleil est celui de Vaelion. Sans la grosse pierre,
          l’archimage le porte avec sa propre magie et arrive sur Masser déjà fatigué.
        </p>
      </BookSection>

      <BookSection title="Les trésors de chaque étape">
        <p>
          Vos joueurs vont faire n’importe quoi, et tant mieux. Vérifiez seulement qu’à la fin de chaque scénario, ils
          ont ce qui est écrit ici. Tout le reste peut changer.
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
          Un dessin revient tout au long de l’histoire, trois plumes autour d’un œil. C’est la marque des hommes du Thalmor qui travaillent en secret au colosse. Montrez-le dès le premier soir, sur le dossier, puis laissez-le reparaître sur un avis de
          recherche, des caisses ou une lettre. Ne dites rien, un joueur finira par le reconnaître.
        </p>

        <RuleBox label="Conseil" title="Quand un trésor se perd en route">
          <p>
            <strong>Le dossier.</strong> <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite de la cellule d’en
            face, avait recopié la carte trois semaines avant l’attaque. Elle donne sa copie au scénario 2 ou 3. Si elle
            est fâchée ou absente, elle l’a vendue à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de
            passage à Puits-Maigre, et Riven la donne au groupe.
          </p>
          <p>
            La copie suffit pour trouver la ruine. Pour prouver ce qu’on raconte, il faut les originaux.
          </p>
          <p>
            <strong>Ammar.</strong> Si Larethil l’a emmené, S’rifa ou Riven donnent à sa place les noms de Celinne et de Salim.
          </p>
          <p>
            <strong>La tablette.</strong> Au scénario 7, Cassian peut la prendre avec le fragment. Il doit remettre le tout à un courrier du Thalmor avant l’aube, dans un relais du col, et le groupe a la nuit pour tout reprendre. Si c’est raté, le journal suffit pour construire le navire, et une carte du ciel trouvée au scénario 11 remplace la
            route.
          </p>
          <p>
            <strong>Le fragment.</strong> S’il est perdu au scénario 7, il part pour Anvil et on le retrouve au scénario
            9. Il le faut absolument sur la lune.
          </p>
          <p>
            <strong>Un mort.</strong> Si un PNJ important meurt, un collègue ou un rival sait la même chose que lui et la fait payer plus cher. Si un personnage joueur meurt, son joueur reprend un PNJ déjà connu ou un nouveau venu, avec
            autant de points de compétence que les autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Des visages qu’on retrouvera">
        <BookHeading>Les chasseurs du Thalmor</BookHeading>
        <p>
          Larethil mène la chasse aux scénarios 1 et 2. Elle laisse échapper des témoins et ses chefs la punissent. Le groupe la
          retrouve au scénario 11, au fond d’un marais, où elle ramasse du verre enchanté pour le navire de Vaelion. Si elle en réchappe, elle embarque avec lui pour Masser.
        </p>
        <p>
          L’espion <Pnj slug="agent-vaelor">Vaelor</Pnj> prend sa suite dès l’acte II. Il suit les gens, paie des
          informateurs et cherche le bastion à l’acte III. L’inquisiteur{' '}
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> achète les pièces du colosse. On le voit à la réunion secrète
          du scénario 4, puis à Anvil, où il vient chercher la grosse pierre.
        </p>
        <p>
          Cassian Vel travaille pour qui le paie. S’il a été bien traité au scénario 7, il se bat aux côtés du groupe à
          Anvil. S’il leur en veut, il commande la troupe d’en face.
        </p>
        <p>
          L’archimage Vaelion se rapproche peu à peu. Les joueurs lisent son nom à l’acte I, sa phrase préférée au
          scénario 7, et entendent sa voix au 9. Ils le rencontrent au 14.
        </p>

        <BookHeading>Les puissants de la Cité impériale</BookHeading>
        <p>
          On les rencontre au scénario 8. La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande la
          Légion, l’armée de l’Empire, et cherche une réponse à l’arme du Thalmor. Le conseiller{' '}
          <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> siège au Conseil des Anciens, qui gouverne avec
          l’empereur. Il a fait enfermer Ammar et ne tient pas à ce que ça se sache.
        </p>
        <p>
          La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> étudie l’éthérium au Synode, une grande
          assemblée de mages. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour l’assemblée rivale,
          le Collège des Murmures. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir, représente
          la Maison Redoran, une grande famille de Morrowind. Il voudrait une copie du journal des Dwemers.
        </p>
        <p>
          Calara propose une trêve à Silene quand elle apprend ce qu’est le Numidium, et toutes les deux embarquent.
          Vedran vient seulement s’il est resté un allié. Notez ce qu’on a promis à chacun, ils en reparleront dans les
          épilogues.
        </p>

        <BookHeading>Les amis qui réclament leur dû</BookHeading>
        <p>
          D’autres rendent service et viennent un jour demander la pareille. Riven se présente à la fin du scénario 5,
          S’rifa au 8 et Cassian au 9. La sergente <Pnj slug="sergeant-dalia-cassia">Dalia Cassia</Pnj>, qui protégeait
          ses blessés à Fort Brisegrès, reparaît à Anvil puis au bastion.
        </p>
        <p>
          Tous les autres sont dans la galerie des <Link href="/campagne/personnages">PNJ</Link>. Les objets importants
          ont aussi <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Votre première veillée">
        <p>
          Lisez <Scenario num={1} /> en entier et parcourez <Scenario num={2} />, un groupe rapide peut y arriver dès le
          premier soir. Relisez <Link href="/regles">les règles</Link> et l’exemple de la page{' '}
          <Link href="/regles/combat">Combat et blessures</Link>. Vous êtes prêt.
        </p>
        <p>
          Créez les personnages tous ensemble, en une demi-heure. Demandez à chacun pourquoi on l’a arrêté et qui
          d’autre était mêlé à l’affaire. Glissez deux de ces noms dans les trois premiers scénarios. Le juge qui a
          condamné l’un d’eux peut très bien prendre son petit déjeuner à l’auberge de Puits-Maigre.
        </p>
        <p>
          Si vous fabriquez un seul accessoire, prenez le dossier, avec ses trois feuilles et son cachet de cire. Le
          soir venu, commencez dans les cellules, quelques minutes avant l’attaque. Laissez chacun dire un mot à son
          voisin, puis faites trembler les murs.
        </p>
        <RuleBox label="Conseil" title="Ce qu’on peut dire aux joueurs">
          <p>
            Dites-leur que la campagne commence par une évasion et qu’ils voyageront très loin de chez eux. Gardez pour
            vous le colosse et la lune.
          </p>
        </RuleBox>

        <BookHeading>Parler des sujets difficiles</BookHeading>
        <p>
          Avant de jouer, demandez à chacun ce qu’il ne veut pas voir dans la partie, en privé si besoin. Certains
          sujets n’existeront pas du tout à votre table, on les appelle des lignes. D’autres existent, mais on passe à
          la scène suivante au lieu de les décrire. Ce sont des voiles. Personne n’a à se justifier.
        </p>
        <p>
          Dites à voix haute ce que la campagne aborde. Il y a de la prison, des interrogatoires, de la torture. On
          persécute les fidèles du dieu Talos, les peuples ont des préjugés les uns sur les autres, et l’esclavage a
          laissé des traces en Morrowind.
        </p>
        <p>
          Des civils sont en danger au scénario 9. À partir du 10, les personnages ont des souvenirs qui se contredisent
          et peuvent craindre de devenir fous. Au dernier, l’un d’eux pourra se sacrifier.
        </p>
        <p>
          Mettez d’office un voile sur la torture. Convenez aussi d’un mot ou d’un geste qui arrête aussitôt une scène.
          Vous y avez droit, vous aussi.
        </p>
      </BookSection>

      <BookSection title="Garder le feu allumé">
        <p>
          Un jet raté n’arrête jamais l’histoire. Le personnage paie quelque chose, le scénario vous dit quoi, et on
          continue.
        </p>
        <p>
          Au début de chaque séance, demandez à un joueur où va le groupe et pourquoi. Quand un PNJ revient, redites où
          on l’a connu. À la fin, relisez ensemble la liste des choix du scénario. Les PNJ ont de la mémoire, et les puissants du scénario 8 sauront comment le groupe s’est conduit à l’acte II.
        </p>
        <p>
          Beaucoup de scénarios ont une horloge, un cercle coupé en parts que vous cochez devant tout le monde.
          Celle qui commence
          au scénario 10 montre l’armée ennemie qui approche du bastion. Elle ne change pas le jour du départ, mais si elle
          est pleine ce soir-là, le navire décolle sous les tirs.
        </p>
        <RuleBox label="Invention de campagne" title="Le retour du Numidium">
          <p>
            Dans les jeux, le Numidium est détruit après la Distorsion de l’Ouest. Son retour, le chantier d’Alinor, le
            Pylône et l’Espoir de Cyrodiil sont inventés pour la campagne. Les Oiseaux du soleil et les Mananautes, ces
            explorateurs que l’Empire envoyait dans le ciel, viennent bien des jeux. Le voyage vers Masser s’inspire
            aussi de textes apocryphes, écrits en dehors d’eux.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
