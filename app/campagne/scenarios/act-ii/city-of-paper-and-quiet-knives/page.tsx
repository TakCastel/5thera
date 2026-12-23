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
          Bienvenue dans une ville où tout le monde regarde par-dessus son épaule. Ici, on se bat avec de faux noms, des messages glissés sous les portes et des bouts de conversation volés à travers un mur.
        </p>
        <p>
          Après dix jours de route, les personnages arrivent dans une grande ville avec une carte volée aux Hauts-Elfes. Elle mène à une vieille ruine dans la montagne, mais elle est couverte de chiffres et de signes qu’ils ne comprennent pas. Une seule personne en ville saurait la lire, et elle a tellement peur qu’elle se cache.
        </p>
        <p>
          Il va falloir la trouver et gagner sa confiance. Elle leur lira la carte, puis elle leur parlera d’une réunion secrète que les Hauts-Elfes tiennent le lendemain soir. En allant l’écouter, le groupe apprendra que l’ennemi s’apprête à fouiller la même ruine.
        </p>
        <p>
          Tout ça dure trois jours, et pendant ce temps on les cherche. Chaque question posée leur apprend quelque chose et risque de les faire remarquer. C’est ce qui fait le sel du chapitre.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Les Hauts-Elfes sont gouvernés par un parti, le Thalmor. Il achète en secret des morceaux de vieilles machines construites par les Dwemers, un peuple disparu depuis des milliers d’années. Il s’en sert pour reconstruire un géant de métal, le Numidium. Un comptable, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, a découvert ces achats et il a volé trois feuilles qui les prouvaient.
        </p>
        <p>
          Au premier scénario, le Thalmor a attaqué Fort Brisegrès, la prison où l’on gardait Ammar et ses feuilles. Les personnages y étaient enfermés, eux aussi, et ils se sont évadés cette nuit-là. Le Thalmor les recherche, parce qu’ils en savent trop.
        </p>
        <p>
          La justicière qui les poursuivait, Larethil, les a laissés filer. Ses chefs l’ont punie, et ils ont confié l’affaire à l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe très poli qui vivait déjà en ville. Il s’est dit que des gens avec des papiers pareils viendraient forcément les faire lire ici, alors il les attend.
        </p>
        <p>
          Tous les jours, il fait le tour des aubergistes, des guérisseurs et des marchands, et il leur demande s’ils ont vu passer des inconnus. Il veut reprendre les trois feuilles, ou la copie de la carte si le Thalmor a déjà les feuilles. Il veut aussi savoir qui d’autre les a lues.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Demandez aux joueurs ce que leurs personnages ont dans leurs sacs.
        </p>
        <p>
          <strong>Ils ont peut-être le dossier.</strong> C’est l’étui en cuir où sont rangées les trois feuilles d’Ammar. La première est une longue liste de pièces de machines. La deuxième est la carte d’une ruine qui s’appelle l’Airain creux. La troisième est un ordre : il faut faire taire tous ceux qui ont lu ces papiers. Sur le cachet de cire de l’étui, on voit trois plumes autour d’un œil.
        </p>
        <p>
          <strong>Sinon, ils ont une copie de la carte.</strong> S’rifa, une contrebandière qui était en prison avec eux, l’avait recopiée en cachette avant l’attaque.
        </p>
        <p>
          <strong>Ils ont aussi la moitié d’un petit bâton en os.</strong> Ammar l’avait fendu en deux, et il avait envoyé l’autre moitié à une personne de confiance, ici, en ville. Si les deux morceaux s’emboîtent, cette personne saura que le groupe vient de sa part.
        </p>
        <p>
          C’est elle que les personnages viennent voir. Son nom change selon la ville que les joueurs ont choisie, alors dans tout le chapitre, on l’appellera « le contact ». Ammar et le contact s’écrivaient tous les mois, mais ils ne se sont jamais rencontrés.
        </p>
        <p>
          <strong>Côté argent,</strong> le groupe a une vingtaine de septims, les pièces d’or de l’Empire. S’il a perdu ses affaires au fort, il n’a rien. Il ne pourra donc pas tout s’offrir dans ce chapitre, à moins de vendre quelque chose. Une bonne arme vaut trente septims.
        </p>
        <RuleBox title="Ce que le Thalmor sait du groupe" label="Règle">
          <p>
            Pendant ce chapitre et le suivant, vous allez compter les points d’Attention. C’est un chiffre qui va de 0 à 6. Plus il est haut, plus Vaelor est près de trouver les personnages. Écrivez-le sur une feuille que tout le monde peut voir.
          </p>
          <p>
            <strong>Au départ,</strong> le groupe a 0 point. Il en a 1 si le Thalmor connaît déjà les visages des personnages, c’est noté à la fin du scénario 3. Ajoutez encore 1 s’ils se promènent en ville avec des armes, ou avec des habits de la Légion, l’armée de l’Empire.
          </p>
          <p>
            <strong>Chaque jet raté en ville</strong> ajoute 1 point. S’il manque de 1 à 4 points, les personnages obtiennent quand même ce qu’ils voulaient, et ce point d’Attention est leur petit ennui.
          </p>
          <p>
            C’est toujours 1 seul point, même pour un jet de groupe, et même si le choix vous le rappelle. Les jets faits pendant un combat ou un interrogatoire n’ajoutent rien.
          </p>
          <p>
            <strong>À 3 points,</strong> Vaelor a leur description. L’aubergiste avertit le groupe qu’on est venu poser des questions, et il lui conseille d’aller dormir chez Maren, la guérisseuse. Le contact devient très prudent lui aussi, et il ne veut plus les voir que dans la cave de la librairie.
          </p>
          <p>
            <strong>À 6 points,</strong> Vaelor les fait arrêter. Jouez la partie « Si le groupe se fait arrêter », plus bas sur cette page. Quand ils en sortent, le chiffre redescend à 3.
          </p>
          <p>
            <strong>On peut aussi faire baisser ce chiffre.</strong> Le groupe perd 1 point s’il change de vêtements et d’auberge, 1 s’il paie quelqu’un pour corriger un registre ou une description, et 1 s’il reste caché une journée entière. Chaque moyen ne marche qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Haltevoie ou Sentinelle">
        <p>
          À la fin du scénario 3, les joueurs ont choisi leur ville. L’histoire est presque la même dans les deux. Lisez seulement la partie qui vous concerne.
        </p>

        <BookHeading>Si vous jouez à Haltevoie</BookHeading>
        <p>
          Haltevoie est une ville de la province de Hauteroche, qui appartient à l’Empire. Le contact s’appelle <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Elle est archiviste, et elle travaille en haut de la colline, au nord de la ville.
        </p>
        <p>
          L’Empire a perdu une guerre contre les Hauts-Elfes, et il a signé la paix. Depuis, le Thalmor a le droit d’enquêter ici. Il se promène en plein jour et la garde est obligée de l’aider.
        </p>
        <p>
          Dans cette ville, on vous demande des papiers pour tout. Un faux papier donne donc +2 aux jets de Discours. Mais si le jet est complètement raté, de 5 points ou plus, on s’aperçoit que le papier est faux, et l’Attention monte de 2 au lieu de 1.
        </p>
        <p>
          Le premier jour, faites entendre une rumeur aux joueurs. <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, un scribe des archives, râle contre le Thalmor devant tous ceux qui veulent l’écouter. En une nuit, on lui a réservé neuf rayons de livres, et il n’a plus le droit d’y toucher. Ils parlent tous des Dwemers ou des lunes. Si les joueurs demandent ce que les lunes viennent faire là, laissez-les chercher. Ils l’apprendront plus tard.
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
          Le premier jour, faites entendre une rumeur aux joueurs. Tous les marchands du port la racontent. Des étrangers achètent de la vieille ferraille dwemer aussi cher que de l’argent, et ils menacent ceux qui refusent de vendre.
        </p>

        <Autrement titre="Si le groupe dénonce un espion du Thalmor en pleine rue">
          <p>
            À Haltevoie, la garde arrête le personnage qui a crié, et les autres doivent s’excuser et payer pour le faire sortir. À Sentinelle, la foule chasse l’espion de la ville, mais tout le monde a vu les personnages et l’Attention monte de 2. La nuit suivante, deux soldats du Thalmor habillés en civil viennent les attaquer pour se venger.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La ville et les trois jours à venir">
        <p>
          Le groupe arrive par la porte du sud. La Grande Rue monte tout droit jusqu’à la place du marché, au milieu de la ville. C’est là que se trouve l’auberge des voyageurs, la Lanterne sourde.
        </p>
        <p>
          Trois autres adresses vont servir. Lysa, qui rachète les objets volés, a une boutique dans une ruelle à l’ouest du marché. Maren, la guérisseuse, a son dispensaire à l’est, contre le rempart. Nahla, la libraire, est au nord-ouest, dans une rue étroite.
        </p>
        <p>
          Le contact travaille tout au nord, et la réunion secrète aura lieu dans son quartier. La ville se traverse à pied en vingt minutes.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Le premier jour, les personnages passent la porte et trouvent un lit. Le deuxième, ils rendent un service à la libraire, et le soir, elle leur fait rencontrer le contact. Le troisième, ils se préparent en attendant la nuit, puis ils vont écouter la réunion.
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
          Plus personne n’est là pour les guider. Si vous jouez à Haltevoie, c’est <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire, qui les a amenés jusqu’ici. Il est reparti en leur laissant de faux papiers. Si vous jouez à Sentinelle, ils ont voyagé avec le marchand <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, qui vient de les quitter pour entrer par la porte des caravanes. Laissez les joueurs s’inventer des noms, un métier et une raison de venir.
        </p>
        <p>
          L’homme au registre s’appelle <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj>. Il est greffier depuis onze ans. Il sait que la moitié des voyageurs lui mentent et ça lui est égal. Tout ce qu’il veut, c’est une page bien propre et une file qui avance.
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
              suite: 'Vaelor a la liste des prisonniers du fort et il vient lire ce registre, donc il reconnaît les noms. L’Attention ne monte pas si Dalia, une sergente du fort, a inscrit les personnages sur la liste des morts au scénario 1.'
            },
            {
              quoi: 'Le payer pour qu’il écrive ce qu’on lui dicte',
              prix: '20 septims',
              suite: 'Oren a l’habitude et il prend l’argent. Mais il note aussi la vraie description des personnages sur une deuxième page, qu’il garde pour lui. Il la vendra à Vaelor le soir du troisième jour, et l’Attention montera de 1 à ce moment-là.'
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
            Encore faut-il savoir qu’elle existe. Pip, un gamin qui fait les courses pour l’auberge, connaît la combine et la raconte volontiers à ceux qui sont gentils avec lui. Avant la réunion du troisième soir, Oren leur vend cette page quarante septims, ou il l’échange contre une bonne arme.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trouver un lit et un peu d’argent">
        <p>
          Il faut maintenant un endroit où dormir, de l’argent, et l’adresse d’une guérisseuse au cas où. Laissez les joueurs aller voir qui ils veulent. L’espion Vaelor est déjà passé partout, et ils vont s’en rendre compte petit à petit.
        </p>

        <BookHeading>Lysa rachète les objets volés</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> vend de la vaisselle dans une ruelle. C’est ce qu’elle dit, en tout cas, parce qu’elle gagne surtout sa vie en rachetant des objets volés. C’est une petite femme bavarde qui n’oublie jamais un visage. Au fond de sa boutique, derrière un rideau, il y a une porte cachée. Pour une pièce, elle laisse les gens filer par là.
        </p>
        <p>
          « Oh, mon cœur, c’est joli, ça. C’est à toi ? Non, ne réponds pas. Je t’en donne la moitié et je n’ai rien vu. »
        </p>
        <p>
          En vérité, elle a tout vu. Vaelor la paie pour qu’elle lui décrive les nouveaux venus, et quand l’Attention arrive à 3, c’est qu’elle lui a parlé du groupe. Les joueurs ne le savent pas, mais Nahla, la libraire qu’ils rencontreront le lendemain, peut leur vendre ce renseignement vingt septims.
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
              suite: 'Il faut d’abord savoir que Lysa le renseigne. Elle accepte avec plaisir, parce que Vaelor commence à lui faire peur, et elle lui décrira des gens qui ne leur ressemblent pas du tout. Cela compte comme une description corrigée, donc ça ne marchera pas une deuxième fois.'
            }
          ]}
        />

        <BookHeading>Un homme trop poli chez la guérisseuse</BookHeading>
        <p>
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> tient le dispensaire de la ville. Elle soigne une Blessure par nuit, sans jet. On peut aussi dormir chez elle sans donner son nom, à condition de porter les seaux d’eau et de changer les draps.
        </p>
        <p>
          À partir du deuxième jour, dès que le groupe passe chez elle, elle prend un des personnages à part. Quelque chose l’inquiète.
        </p>
        <p>
          « Il y a un monsieur qui vient me voir, un Haut-Elfe. Très poli. Il me demande si j’ai soigné des brûlures. J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver dernier. Mais il reviendra, et je mens très mal, vous savez. »
        </p>
        <p>
          Ce monsieur, c’est Vaelor. Il parle de brûlures parce que les évadés sortent d’un fort en feu. Laissez les joueurs faire le lien.
        </p>
        <BookHeading>Des traces de pas à l’auberge</BookHeading>
        <p>
          La Lanterne sourde est tenue par <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, un ancien soldat. Tous les soirs, il ferme lui-même la porte de derrière. Pourtant, le matin, il y a des traces de pas mouillés par terre. Elles partent de cette porte et elles s’arrêtent net au pied de l’escalier, comme si la personne avait disparu. Décrivez-les aux joueurs, puis passez à autre chose.
        </p>
        <RuleBox title="Une voleuse vit sous l’escalier" label="Pour le MJ">
          <p>
            Elle s’appelle Kesta Rook. Elle dort dans une cachette sous les marches, et la nuit, elle fouille les bagages des voyageurs pour le compte du Thalmor. Elle porte une broche magique qui fait oublier son visage, donc personne ne se rappelle l’avoir vue.
          </p>
          <p>
            Les joueurs la rencontreront au scénario 5. Si l’un d’eux monte la garde dès maintenant, Kesta le voit et ne sort pas. Le matin, il n’y a aucune trace, et Bren le remarque. Il leur demandera bientôt de s’occuper de cette affaire.
          </p>
        </RuleBox>
        <RuleBox title="Le boulanger de la Grande Rue" label="Quelque chose cloche">
          <p>
            Le premier jour, montrez aux joueurs une boulangerie qui sent bon, au coin de la Grande Rue. Le lendemain, il y a un barbier. Il coupe les cheveux ici depuis trente ans, et son père avant lui. Tous les voisins vous le diront.
          </p>
          <p>
            Quand il rend la monnaie, il y a de la farine sur les pièces.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le contact se cache">
        <p>
          Le deuxième jour, les personnages cherchent le contact, Celinne à Haltevoie ou Salim à Sentinelle. À son travail, on leur répond qu’il est en voyage, et Bren, l’aubergiste, a entendu dire la même chose.
        </p>
        <p>
          Ce n’est pas vrai. Le contact travaille tous les jours, mais il a demandé à ses collègues de répondre ça aux inconnus, parce qu’il a peur. Les lettres d’Ammar se sont arrêtées d’un coup. Il se dit qu’Ammar a été arrêté et qu’il a peut-être donné des noms. En réalité, Ammar n’a parlé de personne.
        </p>
        <p>
          Si les joueurs s’y prennent dès le premier jour, jouez la même chose. Pip vient les trouver le soir, et Nahla les reçoit le lendemain matin.
        </p>
        <Autrement titre="Si les joueurs montrent le bâton en os ou attendent le contact dans la rue">
          <p>
            C’est bien vu, et ça marche à moitié. Le contact sait maintenant qu’Ammar les envoie, mais il refuse de parler en pleine rue. « Pas ici ! Demandez à Nahla, la libraire. » Et il s’en va presque en courant. Le groupe peut se passer de Pip, et le contact viendra au rendez-vous de Nahla.
          </p>
        </Autrement>

        <BookHeading>Pip connaît quelqu’un</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj> fait les courses de l’auberge. Il a treize ans, et il porte un manteau d’adulte dont les manches lui cachent les mains. Il a entendu les personnages poser leurs questions, et il compte bien gagner deux pièces en les aidant.
        </p>
        <p>
          « Faut pas demander ça tout haut au comptoir ! Bien sûr qu’il est pas en voyage, votre ami. Mais faut passer par madame Nahla, la libraire. On lui écrit un mot et on paie quelqu’un qui le porte. Moi je peux, hein. C’est deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>

        <BookHeading>La libraire demande un service</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> vend des livres, et elle arrange aussi des rendez-vous entre des gens qui ne doivent pas être vus ensemble. Sa boutique est minuscule et il y fait très chaud. Elle a bourré la clochette de la porte avec du tissu, pour qu’on n’entende pas les clients entrer.
        </p>
        <p>
          Elle sert du thé à tout le monde. Elle peut faire venir le contact ce soir même, mais elle voudrait d’abord que le groupe règle un ennui pour elle.
        </p>
        <p>
          « J’ai prêté un vieux livre à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie du traducteur. C’est un relevé de mines, avec les galeries et les chemins. Hier, le Thalmor est venu me le demander. J’ai dit que je ne l’avais jamais eu, sauf que mon nom est écrit dedans. Si on me voit avec la petite, je suis fichue. Vous, on ne vous connaît pas. Rapportez-le-moi, et ce soir vous voyez votre ami. »
        </p>

        <BookHeading>Sera n’ose plus rentrer chez elle</BookHeading>
        <p>
          Sera a vingt ans. Elle habite un peu au nord du marché, chez son maître, Théodric Marelle, un vieux traducteur qui sait lire la langue des Dwemers. Le Thalmor a besoin de lui et l’oblige à travailler. Il fait aussi surveiller Sera, pour que le vieil homme se tienne tranquille.
        </p>
        <p>
          Quand le groupe la trouve, elle est debout au coin de sa rue, son sac serré contre elle. Sa porte est toute proche, mais elle n’ose pas y aller. Un homme la suit depuis ce matin. Il est à trente pas, devant l’étal du poissonnier, et il met vraiment beaucoup de temps à choisir un poisson.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          « C’est vous qui venez pour le livre ? Il est dans mon sac. Vous le voyez, l’homme, derrière moi, devant les poissons ? Ne vous retournez pas ! Il était déjà là quand je suis sortie acheter le pain. »
        </p>
        <p>
          Le groupe peut prendre le livre et s’en aller, ou aider Sera. Maren, la guérisseuse, a de la place pour cacher une personne.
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
              suite: 'C’est un soldat du Thalmor habillé en civil. On l’attire dans la ruelle d’à côté et le combat se joue là. Il sait seulement que Vaelor le paie pour suivre la petite. Ensuite, Sera peut aller chez Maren tranquillement. Mais le soir, Vaelor voit bien qu’il lui manque quelqu’un.'
            },
            {
              quoi: 'Prendre le livre et la laisser là',
              suite: 'Le groupe ne risque rien et Nahla tient parole. Mais dans la nuit, Vaelor fait enlever Sera pour obliger son maître à obéir. Au matin, c’est Pip qui apporte la nouvelle.'
            },
            {
              quoi: 'Payer Nahla et ne pas s’en mêler',
              prix: '20 septims',
              suite: 'Nahla s’en sert pour payer un porteur qui ira chercher le livre. Personne n’aide Sera, donc elle est enlevée la nuit suivante.'
            }
          ]}
        />
        <p>
          Si elle est à l’abri chez Maren, Sera raconte ce qu’elle sait. C’est elle qui a porté à son maître le billet du Thalmor, et elle l’a lu en chemin. Demain soir, il doit traduire un texte devant plusieurs Hauts-Elfes, à une adresse qu’elle connaît. Elle dessine les lieux aux personnages. Grâce à ce dessin, le groupe aura +2 à son premier jet pendant la réunion.
        </p>
      </BookSection>

      <BookSection title="Le rendez-vous avec le contact">
        <p>
          Le soir du deuxième jour, Nahla ferme sa librairie et fait passer les personnages dans la pièce du fond, ou à la cave si l’Attention est déjà à 3 ou plus.
        </p>
        <p>
          Le contact est assis près de la lampe et ne dit pas bonjour. Il a peur d’un piège, et il veut d’abord savoir qui envoie ces gens. C’est le moment de sortir la moitié du petit bâton en os. Il cherche l’autre moitié au fond de sa poche, et les deux morceaux s’emboîtent.
        </p>
        <p>
          Il veut bien regarder leurs papiers, maintenant. Quand il voit le dessin des trois plumes, il devient tout pâle, parce qu’il l’a déjà vu. Ce dessin est sur le cachet du dossier, sur la copie de S’rifa, et sur l’avis de recherche du scénario 3.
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
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un gros homme qui embrasse tout le monde et ferme la porte d’un coup de talon. Lui aussi a quelque chose sur la conscience. Il possède un entrepôt sur le quai, les Trois Jarres, et il le loue à une maison de commerce. Il a vu les trois plumes sur le contrat. Il a aussi compris que cette maison n’existait pas, mais il a continué à encaisser le loyer.
        </p>
        <p>
          « Vous venez de la part d’Ammar ? Il va bien ? Non, buvez d’abord. » Il déplie une feuille à bout de bras. « Ah. Ah non. Ces caisses-là sont passées par mon quai, et c’est moi qui ai signé. On m’avait dit des chaudrons. Des chaudrons ! On va me pendre. J’ai trois filles, moi. »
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
          <strong>La liste d’achats.</strong> On y trouve des rotules, des tuyaux de cuivre, des joints larges comme des roues de chariot. Le contact en conclut que quelqu’un construit une machine énorme près d’Alinor, la capitale des Hauts-Elfes. Il ne sait pas laquelle. C’est le Numidium, mais gardez-le pour vous.
        </p>
        <p>
          <strong>La carte.</strong> Le contact arrive à la lire. La ruine de l’Airain creux est dans la montagne, à deux jours de marche. Le chemin part d’une vieille borne de pierre, au bord d’une route, qui porte le numéro sept. Malheureusement, personne ne sait plus où elle se trouve. Le vieux relevé de mines de Nahla montre bien des bornes, mais sans leurs numéros.
        </p>
        <p>
          <strong>L’ordre.</strong> « Quiconque a lu ces comptes ne doit plus pouvoir en parler. » C’est signé Vaelion Sul, un archimage haut-elfe. C’est lui, le grand ennemi de la campagne. Le contact lit la phrase et repose la feuille tout doucement. Il vient de lire ces comptes, lui aussi.
        </p>
        <Autrement titre="S’il manque des feuilles">
          <p>
            S’rifa avait vu les deux autres feuilles, ou Ammar a pu raconter ce qu’elles disaient. Les personnages le répètent, et le contact complète avec ce qu’il a vu de son côté. Il les croit, mais il les prévient : sans les vraies feuilles, personne d’autre ne les croira.
          </p>
        </Autrement>

        <BookHeading>Une réunion secrète demain soir</BookHeading>
        <p>
          Le contact a encore une chose à dire, et elle l’empêche de dormir.
        </p>
        <p>
          À Haltevoie, Celinne a reçu un ordre du Thalmor. Demain, une heure après le coucher du soleil, elle doit faire porter trois livres sur les Dwemers et quatre chaises chez le traducteur Marelle, le maître de Sera. À Sentinelle, on a demandé à Salim de laisser des lampes allumées aux Trois Jarres, à la même heure, et de renvoyer le gardien chez lui.
        </p>
        <p>
          « Ils vont se réunir là-bas, j’en suis sûr. Moi, ils me connaissent, je ne peux pas y aller. » Il regarde les personnages et il attend.
        </p>

        <BookHeading>Le contact propose de cacher les papiers</BookHeading>
        <p>
          Avant de partir, le contact propose de mettre les papiers à l’abri, au cas où le groupe se ferait fouiller. S’ils lui font confiance, il les aidera à sortir de prison en cas d’arrestation.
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
          Dans la journée, le groupe peut aller repérer les lieux. Montrez-lui le plan, sans jet. Par contre, on ne peut pas parler à Marelle avant la réunion, parce qu’un soldat ne le quitte pas d’une semelle.
        </p>
        <p>
          Le soir venu, demandez à chacun où son personnage se cache. S’installer ne demande aucun jet, car les soldats surveillent surtout la porte de la rue.
        </p>

        <BookHeading>À Haltevoie chez le traducteur</BookHeading>
        <p>
          Marelle habite au troisième étage d’une maison de la rue des Relieurs. La réunion se tient dans sa grande pièce, et il y a trois façons de l’écouter.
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
          Les Trois Jarres, c’est surtout une grande salle pleine de caisses, où l’on entre par la rue. La réunion se tient au fond, du côté du quai, dans un bureau. Ici aussi, il y a trois façons de l’écouter.
        </p>
        <p>
          Quelques porteurs travaillent encore dans la grande salle, et on peut faire semblant d’en être un. On peut aussi soulever la trappe par où l’on descend les caisses au sous-sol, puis ramper sous le plancher jusque sous le bureau. Enfin, on peut monter sur le toit. Il y a là-haut une tour à vent, une sorte de grande cheminée qui fait descendre l’air frais dans le bureau et remonter les voix.
        </p>
        <p>
          À côté du bureau, il y a une réserve vide. Une porte la relie au bureau, une autre donne sur le quai, et une troisième sur la grande salle. Les deux dernières sont fermées à clé.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Quatre personnes autour d’une lampe</BookHeading>
        <p>Une fois tout le monde caché, lisez ce texte.</p>
        <ALire>
          <p>
            Une seule lampe éclaire la table. Un Haut-Elfe aux cheveux blancs, en robe sombre, range les papiers des autres en une pile bien droite. Il parle tout bas. Chaque fois qu’il ouvre la bouche, la flamme se penche un peu vers lui, comme si elle écoutait. Un elfe plus jeune se tient près de la porte. Il a gardé son manteau.
          </p>
          <p>
            En face, un vieil homme transpire devant un livre ouvert. On lui a servi un verre d’eau et il n’y a pas touché. Le quatrième est un Impérial solide, avec un foulard au cou et une bague toute neuve. Il est assis de travers sur sa chaise et il regarde par la fenêtre.
          </p>
        </ALire>
        <p>
          L’elfe aux cheveux blancs, c’est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>. Il trouve des pièces et des savants pour le chantier d’Alinor, et c’est lui qui commande ici. Le jeune elfe près de la porte, c’est Vaelor, l’espion qui cherche le groupe. Le vieil homme, c’est Marelle, le traducteur.
        </p>
        <p>
          Le quatrième s’appelle <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. C’est un capitaine de mercenaires que le Thalmor paie pour aller fouiller la ruine. Il n’en sait pas beaucoup plus. Décrivez-le bien, les joueurs le retrouveront sur leur route au scénario 7.
        </p>
        <p>
          Tout le monde entend cette conversation sans faire de jet. Jouez-la en entier.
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
          Les personnages savent déjà le plus important. Le Thalmor va envoyer des mercenaires dans la ruine, et trois bergers y sont entrés sans donner de nouvelles. Ils peuvent très bien s’en aller maintenant.
        </p>
        <p>
          S’ils restent, il y a trois choses à apprendre, et chaque personnage a droit à un seul essai. Après chaque essai, montrez le chiffre aux joueurs et demandez-leur : « Vous restez ? » S’il arrive à 6, passez à la partie suivante.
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
            Marelle, caché sous la table, donne aux personnages les trois renseignements qu’ils auraient pu apprendre en écoutant. L’Attention monte de 2.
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
            C’est une bonne question, puisqu’il a le droit d’être là. Mais les autres justiciers de la ville ne savent rien de la machine que construit Vaelion Sul, et Syllandil n’a aucune envie de leur en parler.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Repartir sans se faire prendre">
        <p>
          La réunion se termine. Si Oren, le greffier de la porte, a gardé sa deuxième page sur le groupe, Vaelor vient de l’acheter et vous ajoutez 1 point. Regardez ensuite l’Attention pour savoir si on a repéré les personnages.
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
            Il faut réussir un jet de Furtivité DD 13. Syllandil les mène à l’endroit où il interroge les gens. Il est décrit un peu plus bas, dans « Si Sera a été enlevée ». Vaelor tourne trois fois autour du marché et disparaît. Cassian va boire une bière et se coucher.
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
          Il parle de Sera. Si le groupe l’a cachée chez Maren et qu’il le lui dit, il se met à pleurer. Pour les remercier, il leur répète ce qu’il a traduit : la grande porte de la ruine est condamnée, et il faut entrer par le grand puits.
        </p>
        <p>
          Marelle continuera pourtant de travailler pour le Thalmor. S’il disparaissait maintenant, on chercherait Sera partout.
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
          Un Haut-Elfe aux cheveux blancs leur avance des chaises. C’est l’inquisiteur Syllandil, celui qui dirige la réunion secrète. Il veut une seule chose, la liste de tous les gens qui ont lu le dossier.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici. Vous devez être fatigués. Je n’accuse personne. On nous a volé un dossier, et je pense que vous l’avez eu entre les mains. » Il attend un peu. « Je voudrais seulement savoir une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Dites aux joueurs que leurs personnages sortiront vivants d’ici, pour qu’ils ne se jettent pas sur les gardes. Gardez la vraie raison pour vous : Syllandil doit faire taire tous les lecteurs du dossier, et il compte relâcher le groupe et le faire suivre pour trouver les autres.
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

      <BookSection title="On fait le point autour d’une soupe">
        <p>
          La soirée finit chez Nahla, la libraire. Les joueurs ont rencontré beaucoup de monde en trois jours, alors gardez dix minutes pour remettre l’histoire en ordre. Si l’Attention est à 3 ou plus, la scène se passe à la cave.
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
          Laissez d’abord les joueurs raconter la réunion avec leurs mots. S’ils ne connaissent pas le nom de l’elfe aux cheveux blancs, le contact le leur apprend : Syllandil. S’il avait gardé quelque chose en gage, il le leur rend. Ensuite, il reprend tout depuis le début, le doigt sur la carte. Si le groupe n’a pas entendu la date du départ, enlevez les huit jours de sa réplique.
        </p>
        <p>
          « Bon. À Alinor, ils construisent une machine, et ils achètent toutes les pièces qu’ils trouvent. Et maintenant ils veulent vider votre ruine. On ne sait pas ce qu’il y a dedans. Ils y envoient des mercenaires dans huit jours, et vous, vous pouvez y être en deux. Il nous manque juste la borne sept. »
        </p>
        <p>
          « Juste », répète Nahla en débarrassant les bols.
        </p>
        <p>
          La borne sept, c’est la vieille pierre d’où part le chemin de la ruine. Il y en a des dizaines comme ça dans la montagne, et personne ne sait laquelle est la bonne. À Haltevoie, un registre donnait la place de chacune, mais le Thalmor l’a emporté avec les autres livres. À Sentinelle, les caravanes ne se servent plus des bornes depuis l’époque du grand-père de Salim, et tout le monde a oublié les numéros.
        </p>
        <p>
          Le contact a quand même une idée. Il sort les trois lettres de sous le verre. Elles viennent de gens qui ont demandé de l’aide à la garde, et la garde les a renvoyés chez eux. Deux de ces lettres viennent du pied de la montagne, du côté de la ruine, où il se passe des choses bizarres depuis quelque temps. La troisième est de Bren, le patron de la Lanterne sourde. Chez lui, quelqu’un vole les voyageurs et ouvre leur courrier.
        </p>
        <p>
          « L’un de ces gens a forcément vu passer quelque chose. On les lira ensemble demain matin, à la Lanterne sourde. Là, vous dormez debout. »
        </p>
        <p>
          Arrêtez la partie ici. Le scénario 5 commence à l’auberge, le lendemain matin, ou un jour plus tard si le contact doit encore chercher la date du départ. Si le groupe a passé la nuit en prison, jouez cette même scène le lendemain soir.
        </p>
        <Autrement titre="Si le contact a été arrêté">
          <p>
            Nahla ouvre la porte, puis elle s’assoit à la place du contact. C’est elle qui résume l’affaire et qui montre les lettres. Elle ne demande pas qui l’a dénoncé.
          </p>
        </Autrement>
        <RuleBox title="Comment les Dwemers ont disparu" label="Une légende à raconter">
          <p>
            Si les joueurs demandent où sont passés les gens qui construisaient toutes ces machines, le contact repose sa cuillère.
          </p>
          <p>
            « Personne n’en sait rien, et c’est ce qui me tient éveillé la nuit. Ils ne sont pas morts, on n’a jamais trouvé leurs tombes. Un après-midi, ils étaient tous là. Dans toutes leurs villes, au même instant, ils n’y étaient plus. Un peuple entier. On a retrouvé des vêtements par terre, encore boutonnés. On dit qu’ils avaient réussi quelque chose, ce jour-là. »
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ces trois jours.
        </p>
        <p>
          Notez ensuite les points d’Attention du groupe, et cochez ce qui s’est passé à votre table. Vous allez lire plusieurs fois le mot « Avance ». C’est le nombre de jours que le groupe a devant lui avant le départ des éclaireurs ennemis. La règle est expliquée au début du scénario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a au moins 1 point d’Attention.', change: 'Il commence le scénario suivant avec le même nombre.', quand: 'Scénario 5' },
            { fait: 'Le groupe a entendu la date du départ.', change: 'Le groupe commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe n’a pas entendu la date.', change: 'Le groupe commence avec 3 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe sait qu’on entre dans la ruine par le grand puits.', change: 'Il emporte des cordes, et il a +2 pour descendre.', quand: 'Scénario 6' },
            { fait: 'Le groupe a lu la liste de paiements.', change: 'Il a +2 à l’enquête sur les vols de l’auberge.', quand: 'Scénario 5' },
            { fait: 'Celinne a recopié le dossier.', change: 'Son double vaut les vraies feuilles quand il faudra convaincre les puissants de l’Empire. Mais si l’Attention arrive à 6 avant le départ, le Thalmor le trouve chez elle.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Personne ne peut le voler. Salim le rend au moment du départ. S’il a été arrêté, c’est Nahla qui le rend.', quand: 'Scénario 5' },
            { fait: 'Le Thalmor a pris des feuilles pendant l’interrogatoire.', change: 'Il aura moins de preuves à montrer à la capitale de l’Empire.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla prend sa place, et elle se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire n’a plus de place pour cacher quelqu’un d’autre.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentrera chez son maître quand l’expédition partira. Tous les deux refuseront de parler au groupe. Maren a encore une place pour cacher quelqu’un.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
