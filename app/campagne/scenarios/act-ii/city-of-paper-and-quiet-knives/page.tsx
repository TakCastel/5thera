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

export const metadata: Metadata = { title: 'Murmures dans la grande ville' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="L’essentiel">
        <p>
          Vos joueurs entrent dans un grand port de la baie d’Iliaque avec une carte volée au Thalmor, le parti au pouvoir chez les Hauts-Elfes. Elle conduit à une ruine de montagne, l’Airain creux, mais elle est rédigée en chiffres et en signes de mineurs. Un ami de prison leur a donné le nom d’une personne capable de la déchiffrer. Depuis des semaines, cette personne se cache.
        </p>
        <p>
          Ils ont trois jours pour la retrouver, gagner sa confiance et espionner une réunion secrète du Thalmor. Pendant ce temps, un jeune elfe charmant pose des questions sur eux dans toutes les auberges. Donnez-leur le plaisir de mentir, de changer de nom et de reconnaître dans la rue un visage aperçu la veille. Chaque bavardage peut les aider ou les trahir.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          L’elfe charmant est l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>. Ses chefs lui ont confié la poursuite des évadés après l’échec de la justicière Larethil, qui avait attaqué Fort Brisegrès pour reprendre trois feuilles volées par le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Vaelor ne court pas les routes. Les voleurs auront besoin d’un savant pour lire ces feuilles, et il les attend là où vivent les savants. Il veut les papiers, la copie s’il en existe une, et le nom de chaque lecteur.
        </p>
        <p>
          Dans les deux villes, il se présente comme un acheteur d’antiquités victime d’un vol, et il promet une récompense. C’est à ce titre qu’il consulte le registre de la porte et interroge les guérisseurs. À Haltevoie, les gardes connaissent son vrai métier et ils ont l’ordre de l’aider.
        </p>
        <p>
          Les trois feuilles prouvent que le Thalmor rachète partout des machines dwemers, fabriquées par un peuple d’ingénieurs disparu depuis des millénaires. Il en remonte un géant de métal, le Numidium. Personne en ville ne connaît ce nom, pas même Vaelor, et vos joueurs ne doivent pas encore l’entendre.
        </p>
      </BookSection>

      <BookSection title="Dans les sacs des personnages">
        <p>
          Faites vider les sacs avant de commencer. Le groupe possède soit le dossier d’Ammar, un étui de cuir cacheté de trois plumes autour d’un œil, soit la copie de la carte, dessinée en prison par la contrebandière S’rifa. Il a aussi la moitié d’un petit bâton en os. L’ami d’Ammar garde l’autre moitié, et les deux morceaux emboîtés serviront de mot de passe.
        </p>
        <p>
          La bourse commune contient environ vingt septims, les pièces d’or de l’Empire, ou rien si tout est resté au fort. Une bonne arme en vaut trente.
        </p>
      </BookSection>

      <BookSection title="La ville au bout de la route">
        <p>
          Ouvrez avec la ville choisie à la fin du scénario 3. L’histoire est la même des deux côtés de la baie, mais on n’y ment pas de la même façon. Nous appellerons « le contact » l’ami d’Ammar, qui est Celinne à Haltevoie et Salim à Sentinelle.
        </p>

        <BookHeading>Haltevoie et ses cloches</BookHeading>
        <ALire>
          <p>
            Vous entendez Haltevoie avant de la voir. Chaque guilde a sa cloche, aucune ne sonne à l’heure de sa voisine, et tout le monde crie pour couvrir le vacarme. Derrière le rempart, des toits d’ardoise grimpent sur une colline. L’air sent la laine mouillée et la bière chaude.
          </p>
          <p>
            Des bouquets d’herbes séchées pendent aux portes du faubourg. Une vieille femme en vend dans la file. « Contre les loups-garous ! Deux pour un septim ! » Personne ne rit, et beaucoup en achètent. Plus loin, sous l’arche, deux Hauts-Elfes en robe noire et or regardent passer les voyageurs. Les gardes de la ville se tiennent derrière eux.
          </p>
        </ALire>
        <p>
          Haltevoie appartient aux Bretons de Hauteroche, un peuple né d’hommes et d’elfes, où la magie court dans beaucoup de familles. La province est restée dans l’Empire, et le traité de paix y autorise les enquêtes du Thalmor. Ici, tout exige un papier. Un faux donne +2 en Discours, mais s’il manque 5 points ou plus, la fraude est découverte et l’Attention, expliquée plus bas, monte de 2 au lieu de 1.
        </p>
        <p>
          Dans la file, <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, scribe aux archives, raconte ses malheurs à qui veut l’entendre. Le Thalmor a réservé neuf rayons de sa bibliothèque, tous consacrés aux Dwemers et aux lunes. « Les Dwemers, encore, je comprends. Mais les lunes ? Qui a peur d’un livre sur les lunes ? » Il n’a pas la réponse. Le Thalmor prépare un voyage vers Masser, la grande lune rouge, et le groupe le découvrira au scénario 6.
        </p>

        <BookHeading>Sentinelle et ses sabres de bois</BookHeading>
        <ALire>
          <p>
            La route descend vers la mer entre deux rangées de chevaux à vendre. Sentinelle est toute blanche, et si bruyante qu’on ne distingue plus les marteaux des forgerons des coups de sabots. Ça sent le cumin, le goudron et le crottin.
          </p>
          <p>
            Contre le rempart, une trentaine d’enfants répètent la même passe avec des sabres de bois. Leur vieille maîtresse d’armes corrige un coude du bout de sa canne. Un marchand aux oreilles pointues traverse la rue. La canne s’arrête, les enfants aussi, et trente paires d’yeux le suivent jusqu’à ce qu’il baisse son capuchon. C’est un Elfe des bois. La leçon reprend.
          </p>
        </ALire>
        <p>
          Les Rougegardes vénèrent le sabre depuis Yokuda, le continent de leurs ancêtres, englouti par la mer. Quand l’Empire a cédé le sud de Lenclume aux Hauts-Elfes, ils ont refusé le traité, continué la guerre seuls et repris leurs terres. Le Thalmor est interdit dans la ville. En revanche, une pièce glissée dans la bonne main donne +2 en Discours. S’il manque 5 points ou plus, son nouveau propriétaire la garde, dénonce le groupe, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Sur le port, une rumeur circule depuis l’été. Des étrangers paient la ferraille dwemer au prix de l’argent, et le brocanteur qui refusait de vendre a retrouvé sa boutique brûlée.
        </p>
      </BookSection>

      <BookSection title="Le greffier de la porte du sud">
        <p>
          La file avance vers une petite table et un gros registre. Expliquez la règle suivante aux joueurs pendant qu’ils attendent leur tour, car elle commence ici.
        </p>
        <RuleBox title="Ce que le Thalmor sait du groupe" label="Règle">
          <p>
            Écrivez « Attention » sur une feuille visible de tous, avec un chiffre de 0 à 6. Il servira aussi au scénario 5.
          </p>
          <p>
            <strong>Départ.</strong> 0 point. Ajoutez 1 si le Thalmor connaît déjà leurs visages (fin du scénario 3), et 1 s’ils portent en ville des armes ou un uniforme de la Légion, l’armée de l’Empire.
          </p>
          <p>
            <strong>Jet raté en ville.</strong> +1 point, même pour un jet de groupe. S’il manquait de 1 à 4 points, le personnage réussit quand même et ce point est son petit ennui. S’il en manquait 5 ou plus, lisez « Raté ». Un « Raté » qui parle d’Attention remplace ce point, il ne s’y ajoute pas. Combats et interrogatoires ne comptent pas.
          </p>
          <p>
            <strong>À 3,</strong> Vaelor a leur description. Bren, l’aubergiste, les avertit et leur conseille le dispensaire de Maren. Le contact n’accepte plus de rendez-vous que dans la cave de la librairie.
          </p>
          <p>
            <strong>À 6,</strong> le groupe est arrêté (« Si le groupe se fait arrêter »), puis le chiffre retombe à 3.
          </p>
          <p>
            <strong>Pour le faire baisser de 1,</strong> trois moyens, utilisables une fois chacun : changer de vêtements et d’auberge, faire corriger un registre ou une description contre de l’argent, passer une journée entière caché.
          </p>
        </RuleBox>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>, le greffier, tient ce registre depuis onze ans. Il se moque des mensonges, pourvu que sa page reste propre. À Haltevoie, le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj> a laissé de faux papiers au groupe avant de repartir. À Sentinelle, le marchand <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est entré par la porte des caravanes. Dans les deux cas, les personnages sont seuls, et il leur faut un nom, un métier et un motif. Donnez-leur deux minutes pour s’accorder à voix basse. Le voyageur de devant vient de se tromper sur son propre village, et deux gardes s’approchent de lui.
        </p>
        <p>
          « Suivant. Nom, métier, motif de la visite. Un seul qui parle, s’il vous plaît. » Oren trempe sa plume. Il ne lève la tête qu’à la première hésitation. « Vous étiez drapier, tout à l’heure, dans la file. »
        </p>
        <p>
          Si un joueur l’interroge sur le registre, il montre une colonne de noms soulignés. « Un acheteur d’antiquités le consulte le soir. On l’a volé, il cherche ses voleurs. Il a souligné des gens très bien. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Inventer une histoire',
              test: 'Discours DD 11',
              suite: 'Les faux noms sont inscrits, au suivant. Les papiers de Riven donnent +2.',
              rate: 'le groupe entre, avec la mention « à revoir » en face de ses noms. Attention +1, ou +2 s’il a présenté de faux papiers.'
            },
            {
              quoi: 'Donner ses vrais noms',
              prix: 'Attention +1',
              suite: 'Vaelor possède la liste des prisonniers du fort et les repère le soir même. L’Attention ne bouge pas si la sergente Dalia les a déclarés morts au scénario 1.'
            },
            {
              quoi: 'Acheter une ligne du registre',
              prix: '20 septims',
              suite: 'Oren écrit sous la dictée. Il note aussi leur vraie description sur une seconde page, qu’il vendra à Vaelor le troisième soir. L’Attention montera alors de 1.'
            },
            {
              quoi: 'Passer dans son dos',
              test: 'Furtivité DD 12, en groupe',
              suite: 'Une bâche de chariot suffit, ou un cheval détaché au bon moment. Le registre ne garde aucune trace d’eux.',
              rate: 'un garde les ramène à la table par le col. Oren inscrit « à revoir ». Attention +1.'
            }
          ]}
        />
        <Autrement titre="Si le groupe veut récupérer la seconde page d’Oren">
          <p>
            Pip, le garçon de courses de l’auberge, connaît la combine et la révèle à ceux qui le traitent bien. Oren cède sa page pour quarante septims ou une bonne arme, à condition de venir avant la réunion du troisième soir.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un lit et un peu d’argent">
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Tout est à vingt minutes de marche au plus. Pour ce premier jour, laissez les joueurs se promener, vendre ce qu’ils peuvent et choisir leur lit. Ils rencontreront la libraire et le contact le deuxième jour, et espionneront le Thalmor le troisième soir. Partout où ils poseront une question, montrez-leur au bout de la rue un jeune elfe en manteau brun qui remercie déjà quelqu’un.
        </p>

        <BookHeading>L’elfe de la Lanterne sourde</BookHeading>
        <p>
          La Lanterne sourde, sur la place du marché, est l’auberge des voyageurs. <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, son patron, un ancien soldat, sert un ragoût épais et ne demande jamais d’où viennent ses clients. Le premier soir, si l’Attention est à 2 ou moins, l’elfe au manteau brun y dîne seul. Même si leur portrait circule à la frontière, il ne l’a pas encore reçu. Il voit seulement des étrangers fatigués, et il leur approche une chaise.
        </p>
        <p>
          « Prenez celle-ci, elle ne boite pas. Vous arrivez de loin. Dix jours ? Pardonnez-moi, ce sont vos bottes, je suis antiquaire, je date tout ce que je vois. » Il commande une tournée. « On m’a volé de vieux papiers. Sans valeur, sauf pour moi. Si quelqu’un vous demandait un traducteur, vous penseriez à me le dire ? »
        </p>
        <p>
          Il veut connaître leurs noms, leur métier et la route qu’ils ont prise. Jouez la conversation sans jet et comparez leurs réponses avec le registre d’Oren. À la première contradiction, il sourit, il écrit une ligne dans son carnet, et l’Attention monte de 1. Si les joueurs refusent le verre, il s’excuse du dérangement. S’ils l’interrogent sur ces papiers, il parle de vieilles lettres de famille, puis paie et leur tient la porte. Les joueurs le reverront à la réunion, et ils sauront alors avec qui ils ont bu.
        </p>
        <Autrement titre="Si le groupe dénonce Vaelor ou un autre espion en pleine rue">
          <p>
            À Haltevoie, la garde arrête l’accusateur. Ses amis doivent s’excuser et payer pour le récupérer. À Sentinelle, la foule jette l’espion hors des murs, mais tout le quartier a vu les personnages et l’Attention monte de 2. La nuit suivante, deux soldats du Thalmor en civil viennent se venger. Si l’espion était Vaelor, il rentre par la mer avant la réunion, sous un autre manteau.
          </p>
        </Autrement>

        <BookHeading>Des traces mouillées au réveil</BookHeading>
        <p>
          Au matin, Bren frotte le plancher à quatre pattes. Des pas mouillés vont de la porte de derrière, qu’il a verrouillée lui-même, jusqu’au pied de l’escalier. Là, ils s’arrêtent net. « Une fuite », dit-il quand on le surprend.
        </p>
        <RuleBox title="La voleuse sous l’escalier" label="Pour le MJ">
          <p>
            Kesta Rook loge dans un réduit caché sous les marches. La nuit, elle fouille les bagages pour le Thalmor, et sa broche magique efface son visage de toutes les mémoires. Le groupe la rencontrera au scénario 5. Si un personnage monte la garde, elle reste dans sa cachette et le plancher est sec au matin. Bren s’en aperçoit, et cela lui donnera l’idée d’engager le groupe.
          </p>
        </RuleBox>

        <BookHeading>Lysa la receleuse</BookHeading>
        <p>
          À l’ouest du marché, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj>, une petite Bretonne rousse couverte de bagues, vend de la vaisselle le jour et des objets volés à toute heure. Une porte s’ouvre derrière son rideau. Elle y laisse filer ses clients pressés contre une pièce.
        </p>
        <p>
          « Oh, mon cœur, c’est joli, ça. C’est à toi ? Non, ne réponds pas. La moitié du prix, et je ne t’ai jamais vu. »
        </p>
        <p>
          Elle n’oublie pourtant aucun visage, et Vaelor lui achète des descriptions. Quand l’Attention atteint 3, c’est qu’elle a parlé du groupe. Nahla, la libraire du deuxième jour, le sait et vend ce secret vingt septims.
        </p>
        <Choix
          options={[
            {
              quoi: 'Vendre à Lysa',
              suite: 'Moitié prix, payée comptant et sans question. Une bonne arme rapporte quinze septims.'
            },
            {
              quoi: 'Vendre à un marchand honnête',
              prix: 'Attention +1',
              suite: 'Le juste prix, contre une signature sur un reçu. Vaelor lit aussi les reçus.'
            },
            {
              quoi: 'Payer Lysa pour tromper Vaelor',
              prix: '10 septims, Attention -1',
              suite: 'Possible seulement si le groupe connaît son petit commerce. Vaelor lui fait peur, et elle est ravie de l’envoyer chercher deux nonnes et un géant. Cela compte comme une description corrigée.'
            }
          ]}
        />

        <BookHeading>Maren et le monsieur aux brûlures</BookHeading>
        <p>
          À l’est, contre le rempart, <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> dirige le dispensaire de Mara, la déesse de la compassion. Elle guérit une Blessure par nuit, sans jet. Elle loge aussi les anonymes, s’ils portent l’eau et changent les draps. À partir du deuxième jour, elle met un drap essoré dans les bras d’un personnage et l’entraîne à l’écart.
        </p>
        <p>
          « Tenez-moi ça. Un antiquaire est passé, un Haut-Elfe, charmant. Il voulait savoir si j’avais soigné des brûlures. Drôle de question pour un antiquaire. Je lui ai donné trois noms, trois morts de l’hiver dernier. Il va finir par aller voir les tombes. »
        </p>
        <p>
          Vaelor cherche les rescapés de l’incendie du fort. Si un joueur demande à Maren pourquoi elle prend ce risque, elle répond que sa mère soignait les blessés des deux camps pendant la guerre. « Elle ne leur demandait pas leur nom. L’autre bout, s’il vous plaît. »
        </p>

        <RuleBox title="Le boulanger de la Grande Rue" label="Quelque chose cloche">
          <p>
            Le premier jour, faites acheter du pain chaud au coin de la Grande Rue. Le lendemain, un barbier tient la même boutique. Son père y rasait déjà les clients, et la rue entière en témoigne. Il rend la monnaie avec de la farine sur les pièces.
          </p>
          <p>
            Ne donnez aucune explication à la table. Chaque essai du Numidium laisse passer un morceau d’une autre histoire du monde, et celui-ci en vient. Les joueurs comprendront au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le contact est en voyage">
        <p>
          Aux archives de Haltevoie comme au comptoir de Sentinelle, on répond la même phrase aux visiteurs : « Parti en voyage, on ne sait pas quand. » Pendant ce temps, un rideau bouge au premier étage. Les lettres d’Ammar ont cessé d’un coup, et le contact craint d’avoir été dénoncé. Ammar n’a pourtant livré personne.
        </p>
        <p>
          La piste passe par Pip et Nahla. Si les joueurs commencent dès le premier jour, Pip les aborde le soir et Nahla les reçoit au matin.
        </p>
        <Autrement titre="Si les joueurs montrent le bâton en os ou guettent le contact dans la rue">
          <p>
            Ils gagnent du temps. Le contact reconnaît le bâton d’Ammar, le recouvre de sa main et regarde autour de lui. « Pas ici ! Chez Nahla, la libraire. » Il s’éloigne au pas de course, et il viendra au rendez-vous. Le groupe n’a plus besoin de Pip.
          </p>
        </Autrement>

        <BookHeading>Pip vend un raccourci</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, treize ans, est le garçon de courses de la Lanterne sourde. Il a écouté le groupe interroger la moitié du quartier, et il s’assoit à leur table dans un manteau trois fois trop grand.
        </p>
        <p>
          « Vous demandez ça tout haut, vous ? Il est pas en voyage, votre ami, il a commandé un pâté hier. Faut passer par madame Nahla, la libraire. Je lui porte un mot, c’est deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>
        <p>
          Il lit tout le courrier qu’il transporte, celui du groupe compris, et l’avoue sans gêne si on le lui demande. Il a menti jusqu’ici aux inconnus qui le paient pour surveiller les clients.
        </p>

        <BookHeading>Le livre de Nahla</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> tient une minuscule librairie au nord-ouest du marché, et organise dans son arrière-boutique des rendez-vous discrets. Un chiffon étouffe la clochette de l’entrée. Elle examine les chaussures des visiteurs, puis leurs mains, et leur verse du thé. Elle peut leur amener le contact ce soir, contre un service.
        </p>
        <p>
          « Hier, le Thalmor m’a réclamé un relevé de mines. J’ai juré que je ne l’avais jamais eu. Il est chez la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie du traducteur, avec mon nom sur la première page. Vous me le rapportez, et ce soir vous voyez votre ami. »
        </p>
        <p>
          Pourquoi pas elle ? « Un homme surveille la petite, et moi, tout le quartier me connaît. Vous, vous êtes arrivés hier. Encore un peu de thé ? »
        </p>

        <BookHeading>L’homme aux poissons</BookHeading>
        <p>
          Sera, vingt ans, est figée au coin de sa rue, un peu au nord du marché, son sac serré contre elle. Elle vit à vingt pas de là, chez Théodric Marelle, un des derniers traducteurs du dwemer. Le Thalmor force le vieil homme à travailler et fait suivre son apprentie pour le tenir en respect. Son surveillant est planté devant le poissonnier depuis une demi-heure. Il a déjà reposé quatre fois le même poisson, et le marchand commence à lui en vouloir.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          « Le livre ? Oui, pardon, dans mon sac. Ne vous retournez pas ! Enfin si, mais pas tous. L’homme aux poissons, il était là pour le pain, il était là pour l’encre. Si je rentre, il saura où j’habite. Il le sait déjà, non ? Pardon. »
        </p>
        <p>
          Le livre change de main en un instant, et rien n’oblige le groupe à rester. Sera demande pourtant s’il connaît un endroit où dormir cette nuit. Maren peut cacher une personne. Sans aide, la jeune femme sera enlevée avant le matin, pour obliger son maître à obéir.
        </p>
        <Choix
          options={[
            {
              quoi: 'La conduire discrètement chez Maren',
              test: 'Furtivité DD 12, en groupe',
              suite: 'La foule du marché avale tout le monde. Au dispensaire, Sera reçoit un tablier et un seau. Une bonne ruse pour retenir l’homme donne +2.',
              rate: 'elle est à l’abri, mais il pourra décrire ses sauveurs. Attention +1.'
            },
            {
              quoi: 'Assommer l’homme aux poissons',
              prix: 'Attention +1',
              suite: 'Attiré dans la ruelle voisine, ce soldat du Thalmor en civil se bat seul. Il avoue que Vaelor le paie pour suivre Sera, et n’en sait pas plus. La voie est libre jusqu’au dispensaire, mais son absence se remarque le soir.'
            },
            {
              quoi: 'Partir avec le livre',
              suite: 'Nahla tient sa promesse. Au matin, Pip annonce l’enlèvement de Sera, et il ne demande pas d’argent.'
            },
            {
              quoi: 'Payer Nahla au lieu de rendre service',
              prix: '20 septims',
              suite: 'Un porteur va chercher le livre. Sera est enlevée la nuit suivante.'
            }
          ]}
        />
        <p>
          En sûreté, Sera a quelque chose à offrir. Elle a lu en chemin un billet du Thalmor destiné à son maître. Il doit traduire un texte demain soir devant plusieurs Hauts-Elfes, chez lui à Haltevoie, à l’entrepôt des Trois Jarres à Sentinelle. Elle connaît les lieux et les dessine, ce qui donne +2 au premier jet du groupe pendant la réunion.
        </p>
      </BookSection>

      <BookSection title="Le rendez-vous du deuxième soir">
        <p>
          Nahla baisse le rideau de la librairie et conduit le groupe dans l’arrière-boutique, ou à la cave si l’Attention atteint 3. Le contact a gardé son manteau et pris la chaise la plus proche de la sortie. Il n’a pas touché à son thé. « Qui vous envoie ? »
        </p>
        <p>
          Laissez les joueurs penser au bâton en os. S’ils l’oublient, il insiste : « Notre ami ne vous a rien donné pour moi ? » Il sort sa propre moitié, l’approche de la leur, et le bâton redevient entier. Sa première question est pour Ammar. Est-il vivant ? Selon le scénario 3, les personnages peuvent le rassurer, ou lui apprendre qu’il est prisonnier.
        </p>
        <p>
          Puis il découvre les trois plumes, sur le cachet du dossier, sur la copie de S’rifa ou sur l’avis de recherche. Il se lève et va pousser le verrou. Si Ammar leur a donné son conseil au scénario 3, les joueurs reconnaîtront le signe qu’ils attendaient : ils peuvent rester.
        </p>

        <BookHeading>Celinne à Haltevoie</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste, chignon blanc et lunettes au bout d’un cordon, parle lentement et corrige les fautes des autres. Elle a signé elle-même l’ordre qui réservait les neuf rayons au Thalmor, et elle en a honte.
        </p>
        <p>
          « Je vais être franche, j’ai failli ne pas venir. J’ai une place à perdre, et j’y tiens. Mais on me prend mes livres un par un, et je veux savoir pourquoi. Posez ça sur la table. Pas sur le thé, je vous prie. »
        </p>

        <BookHeading>Salim à Sentinelle</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, gros négociant du quai, embrasse les gens avant de connaître leur nom. Il loue son entrepôt des Trois Jarres à une maison de commerce au cachet de trois plumes. Il sait depuis des mois qu’elle n’existe pas, et il encaisse quand même le loyer.
        </p>
        <p>
          « Buvez, buvez d’abord. Montrez. » Il tient la feuille à bout de bras et plisse les yeux. « Ah. Ah non. Ces caisses, c’est mon quai, et c’est ma signature. On m’avait dit des chaudrons. Des chaudrons ! On va me pendre. J’ai trois filles, moi. »
        </p>

        <Choix
          options={[
            {
              quoi: 'Gagner sa confiance',
              test: 'Discours ou Savoir DD 13',
              suite: 'Le bâton d’Ammar donne +2. Le contact, rassuré, partage tout ce qu’il comprend.',
              rate: 'il explique aussi, mais il exige un gage, une belle arme ou une feuille du dossier. Il le rendra après la réunion.'
            }
          ]}
        />

        <BookHeading>Les trois feuilles expliquées</BookHeading>
        <p>
          <strong>La liste d’achats.</strong> Rotules, tuyaux de cuivre, joints larges comme des roues de chariot. « Des rotules, répète le contact. Pour des genoux de quelle taille ? » Il en déduit une machine énorme, montée près d’Alinor, la capitale des Hauts-Elfes, et n’ira pas plus loin.
        </p>
        <p>
          <strong>La carte.</strong> L’Airain creux est à deux jours de marche, dans la montagne. Le sentier part d’une borne de pierre numéro sept, et toutes ces bornes sont oubliées depuis longtemps. Le relevé de Nahla en montre des dizaines, sans aucun numéro.
        </p>
        <p>
          <strong>L’ordre.</strong> « Terminez les achats avant l’hiver. Faites taire tous ceux qui ont lu ces comptes. » Il est signé Vaelion Sul, un archimage haut-elfe, le grand ennemi de la campagne. Le contact s’aperçoit qu’il vient de les lire, lui aussi, et retourne la feuille face contre table. « Combien de personnes sont au courant ? » Laissez les joueurs compter.
        </p>
        <Autrement titre="S’il manque des feuilles">
          <p>
            Les personnages rapportent les souvenirs de S’rifa ou d’Ammar, et le contact complète avec les siens. Cela suffit pour trouver la ruine. Devant un tribunal ou un conseiller de l’Empire, en revanche, il faudra les originaux.
          </p>
        </Autrement>

        <BookHeading>Trois livres et quatre chaises</BookHeading>
        <p>
          Le contact a gardé le pire pour la fin. Celinne doit faire livrer demain trois livres sur les Dwemers et quatre chaises chez Marelle, une heure après le coucher du soleil. Salim, lui, a reçu la consigne d’allumer les lampes des Trois Jarres à la même heure et de renvoyer son gardien.
        </p>
        <p>
          « Quatre chaises, donc quatre personnes. J’y serais bien allé, mais ils connaissent ma tête. »
        </p>
        <p>
          Il attend une offre des personnages. Si personne n’en fait, Nahla demande combien ils prendraient pour écouter aux portes. S’ils objectent que le Thalmor les cherche aussi, le contact en convient, puis ajoute qu’on les cherche dans les auberges, et sûrement pas au grenier.
        </p>

        <BookHeading>Une cachette pour les papiers</BookHeading>
        <p>
          Au moment de partir, le contact s’inquiète d’une fouille et propose de mettre le dossier à l’abri. Accepter en fait un allié : il viendra tirer le groupe de prison en cas d’arrestation.
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser Celinne copier le dossier (Haltevoie)',
              suite: 'Le groupe garde ses feuilles, et l’archiviste conserve un double chez elle. Le Thalmor pourrait mettre la main dessus.'
            },
            {
              quoi: 'Laisser Salim cacher le dossier (Sentinelle)',
              suite: 'Il l’enfouit dans un chargement de sel jusqu’au départ pour la ruine.'
            },
            {
              quoi: 'Refuser',
              suite: 'Vexé, le contact reste aimable et utile, mais n’interviendra pas en cas d’arrestation.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La réunion secrète">
        <p>
          Le troisième jour appartient aux joueurs. Ils peuvent repérer les lieux sans jet, avec le plan sous les yeux, acheter des cordes ou emprunter des tabliers de porteur. Marelle est inaccessible, un soldat l’accompagne partout. Le soir, deux soldats en civil gardent la porte de la rue et négligent le reste.
        </p>
        <p>
          Demandez à chacun sa cachette. S’y glisser ne coûte aucun jet. Toutes permettent de voir la pièce, à condition d’y coller un œil. Si plusieurs personnages partagent la même fente, demandez qui regarde et qui écoute.
        </p>

        <BookHeading>Chez Marelle à Haltevoie</BookHeading>
        <p>
          Le traducteur habite au troisième étage, rue des Relieurs. Sur le palier de l’escalier de service, la serrure est large et sans clé. Prévenez ceux qui montent que la sixième marche grince. Le balcon d’en face donne sur la fenêtre éclairée. Au grenier, accessible par les toits, une lame disjointe laisse passer la lumière le long de la cheminée, et les voix avec.
        </p>
        <p>
          La chambre voisine est vide. Elle communique avec la grande pièce, et sa porte sur le palier est fermée à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>Aux Trois Jarres à Sentinelle</BookHeading>
        <p>
          Le bureau occupe le fond de l’entrepôt, côté quai. Dans la grande salle, des porteurs finissent leur journée, et un faux porteur passe devant la porte entrouverte autant de fois qu’il a de caisses. Une trappe à marchandises descend au sous-sol, d’où l’on rampe jusqu’aux planches mal jointes du bureau. Sur le toit, la tour à vent, une cheminée d’aération, donne droit sur la table.
        </p>
        <p>
          La réserve voisine est vide. Elle communique avec le bureau, et ses portes sur le quai et la grande salle sont fermées à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Quatre personnes autour d’une lampe</BookHeading>
        <ALire>
          <p>
            Une lampe, une table, quatre chaises. Un grand Haut-Elfe aux cheveux blancs ramasse les papiers des autres et en fait une pile bien droite. Un vieil homme transpire devant un livre ouvert, à côté d’un verre d’eau plein. Un soldat barbu, un foulard au cou, fait tourner une grosse bague trop neuve à son doigt.
          </p>
          <p>
            La quatrième chaise est vide. Son occupant est resté debout près de la porte, un carnet à la main. Il porte un long manteau brun. L’elfe aux cheveux blancs aligne le dernier papier, et sans lever les yeux, il dit : « Deux semaines, Vaelor. »
          </p>
        </ALire>
        <p>
          Si le groupe a bu avec Vaelor, il le reconnaît maintenant, et il apprend son nom. Le vieil homme est Marelle. L’elfe aux cheveux blancs est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, le chef de cette réunion et le fournisseur du chantier d’Alinor. Le soldat est <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, un capitaine mercenaire que les joueurs retrouveront au scénario 7. Insistez sur son foulard et sur sa bague aux trois plumes.
        </p>
        <p>
          La conversation s’entend sans jet. Elle se joue en trois morceaux. Entre deux, laissez les personnages chuchoter, changer de place ou s’en aller.
        </p>
        <p>
          « Ils viendront, répond Vaelor. Ils ont nos papiers et ils ne savent pas les lire. »
        </p>
        <p>« Et celui qui les lira pour eux ? »</p>
        <p>« Je compte sur eux pour me le présenter. »</p>
        <p>
          Le contact est donc en danger, et par leur faute. Quand la table a réagi, Syllandil pousse le verre vers le traducteur.
        </p>
        <p>« Vous n’avez pas bu, maître. »</p>
        <p>
          « Si, si. Tout à l’heure. » Marelle tourne une page, puis la retourne. « C’est ma petite Sera. Elle n’est pas rentrée. Vos hommes ne l’auraient pas croisée ? »
        </p>
        <p>
          Si le groupe a caché Sera, Syllandil l’ignore et jette un regard à Vaelor. « Nous allons nous renseigner. Prenez votre temps, ce passage est difficile. » S’il la détient, il pose la main sur l’épaule du vieil homme. « Elle dîne. Vous la rejoindrez, la traduction finie. »
        </p>
        <p>Cassian attend la fin du paragraphe, puis il se racle la gorge.</p>
        <p>
          « Désolé, mais j’ai des gens à nourrir. Qu’est-ce qu’on va chercher, dans votre Airain creux ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste au départ. Trois bergers du col sont partis en éclaireurs il y a une semaine, vous suivrez leurs traces. »
        </p>
        <p>« Et qu’est-ce qu’ils racontent, ces bergers ? »</p>
        <p>
          Syllandil redresse sa pile. « Rien, pour le moment », dit Vaelor. Cassian cesse de tourner sa bague.
        </p>

        <BookHeading>Vous restez ?</BookHeading>
        <p>
          Dites aux joueurs qu’ils ont déjà l’essentiel : des mercenaires vont piller l’Airain creux, et les bergers envoyés en premier ne donnent plus de nouvelles. Ils peuvent partir. S’ils restent, trois renseignements sont encore à prendre, avec un seul essai par personnage. Après chaque essai, montrez le chiffre de l’Attention et reposez la question. À 6, passez à la fin de la réunion.
        </p>
        <Choix
          titre="Trois choses à apprendre"
          options={[
            {
              quoi: 'Entendre la date du départ',
              test: 'Furtivité DD 12',
              suite: 'Cassian la demande à voix basse, il faut se rapprocher. L’expédition part dans huit jours, et ses éclaireurs dans quatre.',
              rate: 'Vaelor tourne la tête, et le personnage recule trop tôt. Le contact trouvera la date, mais il y perdra une journée, prise sur l’avance du groupe.'
            },
            {
              quoi: 'Suivre la traduction de Marelle',
              test: 'Perception DD 12',
              suite: 'Le vieux texte décrit la ruine. La grande porte est condamnée, et l’on entre par « le grand puits ». Le groupe emportera des cordes et aura +2 à la descente, au scénario 6.',
              rate: 'seul le mot « puits » lui parvient. Pas de bonus.'
            },
            {
              quoi: 'Lire la feuille posée près de la lampe',
              test: 'Crochetage DD 13 ou Illusion DD 15',
              suite: 'Par la pièce voisine, une fois la serrure crochetée, ou grâce à un sort qui détourne les regards. C’est une liste de paiements : la Lanterne sourde, une somme, trois dates. Quelqu’un renseigne donc le Thalmor depuis l’auberge. Le groupe aura +2 à son enquête du scénario 5.',
              rate: 'un bruit, et quatre têtes se lèvent. Le personnage s’éclipse sans avoir rien lu.'
            }
          ]}
        />

        <Autrement titre="Si le groupe attaque la réunion">
          <p>
            Avertissez les joueurs que le vacarme ameutera la rue. Les deux soldats montent au premier cri, et Vaelor se bat jusqu’à sa première blessure. Syllandil noie alors la pièce dans la fumée et l’emmène avec lui. Cassian reprend son manteau. « Désolé. On ne m’a pas payé pour ça. »
          </p>
          <p>
            Marelle, réfugié sous la table, livre les trois renseignements au groupe. L’Attention monte de 2.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe ameute la foule de Sentinelle">
          <p>
            Les quatre participants filent par le quai avant d’avoir rien dit d’utile. L’Attention monte de 2. La foule brûle les Trois Jarres, et Salim, ruiné, se réfugie dans la cave de Nahla.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe ne va pas à la réunion">
          <p>
            Un porteur bavard apprend au contact l’existence de l’expédition. Il lui faut une journée de plus pour en obtenir la date. Les deux autres renseignements sont perdus.
          </p>
        </Autrement>
        <Autrement titre="Si un joueur s’étonne que le Thalmor se cache à Haltevoie">
          <p>
            Il a raison, la loi le protège. Mais Vaelion Sul construit sa machine à l’insu d’une partie du Thalmor, et Syllandil évite les justiciers de la ville autant que les personnages.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un homme de trop dans la rue">
        <p>
          Vaelor sort le premier et retrouve Oren au coin de la rue. Si le greffier avait une seconde page à vendre, ajoutez 1 point. Le chiffre de l’Attention décide de la suite.
        </p>
        <p>
          <strong>À 2 ou moins,</strong> les quatre chaises se vident une par une et la rue redevient calme.
        </p>
        <p>
          <strong>De 3 à 5,</strong> Vaelor possède une description du groupe, et il a posté un troisième homme sous un porche. Celui-ci laisse sortir les personnages, relève sa lanterne et siffle.
        </p>
        <p>
          <strong>À 6,</strong> toute une troupe les attend. Passez à « Si le groupe se fait arrêter ».
        </p>
        <Choix
          titre="Quand l’homme siffle"
          options={[
            {
              quoi: 'Le semer dans les ruelles',
              test: 'Athlétisme ou Furtivité DD 12, en groupe',
              suite: 'Trois tournants, une cour, un étal renversé, et le marché les cache.',
              rate: 'Vaelor en personne les talonne. Un sac jeté dans ses jambes suffit à le retenir, et l’Attention ne monte pas. S’ils tiennent à leurs sacs, il voit un visage en pleine lumière. Attention +1.'
            }
          ]}
        />
        <p>
          Au dernier carrefour, Vaelor rappelle ses hommes. Un personnage tapi derrière un tonneau l’entend. « Laissez. On ne court pas après des invités. Demain, trouvez-moi leur auberge, et surtout leurs amis. »
        </p>
        <Autrement titre="Si le groupe suit quelqu’un après la réunion">
          <p>
            Furtivité DD 13. Syllandil regagne sa salle d’interrogatoire, décrite dans « Si Sera a été enlevée ». Vaelor fait trois fois le tour du marché et disparaît. Cassian boit une bière, laisse un pourboire et va se coucher.
          </p>
        </Autrement>

        <BookHeading>Marelle et le verre d’eau</BookHeading>
        <p>
          Le vieux traducteur est maintenant seul, chez lui à Haltevoie, ou sur le chemin du retour, le long du quai de Sentinelle. En voyant approcher des inconnus, il lève les mains. « J’ai tout traduit, je vous le jure. Où est-elle ? »
        </p>
        <p>
          Si le groupe a sauvé Sera, il s’assoit par terre et pleure. Il refuse qu’on lui donne l’adresse, de peur de l’avouer un jour. Pour remercier les personnages, il leur révèle l’entrée par le grand puits, avec le même +2 pour la descente. S’ils l’ont déjà, il leur donne un renseignement manqué pendant la réunion.
        </p>
        <p>
          Un joueur proposera sans doute de le cacher lui aussi. « Et demain, qui chercheront-ils, si je disparais ? » Il continuera de traduire, le plus lentement possible.
        </p>
        <Autrement titre="Si Sera a été enlevée">
          <p>
            Marelle a reconnu le châle de son apprentie sur le bras d’un garde, et il l’a suivi. Il mène le groupe à la salle d’interrogatoire de Syllandil, un bureau voisin des archives à Haltevoie, la cale d’un navire à Sentinelle. Une lampe brûle à l’intérieur, et l’on entend Sera s’excuser.
          </p>
          <p>
            Deux soldats en civil tiennent la porte. Le groupe peut les contourner (Furtivité DD 12, en groupe) ou se battre, ce qui coûte 1 point d’Attention. Sera court ensuite chez Maren, et son maître révèle l’entrée par le grand puits.
          </p>
          <p>
            Si les personnages refusent d’y aller, Marelle les regarde s’éloigner. Syllandil gardera la jeune femme jusqu’au départ de l’expédition, puis il la renverra chez elle. Ni elle ni son maître ne leur adresseront plus la parole.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Si le groupe se fait arrêter">
        <p>
          Cette scène peut tomber n’importe quand, dès que l’Attention touche 6. À Haltevoie, un capitaine de la garde présente une convocation tamponnée et leur demande de le suivre, un peu gêné. À Sentinelle, un sac leur tombe sur la tête, et ils se réveillent dans la cale d’un navire. Dans les deux cas, ils n’ont plus ni armes ni bagages.
        </p>
        <Autrement titre="Si les joueurs résistent">
          <p>
            Ils affrontent quatre gardes à Haltevoie, quatre soldats en civil à Sentinelle. En cas de victoire ou de fuite, ils passent la nuit dans la cave de Nahla et l’Attention retombe à 4 au lieu de 3. En cas de défaite, ils se réveillent devant Syllandil.
          </p>
        </Autrement>
        <ALire>
          <p>
            Un grand Haut-Elfe aux cheveux blancs écrit sous une lampe. Il vous fait asseoir d’un geste et finit sa ligne. Vos armes sont rangées contre le mur, de la plus longue à la plus courte. À sa droite est posé un gros registre, celui de la porte du sud.
          </p>
          <p>
            « Pardonnez-moi, le garde écrit “intérogatoire”, avec un seul r. » Il corrige, sèche l’encre et lève enfin les yeux. « On nous a volé un dossier. Vous l’avez lu, ce n’est pas grave. Qui d’autre ? »
          </p>
        </ALire>
        <p>
          L’inquisiteur <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> est chargé de faire taire tous les lecteurs du dossier, et il lui faut leurs noms. Il compte relâcher les personnages, puis les faire suivre. Annoncez seulement aux joueurs qu’ils sortiront vivants, et gardez pour vous la raison.
        </p>
        <p>
          Il répète sa question autant de fois qu’il le faut, sans élever la voix. Si les joueurs se taisent, il ouvre le registre et suit une ligne du doigt. « Alors je vais demander à la personne qui vous a logés. » Il envoie chercher Bren, ou Maren s’ils dormaient chez elle. Bientôt, ils entendent son pas dans la pièce voisine, puis la même question, posée tout aussi doucement. Demandez-leur ce qu’ils font.
        </p>
        <p>
          S’ils l’interrogent sur la machine d’Alinor, il s’arrête d’écrire. « J’ai posé la question, moi aussi. Je ne vous le conseille pas. » Il n’en sait réellement rien, et il a peur de l’apprendre.
        </p>
        <p>
          Toute feuille trouvée sur eux est perdue. Le chargement de sel de Salim, lui, n’est pas fouillé. Même sans carte, le groupe retrouvera la ruine : il l’a étudiée chaque soir pendant dix jours de route.
        </p>
        <Choix
          titre="Quatre façons de répondre"
          options={[
            {
              quoi: 'Mentir, ou donner le nom d’un ennemi ou d’un mort',
              test: 'Discours DD 15',
              suite: 'Syllandil note tout et les libère. Vaelor part sur une fausse piste.',
              rate: 'il les libère avec le même sourire. Il n’a rien cru, et Vaelor les suit. Ouvrez « Si Vaelor suit le groupe ».'
            },
            {
              quoi: 'Échanger une feuille cachée contre la liberté',
              suite: 'Syllandil l’envoie chercher et respecte sa parole. Si elle dormait dans le sel de Salim, le marchand est compromis et se réfugie chez Nahla.'
            },
            {
              quoi: 'Livrer un ami',
              suite: 'La porte s’ouvre aussitôt. Des soldats partent la nuit même arrêter cette personne. Ouvrez « Si le groupe veut prévenir l’ami dénoncé ».'
            },
            {
              quoi: 'Se taire jusqu’au bout',
              suite: 'S’il a mis leurs papiers à l’abri, le contact enivre le garde, et la porte est ouverte avant l’aube. Sinon, il faut battre les deux soldats du couloir, ou attendre le matin. Dans ce dernier cas, leur hôte sort en même temps qu’eux, la lèvre fendue, sans avoir rien dit, et Vaelor les suit.'
            }
          ]}
        />
        <p>
          On leur rend leurs armes à la sortie, et l’Attention retombe à 3.
        </p>
        <Autrement titre="Si Vaelor suit le groupe">
          <p>
            Il est seul et très patient. Le semer demande un jet de Furtivité DD 14. Autrement, il note dans son carnet la première porte où ils frappent, et l’Attention remonte à 4.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe veut prévenir l’ami dénoncé">
          <p>
            C’est probablement le contact, qui loge au-dessus de son travail, dans le nord de la ville. Un jet d’Athlétisme DD 12 en groupe permet de devancer les soldats. Il s’enfuit en chemise jusqu’à la cave de Nahla et continue d’aider les personnages, sans savoir qui a parlé, à moins qu’ils ne l’avouent.
          </p>
          <p>
            En cas d’échec, ils trouvent la porte enfoncée et la lampe encore chaude. Le contact est arrêté, et le double de Celinne saisi. Les feuilles cachées par Salim sont sauves, car Nahla les a tirées du sel à temps. Elle remplacera le contact jusqu’au scénario 8.
          </p>
          <p>
            Si le nom livré est celui de Nahla ou d’un autre habitant, Pip l’a prévenu et les soldats trouvent la maison vide.
          </p>
        </Autrement>
        <Autrement titre="Si l’arrestation précède la réunion">
          <p>
            Libérez le groupe au plus tard l’après-midi du troisième jour. S’il ne connaît pas encore le contact, Pip l’attend devant la porte et le conduit tout droit chez Nahla.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'À Haltevoie, pour l’arrestation. Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '1 à 4 selon la scène', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur du dossier.' },
          { nom: 'Espion Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. S’enfuit dès sa première perte de Santé.' }
        ]}
      />

      <BookSection title="Une soupe chez la libraire">
        <p>
          La soirée s’achève chez Nahla, à la cave si l’Attention est à 3 ou plus. Prenez dix minutes pour remettre l’histoire en ordre avec les joueurs.
        </p>
        <ALire>
          <p>
            La porte s’ouvre avant que vous ayez frappé. Nahla vérifie la rue, tire le verrou et vous pousse vers la chaleur et l’odeur d’oignon. Entre deux piles de vieux papiers, Pip dort dans son manteau.
          </p>
          <p>
            Au fond, une bougie presque finie éclaire une carte des montagnes, déchirée aux plis, et trois lettres coincées sous un verre. Votre contact est debout. Il vous compte des yeux, et quand le compte est bon, il se rassoit. Nahla remplit les bols. « Alors ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs tout raconter. Le contact leur donne le nom de Syllandil s’il leur manque, et rend le gage qu’il avait pris. Quand il apprend que Vaelor compte sur eux pour le trouver, Celinne et Salim ne réagissent pas de la même façon.
        </p>
        <p>
          « Se le faire présenter, répète Celinne, très calme. Il s’exprime bien, au moins. Nahla, je dormirai ici. »
        </p>
        <p>
          « Mes filles partent demain chez leur tante, dit Salim. Demain matin. » Il ressert tout le monde, y compris ceux qui n’ont pas fini.
        </p>
        <p>
          Puis le contact pose le doigt sur la carte et fait le point. Il ne parle des huit jours que si le groupe a entendu la date.
        </p>
        <p>
          « Près d’Alinor, ils montent une machine, et votre ruine contient quelque chose qui leur manque. Leurs mercenaires partent dans huit jours. Vous pouvez y être en deux. Il ne nous manque que la borne sept. »
        </p>
        <p>
          « Juste ça », dit Nahla en ramassant les bols.
        </p>
        <p>
          Les joueurs demanderont s’il existe une liste des bornes. À Haltevoie, elle est partie par bateau pour Alinor le mois dernier, et c’est Celinne qui a signé le bon. À Sentinelle, les caravanes ont abandonné ces bornes du temps du grand-père de Salim, et la liste avec elles.
        </p>
        <p>
          Restent les trois lettres, trois appels à l’aide que la garde a refusés. Deux arrivent du pied de la montagne, tout près de la ruine. La dernière est de Bren, dont les clients se font voler et lire leur courrier. Pour le contact, l’un de ces malheureux a forcément croisé les hommes du Thalmor. « Demain matin, à la Lanterne sourde. Ce soir, vous dormez debout. »
        </p>
        <p>
          Arrêtez-vous là. Le scénario 5 reprend à l’auberge le lendemain, ou un jour plus tard si le contact doit chercher la date du départ. Après une nuit en prison, jouez cette soupe le lendemain soir.
        </p>
        <Autrement titre="Si le contact a été arrêté">
          <p>
            Sa chaise est vide dans le texte à lire. Nahla s’y assoit, fait le point elle-même et montre les lettres. Si les personnages lui avouent qu’ils l’ont dénoncé, elle leur demande quand ils comptent réparer ça.
          </p>
        </Autrement>
        <RuleBox title="La disparition des Dwemers" label="Une légende à raconter">
          <p>
            Si un joueur demande où sont passés les Dwemers, le contact lui répond.
          </p>
          <p>
            « Personne ne le sait. On n’a trouvé ni champ de bataille ni cimetière. Un jour, ils étaient à table, à l’atelier, dans leurs bains. L’instant d’après, dans toutes leurs villes à la fois, il ne restait que des vêtements vides, encore boutonnés. Mon maître disait qu’ils avaient raté quelque chose. J’ai toujours eu peur qu’ils l’aient réussi. »
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée pendant ces trois jours. Reportez ensuite l’Attention sur votre feuille et cochez les lignes qui concernent votre table. L’Avance, qui apparaît ici, compte les jours restants avant le départ des éclaireurs ennemis. Sa règle ouvre le scénario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a au moins 1 point d’Attention.', change: 'Il garde ce chiffre au début du scénario suivant.', quand: 'Scénario 5' },
            { fait: 'Il connaît la date du départ.', change: 'Il commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Il ne la connaît pas.', change: 'Il commence avec 3 points d’Avance, car le contact perd une journée à la chercher.', quand: 'Scénario 5' },
            { fait: 'Il connaît l’entrée par le grand puits.', change: 'Il emporte des cordes et a +2 à la descente.', quand: 'Scénario 6' },
            { fait: 'Il a lu la liste de paiements.', change: '+2 à l’enquête sur les vols de l’auberge.', quand: 'Scénario 5' },
            { fait: 'Celinne a copié le dossier.', change: 'Son double vaudra les originaux devant les puissants de l’Empire. Si l’Attention arrive à 6 avant le départ, le Thalmor le trouve chez elle.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Il est introuvable. Salim le rend au départ, ou Nahla s’il a été arrêté.', quand: 'Scénario 5' },
            { fait: 'Le Thalmor a saisi des feuilles pendant l’interrogatoire.', change: 'Le groupe aura moins de preuves à montrer dans la capitale de l’Empire.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla le remplace, et elle se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire ne peut plus cacher personne d’autre.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentre chez son maître au départ de l’expédition, et tous deux refusent de parler au groupe. Maren a encore une place.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
