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
          Après dix jours de route, les personnages arrivent dans une grande ville. Ils ont sur eux une carte volée aux Hauts-Elfes. Elle mène à une vieille ruine perdue dans la montagne, mais elle est pleine de chiffres et de signes qu’ils ne comprennent pas. Une seule personne en ville saurait la lire, et cette personne a tellement peur qu’elle se cache.
        </p>
        <p>
          Les personnages vont donc devoir la trouver et gagner sa confiance. Elle leur lira la carte, puis elle leur parlera d’une réunion secrète que les Hauts-Elfes tiennent le lendemain soir. Le groupe ira écouter, et il apprendra que l’ennemi s’apprête à aller fouiller la même ruine.
        </p>
        <p>
          Tout ça dure trois jours, et pendant ces trois jours, on les cherche. Chaque fois qu’ils poseront une question, ils en sauront un peu plus, mais ils risqueront aussi de se faire remarquer. C’est ce qui fait le sel du chapitre.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          D’abord, un petit rappel. Les Hauts-Elfes sont gouvernés par un parti, le Thalmor. Il achète en secret des morceaux de très vieilles machines, et il s’en sert pour reconstruire un géant de métal, le Numidium. Un comptable, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a découvert ces achats. Il a volé trois feuilles qui les prouvaient.
        </p>
        <p>
          Au premier scénario, le Thalmor a attaqué Fort Brisegrès, la prison où l’on gardait Ammar et ses feuilles. Les personnages y étaient enfermés, eux aussi, et ils se sont évadés cette nuit-là. Le Thalmor les recherche parce qu’ils savent ce qu’il y a sur ces feuilles.
        </p>
        <p>
          La justicière qui les poursuivait, Larethil, les a laissés filer. Ses chefs l’ont rappelée pour la punir, et ils ont confié l’affaire à l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>. C’est un jeune Haut-Elfe très poli, qui vivait déjà en ville. Il ne court après personne. Il s’est dit que des gens avec des papiers pareils viendraient forcément les faire lire ici, et il les attend.
        </p>
        <p>
          En attendant, il fait tous les jours le tour des aubergistes, des guérisseurs et des marchands, et il leur demande s’ils ont vu passer des inconnus. Il veut récupérer les trois feuilles. Si le Thalmor les a déjà reprises, il cherche la copie de la carte, et il veut savoir qui d’autre l’a lue.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Demandez aux joueurs ce que leurs personnages ont dans leurs sacs. Selon ce qui s’est passé dans les premiers scénarios, ils n’ont pas tous les mêmes papiers.
        </p>
        <p>
          <strong>Ils ont peut-être le dossier.</strong> C’est l’étui en cuir où sont rangées les trois feuilles d’Ammar. La première est une longue liste de pièces de machines. La deuxième est la carte d’une ruine qui s’appelle l’Airain creux. La troisième est un ordre : il faut faire taire tous ceux qui ont lu ces papiers. L’étui est fermé par un cachet de cire, et sur ce cachet, on voit trois plumes autour d’un œil.
        </p>
        <p>
          <strong>Sinon, ils ont une copie de la carte.</strong> Elle vient de S’rifa, une contrebandière qui était en prison avec eux. S’rifa avait recopié la carte en cachette, avant l’attaque.
        </p>
        <p>
          <strong>Ils ont aussi la moitié d’un petit bâton en os.</strong> Il est à Ammar. Il l’avait fendu en deux, et il avait envoyé l’autre moitié à une personne de confiance, ici, en ville. Si les deux morceaux s’emboîtent, cette personne saura que le groupe vient de la part d’Ammar.
        </p>
        <p>
          C’est elle que les personnages viennent voir. Son nom dépend de la ville que les joueurs ont choisie, alors dans tout le chapitre, on l’appellera « le contact ». Ammar et le contact s’écrivaient tous les mois, mais ils ne se sont jamais rencontrés.
        </p>
        <RuleBox title="Ce que le Thalmor sait du groupe" label="Règle">
          <p>
            Pendant ce chapitre et le suivant, vous allez compter les points d’Attention. C’est un chiffre qui va de 0 à 6. Plus il est haut, plus Vaelor est près de trouver les personnages. Écrivez-le sur une feuille que tout le monde peut voir.
          </p>
          <p>
            <strong>Au départ,</strong> le groupe a 0 point. Il en a 1 si le Thalmor connaît déjà les visages des personnages, c’est noté à la fin du scénario 3. Ajoutez encore 1 si le groupe se promène en ville avec des armes, ou avec des habits de la Légion, l’armée de l’Empire.
          </p>
          <p>
            <strong>Chaque jet raté en ville</strong> ajoute 1 point. S’il manque de 1 à 4 points, les personnages obtiennent quand même ce qu’ils voulaient, comme d’habitude, et ce point d’Attention est leur petit ennui. Vous n’avez rien d’autre à inventer.
          </p>
          <p>
            Quand un choix vous dit déjà d’ajouter 1 point en cas d’échec, c’est le même point, ne le comptez pas deux fois. Un jet de groupe raté ajoute aussi 1 seul point, pas 1 par joueur. Les jets faits pendant un combat ou un interrogatoire n’ajoutent rien.
          </p>
          <p>
            <strong>À 3 points,</strong> Vaelor a leur description. L’aubergiste avertit le groupe qu’on est venu poser des questions sur lui, et il lui conseille d’aller dormir quelques nuits chez Maren, la guérisseuse de la ville. Le contact devient très prudent lui aussi, et il ne veut plus les voir que dans la cave de la librairie.
          </p>
          <p>
            <strong>À 6 points,</strong> Vaelor les fait arrêter. Jouez la partie « Si le groupe se fait arrêter », plus bas sur cette page. Quand ils en sortent, le chiffre redescend à 3.
          </p>
          <p>
            <strong>On peut aussi faire baisser ce chiffre.</strong> Le groupe perd 1 point s’il change de vêtements et d’auberge. Il en perd 1 s’il paie quelqu’un pour corriger un registre ou une description, et 1 s’il reste caché une journée entière. Chacun de ces trois moyens ne marche qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Haltevoie ou Sentinelle">
        <p>
          À la fin du scénario 3, les joueurs ont choisi dans quelle ville aller. L’histoire est presque la même dans les deux, il y a seulement quelques différences. Lisez la partie qui vous concerne et sautez l’autre.
        </p>

        <BookHeading>Si vous jouez à Haltevoie</BookHeading>
        <p>
          Haltevoie est une ville de la province de Hauteroche, qui appartient à l’Empire. Le contact s’appelle <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Elle est archiviste, et elle travaille en haut de la colline, au nord de la ville.
        </p>
        <p>
          L’Empire a perdu une guerre contre les Hauts-Elfes, et il a signé la paix. Depuis, le Thalmor a le droit d’enquêter ici. Il se promène en plein jour, la garde est obligée de l’aider et personne n’ose protester.
        </p>
        <p>
          Dans cette ville, on vous demande des papiers pour tout. Un faux papier donne donc +2 aux jets de Discours. Mais si le jet est complètement raté, de 5 points ou plus, on s’aperçoit que le papier est faux, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Le premier jour, faites entendre une rumeur aux joueurs. <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, un scribe des archives, râle contre le Thalmor devant tous ceux qui veulent l’écouter. En une nuit, on lui a réservé neuf rayons de livres, et il n’a plus le droit d’y toucher. Ils parlent tous des Dwemers ou des lunes. Les Dwemers sont le peuple qui a construit les vieilles machines, et il a disparu depuis des milliers d’années. Si les joueurs demandent ce que les lunes viennent faire là, laissez-les chercher. Ils l’apprendront dans les scénarios suivants.
        </p>

        <BookHeading>Si vous jouez à Sentinelle</BookHeading>
        <p>
          Sentinelle est un grand port de Lenclume, le pays des Rougegardes. Le contact s’appelle <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Il est courtier, c’est-à-dire qu’il fait passer les marchandises des caravanes aux bateaux. Son comptoir est sur le quai, au nord de la ville.
        </p>
        <p>
          Ici, on déteste les Hauts-Elfes, et le Thalmor est interdit depuis la guerre. Ses espions se font passer pour des acheteurs d’antiquités.
        </p>
        <p>
          Dans cette ville, tout s’achète. Si le groupe glisse une pièce à quelqu’un, il a +2 à son jet de Discours. Mais si le jet est complètement raté, de 5 points ou plus, la personne garde la pièce et va tout raconter, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Le premier jour, faites entendre une rumeur aux joueurs. Tous les marchands du port la racontent. Des étrangers achètent de la vieille ferraille dwemer, et ils la paient aussi cher que de l’argent. Les Dwemers sont le peuple qui a construit les vieilles machines, et il a disparu depuis des milliers d’années. Quand un marchand refuse de vendre, ces étrangers le menacent.
        </p>

        <Autrement titre="Si le groupe dénonce un espion du Thalmor en pleine rue">
          <p>
            À Haltevoie, c’est une mauvaise idée. La garde arrête le personnage qui a crié. Pour le faire sortir, les autres doivent s’excuser et payer.
          </p>
          <p>
            À Sentinelle, la foule court après l’espion jusqu’aux remparts, et il quitte la ville. Mais tout le monde a vu les personnages, et l’Attention monte de 2. La nuit suivante, deux soldats du Thalmor habillés en civil viennent les attaquer pour se venger.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La ville et les trois jours à venir">
        <p>
          Le groupe arrive par la porte du sud. La Grande Rue monte tout droit jusqu’à la place du marché, au milieu de la ville. Sur cette place, il y a la Lanterne sourde, l’auberge où dorment la plupart des voyageurs.
        </p>
        <p>
          Trois autres adresses vont servir. Lysa, qui rachète les objets volés, a une boutique dans une ruelle à l’ouest du marché. Maren, la guérisseuse, a son dispensaire à l’est, contre le rempart. Nahla, la libraire, est au nord-ouest, dans une rue étroite.
        </p>
        <p>
          Le contact travaille tout au nord, et la réunion secrète aura lieu dans son quartier. On traverse toute la ville à pied en vingt minutes.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Voici comment les trois jours se déroulent. Le premier jour, les personnages passent la porte et trouvent un lit. Le deuxième, ils rendent un service à la libraire, et le soir, elle leur fait rencontrer le contact. Le troisième, ils se préparent ou ils se cachent en attendant la nuit, puis ils vont écouter la réunion.
        </p>
      </BookSection>

      <BookSection title="Un greffier note les noms à la porte">
        <p>Le groupe attend devant la porte du sud. Lisez ce texte aux joueurs.</p>
        <ALire>
          <p>
            La file avance de trois pas et s’arrête. Devant vous, un marchand de tissus s’éponge le front, et une famille empêche sa chèvre de manger le chargement du voisin.
          </p>
          <p>
            Sous l’arche, un homme est assis derrière une table et remplit un grand registre. De temps en temps, il lève la tête, et le voyageur d’en face reprend toute son histoire au début. La chèvre passe. Il reste quatre personnes avant vous, et vous n’avez pas encore décidé comment vous vous appelez.
          </p>
        </ALire>
        <p>
          Les personnages n’ont plus personne pour les guider. Si vous jouez à Haltevoie, c’est <Pnj slug="riven-sloane">Riven Sloane</Pnj> qui les a amenés jusqu’ici. C’est un faussaire, et avant de partir, il leur a laissé de faux papiers. Si vous jouez à Sentinelle, ils ont voyagé avec le marchand <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, qui vient de les quitter pour entrer par la porte des caravanes.
        </p>
        <p>
          Pendant que la file avance, laissez les joueurs s’inventer des noms, un métier et une raison de venir.
        </p>
        <p>
          L’homme au registre s’appelle <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>. Il est greffier, et il fait ce travail depuis onze ans. Il sait que la moitié des voyageurs lui mentent et ça lui est égal. Tout ce qu’il veut, c’est une page bien propre et une file qui avance.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? Alors un seul qui parle, s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous ne vendez pas. Vous rendez visite à quelqu’un, alors. À qui ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui raconter une histoire',
              test: 'Discours DD 11',
              suite: 'Oren écrit les faux noms et appelle le suivant. S’ils ont les faux papiers de Riven, ils ont +2 à ce jet.',
              rate: 'Oren les laisse entrer, mais il écrit « à revoir » à côté de leurs noms. L’Attention monte de 1, ou de 2 s’ils lui ont montré de faux papiers.'
            },
            {
              quoi: 'Donner ses vrais noms',
              prix: 'Attention +1',
              suite: 'Vaelor a la liste des prisonniers du fort et il vient lire ce registre, donc il reconnaît les noms. Il y a une exception. Au scénario 1, Dalia, une sergente du fort, a peut-être inscrit les personnages sur la liste des morts. Dans ce cas, personne ne cherche plus ces noms, et l’Attention ne monte pas.'
            },
            {
              quoi: 'Le payer pour qu’il écrive ce qu’on lui dicte',
              prix: '20 septims',
              suite: 'Oren a l’habitude et il prend l’argent. Mais il ne dit pas tout. Il note aussi la vraie description des personnages sur une deuxième page, qu’il garde pour lui. Il la vendra à Vaelor le soir du troisième jour, et l’Attention montera de 1 à ce moment-là.'
            },
            {
              quoi: 'Entrer sans passer devant lui',
              test: 'Furtivité DD 12, en groupe',
              suite: 'On peut se cacher sous la bâche d’un chariot, ou se glisser sous l’arche pendant que la chèvre fait des siennes. Leurs noms ne sont écrits nulle part.',
              rate: 'un garde les ramène devant la table. Oren soupire, prend leurs noms et écrit « à revoir » à côté. L’Attention monte de 1.'
            }
          ]}
        />
        <Autrement titre="Si le groupe veut récupérer la deuxième page d’Oren">
          <p>
            Encore faut-il savoir qu’elle existe. Pip, un gamin qui fait les courses pour l’auberge, connaît la combine d’Oren, et il la raconte volontiers aux gens qui sont gentils avec lui. Si le groupe retourne voir Oren avant la réunion du troisième soir, il lui vend cette page quarante septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trouver un lit et un peu d’argent">
        <p>
          Les personnages sont en ville. Il leur faut maintenant de l’argent, un endroit où dormir et l’adresse d’une guérisseuse, au cas où. Laissez les joueurs se promener et aller voir qui ils veulent. L’espion Vaelor est déjà passé partout, et ils vont s’en rendre compte petit à petit.
        </p>

        <BookHeading>Lysa rachète les objets volés</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> vend de la vaisselle dans une ruelle. C’est ce qu’elle dit, en tout cas, parce qu’elle gagne surtout sa vie en rachetant des objets volés. C’est une petite femme bavarde, elle appelle tout le monde « mon cœur » et elle n’oublie jamais un visage. Au fond de sa boutique, derrière un rideau, il y a une porte cachée. Pour une pièce, elle laisse les gens filer par là.
        </p>
        <p>
          « Oh, mon cœur, c’est joli, ça. C’est à toi ? Non, ne réponds pas. Je t’en donne la moitié et je n’ai rien vu. »
        </p>
        <p>
          En vérité, elle a tout vu. Vaelor la paie pour qu’elle lui décrive les nouveaux venus. Le jour où l’Attention arrive à 3, c’est que Lysa lui a parlé du groupe. Les joueurs ne le savent pas, mais la libraire Nahla, qu’ils rencontreront le lendemain, est au courant. Elle leur vendra ce renseignement vingt septims s’ils lui demandent qui parle au Thalmor.
        </p>
        <Choix
          options={[
            {
              quoi: 'Vendre quelque chose à Lysa',
              suite: 'Elle paie tout de suite et ne pose aucune question. Par contre, elle ne donne que la moitié du prix.'
            },
            {
              quoi: 'Vendre à un marchand honnête',
              prix: 'Attention +1',
              suite: 'Il paie le juste prix, mais il leur fait signer un reçu. Tous les soirs, Vaelor passe chez les marchands et se fait montrer les reçus.'
            },
            {
              quoi: 'Payer Lysa pour qu’elle mente à Vaelor',
              prix: '10 septims, Attention -1',
              suite: 'Les joueurs peuvent le faire une fois qu’ils savent que Lysa le renseigne. Elle accepte avec plaisir, parce que Vaelor commence à lui faire peur. Elle lui décrira des gens qui ne leur ressemblent pas du tout. Cela compte comme une description corrigée, donc le groupe ne pourra plus faire baisser l’Attention de cette façon.'
            }
          ]}
        />

        <BookHeading>Un homme trop poli chez la guérisseuse</BookHeading>
        <p>
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> tient le dispensaire de la ville. Elle soigne une Blessure par nuit, et il n’y a pas de jet à faire. On peut aussi dormir chez elle sans donner son nom. En échange, il faut porter les seaux d’eau et changer les draps.
        </p>
        <p>
          À partir du deuxième jour, dès que le groupe passe chez elle, elle prend un des personnages à part. Elle a quelque chose à lui dire, et ça l’inquiète.
        </p>
        <p>
          « Il y a un monsieur qui vient me voir, un Haut-Elfe. Très poli. Il me demande si j’ai soigné des brûlures. J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver dernier. Mais il reviendra, et je mens très mal, vous savez. »
        </p>
        <p>
          Ce monsieur, c’est Vaelor. Il parle de brûlures parce que les évadés sortent d’un fort en feu. Laissez les joueurs faire le lien.
        </p>

        <BookHeading>Des traces de pas à l’auberge</BookHeading>
        <p>
          La Lanterne sourde est tenue par <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, un ancien soldat. Tous les soirs, il ferme lui-même la porte de derrière. Pourtant, le matin, il y a des traces de pas mouillés par terre. Elles partent de cette porte et elles s’arrêtent net au pied de l’escalier, comme si la personne avait disparu.
        </p>
        <p>
          Décrivez ces traces aux joueurs, puis passez à autre chose. Elles préparent le scénario suivant.
        </p>
        <RuleBox title="Une voleuse vit sous l’escalier" label="Pour le MJ">
          <p>
            Elle s’appelle Kesta Rook. Elle dort dans une cachette sous les marches, et la nuit, elle fouille les bagages des voyageurs pour le compte du Thalmor. Elle porte une broche magique qui fait oublier son visage. C’est pour ça que personne ne se rappelle l’avoir vue.
          </p>
          <p>
            Les joueurs la rencontreront au scénario 5. Si l’un d’eux monte la garde dès maintenant, Kesta le voit et ne sort pas de sa cachette. Le matin, il n’y a aucune trace. Bren a remarqué la différence, et il leur demandera bientôt de s’occuper de cette affaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le contact se cache">
        <p>
          Le deuxième jour, les personnages cherchent le contact, Celinne à Haltevoie ou Salim à Sentinelle. S’ils vont le demander à son travail, on leur répond qu’il est en voyage. Bren, l’aubergiste, a entendu dire la même chose.
        </p>
        <p>
          Ce n’est pas vrai. Le contact travaille tous les jours, comme d’habitude. Il a seulement demandé à ses collègues de répondre ça aux inconnus, parce qu’il a peur. Il recevait une lettre d’Ammar tous les mois, et il y a des mois, les lettres se sont arrêtées d’un coup. Il se dit qu’Ammar a été arrêté et qu’il a peut-être donné des noms. En réalité, Ammar n’a parlé de personne.
        </p>
        <p>
          Si les joueurs vont voir le contact dès le premier jour, jouez la même chose. Pip vient les trouver le soir, et Nahla les reçoit le lendemain matin.
        </p>
        <Autrement titre="Si les joueurs montrent le bâton en os ou attendent le contact dans la rue">
          <p>
            C’est bien vu, et ça marche à moitié. Le contact sait maintenant qu’Ammar les envoie, mais il est mort de peur et il refuse de parler en pleine rue. « Pas ici ! Demandez à Nahla, la libraire. » Et il s’en va presque en courant. Le groupe arrive donc chez Nahla sans avoir besoin de Pip, et le contact répondra à son invitation dès ce soir.
          </p>
        </Autrement>

        <BookHeading>Pip connaît quelqu’un</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj> fait les courses de l’auberge. Il a treize ans, et il porte un manteau d’adulte dont les manches lui cachent les mains. Il a entendu les personnages poser leurs questions. Il sait comment les aider, et il compte bien gagner deux pièces au passage.
        </p>
        <p>
          « Faut pas demander ça tout haut au comptoir ! Bien sûr qu’il est pas en voyage, votre ami. Mais faut passer par madame Nahla, la libraire. On lui écrit un mot et on paie quelqu’un qui le porte. Moi je peux, hein. C’est deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>

        <BookHeading>La libraire demande un service</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> vend des livres, et elle arrange aussi des rendez-vous entre des gens qui ne doivent pas être vus ensemble. Sa boutique est minuscule et il y fait très chaud. Elle a bourré la clochette de la porte avec du tissu, pour qu’on n’entende pas les clients entrer.
        </p>
        <p>
          Elle sert du thé à tout le monde. Elle veut bien faire venir le contact ce soir même, mais elle a un ennui, et elle voudrait que le groupe s’en occupe d’abord.
        </p>
        <p>
          « J’ai prêté un vieux livre à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie du traducteur. C’est un relevé de mines, avec les galeries et les chemins. Hier, le Thalmor est venu me le demander. J’ai dit que je ne l’avais jamais eu, sauf que mon nom est écrit dedans. Si on me voit avec la petite, je suis fichue. Vous, on ne vous connaît pas. Rapportez-le-moi, et ce soir vous voyez votre ami. »
        </p>

        <BookHeading>Sera n’ose plus rentrer chez elle</BookHeading>
        <p>
          Sera habite un peu au nord du marché, et Nahla donne l’adresse. Elle a vingt ans. Elle vit chez son maître, Théodric Marelle, un vieux traducteur qui sait lire la langue des Dwemers. Le Thalmor a besoin de lui et l’oblige à travailler. Il fait aussi surveiller Sera, pour que le vieil homme se tienne tranquille.
        </p>
        <p>
          Quand le groupe la trouve, elle est debout au coin de sa rue, son sac serré contre elle. Sa porte est toute proche, mais elle n’ose pas y aller. Un homme la suit depuis ce matin. Il est à trente pas, devant l’étal du poissonnier, et il met vraiment beaucoup de temps à choisir un poisson.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          « C’est vous qui venez pour le livre ? Il est dans mon sac. Vous le voyez, l’homme, derrière moi, devant les poissons ? Ne vous retournez pas ! Il était déjà là quand je suis sortie acheter le pain. »
        </p>
        <p>
          Le groupe peut prendre le livre et s’en aller. Il peut aussi aider Sera. Maren, la guérisseuse, a de la place pour cacher une personne.
        </p>
        <Choix
          options={[
            {
              quoi: 'La conduire chez Maren sans être suivi',
              test: 'Furtivité DD 12, en groupe',
              suite: 'L’homme la perd dans la foule du marché. Maren lui donne un tablier, et Sera passe pour une de ses aides. Si un personnage a trouvé une bonne ruse pour retenir l’homme, le groupe a +2 à ce jet.',
              rate: 'Sera arrive à l’abri, mais l’homme a bien vu les personnages. L’Attention monte de 1.'
            },
            {
              quoi: 'Assommer l’homme aux poissons',
              prix: 'Attention +1',
              suite: 'C’est un soldat du Thalmor habillé en civil. On l’attire dans la ruelle d’à côté et le combat se joue là. S’ils l’interrogent, il dit que Vaelor le paie pour suivre la petite, et il ne sait rien d’autre. Ensuite, Sera peut aller chez Maren tranquillement. Mais le soir, Vaelor voit qu’il lui manque quelqu’un, et c’est pour ça que l’Attention monte.'
            },
            {
              quoi: 'Prendre le livre et la laisser là',
              suite: 'Le groupe ne risque rien et Nahla tient parole. Mais dans la nuit, Vaelor fait enlever Sera pour obliger son maître à obéir. Au matin, c’est Pip qui apporte la nouvelle.'
            },
            {
              quoi: 'Payer Nahla et ne pas s’en mêler',
              prix: '20 septims',
              suite: 'Nahla accepte l’argent à la place du service, et elle s’en sert pour payer un porteur qui ira chercher le livre. Personne n’aide Sera, donc elle est enlevée la nuit suivante.'
            }
          ]}
        />
        <p>
          Si Sera est à l’abri chez Maren, elle raconte ce qu’elle sait. C’est elle qui a porté à son maître le billet du Thalmor, et elle l’a lu en chemin. Demain soir, il doit traduire un texte devant plusieurs Hauts-Elfes. L’adresse était sur le billet. Sera connaît l’endroit et elle le dessine aux personnages. Grâce à ce dessin, le groupe aura +2 à son premier jet pendant la réunion.
        </p>
      </BookSection>

      <BookSection title="Le rendez-vous avec le contact">
        <p>
          Le soir du deuxième jour, Nahla ferme sa librairie et fait passer les personnages dans la pièce du fond. Si l’Attention est déjà à 3 ou plus, elle les fait plutôt descendre à la cave, juste en dessous.
        </p>
        <p>
          Le contact est assis près de la lampe et ne dit pas bonjour. Il a peur d’un piège, et il veut d’abord savoir qui envoie ces gens. C’est le moment de sortir la moitié du petit bâton en os. Il cherche l’autre moitié au fond de sa poche, et les deux morceaux s’emboîtent.
        </p>
        <p>
          Il veut bien regarder leurs papiers, maintenant. Quand il voit le dessin des trois plumes, il devient tout pâle, parce qu’il l’a déjà vu. Ce dessin est sur le cachet du dossier. Il est aussi sur la copie de S’rifa, et sur l’avis de recherche du scénario 3.
        </p>

        <BookHeading>Celinne à Haltevoie</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> a la cinquantaine, et elle vous parle comme une institutrice très patiente. C’est elle qui a réservé les neuf rayons de livres au Thalmor, le mois dernier. L’ordre portait le cachet aux trois plumes. Elle a obéi, et elle en a honte.
        </p>
        <p>
          « Asseyez-vous. Je vais être franche, j’ai failli ne pas venir. J’ai une place à perdre et je l’aime beaucoup. » Elle met ses lunettes. « Mais ces gens me prennent mes livres depuis un mois, et je voudrais bien savoir pourquoi. Montrez-moi vos papiers. »
        </p>

        <BookHeading>Salim à Sentinelle</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un gros homme qui embrasse tout le monde et ferme la porte d’un coup de talon. Lui aussi a quelque chose sur la conscience. Il possède un entrepôt sur le quai, les Trois Jarres, et il le loue à une maison de commerce. Il a vu les trois plumes sur le contrat. Il a aussi compris que cette maison de commerce n’existait pas, mais il a continué à encaisser le loyer.
        </p>
        <p>
          « Vous venez de la part d’Ammar ? Il va bien ? Non, buvez d’abord. » Il déplie une feuille à bout de bras. « Ah. Ah non. Ces caisses-là sont passées par mon quai, et c’est moi qui ai signé. On m’avait dit des chaudrons. Des chaudrons ! On va me pendre. J’ai trois filles, moi. »
        </p>

        <Choix
          options={[
            {
              quoi: 'Gagner sa confiance',
              test: 'Discours ou Savoir DD 13',
              suite: 'Il sait maintenant qu’ils viennent de la part d’Ammar, et ça leur donne +2 à ce jet. Il se demande encore s’ils sauront tenir leur langue. S’ils le rassurent, il explique tout ce qu’il comprend.',
              rate: 'il parle quand même, mais il n’est pas rassuré. Il garde en gage une belle arme ou une feuille du dossier, et il la rendra après la réunion.'
            }
          ]}
        />

        <BookHeading>Ce que disent les trois feuilles</BookHeading>
        <p>
          <strong>La liste d’achats.</strong> On y trouve des rotules, des tuyaux de cuivre, des joints larges comme des roues de chariot. Le contact en conclut que quelqu’un construit une machine énorme près d’Alinor, la capitale des Hauts-Elfes. Il ne sait pas laquelle. Vous, vous savez que c’est le Numidium, le géant de métal. Gardez-le pour vous.
        </p>
        <p>
          <strong>La carte.</strong> Le contact arrive à la lire. La ruine de l’Airain creux est dans la montagne, à deux jours de marche. Le chemin part d’une vieille borne de pierre, au bord d’une route, qui porte le numéro sept. Malheureusement, personne ne sait plus où se trouve cette borne. Les personnages la chercheront au scénario 5.
        </p>
        <p>
          Un joueur pensera sûrement au vieux relevé de mines de Nahla. Le contact l’a regardé. On y voit bien des galeries et des bornes, mais leurs numéros ne sont pas écrits.
        </p>
        <p>
          <strong>L’ordre.</strong> « Quiconque a lu ces comptes ne doit plus pouvoir en parler. » C’est signé Vaelion Sul, un archimage haut-elfe. Les joueurs ne l’ont jamais rencontré, mais c’est lui, le grand ennemi de la campagne. Le contact lit la phrase et repose la feuille tout doucement. Il vient de lire ces comptes, lui aussi.
        </p>
        <Autrement titre="S’il manque des feuilles">
          <p>
            S’rifa avait vu les deux autres feuilles en recopiant la carte, et elle a dit au groupe ce qu’il y avait dessus. Ammar a pu le raconter aussi. Les personnages le répètent, et le contact complète avec ce qu’il a vu de son côté. Il les croit, mais il les prévient : sans les vraies feuilles, personne d’autre ne les croira.
          </p>
        </Autrement>

        <BookHeading>Une réunion secrète demain soir</BookHeading>
        <p>
          Le contact a encore une chose à dire, et elle l’empêche de dormir.
        </p>
        <p>
          À Haltevoie, Celinne a reçu un ordre du Thalmor. Demain, une heure après le coucher du soleil, elle doit faire porter trois livres sur les Dwemers et quatre chaises chez le traducteur Marelle, le maître de Sera. À Sentinelle, on a demandé à Salim de laisser des lampes allumées à l’entrepôt des Trois Jarres, à la même heure, et de renvoyer le gardien chez lui.
        </p>
        <p>
          « Ils vont se réunir là-bas, j’en suis sûr. Moi, ils me connaissent, je ne peux pas y aller. » Le contact regarde les personnages et il attend.
        </p>

        <BookHeading>Le contact propose de cacher les papiers</BookHeading>
        <p>
          Avant de partir, le contact propose de mettre les papiers à l’abri, au cas où le groupe se ferait fouiller. Ça lui fait plaisir qu’on lui fasse confiance, et il s’en souviendra. Si les personnages sont arrêtés, il les aidera à sortir de prison.
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser Celinne recopier les papiers',
              suite: 'C’est possible à Haltevoie. Elle les recopie pendant la nuit. Le groupe garde ses feuilles et Celinne garde un double chez elle. Le risque, c’est que le Thalmor le trouve un jour.'
            },
            {
              quoi: 'Laisser Salim cacher les papiers',
              suite: 'C’est possible à Sentinelle. Il les glisse dans un chargement de sel, et ils y restent jusqu’au départ vers la ruine. Si on fouille les personnages, on ne trouvera rien sur eux.'
            },
            {
              quoi: 'Refuser',
              suite: 'Le contact est vexé. Il continue d’aider le groupe, mais si les personnages sont arrêtés, il n’enverra personne les sortir de prison.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le Thalmor se réunit en secret">
        <p>
          La nuit du troisième jour, le groupe va écouter la réunion. Elle se tient à Haltevoie chez le traducteur Marelle, ou à Sentinelle dans l’entrepôt des Trois Jarres. Deux soldats du Thalmor habillés en civil gardent la rue.
        </p>
        <p>
          Dans la journée, le groupe peut aller repérer les lieux. Montrez-lui le plan, sans jet. Il peut aussi en profiter pour faire baisser l’Attention. Par contre, on ne peut pas parler à Marelle avant la réunion, parce qu’un soldat ne le quitte pas d’une semelle.
        </p>
        <p>
          Le soir venu, demandez à chacun où son personnage se cache. S’installer ne demande aucun jet, car les soldats regardent surtout qui entre par la porte de la rue. De toutes ces cachettes, on entend ce qui se dit.
        </p>

        <BookHeading>À Haltevoie chez le traducteur</BookHeading>
        <p>
          Marelle habite au troisième étage d’une maison de la rue des Relieurs. Les quatre personnes sont dans sa grande pièce, autour d’une table. Il y a trois façons de les écouter.
        </p>
        <p>
          On peut monter par l’escalier de service jusqu’au palier et coller son oreille à la porte. Prévenez les joueurs que la sixième marche grince, ça les fera transpirer un peu. On peut aussi s’installer sur le balcon de la maison d’en face, de l’autre côté de la rue. Enfin, on peut passer par les toits et entrer dans le grenier, juste au-dessus. Les voix y montent par la cheminée.
        </p>
        <p>
          À côté de la grande pièce, il y a la chambre de Marelle. Elle est vide. Une porte la relie à la grande pièce, et une autre donne sur le palier. Celle du palier est fermée à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>À Sentinelle dans l’entrepôt</BookHeading>
        <p>
          Les Trois Jarres, c’est surtout une grande salle pleine de caisses. On y entre par la rue. Au fond, du côté du quai, il y a un bureau, et c’est là que les quatre personnes sont assises. Ici aussi, il y a trois façons de les écouter.
        </p>
        <p>
          Quelques porteurs travaillent encore dans la grande salle, et on peut faire semblant d’en être un. On peut aussi soulever la trappe par où l’on descend les caisses au sous-sol, puis ramper sous le plancher jusque sous le bureau. Enfin, on peut monter sur le toit. Il y a là-haut une tour à vent, une sorte de grande cheminée qui fait descendre l’air frais dans le bureau. Les voix remontent par le même chemin.
        </p>
        <p>
          À côté du bureau, il y a une réserve. Il n’y a personne dedans. Une porte la relie au bureau, une autre donne sur le quai, et une troisième sur la grande salle. Les deux dernières sont fermées à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Quatre personnes autour d’une lampe</BookHeading>
        <p>Une fois tout le monde caché, lisez ce texte.</p>
        <ALire>
          <p>
            Une seule lampe éclaire la table. Un Haut-Elfe aux cheveux blancs, en robe sombre, range les papiers des autres en une pile bien droite. Un elfe plus jeune se tient près de la porte. Il a gardé son manteau.
          </p>
          <p>
            En face, un vieil homme transpire devant un livre ouvert. On lui a servi un verre d’eau et il n’y a pas touché. Le quatrième est un Impérial solide, avec un foulard au cou et une bague toute neuve. Il est assis de travers sur sa chaise et il regarde par la fenêtre.
          </p>
        </ALire>
        <p>
          L’elfe aux cheveux blancs, c’est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>. C’est lui qui trouve des pièces et des savants pour le chantier d’Alinor, et c’est lui qui commande ici. Le jeune elfe près de la porte, c’est Vaelor, l’espion qui cherche le groupe. Le vieil homme, c’est Marelle, le traducteur.
        </p>
        <p>
          Le quatrième s’appelle <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. C’est un capitaine de mercenaires. Le Thalmor le paie pour aller fouiller la ruine, et il n’en sait pas beaucoup plus. Décrivez-le bien, les joueurs le retrouveront sur leur route au scénario 7.
        </p>
        <p>
          Tout le monde entend le début de la conversation, sans faire de jet. Jouez-la en entier.
        </p>
        <p>« Avant de commencer, Vaelor. Des nouvelles des évadés de Fort Brisegrès ? » demande Syllandil.</p>
        <p>
          « Larethil les a perdus à la frontière, répond le jeune elfe. Ils ont lu nos papiers. Ils viendront poser des questions ici, et je les attends. »
        </p>
        <p>« Bien. Vous n’avez pas bu, maître Marelle. L’eau n’est pas bonne ? »</p>
        <p>
          « Si, si. Très bonne. » Le vieil homme tourne une page, puis revient en arrière. « Ma petite Sera, mon apprentie, elle n’est pas rentrée hier soir. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>« Nous allons nous renseigner. Prenez votre temps pour ce passage, il est difficile. »</p>
        <p>
          « Moi, j’aimerais bien qu’on se presse, dit Cassian. J’ai des hommes à nourrir. On va chercher quoi, dans votre Airain creux ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste avant de partir. Trois bergers du col sont allés repérer l’entrée il y a une semaine. Vous n’aurez qu’à suivre leurs traces. »
        </p>
        <p>« Et ils en disent quoi, vos bergers ? »</p>
        <p>
          Syllandil regarde Vaelor. « Nous n’avons pas encore de nouvelles, dit Vaelor. Vous serez payé de toute façon. »
        </p>

        <BookHeading>Rester pour en apprendre plus</BookHeading>
        <p>
          Les personnages savent déjà le plus important. Le Thalmor va envoyer des mercenaires dans la ruine, et trois bergers y sont entrés sans revenir. Ils peuvent très bien s’en aller maintenant.
        </p>
        <p>
          S’ils restent, il y a trois choses à apprendre, et chaque personnage a droit à un seul essai. Comme partout en ville, un jet raté ajoute 1 point d’Attention. Après chaque essai, montrez le chiffre aux joueurs et demandez-leur : « Vous restez ? » S’il arrive à 6, passez à la partie suivante.
        </p>
        <Choix
          titre="Trois choses à apprendre"
          options={[
            {
              quoi: 'Entendre la date du départ',
              test: 'Furtivité DD 12',
              suite: 'Il faut s’approcher, parce que Cassian parle bas. Son expédition part dans huit jours, et des éclaireurs partiront devant dans quatre jours.',
              rate: 'Vaelor tourne la tête et le personnage doit reculer. Le contact trouvera la date tout seul, mais ça lui prendra une journée, et le groupe aura un jour de moins pour se préparer.'
            },
            {
              quoi: 'Suivre la traduction de Marelle',
              test: 'Perception DD 12',
              suite: 'Le vieux livre parle de la ruine. Sa grande porte est condamnée, et on ne peut entrer que par « le grand puits ». Le groupe saura qu’il faut emporter des cordes, et il aura +2 pour descendre dans ce puits au scénario 6.',
              rate: 'le personnage n’entend que le mot « puits ». Il n’aura pas ce bonus.'
            },
            {
              quoi: 'Lire la feuille près de la lampe',
              test: 'Crochetage DD 13 ou Illusion DD 15',
              suite: 'On peut crocheter la porte de la chambre ou de la réserve et regarder de là, ou détourner les regards avec un sort. La feuille est une liste de paiements. On y lit le nom de l’auberge, la Lanterne sourde, une somme et trois dates. Le Thalmor paie donc quelqu’un à l’auberge pour espionner. Le groupe aura +2 à son enquête là-bas au scénario 5.',
              rate: 'un bruit fait lever toutes les têtes. Le personnage doit partir sans avoir rien lu.'
            }
          ]}
        />

        <Autrement titre="Si le groupe attaque la réunion">
          <p>
            Prévenez d’abord les joueurs que toute la rue va entendre. S’ils y vont quand même, les deux soldats de la rue accourent, et Vaelor se bat jusqu’au premier coup qui lui fait perdre de la Santé. Syllandil remplit alors la pièce de fumée et s’enfuit avec lui. Cassian, lui, ramasse son manteau et rentre chez lui, parce qu’on ne l’a pas payé pour se battre en ville.
          </p>
          <p>
            Marelle s’est caché sous la table. Il donne aux personnages les trois renseignements qu’ils auraient pu apprendre en écoutant. L’Attention monte de 2, et l’expédition partira quand même.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe amène une foule en colère à Sentinelle">
          <p>
            Les gens de Sentinelle détestent les Hauts-Elfes, et les joueurs peuvent avoir l’idée de les amener à l’entrepôt. Salim les supplie de ne pas le faire, parce que l’entrepôt est à lui. S’ils insistent, Syllandil et les autres s’enfuient par le quai, et le groupe n’apprend rien d’utile. L’Attention monte de 2. Salim perd son commerce, et il se cache dans la cave de Nahla. Il continuera d’aider le groupe de là-bas.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe ne va pas à la réunion">
          <p>
            Le lendemain, un porteur parle au contact d’une expédition vers la ruine. Le contact met un jour de plus à trouver la date du départ. Le groupe n’aura pas les deux autres renseignements.
          </p>
        </Autrement>
        <Autrement titre="Si un joueur demande pourquoi le Thalmor se cache à Haltevoie">
          <p>
            C’est une bonne question, puisqu’il a le droit d’être là. Mais les autres justiciers de la ville ne savent rien de la machine que construit Vaelion Sul, et Syllandil n’a aucune envie de leur en parler.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Repartir sans se faire prendre">
        <p>
          La réunion se termine. Si le groupe a payé Oren, le greffier de la porte, et ne lui a pas racheté sa deuxième page, Vaelor vient de l’acheter et vous ajoutez 1 point. Regardez ensuite l’Attention pour savoir si on a repéré les personnages.
        </p>
        <p>
          <strong>À 2 points ou moins,</strong> personne n’a rien vu. Le groupe repart tranquillement.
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
              rate: 'Vaelor est juste derrière eux et ils doivent choisir. S’ils abandonnent un sac pour courir plus vite, ils s’en sortent et l’Attention ne monte pas. S’ils gardent tout, Vaelor voit l’un d’eux en pleine lumière, et elle monte de 1.'
            }
          ]}
        />
        <p>
          Que le jet soit réussi ou raté, Vaelor finit par s’arrêter à un carrefour. Il est à peine essoufflé. Un personnage caché tout près l’entend parler à ses hommes.
        </p>
        <p>
          « Laissez-les partir. Je préfère savoir où ils dorment et qui ils vont voir. Demain, vous me ferez le tour des auberges. »
        </p>
        <Autrement titre="Si le groupe suit quelqu’un après la réunion">
          <p>
            Il faut réussir un jet de Furtivité DD 13. Syllandil les mène à l’endroit où il interroge les gens. À Haltevoie, c’est une salle d’audience près des archives. À Sentinelle, c’est la cale d’un bateau à quai. Si Sera a été enlevée, elle est là.
          </p>
          <p>
            Vaelor tourne trois fois autour du marché, puis il disparaît. Cassian va boire une bière et se coucher. Si on l’aborde, il est poli, mais il ne dit pas un mot de l’homme qui le paie.
          </p>
        </Autrement>

        <BookHeading>Marelle cherche son apprentie</BookHeading>
        <p>
          Quand tout est calme, le groupe peut aller parler au vieux traducteur. Il est seul. À Haltevoie, il est resté assis chez lui devant son verre d’eau, la porte ouverte. À Sentinelle, il rentre à petits pas le long du quai.
        </p>
        <p>
          Il ne connaît pas les personnages. Il les prend pour des hommes de Vaelor, et il lève les mains.
        </p>
        <p>
          « J’ai tout traduit, je vous jure, j’ai tout traduit. Dites-moi seulement où elle est. »
        </p>
        <p>
          Il parle de Sera. Si le groupe l’a cachée chez Maren et qu’il le lui dit, il se met à pleurer. Pour les remercier, il leur répète tout de suite ce qu’il a traduit sur la ruine : la grande porte est condamnée, et il faut entrer par le grand puits. Le groupe a donc ce renseignement même si personne ne l’avait entendu.
        </p>
        <p>
          Marelle continuera pourtant de travailler pour le Thalmor. S’il disparaissait maintenant, on chercherait Sera partout.
        </p>
        <Autrement titre="Si Sera a été enlevée">
          <p>
            Marelle a vu un garde passer avec le châle de Sera sur le bras. Il connaît l’endroit où Syllandil interroge les gens, et il est sûr qu’elle est là-bas. À Haltevoie, c’est une salle d’audience, près des archives. À Sentinelle, c’est la cale d’un bateau à quai. Marelle y conduit le groupe.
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
          Jouez cette scène seulement si l’Attention arrive à 6, à n’importe quel moment du chapitre. Sinon, allez directement à la soupe chez Nahla.
        </p>
        <p>
          À Haltevoie, la garde vient chercher les personnages avec une convocation en règle, et elle les emmène dans une salle d’audience. À Sentinelle, on leur met un sac sur la tête, et ils se réveillent dans la cale d’un bateau. Dans les deux cas, on les a fouillés et on a pris leurs armes.
        </p>
        <Autrement titre="Si les joueurs refusent de se laisser arrêter">
          <p>
            Jouez un combat contre quatre gardes à Haltevoie, ou quatre soldats en civil à Sentinelle. Si le groupe gagne ou s’enfuit, il n’y a pas d’interrogatoire. Il se cache une nuit dans la cave de Nahla, et l’Attention redescend à 4 au lieu de 3. S’il perd, continuez la scène normalement.
          </p>
        </Autrement>
        <p>
          Un Haut-Elfe aux cheveux blancs leur avance des chaises. C’est l’inquisiteur Syllandil, celui qui dirige la réunion secrète. Il ne crie pas et il ne menace personne. Il veut une seule chose, la liste de tous les gens qui ont lu le dossier.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici. Vous devez être fatigués. Je n’accuse personne. On nous a volé un dossier, et je pense que vous l’avez eu entre les mains. » Il attend un peu. « Je voudrais seulement savoir une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Dites aux joueurs que leurs personnages sortiront vivants d’ici, pour qu’ils ne se jettent pas sur les gardes. Syllandil a reçu l’ordre de faire taire tous les lecteurs du dossier, mais il a besoin du groupe pour trouver les autres. Il compte donc le laisser partir et le faire suivre. Ça, ne le dites pas.
        </p>
        <p>
          Si les personnages avaient des feuilles du dossier sur eux, elles sont perdues. Celles que Salim a cachées dans le sel ne risquent rien. Même sans la carte, le groupe pourra trouver la ruine, parce qu’il l’a regardée tous les soirs pendant dix jours et qu’il la connaît par cœur. On leur rendra leurs armes à la sortie.
        </p>
        <Choix
          titre="Quatre réponses possibles"
          options={[
            {
              quoi: 'Raconter un beau mensonge',
              test: 'Discours DD 15',
              suite: 'Syllandil les croit. Il les relâche et il envoie Vaelor suivre une fausse piste. Donner le nom d’un ennemi ou d’un mort marche aussi, avec le même jet.',
              rate: 'Syllandil les remercie et les relâche aussi. Mais il a compris qu’ils mentaient, et Vaelor les suit. Ouvrez « Si Vaelor suit le groupe », juste en dessous.'
            },
            {
              quoi: 'Échanger une feuille cachée contre la liberté',
              suite: 'Si le groupe a caché une feuille quelque part, Syllandil l’envoie chercher, et il tient parole. Cette feuille est perdue. Si c’était Salim qui la gardait, le Thalmor sait maintenant qu’il est mêlé à l’affaire, et il doit se cacher chez Nahla.'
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
          N’oubliez pas de redescendre l’Attention à 3 quand ils sortent.
        </p>
        <Autrement titre="Si Vaelor suit le groupe">
          <p>
            Les personnages peuvent le semer avec un jet de Furtivité DD 14. S’ils n’y arrivent pas, il découvre à qui ils parlent, et l’Attention remonte à 4.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe veut prévenir l’ami qu’il a dénoncé">
          <p>
            Les joueurs ont sans doute donné le nom du contact. Il dort au-dessus de son lieu de travail, au nord de la ville. Pour arriver chez lui avant les soldats, il faut réussir un jet d’Athlétisme DD 12 en groupe. Si c’est réussi, le contact court se cacher dans la cave de Nahla, et il continue d’aider le groupe.
          </p>
          <p>
            S’ils arrivent trop tard, ils trouvent la porte enfoncée. Le contact a été arrêté. Si Celinne avait recopié les papiers, les soldats ont pris son double. Si Salim cachait les feuilles, Nahla a eu le temps de les sortir du sel. C’est elle qui aidera le groupe à la place du contact, jusqu’au scénario 8.
          </p>
          <p>
            Si le groupe a donné le nom de Nahla ou de quelqu’un d’autre en ville, cette personne s’échappe quoi qu’il arrive. Pip écoute à toutes les portes, et il l’a prévenue.
          </p>
        </Autrement>
        <Autrement titre="Si l’arrestation a lieu avant la réunion">
          <p>
            On relâche les personnages au plus tard l’après-midi du troisième jour, et la réunion a lieu le soir comme prévu. S’ils n’ont pas encore rencontré le contact, Pip les attend à la sortie et les emmène tout droit chez Nahla.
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

      <BookSection title="On fait le point autour d’une soupe">
        <p>
          La soirée finit chez Nahla, la libraire. Gardez dix minutes pour cette scène. Les joueurs ont rencontré beaucoup de monde en trois jours, et ils ont besoin de remettre l’histoire en ordre.
        </p>
        <ALire>
          <p>
            Nahla ouvre avant que vous ayez frappé. Elle regarde la rue derrière vous, tire le verrou et vous pousse vers le fond. Il fait chaud et il reste de la soupe. Pip dort sur un tas de vieux papiers, enroulé dans son manteau.
          </p>
          <p>
            Votre contact vous attend depuis des heures à la petite table. La bougie est presque finie. À côté, il y a une carte des montagnes déchirée aux plis et trois lettres coincées sous un verre. On remplit vos bols.
          </p>
        </ALire>
        <p>
          Si l’Attention est à 3 ou plus, tout le monde descend à la cave avec sa soupe, et la scène est la même.
        </p>
        <p>
          Laissez d’abord les joueurs raconter la réunion avec leurs mots. Quand ils décrivent l’elfe aux cheveux blancs, le contact leur apprend son nom, Syllandil. S’il avait gardé quelque chose en gage, il le leur rend. Ensuite, il pose le doigt sur la carte et il reprend tout depuis le début. Si le groupe n’a pas entendu la date du départ, enlevez les huit jours de sa réplique.
        </p>
        <p>
          « Bon. À Alinor, ils construisent une machine, et ils achètent toutes les pièces qu’ils trouvent. Et maintenant ils veulent vider votre ruine. On ne sait pas ce qu’il y a dedans. Ils y envoient des mercenaires dans huit jours, et vous, vous pouvez y être en deux. Il nous manque juste la borne sept. »
        </p>
        <p>
          « Juste », répète Nahla en débarrassant les bols.
        </p>
        <p>
          La borne sept, c’est la vieille pierre d’où part le chemin de la ruine. Il y a des dizaines de bornes comme ça dans la montagne, et le contact explique pourquoi personne ne sait laquelle est la bonne. À Haltevoie, un registre donnait la place de chacune, mais le Thalmor l’a emporté avec les autres livres. À Sentinelle, les caravanes ne se servent plus des bornes depuis l’époque du grand-père de Salim, et tout le monde a oublié les numéros.
        </p>
        <p>
          Il a quand même une idée. Il sort les trois lettres de sous le verre. Elles viennent de gens qui ont demandé de l’aide à la garde, et la garde les a renvoyés chez eux. Deux de ces lettres viennent du pied de la montagne, du côté de la ruine, et il s’y passe des choses bizarres depuis que le Thalmor prépare son expédition. La troisième est de Bren, le patron de la Lanterne sourde. Chez lui, quelqu’un vole les voyageurs et ouvre leur courrier.
        </p>
        <p>
          « L’un de ces gens a forcément vu passer quelque chose. On les lira ensemble demain matin, à la Lanterne sourde. Là, vous dormez debout. »
        </p>
        <p>
          Arrêtez la partie ici. Le scénario 5 commence à l’auberge, le lendemain matin. S’il a fallu une journée au contact pour trouver la date du départ, il commence un jour plus tard.
        </p>
        <Autrement titre="Si le contact a été arrêté">
          <p>
            Nahla ouvre la porte, puis elle s’assoit à la place du contact. Elle dit qu’on l’a emmené et qu’elle s’occupe de la suite. Elle ne demande pas qui l’a dénoncé. C’est elle qui résume l’affaire, à sa façon, et qui montre les lettres.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a passé la nuit en prison">
          <p>Jouez la même scène le lendemain soir.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ces trois jours.
        </p>
        <p>
          Notez ensuite combien le groupe a de points d’Attention, et cochez ce qui s’est passé à votre table. Vous allez lire plusieurs fois le mot « Avance ». C’est le nombre de jours que le groupe a devant lui avant le départ des éclaireurs ennemis. La règle est expliquée au début du scénario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a au moins 1 point d’Attention.', change: 'Il commence le scénario suivant avec le même nombre. Il peut encore le faire baisser avec les moyens qu’il n’a pas utilisés.', quand: 'Scénario 5' },
            { fait: 'Le groupe a entendu la date du départ.', change: 'L’expédition part dans huit jours et ses éclaireurs dans quatre. Le groupe commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe n’a pas entendu la date.', change: 'Le contact perd une journée à la trouver. Le groupe commence avec 3 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe sait qu’on entre dans la ruine par le grand puits.', change: 'Il emporte des cordes, et il a +2 pour descendre.', quand: 'Scénario 6' },
            { fait: 'Le groupe a lu la liste de paiements.', change: 'Il sait que le Thalmor paie un espion à la Lanterne sourde. Il a +2 à l’enquête sur les vols de l’auberge.', quand: 'Scénario 5' },
            { fait: 'Celinne a recopié le dossier.', change: 'Son double vaut les vraies feuilles quand il faudra convaincre les puissants de l’Empire. Mais si l’Attention arrive à 6 avant le départ, le Thalmor le trouve chez elle.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Personne ne peut le voler. Salim le rend au moment du départ. S’il a été arrêté, c’est Nahla qui le rend.', quand: 'Scénario 5' },
            { fait: 'Le Thalmor a pris des feuilles pendant l’interrogatoire.', change: 'Le groupe peut toujours trouver la ruine, mais il aura moins de preuves à montrer à la capitale de l’Empire.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla prend sa place, et elle se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire n’a plus de place pour cacher quelqu’un d’autre.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentrera chez son maître quand l’expédition partira. Tous les deux refuseront de parler au groupe. Maren a encore une place pour cacher quelqu’un.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
