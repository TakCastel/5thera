import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Histoire' }

interface Evenement {
  date: string
  titre: string
  texte: readonly string[]
}

const DEBUTS: readonly Evenement[] = [
  {
    date: 'Ère mérethique',
    titre: 'Les elfes arrivent les premiers',
    texte: [
      'Les Aldmers, les ancêtres de tous les elfes, débarquent à Tamriel après avoir perdu leur pays, dont leurs descendants ont oublié l’emplacement. Ils se dispersent dans les forêts, les îles et les montagnes, et au bout de quelques siècles, ils forment des peuples différents.'
    ]
  },
  {
    date: 'Vers la fin de l’Ère mérethique',
    titre: 'Ysgramor revient avec cinq cents guerriers',
    texte: [
      'Des humains arrivent d’Atmora, un continent du nord que la glace recouvre peu à peu. Ils fondent une ville, Saarthal, à côté des Elfes des neiges. Une nuit, ces elfes la brûlent avec ses habitants. Ysgramor, le chef des humains, s’échappe en bateau avec ses deux fils.',
      'Il rentre chez lui, il raconte le massacre, et il revient avec cinq cents guerriers. Leur vengeance leur donne tout le pays. Les Nordiques, le peuple humain du nord, descendent d’eux et chantent encore les noms de leurs navires.'
    ]
  },
  {
    date: 'Tout à la fin de l’Ère mérethique',
    titre: 'Trois héros jettent un dragon hors du temps',
    texte: [
      'Dans leur nouveau pays, les Nordiques obéissent à des dragons. Ils leur bâtissent des temples, et des prêtres masqués prélèvent en leur nom de l’or et des vies. Le plus terrible s’appelle Alduin, et une prophétie annonce qu’il dévorera le monde.',
      'Les Nordiques finissent par se soulever. Trois d’entre eux affrontent Alduin au sommet de la plus haute montagne de Tamriel. Comme aucune arme ne peut le tuer, ils ouvrent un parchemin magique et le chassent dans l’avenir, en espérant qu’il s’y perdra. Il en ressortira des milliers d’années plus tard.'
    ]
  },
  {
    date: 'Années 242 et 243 de la Première Ère',
    titre: 'Une esclave renverse ses maîtres',
    texte: [
      'Au centre du continent, en Cyrodiil, les humains appartiennent aux Ayléides, des elfes raffinés et cruels qui vivent dans des palais de pierre blanche. Une esclave, Alessia, s’enfuit et demande de l’aide aux dieux. Les livres disent qu’ils lui envoient un guerrier en armure et un taureau ailé qui parle comme un homme.',
      'Avec eux, elle soulève son peuple et prend la Tour d’Or Blanc, au cœur de la capitale des elfes. Elle fonde le premier empire des humains, celui dont descendent les Impériaux. Les enfants de Cyrodiil jouent encore à la prise de la tour avec des bâtons et des couvercles de marmite.'
    ]
  },
  {
    date: 'Vers l’an 700 de la Première Ère',
    titre: 'Les Dwemers disparaissent',
    texte: [
      'Dans le nord-est, sous les montagnes de Morrowind, vivent les Dwemers. Ces elfes ne prient aucun dieu et construisent des machines que personne n’a égalées depuis. Une guerre éclate entre eux et leurs voisins de la surface, les Chimers, et les deux armées se retrouvent au pied d’un volcan, le Mont Écarlate.',
      'En pleine bataille, tous les Dwemers disparaissent au même instant, les soldats comme les familles restées à l’autre bout du continent. D’après certains savants, ils venaient de toucher à une force réservée aux dieux. Leurs villes sont restées allumées, et leurs machines y travaillent toujours.',
      'Les Chimers, eux, ont trahi un serment dans cette guerre. La déesse Azura les punit en changeant leur peau en cendre et leurs yeux en braise. Depuis ce jour, on les appelle les Elfes noirs.'
    ]
  },
  {
    date: 'An 2703 de la Première Ère',
    titre: 'Des envahisseurs s’agenouillent devant Reman',
    texte: [
      'L’empire d’Alessia s’est écroulé depuis longtemps quand une flotte immense arrive d’Akavir, un continent à l’est dont presque personne n’est revenu. Un chef de guerre, Reman Cyrodiil, rassemble les royaumes humains et l’arrête. On raconte qu’en entendant sa voix, les soldats ennemis ont posé leurs armes et se sont mis à genoux, persuadés d’avoir enfin trouvé leur maître.',
      'Reman les prend à son service et fonde un nouvel empire. Sa famille règne pendant deux siècles, et elle regarde plus haut que toutes les autres. C’est elle qui enverra des hommes dans le ciel, comme vous le lirez à la fin de cette page. Puis le dernier empereur est assassiné, et la Première Ère s’achève.'
    ]
  }
]

