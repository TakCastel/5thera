import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Marche du colosse d’airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="L’essentiel">
        <p>
          Les personnages rentrent d’Anvil avec la grosse pierre bleue qui fera voler leur vaisseau. Un soir, dans une
          auberge, ils voient passer un géant de métal plus haut que les collines. Le lendemain matin, la moitié du
          groupe a vu mourir une femme. L’autre moitié a joué aux cartes avec elle toute la nuit.
        </p>
        <p>
          Ils rentrent au bastion, la forteresse où l’on construit le vaisseau. Là, ils découvrent ce qui arrête le
          géant : la lune rouge. Dans trois semaines, on ne la verra plus.
        </p>
        <p>
          Toute la soirée, le groupe doit choisir entre gagner du temps sur l’armée qui le cherche et protéger
          quelqu’un. Le premier de ces choix se fait au petit déjeuner, et la personne concernée est assise à table.
        </p>
      </BookSection>

      <BookSection title="Un géant marche dans la brume">
        <p>
          La bataille d’Anvil a eu lieu il y a trois jours. Sur la route, tout le monde parle d’un géant. Un soldat l’a
          vu au sud et un berger l’a vu au nord, le même soir, à la même heure. Une femme pleure sa grange écrasée. Son
          mari ne comprend pas : il y a dormi cette nuit.
        </p>
        <p>Personne ne ment. Faites raconter ces histoires par des gens fatigués, et laissez les joueurs hausser les épaules.</p>
        <RuleBox title="D’où revient le colosse" label="Pour vous seul">
          <p>
            Il s’appelle le Numidium. Les Dwemers, un peuple d’ingénieurs disparu, l’ont construit. Il y a deux siècles,
            quelqu’un l’a réveillé dans l’ouest, et plusieurs royaumes ennemis ont tous gagné la même guerre. Les
            historiens s’arrachent encore les cheveux.
          </p>
          <p>
            Le reste est inventé pour la campagne. Chacune de ces guerres a laissé des débris du géant. Le Thalmor, le
            parti qui gouverne les Hauts-Elfes, les a ramassés et remontés sur un chantier d’Alinor, sa capitale.
          </p>
          <p>
            Pendant le montage, on en voyait déjà des bouts très loin de là, comme le bras aperçu près de Rimmen au
            scénario 8. La dernière pièce a été posée le jour de la bataille d’Anvil.
          </p>
          <p>
            Le géant est fait de morceaux de plusieurs histoires, et il les traîne avec lui. Près de lui, une même nuit
            se passe de deux façons. On appelle ça une distorsion. Au bout de quelques heures, le monde garde une des
            deux nuits et oublie l’autre.
          </p>
        </RuleBox>
        <RuleBox title="Le rêve de l’archimage Vaelion" label="Pour vous seul">
          <p>
            L’archimage Vaelion Sul, le grand ennemi de la campagne, a envoyé le géant vers la Cité impériale. Il marche
            tout seul, il disparaît, il revient ailleurs. Il mettra des semaines à arriver.
          </p>
          <p>
            Raser la capitale n’est qu’un début. L’archimage veut une histoire où l’Empire n’a jamais existé. Pour la
            choisir, il lui faut une machine cachée sur Masser, la grande lune rouge. Les joueurs en auront un premier
            soupçon ce soir et comprendront tout aux scénarios 11 et 13.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois semaines avant la nuit sans lune">
        <p>
          La date du départ est fixée par le ciel et elle ne bougera pas. L’armée du Thalmor, elle, se rapproche. Elle
          sait qu’un vaisseau se construit quelque part en Cyrodiil et elle fouille la région.
        </p>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            Dessinez un cercle coupé en huit cases et posez-le sur la table. Quand le groupe perd du temps ou laisse une
            piste, cochez une case. Cette horloge servira encore au scénario 11.
          </p>
          <p>
            <strong>Huit cases cochées.</strong> L’armée est là. Le vaisseau décollera sous ses tirs.
          </p>
          <p>
            <strong>Une case gagnée.</strong> Effacez-en une. Si le cercle est vide, la prochaine ne comptera pas.
          </p>
          <p>
            <strong>Deux cases au maximum ce soir.</strong> Le scénario 11 en prendra cinq à lui seul.
          </p>
          <p>
            <strong>Au troisième retard.</strong> Ne cochez rien. Les ouvriers s’épuisent, et le premier jet du scénario 11 pour
            repérer un sabotage se fera à -2. Cela n’arrive qu’une fois.
          </p>
        </RuleBox>
        <p>
          Relisez vos notes du scénario 8. Cinq personnes y proposaient leur aide : la légate Serena, le conseiller
          Daro, la magistère Calara, l’espionne Silene et l’envoyé Vedran. Celles qui ont un accord avec le groupe
          attendent au bastion, ou y ont écrit.
        </p>
        <Autrement titre="Si le groupe avait refusé tout le monde">
          <p>
            L’allié secret choisi par les joueurs est venu seul, de nuit, sans prévenir son camp. Il a aussi fait sortir
            du hangar la vieille coque que le groupe découvrira en arrivant.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="L’auberge aux deux nuits">
        <p>
          À trois jours d’Anvil, le groupe traverse la Strid sur un vieux pont de pierre et s’arrête à l’auberge, juste de
          l’autre côté. Il pleut depuis des jours. Le fleuve passe à dix pas des murs et on l’entend de la salle.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Livia Cento s’invite à leur table avant la fin de la soupe. C’est une grande rousse de vingt-huit ans, crottée
          jusqu’aux genoux. Elle porte les lettres de la Légion et garde sa sacoche sur elle, même pour manger. Elle
          adore les cartes. Elle joue comme un pied.
        </p>
        <p>« Vous avez des enfants, vous ? » demande-t-elle en distribuant.</p>
        <p>« Vous venez de vous donner cinq cartes », dit son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi, j’ai Junia. Quatre ans. Ma mère la garde à Skingrad.
          La dernière fois que je suis rentrée, elle a demandé qui j’étais. » Elle tape sur la sacoche. « Si ça arrive
          là-bas demain soir, j’ai un poste fixe. Ils ont promis. »
        </p>
        <p>
          Prenez votre temps. Livia perd, triche mal et demande à chacun d’où il vient. Quand la table l’aime
          bien, un coup sourd monte du sol. Tous les verres glissent du même côté.
        </p>

        <BookHeading>Le genou au-dessus du pont</BookHeading>
        <ALire>
          <p>
            Dehors, la pluie s’est arrêtée. Une famille traverse le pont avec sa charrette, dans la brume. Le sol
            tremble. Puis la brume s’ouvre très haut, et vous mettez un moment à comprendre. C’est un genou. Il est en
            laiton, grand comme un clocher, et l’eau du fleuve coule de ses jointures.
          </p>
          <p>
            Il se plie. À l’ouest, les nuages s’écartent sur un croissant de lune rouge, et le genou s’arrête. Livia
            vous serre le bras. Un nuage passe. Le genou recommence à se plier.
          </p>
        </ALire>
        <p>
          La réponse au mystère est là, sous leurs yeux. Ne la soulignez pas. Vous pourrez relire ce passage quand on
          vous le demandera, au bastion.
        </p>
        <Choix
          options={[
            {
              quoi: 'Rester devant l’auberge',
              suite: 'La brume se referme. Quand elle se lève, il n’y a plus de géant.'
            },
            {
              quoi: 'S’approcher du géant',
              test: 'Sang-froid DD 15 à chaque tour',
              suite: 'On sent le froid du métal. On entend l’eau tomber de très haut.',
              rate: 'les autres ne le voient plus et ne l’entendent plus. Il reste coincé dans une autre version de la nuit, jusqu’à ce qu’un ami l’appelle par son nom.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'La flèche part droit sur lui et traverse de la brume. Il était un peu plus loin. Rien ne peut le blesser, et il n’a pas de profil.'
            }
          ]}
        />
        <p>
          Coupez la scène ici et séparez la table en deux. Emmenez chaque moitié à l’écart et racontez-lui la fin de la
          nuit. Laissez-la croire que l’autre moitié entend la même chose.
        </p>

        <BookHeading>La nuit où le fleuve emporta Livia</BookHeading>
        <p>
          Voici la nuit du premier groupe. Le pont se fendait et la famille était coincée au milieu. Livia a fourré sa
          lettre dans la main de l’un de vous. « Gardez-moi ça au sec, je reviens. » Elle a ramené les deux enfants sous
          ses bras. Elle est retournée chercher la mère.
        </p>
        <p>
          La mère est passée. Le pont est tombé derrière elle, avec Livia dessus. Vous avez longé la rive avec des
          lanternes jusqu’au matin. Vous n’avez retrouvé qu’une botte.
        </p>

        <BookHeading>La nuit où l’on joua jusqu’à l’aube</BookHeading>
        <p>
          Voici celle du second groupe. Le pont est tombé tout de suite. La famille avait eu le temps de reculer, et
          vous vous êtes fait signe d’une rive à l’autre avec les lanternes. Il n’y avait plus rien à faire. Livia est
          rentrée se sécher et a redistribué. Elle a perdu jusqu’à l’aube.
        </p>

        <BookHeading>Le retour de la noyée</BookHeading>
        <p>
          Réunissez tout le monde au petit déjeuner et taisez-vous. Les joueurs vont se contredire très vite.
          Laissez-les faire deux minutes, puis demandez au personnage qui avait reçu la lettre de regarder dans sa
          poche. Elle y est. Le papier est encore mouillé.
        </p>
        <p>L’escalier grince. Livia descend en bâillant.</p>
        <p>« Qui a pris ma lettre ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »</p>
        <p>
          Chacun fait un jet de Sang-froid DD 13. Raté, il tremble et subit -2 à tous ses jets. Un compagnon peut le
          calmer en lui parlant d’un vieux souvenir qu’ils ont en commun, comme leur évasion de Fort Brisegrès. Ce jet
          revient à chaque distorsion.
        </p>
        <p>
          Livia tend la main vers la lettre et l’encre pâlit. Elle recule et les mots reviennent. Quelqu’un commence à
          lire à voix haute, et cette fois c’est elle qui pâlit. On voit la rampe de l’escalier à travers son épaule.
        </p>
        <p>
          Elle regarde ses mains. « Je suis tombée dans l’eau, c’est ça ? » Elle s’assoit. « Je ne me rappelle pas
          l’eau. Je me rappelle les cartes. Dites-moi que c’était les cartes. »
        </p>

        <BookHeading>Le destin d’une messagère</BookHeading>
        <p>
          Expliquez maintenant la règle sans détour. Les deux nuits ont eu lieu. Le monde hésite et il n’en gardera
          qu’une. Il suffit que tous les personnages racontent la même, ensemble, à voix haute.
        </p>
        <Choix
          titre="Quelle nuit racontent-ils ?"
          options={[
            {
              quoi: 'Raconter la nuit du fleuve',
              prix: 'Livia',
              suite: 'Sa chaise est vide. L’aubergiste trouve une assiette de trop, cherche pour qui il l’avait mise et la remporte. La lettre donne les routes que l’armée va fouiller : le groupe pourra y laisser de fausses traces. Ajoutez une neuvième case à l’horloge.'
            },
            {
              quoi: 'Raconter la nuit des cartes',
              prix: 'La lettre',
              suite: 'La feuille est blanche. Livia rit et pleure en même temps. Elle embrasse sa fille en passant à Skingrad et suit le groupe au bastion. Une fois par scénario, on peut penser à elle et relancer un jet de Sang-froid raté face à une distorsion.'
            }
          ]}
        />
        <Autrement titre="Si le groupe cherche Junia après la mort de Livia">
          <p>
            La petite va bien. Sa grand-mère raconte qu’on l’a déposée devant sa porte il y a quatre ans, dans un
            panier. Elle n’a jamais eu de fille.
          </p>
        </Autrement>
        <Autrement titre="Si la table n’arrive pas à se mettre d’accord">
          <p>
            À midi, le monde choisit seul. Lancez un dé. Pair, Livia s’efface au milieu d’une phrase et la lettre est
            illisible. Impair, elle reste, la feuille est blanche, et elle se souvient de s’être noyée. Elle rentre chez
            elle sans se retourner. Le groupe n’a ni la neuvième case ni la relance.
          </p>
        </Autrement>
        <p>
          Retenez cette scène. Le monde hésitait, et il a gardé l’histoire que des gens ont tenue ensemble dans leur
          tête. La machine de Masser fera la même chose pour le monde entier.
        </p>
      </BookSection>

      <BookSection title="Filature dans les vignes de Skingrad">
        <p>
          Skingrad est à une journée de l’auberge, au milieu des vignes. Le bastion est à quatre jours de plus. Depuis
          ce matin, un colporteur, une nonne et un garçon d’écurie se relaient derrière le groupe.
        </p>
        <p>
          L’<Pnj slug="agent-vaelor">agent Vaelor</Pnj> les paie. Il espionne les personnages pour le Thalmor depuis l’acte II,
          et il veut savoir où se cache le chantier.
        </p>
        <Choix
          titre="Quelqu’un se retourne-t-il ?"
          options={[
            {
              quoi: 'Surveiller la route',
              test: 'Perception DD 13',
              suite: 'La même nonne, trois fois depuis ce matin. Le groupe a vu ses suiveurs et décide quoi en faire. +2 avec l’espionne Silene pour alliée : elle a décrit ces gens-là.',
              rate: 'personne ne remarque rien. Les espions vont jusqu’au bastion et l’agent Vaelor connaît l’adresse. 1 case.'
            }
          ]}
        />
        <Choix
          titre="Que faire des trois espions ?"
          options={[
            {
              quoi: 'Les semer dans les vignes',
              suite: 'Les rangs sont hauts et les vendangeurs détestent les curieux. Aucun jet, et l’affaire est réglée.'
            },
            {
              quoi: 'Les mener à une fausse cachette',
              test: 'Discours ou Illusion DD 13',
              suite: 'Dans un vieux fort vide, un volontaire hurle des ordres à des ouvriers imaginaires. L’armée fouillera là-bas. Le groupe gagne une case.',
              rate: 'les espions n’y croient pas une seconde. Il faut deux jours de détour pour les perdre. 1 case.'
            },
            {
              quoi: 'Attraper le colporteur',
              suite: 'Les deux autres détalent. C’est un pauvre marchand de rubans qui avait besoin d’argent, et il raconte tout. Chaque soir, il glisse un mot dans le tronc d’une chapelle de Skingrad et quelqu’un passe le prendre.'
            }
          ]}
        />
        <p>
          Avec les aveux du colporteur, le groupe peut glisser un faux message dans le tronc. L’agent Vaelor cherchera
          au nord pendant des semaines. On peut aussi s’asseoir dans la chapelle et attendre la nuit.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          L’agent Vaelor vient seul. C’est un Haut-Elfe mince et poli, avec l’air d’un fils de marchand. Il voit le
          groupe, finit de compter les pièces du tronc, les remet dedans et s’assoit sur un banc.
        </p>
        <p>« Vous avez marché vite. Je vous croyais encore à deux jours d’ici. »</p>
        <p>
          « Dites-moi où vous construisez votre navire. Je vous dirai quelles routes l’armée va fermer ce mois-ci. Il y
          en a deux, et je crois que vos chariots comptaient en prendre une. » Il sourit. « Ou refusez. Je trouverai. Ce
          sera seulement plus long. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui vendre l’adresse',
              prix: 'Il connaît le bastion',
              suite: 'Il dit la vérité sur les deux routes. Le groupe gagne une case.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il salue et s’en va les mains vides.'
            },
            {
              quoi: 'L’attaquer par surprise',
              test: 'Furtivité DD 14',
              suite: 'Il s’enfuit au premier coup reçu et laisse sa sacoche. Dedans, un laissez-passer pour le chantier du groupe, rempli d’une écriture qui penche à gauche. +2 au premier jet du scénario 11 pour repérer un sabotage.',
              rate: 'il les a vus venir, et ses deux soldats sont déjà à la porte. Il lâche quand même sa sacoche au premier coup reçu.'
            }
          ]}
        />
        <Autrement titre="Si l’agent Vaelor est mort à l’acte II">
          <p>Un autre agent a repris son nom et son travail. Il est aussi poli que le premier.</p>
        </Autrement>
        <RuleBox title="Ce que l’agent Vaelor cache à l’armée" label="Pour vous seul">
          <p>
            Avec l’adresse en poche, l’agent Vaelor ne la donne à personne. Il indique seulement la bonne région aux
            généraux. Son maître, l’archimage Vaelion, a besoin sur la lune d’un petit cristal que possède le groupe. Il
            compte le prendre là-haut. Il veut un vaisseau qui parte vite, mal fini, et qui ne revienne pas.
          </p>
          <p>L’armée ne recevra l’adresse que le jour où l’horloge sera pleine.</p>
        </RuleBox>
      </BookSection>

      <BookSection title="La coque oubliée du lac Rumare">
        <p>
          Quatre jours plus tard, voilà le bastion. Reprenez le nom et les détails inventés par les joueurs au scénario
          8. On entre par le sud. La forge et l’écurie sont à gauche de la cour, la cuisine et les chambres à droite. Au
          fond, contre la falaise, se trouvent la salle commune et l’escalier de la cale.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, l’assistant de la légate Serena, attend à la porte avec une liste. Serena l’a installé ici après la bataille pour trouver des ouvriers et des vivres. Des ouvriers qu’ils n’ont jamais vus les saluent par leur nom.
        </p>
        <p>
          « Descendez voir. Vous vous rappelez la carcasse du lac Rumare, celle qui rouillait dans un hangar ? » Il en a
          oublié sa liste. « C’est un navire. »
        </p>
        <p>
          Une cave immense s’ouvre sous la cour. Une coque dwemer y pend au bout de ses chaînes, trouée, couverte de
          vase sèche. Les artificiers l’ont reconnue grâce aux plans de l’Airain creux, la ruine du scénario 6.
          Jusqu’ici, le groupe n’avait que des dessins.
        </p>
        <RuleBox title="La grosse pierre et le petit cristal" label="Pour s’y retrouver">
          <p>
            <strong>La grosse pierre</strong> vient d’Anvil. Elle ira au centre du navire et le fera voler.
          </p>
          <p>
            <strong>Le petit fragment</strong> vient de l’Airain creux. C’est une clé, taillée pour une machine sur Masser.
            Caeso l’enferme dans un coffret de plomb, au fond de la cale.
          </p>
        </RuleBox>
        <Autrement titre="Si Tomas et Linneve ont été invités au bastion">
          <p>
            Les deux compagnons du mercenaire Cassian sont là, à l’écurie, avec du foin dans les cheveux. Montrez-les en
            passant.
          </p>
        </Autrement>

        <BookHeading>Les deux vies d’un marchand</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> attend à l’étage, dans un bureau plein de livres. Il est long
          et voûté, mal rasé, avec des lunettes rayées. Il étudie les Mananautes, les explorateurs que l’Empire envoyait
          autrefois vers les lunes. Ses collègues se moquent de lui depuis vingt ans. Caeso l’a trouvé aux archives et l’a
          embauché.
        </p>
        <p>
          Quand le groupe raconte l’auberge, Irius ne rit pas. Il ouvre deux livres de comptes et les pousse sur la
          table, l’un à côté de l’autre.
        </p>
        <p>
          « Un marchand de Sentinelle, il y a deux siècles. Même homme, même mois. Ici, il est ruiné. Là, il est riche
          et il marie sa fille. J’ai vérifié l’encre. J’ai vérifié le papier. Les deux sont vrais. »
        </p>
        <p>
          « C’est l’année où le Numidium a marché là-bas. Un géant de laiton. Votre genou. » Il enlève ses lunettes. «
          Vous n’êtes pas fous. Je voulais commencer par ça. »
        </p>
        <p>
          Laissez les joueurs respirer, puis rappelez-leur le dossier volé à Fort Brisegrès, la toute première nuit. Une
          liste d’achats, des centaines de pièces de vieilles machines livrées à Alinor. Toute une garnison est morte
          pour ces comptes. On y commandait des genoux.
        </p>
      </BookSection>

      <BookSection title="Trois témoins sous la lune rouge">
        <p>
          Les charretiers de Caeso ont ramassé sur la route trois personnes qui ont vu le géant de près. Irius a une
          idée en tête et il a peur de la leur souffler. « Allez-y, vous. Moi, je vais leur faire dire ce que j’ai envie
          d’entendre. »
        </p>
        <p>
          Un vieux guetteur et une soldate attendent dans deux petites pièces voisines. La cloison est mince. Le
          troisième témoin se chauffe dans la salle commune et parle sans se faire prier. Les deux autres ont encore
          peur.
        </p>
        <Choix
          titre="Avec le guetteur et la soldate"
          options={[
            {
              quoi: 'Les aider à finir leur histoire',
              test: 'Discours ou Guérison DD 12',
              suite: 'Le témoin va jusqu’au bout de son récit.',
              rate: 'il fond en larmes au milieu, avant d’avoir parlé de la lune.'
            }
          ]}
        />

        <BookHeading>Le guetteur de la mer de verre</BookHeading>
        <p>
          Il a passé quarante ans dans une tour de la côte. Le soir de l’auberge, à la même heure, il a vu le géant
          debout dans la mer, à des lieues de là. Il tourne son bonnet entre ses mains.
        </p>
        <p>
          « L’eau bouillait autour de ses jambes. Et puis elle a durci, on aurait dit du verre. Il venait vers ma tour.
          Un pas. Encore un. » Il s’arrête. « Là, le ciel s’est ouvert. La lune, la rouge. Juste un croissant. Lui, il
          est resté le pied en l’air. Alors j’ai couru. »
        </p>

        <BookHeading>Une heure entre les pieds du géant</BookHeading>
        <p>Elle a vingt-deux ans et une main bandée. Son unité a croisé le géant un jour de ciel couvert.</p>
        <p>
          « Il nous a envoyé une lumière. C’était glacé. Rufio, à côté de moi, criait que ça brûlait. » Elle s’est
          réveillée le lendemain soir, couchée entre ses pieds. « Le ciel était clair, il y avait la lune au-dessus des
          arbres. J’ai rampé. Ça m’a pris une heure. Il n’a pas bougé une seule fois. »
        </p>
        <p>
          Elle n’est jamais retournée à son poste, et la Légion ne pardonne pas aux déserteurs. « Ne dites rien à
          monsieur Caeso. S’il vous plaît. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder son secret',
              suite: 'Elle change de nom et épluche les légumes à la cuisine. La légate Serena finira par l’apprendre et leur en parlera après la guerre.'
            },
            {
              quoi: 'La livrer à Caeso',
              suite: 'Deux soldats l’emmènent. Derrière la cloison, le vieux guetteur a tout entendu. Il a quitté son poste, lui aussi. Il ne dira plus un mot.'
            }
          ]}
        />

        <BookHeading>La prière de Ra’zzir</BookHeading>
        <p>
          Le groupe connaît le troisième témoin. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est le caravanier khajiit de
          Puits-Maigre. Les Khajiits, le peuple félin d’Elsweyr, prient les deux lunes. Il était à genoux au bord d’une plaine
          quand il a vu le géant devant lui, immobile.
        </p>
        <p>
          « Ra’zzir avait très envie de courir. Mais une prière commencée, on la finit, sinon sa mère lui tirait les
          oreilles. Alors Ra’zzir a prié. Longtemps. Le géant n’a pas bougé. Et puis Masser s’est couchée derrière la
          montagne. » Il pose sa tasse. « Et le géant a reposé son pied. »
        </p>
        <Autrement titre="Si Ra’zzir ne peut pas être là">
          <p>
            Sa nièce Zahrasha témoigne à sa place, ou un autre caravanier. Changez seulement le nom dans la réplique.
            Celui qui a perdu une caisse au col du scénario 5 commence par en rappeler le prix.
          </p>
        </Autrement>

        <BookHeading>Le secret de la lune rouge</BookHeading>
        <p>
          Laissez les joueurs comparer les trois récits avec leur soirée sur la Strid, et tenez votre langue. Quand on
          voit Masser, le géant se fige. Quand elle se couche ou qu’un nuage passe, il repart. Quelqu’un va finir par le
          dire tout haut. C’est le meilleur moment du scénario, il est pour eux.
        </p>
        <p>
          Remontez avec eux dans le bureau d’Irius. « La lune, souffle-t-il. C’est ce que je pensais. » Il prend un bout
          de ficelle et attache son encrier au pied de la lampe.
        </p>
        <p>
          « L’encrier, c’est le monde. La ficelle, ce sont les lunes. Elles le tiennent à sa place, avec une seule
          histoire. Votre géant en a plusieurs. » Il tire sur la ficelle. « Quand la grande lune le regarde, elle le
          tient aussi. Il ne peut plus bouger. »
        </p>
        <p>
          Il ouvre son almanach pour vérifier une date. Il ne dit plus rien pendant un moment. « Dans trois semaines,
          c’est la nouvelle lune. Masser sera là, mais on ne la verra plus. Pendant trois jours. »
        </p>
        <Autrement titre="Si personne ne trouve">
          <p>
            Irius donne son idée. Il refuse d’envoyer un navire quelque part sur une intuition et passe deux jours à
            comparer les dates. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La machine endormie de Masser">
        <p>
          Le groupe voulait déjà aller sur Masser, pour y arriver avant le Thalmor. Personne ne savait ce qu’on y
          trouverait. Irius ferme la porte de son bureau et sort d’une caisse un carnet moisi, le journal de bord d’un
          Mananaute.
        </p>
        <p>
          « Ils ont trouvé une machine là-haut. Plus vieille que les Dwemers. Plus vieille que tout. » Il montre la
          ficelle, restée sur la table. « Elle tire là-dessus. Si on la réveille, elle tiendra le géant même les nuits
          sans lune. Peut-être même qu’il tombera en morceaux. »
        </p>
        <p>
          Le carnet l’appelle la Clé du Treillis. À la table, dites « la machine », vos joueurs ont déjà une clé. Irius
          s’en souvient au même moment et demande à voir le coffret de plomb. Les Dwemers avaient taillé leur petit
          cristal pour une serrure, sur Masser. Il vient de comprendre laquelle.
        </p>

        <BookHeading>La page arrachée du carnet</BookHeading>
        <p>Il manque une page. Irius préfère l’avouer lui-même, et il rougit.</p>
        <p>
          « Celle d’avant finit par “quant au prix”. Je ne sais pas ce que ça coûte de s’en servir. Je voulais que vous
          le sachiez avant de dire oui. » Il passe le doigt sur le bord du papier. « La déchirure est récente. Aux
          archives, quelqu’un emprunte les mêmes livres que moi. Toujours une semaine avant. »
        </p>
        <p>
          C’est l’archimage Vaelion. Les joueurs ont le droit de le deviner, mais personne ici ne peut le prouver. Ils
          connaîtront le prix sur la lune.
        </p>

        <BookHeading>Une nuit de calculs</BookHeading>
        <p>
          Le carnet dit où se trouve la machine. Irius a fait le calcul trois fois et il a trouvé trois endroits
          différents, assez proches. Il aimerait bien qu’on vérifie.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer la nuit sur les cartes avec lui',
              test: 'Savoir DD 14',
              suite: 'La position est sûre. Le pilote aura +2 à son premier jet du scénario 12.',
              rate: 'ne le dites pas. Une petite erreur est passée. Le vaisseau se posera loin de la machine, et le groupe commencera le scénario 13 avec 5 d’air au lieu de 6.'
            },
            {
              quoi: 'Lui faire confiance',
              suite: 'L’erreur est restée dans les calculs. Même résultat qu’un jet raté.'
            }
          ]}
        />
        <p>
          Le jet s’appuie sur la route gravée dans la tablette dwemer du scénario 6, ou sur sa copie. Sans elle, ou avec
          le coin cassé, le DD monte à 16. Le conseiller Daro, s’il est un allié, a envoyé de vieilles cartes : +2.
        </p>
      </BookSection>

      <BookSection title="Conseil de guerre dans la salle commune">
        <p>
          Le lendemain, en fin d’après-midi, on pousse les bancs autour de la grande table. La{' '}
          <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande la Légion dans la région, préside dès
          qu’elle s’assoit. Sans accord avec elle, elle n’est pas venue : Caeso lit sa lettre et parle à sa place.
        </p>
        <p>
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> a écrit depuis la capitale. Il veut qu’on cache le géant
          au peuple, par peur des émeutes. Quelqu’un pose la lettre sous une chope.
        </p>

        <BookHeading>La lune ou la guerre</BookHeading>
        <p>« Et si ma flotte rase leur chantier d’Alinor ? » demande Serena.</p>
        <p>« Il est vide, madame, dit Irius. Le géant est déjà dehors. »</p>
        <p>
          « Alors attendons. La lune s’en va trois jours et elle revient. Le monde a survécu à la dernière fois. »
        </p>
        <p>
          « La dernière fois, c’était le jour d’Anvil. On lui vissait encore un bras. Là, il marchera trois jours et
          trois nuits sans s’arrêter. » Irius regarde les personnages. « À l’auberge, vous aviez deux nuits. Imaginez-en
          mille. Pour tout le monde. Quand Masser reviendra, elle ne saura plus laquelle garder. »
        </p>
        <p>
          Reste la date. D’après le journal des Dwemers, la route de Masser s’ouvre un seul soir par mois, quand la
          petite lune passe devant la grande. Le prochain tombe deux jours avant la nouvelle lune, dans un peu moins de
          trois semaines. Le suivant sera trop tard.
        </p>
        <p>« Et pourquoi eux ? » demande Serena.</p>
        <p>
          Taisez-vous et regardez vos joueurs. Faites le tour de la table, que chacun dise ce que son personnage en
          pense. La suite se joue sur Masser de toute façon. Ce conseil sert à entendre pourquoi ils y vont.
        </p>
        <Choix
          options={[
            {
              quoi: 'Défendre le voyage devant les alliés',
              test: 'Discours DD 14',
              suite: 'Tous restent et reconnaissent que le navire est aux personnages.',
              rate: 'un allié menace de partir avec ses ouvriers. Il reste si le groupe lui promet ce qu’il veut au sujet de la machine. Sinon, il s’en va. 1 case.'
            },
            {
              quoi: 'Envoyer la flotte devant Alinor',
              prix: 'Des centaines de marins',
              suite: 'L’armée ennemie rentrera défendre sa capitale, et personne ne tirera sur le vaisseau au départ. Annoncez le prix avant qu’ils décident. Ces marins ne reviendront pas. Montez aussi l’horloge à deux cases. Si elle y était déjà, des artisans partent avec la flotte et le vaisseau aura une avarie.'
            }
          ]}
        />
        <Autrement titre="Si l’allié qui s’en va prêtait le bastion">
          <p>
            Le groupe garde les murs et vous ne cochez rien ce soir. Ses ouvriers font leurs bagages. La case se cochera
            au début du scénario 11.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs refusent d’aller sur la lune">
          <p>
            Serena envoie ses troupes contre le géant. Deux jours plus tard, un cavalier raconte. Les soldats ont chargé
            dans la brume toute la matinée sans rien toucher. La moitié d’entre eux jurent qu’ils sont morts écrasés, et
            ils sont là pour le dire. Cochez une case et reprenez le conseil.
          </p>
          <p>
            Au second refus, prévenez-les que la campagne s’arrête là, puis respectez leur choix. La nouvelle lune arrive.
            Passez à la fin du monde perdu, au scénario 15.
          </p>
        </Autrement>

        <BookHeading>À qui promettre la lune</BookHeading>
        <p>
          Irius réfléchit tout haut. « À l’auberge, vous avez choisi la nuit qui restait. Cette machine fait pareil, en
          plus grand. Alors la personne qui s’en sert peut peut-être choisir pour tout le monde. » Il lève la tête. Plus
          personne ne mange.
        </p>
        <p>
          Que fera-t-on de la machine après la victoire ? Faites parler ceux qui sont là. Les absents donneront leur
          avis plus tard.
        </p>
        <RuleBox title="Ce que chacun réclame" label="Pour le MJ">
          <p>
            <strong>Serena</strong> veut la détruire. Elle ne connaît personne à qui la confier. Caeso peut le dire pour elle.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara</Pnj></strong>, du Synode des mages, veut la garder intacte et
            l’étudier.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene</Pnj></strong>, espionne du Collège des Murmures, veut qu’on la
            détruise et que personne n’en rapporte les plans.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj></strong>, l’envoyé des Elfes noirs, veut les restes du
            géant pour son pays.
          </p>
        </RuleBox>
        <p>
          Le groupe peut promettre à l’un, promettre à tout le monde, ou répondre qu’il décidera seul. Écrivez ses mots
          exacts. On les lui rappellera au dernier scénario.
        </p>

        <BookHeading>Une trêve entre deux rivales</BookHeading>
        <p>
          Au scénario 8, Calara menaçait de partir au premier mage du Collège des Murmures qu’elle croiserait. Ce soir,
          elle a entendu parler du géant et elle est toute pâle. « Je propose une trêve à Silene. Le temps du voyage. Je
          ne lui demande pas de m’aimer. » Absente, elle l’écrit, et Caeso lit la lettre.
        </p>

        <BookHeading>Les vieilles dettes du bastion</BookHeading>
        <p>Avant de se lever, chacun présente sa note. Ne jouez que les accords passés à votre table.</p>
        <Autrement titre="Si Serena attend un rapport par semaine">
          <p>
            Caeso réclame celui de cette semaine. Un joueur la résume en trois phrases. Notez ce qu’il cache, la légate
            s’en souviendra à l’épilogue.
          </p>
        </Autrement>
        <Autrement titre="Si Vedran a reçu un journal incomplet">
          <p>
            Il a compté les pages. Il demande devant tout le monde ce que disaient les autres. On les lui donne et
            l’affaire est close. On refuse et il rompt l’accord, avec ses spécialistes. Cochez une case.
          </p>
        </Autrement>
        <Autrement titre="Si un allié a signé contre un service">
          <p>
            Il le réclame ce soir. Il a un neveu à embaucher, par exemple, ou il veut voir le fragment. En cas de refus,
            il se retire. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="Si l’on se bat contre l’agent Vaelor et ses espions"
        liste={[
          { nom: 'Agent Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. S’enfuit dès qu’il est touché.' },
          { nom: 'Espion de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Attend sur la route. Arrive au troisième tour si le combat fait du bruit.' }
        ]}
      />

      <BookSection title="Une lettre de menace à la tombée du jour">
        <p>
          On range les bancs. Une lettre circule de main en main, signée Vaelor. Une seule ligne : « Votre prochain
          voyage sera plus court que vous ne l’espérez. » L’agent veut leur faire peur. Des gens qui ont peur
          travaillent mal.
        </p>

        <BookHeading>L’enveloppe dans la pièce fermée</BookHeading>
        <p>
          Jouez cette version si l’agent Vaelor connaît le bastion. Irius a trouvé l’enveloppe dans son bureau, posée
          sur ses calculs. Il avait fermé à clé. La serrure n’a rien. Quelqu’un, ici, a un double.
        </p>
        <Choix
          options={[
            {
              quoi: 'Déménager une partie du chantier',
              prix: '1 case',
              suite: 'Les guetteurs postés autour du bastion perdent la trace du groupe.'
            },
            {
              quoi: 'Ne rien changer',
              suite: 'Ils notent chaque départ. Deux soldats de plus attendront le groupe au Marais noir, au scénario 11.'
            }
          ]}
        />

        <BookHeading>Une lettre pour un faux nom</BookHeading>
        <p>
          Jouez celle-ci si l’agent Vaelor cherche encore. La lettre est arrivée par le courrier de la capitale, au faux
          nom que le groupe croyait sûr. L’agent sait leur écrire. Il ne sait pas où ils dorment.
        </p>

        <BookHeading>Un nouveau venu trop serviable</BookHeading>
        <p>
          Dans la cour, un employé bien coiffé s’arrête devant une caisse. Il sort sa plume, corrige une faute sur
          l’étiquette, puis tient la porte au groupe. N’en dites pas plus, et surtout pas son nom.
        </p>
        <p>
          Les joueurs qui ont interrogé Tullus au scénario 8 vont peut-être sursauter. Le greffier vendait des listes à un
          inconnu qui corrigeait toujours les fautes des autres.
        </p>
        <RuleBox title="Le secret de Lucan Meroval" label="Pour vous seul">
          <p>
            Lucan travaille pour l’agent Vaelor. Caeso l’a engagé à la capitale pour contrôler les pièces du navire, et
            il est arrivé cette semaine dans un chariot bâché. Il a posé l’enveloppe chez Irius, ou il vient tout juste
            de découvrir où il se trouve.
          </p>
          <p>
            Il lit le courrier de Caeso. Il ignore ce qu’Irius dit aux personnages de vive voix, et le voyage au Marais
            noir sera de ceux-là.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Veillée sous la vieille coque">
        <p>
          Gardez vingt minutes pour finir. Les joueurs ont beaucoup appris en deux jours, et cette scène remet tout à sa
          place. Irius n’arrive pas à dormir. Il leur demande de descendre avec lui dans la cale.
        </p>
        <ALire>
          <p>
            Les ouvriers sont montés dîner. Il reste une lampe au pied des échafaudages. La vieille coque pend au-dessus
            de vous, longue comme une église. Quelqu’un a commencé à gratter la vase, et dessous le métal a la couleur
            du miel.
          </p>
          <p>
            Là-haut, on a laissé un panneau de la cour ouvert. Une moitié de lune rouge brille au bord du mur et sa
            lumière descend jusqu’à la coque. Irius a dessiné une lune à la craie sur le mur du fond. Il ajoute un trait
            pour chaque nuit qui reste.
          </p>
        </ALire>
        <p>
          « Dites-le-moi, demande-t-il. Tout, dans l’ordre. J’ai besoin de l’entendre par quelqu’un d’autre. » Laissez
          un joueur raconter la situation avec ses mots. Les autres complètent. Irius ne corrige que les trous.
        </p>
        <RuleBox title="Six questions que vos joueurs poseront" label="Conseil">
          <p>
            <strong>Le géant ?</strong> Une vieille machine de guerre dwemer. Le Thalmor l’a remontée et l’envoie sur la
            capitale.
          </p>
          <p>
            <strong>Les deux nuits ?</strong> Il est fait de morceaux de plusieurs histoires. Près de lui, on en vit deux.
          </p>
          <p>
            <strong>Ce qui l’arrête ?</strong> La vue de Masser, la grande lune rouge.
          </p>
          <p>
            <strong>Pourquoi aller là-haut ?</strong> Une machine y dort. Réveillée, elle tiendra le géant même quand on ne voit
            plus la lune.
          </p>
          <p>
            <strong>Pourquoi maintenant ?</strong> Dans trois semaines, il marchera trois jours sans s’arrêter, et le monde ne
            s’en remettra pas. La route s’ouvre un seul soir, deux jours avant.
          </p>
          <p>
            <strong>Pourquoi nous ?</strong> Le groupe a la clé de la machine, et il a déjà survécu à deux nuits en une.
          </p>
        </RuleBox>
        <p>
          Irius garde le dernier point pour la fin. « Les Mananautes ont écrit une chose. Pour réveiller la machine,
          quelqu’un doit garder un seul monde dans sa tête pendant que tous les autres essaient d’entrer. » Il regarde
          sa craie. « Moi, je n’y arriverais pas. Vous, vous l’avez fait au petit déjeuner. »
        </p>
        <p>
          Puis il sort une liste. La coque a des trous, et il manque trois pièces pour qu’elle vole et garde son air. Il
          faudra aller les chercher dans trois endroits dangereux. Caeso écrit ce soir au gardien du premier, un dépôt
          de l’Empire. Irius dira les deux autres aux personnages, à eux seuls, à l’oreille.
        </p>
        <p>
          La conversation traîne. Au-dessus de la cour, la lune descend. La lumière rouge remonte lentement le long de
          la coque, touche les chaînes et disparaît. Il ne reste que la lampe.
        </p>
        <p>
          Laissez un silence. Quelqu’un à la table va comprendre : quelque part dans l’ouest, le géant vient de reposer
          son pied. Arrêtez la séance là. Le scénario 11 reprend quatre jours plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce que le retour a changé">
        <p>
          Notez le nombre de cases cochées, deux au plus, puis cochez ce qui s’est passé à votre table. Chaque
          personnage gagne aussi +1 dans une compétence qu’il a utilisée ce soir.
        </p>
        <Bilan
          lignes={[
            { fait: 'Ils ont raconté la nuit du fleuve.', change: 'Livia n’a jamais existé. Sa lettre permet de détourner l’armée, et l’horloge a neuf cases.', quand: 'Scénario 11' },
            { fait: 'Ils ont raconté la nuit des cartes.', change: 'Livia est vivante, au bastion. Une fois par scénario, relancez un jet de Sang-froid raté face à une distorsion.', quand: 'Scénarios 11 à 15' },
            { fait: 'L’agent Vaelor connaît le bastion et le chantier n’a pas bougé.', change: 'Deux soldats de plus attendent au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a la sacoche de l’agent Vaelor.', change: 'Il connaît l’écriture penchée du complice. +2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
            { fait: 'Un troisième retard est arrivé.', change: 'Les ouvriers sont épuisés. -2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
            { fait: 'Les calculs d’Irius sont bons.', change: 'Le pilote a +2 à son premier jet.', quand: 'Scénario 12' },
            { fait: 'Les calculs d’Irius sont faux, ou personne n’a vérifié.', change: 'Le vaisseau se posera loin de la machine. Le groupe commence avec 5 d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La flotte attaque Alinor.', change: 'Personne ne tire sur le vaisseau au départ, même avec une horloge pleine.', quand: 'Scénarios 11 et 12' },
            { fait: 'La flotte est partie alors que deux cases étaient déjà cochées.', change: 'Des artisans manquent. Le vaisseau a une avarie de plus.', quand: 'Scénario 11' },
            { fait: 'Le groupe a protégé la soldate.', change: 'La légate Serena l’apprendra et viendra leur en parler.', quand: 'Scénario 15' },
            { fait: 'Le groupe a promis quelque chose au sujet de la machine.', change: 'Ses alliés se souviennent des mots exacts.', quand: 'Scénario 15' },
            { fait: 'Le groupe a menti dans son rapport à Serena, ou ne l’a pas rendu.', change: 'Caeso a gardé le papier. Elle demandera des comptes.', quand: 'Scénario 15' },
            { fait: 'Un allié a rompu son accord.', change: 'Son aide et ses ouvriers sont perdus. S’il prêtait le bastion, cochez une case au début du scénario 11. Vedran, lui, ne montera pas à bord.', quand: 'Scénarios 11 et 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
