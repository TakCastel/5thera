import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'La campagne' }

/** Lien vers un scénario : son numéro et son titre actuel. */
function Scenario({ num }: { num: number }) {
  const s = SCENARIOS.find((x) => x.num === num)!
  return (
    <Link href={scenarioHref(s.id)}>
      Scénario {s.num}. {s.title}
    </Link>
  )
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

const FIL: readonly { num: number; gain: string }[] = [
  {
    num: 1,
    gain: 'Ils se sont évadés et ils ont vu des soldats hauts-elfes attaquer un fort de l’Empire. Ils ont peut-être pris le dossier d’Ammar. Sinon, S’rifa garde une copie de la carte.'
  },
  {
    num: 2,
    gain: 'Ils ont passé la frontière et ils arrivent près d’un village. Ils savent que les Hauts-Elfes veulent les tuer à cause de ce qu’ils ont vu.'
  },
  {
    num: 3,
    gain: 'Ils ont une carte qu’ils ne savent pas lire, et le nom de quelqu’un qui saura, dans une grande ville. Ils savent que les Hauts-Elfes construisent quelque chose près d’Alinor.'
  },
  {
    num: 4,
    gain: 'Leur contact en ville a lu la carte. Ils savent que le Thalmor construit une machine énorme et qu’il va envoyer des gens fouiller l’Airain creux.'
  },
  {
    num: 5,
    gain: 'Ils ont trouvé la borne numéro sept, là où commence le chemin de la ruine. Ils ont aussi gagné un peu d’argent, un objet ou des amis.'
  },
  {
    num: 6,
    gain: 'Ils ont le journal des ingénieurs dwemers et, si tout s’est bien passé, la tablette et le petit cristal bleu. Ils savent que le Thalmor veut aller sur la lune.'
  },
  {
    num: 7,
    gain: 'Ils se sont débarrassés des mercenaires de Cassian Vel. Ils connaissent la phrase préférée de Vaelion Sul : « Le ciel n’attend pas les empires. » Ils partent pour la capitale.'
  },
  {
    num: 8,
    gain: 'Ils ont une forteresse à eux, le bastion, où l’on va construire leur navire. Ils savent que la grosse pierre qui le fera voler se trouve à Anvil.'
  },
  {
    num: 9,
    gain: 'Ils ont la grosse pierre, en bon état ou fêlée. S’ils avaient perdu le petit cristal, ils l’ont récupéré. Ils ont entendu la voix de Vaelion.'
  },
  {
    num: 10,
    gain: 'Ils ont vu le Numidium. Ils savent qu’il s’arrête quand on voit Masser, et qu’une machine, là-haut, peut l’arrêter pour de bon. Ils connaissent la date du départ.'
  },
  {
    num: 11,
    gain: 'Le navire est prêt. Ils ont trouvé le saboteur, ou bien le navire part avec les dégâts qu’il a faits.'
  },
  {
    num: 12,
    gain: 'Ils sont arrivés sur Masser. Si leur navire n’est pas trop abîmé, il pourra les ramener.'
  },
  {
    num: 13,
    gain: 'Ils ont ouvert le puits qui descend au Pylône. Ils savent que la machine a besoin que quelqu’un reste assis dans son siège.'
  },
  {
    num: 14,
    gain: 'Vaelion est battu et le Pylône est en marche. Le Numidium ne bougera plus jusqu’au lever du jour.'
  },
  {
    num: 15,
    gain: 'Ils ont choisi ce qu’ils font de la machine, en connaissant le prix. Chaque joueur a raconté ce que son personnage est devenu un an plus tard.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="Réservé au maître du jeu"
        title="La campagne"
        subtitle="Vous allez raconter comment une bande de prisonniers a fini par marcher sur la lune."
      />
      <p className="gm-note">
        Cette page raconte toute l’histoire, y compris la fin. Si vous êtes joueur, allez plutôt lire les règles et l’univers.
      </p>

      <BookSection title="L’essentiel">
        <p>
          C’est l’histoire d’une bande de prisonniers qui finit sur la lune, et c’est vous qui allez la raconter. Installez-vous bien. Avant de la jouer, il vaut mieux la connaître en entier, alors cette page vous la raconte du début à la fin, comme on raconte un film.
        </p>
        <p>
          Au début, les personnages sont enfermés dans une vieille prison de montagne. Des soldats hauts-elfes attaquent la prison, et ils en profitent pour s’enfuir avec des papiers secrets. En cherchant ce que veulent dire ces papiers, ils découvrent que les Hauts-Elfes ont reconstruit une arme terrible, un géant de métal appelé le Numidium.
        </p>
        <p>
          Aucune armée ne peut le battre. La seule chose capable de l’arrêter est une très vieille machine, et elle se trouve sur la lune. Les personnages vont donc construire un navire volant, aller là-haut et la mettre en marche.
        </p>
        <p>
          La campagne est coupée en quinze scénarios, rangés en quatre actes. On les joue dans l’ordre, un par soirée. En tout, comptez 55 à 60 heures de jeu.
        </p>
      </BookSection>

      <BookSection title="Le monde en quelques mots">
        <p>
          L’histoire se passe dans l’univers des jeux vidéo The Elder Scrolls. Si vous ne les connaissez pas, voici ce qu’il faut savoir.
        </p>
        <p>
          Le monde s’appelle Nirn, et il a deux lunes. La grande est rouge et s’appelle Masser. La petite est blanche et s’appelle Secunda. Dans cette histoire, quand on dit « la lune » sans préciser, c’est Masser.
        </p>
        <p>
          Deux grandes puissances se détestent. D’un côté, il y a l’Empire, dirigé par des humains depuis la Cité impériale, sa capitale. De l’autre, il y a les Hauts-Elfes, qui vivent sur des îles au sud-ouest. Leur capitale s’appelle Alinor, et le parti qui les gouverne s’appelle le Thalmor. Il est persuadé que les elfes devraient commander partout.
        </p>
        <p>
          Il y a une soixantaine d’années, l’Empire et les Hauts-Elfes se sont fait la guerre. On l’appelle la Grande Guerre. L’Empire a failli perdre, et il a accepté une paix très dure. Depuis, il a tellement peur que ça recommence qu’il ferme les yeux sur beaucoup de choses.
        </p>
        <p>
          Dernier peuple à connaître, les Dwemers. C’étaient des ingénieurs de génie, et ils ont tous disparu d’un coup il y a des milliers d’années. Ils ont laissé des ruines sous les montagnes, avec des machines qui marchent encore.
        </p>
      </BookSection>

      <BookSection title="Le méchant et son plan">
        <p>
          Voici ce qui se passe en secret avant même que la partie commence. Vos joueurs vont le découvrir petit à petit.
        </p>
        <BookHeading>Un professeur qui a perdu ses élèves</BookHeading>
        <p>
          Le grand méchant s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un archimage haut-elfe, et il enseignait la magie à Alinor. Pendant la Grande Guerre, l’armée lui a demandé ses meilleurs élèves. Il en a choisi soixante. Quatre seulement sont rentrés, et ils sont devenus ses gardes.
        </p>
        <p>
          Il ne s’en est jamais remis, et il a longtemps cherché qui était responsable. Il a fini par se dire que c’était l’Empire. Si l’Empire n’avait jamais existé, il n’y aurait pas eu de guerre, et ses élèves seraient encore en vie. Alors il a décidé de faire en sorte que l’Empire n’ait jamais existé.
        </p>
        <BookHeading>Comment on change l’histoire du monde</BookHeading>
        <p>
          Dans cet univers, c’est possible. Le monde pourrait avoir plusieurs histoires différentes en même temps. Les deux lunes l’en empêchent et l’obligent à n’en garder qu’une. Imaginez une corde qui retient un bateau au quai. Le bateau, c’est le monde. La corde, ce sont les lunes.
        </p>
        <p>
          Sur Masser, il y a une machine très ancienne qui commande les lunes. On l’appelle le Pylône d’Aetherius. Celui qui s’en sert peut attacher la corde ailleurs, c’est-à-dire choisir une autre histoire pour tout le monde. Vaelion veut choisir celle où personne n’a fondé l’Empire.
        </p>
        <BookHeading>À quoi lui sert le géant de métal</BookHeading>
        <p>
          La corde est bien serrée. Pour changer d’histoire, il faut d’abord desserrer le nœud, et c’est le travail du Numidium. Ce géant a été construit par les Dwemers. Plus tard, Tiber Septim, l’homme qui a fondé l’Empire, s’en est servi pour conquérir le continent.
        </p>
        <p>
          Partout où il marche, les histoires du monde se mélangent. Une nuit peut se dérouler de deux façons à la fois, et le lendemain, les voisins ne sont plus d’accord sur ce qui s’est passé. La dernière fois qu’on l’a réveillé, il y a plus de deux cents ans, plusieurs royaumes ennemis ont tous gagné la même guerre.
        </p>
        <p>
          Ce jour-là, le géant a été détruit et ses morceaux ont été éparpillés. Vaelion les a retrouvés. Il les remonte sur un chantier secret, près d’Alinor. Comme il manque des pièces, le Thalmor achète partout de vieilles machines dwemers pour boucher les trous.
        </p>
        <p>
          Le géant a un point faible. Quand Masser brille au-dessus de lui, elle tire sur la corde et il ne peut plus bouger. Il ne marche que lorsqu’on ne voit pas la grande lune.
        </p>
        <BookHeading>Ce qui lui manque pour aller sur la lune</BookHeading>
        <p>
          Vaelion possède déjà un navire volant, un vieux vaisseau des Elfes qu’on appelle un Oiseau du soleil. Mais il ne connaît pas la route, et il n’a pas la clé qui met le Pylône en marche. La route et la clé se trouvent au même endroit, dans une ruine dwemer qui s’appelle l’Airain creux.
        </p>
        <p>
          Il aimerait aussi une grosse pierre d’éthérium. C’est un cristal bleu très rare, plein d’énergie, et avec lui un navire vole tout seul. Sans cette pierre, Vaelion doit porter son navire avec sa propre magie, et il arrivera épuisé.
        </p>
        <p>
          Les personnages vont lui prendre la clé, puis la pierre. C’est pour ça qu’il les laissera construire leur navire et qu’il les suivra jusque sur la lune. Il a besoin de ce qu’ils transportent.
        </p>
      </BookSection>

      <BookSection title="L’histoire du début à la fin">
        <p>
          La campagne commence au début de l’automne. Le navire décolle environ trois mois plus tard, au début de l’hiver.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> est le comptable d’un marchand. Il remarque que les Hauts-Elfes achètent des chariots entiers de vieilles machines, et il trouve ça louche. Il vole trois feuilles qui le prouvent et les apporte à l’Empire. L’Empire a peur de la guerre, alors il préfère étouffer l’affaire. Il enferme Ammar et ses feuilles dans un fort perdu en montagne, Fort Brisegrès. Les personnages y sont prisonniers eux aussi, chacun pour ses propres raisons.
        </p>
        <p>
          <strong><Scenario num={1} />.</strong> Le Thalmor a découvert où est Ammar. Il envoie des soldats le reprendre, avec l’ordre de tuer tous les témoins. Ils sont commandés par la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>. Pendant l’attaque, les cellules s’ouvrent et les personnages s’évadent. En chemin, ils peuvent voler les trois feuilles, sauver Ammar ou aider des blessés, mais le fort s’écroule et ils n’ont pas le temps de tout faire.
        </p>
        <p>
          <strong><Scenario num={2} />.</strong> Larethil les poursuit toute la nuit dans la montagne. En bas, il y a la frontière de Lenclume, le pays des Rougegardes. Ce peuple a chassé les Hauts-Elfes de chez lui, et ils n’osent pas s’y montrer en plein jour. Les personnages doivent donc passer la frontière avant le matin.
        </p>
        <p>
          <strong><Scenario num={3} />.</strong> À l’aube, ils arrivent dans un petit village, Puits-Maigre, et se reposent quelques heures à l’auberge. Ils regardent enfin les feuilles d’Ammar. L’une d’elles est la carte d’une ruine, l’Airain creux, mais ils ne savent pas la lire. On leur donne le nom de deux personnes qui sauraient, chacune dans une grande ville différente. Ils en choisissent une et ils partent.
        </p>

        <TitreActe id="act-ii" />
        <p>
          <strong><Scenario num={4} />.</strong> Dix jours plus tard, ils entrent en ville sous un faux nom. La personne qu’ils cherchent est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste, s’ils sont à Haltevoie, ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand, s’ils sont à Sentinelle. Elle leur lit la carte. Le lendemain, ils écoutent en cachette une réunion du Thalmor et apprennent qu’il va fouiller l’Airain creux. Ils décident d’y aller avant lui.
        </p>
        <p>
          <strong><Scenario num={5} />.</strong> Le chemin de la ruine part d’une vieille borne de pierre, et plus personne ne sait où elle est. Pour la retrouver, les personnages aident des gens de la région. Ils ont le choix entre un hameau attaqué par des pillards, une auberge où l’on vole les voyageurs et une caravane bloquée en montagne.
        </p>
        <p>
          <strong><Scenario num={6} />.</strong> Ils descendent dans la ruine, au milieu des machines. Tout au fond, ils découvrent que les Dwemers construisaient un navire pour aller sur Masser. Ils repartent avec les plans du navire, la route de la lune et un petit cristal bleu. Ce cristal est la clé du Pylône.
        </p>
        <p>
          <strong><Scenario num={7} />.</strong> Dehors, des mercenaires les attendent. Leur chef, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, est payé par le Thalmor pour tout leur prendre et pour tuer les témoins. Il n’a pas envie de tuer qui que ce soit. On peut se battre avec lui, l’éviter ou s’arranger. Les personnages comprennent ensuite qu’ils ne pourront pas construire un tel navire tout seuls. Ils partent chercher de l’aide à la Cité impériale.
        </p>

        <TitreActe id="act-iii" />
        <p>
          <strong><Scenario num={8} />.</strong> Trois semaines plus tard, ils arrivent à la capitale. Tout le palais sait déjà ce qu’ils transportent. Cinq personnes puissantes leur proposent de l’aide, et chacune réclame quelque chose en échange. Les joueurs choisissent leurs alliés. Ils obtiennent une forteresse discrète où l’on va construire le navire. Dans toute la suite, on l’appelle « le bastion ».
        </p>
        <p>
          <strong><Scenario num={9} />.</strong> Il leur faut une grosse pierre d’éthérium pour faire voler le navire. Il y en a une à Anvil, un port de l’Empire. Pendant qu’ils y sont, la flotte des Hauts-Elfes attaque. Vaelion veut récupérer la pierre, et il veut aussi occuper l’Empire pendant qu’il finit son géant. En pleine bataille, les joueurs doivent choisir entre courir après la pierre et sauver quarante habitants coincés dans un bâtiment en feu.
        </p>
        <p>
          <strong><Scenario num={10} />.</strong> Le Numidium est terminé et il marche vers la Cité impériale. Le groupe le croise sur la route. Le lendemain matin, les personnages ne sont plus d’accord sur ce qui s’est passé dans la nuit. Au bastion, un savant, <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, les aide à comprendre que la lune arrête le géant et que le Pylône peut l’arrêter pour toujours.
        </p>
        <p>
          Il faut faire vite. Dans trois semaines, ce sera la nouvelle lune. On ne verra plus Masser pendant trois jours, donc plus rien ne retiendra le géant. Et le navire ne peut faire le voyage qu’un seul soir par mois. Ce mois-ci, ça tombe deux jours avant.
        </p>
        <p>
          <strong><Scenario num={11} />.</strong> L’Espoir de Cyrodiil, c’est le nom du navire. Il lui manque encore trois pièces, et le groupe part les chercher dans des endroits dangereux. Pendant ce temps, un traître payé par le Thalmor abîme le navire en cachette, et une armée ennemie cherche le bastion.
        </p>
        <p>
          <strong><Scenario num={12} />.</strong> Le navire décolle en pleine tempête. Il vole toute une nuit dans le Vide, le grand espace noir qui entoure le monde. Des Daedra, les démons de cet univers, montent à bord et il faut les repousser. Au matin, le navire se pose sur Masser, ou il s’y écrase.
        </p>

        <TitreActe id="act-iv" />
        <p>
          <strong><Scenario num={13} />.</strong> Les personnages explorent la lune. Sous la cendre, ils trouvent un observatoire abandonné et le fantôme d’une femme-chat, Jazhira. Des gens ont habité ici il y a très longtemps, et le Pylône leur donnait de l’air. Elle leur explique que le petit cristal ne fait marcher la machine qu’une seule nuit. Ensuite, quelqu’un doit s’asseoir dans un siège, à son pied, et ne plus jamais en bouger. Jazhira l’a fait. Elle y a passé sa vie, et son corps y est encore.
        </p>
        <p>
          <strong><Scenario num={14} />.</strong> Vaelion arrive juste derrière eux, avec ses anciens élèves pour gardes. Il explique ce qu’il veut et demande aux personnages de le laisser faire. S’ils refusent, il se bat. Les personnages doivent mettre la machine en marche pendant le combat. Quand ils y arrivent, tout en bas, le Numidium se fige au milieu d’un pas.
        </p>
        <p>
          <strong><Scenario num={15} />.</strong> Au lever du jour, le cristal sera vide et le géant repartira. Les joueurs ont donc une nuit pour trouver une vraie solution, et il y en a deux.
        </p>
        <p>
          Ils peuvent détruire le Pylône. Le géant se brise avec lui et tout le monde peut rentrer. Mais les lunes se dérèglent, la mer noie des ports, et la magie s’affaiblit pendant des années. Des malades que des sorts gardaient en vie vont mourir.
        </p>
        <p>
          Ils peuvent aussi régler le Pylône pour qu’il démonte le géant sans faire de dégâts. Dans ce cas, un personnage ou un allié doit prendre la place de Jazhira. Il y restera jusqu’à la fin de sa vie, sauf si quelqu’un revient un jour le remplacer.
        </p>
        <p>
          Expliquez bien les deux prix aux joueurs, puis laissez-les discuter aussi longtemps qu’ils veulent. À la fin, chacun raconte ce que son personnage est devenu un an plus tard. Les gens qu’ils ont aidés ou trahis pendant la campagne viennent leur rendre visite.
        </p>
        <RuleBox title="Si quinze scénarios sont trop pour vous" label="Conseil">
          <p>
            Vous pouvez vous arrêter à la fin du scénario 7. Les personnages ont trouvé les plans du navire avant le Thalmor, et ils les donnent à leur contact, qui les cache. Ça fait une bonne fin, et vous pourrez toujours reprendre plus tard.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="L’histoire en dix phrases">
        <p>
          Voici le résumé le plus court possible. Relisez-le avant chaque séance, ça vous évitera de vous perdre.
        </p>
        <ol>
          <li>Vaelion Sul a perdu ses élèves à la guerre, et il veut un monde où l’Empire n’a jamais existé.</li>
          <li>Pour ça, il reconstruit le Numidium, un géant de métal qui mélange les histoires du monde.</li>
          <li>Il doit aussi aller sur la lune Masser, où se trouve le Pylône, la machine qui choisit l’histoire du monde.</li>
          <li>Un comptable, Ammar, découvre une partie de l’affaire, et l’Empire l’enferme avec ses preuves.</li>
          <li>Le Thalmor attaque la prison pour le reprendre, et les personnages s’évadent cette nuit-là.</li>
          <li>Ils suivent une carte jusqu’à une ruine, où ils trouvent la clé du Pylône et les plans d’un navire.</li>
          <li>Ils se font des alliés à la capitale, puis ils vont chercher à Anvil la pierre qui fera voler le navire.</li>
          <li>Le géant se met en marche, et il faut partir pour la lune avant la nuit où elle disparaît du ciel.</li>
          <li>Vaelion les suit là-haut pour leur prendre la clé, et ils se battent contre lui.</li>
          <li>Ils ont jusqu’à l’aube pour détruire le Pylône, ou pour y laisser quelqu’un qui le gardera toute sa vie.</li>
        </ol>

        <BookHeading>Deux pierres bleues à ne pas confondre</BookHeading>
        <p>
          Il y a deux pierres d’éthérium dans l’histoire, et tout le monde les mélange. La petite est grosse comme un pouce et vient de l’Airain creux, la ruine du scénario 6. C’est la clé du Pylône. Dans les scénarios, on l’appelle « le fragment ».
        </p>
        <p>
          La grosse a la taille d’une tête et vient du port d’Anvil, au scénario 9. Elle fait voler le navire des personnages. On l’appelle « le cœur ».
        </p>
        <BookHeading>Deux navires à ne pas confondre non plus</BookHeading>
        <p>
          Celui des personnages s’appelle l’Espoir de Cyrodiil. Cyrodiil, c’est la province où se trouve la capitale de l’Empire. On le construit à partir d’une vieille coque dwemer que l’Empire gardait dans un hangar sans savoir ce que c’était.
        </p>
        <p>
          Celui de Vaelion s’appelle l’Oiseau du soleil. Les joueurs le voient seulement à l’acte IV.
        </p>
      </BookSection>

      <BookSection title="Où en est le groupe après chaque scénario">
        <p>
          Vos joueurs ne feront pas toujours ce qui est prévu, et tant mieux. Laissez-les faire. À la fin de chaque séance, vérifiez seulement qu’ils ont ce qui est écrit dans ce tableau. S’il leur manque quelque chose, l’encadré plus bas vous dit comment le leur rendre.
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
        <RuleBox label="Conseil" title="Si les joueurs perdent quelque chose d’important">
          <p>
            <strong>Le dossier d’Ammar.</strong> C’est l’étui en cuir qui contient ses trois feuilles, dont la carte de la ruine. S’ils l’ont perdu, <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière enfermée dans la même prison qu’eux, a recopié la carte. Elle la leur montre au scénario 2 ou 3. S’ils se sont évadés sans elle, ou s’ils l’ont fâchée en route, elle a vendu sa copie à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire du village de Puits-Maigre, et ils la récupèrent chez lui. La copie suffit pour trouver la ruine, mais elle ne prouve rien.
          </p>
          <p>
            <strong>Ammar lui-même.</strong> Si les soldats l’ont emmené, S’rifa ou Riven expliquent l’histoire à sa place. Ce sont eux qui donnent les noms de Celinne et de Salim, les deux personnes capables de lire la carte.
          </p>
          <p>
            <strong>La tablette de la ruine.</strong> Elle montre les plans du navire et la route de la lune. Au scénario 7, le mercenaire Cassian peut la prendre. Le groupe a alors une nuit pour aller la lui reprendre. S’il n’y arrive pas, le journal des ingénieurs dwemers suffit pour construire le navire, et une carte du ciel trouvée au scénario 11 aide à trouver la route.
          </p>
          <p>
            <strong>Le petit cristal.</strong> Il le faut absolument sur la lune, sinon la machine ne marche pas. Si Cassian l’a pris au scénario 7 et que le groupe n’a pas pu le lui reprendre, le Thalmor l’emporte à Anvil. Les personnages le retrouvent là-bas au scénario 9.
          </p>
          <p>
            <strong>Quelqu’un que vous jouez.</strong> Si une personne importante meurt, trouvez-lui un remplaçant. Un collègue ou un rival sait la même chose, et il se fait payer plus cher.
          </p>
          <p>
            <strong>Un personnage joueur.</strong> Son joueur en crée un nouveau, ou il reprend quelqu’un que le groupe connaît déjà. Donnez-lui autant de points de compétence que les autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les gens qui reviennent souvent">
        <p>
          Les personnes que vous jouez, vous, s’appellent des PNJ, pour « personnages non joueurs ». Il y en a beaucoup, mais vous n’avez besoin de bien connaître que celles-ci. Les autres vous seront présentées au moment où elles arrivent.
        </p>
        <BookHeading>Ceux qui poursuivent le groupe</BookHeading>
        <p>
          <strong>Larethil</strong> commande l’attaque de la prison et la poursuite, aux scénarios 1 et 2. Comme elle laisse filer des témoins, ses chefs la punissent. Le groupe la retrouve au scénario 11, dans un marais où on l’a envoyée chercher du verre magique. Si elle en repart libre, elle sera aussi sur la lune avec Vaelion.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong> la remplace à partir de l’acte II. C’est un espion jeune et très poli. Il préfère suivre les gens et payer des informateurs plutôt que se battre. Si les joueurs le tuent, un autre espion reprend son nom et son travail. Faites attention, son nom ressemble à celui de Vaelion, qui est son maître.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong> trouve les pièces et les savants dont Vaelion a besoin pour son géant. C’est lui qui mène la réunion secrète du scénario 4. D’habitude, c’est aussi lui qui vient reprendre la grosse pierre à Anvil, au scénario 9.
        </p>
        <p>
          <strong>Vaelion</strong> n’apparaît pas tout de suite. Les joueurs lisent son nom sur une des feuilles d’Ammar. Au scénario 7, ils découvrent sa phrase préférée, « Le ciel n’attend pas les empires ». Au scénario 9, ils entendent sa voix. Ils le rencontrent enfin au scénario 14.
        </p>

        <BookHeading>Les cinq alliés possibles à la capitale</BookHeading>
        <p>
          Au scénario 8, ces cinq personnes proposent leur aide. Notez bien ce que le groupe promet à chacune, elles en reparleront jusqu’à la fin.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande une partie de la Légion, l’armée de l’Empire. Elle veut empêcher les Hauts-Elfes de gagner la prochaine guerre.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> siège au Conseil des Anciens, qui gouverne avec l’empereur. C’est lui qui a fait enfermer Ammar, et il ne veut pas que ça se sache.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> est une mage du Synode. Elle étudie l’éthérium depuis quarante ans, et elle ira sur la lune avec le groupe.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est une espionne du Collège des Murmures, l’école de mages rivale du Synode. Elle embarque aussi, même si Calara et elle ne se supportent pas.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est un Elfe noir. Il représente une grande famille de Morrowind, le pays où vivaient les Dwemers. Il embarque s’il est resté l’allié du groupe.</li>
        </ul>

        <BookHeading>Ceux qui ont rendu service au groupe</BookHeading>
        <p>
          Certaines personnes aident les personnages en échange d’un service, et elles viennent un jour le réclamer. Riven, le faussaire, vient à la fin du scénario 5, et S’rifa, la contrebandière, au scénario 8. Cassian, le mercenaire, arrive au scénario 9. Si le groupe et lui se sont quittés en bons termes, il cherche un abri pour ses compagnons.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> ne réclame rien, mais on la revoit souvent. Au scénario 1, elle protège ses soldats blessés dans la prison en feu. Elle se bat ensuite à Anvil, puis elle garde la porte du bastion pendant que le groupe est sur la lune.
        </p>
        <p>
          Vous trouverez tout le monde dans la galerie des <Link href="/campagne/personnages">PNJ</Link>. Les objets importants ont aussi <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Préparer la première séance">
        <p>
          Lisez en entier le premier scénario, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>. Parcourez aussi le deuxième, parce qu’un groupe rapide peut y arriver dès le premier soir. Relisez <Link href="/regles">les règles</Link>, et regardez l’exemple de combat de la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <p>
          Créez les personnages tous ensemble, ça prend une demi-heure. Demandez à chaque joueur pourquoi le sien a été arrêté, et qui d’autre était mêlé à l’affaire. Ensuite, réutilisez deux de ces personnes dans les trois premiers scénarios. Le juge qui a condamné un personnage peut très bien prendre son petit déjeuner à l’auberge du village.
        </p>
        <p>
          Si vous avez envie de fabriquer un accessoire, choisissez le dossier d’Ammar. Prenez trois feuilles, une enveloppe et un peu de cire. Les joueurs vont s’en servir pendant plusieurs séances.
        </p>
        <p>
          Dessinez sur la cire trois plumes autour d’un œil. C’est la marque des gens du Thalmor qui travaillent en secret pour Vaelion. Les joueurs vont la revoir sur un avis de recherche, sur des caisses et sur des lettres. Ne leur expliquez rien. Un jour, quelqu’un la reconnaîtra tout seul.
        </p>
        <BookHeading>Ce que vous pouvez dire aux joueurs</BookHeading>
        <p>
          Dites-leur que l’histoire commence par une évasion et qu’ils iront très loin de chez eux. Gardez pour vous le géant et le plan de Vaelion. La page d’accueil parle déjà de la lune, alors ce n’est pas grave s’ils savent qu’ils iront. Ils ne savent pas pourquoi.
        </p>
        <BookHeading>Parler des sujets difficiles</BookHeading>
        <p>
          Avant de jouer, demandez à chacun s’il y a des choses qu’il ne veut pas voir dans la partie. Il peut vous le dire en privé, et il n’a pas à expliquer pourquoi. Pour chaque sujet, il y a deux possibilités. Soit il n’existe pas du tout à votre table, et on appelle ça une ligne. Soit il existe, mais on ne le décrit pas et on passe à la scène suivante, et on appelle ça un voile.
        </p>
        <p>
          Pour qu’ils puissent répondre, dites-leur ce qu’il y a dans la campagne. On y parle de prison, d’interrogatoires et de torture. Des gens sont poursuivis parce qu’ils prient un dieu interdit, Talos. Certains peuples en méprisent d’autres, et l’esclavage a existé en Morrowind.
        </p>
        <p>
          Au scénario 9, des habitants peuvent mourir dans un incendie, et des enfants sont en danger. À partir du scénario 10, les personnages ont des souvenirs qui se contredisent, et ils peuvent avoir peur de devenir fous. Au dernier scénario, l’un d’eux peut se sacrifier.
        </p>
        <p>
          Pour la torture, mettez un voile sans même poser la question. Choisissez aussi ensemble un mot ou un geste qui arrête tout de suite une scène. Tout le monde peut s’en servir, vous aussi.
        </p>
      </BookSection>

      <BookSection title="Conseils pour toute la campagne">
        <BookHeading>Dites toujours le prix avant</BookHeading>
        <p>
          Les joueurs auront presque toujours le même genre de choix à faire. S’ils se dépêchent, ils gardent leur avance sur l’ennemi. S’ils s’arrêtent pour aider quelqu’un, ils perdent du temps, mais cette personne les aidera plus tard. Dites-leur ce que ça va coûter avant qu’ils décident.
        </p>
        <BookHeading>Un jet raté n’arrête pas l’histoire</BookHeading>
        <p>
          Quand un joueur rate son jet de dés, son personnage perd quelque chose et on continue. Il est blessé, il fait du bruit ou il perd du temps. Chaque scénario vous dit quoi.
        </p>
        <BookHeading>Rappelez souvent où on en est</BookHeading>
        <p>
          Entre deux séances, les joueurs oublient. Au début de la soirée, demandez à l’un d’eux de raconter où va le groupe et pourquoi. Quand quelqu’un revient dans l’histoire, rappelez où ils l’ont rencontré.
        </p>
        <p>
          À la fin de la séance, regardez ensemble la liste des choix qui termine chaque scénario. Cochez ce qui s’est passé et gardez cette feuille. Vous en aurez besoin plus tard, parce que les gens se souviennent de ce que le groupe leur a fait.
        </p>
        <BookHeading>Utilisez les horloges</BookHeading>
        <p>
          Dans plusieurs scénarios, on vous demande de dessiner une horloge. C’est un cercle coupé en parts, comme un gâteau. Quand le groupe perd du temps, vous cochez une part. Quand tout est coché, il se passe quelque chose de grave. Posez-la au milieu de la table, les joueurs doivent la voir se remplir.
        </p>
        <RuleBox label="Invention de campagne" title="Ce qui vient des jeux et ce qu’on a inventé">
          <p>
            Si vos joueurs connaissent bien The Elder Scrolls, ils vous poseront la question. Le Numidium, les navires volants des Elfes et les Mananautes, des explorateurs que l’Empire envoyait dans le ciel, viennent des jeux.
          </p>
          <p>
            Dans les jeux, le Numidium est détruit il y a plus de deux cents ans, pendant un événement qu’on appelle la Distorsion de l’Ouest. Son retour, le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil ont été inventés pour cette campagne. L’idée d’aller vivre sur Masser vient de textes écrits à côté des jeux.
          </p>
        </RuleBox>
        <RuleBox title="Les légendes et les choses qui clochent" label="Conseil">
          <p>
            Dans plusieurs scénarios, vous trouverez deux sortes de petits encadrés. Les légendes sont des histoires qu’un personnage raconte au coin du feu : d’où viennent les étoiles, pourquoi il y a deux lunes. Racontez-les avec vos mots, sans vous presser.
          </p>
          <p>
            Les autres s’appellent « Quelque chose cloche ». Le géant du Thalmor mélange les histoires du monde, et de temps en temps, une autre histoire passe à travers la nôtre. Glissez ces détails l’air de rien et n’expliquez jamais. Au scénario 10, les joueurs comprendront ce qu’ils voyaient depuis le début.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