const EMPIRE: readonly Evenement[] = [
  {
    date: 'Vers l’an 582 de la Deuxième Ère',
    titre: 'Des chaînes tombent du ciel',
    texte: [
      'Il n’y a plus d’empereur, et trois alliances se battent pour le trône. Les Hauts-Elfes mènent la première, qui s’appelle déjà le Domaine aldmeri. Les Bretons, les Orques et les Rougegardes forment la deuxième. Dans la troisième, des Nordiques, des Elfes noirs et des Argoniens, qui se détestaient la veille, se retrouvent côte à côte.',
      'Pendant qu’elles s’épuisent, un Prince daedrique, Molag Bal, essaie de voler le monde entier. D’immenses ancres noires descendent des nuages au bout de leurs chaînes, se plantent dans la terre et tirent Tamriel vers son royaume. Des héros des trois camps finissent par s’unir pour l’arrêter. C’est l’histoire du jeu en ligne Elder Scrolls Online.'
    ]
  },
  {
    date: 'An 896 de la Deuxième Ère',
    titre: 'Tiber Septim réunit tout Tamriel',
    texte: [
      'Un général nommé Talos devient empereur sous le nom de Tiber Septim. Il prend les provinces l’une après l’autre, par la guerre ou par traité, et bientôt, seuls les Hauts-Elfes lui résistent encore.',
      'Il envoie alors le Numidium, un géant de métal conçu par les Dwemers. Les Hauts-Elfes se rendent, eux que personne n’avait jamais vaincus. Ils vivent si longtemps que leurs vieillards ont entendu ce récit de la bouche des survivants, et ils le répètent encore à leurs enfants.',
      'Pour la première fois, tout le continent obéit à un seul homme, et la Troisième Ère commence. À sa mort, les gens se mettent à le prier sous son ancien nom, Talos, et il devient le neuvième dieu de l’Empire.'
    ]
  },
  {
    date: 'An 417 de la Troisième Ère',
    titre: 'Quarante-quatre royaumes deviennent quatre',
    texte: [
      'Autour de la baie d’Iliaque, à l’ouest, quarante-quatre petits royaumes se disputent les mêmes côtes. Puis, pendant trois jours, le temps se casse. Plusieurs versions des mêmes journées se déroulent en même temps, et dans chacune, un roi différent gagne la guerre. Quand le temps se répare, il ne reste que quatre grands royaumes, et chacun se souvient de sa victoire.',
      'Les témoins se contredisent, et pourtant aucun ne ment. Les espions de l’Empire ont rapporté sept batailles pour les mêmes jours, avec des armées arrivées beaucoup trop vite. Les prêtres y voient un miracle. Les savants parlent de la Distorsion de l’Ouest, et ils en cherchent encore la cause.'
    ]
  },
  {
    date: 'An 427 de la Troisième Ère',
    titre: 'Un prisonnier débarque en Morrowind',
    texte: [
      'Chez les Elfes noirs, une vieille prophétie annonce le retour de Nérévar, un héros mort depuis des milliers d’années. Un jour, l’Empire libère un prisonnier que personne ne connaît et le dépose dans un petit port du pays, sans lui dire pourquoi. C’est lui que la prophétie attendait.',
      'On l’appelle le Nérévarine. Il descend sous le volcan du pays, le Mont Écarlate, et détruit un faux dieu qui s’emparait des dormeurs par leurs rêves. C’est l’histoire du jeu Morrowind.'
    ]
  },
  {
    date: 'An 433 de la Troisième Ère',
    titre: 'Les portes d’Oblivion s’ouvrent',
    texte: [
      'L’empereur et ses héritiers sont assassinés. Avec eux s’éteint une protection très ancienne, et des portes de feu s’ouvrent devant les villes. Elles donnent sur Oblivion, le monde des Daedra, et ces démons en sortent par milliers.',
      'L’empereur avait un fils caché, Martin, qui ignorait tout de sa naissance et vivait en simple prêtre. Quand Mehrunes Dagon, le prince de ces démons, entre lui-même dans la capitale, Martin se change en dragon de lumière, le chasse et meurt. Sa forme de pierre se dresse encore dans le temple de la Cité impériale. Il n’avait pas d’enfant. La lignée de Tiber Septim s’arrête avec lui, et la Troisième Ère aussi. C’est l’histoire du jeu Oblivion.'
    ]
  }
]

