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
    gain: 'Le groupe s’est évadé, et il sait que des soldats hauts-elfes ont attaqué un fort de l’Empire. Il a peut-être le dossier d’Ammar. Sinon, S’rifa garde une copie de la carte.'
  },
  {
    num: 2,
    gain: 'Il a passé la frontière de Lenclume et il approche du village de Puits-Maigre. Il sait que le Thalmor le recherche à cause de ce qu’il a vu.'
  },
  {
    num: 3,
    gain: 'Il a une carte illisible, et le nom d’un savant capable de la lire, dans la ville de son choix. Il sait que les Hauts-Elfes construisent quelque chose près d’Alinor.'
  },
  {
    num: 4,
    gain: 'La carte est lue. Il sait que la machine d’Alinor est énorme, et que le Thalmor va fouiller l’Airain creux.'
  },
  {
    num: 5,
    gain: 'Il a trouvé la borne numéro sept, au départ du chemin de la ruine, et il sait que l’Airain creux cache les plans d’un navire capable de voyager dans le Vide. Les gens qu’il a aidés lui ont donné un peu d’argent, un objet ou un coup de main pour plus tard.'
  },
  {
    num: 6,
    gain: 'Il a le journal des ingénieurs dwemers et, si tout s’est bien passé, la tablette et le petit cristal bleu. Il sait que le Thalmor veut aller sur la lune.'
  },
  {
    num: 7,
    gain: 'Il a échappé aux mercenaires de Cassian Vel. Il a lu ou entendu la phrase de Vaelion Sul, « Le ciel n’attend pas les empires », et il part pour la capitale.'
  },
  {
    num: 8,
    gain: 'Il a une forteresse, le bastion, pour y construire son navire. Il sait que la pierre qui le fera voler se trouve à Anvil.'
  },
  {
    num: 9,
    gain: 'Il a la grosse pierre, intacte ou fêlée. S’il avait perdu le petit cristal, il l’a retrouvé. Il a entendu la voix de Vaelion.'
  },
  {
    num: 10,
    gain: 'Il a vu le Numidium. Il sait que le géant s’arrête quand on voit Masser, qu’une machine peut l’arrêter depuis là-haut, et quel soir il faut partir.'
  },
  {
    num: 11,
    gain: 'Le navire est prêt. Le saboteur est démasqué, ou bien le navire part avec les dégâts qu’il a faits.'
  },
  {
    num: 12,
    gain: 'Il est sur Masser. Si le navire a gardé au moins 2 points de Coque, il pourra le ramener.'
  },
  {
    num: 13,
    gain: 'Le puits du Pylône est ouvert. Le groupe sait que la machine a besoin que quelqu’un reste assis dans son siège.'
  },
  {
    num: 14,
    gain: 'Vaelion est battu et le Pylône est en marche. Le Numidium ne bougera plus avant le lever du jour.'
  },
  {
    num: 15,
    gain: 'Le groupe a décidé du sort de la machine en connaissant le prix. Chaque joueur a raconté ce que son personnage est devenu un an plus tard.'
  }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="Réservé au maître du jeu"
        title="La campagne"
        subtitle="Comment une poignée de prisonniers a fini par marcher sur la lune."
      />
      <p className="gm-note">
        Cette page raconte toute l’histoire, y compris la fin. Si vous êtes joueur, allez plutôt lire les règles et l’univers.
      </p>

      <BookSection title="L’essentiel">
        <p>
          Quelque part dans la montagne, une prison brûle, et des inconnus s’enfuient dans la nuit avec une carte qui ne leur appartient pas. Trois mois plus tard, les mêmes poseront le pied sur la grande lune rouge, et ils devront y décider du sort du monde entier. Ces inconnus sont les personnages de vos joueurs, et c’est vous qui allez les conduire de cette prison à la lune.
        </p>
        <p>
          Installez-vous confortablement. Vous allez lire ici toute l’histoire, avec ses secrets et sa fin. Personne ne vous demande de la retenir, car chaque scénario rappelle les faits utiles à la soirée. Si vous jouez cette semaine, commencez par <a href="#premiere-seance">préparer la première séance</a>, puis revenez ici.
        </p>
        <p>
          La campagne compte quinze scénarios, rangés en quatre actes. On les joue dans l’ordre, à raison d’un par soirée, et l’ensemble demande 55 à 60 heures de jeu.
        </p>
      </BookSection>

      <BookSection title="Le monde avant la première nuit">
        <p>
          L’histoire se passe dans l’univers des jeux vidéo The Elder Scrolls. Si vous n’y avez jamais joué, vous avez de la chance, vous allez le découvrir par ses vieilles histoires.
        </p>
        <p>
          Le monde s’appelle Nirn. Deux lunes tournent autour de lui, Secunda, petite et blanche, et Masser, énorme et rouge. Beaucoup de gens pensent que ce sont les deux moitiés d’un dieu mort. Les Khajiits, un peuple d’hommes-chats, regardent leur position dans le ciel à chaque naissance, parce qu’elle décide de la forme que prendra l’enfant en grandissant. Dans cette campagne, quand on dit « la lune » sans préciser, il s’agit de Masser.
        </p>
        <p>
          Sur le continent de Tamriel, le plus grand pays est l’Empire, que des humains dirigent depuis la Cité impériale. Il a été fondé il y a plus de six siècles par un conquérant nommé Tiber Septim. Après sa mort, on s’est mis à le prier comme un dieu, sous le nom de Talos.
        </p>
        <p>
          Au sud-ouest, sur leurs îles, vivent les Hauts-Elfes. Ils se disent descendants des dieux, et l’idée qu’un homme puisse en devenir un leur est insupportable. Depuis leur capitale, Alinor, un parti les gouverne, le Thalmor, qui veut voir les elfes régner partout. Il y a une soixantaine d’années, il a lancé ses armées contre l’Empire. On l’appelle la Grande Guerre, et l’Empire l’a presque perdue. Il a obtenu la paix en cédant des terres et en interdisant à son propre peuple de prier Talos. Aujourd’hui, il a si peur de voir la guerre recommencer qu’il préfère cacher les crimes du Thalmor plutôt que de les dénoncer.
        </p>
        <p>
          Bien avant tous ces royaumes, il y avait les Dwemers. C’étaient des ingénieurs de génie, et ils se méfiaient des dieux au point de vouloir en fabriquer un. Un jour, il y a des milliers d’années, ils ont tous disparu au même instant. Leurs villes sont encore là, sous les montagnes, et des machines y font leur ronde dans des couloirs vides.
        </p>
      </BookSection>

      <BookSection title="Ce que prépare Vaelion Sul">
        <p>
          Quand vos joueurs ouvriront les yeux dans leur cellule, tout ce qui suit aura déjà commencé. Ils mettront des semaines à le comprendre.
        </p>
        <BookHeading>Le professeur aux soixante élèves</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’ennemi de toute la campagne, est un archimage haut-elfe. Avant la Grande Guerre, il enseignait la magie à Alinor. Quand l’armée est venue lui demander ses meilleurs élèves, il en a choisi soixante lui-même. Quatre sont revenus. Ils ont vieilli à ses côtés, et ils sont devenus ses gardes.
        </p>
        <p>
          Pendant des années, Vaelion a cherché qui devait payer pour les cinquante-six autres, et il a fini par accuser l’Empire. Sans Empire, se dit-il, il n’y aurait pas eu de guerre, et ses élèves auraient eu une vie. Pour les ramener, il a décidé de remplacer l’histoire du monde par une autre, où l’Empire n’a jamais existé. Des millions de gens nés grâce à l’Empire disparaîtraient d’un coup, et il évite d’en parler.
        </p>
        <BookHeading>Les lunes tiennent l’histoire du monde</BookHeading>
        <p>
          Dans cet univers, son idée n’a rien d’une folie. Le monde pourrait vivre plusieurs histoires à la fois, et ce sont les deux lunes qui l’obligent à n’en garder qu’une, un peu comme une corde retient un bateau à son quai.
        </p>
        <p>
          Or il existe sur Masser une machine plus vieille que tous les royaumes, qui commande les lunes. Elle s’appelle le Pylône d’Aetherius. Son maître peut détacher la corde et la nouer ailleurs, c’est-à-dire choisir une autre histoire pour tout le monde. Mais le nœud est trop serré pour lui, et Vaelion a besoin d’un monstre pour le relâcher.
        </p>
        <BookHeading>Le géant que les Dwemers avaient construit</BookHeading>
        <p>
          Ce monstre est le Numidium, le dieu de métal que les Dwemers avaient fabriqué avant de disparaître. Tiber Septim l’a obtenu alors qu’il avait déjà conquis presque tout le continent. Il l’a envoyé contre Alinor, et la ville des Hauts-Elfes s’est rendue en moins d’une heure.
        </p>
        <p>
          Le géant écrase des villes, et il fait pire encore. Sur son passage, les histoires du monde se mélangent. Une même nuit se déroule de deux façons, et au matin, deux voisins se disputent sans qu’aucun des deux ne mente. À son dernier réveil, il y a plus de deux cents ans, plusieurs royaumes ennemis ont tous gagné la même guerre. Plus il marche, plus la corde se relâche. Quand elle sera assez lâche, Vaelion pourra la nouer où il veut.
        </p>
        <p>
          Il a été détruit cette année-là, et ses morceaux ont été dispersés entre toutes ces histoires. Vaelion les a retrouvés un par un. Il les assemble en secret sur un chantier, près d’Alinor, et comme il en manque, le Thalmor achète partout de vieilles pièces dwemers pour boucher les trous.
        </p>
        <p>
          Il reste un défaut au géant. Quand Masser brille dans le ciel, elle tire sur la corde, et il ne peut plus faire un pas. Il attend alors qu’un nuage la cache ou qu’elle se couche.
        </p>
        <BookHeading>Ce qui lui manque pour atteindre la lune</BookHeading>
        <p>
          Vaelion possède un navire volant, un Oiseau du soleil, comme en construisaient autrefois les elfes. Il ne connaît pourtant pas la route de Masser, et il n’a pas la clé du Pylône, un petit cristal bleu taillé dans une matière très rare, l’éthérium. Les Dwemers, eux, préparaient ce voyage quand ils ont disparu. La route et la clé attendent donc toutes les deux au fond d’une de leurs ruines, l’Airain creux.
        </p>
        <p>
          Il cherche aussi une pierre d’éthérium beaucoup plus grosse, capable de porter un navire à elle seule. Sans elle, il devra soulever l’Oiseau du soleil avec sa propre magie, et il arrivera là-haut épuisé.
        </p>
        <p>
          Les personnages vont lui prendre la clé, puis la pierre. Il choisira alors de les laisser partir pour la lune, et de suivre leur navire pour leur reprendre la clé.
        </p>
      </BookSection>

      <BookSection title="L’histoire du début à la fin">
        <p>
          La campagne commence aux premiers jours de l’automne, et le navire décolle environ trois mois plus tard, au début de l’hiver. Voici ce qui arrive si vos joueurs suivent la route la plus probable. Ils en prendront parfois une autre, et chaque scénario prévoit ces détours.
        </p>

        <TitreActe id="act-i" />
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, découvre que les Hauts-Elfes achètent en secret, à prix d’or, des chariots entiers de vieilles machines. Il vole trois feuilles qui le prouvent et les porte à l’Empire, persuadé qu’on le remerciera. L’Empire l’enferme, avec ses trois feuilles, à Fort Brisegrès, une prison perdue dans la montagne. C’est là que vos personnages purgent leur peine, chacun pour ses propres raisons.
        </p>
        <p>
          <strong><Scenario num={1} />.</strong> Le Thalmor a retrouvé Ammar. Une nuit, la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> attaque le fort avec une douzaine de soldats pour reprendre l’homme et les feuilles, et elle a l’ordre de ne laisser aucun témoin. Les murs se fendent, et la grille d’en face s’arrache de la pierre. La prisonnière qui en sort, <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière khajiite, ouvre aux personnages s’ils l’emmènent. Ils pourraient courir vers la sortie, mais leurs affaires sont à l’étage, un jeune soldat est coincé sous une poutre et on emmène Ammar. Le fort s’écroulera avant qu’ils aient eu le temps de tout faire.
        </p>
        <p>
          <strong><Scenario num={2} />.</strong> Larethil lance ses soldats derrière eux, et une ligne de torches descend la montagne. En bas passe la frontière de Lenclume, le pays des Rougegardes. Ce peuple a continué seul la guerre que l’Empire avait abandonnée, et il a chassé les Hauts-Elfes de chez lui. Aucun soldat du Thalmor n’ose s’y montrer en plein jour. Pour rester en vie, les personnages doivent donc courir jusqu’au matin.
        </p>
        <p>
          <strong><Scenario num={3} />.</strong> À l’aube, ils arrivent à Puits-Maigre, un village au bord du désert, avec un œil bleu peint au-dessus de chaque porte. Ils mangent, ils soignent leurs blessés, et ils regardent enfin la carte d’Ammar. Elle mène à une ruine, l’Airain creux, mais elle est couverte de signes que personne ne comprend. On leur indique deux personnes capables de la lire, dans deux grandes villes différentes. Avant que les hommes de Larethil n’arrivent, déguisés en marchands, les joueurs choisissent une ville et reprennent la route.
        </p>

        <TitreActe id="act-ii" />
        <p>
          <strong><Scenario num={4} />.</strong> Dix jours plus tard, ils entrent en ville sous de faux noms. Leur savant se cache, car le Thalmor surveille tous les spécialistes des Dwemers. À Haltevoie, c’est une archiviste, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. À Sentinelle, c’est un marchand du port, <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. S’ils gagnent sa confiance, il déchiffre la carte et leur parle d’une réunion secrète, le lendemain soir. En l’écoutant à travers un mur, ils apprennent que le Thalmor s’apprête à fouiller l’Airain creux. Ils doivent y arriver avant lui.
        </p>
        <p>
          <strong><Scenario num={5} />.</strong> Le chemin de la ruine part d’une vieille borne de pierre, la borne numéro sept, et plus personne en ville ne sait où elle se trouve. Les gens de la montagne pourraient les y conduire, mais ils ont leurs propres malheurs. Un hameau se fait piller la nuit, un voleur entre dans les chambres fermées d’une auberge, et des bergers bloquent une route parce que trois des leurs ont disparu. Il suffit d’aider les uns ou les autres pour retrouver la borne.
        </p>
        <p>
          <strong><Scenario num={6} />.</strong> Sous la montagne, les lampes s’allument à leur entrée et les murs fredonnent. Tout au fond de l’Airain creux, après les pièges et les gardiens de métal, ils trouvent la coque inachevée d’un navire. Les Dwemers voulaient aller sur Masser. Leur atelier contient encore une tablette de métal où sont gravés les plans et la route, le journal des ingénieurs, et un petit cristal bleu gros comme un pouce. C’est la clé du Pylône.
        </p>
        <p>
          <strong><Scenario num={7} />.</strong> Quand ils ressortent, des mercenaires leur barrent le sentier. Le Thalmor a payé leur capitaine, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, pour rapporter la tablette et le cristal et pour tuer les témoins. Cassian ne veut tuer personne, et il n’a pas osé avouer cet ordre à ses compagnons. On peut le combattre, le tromper ou le convaincre. Le lendemain soir, autour d’un feu, le groupe comprend que le Thalmor vise la lune, et que lui aussi peut y aller, à condition de trouver des mages, des ouvriers et beaucoup d’argent. Il part pour la Cité impériale.
        </p>

        <TitreActe id="act-iii" />
        <p>
          <strong><Scenario num={8} />.</strong> Trois semaines de route plus tard, les fugitifs sont reçus dans un palais où tout le monde sait déjà ce qu’ils ont dans leurs sacs. Cinq personnes puissantes leur offrent un chantier, chacune contre une promesse, et ces promesses se contredisent. Les joueurs choisissent leurs alliés et, avec eux, ceux qu’ils vont décevoir. Ils y gagnent une forteresse discrète, posée sur une cave immense. Dans toute la suite, on l’appelle « le bastion ».
        </p>
        <p>
          <strong><Scenario num={9} />.</strong> Il existe une grosse pierre d’éthérium à Anvil, un port de l’Empire où la douane l’a saisie au Thalmor sans savoir ce que c’était. Le groupe passe trois jours au bord de la mer à attendre qu’on la lui remette. Le quatrième matin, l’horizon se couvre de voiles. Vaelion envoie la flotte des Hauts-Elfes reprendre la pierre, et occuper l’Empire pendant qu’il termine son géant. Au plus fort de la bataille, des voleurs emportent la pierre vers la mer, au moment où quarante habitants sont pris au piège dans un bâtiment en feu. Les joueurs doivent choisir vers qui courir.
        </p>
        <p>
          <strong><Scenario num={10} />.</strong> Le Numidium est achevé, et il marche vers la Cité impériale. Sur la route du retour, le groupe joue aux cartes dans une auberge avec Livia, une messagère bavarde, quand le géant sort de la brume tout près de la maison. Au matin, la moitié du groupe a vu Livia mourir dans le fleuve. L’autre moitié a joué avec elle jusqu’à l’aube. Le monde ne gardera qu’une de ces deux nuits, et c’est au groupe de dire laquelle. De retour au bastion, un savant, <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, les aide à comprendre pourquoi le géant s’arrête sous la lune, et comment le Pylône pourrait l’arrêter pour toujours.
        </p>
        <p>
          Il ne reste que trois semaines. Ensuite viendra la nouvelle lune : pendant trois jours, on ne verra plus Masser du tout, et le géant marchera sans s’arrêter, jusqu’à ce que le monde n’ait plus de vraie histoire à laquelle revenir. Or un navire ne peut monter vers Masser qu’un seul soir par mois, quand Secunda passe devant elle. Ce soir-là tombe deux jours avant la nouvelle lune.
        </p>
        <p>
          <strong><Scenario num={11} />.</strong> Au bastion, une quarantaine d’ouvriers travaillent jour et nuit sur le navire, qu’on a baptisé l’Espoir de Cyrodiil. Il lui manque trois pièces, et le groupe part les chercher dans un ancien dépôt de l’armée, dans une bibliothèque hantée et au fond d’un marais. Pendant ces voyages, un saboteur payé par le Thalmor abîme le navire, et une armée ennemie fouille la région pour trouver le chantier.
        </p>
        <p>
          <strong><Scenario num={12} />.</strong> Le soir venu, l’Espoir décolle en pleine tempête. Il traverse toute la nuit le Vide, l’espace noir et glacé qui sépare Nirn des lunes, et que personne n’a franchi depuis des siècles. Des Daedra, les démons de cet univers, entendent chanter la pierre du navire et montent à l’abordage. Au matin, l’Espoir se pose dans la cendre rouge de Masser. S’il a trop souffert, il s’y écrase.
        </p>

        <TitreActe id="act-iv" />
        <p>
          <strong><Scenario num={13} />.</strong> Sous la cendre, les personnages découvrent un observatoire où des familles ont vécu il y a des siècles. Une seule habitante les y attend encore. Jazhira est une vieille Khajiite qui raccommode des hamacs d’enfants, et elle ne sait pas bien qu’elle est morte. Grâce à elle, ils apprennent ce que coûte la machine. Le petit cristal la fait marcher une nuit. Ensuite, il faut que quelqu’un s’assoie dans le siège de pierre, à son pied, et n’en bouge plus. Jazhira s’y est assise pour que les autres aient de l’air, en croyant y passer deux mois, et elle y est restée toute sa vie.
        </p>
        <p>
          <strong><Scenario num={14} />.</strong> Au fond du puits, les personnages atteignent le Pylône, et Vaelion arrive derrière eux avec les derniers de ses élèves. Il leur parle des soixante. Il leur demande la clé, et de le laisser faire. S’ils refusent, il se bat, et eux doivent réveiller la machine au milieu de la bataille. Lorsqu’elle se met à chanter pour de bon, le Numidium se fige très loin en dessous, un pied levé au-dessus d’un village.
        </p>
        <p>
          <strong><Scenario num={15} />.</strong> Le cristal sera vide au lever du jour, et le géant reposera son pied. Le groupe a la nuit pour choisir entre deux solutions.
        </p>
        <p>
          Il peut détruire le Pylône. Le géant se brise avec lui, sur le village déserté qui se trouve sous son pied, et tout le monde peut rentrer. Mais les lunes se dérèglent, et avec elles la forme des enfants khajiits. La mer noie des ports entiers, la magie s’affaiblit pendant des années, et des malades que des sorts gardaient en vie vont mourir.
        </p>
        <p>
          Il peut aussi régler la machine pour qu’elle démonte le géant pièce par pièce. Personne n’en souffrira sur Nirn, mais un personnage ou un allié devra prendre la place de Jazhira et y passer sa vie, à moins qu’on ne revienne un jour le relayer. Le géant obéit à ce gardien. Vaelion, s’il est encore en vie, se proposera, et il finirait son œuvre.
        </p>
        <p>
          Donnez les deux prix aux joueurs avant qu’ils choisissent, puis laissez-les parler aussi longtemps qu’ils le veulent. Quand c’est fait, passez un an. Chacun raconte ce que son personnage est devenu, et ceux que le groupe a aidés ou trahis en chemin viennent frapper à sa porte.
        </p>
        <RuleBox title="Si quinze scénarios sont trop pour vous" label="Conseil">
          <p>
            Vous pouvez vous arrêter à la fin du scénario 7. Le groupe a trouvé les plans du navire avant le Thalmor, et il les confie à son contact en ville, qui les cache. Sans la route ni la clé, Vaelion est bloqué au sol, et les personnages l’ont battu de vitesse. Dans ce cas, oubliez le géant, sauf si vous reprenez la campagne plus tard.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les confusions faciles">
        <BookHeading>Les deux pierres bleues</BookHeading>
        <p>
          Les deux sont en éthérium. La petite tient dans la main, on la trouve au scénario 6 et elle sert de clé au Pylône. Les scénarios l’appellent « le fragment ». La grosse a la taille d’une tête, elle vient d’Anvil, au scénario 9, et elle fait voler le navire des personnages. On l’appelle « le cœur ».
        </p>
        <BookHeading>Les deux navires</BookHeading>
        <p>
          L’Espoir de Cyrodiil est celui des personnages. Cyrodiil est la province de la Cité impériale. On le construit à partir d’une coque dwemer que l’Empire gardait depuis deux siècles dans un hangar, sans savoir ce que c’était. L’Oiseau du soleil est celui de Vaelion, et les joueurs ne le voient qu’à l’acte IV.
        </p>
        <BookHeading>Vaelion et Vaelor</BookHeading>
        <p>
          Vaelion est le vieil archimage qui dirige tout. Vaelor est le jeune espion qui suit le groupe pour lui. À la table, dites toujours « l’archimage » et « l’espion » avec leur nom, et personne ne s’y perdra.
        </p>
      </BookSection>

      <BookSection title="Où en est le groupe après chaque scénario">
        <p>
          Laissez vos joueurs sortir du chemin prévu, c’est souvent là que naissent les meilleurs souvenirs. À la fin de la séance, comparez leur situation avec ce tableau. L’encadré qui suit explique comment leur rendre un objet perdu.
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
        <RuleBox label="Conseil" title="Si le groupe perd quelque chose d’important">
          <p>
            <strong>Le dossier d’Ammar.</strong> C’est l’étui de cuir qui contient ses trois feuilles, dont la carte de la ruine. <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière, a recopié cette carte avant d’être arrêtée, une nuit où elle passait sa marchandise par le fort. Elle la leur montre au scénario 2 ou 3. S’ils sont partis sans elle ou s’ils l’ont fâchée, elle a vendu sa copie à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, et ils la récupèrent chez lui. Une copie suffit pour trouver la ruine, mais elle ne prouvera rien devant les puissants de la capitale.
          </p>
          <p>
            <strong>Ammar.</strong> Si les soldats l’ont emmené, S’rifa ou Riven racontent son histoire à sa place et donnent les noms de Celinne et de Salim.
          </p>
          <p>
            <strong>La tablette de l’Airain creux.</strong> Cassian peut la prendre au scénario 7, et le groupe a une nuit pour la lui reprendre. S’il n’y arrive pas, le journal des ingénieurs suffit pour construire le navire, et le calcul de la route sera plus difficile au scénario 10.
          </p>
          <p>
            <strong>Le fragment.</strong> Sans lui, le Pylône ne se réveillera pas. Si Cassian l’a emporté pour de bon au scénario 7, le Thalmor l’envoie à Anvil, et le groupe le retrouve là-bas au scénario 9.
          </p>
          <p>
            <strong>Un de vos personnages.</strong> Si quelqu’un d’important meurt, un collègue ou un rival sait la même chose que lui, et il se fait payer plus cher.
          </p>
          <p>
            <strong>Un personnage joueur.</strong> Son joueur en crée un nouveau, ou il reprend quelqu’un que le groupe connaît déjà. Donnez-lui autant de points de compétence que les autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les gens qui reviennent souvent">
        <p>
          Vos personnages à vous s’appellent des PNJ, pour « personnages non joueurs ». Voici ceux que vos joueurs croiseront plusieurs fois. Les autres vous seront présentés au moment où ils arrivent.
        </p>
        <BookHeading>Les poursuivants</BookHeading>
        <p>
          <strong>Larethil</strong> mène la chasse aux scénarios 1 et 2. Elle laisse échapper des témoins, et ses chefs la punissent en l’envoyant chercher du verre enchanté dans un marais, où le groupe tombe sur elle au scénario 11. Si elle en repart libre, elle suivra Vaelion jusque sur la lune.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong> prend sa suite à l’acte II. Il est très poli, il paie des informateurs et il guette la première erreur du groupe. Si les joueurs le tuent, un autre espion reprend son nom et son travail.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, un inquisiteur à la voix douce, fournit à Vaelion ses pièces et ses savants. Il dirige la réunion secrète du scénario 4 et, le plus souvent, c’est lui qui vient chercher la grosse pierre à Anvil, au scénario 9.
        </p>
        <p>
          <strong>Vaelion</strong> approche lentement. Les joueurs lisent son nom au bas d’une feuille d’Ammar, puis sa phrase préférée au scénario 7, « Le ciel n’attend pas les empires ». Au scénario 9, une voix la prononce en pleine bataille. Ils ne le rencontrent qu’au scénario 14.
        </p>

        <BookHeading>Les cinq puissants de la capitale</BookHeading>
        <p>
          Ils proposent leur aide au scénario 8. Notez ce que le groupe promet à chacun, car ils en reparleront jusqu’à la dernière séance.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande une partie de la Légion, l’armée de l’Empire. Elle est sûre que la guerre va revenir, et elle ne veut pas la perdre une deuxième fois.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> siège au Conseil des Anciens, qui gouverne avec l’empereur. Il a fait enfermer Ammar pour sauver la paix, et il tient à ce que cela reste secret.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, du Synode, une grande école de mages, étudie l’éthérium depuis quarante ans. Elle part sur la lune avec le groupe.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour l’école rivale, le Collège des Murmures. Elle embarque aussi, et elle ne supporte pas Calara, qui le lui rend bien.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est un Elfe noir, l’envoyé d’une grande famille de Morrowind, le pays où vivaient les Dwemers. Il embarque s’il est resté l’allié du groupe.</li>
        </ul>

        <BookHeading>Les vieilles connaissances</BookHeading>
        <p>
          Un service rendu finit par se payer. Si le groupe leur doit quelque chose, Riven vient le réclamer à la fin du scénario 5, et S’rifa au scénario 8. Cassian se présente au scénario 9, s’il a quitté le groupe en bons termes, pour demander un abri pour ses compagnons.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> ne réclame rien. Les joueurs la rencontrent au scénario 1, seule devant une porte, à protéger ses blessés dans le fort en feu. Elle se battra encore à Anvil, et elle gardera l’entrée du bastion pendant que le groupe sera sur la lune.
        </p>
        <p>
          Vous trouverez tout le monde dans la galerie des <Link href="/campagne/personnages">PNJ</Link>. Les objets importants ont aussi <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Préparer la première séance">
        <span id="premiere-seance" />
        <p>
          Lisez en entier le premier scénario, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>, et parcourez le deuxième, car un groupe rapide peut y arriver dès le premier soir. Relisez <Link href="/regles">les règles</Link>, et regardez l’exemple de combat de la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <p>
          Créez les personnages tous ensemble, cela prend une demi-heure. Demandez à chaque joueur pourquoi le sien a été arrêté et qui d’autre était mêlé à l’affaire, puis réutilisez deux de ces personnes dans les trois premiers scénarios. Le juge qui a condamné un personnage peut très bien prendre son petit déjeuner à l’auberge de Puits-Maigre.
        </p>
        <p>
          Si vous aimez fabriquer des accessoires, commencez par le dossier d’Ammar, qui passera de main en main pendant plusieurs séances. Il vous faut trois feuilles, une enveloppe et un peu de cire, sur laquelle vous dessinerez trois plumes autour d’un œil.
        </p>
        <p>
          C’est la marque des complices de Vaelion au Thalmor. Les joueurs la reverront sur des caisses, sur des lettres et sur un avis de recherche. Ne l’expliquez pas, et attendez que l’un d’eux la reconnaisse.
        </p>
        <BookHeading>Ce que vous pouvez dire aux joueurs</BookHeading>
        <p>
          Dites-leur que l’histoire commence par une évasion et qu’ils iront très loin de chez eux. La page d’accueil parle déjà de la lune, ils ont donc le droit de savoir qu’ils la verront de près. Gardez pour vous le nom du géant et ce que Vaelion compte faire du Pylône.
        </p>
        <BookHeading>Parler des sujets difficiles</BookHeading>
        <p>
          Avant de jouer, demandez à chacun s’il y a des choses qu’il ne veut pas voir dans la partie. Il peut vous le dire en privé, sans expliquer pourquoi. Pour chaque sujet, vous avez deux possibilités. Une « ligne » veut dire que le sujet n’existe pas à votre table. Un « voile » veut dire qu’il existe, mais qu’on passe à la scène suivante sans le décrire.
        </p>
        <p>
          Pour qu’ils puissent répondre, dites-leur ce que contient la campagne. On y parle de prison, d’interrogatoires et de torture. Des gens sont poursuivis parce qu’ils prient Talos, le dieu interdit. Certains peuples en méprisent d’autres, et l’esclavage a existé en Morrowind.
        </p>
        <p>
          Au scénario 9, des habitants peuvent mourir dans un incendie, et des enfants sont en danger. À partir du scénario 10, les souvenirs des personnages se contredisent, et ils peuvent craindre de devenir fous. Au dernier scénario, l’un d’eux peut se sacrifier.
        </p>
        <p>
          Pour la torture, mettez un voile sans même poser la question. Choisissez aussi ensemble un mot ou un geste qui arrête aussitôt une scène. Tout le monde peut s’en servir, vous compris.
        </p>
      </BookSection>

      <BookSection title="Conseils pour toute la campagne">
        <BookHeading>Annoncez le prix avant le choix</BookHeading>
        <p>
          D’un bout à l’autre de la campagne, les joueurs retrouveront la même hésitation. S’ils se dépêchent, ils gardent leur avance sur l’ennemi. S’ils s’arrêtent pour aider quelqu’un, ils perdent du temps, et cette personne les aidera plus tard. Dites-leur ce que cela va coûter, puis laissez-les se décider.
        </p>
        <BookHeading>Continuez après un jet raté</BookHeading>
        <p>
          Quand un joueur rate son jet de dés, son personnage le paie, et l’histoire avance quand même. Il se blesse, il fait du bruit ou il arrive trop tard. Chaque scénario vous donne la conséquence.
        </p>
        <BookHeading>Rappelez où l’on en est</BookHeading>
        <p>
          Deux semaines entre deux séances suffisent pour tout oublier. Au début de la soirée, demandez à un joueur de raconter où va le groupe et pourquoi. Quand quelqu’un revient dans l’histoire, rappelez où les personnages l’ont rencontré.
        </p>
        <p>
          À la fin, parcourez ensemble la liste de choix qui termine chaque scénario. Cochez ce qui s’est passé et gardez la feuille, car les gens se souviennent de ce que le groupe leur a fait, et vous devrez vous en souvenir avec eux.
        </p>
        <BookHeading>Montrez les horloges</BookHeading>
        <p>
          Plusieurs scénarios vous demandent de dessiner une horloge. C’est un cercle coupé en parts, comme un gâteau. Quand le groupe perd du temps, vous en coloriez une. Quand elles le sont toutes, l’armée arrive, le fort s’écroule ou le jour se lève, selon le scénario. Posez-la au milieu de la table, pour que tout le monde la voie se remplir.
        </p>
        <RuleBox title="Les légendes et les choses qui clochent" label="Conseil">
          <p>
            Vous trouverez dans plusieurs scénarios deux sortes de petits encadrés. Les légendes sont des histoires qu’un personnage raconte au coin du feu, sur l’origine des étoiles ou sur les deux lunes. Racontez-les avec vos mots, sans vous presser.
          </p>
          <p>
            Les autres s’appellent « Quelque chose cloche ». À mesure que Vaelion assemble son géant, une autre histoire du monde traverse parfois la nôtre pendant un instant. Glissez ces détails dans vos descriptions sans les commenter. Au scénario 10, les joueurs comprendront ce qu’ils voyaient depuis le début.
          </p>
        </RuleBox>
        <RuleBox label="Invention de campagne" title="Ce qui vient des jeux et ce qu’on a inventé">
          <p>
            Si vos joueurs connaissent The Elder Scrolls, ils vous poseront la question. Le Numidium, sa destruction il y a plus de deux cents ans, les navires volants des elfes et les Mananautes, ces explorateurs que l’Empire envoyait dans le ciel, viennent des jeux. L’événement où plusieurs royaumes ont gagné la même guerre s’y appelle la Distorsion de l’Ouest.
          </p>
          <p>
            Vaelion, le retour du géant, le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil ont été inventés pour cette campagne. L’idée de vivre sur les lunes vient de textes écrits en marge des jeux.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
