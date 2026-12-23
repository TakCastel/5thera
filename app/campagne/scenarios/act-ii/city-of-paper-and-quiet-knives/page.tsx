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
          Vos joueurs arrivent dans une grande ville où ils ne connaissent personne, avec une carte volée aux Hauts-Elfes au fond d’un sac. Elle mène à une ruine perdue dans la montagne, mais elle est couverte de chiffres et de signes qu’ils n’arrivent pas à lire. Une seule personne ici saurait les aider, et elle a si peur d’être arrêtée qu’elle se cache.
        </p>
        <p>
          Il va falloir la trouver, puis la convaincre qu’ils ne sont pas venus la piéger. Elle leur lira la carte, et elle leur parlera d’une réunion que les Hauts-Elfes tiennent en secret le lendemain soir. En allant l’écouter, cachés derrière une cloison ou sous un plancher, ils apprendront que l’ennemi s’apprête à fouiller la même ruine qu’eux.
        </p>
        <p>
          Tout cela prend trois jours, et pendant ces trois jours, un espion très poli fait le tour de la ville en demandant si on a vu passer des étrangers. Chaque fois que le groupe pose une question, il apprend quelque chose, et quelqu’un se souvient de lui. Laissez les joueurs se méfier de tout le monde et demandez-leur souvent qui parle, et sous quel nom.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le Thalmor, le parti qui gouverne les Hauts-Elfes, achète en secret de vieilles machines. Elles ont été construites par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années, et il s’en sert pour remonter un géant de métal, le Numidium. Un comptable, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a découvert ces achats et volé trois feuilles qui les prouvaient. Au premier scénario, le Thalmor a attaqué Fort Brisegrès, la prison où l’on gardait Ammar et ses feuilles, et les personnages en ont profité pour s’évader.
        </p>
        <p>
          La justicière Larethil devait les rattraper, et elle les a perdus à la frontière. Ses chefs l’ont punie, puis ils ont confié l’affaire à l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe bien élevé qui vivait déjà en ville. Vaelor s’est dit que des gens qui portent des papiers pareils viendraient forcément les faire lire ici, et il a décidé de les attendre.
        </p>
        <p>
          Depuis, il passe chaque jour chez les aubergistes, les guérisseurs et les marchands. Il veut reprendre les trois feuilles, ou la copie de la carte si le Thalmor a déjà récupéré les feuilles, et il veut le nom de tous ceux qui les ont lues. Si les joueurs ne font pas attention, il trouvera aussi la personne qu’ils sont venus voir.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Demandez aux joueurs ce qu’il y a dans leurs sacs, parce que tout le chapitre en dépend.
        </p>
        <p>
          Ils ont peut-être le dossier, c’est-à-dire l’étui de cuir où sont rangées les trois feuilles d’Ammar. La première est une longue liste de pièces de machines. La deuxième est la carte d’une ruine qui s’appelle l’Airain creux. La troisième est un ordre, celui de faire taire tous ceux qui ont lu ces papiers. L’étui est fermé par un cachet de cire où l’on voit trois plumes autour d’un œil, la marque secrète du Thalmor.
        </p>
        <p>
          S’ils n’ont pas le dossier, ils ont une copie de la carte. S’rifa, une contrebandière enfermée au fort avec eux, l’avait recopiée en cachette avant l’attaque.
        </p>
        <p>
          Ils ont enfin la moitié d’un petit bâton en os. Ammar l’avait fendu dans la longueur, comme font les caravaniers pour se reconnaître entre eux, et il avait envoyé l’autre moitié à une personne de confiance, ici, en ville. Ils s’écrivaient tous les mois sans s’être jamais rencontrés. C’est cette personne que le groupe vient voir. Comme son nom change selon la ville que les joueurs ont choisie, nous l’appellerons « le contact ».
        </p>
        <p>
          Côté argent, le groupe a une vingtaine de septims, les pièces d’or de l’Empire, ou rien du tout s’il a perdu ses affaires au fort. Il ne pourra pas tout s’offrir dans ce chapitre, à moins de vendre quelque chose. Une bonne arme vaut trente septims.
        </p>
        <RuleBox title="Ce que le Thalmor sait du groupe" label="Règle">
          <p>
            Prenez une feuille, écrivez « Attention » en haut et posez-la au milieu de la table. Vous allez y noter un chiffre, de 0 à 6, pendant ce chapitre et le suivant. Plus il monte, plus Vaelor est près de trouver les personnages.
          </p>
          <p>
            <strong>Au départ,</strong> le groupe a 0 point. Il en a 1 si le Thalmor connaît déjà les visages des personnages, comme vous l’avez noté à la fin du scénario 3. Ajoutez-en 1 s’ils se promènent en ville avec des armes, ou dans des habits de la Légion, l’armée de l’Empire.
          </p>
          <p>
            <strong>Chaque jet raté en ville</strong> ajoute 1 point. S’il manque de 1 à 4 points pour réussir, les personnages obtiennent quand même ce qu’ils voulaient, et ce point d’Attention est leur petit ennui. S’il en manque 5 ou plus, le jet est vraiment raté, et vous lisez ce qui est écrit après « Raté ».
          </p>
          <p>
            Un jet raté ne coûte jamais plus de 1 point, même quand tout le groupe le fait ensemble, sauf si le texte dit 2. Les jets d’un combat ou d’un interrogatoire n’ajoutent rien.
          </p>
          <p>
            <strong>À 3 points,</strong> Vaelor a leur description. L’aubergiste prévient le groupe qu’on est venu poser des questions, et il lui conseille d’aller dormir chez Maren, la guérisseuse. Le contact prend peur lui aussi, et il ne veut plus voir personne ailleurs que dans la cave de la librairie.
          </p>
          <p>
            <strong>À 6 points,</strong> Vaelor les fait arrêter. Jouez la partie « Si le groupe se fait arrêter », plus bas sur cette page. Quand ils en sortent, le chiffre redescend à 3.
          </p>
          <p>
            <strong>Pour le faire baisser,</strong> il y a trois moyens, et chacun ne marche qu’une fois. Le groupe perd 1 point s’il change de vêtements et d’auberge, 1 s’il paie quelqu’un pour corriger un registre ou une description, et 1 s’il reste caché une journée entière.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Haltevoie ou Sentinelle">
        <p>
          À la fin du scénario 3, les joueurs ont choisi leur ville. Ce sont deux ports qui se font face, de chaque côté de la baie d’Iliaque, et l’histoire y est presque la même. Lisez seulement la partie qui vous concerne.
        </p>

        <BookHeading>Si vous jouez à Haltevoie</BookHeading>
        <p>
          Haltevoie est une ville de Hauteroche, une province de l’Empire. Ses habitants, les Bretons, descendent à la fois des hommes et des elfes qui régnaient autrefois sur la région, et beaucoup d’entre eux ont un peu de magie dans le sang. Le contact s’appelle <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Elle est archiviste, et elle travaille en haut de la colline, au nord de la ville.
        </p>
        <p>
          Quand l’Empire a signé la paix avec les Hauts-Elfes, il leur a donné le droit d’enquêter sur ses terres. Ici, le Thalmor se promène donc en plein jour, et la garde est obligée de l’aider.
        </p>
        <p>
          On vous demande des papiers pour tout, et un faux papier donne +2 aux jets de Discours. Mais si un de ces jets est raté de 5 points ou plus, on s’aperçoit que le papier est faux, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Le premier jour, faites croiser aux joueurs <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, un scribe des archives qui se plaint du Thalmor à tous ceux qui veulent bien l’écouter. Un matin, il a trouvé neuf rayons de ses livres réservés, avec interdiction d’y toucher. Ils parlent tous des Dwemers ou des lunes. Si les joueurs demandent ce que les lunes viennent faire là, Pellan n’en sait rien, et c’est justement ce qui le met en colère. La réponse, c’est que le Thalmor a besoin d’aller sur Masser, la grande lune rouge, et le groupe le découvrira au scénario 6.
        </p>

        <BookHeading>Si vous jouez à Sentinelle</BookHeading>
        <p>
          Sentinelle est un grand port de Lenclume, le pays des Rougegardes. Ce peuple est arrivé par la mer, il y a très longtemps, quand son propre continent a sombré. Le contact s’appelle <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Il fait passer les marchandises des caravanes aux bateaux, et son comptoir donne sur le quai, au nord de la ville.
        </p>
        <p>
          Pour avoir la paix, l’Empire avait promis aux Hauts-Elfes une partie de Lenclume. Les Rougegardes ont refusé, ils ont continué la guerre tout seuls et ils ont chassé l’envahisseur. Depuis, le Thalmor est interdit ici, et ses espions se font passer pour des acheteurs d’antiquités.
        </p>
        <p>
          Dans cette ville, tout s’achète. Si le groupe glisse une pièce à quelqu’un, il a +2 à son jet de Discours. Mais si ce jet est raté de 5 points ou plus, la personne garde la pièce et va tout raconter, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Le premier jour, faites entendre aux joueurs ce qui se raconte chez tous les marchands du port. Des étrangers achètent de la vieille ferraille dwemer au prix de l’argent, et ceux qui refusent de vendre reçoivent des menaces.
        </p>

        <Autrement titre="Si le groupe dénonce un espion du Thalmor en pleine rue">
          <p>
            À Haltevoie, c’est le personnage qui a crié que la garde arrête, et les autres doivent s’excuser et payer pour le faire sortir. À Sentinelle, la foule chasse l’espion de la ville, mais tout le monde a vu les personnages et l’Attention monte de 2. La nuit suivante, deux soldats du Thalmor habillés en civil viennent les attaquer pour se venger.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La ville et les trois jours à venir">
        <p>
          On entre par la porte du sud, et la Grande Rue monte tout droit jusqu’à la place du marché, au milieu de la ville. C’est là que se trouve la Lanterne sourde, l’auberge où descendent les voyageurs.
        </p>
        <p>
          Les joueurs auront aussi besoin de trois adresses. Lysa, qui rachète des objets volés, tient boutique dans une ruelle à l’ouest du marché. Maren, la guérisseuse, a son dispensaire à l’est, contre le rempart. Nahla, la libraire, est installée au nord-ouest, dans une rue étroite. Le contact travaille tout au nord, et c’est de ce côté-là que la réunion aura lieu. La ville se traverse à pied en vingt minutes.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Le premier jour, le groupe passe la porte et trouve un lit. Le deuxième, il rend un service à la libraire, qui lui fait rencontrer le contact le soir même. Le troisième, il se prépare, puis il va écouter la réunion à la nuit tombée.
        </p>
      </BookSection>

      <BookSection title="Un homme écrit le nom de ceux qui entrent">
        <p>
          Plus personne n’est là pour guider le groupe. Si vous jouez à Haltevoie, c’est <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire, qui l’a amené jusqu’ici, et il est reparti en lui laissant de faux papiers. Si vous jouez à Sentinelle, les personnages ont voyagé avec le marchand <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, qui vient de les quitter pour entrer par la porte des caravanes. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Après dix jours de route, vous êtes debout dans une file, devant la porte du sud, et la file n’avance pas. Ça sent le crottin et le poisson fumé. Devant vous, un marchand de tissus s’éponge le front, et une famille empêche sa chèvre de manger le chargement du voisin.
          </p>
          <p>
            Sous l’arche, un homme chauve est plié derrière une petite table. Il écrit dans un gros registre sans regarder personne. Puis un voyageur hésite sur le nom de son village. L’homme lève la tête, deux gardes s’approchent, et le voyageur recommence toute son histoire depuis le début. La file avance de trois pas. Il reste quatre personnes devant vous.
          </p>
        </ALire>
        <p>
          Demandez aux joueurs comment ils s’appellent aujourd’hui et ce qu’ils viennent faire en ville. Laissez-les se mettre d’accord à voix basse. S’ils traînent, la chèvre passe, et il ne reste plus que le marchand de tissus.
        </p>
        <p>
          L’homme au registre est le greffier <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>. Il est assis à cette table depuis onze ans. Il sait que la moitié des voyageurs lui mentent et ça lui est égal, tant que sa page reste propre et que la file avance.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? Alors un seul qui parle, s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous ne vendez pas. Vous rendez visite à quelqu’un, alors. À qui ? »
        </p>
        <p>
          Si on lui demande à quoi sert ce registre, il hausse les épaules. « À être rempli. Il y a un monsieur qui vient le lire le soir. Un monsieur très bien. » C’est Vaelor.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui raconter une histoire',
              test: 'Discours DD 11',
              suite: 'Oren écrit les faux noms et appelle le suivant. Les faux papiers de Riven donnent +2 à ce jet.',
              rate: 'Oren les laisse entrer, mais il écrit « à revoir » à côté de leurs noms. L’Attention monte de 1, ou de 2 s’ils lui ont montré de faux papiers.'
            },
            {
              quoi: 'Donner ses vrais noms',
              prix: 'Attention +1',
              suite: 'Vaelor a la liste des prisonniers du fort. Le soir, il lit le registre et il reconnaît les noms. L’Attention ne monte pas si Dalia, une sergente du fort, a inscrit les personnages sur la liste des morts au scénario 1.'
            },
            {
              quoi: 'Le payer pour qu’il écrive ce qu’on lui dicte',
              prix: '20 septims',
              suite: 'Oren a l’habitude et il prend l’argent. Mais il note aussi la vraie description des personnages sur une deuxième page, qu’il garde pour lui. Il la vendra à Vaelor le soir du troisième jour, et l’Attention montera de 1 à ce moment-là.'
            },
            {
              quoi: 'Entrer sans passer devant lui',
              test: 'Furtivité DD 12, en groupe',
              suite: 'On peut se cacher sous la bâche d’un chariot, ou se glisser sous l’arche pendant que tout le monde court après la chèvre. Leurs noms ne sont écrits nulle part.',
              rate: 'un garde les ramène devant la table. Oren prend leurs noms en soupirant et il écrit « à revoir » à côté. L’Attention monte de 1.'
            }
          ]}
        />
        <Autrement titre="Si le groupe veut récupérer la deuxième page d’Oren">
          <p>
            Il faut d’abord qu’il apprenne qu’elle existe. Pip, le gamin qui fait les courses de l’auberge, connaît la combine d’Oren et la raconte volontiers à ceux qui sont gentils avec lui. Jusqu’à la réunion du troisième soir, Oren leur vend cette page quarante septims, ou il l’échange contre une bonne arme.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trouver un lit et un peu d’argent">
        <p>
          Il faut maintenant un endroit où dormir, de quoi le payer, et l’adresse d’une guérisseuse au cas où. Laissez les joueurs aller voir qui ils veulent, dans l’ordre qu’ils veulent. Vaelor est déjà passé partout, et ils vont s’en rendre compte petit à petit.
        </p>

        <BookHeading>Lysa rachète les objets volés</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> vend de la vaisselle dans une ruelle, et elle gagne surtout sa vie en rachetant des objets volés. C’est une petite femme rousse et bavarde, couverte de bagues, qui surveille la rue par-dessus l’épaule de ses clients. Au fond de la boutique, un rideau cache une porte, et pour une pièce elle laisse les gens filer par là.
        </p>
        <p>
          « Oh, mon cœur, c’est joli, ça. C’est à toi ? Non, ne réponds pas. Je t’en donne la moitié et je n’ai rien vu. »
        </p>
        <p>
          Vaelor la paie pour qu’elle lui décrive les nouveaux venus, et elle n’oublie jamais un visage. Quand l’Attention arrive à 3, c’est qu’elle lui a parlé du groupe. Nahla, la libraire que les joueurs rencontreront le deuxième jour, est au courant, et elle vend ce renseignement vingt septims.
        </p>
        <Choix
          options={[
            {
              quoi: 'Vendre quelque chose à Lysa',
              suite: 'Elle paie tout de suite et ne pose aucune question. Elle ne donne que la moitié du prix, donc quinze septims pour une bonne arme.'
            },
            {
              quoi: 'Vendre à un marchand honnête',
              prix: 'Attention +1',
              suite: 'Il paie le juste prix, mais il leur fait signer un reçu. Tous les soirs, Vaelor passe chez les marchands et se fait montrer les reçus.'
            },
            {
              quoi: 'Payer Lysa pour qu’elle mente à Vaelor',
              prix: '10 septims, Attention -1',
              suite: 'Il faut d’abord savoir qu’elle le renseigne. Elle accepte tout de suite, parce que Vaelor commence à lui faire peur, et elle lui décrira des gens qui ne leur ressemblent pas du tout. Cela compte comme une description corrigée, donc ça ne marchera pas une deuxième fois.'
            }
          ]}
        />

        <BookHeading>Un homme trop poli chez la guérisseuse</BookHeading>
        <p>
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> tient le dispensaire de Mara, la déesse de la compassion, avec deux novices et des placards presque vides. Elle soigne une Blessure par nuit, sans jet. On peut aussi dormir chez elle sans donner son nom, à condition de porter les seaux d’eau et de changer les draps.
        </p>
        <p>
          À partir du deuxième jour, dès que le groupe passe la voir, elle prend un des personnages à part.
        </p>
        <p>
          « Il y a un monsieur qui vient, un Haut-Elfe. Très poli. Il me demande si j’ai soigné des brûlures. J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver dernier. Mais il reviendra, et je mens très mal, vous savez. »
        </p>
        <p>
          C’est encore Vaelor. Il parle de brûlures parce que les évadés sortent d’un fort en feu, et vos joueurs feront le lien tout seuls. Si on demande à Maren pourquoi elle les protège, elle répond que sa mère soignait déjà les blessés de la guerre sans leur demander de quel camp ils étaient, et elle tend un seau au personnage le plus proche.
        </p>

        <BookHeading>Des traces de pas à l’auberge</BookHeading>
        <p>
          La Lanterne sourde est tenue par <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, un ancien soldat qui ferme lui-même la porte de derrière tous les soirs. Le matin, il y a pourtant des traces de pas mouillés sur le plancher. Elles partent de cette porte et elles s’arrêtent net au pied de l’escalier. Montrez-les aux joueurs, avec Bren qui les essuie à quatre pattes en espérant que personne ne les a vues.
        </p>
        <RuleBox title="Une voleuse dort sous l’escalier" label="Pour le MJ">
          <p>
            Elle s’appelle Kesta Rook. Elle dort dans une petite pièce cachée sous les marches, et la nuit, elle fouille les bagages des voyageurs pour le compte du Thalmor. Elle porte une broche magique qui fait oublier son visage, donc personne ne se rappelle l’avoir vue.
          </p>
          <p>
            Les joueurs la rencontreront au scénario 5. Si l’un d’eux monte la garde dès maintenant, Kesta le voit et ne sort pas. Le matin, il n’y a aucune trace, et Bren le remarque. C’est pour ça qu’il leur demandera bientôt de s’occuper de cette affaire.
          </p>
        </RuleBox>
        <RuleBox title="Le boulanger de la Grande Rue" label="Quelque chose cloche">
          <p>
            Le premier jour, montrez aux joueurs une boulangerie qui sent bon, au coin de la Grande Rue. Le lendemain, à la même place, il y a un barbier. Il coupe les cheveux ici depuis trente ans, son père les coupait avant lui, et tous les voisins le confirment. Si un personnage se fait raser, il y a de la farine sur les pièces qu’on lui rend.
          </p>
          <p>
            N’expliquez rien aux joueurs. Chaque fois que le Thalmor essaie son géant, une autre histoire du monde passe un instant à travers la nôtre, et dans l’une d’elles, le barbier était boulanger. Ils le comprendront au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le contact ne veut voir personne">
        <p>
          Le deuxième jour, les personnages cherchent le contact, Celinne à Haltevoie ou Salim à Sentinelle. À son travail, on leur répond qu’il est en voyage. Bren, l’aubergiste, a entendu dire la même chose.
        </p>
        <p>
          C’est un mensonge. Le contact travaille tous les jours, au premier étage, les rideaux tirés, et il a demandé à ses collègues de répondre ça aux inconnus. Les lettres d’Ammar se sont arrêtées d’un coup. Il pense que son ami a été arrêté et qu’il a donné des noms. En réalité, Ammar n’a parlé de personne.
        </p>
        <p>
          Si les joueurs s’y prennent dès le premier jour, tout se passe de la même façon. Pip vient les trouver le soir, et Nahla les reçoit le lendemain matin.
        </p>
        <Autrement titre="Si les joueurs montrent le bâton en os ou attendent le contact dans la rue">
          <p>
            C’est bien vu, et ça leur fait gagner du temps. Le contact comprend qu’Ammar les envoie, mais il refuse de parler dehors. « Pas ici ! Demandez à Nahla, la libraire. » Et il s’en va presque en courant. Le groupe peut se passer de Pip, et le contact viendra au rendez-vous de Nahla.
          </p>
        </Autrement>

        <BookHeading>Pip connaît quelqu’un</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj> a treize ans et il fait les courses de l’auberge, dans un manteau d’adulte dont les manches lui tombent sur les mains. Il a entendu les personnages poser leurs questions, et il compte bien gagner deux pièces en les aidant.
        </p>
        <p>
          « Faut pas demander ça tout haut au comptoir ! Bien sûr qu’il est pas en voyage, votre ami. Mais faut passer par madame Nahla, la libraire. On lui écrit un mot et on paie quelqu’un qui le porte. Moi je peux, hein. C’est deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>
        <p>
          Si on lui demande comment il sait tout ça, il répond qu’il porte les messages et que les gens ne ferment jamais bien leurs lettres. Celle du groupe, il la lira aussi.
        </p>

        <BookHeading>La libraire demande un service</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> vend des livres, et elle arrange aussi des rendez-vous entre des gens qui ne doivent pas être vus ensemble. Sa boutique est minuscule et il y fait très chaud. Elle a bourré la clochette de la porte avec un chiffon, pour que la rue n’entende pas entrer ses clients.
        </p>
        <p>
          Elle regarde les chaussures des personnages, puis leurs mains, et elle leur sert du thé. Elle peut faire venir le contact ce soir même. Mais d’abord, elle a un ennui, et elle voudrait que le groupe s’en charge.
        </p>
        <p>
          « J’ai prêté un vieux livre à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie du traducteur. C’est un relevé de mines, avec les galeries et les chemins. Hier, le Thalmor est venu me le demander, et j’ai dit que je ne l’avais jamais eu. Sauf que mon nom est écrit dedans. Rapportez-le-moi, et ce soir vous voyez votre ami. »
        </p>
        <p>
          Les joueurs demanderont pourquoi elle n’y va pas elle-même. « Parce que la petite est surveillée, et que tout le quartier me connaît. Vous, vous êtes arrivés hier. Encore un peu de thé ? »
        </p>

        <BookHeading>Sera n’ose plus rentrer chez elle</BookHeading>
        <p>
          Sera a vingt ans. Elle habite un peu au nord du marché, chez son maître, Théodric Marelle, un vieux traducteur qui l’a recueillie quand elle avait douze ans. Il est un des derniers savants à lire la langue des Dwemers, et le Thalmor l’oblige à travailler pour lui. Pour que le vieil homme se tienne tranquille, il fait suivre Sera.
        </p>
        <p>
          Quand le groupe la trouve, elle est debout au coin de sa rue, son sac serré contre elle. Sa porte est à vingt pas et elle n’ose pas y aller. Un homme la suit depuis ce matin. Il s’est arrêté à trente pas, devant l’étal du poissonnier, et il a déjà reposé le même poisson quatre fois.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          « C’est vous qui venez pour le livre ? Il est dans mon sac. Vous le voyez, l’homme, derrière moi, devant les poissons ? Ne vous retournez pas ! Il était déjà là quand je suis sortie acheter le pain. »
        </p>
        <p>
          Le groupe a ce qu’il est venu chercher, et rien ne l’oblige à faire plus. Mais si on laisse Sera ici, le Thalmor l’enlèvera cette nuit. Maren, la guérisseuse, a de la place pour cacher une personne. Si les joueurs n’y pensent pas, Sera demande s’ils connaissent quelqu’un chez qui elle pourrait dormir.
        </p>
        <Choix
          options={[
            {
              quoi: 'La conduire chez Maren sans être suivi',
              test: 'Furtivité DD 12, en groupe',
              suite: 'L’homme la perd dans la foule du marché. Maren lui donne un tablier, et Sera passe pour une de ses aides. Une bonne ruse pour retenir l’homme donne +2 au groupe.',
              rate: 'Sera arrive à l’abri, mais l’homme a bien vu les personnages. L’Attention monte de 1.'
            },
            {
              quoi: 'Assommer l’homme aux poissons',
              prix: 'Attention +1',
              suite: 'C’est un soldat du Thalmor habillé en civil. On l’attire dans la ruelle d’à côté et le combat se joue là. Il sait seulement que Vaelor le paie pour suivre la petite. Ensuite, Sera peut aller chez Maren tranquillement, mais le soir, Vaelor voit bien qu’il lui manque quelqu’un.'
            },
            {
              quoi: 'Prendre le livre et la laisser là',
              suite: 'Le groupe ne risque rien et Nahla tient parole. Dans la nuit, Vaelor fait enlever Sera pour obliger son maître à obéir, et c’est Pip qui apporte la nouvelle au matin.'
            },
            {
              quoi: 'Payer Nahla et ne pas s’en mêler',
              prix: '20 septims',
              suite: 'Nahla paie un porteur, qui va chercher le livre. Personne n’aide Sera, donc elle est enlevée la nuit suivante.'
            }
          ]}
        />
        <p>
          Une fois à l’abri chez Maren, Sera raconte ce qu’elle sait. C’est elle qui a porté à son maître un billet du Thalmor, et elle l’a lu en chemin. Demain soir, il doit traduire un texte devant plusieurs Hauts-Elfes, chez lui si vous jouez à Haltevoie, dans l’entrepôt des Trois Jarres si vous jouez à Sentinelle. Elle connaît l’endroit et elle le dessine aux personnages. Grâce à ce dessin, le groupe aura +2 à son premier jet pendant la réunion.
        </p>
      </BookSection>

      <BookSection title="Le contact veut une preuve">
        <p>
          Le soir du deuxième jour, Nahla ferme sa librairie et fait passer les personnages dans la pièce du fond, ou à la cave si l’Attention est déjà à 3 ou plus. Le contact est assis près de la lampe, en manteau, sur la chaise la plus proche de la sortie. Il ne dit pas bonjour. Il demande qui les envoie.
        </p>
        <p>
          C’est le moment de sortir la moitié du petit bâton en os. Si les joueurs l’oublient, il pose la question autrement : « Il devait vous donner quelque chose pour moi. » Quand il voit le morceau d’os, il cherche l’autre au fond de sa poche. Les deux moitiés s’emboîtent, et il demande tout de suite si Ammar est vivant. Laissez les joueurs lui répondre.
        </p>
        <p>
          Il accepte alors de regarder leurs papiers. En découvrant le dessin des trois plumes, il devient tout pâle, parce qu’il l’a déjà vu. Ce dessin est sur le cachet du dossier, sur la copie de S’rifa, et sur l’avis de recherche du scénario 3.
        </p>

        <BookHeading>Celinne à Haltevoie</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> a la cinquantaine, un chignon blanc et des lunettes au bout d’un cordon. Elle parle à tout le monde comme à des élèves. Le mois dernier, un ordre portant le cachet aux trois plumes lui a demandé de réserver neuf rayons de livres au Thalmor. Elle a obéi, et elle en a honte.
        </p>
        <p>
          « Asseyez-vous. Je vais être franche, j’ai failli ne pas venir. J’ai une place à perdre et je l’aime beaucoup. » Elle met ses lunettes. « Mais ces gens me prennent mes livres depuis un mois, et je voudrais bien savoir pourquoi. Montrez-moi ça. Avec des mains propres, s’il vous plaît. »
        </p>

        <BookHeading>Salim à Sentinelle</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un gros homme qui embrasse les gens avant de savoir leur nom. Lui aussi a quelque chose sur la conscience. Il loue un entrepôt sur le quai, les Trois Jarres, à une maison de commerce dont le contrat porte les trois plumes. Il a compris depuis longtemps que cette maison n’existait pas, et il a continué à toucher le loyer.
        </p>
        <p>
          « Vous venez de la part d’Ammar ? Buvez, buvez d’abord. » Il déplie une feuille à bout de bras. « Ah. Ah non. Ces caisses-là sont passées par mon quai, et c’est moi qui ai signé. On m’avait dit des chaudrons. Des chaudrons ! On va me pendre. J’ai trois filles, moi. »
        </p>

        <Choix
          options={[
            {
              quoi: 'Gagner sa confiance',
              test: 'Discours ou Savoir DD 13',
              suite: 'Le bâton d’Ammar leur donne +2 à ce jet. S’ils le rassurent, le contact explique tout ce qu’il comprend.',
              rate: 'il parle quand même, mais il garde en gage une belle arme ou une feuille du dossier. Il la rendra après la réunion.'
            }
          ]}
        />

        <BookHeading>Ce que disent les trois feuilles</BookHeading>
        <p>
          <strong>La liste d’achats.</strong> On y trouve des rotules, des tuyaux de cuivre et des joints larges comme des roues de chariot. Le contact en conclut que quelqu’un construit une machine énorme près d’Alinor, la capitale des Hauts-Elfes. Il ne sait pas laquelle. C’est le Numidium, mais les joueurs ne doivent pas encore l’apprendre.
        </p>
        <p>
          <strong>La carte.</strong> Celle-là, le contact arrive à la lire. La ruine de l’Airain creux est dans la montagne, à deux jours de marche. Le chemin part d’une vieille borne de pierre, au bord d’une route, qui porte le numéro sept. Malheureusement, plus personne ne sait où elle se trouve. Le relevé de mines de Nahla montre bien des bornes, mais sans leurs numéros.
        </p>
        <p>
          <strong>L’ordre.</strong> « Quiconque a lu ces comptes ne doit plus pouvoir en parler. » C’est signé Vaelion Sul, un archimage haut-elfe, et c’est lui le grand ennemi de la campagne. Le contact lit la phrase à voix haute et repose la feuille. Il vient de lire ces comptes, lui aussi. Il demande aux personnages combien de gens sont au courant.
        </p>
        <Autrement titre="S’il manque des feuilles">
          <p>
            S’rifa avait vu les deux autres feuilles, et Ammar a pu raconter ce qu’elles disaient. Les personnages le répètent, et le contact complète avec ce qu’il a vu de son côté. Il les croit, mais il les prévient que sans les vraies feuilles, personne d’autre ne les croira.
          </p>
        </Autrement>

        <BookHeading>Une réunion demain soir</BookHeading>
        <p>
          Le contact a gardé pour la fin la chose qui l’empêche de dormir. À Haltevoie, Celinne a reçu un ordre du Thalmor : demain, une heure après le coucher du soleil, elle doit faire porter trois livres sur les Dwemers et quatre chaises chez le traducteur Marelle, le maître de Sera. À Sentinelle, on a demandé à Salim de laisser des lampes allumées aux Trois Jarres, à la même heure, et de renvoyer le gardien chez lui.
        </p>
        <p>
          « Ils vont se réunir là-bas. Moi, ils me connaissent, je ne peux pas y aller. »
        </p>
        <p>
          Il regarde les personnages et il attend. S’ils lui font remarquer que le Thalmor les cherche aussi, il hoche la tête. « Oui. Mais il vous cherche dans les auberges. Il n’ira pas vous chercher derrière sa propre porte. » Attendez qu’un joueur réponde avant de passer à la suite.
        </p>

        <BookHeading>Le contact propose de cacher les papiers</BookHeading>
        <p>
          Avant de partir, il propose de mettre les papiers à l’abri, au cas où le groupe se ferait fouiller. S’ils lui font confiance, il se sentira responsable d’eux, et il les aidera à sortir de prison en cas d’arrestation.
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser Celinne recopier les papiers',
              suite: 'C’est possible à Haltevoie. Le groupe garde ses feuilles et Celinne garde un double chez elle. Le Thalmor pourrait le trouver un jour.'
            },
            {
              quoi: 'Laisser Salim cacher les papiers',
              suite: 'C’est possible à Sentinelle. Il les glisse dans un chargement de sel, et ils y restent jusqu’au départ vers la ruine.'
            },
            {
              quoi: 'Refuser',
              suite: 'Le contact est vexé. Il continue d’aider le groupe, mais il n’enverra personne le sortir de prison.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le Thalmor se réunit en secret">
        <p>
          La réunion se tient la nuit du troisième jour. À Haltevoie, c’est chez le traducteur Marelle, et à Sentinelle, dans l’entrepôt des Trois Jarres. Deux soldats du Thalmor habillés en civil gardent la rue.
        </p>
        <p>
          Dans la journée, le groupe peut aller repérer les lieux. Montrez-lui le plan des joueurs, sans jet, et laissez-le préparer son coup. Il ne pourra pas parler à Marelle avant la réunion, parce qu’un soldat ne le quitte pas d’une semelle.
        </p>
        <p>
          Le soir venu, demandez à chacun où son personnage se cache. S’installer ne demande aucun jet, car les soldats surveillent surtout la porte de la rue.
        </p>

        <BookHeading>À Haltevoie chez le traducteur</BookHeading>
        <p>
          Marelle habite au troisième étage d’une maison de la rue des Relieurs. La réunion se tient dans sa grande pièce, et on peut l’écouter de trois endroits.
        </p>
        <p>
          L’escalier de service mène au palier, d’où l’on colle son oreille à la porte. Sa sixième marche grince, et mieux vaut prévenir les joueurs avant qu’ils montent. Le balcon de la maison d’en face donne droit sur la fenêtre, de l’autre côté de la rue. Enfin, on peut passer par les toits et entrer dans le grenier, juste au-dessus de la pièce, où les voix montent par la cheminée.
        </p>
        <p>
          À côté se trouve la chambre de Marelle, qui est vide. Une porte la relie à la grande pièce. Une autre donne sur le palier, et celle-là est fermée à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>À Sentinelle dans l’entrepôt</BookHeading>
        <p>
          On entre aux Trois Jarres par la rue, dans une grande salle pleine de caisses. La réunion se tient au fond, dans un bureau qui donne sur le quai. Ici aussi, on peut l’écouter de trois endroits.
        </p>
        <p>
          Quelques porteurs travaillent encore dans la grande salle, et rien n’empêche de charger une caisse sur son épaule et de faire comme eux. Il y a aussi une trappe, par où l’on descend les marchandises au sous-sol, et de là on rampe sous le plancher jusque sous le bureau. Enfin, le toit porte une tour à vent, une grande cheminée qui fait descendre l’air frais dans le bureau. Les voix remontent par là.
        </p>
        <p>
          À côté du bureau, il y a une réserve vide. Une porte la relie au bureau, une autre donne sur le quai, et une troisième sur la grande salle. Les deux dernières sont fermées à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Quatre personnes autour d’une lampe</BookHeading>
        <p>Une fois tout le monde caché, lisez ce texte à voix basse.</p>
        <ALire>
          <p>
            Une seule lampe éclaire la table. Un Haut-Elfe aux cheveux blancs, en robe sombre, range les papiers des autres en une pile bien droite. En face de lui, un vieil homme transpire devant un livre ouvert. On lui a servi un verre d’eau et il n’y a pas touché.
          </p>
          <p>
            Le troisième est un soldat à la barbe courte, avec un foulard au cou et une grosse bague à la main droite. Il est assis de travers et il regarde la fenêtre. Un elfe plus jeune se tient debout près de la porte, en long manteau brun, un carnet à la main. L’elfe aux cheveux blancs pose le dernier papier sur la pile. Tout le monde se tait, et il commence à parler, d’une voix très basse.
          </p>
        </ALire>
        <p>
          L’elfe aux cheveux blancs est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>. Il trouve les pièces et les savants dont le chantier d’Alinor a besoin, et c’est lui qui commande ici. Le jeune elfe au carnet est Vaelor, l’espion qui cherche le groupe. Le vieil homme est Marelle, le traducteur.
        </p>
        <p>
          Le soldat s’appelle <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. C’est un capitaine de mercenaires, et le Thalmor le paie pour aller fouiller la ruine sans lui dire grand-chose de plus. Sa bague, gravée des trois plumes, est toute neuve et on vient de la lui prêter. Décrivez-le bien, parce que les joueurs le retrouveront sur leur route au scénario 7.
        </p>
        <p>
          Tout le monde entend la conversation sans faire de jet. Elle se joue en trois temps, et entre chacun, laissez les joueurs chuchoter entre eux. Syllandil commence.
        </p>
        <p>« Avant tout. Avons-nous des nouvelles des évadés de Fort Brisegrès ? »</p>
        <p>
          « Larethil les a perdus à la frontière, répond Vaelor. Ils ont nos papiers et ils ne savent pas les lire. Ils viendront demander de l’aide ici, et je les attends. »
        </p>
        <p>« Et la personne qui les aidera ? »</p>
        <p>« Je l’attends aussi. »</p>
        <p>
          Les joueurs viennent d’apprendre que leur contact est en danger. Quand ils ont réagi, Syllandil se tourne vers Marelle et avance le verre d’eau vers lui.
        </p>
        <p>« Vous n’avez pas bu, maître. L’eau n’est pas bonne ? »</p>
        <p>
          « Si, si. Très bonne. » Le vieil homme tourne une page, puis il revient en arrière. « C’est ma petite Sera, mon apprentie. Elle n’est pas rentrée. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>
          Si le groupe a caché Sera, Syllandil ne sait pas où elle est, et il ment à moitié : « Nous allons nous renseigner. Prenez votre temps pour ce passage, il est difficile. » Si Sera a été enlevée, il répond avec un sourire. « Elle va très bien. Vous la verrez quand la traduction sera finie. »
        </p>
        <p>Marelle se penche sur son livre. Le capitaine, lui, s’impatiente.</p>
        <p>
          « On pourrait se presser ? J’ai des gens à nourrir. On va chercher quoi, dans votre Airain creux ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste avant de partir. Trois bergers du col sont allés repérer l’entrée il y a une semaine, et vous n’aurez qu’à suivre leurs traces. »
        </p>
        <p>« Et ils en disent quoi, vos bergers ? »</p>
        <p>
          Syllandil regarde Vaelor, et c’est Vaelor qui répond. « Nous n’avons pas encore de nouvelles. Vous serez payé de toute façon. »
        </p>

        <BookHeading>Rester pour en apprendre plus</BookHeading>
        <p>
          Les personnages savent déjà le plus important. Le Thalmor va envoyer des mercenaires dans la ruine, et les trois bergers partis en repérage n’ont plus donné de nouvelles. Ils peuvent très bien s’en aller maintenant, et il faut le leur dire.
        </p>
        <p>
          S’ils restent, il y a trois choses à apprendre, et chaque personnage a droit à un seul essai. Après chacun, montrez-leur le chiffre de l’Attention et demandez : « Vous restez ? » S’il arrive à 6, passez à la partie suivante.
        </p>
        <Choix
          titre="Trois choses à apprendre"
          options={[
            {
              quoi: 'Entendre la date du départ',
              test: 'Furtivité DD 12',
              suite: 'Il faut s’approcher, parce que Cassian parle bas. Son expédition part dans huit jours, et des éclaireurs partiront devant dans quatre jours.',
              rate: 'Vaelor tourne la tête et le personnage doit reculer. Le contact mettra une journée à trouver la date tout seul, et le groupe aura un jour de moins pour se préparer.'
            },
            {
              quoi: 'Suivre la traduction de Marelle',
              test: 'Perception DD 12',
              suite: 'Le vieux livre parle de la ruine. Sa grande porte est condamnée, et on ne peut entrer que par « le grand puits ». Le groupe emportera des cordes, et il aura +2 pour descendre au scénario 6.',
              rate: 'le personnage n’entend que le mot « puits », et il n’a pas ce bonus.'
            },
            {
              quoi: 'Lire la feuille près de la lampe',
              test: 'Crochetage DD 13 ou Illusion DD 15',
              suite: 'On peut crocheter la porte de la chambre ou de la réserve et regarder de là, ou détourner les regards avec un sort. C’est une liste de paiements, avec le nom de l’auberge, la Lanterne sourde, une somme et trois dates. Le Thalmor paie donc quelqu’un à l’auberge pour espionner. Le groupe aura +2 à son enquête là-bas au scénario 5.',
              rate: 'un bruit fait lever toutes les têtes. Le personnage doit partir sans avoir rien lu.'
            }
          ]}
        />

        <Autrement titre="Si le groupe attaque la réunion">
          <p>
            Prévenez d’abord les joueurs que toute la rue va entendre. S’ils y vont quand même, les deux soldats accourent, et Vaelor se bat jusqu’au premier coup qui le blesse. Syllandil remplit alors la pièce de fumée et s’enfuit avec lui. Cassian ramasse son manteau et rentre chez lui, parce qu’on ne l’a pas payé pour se battre en ville.
          </p>
          <p>
            Marelle s’est caché sous la table. Il donne aux personnages les trois renseignements qu’ils auraient pu apprendre en écoutant. L’Attention monte de 2.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe amène une foule en colère à Sentinelle">
          <p>
            Syllandil et les autres s’enfuient par le quai, et le groupe n’apprend rien d’utile. L’Attention monte de 2. Salim perd son commerce, et il se cache dans la cave de Nahla.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe ne va pas à la réunion">
          <p>
            Le lendemain, un porteur parle au contact d’une expédition vers la ruine. Il lui faut un jour de plus pour trouver la date du départ. Le groupe n’aura pas les deux autres renseignements.
          </p>
        </Autrement>
        <Autrement titre="Si un joueur demande pourquoi le Thalmor se cache à Haltevoie">
          <p>
            La question est bonne, puisqu’il a le droit d’être là. Mais les autres justiciers de la ville ne savent rien de la machine que construit Vaelion Sul, et Syllandil n’a aucune envie de leur en parler.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Repartir sans se faire prendre">
        <p>
          La réunion se termine. Si Oren, le greffier de la porte, a gardé sa deuxième page sur le groupe, Vaelor vient de l’acheter et vous ajoutez 1 point. Regardez ensuite l’Attention pour savoir si on a repéré les personnages.
        </p>
        <p>
          <strong>À 2 points ou moins,</strong> personne n’a rien vu. Les quatre s’en vont l’un après l’autre, et le groupe repart tranquillement.
        </p>
        <p>
          <strong>De 3 à 5 points,</strong> Vaelor a entendu quelque chose. Une chaise racle le plancher, il montre leur cachette du doigt et il dit : « Là. » Il faut courir.
        </p>
        <p>
          <strong>À 6 points,</strong> des soldats les attendent à la sortie. Passez à la partie « Si le groupe se fait arrêter ».
        </p>
        <Choix
          titre="Si Vaelor les a entendus"
          options={[
            {
              quoi: 'S’enfuir par les ruelles',
              test: 'Athlétisme ou Furtivité DD 12, en groupe',
              suite: 'Ils le sèment avant d’arriver au marché.',
              rate: 'Vaelor est juste derrière eux et ils doivent choisir. S’ils abandonnent un sac pour courir plus vite, l’Attention ne monte pas. S’ils gardent tout, Vaelor voit l’un d’eux en pleine lumière, et elle monte de 1.'
            }
          ]}
        />
        <p>
          Dans les deux cas, Vaelor finit par s’arrêter à un carrefour, à peine essoufflé. Un personnage caché tout près l’entend parler à ses hommes.
        </p>
        <p>
          « Laissez-les partir. Je préfère savoir où ils dorment et qui ils vont voir. Demain, vous me ferez le tour des auberges. »
        </p>
        <Autrement titre="Si le groupe suit quelqu’un après la réunion">
          <p>
            Il faut réussir un jet de Furtivité DD 13. Syllandil les mène à l’endroit où il interroge les gens, décrit un peu plus bas dans « Si Sera a été enlevée ». Vaelor tourne trois fois autour du marché et disparaît. Cassian va boire une bière et se coucher.
          </p>
        </Autrement>

        <BookHeading>Marelle cherche son apprentie</BookHeading>
        <p>
          Quand tout est calme, le groupe peut aller parler au vieux traducteur. À Haltevoie, il est resté assis chez lui devant son verre d’eau, la porte ouverte. À Sentinelle, il rentre à petits pas le long du quai. Il prend les personnages pour des hommes de Vaelor, et il lève les mains.
        </p>
        <p>
          « J’ai tout traduit, je vous jure, j’ai tout traduit. Dites-moi seulement où elle est. »
        </p>
        <p>
          Il parle de Sera. Si le groupe l’a cachée chez Maren et le lui dit, il se met à pleurer. Il ne demande pas l’adresse, parce qu’il a peur qu’on la lui fasse dire. Pour les remercier, il répète ce qu’il a traduit ce soir : la grande porte de la ruine est condamnée, et il faut entrer par le grand puits.
        </p>
        <p>
          Les joueurs lui proposeront peut-être de s’enfuir. Il refuse, et il continuera de travailler pour le Thalmor. S’il disparaissait maintenant, on fouillerait toute la ville, et on trouverait Sera.
        </p>
        <Autrement titre="Si Sera a été enlevée">
          <p>
            Marelle a vu un garde passer avec le châle de Sera sur le bras. Il sait où Syllandil interroge les gens, dans une salle d’audience près des archives à Haltevoie, ou dans la cale d’un bateau à quai à Sentinelle. Il y conduit le groupe.
          </p>
          <p>
            Deux soldats en civil gardent la porte. On peut passer sans être vu avec un jet de Furtivité DD 12 en groupe. On peut aussi se battre, mais l’Attention monte alors de 1. Une fois libre, Sera part se cacher chez Maren, et Marelle parle du grand puits au groupe.
          </p>
          <p>
            Si le groupe refuse de l’aider, Sera reste prisonnière jusqu’au départ de l’expédition, puis Syllandil la relâche. Le maître et l’apprentie ne voudront plus jamais parler aux personnages.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Si le groupe se fait arrêter">
        <p>
          Jouez cette scène seulement si l’Attention arrive à 6, à n’importe quel moment du chapitre.
        </p>
        <p>
          À Haltevoie, la garde vient chercher les personnages avec une convocation en règle, et elle les emmène dans une salle d’audience. À Sentinelle, on leur met un sac sur la tête, et ils se réveillent dans la cale d’un bateau. Dans les deux cas, on les a fouillés et on a pris leurs armes.
        </p>
        <Autrement titre="Si les joueurs refusent de se laisser arrêter">
          <p>
            Ils se battent contre quatre gardes à Haltevoie, ou quatre soldats en civil à Sentinelle. S’ils gagnent ou s’enfuient, il n’y a pas d’interrogatoire. Ils se cachent une nuit dans la cave de Nahla, et l’Attention redescend à 4 au lieu de 3. S’ils perdent, continuez la scène normalement.
          </p>
        </Autrement>
        <p>
          Un vieux Haut-Elfe aux cheveux blancs leur avance des chaises et leur fait servir de l’eau. C’est l’inquisiteur Syllandil, celui qui dirige la réunion secrète. Il est venu chercher une seule chose, la liste de tous les gens qui ont lu le dossier.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici. Vous devez être fatigués. Je n’accuse personne. On nous a volé un dossier, et je pense que vous l’avez eu entre les mains. Je voudrais seulement savoir une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Il laisse les joueurs parler et il range les papiers sur sa table. Si on lui demande ce que le Thalmor construit, il s’arrête un instant. « Je l’ai demandé, moi aussi. Je vous conseille de ne pas insister. » C’est vrai, on ne le lui a jamais dit, et il a eu peur de poser la question une fois de trop.
        </p>
        <p>
          Dites aux joueurs que leurs personnages sortiront vivants d’ici, pour qu’ils ne se jettent pas sur les gardes. Gardez la raison pour vous : Syllandil doit faire taire tous les lecteurs du dossier, et il compte relâcher le groupe et le faire suivre pour trouver les autres.
        </p>
        <p>
          Si les personnages avaient des feuilles du dossier sur eux, elles sont perdues. Celles que Salim a cachées dans le sel ne risquent rien. Même sans la carte, le groupe pourra trouver la ruine, parce qu’il l’a regardée tous les soirs pendant dix jours et qu’il la connaît par cœur.
        </p>
        <Choix
          titre="Quatre réponses possibles"
          options={[
            {
              quoi: 'Raconter un beau mensonge',
              test: 'Discours DD 15',
              suite: 'Syllandil les croit. Il les relâche et il envoie Vaelor suivre une fausse piste. On peut aussi donner le nom d’un ennemi ou d’un mort, avec le même jet.',
              rate: 'Syllandil les remercie et les relâche aussi. Mais il a compris qu’ils mentaient, et Vaelor les suit. Ouvrez « Si Vaelor suit le groupe », juste en dessous.'
            },
            {
              quoi: 'Échanger une feuille cachée contre la liberté',
              suite: 'Syllandil envoie chercher la feuille et il tient parole. Si c’était Salim qui la gardait, le Thalmor sait maintenant qu’il est mêlé à l’affaire, et il doit se cacher chez Nahla.'
            },
            {
              quoi: 'Donner le nom d’un ami',
              suite: 'Les personnages sont libres tout de suite. Mais les soldats partent arrêter cette personne la nuit même. Ouvrez « Si le groupe veut prévenir l’ami qu’il a dénoncé ».'
            },
            {
              quoi: 'Se taire et attendre',
              suite: 'S’ils ont confié leurs papiers au contact, il ne les oublie pas. Il paie à boire au garde, et avant l’aube, ils trouvent la porte ouverte. Sinon, ils peuvent s’enfuir en battant les deux soldats du couloir. S’ils préfèrent attendre, on les relâche au matin et Vaelor les suit.'
            }
          ]}
        />
        <p>
          Quand ils sortent, on leur rend leurs armes et l’Attention redescend à 3.
        </p>
        <Autrement titre="Si Vaelor suit le groupe">
          <p>
            Les personnages peuvent le semer avec un jet de Furtivité DD 14. S’ils n’y arrivent pas, il découvre à qui ils parlent, et l’Attention remonte à 4.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe veut prévenir l’ami qu’il a dénoncé">
          <p>
            Les joueurs ont sans doute donné le nom du contact. Il dort au-dessus de son lieu de travail, au nord de la ville. Pour arriver chez lui avant les soldats, il faut réussir un jet d’Athlétisme DD 12 en groupe. Il court alors se cacher dans la cave de Nahla, et il continue d’aider le groupe.
          </p>
          <p>
            S’ils arrivent trop tard, la porte est enfoncée et le contact a été arrêté. Si Celinne avait recopié les papiers, les soldats ont pris son double. Si Salim cachait les feuilles, Nahla a eu le temps de les sortir du sel. C’est elle qui aidera le groupe à la place du contact, jusqu’au scénario 8.
          </p>
          <p>
            Si le groupe a donné le nom de Nahla ou de quelqu’un d’autre en ville, Pip a tout entendu et cette personne s’est déjà enfuie.
          </p>
        </Autrement>
        <Autrement titre="Si l’arrestation a lieu avant la réunion">
          <p>
            On relâche les personnages au plus tard l’après-midi du troisième jour. S’ils n’ont pas encore rencontré le contact, Pip les attend à la sortie et les emmène tout droit chez Nahla.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'À Haltevoie, s’il vient arrêter le groupe. Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '1 à 4 selon la scène', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte le dossier.' },
          { nom: 'Espion Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Il s’en va dès qu’un coup lui fait perdre de la Santé.' }
        ]}
      />

      <BookSection title="Une soupe chez la libraire">
        <p>
          La soirée finit chez Nahla. Les joueurs ont rencontré beaucoup de monde en trois jours, alors gardez dix minutes pour remettre l’histoire en ordre avec eux. Si l’Attention est à 3 ou plus, la scène se passe à la cave.
        </p>
        <ALire>
          <p>
            Nahla ouvre avant que vous ayez frappé. Elle regarde la rue derrière vous, tire le verrou et vous pousse vers le fond, où il fait chaud et où ça sent l’oignon. Pip dort sur un tas de vieux papiers, enroulé dans son manteau.
          </p>
          <p>
            Votre contact vous attend à la petite table. La bougie est presque finie, et il y a devant lui une carte des montagnes déchirée aux plis et trois lettres coincées sous un verre. Il vous compte à voix basse, un par un. Nahla pose des bols pleins devant vous. « Alors ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs raconter la réunion avec leurs mots. S’ils ne connaissent pas le nom de l’elfe aux cheveux blancs, le contact le leur apprend : Syllandil. S’ils lui disent que Vaelor cherche aussi la personne qui les aide, il repose sa cuillère et ne la reprend plus. S’il avait gardé quelque chose en gage, il le leur rend.
        </p>
        <p>
          Ensuite, il résume, le doigt sur la carte. Si le groupe n’a pas entendu la date du départ, enlevez les huit jours de sa réplique.
        </p>
        <p>
          « Bon. À Alinor, ils construisent une machine, et ils achètent toutes les pièces qu’ils trouvent. Et maintenant ils veulent vider votre ruine. On ne sait pas ce qu’il y a dedans. Ils y envoient des mercenaires dans huit jours, et vous, vous pouvez y être en deux. Il nous manque juste la borne sept. »
        </p>
        <p>
          « Juste », répète Nahla en débarrassant les bols.
        </p>
        <p>
          Il y a des dizaines de vieilles bornes comme celle-là dans la montagne, et personne ne sait laquelle est la bonne. À Haltevoie, un registre donnait la place de chacune, mais le Thalmor l’a emporté avec les autres livres. À Sentinelle, les caravanes ne s’en servent plus depuis l’époque du grand-père de Salim, et tout le monde a oublié les numéros.
        </p>
        <p>
          Le contact a quand même une idée. Il sort les trois lettres de sous le verre. Elles viennent de gens qui ont demandé de l’aide à la garde, et que la garde a renvoyés chez eux. Deux d’entre elles ont été écrites au pied de la montagne, du côté de la ruine, où il se passe des choses bizarres depuis quelque temps. La troisième est de Bren, le patron de la Lanterne sourde. Chez lui, quelqu’un vole les voyageurs et ouvre leur courrier.
        </p>
        <p>
          « L’un de ces gens a forcément vu passer quelque chose. On les lira ensemble demain matin, à la Lanterne sourde. Là, vous dormez debout. »
        </p>
        <p>
          Arrêtez la partie ici. Le scénario 5 commence à l’auberge, le lendemain matin, ou un jour plus tard si le contact doit encore chercher la date du départ. Si le groupe a passé la nuit en prison, jouez cette même scène le lendemain soir.
        </p>
        <Autrement titre="Si le contact a été arrêté">
          <p>
            Dans le texte à lire, la chaise du contact est vide. Nahla sert la soupe, puis elle s’y assoit. C’est elle qui résume l’affaire et qui montre les lettres. Elle ne demande pas qui l’a dénoncé.
          </p>
        </Autrement>
        <RuleBox title="Comment les Dwemers ont disparu" label="Une légende à raconter">
          <p>
            Si les joueurs demandent où sont passés les gens qui construisaient toutes ces machines, le contact baisse la voix.
          </p>
          <p>
            « Personne n’en sait rien, et c’est ce qui me tient éveillé la nuit. Ils ne sont pas morts, on n’a jamais trouvé leurs tombes. Un après-midi, ils étaient tous là, à table, à l’atelier. Et dans toutes leurs villes, au même instant, ils n’y étaient plus. On dit qu’il restait des vêtements par terre, encore boutonnés. Et on dit aussi qu’ils avaient réussi quelque chose, ce jour-là. »
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ces trois jours.
        </p>
        <p>
          Notez ensuite les points d’Attention du groupe, puis cochez ce qui s’est passé à votre table. Deux lignes parlent de l’Avance. C’est le nombre de jours que le groupe a devant lui avant le départ des éclaireurs ennemis, et le scénario 5 explique comment s’en servir.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a au moins 1 point d’Attention.', change: 'Il commence le scénario suivant avec le même nombre.', quand: 'Scénario 5' },
            { fait: 'Le groupe a entendu la date du départ.', change: 'Il commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe n’a pas entendu la date.', change: 'Il commence avec 3 points d’Avance, parce que le contact perd une journée à chercher la date.', quand: 'Scénario 5' },
            { fait: 'Le groupe sait qu’on entre dans la ruine par le grand puits.', change: 'Il emporte des cordes, et il a +2 pour descendre.', quand: 'Scénario 6' },
            { fait: 'Le groupe a lu la liste de paiements.', change: 'Il a +2 à l’enquête sur les vols de l’auberge.', quand: 'Scénario 5' },
            { fait: 'Celinne a recopié le dossier.', change: 'Son double vaudra les vraies feuilles quand il faudra convaincre les puissants de l’Empire. Mais si l’Attention arrive à 6 avant le départ, le Thalmor le trouve chez elle.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Personne ne peut le voler. Salim le rend au moment du départ. S’il a été arrêté, c’est Nahla qui le rend.', quand: 'Scénario 5' },
            { fait: 'Le Thalmor a pris des feuilles pendant l’interrogatoire.', change: 'Le groupe aura moins de preuves à montrer dans la capitale de l’Empire.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla prend sa place, et elle se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire n’a plus de place pour cacher quelqu’un d’autre.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentrera chez son maître quand l’expédition partira, et tous les deux refuseront de parler au groupe. Maren a encore une place pour cacher quelqu’un.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