const QUATRIEME: readonly Evenement[] = [
  {
    date: 'An 5 de la Quatrième Ère',
    titre: 'Un rocher tombe sur la ville de Vivec',
    texte: [
      'Un rocher gros comme une colline flottait depuis des siècles au-dessus de Vivec, la plus belle ville des Elfes noirs. Un dieu vivant l’avait arrêté dans sa chute, et les habitants s’étaient habitués à son ombre. Mais ce dieu a disparu. Des mages ont construit une machine pour tenir le rocher à sa place, et un jour, elle se brise.',
      'Le rocher tombe et efface la ville. Le Mont Écarlate explose à son tour et couvre le pays de cendre. On appelle cette catastrophe l’Année rouge. Peu après, les Argoniens, le peuple lézard que les Elfes noirs avaient réduit en esclavage pendant des siècles, passent la frontière et envahissent le sud. Des milliers de réfugiés partent vers Bordeciel, le pays des Nordiques, et vers Solstheim, une île du nord.'
    ]
  },
  {
    date: 'Années 22 à 29 de la Quatrième Ère',
    titre: 'Le Thalmor prend le pouvoir',
    texte: [
      'Dans l’Archipel de l’Automne, les îles des Hauts-Elfes, tout le monde pleure des morts depuis l’invasion des démons. Un parti longtemps resté dans l’ombre, le Thalmor, affirme avoir refermé les portes, et les gens le croient. En quelques années, il chasse les rois et gouverne à leur place.',
      'Sept ans plus tard, il aide ses amis à renverser les dirigeants de Val-Boisé, le pays des Elfes des bois. Les deux provinces s’unissent et reprennent un nom qui avait déjà fait trembler l’Empire, le Domaine aldmeri.'
    ]
  },
  {
    date: 'Vers l’an 48 de la Quatrième Ère',
    titre: 'Une ville passe dans le ciel',
    texte: [
      'Une île volante surgit au large du Marais noir, avec une ville accrochée dessus. Elle s’appelle Umbriel. Son passage tue tous les habitants en dessous, et leurs cadavres se relèvent pour la suivre.',
      'Elle remonte ainsi jusqu’à la Cité impériale, suivie d’une armée de morts. Une poignée de gens réussit à monter à bord et à la faire disparaître de ce monde. L’Empire est sauvé, mais il a encore perdu des soldats, et plusieurs provinces ont vu qu’il ne pouvait plus les protéger.'
    ]
  },
  {
    date: 'Années 98 à 100 de la Quatrième Ère',
    titre: 'Les deux lunes disparaissent',
    texte: [
      'Un soir, Masser et Secunda, les deux lunes de Nirn, ne se lèvent pas. On les attend le lendemain, puis tout le mois. Leur absence dure deux ans. Pour les Khajiits, le peuple chat, les lunes sont sacrées et décident de la forme des enfants à la naissance, et les futurs parents sont terrifiés.',
      'Puis, un soir, elles se lèvent de nouveau, et le Thalmor annonce les avoir ramenées. Beaucoup de Khajiits lui en sont encore reconnaissants, et leurs royaumes se rapprochent bientôt du Domaine. La cause de leur disparition reste inconnue.'
    ]
  },
  {
    date: 'Années 171 à 175 de la Quatrième Ère',
    titre: 'La Grande Guerre',
    texte: [
      'Un ambassadeur du Thalmor se présente devant l’empereur Titus Mede II avec un chariot couvert d’une bâche. Il exige de l’or, des terres et l’interdiction de prier Talos. L’empereur refuse. L’ambassadeur renverse alors le chariot, et les têtes des espions impériaux envoyés chez les elfes roulent sur le sol.',
      'Les armées du Domaine entrent en Lenclume, le pays des Rougegardes, puis en Cyrodiil. Au bout de trois ans, elles prennent la Cité impériale et la pillent. L’empereur passe l’hiver à faire croire qu’il va se rendre. Au printemps, il rassemble ses dernières troupes et reprend la ville. Les Hauts-Elfes sont battus ce jour-là, mais la Légion, l’armée de l’Empire, est à bout de forces et ne pourra pas recommencer.',
      'Titus Mede II signe donc la paix, avec presque toutes les conditions qu’il avait refusées au début. C’est le Traité de l’Or Blanc. Talos devient un dieu interdit, et des soldats du Thalmor, les justiciers, peuvent arrêter ses fidèles partout dans l’Empire. Le sud de Lenclume est cédé au Domaine.'
    ]
  },
  {
    date: 'Années 175 à 180 de la Quatrième Ère',
    titre: 'Les Rougegardes continuent seuls',
    texte: [
      'En apprenant qu’on a donné leur terre, les Rougegardes refusent. L’Empire leur retire son soutien pour ne pas casser la paix. Un général impérial laisse pourtant derrière lui des centaines de soldats qu’il déclare trop blessés pour marcher, et beaucoup se relèvent sitôt le reste de l’armée parti.',
      'Avec eux, et avec deux factions rougegardes qui se haïssaient jusque-là, le pays tient cinq ans. Les Hauts-Elfes finissent par s’en aller. Lenclume est indépendante depuis ce jour, et on y fête encore leur départ.'
    ]
  },
  {
    date: 'An 201 de la Quatrième Ère',
    titre: 'Les dragons reviennent',
    texte: [
      'En Bordeciel, une partie des Nordiques n’accepte pas qu’on lui interdise Talos. Ces rebelles, les Sombrages, prennent les armes pour quitter l’Empire, et la guerre civile gagne tout le pays.',
      'C’est alors qu’une ombre passe au-dessus des villages. Alduin, le dragon que trois humains avaient jeté hors du temps des milliers d’années plus tôt, vient d’en ressortir, et il réveille les siens dans leurs tombes. Un héros capable de parler leur langue, l’Enfant de dragon, part à sa rencontre. C’est l’histoire du jeu Skyrim.'
    ]
  },
  {
    date: 'Aujourd’hui',
    titre: 'Le début de notre campagne',
    texte: [
      'Quelques décennies ont passé. L’Empire et le Domaine sont toujours en paix. Chacun compte les soldats de l’autre et reconstruit les siens.',
      'Les astrologues annoncent que la Quatrième Ère touche à sa fin. Comme les trois premières se sont terminées par la mort d’un empereur ou par une guerre, on les écoute avec inquiétude, et chaque ville a déjà son prophète.'
    ]
  }
]

