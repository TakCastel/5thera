import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="L’essentiel">
        <p>
          Au pied de la montagne commence Lenclume, le pays des Rougegardes. Il y a une soixantaine d’années, quand l’Empire a signé la paix avec les Hauts-Elfes, ce peuple l’a refusée. Il a continué la guerre tout seul, pendant cinq ans, et il a chassé les Hauts-Elfes de ses terres. Depuis, un soldat elfe surpris là-bas en plein jour a peu de chances d’en revenir.
        </p>
        <p>
          Cette nuit, vos joueurs courent vers ce pays. Ils viennent de s’évader de Fort Brisegrès, une prison impériale attaquée par des soldats hauts-elfes qui ont ordre de tuer tous les témoins. Leurs poursuivants oseront passer la frontière dans le noir, mais ils devront repartir avant le lever du soleil. Le groupe a donc quatre heures à tenir, puis une petite marche jusqu’à Puits-Maigre, le premier village de l’autre côté. Dites-le vite à vos joueurs, ils chercheront des ruses au lieu de chercher la bagarre.
        </p>
        <p>
          En chemin, ils découvriront Fenn, un soldat blessé de dix-sept ans, et ils devront choisir s’ils l’emmènent. S’ils se font prendre, la campagne continue : ils perdent leurs papiers, et vous jouez leur évasion à l’aube.
        </p>

        <BookHeading>La route de cette nuit</BookHeading>
        <p>
          Le groupe descend vers l’ouest. Il lui faut deux heures pour atteindre la frontière, une rangée de pierres rouges, et une de plus pour traverser un champ de hautes herbes. Une longue falaise barre ensuite l’horizon. À pied, on ne la franchit que par un couloir étroit, le goulet, et derrière, on peut attendre le jour dans un creux abrité du vent.
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />
      </BookSection>

      <BookSection title="Larethil les veut vivants">
        <p>
          La poursuite est menée par <Pnj slug="justiciar-larethil">Larethil</Pnj>, la Haute-Elfe calme et polie qui commandait l’attaque. Elle est justicière du Thalmor, le parti au pouvoir chez les Hauts-Elfes. Elle venait reprendre « le dossier », trois feuilles dans un étui de cuir, qui prouvent que le Thalmor achète en secret de très vieilles machines. <Pnj slug="ammar-al-rihad">Ammar</Pnj>, un comptable, les avait volées pour prévenir l’Empire, et l’Empire l’avait emprisonné pour étouffer l’affaire.
        </p>
        <p>
          Relisez vos notes du scénario 1 : le dossier est soit chez les personnages, soit chez elle. Dans les deux cas, elle a changé d’avis sur les témoins. Avant de les tuer, elle veut savoir ce qu’ils ont lu et à qui ils en ont parlé, et ses soldats ont l’ordre de les capturer.
        </p>

        <BookHeading>Les compagnons du groupe</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> est là si les personnages l’ont emmenée. Cette contrebandière khajiite, du peuple des hommes-chats, était leur voisine de cachot. Elle dit « S’rifa » au lieu de « je », et elle connaît ces collines pour les avoir traversées cent fois de nuit, sa marchandise sur le dos.
        </p>
        <p>
          Ammar est là s’ils l’ont sauvé dans la cour. Il a deux côtes cassées et marche appuyé sur quelqu’un. Il ne veut pas être porté, et il demande pardon chaque fois qu’il trébuche.
        </p>
        <Autrement titre="Si le gardien Brolin ou le soldat Quintus sont sortis avec le groupe">
        <p>
          Ils s’en vont dès le début de la nuit. Quintus, le jeune soldat coincé sous la poutre, boite et veut rentrer chez ses parents, dans la vallée, du côté de l’Empire. Brolin, le gardien des cachots, se propose aussitôt pour l’accompagner, trop content de s’éloigner de S’rifa, qu’il a dénoncée. S’il est seul, il prend le même chemin. Les elfes ne fouillent pas la vallée, et tous deux s’en sortent.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trois chemins vers la frontière">
        <p>
          Vous reprenez à l’instant où le scénario 1 s’est arrêté, derrière les rochers. Pendant toute la séance, les elfes s’appellent et se répondent au sifflet. Rapprochez ces sifflets quand le groupe perd du terrain, éloignez-les quand il en gagne, et vos joueurs finiront par se taire pour les écouter.
        </p>
        <ALire>
        <p>
          Les torches descendent la pente en file. Derrière elles, le fort brûle toujours, et la lueur de l’incendie s’étale sous les nuages jusqu’au-dessus de vos têtes. La pluie a cessé. Un coup de sifflet claque dans le noir, un autre lui répond, plus près, et la file de torches se sépare en trois.
        </p>
        <p>
          De votre rocher, vous voyez trois chemins vers le bas. À gauche, une crête de pierre nue se découpe sur le ciel orange. Au milieu, une ravine pleine de ronces s’enfonce entre deux talus. À droite, une rivière à sec déroule une bande de sable clair dans la nuit. Des cailloux roulent déjà au-dessus de vous.
        </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Si S’rifa est là, elle s’accroupit et montre les trois chemins du doigt. Elle voudrait être déjà partie.
        </p>
        <p>
          « Par la crête, on va vite, et on nous voit de partout. Par la ravine, on ne nous voit pas, mais il y a des épines jusque-là. » Elle pose la main sur son ventre. « Par la rivière, c’est plat, et ça fait tout le tour. Alors ? Vite, s’il vous plaît. »
        </p>
        <p>
          Si on lui demande son avis, elle regarde les épaules des personnages l’une après l’autre. « La ravine. Mais S’rifa, elle passe entre les ronces. Vous, elle ne sait pas. »
        </p>
        <p>
          Sans elle, annoncez vous-même les avantages et les dangers de chaque chemin.
        </p>
        <RuleBox title="La Distance" label="Règle">
        <p>
          La Distance mesure l’avance du groupe, de 0 à 5. Écrivez-la en gros sur une feuille, au milieu de la table, et corrigez-la devant tout le monde.
        </p>
        <p>
          <strong>Départ.</strong> 2 après une sortie par les remparts, 3 par l’égout ou la porte du nord. Ajoutez 1 si le capitaine Varo, le commandant du fort, est un allié : il a lancé ses hommes sur une fausse piste.
        </p>
        <p>
          <strong>Les jets.</strong> Un joueur lance le dé pour tout le groupe. S’il manque 5 points ou plus, lisez « Raté ». S’il en manque moins, le groupe passe quand même, mais la Distance ne bouge pas et vous ajoutez un petit ennui, comme une botte perdue dans la boue.
        </p>
        <p>
          <strong>Les limites.</strong> Jusqu’au goulet, elle plafonne à 4, et chaque point en trop rend 1d6 de Santé à chacun. Si elle tombe à 0, jouez aussitôt « Les soldats les rattrapent ». Lisez cette scène avant la séance.
        </p>
        </RuleBox>
        <p>
          Trois choses comptent dans ce premier jet et dans les suivants. S’rifa peut donner +2 à un jet, une seule fois dans la nuit, si les joueurs le lui demandent. La carte des collines, volée chez Varo, donne +2 ici, sans se cumuler avec S’rifa. Enfin, le groupe a -2 en Athlétisme dès qu’un des siens porte encore ses fers ou soutient Ammar, et jamais plus de -2 en tout. S’rifa sait ouvrir les fers avec son épingle, mais il lui faudrait dix minutes par personne.
        </p>
        <Choix
          titre="Un seul chemin à prendre"
          options={[
            {
              quoi: 'Courir sur la crête',
              test: 'Athlétisme DD 12',
              suite: 'La pierre est sèche et le groupe file : +2 en Distance. Mais les soldats ont vu des silhouettes passer devant le ciel orange. Ils sauront où fouiller, et se cacher dans les hautes herbes sera plus difficile (DD 13 au lieu de 12).',
              rate: 'une flèche touche le dernier de la file, qui perd 1d8 de Santé. Distance -1, et les hautes herbes passent aussi à DD 13.'
            },
            {
              quoi: 'Se glisser dans la ravine',
              test: 'Furtivité DD 12',
              suite: 'Les soldats passent au-dessus sans rien voir : +1 en Distance. À mi-chemin, le groupe entend des voix. Larethil parle à son espion sur le rocher qui surplombe la ravine. Jouez tout de suite « Larethil et son espion », un peu plus bas dans la page.',
              rate: 'le talus s’effondre sous un pied, et un sac reste pris dans les ronces, où les soldats le ramassent. Distance -1.'
            },
            {
              quoi: 'Suivre la rivière à sec',
              test: 'Survie DD 10',
              prix: 'Plus de repos cette nuit',
              suite: 'Le sable étouffe les pas : +1 en Distance. En échange de ce long détour, le groupe ne pourra plus souffler dix minutes après un combat d’ici l’aube.',
              rate: 'la rivière se divise, le groupe prend le mauvais bras et finit devant un mur de rocher. Le temps de revenir, Distance -1.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Les pierres rouges">
        <p>
          Les trois chemins se rejoignent au bas de la pente. À cent pas, une rangée de pierres rouges sort de l’herbe et se perd dans la nuit des deux côtés. C’est la frontière. Chaque pierre porte le nom d’un Rougegarde tué par les Hauts-Elfes, et au printemps, les familles des villages montent les repeindre. Elles disent que leurs morts surveillent la montagne.
        </p>
        <p>
          Juste avant, quelqu’un rattrape le groupe. Si le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj> n’est pas un allié, ce sont ses soldats, et vous jouez « Un caporal veut venger son ami ». S’il en est un, jouez plutôt « Deux éclaireurs dans les rochers ».
        </p>

        <BookHeading>Un caporal veut venger son ami</BookHeading>
        <p>
          Quatre soldats de la prison dévalent la pente dans la boue, menés par le caporal Decius. Il a trouvé son ami Marcus mort en haut de l’escalier des cachots, à côté de la porte ouverte. Les elfes l’ont tué d’un éclair, et vos joueurs ont vu son corps en sortant. Decius, lui, accuse les évadés, et il veut les ramener au fort.
        </p>
        <p>
          « Arrêtez-vous ! Revenez, et il ne vous arrivera rien ! »
        </p>
        <p>
          « Ah bon ? » demande le plus jeune de ses soldats.
        </p>
        <p>
          « Tais-toi. » Decius n’a plus de souffle, il s’appuie sur ses genoux. « Marcus vous descendait votre soupe ! Il devait trois septims à tout le monde, il n’a jamais fait de mal à personne ! Et je le retrouve avec une brûlure bleue en travers de la poitrine ! Vous lui avez fait quoi ? »
        </p>
        <p>
          Laissez vos joueurs répondre. La brûlure est leur meilleur argument : ils n’avaient pas d’arme, et un mage elfe lançait des éclairs dans la cour. Ne le leur soufflez pas trop vite.
        </p>
        <Choix
          options={[
            {
              quoi: 'Courir jusqu’aux pierres rouges',
              suite: 'C’est sans risque, et la Distance reste la même. Un soldat impérial n’a pas le droit d’entrer en Lenclume. Decius s’arrête à la première pierre et leur jure qu’il les retrouvera.'
            },
            {
              quoi: 'Le convaincre que les elfes ont tué Marcus',
              test: 'Discours DD 12, sans jet si un joueur parle de la brûlure',
              suite: 'Decius se retourne vers les torches. « Le mage. » Il remonte la pente avec ses hommes, et bientôt on entend les épées. Leur combat retarde les elfes : +1 en Distance.',
              rate: 'il crie si fort que les sifflets se rapprochent. Distance -1, et le groupe doit filer en Lenclume, où Decius ne le suivra pas.'
            },
            {
              quoi: 'Se battre',
              prix: 'Distance -1',
              suite: 'À bout de forces, les quatre hommes se rendent dès qu’un des leurs tombe. Les elfes, eux, ont entendu les coups.'
            }
          ]}
        />

        <BookHeading>Deux éclaireurs dans les rochers</BookHeading>
        <p>
          Varo a tenu parole et aucun soldat impérial ne suit le groupe. Mais deux éclaireurs elfes ont pris de l’avance sur leur troupe pour relever les traces. Ils avancent, s’arrêtent, écoutent. Ils viennent droit sur les personnages sans les avoir encore vus.
        </p>
        <p>
          La frontière ne les arrêtera pas. Prévenez vos joueurs que s’ils courent, les éclaireurs donneront l’alerte au sifflet, et ce sera Distance -1.
        </p>
        <Choix
          options={[
            {
              quoi: 'Les attirer ailleurs',
              test: 'Athlétisme, Furtivité ou Illusion DD 10',
              suite: 'Un caillou lancé au loin, une fausse trace ou un bruit magique, et les deux elfes s’éloignent en se faisant signe. Distance +1.',
              rate: 'l’un d’eux sourit, se retourne vers la cachette et porte le sifflet à sa bouche. Distance -1.'
            },
            {
              quoi: 'Leur tendre une embuscade',
              prix: 'Distance -1',
              suite: 'Le combat prend du temps, mais il rapporte une cape elfique, d’une laine si fine qu’elle paiera des armes à la forge du village. À Distance 1, prévenez les joueurs que le gros de la troupe arrivera juste après.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Couchés dans les hautes herbes">
        <p>
          Le groupe est en Lenclume, à deux heures du jour. Larethil l’y a suivi. Elle a partagé ses soldats en deux lignes qui traversent le champ l’une vers l’autre, et les personnages se trouvent au milieu.
        </p>
        <ALire>
        <p>
          L’herbe vous arrive à la taille, encore lourde de pluie. Depuis les pierres rouges, les grillons chantaient autour de vous, et ils viennent de se taire. Les sifflets aussi. À gauche, au bout du champ, une torche s’allume, puis quatre autres à côté.
        </p>
        <p>
          À droite, il y en a cinq aussi. Les deux lignes marchent l’une vers l’autre, au pas, et vous êtes entre les deux. De temps en temps, une torche se baisse, éclaire un buisson, se relève et repart. Vous entendez déjà les épées écarter l’herbe.
        </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          Il est trop tard pour courir, et dix soldats plus Larethil, c’est trop pour le groupe : dites-le. Puis demandez à chacun où il se couche, et contre qui il se serre. Un joueur qui détourne l’attention des soldats, avec un caillou ou un sort, donne +2 au camarade de son choix.
        </p>
        <p>
          C’est un jet de groupe : chaque joueur lance le dé. Si la moitié de la table réussit, c’est gagné. Sinon, ajoutez les joueurs à qui il manque 4 points ou moins. Si cela fait la moitié, personne n’est découvert, mais la Distance ne bouge pas. En dessous, lisez « Raté ».
        </p>
        <Choix
          options={[
            {
              quoi: 'Se coucher et ne plus bouger',
              test: 'Jet de groupe, Furtivité ou Survie DD 12 (DD 13 après la crête)',
              suite: 'Une botte se pose à côté d’une tête. Une goutte de poix tombe de la torche et grésille dans l’herbe mouillée. Le soldat écoute, puis il repart. Distance +1.',
              rate: 'le soldat marche sur une main. C’est un éclaireur, et le groupe a deux tours pour l’assommer avant qu’il donne l’alerte. S’il siffle, Distance -1.'
            },
            {
              quoi: 'Ramper derrière Larethil pour l’écouter',
              prix: 'Distance -1',
              suite: 'Elle traverse le champ avec son espion, sans se presser, et les personnages la suivent sans jet. Jouez « Larethil et son espion ». À Distance 1, prévenez-les que les soldats les rattraperont juste après.'
            }
          ]}
        />

        <BookHeading>Larethil et son espion</BookHeading>
        <p>
          Le groupe surprend cette conversation dans la ravine ou dans les hautes herbes. Elle vaut son prix, car les joueurs y apprennent qui viendra les chercher au village.
        </p>
        <p>
          Larethil marche avec <Pnj slug="operative-elyndor">Elyndor</Pnj>, son espion, un ancien comédien qui adore se déguiser. Elle veut étouffer l’affaire sans bruit. Lui voudrait surtout un beau rôle.
        </p>
        <p>
          « Mon cavalier part tout de suite. L’avis de recherche sera cloué dans les villages avant le marché. Je le signe de votre nom ? »
        </p>
        <p>
          « Surtout pas, ils l’arracheraient. Et si personne ne les dénonce, vous irez les prendre vous-même, avec deux hommes, habillés en marchands. »
        </p>
        <p>
          « En marchands de tissu ? J’ai déjà la voix. »
        </p>
        <p>
          « Vivants, Elyndor. Je veux les entendre avant. »
        </p>
        <p>
          Ajoutez ensuite les répliques qui correspondent à votre partie.
        </p>
        <p>
          Si Larethil a récupéré le dossier : « Quelqu’un avait recollé le cachet. Il existe une copie. Trouvez-la. » C’est S’rifa qui a recopié la carte. Elle la cache dans sa veste et n’ose pas l’avouer. Si elle est là, elle serre sa veste contre elle.
        </p>
        <p>
          Si le dossier lui manque encore : « Et mes trois feuilles, Elyndor. Sans les avoir lues. »
        </p>
        <p>
          S’il a rencontré les personnages au fort, il décrit leurs visages un par un, et elle s’arrête. « Vous les connaissez bien, pour les avoir vus de loin. » Il bafouille quelque chose sur ses bons yeux. Il lui cache qu’il a négocié avec eux, et un joueur peut s’en souvenir au scénario 3.
        </p>
        <p>
          Dans les hautes herbes, Elyndor pose une dernière question : « Et l’archimage ? Qui va lui dire que des témoins courent encore ? » Larethil tire sur ses gants, qui n’en ont pas besoin. « Moi. Vaelion Sul ne crie jamais. J’aimerais mieux qu’il crie. » C’est la première fois que vos joueurs la voient avoir peur, et l’homme dont elle parle est le grand ennemi de la campagne.
        </p>
        <Autrement titre="Si Elyndor est mort, ou si le groupe a déjà entendu Larethil dans la ravine">
        <p>
          Si l’espion est mort au scénario 1, un officier prend sa place, sans la réplique du tissu.
        </p>
        <p>
          Si la conversation a eu lieu dans la ravine, ne la répétez pas. Le bas de la robe de Larethil frôle seulement l’herbe à un mètre des personnages. S’ils la suivent quand même, jouez l’échange sur Vaelion Sul.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un garçon dans les épines">
        <p>
          Les deux lignes se croisent et s’éloignent vers les bords du champ. Lisez ce texte quand le groupe repart.
        </p>
        <ALire>
        <p>
          Vous avancez à quatre pattes entre les tiges mouillées. Un gros buisson d’épines vous barre la route, et quelqu’un respire à l’intérieur, très vite, par le nez.
        </p>
        <p>
          C’est un garçon maigre, perdu dans une tunique de soldat impérial trop grande pour lui. Les ronces lui ont griffé le visage. Son pied gauche est tourné vers l’extérieur, et il se mord le poing pour ne pas crier. En vous voyant, il secoue la tête et recule dans les épines. Dans son autre main, il serre une petite clé.
        </p>
        </ALire>
        <p>
          Fenn a dix-sept ans, et il est né à Puits-Maigre. Au printemps, il s’est engagé dans l’armée de l’Empire pour la paye et la paire de bottes, et il s’est retrouvé gardien à Fort Brisegrès. Il y est devenu l’ami d’un prisonnier. Pendant l’attaque, il a voulu le libérer, mais il s’est trompé de clé et a pris le double de celle des fers. En haut de l’escalier des cachots, la peur l’a arrêté, et il s’est enfui.
        </p>
        <p>
          « Vous étiez en bas ? » Il a vu les marques sur leurs poignets. « Il y avait un grand, avec l’oreille abîmée. Il est sorti ? »
        </p>
        <p>
          C’était l’un des quatre prisonniers qui appelaient à l’aide au scénario 1. Les personnages l’ont libéré ou l’ont laissé en bas, et ils peuvent mentir. Si l’ami est sorti, Fenn desserre enfin les dents. « Il court vite, vous savez. » Si on l’a laissé, il regarde sa clé. « Moi non plus, je n’y suis pas allé. »
        </p>
        <p>
          Pendant qu’ils parlent, un sifflet part à deux cents pas, et une des lignes de torches fait demi-tour vers le buisson. Annoncez alors les deux prix. Remettre cette cheville prendra plusieurs minutes, et Fenn risque de crier. Partir sans lui, avec sa clé, donne tout de suite 1 de Distance. Laissez les joueurs en discuter, et faites avancer les torches s’ils traînent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Soigner Fenn et l’emmener',
              test: 'Guérison ou Survie DD 10',
              suite: 'La cheville se remet en place et il se relève. Il ouvre les fers de tout le monde, puis il guide le groupe jusqu’au goulet. À Puits-Maigre, on se souviendra de ceux qui l’ont ramené.',
              rate: 'il hurle, et les torches se mettent à courir. Distance -1. Il peut marcher malgré tout, et il aide autant que prévu.'
            },
            {
              quoi: 'Prendre sa clé et partir',
              suite: 'Le groupe se débarrasse de ses fers en marchant. Distance +1. Fenn les supplie à voix basse, puis se tait. Les elfes le trouvent peu après et, terrorisé, il décrit tous ses visiteurs. Les avis de recherche auront des portraits ressemblants.'
            },
            {
              quoi: 'Le laisser avec sa clé',
              suite: 'La Distance reste la même. On peut mieux cacher Fenn avant de partir, mais les elfes fouillent buisson par buisson et le découvrent. Il parle, avec le même résultat pour les portraits.'
            }
          ]}
        />
        <Autrement titre="Si un joueur a l’idée de se servir de Fenn comme appât">
        <p>
          Ne le proposez pas vous-même. S’ils le font crier, tous les soldats se jettent sur lui et le groupe gagne 2 de Distance. Les cris durent longtemps. Fenn décrit ensuite les personnages, et leurs portraits seront ressemblants. S’rifa, qu’on a déjà livrée à des soldats, disparaît dans le noir sans un mot. Elle est fâchée avec le groupe.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un dernier piège au goulet">
        <p>
          Une heure avant l’aube, le champ s’arrête au pied de la falaise. Deux grands rochers penchés l’un vers l’autre marquent l’entrée du goulet, un couloir de vingt pas qu’on traverse en file indienne.
        </p>
        <p>
          Les elfes n’ont pas d’autre passage, car la route des chevaux fait un détour de plusieurs heures par le nord. Si le groupe les bloque ici, le jour se lèvera avant qu’ils ressortent.
        </p>
        <p>
          Décrivez bien les lieux, vos joueurs vont s’en servir. Au-dessus de l’entrée, un bloc gros comme une charrette tient à peine en équilibre. À côté, du haut d’une tour de guet en ruine, on voit les torches remonter le champ.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          Si S’rifa est là, elle contemple le bloc, la tête penchée. « Dix ans que S’rifa passe là-dessous en courant. Ce serait bien, une fois, que ce soit quelqu’un d’autre qui ait peur. »
        </p>
        <p>
          Le groupe choisit un seul plan et fait un seul jet. Toute autre bonne idée se joue avec le même DD et les mêmes effets. La Distance peut maintenant atteindre 5.
        </p>
        <Choix
          titre="Un plan pour le goulet"
          options={[
            {
              quoi: 'Faire tomber le bloc',
              test: 'Athlétisme DD 12',
              suite: 'Le groupe s’engage dans le couloir. Le dernier grimpe, pousse, et se laisse glisser du bon côté pendant que le bloc s’écrase dans l’entrée. Derrière, on jure en elfique. Distance +2.',
              rate: 'le bloc bascule trop tôt, renverse le pousseur, qui perd 1d6 de Santé, et finit au bas de la pente. Distance -1.'
            },
            {
              quoi: 'Laisser une fausse piste',
              test: 'Survie DD 12',
              suite: 'Un personnage marque ses pas dans la terre le long de la falaise, puis revient par les pierres. Les elfes longent la falaise vers le nord. Distance +2.',
              rate: 'les cailloux cèdent sous ses pieds, et toute la falaise en renvoie l’écho. Il perd 1d6 de Santé. Distance -1.'
            },
            {
              quoi: 'Faire apparaître de faux fuyards',
              test: 'Illusion DD 12',
              suite: 'Des silhouettes magiques courent sur la crête voisine, et toutes les torches partent à leur poursuite. Distance +2.',
              rate: 'l’illusion s’éteint en pleine course, et un archer vise le magicien, qui perd 1d6 de Santé. Distance -1.'
            }
          ]}
        />
        <p>
          Un volontaire peut d’abord défendre l’entrée pendant que les autres préparent leur plan. Un vétéran du Thalmor a couru devant sa troupe, et il l’affronte en duel. Si le volontaire tient trois tours, le plan a +2. S’il tombe à 0 de Santé, ses compagnons le tirent à l’abri par les bras, vivant, avec une Blessure.
        </p>
        <p>
          Réussi ou raté, le plan laisse au groupe le temps de traverser. À Distance 1 ou plus, la poursuite est finie et vous passez à « Le jour se lève ». À 0, continuez avec la scène qui suit.
        </p>
      </BookSection>

      <BookSection title="Les soldats les rattrapent">
        <p>
          Cette scène peut arriver partout, dès que la Distance est à 0. Un vétéran du Thalmor sort de la nuit avec deux éclaireurs, trois si vous avez cinq joueurs. Son sifflet appelle des renforts dès le premier tour.
        </p>
        <p>
          Décrivez leurs cordes. Ils plaquent les personnages au sol, leur tordent les bras et évitent de tuer, et vos joueurs comprendront qu’on les veut vivants.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se battre',
              suite: 'Il faut gagner en trois tours, avant les deux éclaireurs du quatrième. Les vainqueurs peuvent emporter une cape elfique, qui paiera des armes à la forge du village.'
            },
            {
              quoi: 'S’enfuir',
              test: 'Jet de groupe, Athlétisme ou Furtivité DD 13',
              suite: 'Les personnages se dégagent et disparaissent dans la nuit.',
              rate: 'les cordes tiennent bon et le combat reprend. Le groupe a droit à un nouvel essai au tour suivant.'
            },
            {
              quoi: 'Se rendre',
              suite: 'Jouez « Le groupe est capturé », comme après une défaite.'
            }
          ]}
        />
        <p>
          S’il gagne ou s’enfuit, le groupe repart avec 2 de Distance. Reprenez la scène interrompue sans relancer le jet raté.
        </p>
      </BookSection>

      <Adversaires
        titre="Les soldats"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Son sifflet fait venir deux éclaireurs au quatrième tour.' },
          { nom: 'Éclaireur', nombre: '2, ou 3 avec cinq joueurs', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cherche à capturer, et fuit à la moitié de sa Santé.' },
          { nom: 'Soldat de l’Empire', nombre: '4, sauf si Varo est un allié', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il ne passe pas la frontière et se rend vite. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Le groupe est capturé">
        <p>
          Ne jouez cette scène qu’après une défaite ou une reddition. Elle remplace la suite de la nuit, et tous les personnages en sortiront vivants.
        </p>
        <p>
          Les elfes les ramènent derrière les pierres rouges, côté Empire, et leur remettent des fers. Larethil vide leurs sacs elle-même. Elle garde le dossier s’il s’y trouvait, ainsi que la lettre de Varo, où le conseiller Daro ordonnait de cacher Ammar. Ces papiers sont perdus. S’rifa et Fenn, eux, ont plongé dans les herbes au premier coup de sifflet.
        </p>
        <p>
          Si Ammar est pris, deux soldats l’emmènent vers un bateau, sur la côte. En passant devant les personnages, il laisse tomber la moitié d’un petit bâton en os et la pousse du pied vers eux. En ville, un de ses amis possède l’autre moitié. S’ils l’avaient déjà depuis le fort, le soldat qui les fouille la leur laisse, croyant à un os de poulet.
        </p>

        <BookHeading>Larethil veut un nom</BookHeading>
        <p>
          Larethil relève le bas de sa robe et s’accroupit devant eux. Elle sait qu’une fuite vient du fort, et elle cherche le coupable.
        </p>
        <p>
          « Quelqu’un, au fort, a eu ces feuilles entre les mains. Vous partagiez les cachots, vous savez qui traînait la nuit dans les couloirs. Donnez-moi un nom, et personne ne vous touchera avant l’aube. Vous avez ma parole. »
        </p>
        <p>
          Elle tient toujours parole, exactement. Si un joueur lui demande ce qui se passera après l’aube, elle ajuste ses gants. « Vous écoutez bien. C’est rare. »
        </p>
        <p>
          Le nom, c’est S’rifa. Si elle voyageait avec eux, elle est couchée dans l’herbe à dix pas. Montrez aux joueurs une oreille grise qui dépasse, puis regardez-les répondre. S’ils la dénoncent, l’oreille disparaît, et S’rifa ne viendra pas les aider. S’ils se taisent ou s’ils mentent, elle l’aura entendu aussi.
        </p>
        <p>
          Larethil donne ensuite ses ordres devant eux, car pour elle, ils sont déjà morts. Un cavalier ira clouer leurs portraits dans les villages, avec une prime. Les gens qui viendront la toucher sont peut-être leurs complices, et des soldats déguisés en marchands iront les arrêter.
        </p>

        <BookHeading>Quelqu’un rampe jusqu’aux prisonniers</BookHeading>
        <p>
          Le ciel pâlit et les elfes lèvent le camp. Un garde est resté près des prisonniers, bien réveillé, et il attend un signe pour les emmener. Derrière eux, l’herbe bouge.
        </p>
        <p>
          C’est Fenn, s’ils l’ont aidé. Il est revenu avec sa clé et il tremble si fort qu’elle cogne contre les fers. Sinon, c’est S’rifa et son épingle, si elle était avec eux et si personne ne l’a dénoncée. Un personnage resté libre peut aussi s’en charger.
        </p>
        <p>
          La serrure grince. Demandez à chaque joueur comment son personnage couvre le bruit ou retient le regard du garde : une quinte de toux, une dispute, une prière chantée très faux. Il n’y a pas de jet, toute idée sincère marche. Quand le dernier fer tombe, ils peuvent assommer le garde, reprendre leurs sacs et courir. Le dossier et la lettre restent avec Larethil, au milieu de ses soldats, et vous pouvez le dire franchement.
        </p>
        <Autrement titre="Si personne ne vient les aider">
        <p>
          Une longue épine peut servir de crochet : Crochetage DD 12, pendant que les autres occupent le garde de la même façon. À 5 points ou plus sous le DD, la serrure s’ouvre quand même, mais le garde se retourne, et il faut l’assommer avant qu’il siffle.
        </p>
        <p>
          S’il siffle, chacun perd 1d6 de Santé sous les flèches, et les sacs et les armes restent sur place.
        </p>
        </Autrement>
        <p>
          Les elfes les poursuivent jusqu’aux pierres rouges. Là, Larethil lève la main et tout le monde s’arrête. Le soleil touche déjà le champ, et de l’autre côté, un berger la regarde. Larethil a eu toute la fin de la nuit pour retenir leurs visages, et leurs portraits seront ressemblants. Elle fait demi-tour.
        </p>
        <p>
          Le groupe traverse le champ et le goulet sans se presser. Il fait grand jour quand il arrive dans le creux abrité : passez à « Le jour se lève » en sautant le texte à lire.
        </p>
        <Autrement titre="Si le groupe a été capturé avant de rencontrer Fenn">
        <p>
          Il le découvre maintenant, au milieu du champ. Jouez « Un garçon dans les épines » sans sifflets, sans torches et sans toucher à la Distance. Le soigner ne coûte plus rien.
        </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le jour se lève">
        <p>
          La falaise est derrière eux, et le groupe s’assoit dans le creux abrité. Lisez lentement, puis laissez un silence.
        </p>
        <ALire>
        <p>
          Un coup de sifflet monte de l’autre côté de la falaise. Un autre lui répond, beaucoup plus loin. Vous attendez le suivant, et il ne vient pas. À la place, un oiseau se met à chanter dans les rochers.
        </p>
        <p>
          Le ciel devient gris, puis rose. Les nuages se sont ouverts, et les deux lunes apparaissent, la grande rouge et la petite blanche, pâles comme de la craie. Le vent passe au-dessus du creux sans y descendre. Il fait enfin assez clair pour voir les visages autour de vous, avec la boue, les griffures, et les brins d’herbe dans les cheveux.
        </p>
        </ALire>
        <p>
          Les personnages peuvent enfin se parler sans courir, alors prenez votre temps. Chaque joueur pose une question au personnage de son voisin. Qui monte la garde ? Qui s’endort assis ?
        </p>
        <p>
          S’il reste des fers, c’est le moment où S’rifa sort son épingle. Sans elle, il faudra les cacher dans ses manches jusqu’à la forge du village.
        </p>

        <BookHeading>Ouvrir enfin le dossier</BookHeading>
        <p>
          Si le groupe a gardé l’étui, il peut l’étudier au calme. Il contient une interminable liste de pièces de machines, livrées à prix d’or près d’Alinor, la capitale des Hauts-Elfes. Il contient aussi la carte d’une ruine, l’Airain creux, couverte de signes illisibles pour eux. Le dernier papier est un ordre de Vaelion Sul : quiconque a lu les deux autres doit disparaître.
        </p>
        <p>
          Les joueurs savent donc pourquoi on les poursuit. Vous, vous savez à quoi servent ces machines : le Thalmor reconstruit le Numidium, un géant de métal capable d’écraser une ville en marchant dessus. Gardez-le pour vous, ils le verront au scénario 10.
        </p>
        <p>
          Ammar en sait plus, mais il respire trop mal pour parler longtemps. Il leur racontera tout au village, une fois ses côtes bandées.
        </p>

        <BookHeading>S’rifa cache quelque chose dans sa veste</BookHeading>
        <p>
          Jouez cette scène si le groupe n’a pas le dossier et si S’rifa est encore son amie. Elle porte sur elle sa copie de la carte et voudrait la montrer, mais on l’a si souvent trahie qu’elle hésite. Avec un jet de Perception DD 12, un personnage voit sa main revenir sans cesse à la même couture.
        </p>
        <p>
          « Quoi ? S’rifa a froid, c’est tout. »
        </p>
        <p>
          Dès qu’on insiste, elle soupire, coupe le fil d’un coup de griffe et tire un papier plié, sans le lâcher.
        </p>
        <p>
          « Bon. L’étui des elfes, S’rifa y a mis la patte avant eux. C’était il y a trois semaines, on ne l’avait pas encore enfermée. Elle passait. Il y avait une carte, et une carte, ça mène à un trésor, alors elle en a fait une pour elle, et elle a recollé la cire bien proprement. Elle allait vous le dire. Elle voulait d’abord voir si vous étiez des gens qui vendent les autres. »
        </p>
        <p>
          Elle leur résume aussi les deux autres feuilles, une liste de machines et un ordre de tuer signé Vaelion Sul. Pour la carte, elle demande un service en échange, plus tard, promis à voix haute. Si on veut savoir lequel, elle referme la main sur le papier. « S’rifa ne sait pas encore. C’est pour ça qu’elle dit plus tard. »
        </p>
        <p>
          Notez cette promesse, car S’rifa la rappellera au scénario 8. Si les joueurs refusent ou ne remarquent rien, tout va bien : la copie les attendra à l’auberge, au scénario 3.
        </p>
        <RuleBox title="S’rifa parle des lunes" label="Une légende à raconter">
        <p>
          Si S’rifa est là, elle suit des yeux les deux lunes qui s’effacent, et elle baisse la voix. Sinon, gardez cette histoire pour un autre soir.
        </p>
        <p>
          « La grande, c’est Jode. La petite, c’est Jone. À la naissance, les petits Khajiits se ressemblent tous, ils tiennent dans deux mains. Mais les lunes les ont vus naître, et elles ont déjà choisi. Il y en a qui deviennent plus grands qu’un cheval. La sœur de S’rifa, elle, n’est pas née la bonne nuit. Elle est restée chat. Elle dormait dans la botte de papa, et personne n’osait lui dire d’en sortir. »
        </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Une fumée derrière la colline">
        <p>
          Gardez dix minutes pour finir. La soif et la faim remettent tout le monde debout.
        </p>
        <ALire>
        <p>
          Le soleil passe par-dessus la falaise et vous chauffe le dos. La boue a séché, et elle craque aux genoux quand vous vous levez. Devant vous, un sentier descend entre des collines jaunes. Plus loin, il y en a d’autres, de plus en plus pâles, jusqu’à une ligne claire qui doit être le désert.
        </p>
        <p>
          Une chèvre vous regarde passer du haut d’un rocher. Le sentier tourne derrière une bosse, et de l’autre côté monte une petite fumée toute droite. Quelqu’un vient d’allumer son feu.
        </p>
        </ALire>
        <p>
          S’rifa a déjà renoué sa ceinture. Elle veut arriver la première au village, pour s’assurer que personne ne l’y attend.
        </p>
        <p>
          « C’est Puits-Maigre. S’rifa part devant, elle a horreur des surprises. Laissez-lui un peu d’avance, puis demandez l’auberge du Seau percé. Et inventez-vous des noms, des noms ennuyeux. Le premier qu’on croise là-bas demande toujours comment on s’appelle. »
        </p>
        <p>
          Si on lui demande si les elfes ont renoncé, elle hausse les épaules. « Non. À leur place, S’rifa enverrait quelqu’un sans armure. » Elle n’en sait pas plus. Si le groupe a surpris Larethil dans la nuit, c’est à lui de parler des faux marchands, et il est le seul à pouvoir s’y préparer. Sinon, laissez-le dans l’ignorance.
        </p>
        <p>
          Chaque joueur choisit un faux nom, et vous arrêtez la partie là. Le scénario 3 s’ouvre une petite heure plus tard, à l’entrée du village, où un homme avec une lance les regarde arriver.
        </p>
        <Autrement titre="Si S’rifa n’est plus avec eux">
        <p>
          Fenn connaît le village et l’auberge, et Ammar peut leur conseiller de cacher leurs noms. S’ils sont seuls, montrez-leur la fumée, puis demandez à vos joueurs quel nom ils donneront au premier habitant venu.
        </p>
        </Autrement>
        <RuleBox title="Une trace de botte" label="Quelque chose cloche">
        <p>
          Un personnage remarque une vieille empreinte dans la terre du sentier, durcie comme une brique. Il pose le pied à côté : c’est la même semelle, avec le même clou manquant au talon. Il n’est pourtant jamais venu ici.
        </p>
        <p>
          Laissez-le comparer, et n’expliquez rien. Chaque fois que le Thalmor essaie son géant de métal, on aperçoit un instant le monde tel qu’il aurait pu être. Dans celui-là, le personnage a déjà pris ce sentier. Les joueurs le comprendront au scénario 10.
        </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque joueur ajoute +1 à une compétence utilisée pendant la nuit.
        </p>
        <p>
          Gardez précieusement la Distance finale. Au village, elle devient du temps, compté en crans d’une demi-heure, avant l’arrivée des faux marchands. Cochez ensuite les lignes qui correspondent à votre partie.
        </p>
        <Bilan
          lignes={[
            { fait: 'Distance finale : 5.', change: 'Les soldats ont perdu leur trace. Six crans au village.', quand: 'Scénario 3' },
            { fait: 'Distance finale : 3 ou 4.', change: 'Les éclaireurs ont vu leur direction. Cinq crans au village.', quand: 'Scénario 3' },
            { fait: 'Distance finale : 1 ou 2, ou capture.', change: 'Les elfes connaissent leur destination. Quatre crans au village.', quand: 'Scénario 3' },
            { fait: 'Fenn rentre avec le groupe.', change: 'Keld, le guetteur du village, l’a vu grandir. Il les laisse entrer, et leur premier jet de Discours à Puits-Maigre a +2.', quand: 'Scénario 3' },
            { fait: 'Fenn est resté aux mains des elfes, ou le groupe a été capturé.', change: 'Les avis de recherche portent des portraits ressemblants. Le Thalmor reconnaîtra aussi plus facilement les personnages en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe a une cape elfique.', change: 'Le forgeron Hadring l’échangera contre une arme et une armure légère par personnage.', quand: 'Scénario 3' },
            { fait: 'Le groupe a toujours le dossier.', change: 'Il a la carte de la ruine et la preuve des achats secrets du Thalmor.', quand: 'Scénarios 3 et 4' },
            { fait: 'S’rifa leur a donné sa copie.', change: 'Ils ont la carte, sans aucune preuve, et ils doivent un service à S’rifa.', quand: 'Acte II et scénario 8' },
            { fait: 'Le groupe s’est servi de Fenn comme appât, ou il a dénoncé S’rifa à Larethil.', change: 'S’rifa est fâchée. Elle descend seule au village et vend sa copie de la carte à Riven Sloane, un faussaire.', quand: 'Scénario 3' },
            { fait: 'Le groupe n’a ni dossier ni copie.', change: 'La copie de la carte l’attend à l’auberge.', quand: 'Scénario 3' },
            { fait: 'Ammar est encore avec eux à l’aube.', change: 'Une fois soigné, il raconte son histoire et leur donne les noms de deux personnes capables de lire la carte.', quand: 'Scénario 3' },
            { fait: 'Les elfes ont repris Ammar cette nuit.', change: 'Il leur a laissé la moitié d’un petit bâton en os. En ville, un de ses amis la reconnaîtra.', quand: 'Scénarios 3 et 4' },
            { fait: 'Larethil leur a pris la lettre de Varo.', change: 'Ils perdent le +2 de cette lettre face au conseiller Daro ou à la légate Serena.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