function Chronologie({ liste }: { liste: readonly Evenement[] }) {
  return (
    <>
      {liste.map((e) => (
        <div key={e.titre}>
          <BookHeading>{e.titre}</BookHeading>
          <p>
            <strong>{e.date}</strong>
          </p>
          {e.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      ))}
    </>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Histoire</h1>

      <BookSection>
        <p>
          À Tamriel, un peuple entier s’est effacé au milieu d’une bataille. Des rebelles ont jeté un dragon hors du temps, faute de pouvoir le tuer. Les deux lunes ont quitté le ciel pendant deux ans, puis elles sont revenues. Votre personnage a grandi avec ces récits comme nous avec les nôtres, et il en a sûrement un préféré.
        </p>
        <p>
          Vous n’avez rien à apprendre par cœur. Si vous ne lisez que trois récits, prenez la révolte d’Alessia, la Grande Guerre et le retour des dragons. Les gens que vous croiserez en parlent encore tous les jours.
        </p>
        <p>
          Les gens de Tamriel ne comptent pas les années depuis une seule date. Quand un événement bouleverse tout le continent, on déclare qu’une nouvelle ère commence et on repart de l’an un. Il y a eu quatre ères jusqu’ici, et avant elles une très longue période sans calendrier sûr, l’Ère mérethique. Dans les livres, « 4E 201 » veut donc dire l’an 201 de la Quatrième Ère.
        </p>
      </BookSection>

      <BookSection title="Le temps des premiers peuples">
        <p>
          Au début, le continent appartient aux elfes, et beaucoup d’humains y vivent en esclavage. Puis ces humains se révoltent, s’emparent des villes de leurs maîtres et fondent leurs propres royaumes. Les Hauts-Elfes ne l’ont jamais accepté, et la dernière guerre, il y a soixante ans, vient encore de là.
        </p>
        <Chronologie liste={DEBUTS} />
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <p>
          Après la mort du dernier Reman, deux conseillers venus d’Akavir gouvernent l’un après l’autre, pendant plus de quatre siècles, et tous deux finissent assassinés. Les chefs de guerre se disputent ensuite le trône pendant plus de quatre cents ans. Puis un homme conquiert tout le continent, et sa famille le garde pendant plus de quatre siècles.
        </p>
        <p>
          Les vieux Impériaux regrettent cette époque sans l’avoir connue, et ils vous vanteront ses routes sûres et son pain moins cher.
        </p>
        <Chronologie liste={EMPIRE} />
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <p>
          Votre personnage vit dans cette ère, qui dure depuis plus de deux cents ans. Elle s’ouvre sur un trône vide et des villes en ruine. L’Empire se relève avec une nouvelle famille d’empereurs, les Mede, et perd ses provinces l’une après l’autre, pendant qu’au sud-ouest, les Hauts-Elfes se préparent.
        </p>
        <Chronologie liste={QUATRIEME} />
      </BookSection>

      <BookSection title="Ce que votre personnage a vécu">
        <p>
          Tout dépend de son peuple. Les Hauts-Elfes et les Elfes noirs vivent plusieurs siècles. Si vous jouez l’un d’eux, il a pu se battre pendant la Grande Guerre et croiser depuis, au marché, un homme qu’il a blessé dans sa jeunesse. Un Elfe noir très âgé peut même avoir vu le volcan exploser derrière lui.
        </p>
        <p>
          Les humains vivent aussi longtemps que nous. Un Impérial de quarante ans n’a pas connu cette guerre, mais ses grands-parents y étaient. Il y a peut-être une chaise que personne ne prend à la table familiale, ou une épée accrochée trop haut pour les enfants.
        </p>
        <p>
          Avant la première séance, réfléchissez à ces trois questions. Vous n’avez rien à écrire.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Qu’est-ce que la famille de votre personnage a perdu pendant la Grande Guerre, et à qui en veut-elle ?</li>
          <li>Que ferait votre personnage s’il voyait un inconnu porter une amulette de Talos, le dieu interdit ?</li>
          <li>Si la guerre recommençait demain, dans quel camp serait-il ?</li>
        </ul>
      </BookSection>

      <BookSection title="Les voyageurs du ciel">
        <p>
          Il reste une histoire que les livres d’école ne racontent plus. Plusieurs fois, des gens ont quitté Nirn à bord de navires volants pour explorer le ciel. Les savants qui s’y intéressent encore passent pour des rêveurs.
        </p>
        <p>
          À la création de votre personnage, vous choisirez un sujet qu’il connaît très bien, son domaine de Savoir. S’il prend « ciel et étoiles » ou « histoire elfique », il connaît les récits qui suivent et il pourra les raconter aux autres, un soir, autour du feu.
        </p>
        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          Les premiers furent des Aldmers, les ancêtres des elfes, à l’Ère mérethique. Ils voulaient atteindre Aetherius, le monde de lumière d’où vient la magie, derrière les étoiles. Ils ont construit des navires volants pour sortir du monde, et ces navires comme leurs équipages s’appelaient les Oiseaux du soleil.
        </p>
        <p>
          D’après les légendes, certains sont revenus. Dans une ville de l’Archipel de l’Automne, on montre une immense maquette mobile du ciel, aux sphères taillées dans une matière rapportée de là-haut. Des chercheurs ont aussi déterré une plume aux couleurs changeantes, dont l’usage reste inconnu. Mais chaque départ engloutissait une quantité de magie effrayante, et l’ordre a fini par être dissous.
        </p>
        <BookHeading>Les Mananautes</BookHeading>
        <p>
          Des milliers d’années plus tard, les empereurs de la famille de Reman ont repris le rêve. Leurs explorateurs s’appelaient les Mananautes. Avant de voir la lumière d’Aetherius, il leur fallait traverser le Vide, le grand espace noir autour du monde, et un esprit humain mal préparé y devient fou.
        </p>
        <p>
          Ils s’y habituaient donc petit à petit, en séjournant à mi-chemin, dans des lieux où deux choses contraires sont vraies en même temps. Une porte y est ouverte et fermée. Un ami vous y parle alors que vous venez de le quitter dans une autre pièce. On raconte que certains Mananautes sont rentrés si changés que leurs enfants ne les reconnaissaient plus.
        </p>
        <p>
          La famille de Reman s’est éteinte et les Mananautes ont continué, de plus en plus discrètement, avec de moins en moins d’argent. À la fin de la Troisième Ère, les voyages ont cessé. Leurs carnets dorment dans des bibliothèques, et presque plus personne ne sait les lire.
        </p>
        <BookHeading>Les navires des Dwemers</BookHeading>
        <p>
          Les Dwemers, le peuple d’elfes ingénieurs disparu, avaient eux aussi des navires volants. Un mage en a rafistolé un avec de vieilles pièces et il a décollé vers le nord. Il s’est écrasé sur Solstheim, une île de neige au nord-est, où l’épave est encore visible. On ignore à quelle hauteur montaient les vrais.
        </p>
        <RuleBox label="Apocryphe" title="Deux histoires à ne pas trop croire">
          <p>
            Sur l’île de Stros M’Kai, au large de Lenclume, les marins parlent d’un capitaine nommé Cyrus. Il aurait acheté un gaz plus léger que l’air aux Sloads, un peuple de sorciers des mers de l’ouest, il en aurait rempli des outres accrochées à son bateau, et il serait monté comme ça jusqu’à Masser, la plus grande des deux lunes. La suite du récit change à chaque tournée.
          </p>
          <p>
            Il existe aussi des livres interdits sur le « Landfall », une catastrophe future qui rendrait Nirn inhabitable. Les temples les brûlent, et les derniers exemplaires se vendent très cher.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
