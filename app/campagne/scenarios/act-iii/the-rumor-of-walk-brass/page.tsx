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
          Les personnages rentrent d’Anvil avec la grosse pierre bleue qui fera voler leur vaisseau. Un
          soir, devant une auberge, ils voient passer un géant de métal plus haut que les collines. Au
          matin, ils ne sont plus d’accord sur la nuit. La moitié du groupe a vu mourir une femme, et
          l’autre a joué aux cartes avec elle jusqu’à l’aube.
        </p>
        <p>
          Au bastion, la forteresse où l’on construit le vaisseau, ils découvrent que le géant s’arrête dès
          qu’on voit la lune rouge. Mais dans trois semaines, elle disparaîtra du ciel pendant trois jours.
        </p>
        <p>
          Une armée cherche aussi le bastion. Plusieurs fois ce soir, le groupe pourra la ralentir, mais
          quelqu’un d’autre en paiera le prix. Le premier de ces choix se fait au petit déjeuner, et la
          femme dont on décide le sort est assise à table.
        </p>
      </BookSection>

      <BookSection title="Un géant marche dans la brume">
        <p>
          La bataille d’Anvil a eu lieu il y a trois jours. Sur la route, tout le monde parle d’un géant. Un
          soldat l’a vu au sud et un berger l’a vu au nord, le même soir, à la même heure. Une femme pleure
          sa grange écrasée, et son mari la regarde sans comprendre. Il y a dormi cette nuit.
        </p>
        <p>Personne ne ment. Faites raconter ces histoires par des gens fatigués, et tant pis si les joueurs haussent les épaules.</p>
        <RuleBox title="D’où revient le colosse" label="Pour vous seul">
          <p>
            Le géant s’appelle le Numidium. Il a été construit par les Dwemers, un peuple d’ingénieurs
            disparu. Il y a deux siècles, quelqu’un l’a réveillé dans l’ouest, et plusieurs royaumes
            ennemis ont tous gagné la même guerre. Les historiens s’en arrachent encore les cheveux.
          </p>
          <p>
            Le reste est inventé pour la campagne. Le géant est sorti en morceaux de chacune de ces
            guerres. Le Thalmor, le parti qui gouverne les Hauts-Elfes, a ramassé tous ces débris et les a
            remontés sur un chantier d’Alinor, sa capitale.
          </p>
          <p>
            Pendant le montage, on en voyait déjà des bouts très loin de là. Au scénario 8, une patrouille
            avait aperçu son bras près de Rimmen. La dernière pièce a été posée le jour de la bataille
            d’Anvil.
          </p>
          <p>
            Ces débris viennent de plusieurs histoires différentes, et le géant les traîne toutes avec
            lui. À côté de lui, une même nuit peut se passer de deux façons. On appelle ça une distorsion.
            Au bout de quelques heures, le monde garde une des deux nuits et oublie l’autre.
          </p>
        </RuleBox>
        <RuleBox title="Le rêve de l’archimage Vaelion" label="Pour vous seul">
          <p>
            L’archimage Vaelion Sul, le grand ennemi de la campagne, a envoyé le géant vers la Cité
            impériale. Personne ne le conduit. Il marche, disparaît, revient ailleurs, et il mettra des
            semaines à arriver.
          </p>
          <p>
            L’archimage veut bien plus que raser la capitale. Il rêve d’un monde où l’Empire n’a jamais
            existé. Pour l’obtenir, il lui faut une machine cachée sur Masser, la grande lune rouge. Les
            joueurs s’en douteront un peu ce soir et comprendront tout aux scénarios 11 et 13.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois semaines avant la nuit sans lune">
        <p>
          Le vaisseau devra partir juste avant que la lune rouge disparaisse, et on ne peut pas repousser la date.
          Pendant ce temps, l’armée du Thalmor se rapproche. Elle sait qu’un vaisseau se construit quelque
          part en Cyrodiil et elle fouille la région.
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
            <strong>Quand le groupe gagne une case.</strong> Effacez-en une. Si le cercle est vide, la
            prochaine case à cocher ne comptera pas.
          </p>
          <p>
            <strong>Deux cases au maximum ce soir.</strong> Gardez de la place, les voyages du scénario 11
            en prendront cinq.
          </p>
          <p>
            <strong>S’il faut en cocher une troisième.</strong> Laissez le cercle comme il est. À la
            place, les ouvriers s’épuisent à rattraper le retard, et le premier jet du scénario 11 pour
            repérer un sabotage se fera à -2. Cette pénalité ne compte qu’une fois.
          </p>
        </RuleBox>
        <p>
          Relisez vos notes du scénario 8. Cinq personnes y proposaient leur aide : la légate Serena, le
          conseiller Daro, la magistère Calara, l’espionne Silene et l’envoyé Vedran. Si le groupe a conclu
          un accord avec l’une d’elles, elle l’attend au bastion ou lui a écrit là-bas.
        </p>
        <Autrement titre="Si le groupe avait refusé tout le monde">
          <p>
            Au scénario 8, les joueurs ont choisi un allié secret parmi ces cinq-là. Il est venu seul au
            bastion, de nuit, sans prévenir son camp. C’est lui qui a fait apporter la vieille coque que
            le groupe découvrira en arrivant.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="L’auberge aux deux nuits">
        <p>
          Le soir du troisième jour, le groupe traverse la Strid sur un vieux pont de pierre et s’arrête à
          l’auberge, juste de l’autre côté. Il pleut depuis des jours. Le fleuve passe à dix pas des murs et
          on l’entend gronder depuis la salle.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Livia Cento s’invite à leur table avant la fin de la soupe. C’est une grande rousse de vingt-huit
          ans, crottée jusqu’aux genoux. Elle porte le courrier de la Légion et garde sa sacoche sur elle,
          même pour manger. Elle adore les cartes et elle joue comme un pied.
        </p>
        <p>« Vous avez des enfants, vous ? » demande-t-elle en distribuant.</p>
        <p>« Vous venez de vous donner cinq cartes », dit son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi, j’ai une fille, Junia. Quatre ans. Ma mère la garde à Skingrad. La dernière fois que je suis rentrée, la petite a demandé qui
          j’étais. » Elle tape sur la sacoche. « J’ai une lettre à livrer là-bas demain soir. Si elle arrive
          à l’heure, ils me donnent un poste en ville. Ils ont promis. »
        </p>
        <p>
          Prenez votre temps. Livia perd, triche mal et demande à chacun d’où il vient. Quand vous sentez
          que les joueurs l’aiment bien, un coup sourd monte du sol et tous les verres glissent du même
          côté.
        </p>

        <BookHeading>Le genou au-dessus du pont</BookHeading>
        <ALire>
          <p>
            Vous sortez. La pluie s’est arrêtée. Une famille traverse le pont dans la brume avec sa
            charrette, et le sol tremble. Très haut au-dessus d’elle, la brume s’ouvre sur une masse de
            laiton grande comme un clocher. Vous mettez un moment à comprendre que c’est un genou. L’eau
            du fleuve coule de ses jointures.
          </p>
          <p>
            Le genou se plie. À l’ouest, les nuages s’écartent sur un croissant de lune rouge, et le genou
            s’arrête. Livia vous serre le bras. Un nuage repasse devant la lune, et le genou recommence à
            se plier.
          </p>
        </ALire>
        <p>
          Les joueurs viennent de voir ce qui arrête le géant. Ne le leur faites pas remarquer. Au bastion,
          quand ils chercheront la réponse, vous pourrez leur relire ce passage.
        </p>
        <Choix
          options={[
            {
              quoi: 'Rester devant l’auberge',
              suite: 'La brume se referme sur le géant. Quand elle se lève, il a disparu.'
            },
            {
              quoi: 'S’approcher du géant',
              test: 'Sang-froid DD 15 à chaque tour',
              suite: 'Le personnage arrive au pied du géant. Il sent le froid du métal et entend l’eau tomber de très haut. Puis la brume se referme et il n’y a plus rien.',
              rate: 'il passe dans une autre version de la nuit. Ses compagnons ne le voient plus et ne l’entendent plus. Il revient quand l’un d’eux l’appelle par son nom.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'La flèche part droit sur lui et ne traverse que de la brume. Le géant est déjà un peu plus loin. Rien ne peut le blesser, ne cherchez pas ses chiffres.'
            }
          ]}
        />
        <p>
          Coupez la scène ici et séparez la table en deux. Prenez chaque groupe à part et racontez-lui la
          fin de sa nuit, sans lui dire que l’autre en a vécu une différente.
        </p>

        <BookHeading>La nuit où le fleuve emporta Livia</BookHeading>
        <p>
          Racontez ceci au premier groupe. Le pont se fendait et la famille était coincée au milieu. Livia a
          fourré sa lettre dans la main de l’un de vous. « Gardez-moi ça au sec, je reviens. » Elle a couru
          sur le pont et ramené les deux enfants sous ses bras, puis elle est retournée chercher la mère.
        </p>
        <p>
          La mère a eu le temps de passer. Le pont est tombé juste derrière elle, avec Livia dessus. Vous
          avez longé la rive avec des lanternes jusqu’au matin et vous n’avez retrouvé qu’une botte.
        </p>

        <BookHeading>La nuit où l’on joua jusqu’à l’aube</BookHeading>
        <p>
          Racontez cela au second groupe. Le pont est tombé tout de suite, mais la famille avait eu le temps
          de reculer. Elle vous a fait signe de l’autre rive avec une lanterne. Tout le monde allait bien,
          alors vous êtes rentrés vous sécher et Livia a redistribué les cartes. Elle a perdu jusqu’à
          l’aube.
        </p>

        <BookHeading>Le retour de la noyée</BookHeading>
        <p>
          Réunissez tout le monde au petit déjeuner et taisez-vous. Les joueurs vont se contredire très
          vite. Laissez-les faire deux minutes, puis demandez à celui qui avait reçu la lettre de regarder
          dans sa poche. Elle y est, et le papier est encore mouillé.
        </p>
        <p>L’escalier grince. Livia descend en bâillant.</p>
        <p>« Qui a pris ma lettre ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »</p>
        <p>
          Chacun fait un jet de Sang-froid DD 13. Si c’est raté, le personnage tremble et subit -2 à tous
          ses jets, jusqu’à ce qu’un compagnon le calme en lui rappelant un souvenir commun, comme leur
          évasion de Fort Brisegrès. Redemandez ce jet à chaque distorsion.
        </p>
        <p>
          Livia tend la main vers la lettre, et l’encre s’efface. Elle recule, et les mots reviennent.
          Quelqu’un commence à lire à voix haute, et cette fois c’est Livia qui s’efface. On voit la rampe
          de l’escalier à travers son épaule.
        </p>
        <p>
          Elle regarde ses mains. « Je suis tombée dans l’eau, c’est ça ? » Elle s’assoit. « Je ne me rappelle pas
          l’eau. Je me rappelle les cartes. Dites-moi que c’était les cartes. »
        </p>

        <BookHeading>Le destin d’une messagère</BookHeading>
        <p>
          Expliquez maintenant la règle sans détour. Les deux nuits ont eu lieu, mais le monde n’en gardera
          qu’une. Ce sera celle que tous les personnages raconteront ensemble, à voix haute. Dans l’une,
          Livia est morte et sa lettre est sauvée. Dans l’autre, c’est l’inverse.
        </p>
        <Choix
          titre="Quelle nuit racontent-ils ?"
          options={[
            {
              quoi: 'Raconter la nuit du fleuve',
              prix: 'Livia disparaît',
              suite: 'La chaise de Livia est vide. L’aubergiste trouve une assiette de trop, cherche pour qui il l’avait mise et la remporte. La lettre reste lisible. Elle dit quelles routes l’armée du Thalmor va fouiller, et le groupe pourra y laisser de fausses traces. Ajoutez une neuvième case à l’horloge.'
            },
            {
              quoi: 'Raconter la nuit des cartes',
              prix: 'La lettre s’efface',
              suite: 'La feuille est blanche. Livia est vivante, et elle rit et pleure en même temps. Elle embrasse sa fille en passant à Skingrad, puis suit le groupe au bastion. Une fois par scénario, un personnage qui rate un jet de Sang-froid face à une distorsion peut penser à elle et le relancer.'
            }
          ]}
        />
        <Autrement titre="Si le groupe cherche Junia après la mort de Livia">
          <p>
            La petite va bien. La vieille dame qui l’élève raconte qu’on l’a déposée devant sa porte il y
            a quatre ans, dans un panier. Elle-même n’a jamais eu d’enfant.
          </p>
        </Autrement>
        <Autrement titre="Si la table n’arrive pas à se mettre d’accord">
          <p>
            À midi, le monde choisit tout seul et la lettre s’efface dans tous les cas. Lancez un dé. Sur
            un chiffre pair, Livia disparaît au milieu d’une phrase. Sur un impair, elle reste, mais elle
            se souvient de s’être noyée et rentre chez elle sans se retourner. Le groupe ne gagne ni la
            neuvième case ni la relance.
          </p>
        </Autrement>
        <p>
          Souvenez-vous de cette scène. Le monde hésitait entre deux nuits, et il a gardé celle que les
          personnages ont racontée ensemble. La machine de Masser peut faire la même chose pour le monde
          entier.
        </p>
      </BookSection>

      <BookSection title="Filature dans les vignes de Skingrad">
        <p>
          Skingrad est à une journée de l’auberge, au milieu des vignes. Il faut encore quatre jours de
          route pour atteindre le bastion. Depuis ce matin, un colporteur, une nonne et un garçon d’écurie
          se relaient pour suivre le groupe.
        </p>
        <p>
          L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj> les paie. Il traque les personnages pour le Thalmor
          depuis l’acte II, et il veut savoir où se cache le chantier.
        </p>
        <Choix
          titre="Quelqu’un se retourne-t-il ?"
          options={[
            {
              quoi: 'Surveiller la route',
              test: 'Perception DD 13',
              suite: 'C’est la troisième fois qu’ils croisent cette nonne. Le groupe repère vite les deux autres et décide quoi en faire. Si l’espionne Silene est son alliée, elle lui a décrit ces gens-là : +2.',
              rate: 'personne ne remarque rien. Les espions suivent le groupe jusqu’au bastion, et Vaelor sait maintenant où il se trouve. 1 case.'
            }
          ]}
        />
        <Choix
          titre="Que faire des trois espions ?"
          options={[
            {
              quoi: 'Les semer dans les vignes',
              suite: 'Les vignes sont hautes et les vendangeurs détestent les curieux. Le groupe disparaît entre les rangs, sans jet.'
            },
            {
              quoi: 'Les mener à une fausse cachette',
              test: 'Discours ou Illusion DD 13',
              suite: 'Dans un vieux fort vide, un personnage hurle des ordres à des ouvriers imaginaires. Les espions y croient et l’armée ira fouiller là-bas. Le groupe gagne une case.',
              rate: 'les espions n’y croient pas une seconde, et il faut deux jours de détour pour les perdre. 1 case.'
            },
            {
              quoi: 'Attraper le colporteur',
              suite: 'Les deux autres détalent. Le colporteur vend des rubans, il avait besoin d’argent et il raconte tout. Chaque soir, il glisse un mot dans le tronc d’une chapelle de Skingrad, et quelqu’un passe le prendre dans la nuit.'
            }
          ]}
        />
        <p>
          Si le colporteur a parlé, le groupe peut glisser un faux message dans le tronc, et Vaelor
          cherchera au nord pendant des semaines. Les joueurs peuvent aussi s’asseoir dans la chapelle et
          attendre de voir qui vient.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          Vaelor entre seul. C’est un Haut-Elfe mince et poli, avec l’air d’un fils de marchand. Il ouvre le
          tronc, et c’est là qu’il voit le groupe. Il finit tranquillement de compter les pièces des
          fidèles, les remet dedans et s’assoit sur un banc.
        </p>
        <p>« Vous avez marché vite. Je vous croyais encore à deux jours d’ici. »</p>
        <p>
          « Dites-moi où vous construisez votre navire, et je vous dirai quelles routes l’armée va fermer ce
          mois-ci. Il y en a deux, et je crois que vos chariots comptaient en prendre une. » Il sourit. «
          Vous pouvez refuser. Je finirai par trouver, ce sera seulement plus long. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui vendre l’adresse',
              prix: 'Vaelor connaît le bastion',
              suite: 'Il tient parole, et ses renseignements sur les deux routes sont vrais. Le groupe gagne une case.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il salue et s’en va les mains vides.'
            },
            {
              quoi: 'L’attaquer par surprise',
              test: 'Furtivité DD 14',
              suite: 'Il s’enfuit au premier coup reçu et laisse sa sacoche. On y trouve un sauf-conduit pour le chantier du groupe, rempli d’une écriture qui penche à gauche. Cet indice donne +2 au premier jet du scénario 11 pour repérer un sabotage.',
              rate: 'il les a vus venir, et ses deux soldats sont déjà à la porte. Il faut se battre. Lui s’enfuit quand même au premier coup reçu, et laisse sa sacoche.'
            }
          ]}
        />
        <Autrement titre="Si l’espion Vaelor est mort à l’acte II">
          <p>Un autre espion a repris son nom et son travail. Il est aussi poli que le premier.</p>
        </Autrement>
        <RuleBox title="Ce que l’espion Vaelor cache à l’armée" label="Pour vous seul">
          <p>
            Même quand il sait où est le bastion, Vaelor ne le dit pas aux généraux. Il leur indique
            seulement la bonne région. Son maître, l’archimage Vaelion, a besoin sur la lune du petit
            cristal que possède le groupe, et il compte le lui prendre là-haut. Il faut donc que le
            vaisseau parte vite, mal fini, et qu’il ne revienne pas.
          </p>
          <p>L’armée ne saura où aller que le jour où l’horloge sera pleine.</p>
        </RuleBox>
      </BookSection>

      <BookSection title="La coque oubliée du lac Rumare">
        <p>
          Quatre jours plus tard, voilà le bastion. Reprenez le nom et les détails que les joueurs ont
          inventés au scénario 8. On entre par le sud. La forge et l’écurie sont à gauche de la cour, la
          cuisine et les chambres à droite. Au fond, contre la falaise, il y a la salle commune et
          l’escalier de la cale.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, attend à la
          porte avec une liste. Depuis la bataille, il vit ici et s’occupe de trouver des ouvriers et des
          vivres. Il n’a pas chômé : des gens que les personnages n’ont jamais vus les saluent par leur nom.
        </p>
        <p>
          « Descendez voir. Vous vous rappelez la carcasse du lac Rumare, celle qui dormait dans un hangar ?
          » Il est tellement content qu’il en a oublié sa liste. « C’est un navire. »
        </p>
        <p>
          Sous la cour s’ouvre une cave immense. Une coque dwemer y pend au bout de ses chaînes, trouée et
          couverte de vase sèche. Les artificiers l’ont reconnue grâce aux plans que le groupe a rapportés
          de l’Airain creux, la ruine du scénario 6. Jusqu’ici, leur vaisseau n’existait que sur ces
          dessins.
        </p>
        <RuleBox title="La grosse pierre et le petit cristal" label="Pour s’y retrouver">
          <p>
            <strong>La grosse pierre</strong> vient d’Anvil. Elle ira au centre du navire et le fera voler.
          </p>
          <p>
            <strong>Le petit cristal</strong>, qu’on appelle aussi le fragment, vient de l’Airain creux.
            C’est la clé d’une machine qui se trouve sur Masser. Caeso l’enferme dans un coffret de plomb,
            au fond de la cale.
          </p>
        </RuleBox>
        <Autrement titre="Si Tomas et Linneve ont été invités au bastion">
          <p>
            Les deux compagnons du mercenaire Cassian sont arrivés avec Caeso. Montrez-les en passant, à
            l’écurie, avec du foin dans les cheveux.
          </p>
        </Autrement>

        <BookHeading>Les deux vies d’un marchand</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> attend à l’étage, dans un bureau plein
          de livres. C’est un grand maigre voûté, mal rasé, avec des lunettes rayées. Il étudie les
          Mananautes, les explorateurs que l’Empire envoyait autrefois vers les lunes, et ses collègues se
          moquent de lui depuis vingt ans. Caeso l’a trouvé aux archives et l’a embauché.
        </p>
        <p>
          Quand le groupe lui raconte la nuit de l’auberge, Irius ne rit pas. Il ouvre deux livres de
          comptes et les pose l’un à côté de l’autre sur la table.
        </p>
        <p>
          « Un marchand de Sentinelle, il y a deux siècles. C’est le même homme, le même mois. Dans ce
          livre-ci, il est ruiné. Dans celui-là, il est riche et il marie sa fille. J’ai vérifié l’encre et
          le papier. Les deux sont vrais. »
        </p>
        <p>
          « Cette année-là, un géant de laiton a marché là-bas. On l’appelait le Numidium. C’est son
          genou que vous avez vu. » Il enlève ses lunettes. « Vous n’êtes pas fous. J’aurais dû commencer
          par ça. »
        </p>
        <p>
          Laissez les joueurs respirer, puis rappelez-leur le dossier de Fort Brisegrès, la toute première
          nuit. Il contenait une liste d’achats, des centaines de pièces de vieilles machines livrées à
          Alinor. Toute une garnison est morte pour ce bout de papier. On y commandait des genoux.
        </p>
      </BookSection>

      <BookSection title="Trois témoins sous la lune rouge">
        <p>
          Les charretiers de Caeso ont ramassé sur la route trois personnes qui ont vu le géant de près.
          Irius demande au groupe de les interroger. Il a déjà son idée et il a peur de la leur souffler. «
          Allez-y, vous. Moi, je leur ferais dire ce que j’ai envie d’entendre. »
        </p>
        <p>
          Un vieux guetteur et une soldate attendent dans deux petites pièces voisines, séparées par une
          cloison très mince. Ils ont encore peur, et il faudra les mettre en confiance. Le troisième témoin
          se chauffe dans la salle commune et parle sans se faire prier.
        </p>
        <Choix
          titre="Avec le guetteur et la soldate"
          options={[
            {
              quoi: 'Les aider à finir leur histoire',
              test: 'Discours ou Guérison DD 12',
              suite: 'Le témoin raconte tout, y compris ce que faisait la lune.',
              rate: 'le témoin fond en larmes avant d’avoir parlé de la lune.'
            }
          ]}
        />

        <BookHeading>Le guetteur de la mer de verre</BookHeading>
        <p>
          Le vieil homme tourne son bonnet entre ses mains. Il a passé quarante ans dans une tour de la
          côte. Le soir où le groupe a vu le géant depuis l’auberge, lui l’a vu à la même heure, debout dans
          la mer, à des lieues de là.
        </p>
        <p>
          « L’eau bouillait autour de ses jambes. Et puis elle a durci, on aurait dit du verre. Il venait
          vers ma tour. Un pas, et encore un. » Il s’arrête. « Là, les nuages se sont ouverts et j’ai vu la
          lune, la rouge. Juste un croissant. Lui, il est resté le pied en l’air. Alors j’ai couru. »
        </p>

        <BookHeading>Une heure entre les pieds du géant</BookHeading>
        <p>La soldate a vingt-deux ans et une main bandée. Sa troupe a croisé le géant un jour de ciel couvert.</p>
        <p>
          « Il nous a envoyé une lumière. Moi, j’étais gelée. Rufio, juste à côté, criait que ça brûlait. »
          Elle s’est réveillée le lendemain soir, couchée entre les pieds du géant. « Le ciel était clair,
          il y avait la lune au-dessus des arbres. J’ai rampé pendant une heure, et il n’a pas bougé une
          seule fois. »
        </p>
        <p>
          Ensuite, elle s’est enfuie au lieu de rejoindre la Légion, et la Légion ne pardonne pas aux
          déserteurs. « Ne dites rien à monsieur Caeso. S’il vous plaît. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder son secret',
              suite: 'La soldate change de nom et épluche les légumes à la cuisine. La légate Serena finira par l’apprendre et en parlera au groupe après la guerre.'
            },
            {
              quoi: 'La livrer à Caeso',
              suite: 'Deux soldats l’emmènent. Derrière la cloison, le vieux guetteur a tout entendu. Lui aussi a abandonné son poste. S’il n’a pas encore parlé, il ne dira plus un mot.'
            }
          ]}
        />

        <BookHeading>La prière de Ra’zzir</BookHeading>
        <p>
          Le groupe connaît le troisième témoin. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est le
          caravanier khajiit de Puits-Maigre. Les Khajiits, les hommes-chats d’Elsweyr, prient les deux
          lunes. Un soir, Ra’zzir faisait sa prière à genoux au bord d’une plaine quand il a vu le géant
          devant lui, immobile.
        </p>
        <p>
          « Ra’zzir avait très envie de courir. Mais une prière commencée, on la finit. Petit, quand il
          s’arrêtait au milieu, sa mère lui tirait les oreilles. Alors Ra’zzir a prié, longtemps, et le
          géant n’a pas bougé. Et puis Masser s’est couchée derrière la montagne. » Il pose sa tasse. « Et
          le géant a reposé son pied. »
        </p>
        <Autrement titre="Si Ra’zzir ne peut pas être là">
          <p>
            Sa nièce Zahrasha ou un autre caravanier témoigne à sa place. Changez seulement le nom dans la
            réplique. S’il a perdu une caisse au col du scénario 5, il commence par rappeler ce qu’elle valait.
          </p>
        </Autrement>

        <BookHeading>Le secret de la lune rouge</BookHeading>
        <p>
          Le géant se fige quand on voit Masser, et il repart quand elle se couche ou qu’un nuage la cache.
          Laissez les joueurs comparer les trois récits avec leur soirée à l’auberge, et tenez votre langue.
          L’un d’eux finira par le dire tout haut. C’est le meilleur moment du scénario, ne le leur volez
          pas.
        </p>
        <p>
          Le groupe remonte dans le bureau d’Irius. « La lune, souffle-t-il. C’est ce que je pensais. » Il
          prend un bout de ficelle et attache son encrier au pied de la lampe.
        </p>
        <p>
          « L’encrier, c’est notre monde. La lampe, ce sont les lunes. Elles le tiennent en laisse, elles
          l’obligent à n’avoir qu’une seule histoire. Votre géant en a plusieurs. » Il tire sur la ficelle.
          « Alors, quand la grande lune le voit, elle tire. Et il ne peut plus bouger. »
        </p>
        <p>
          Il ouvre son almanach pour vérifier une date et ne dit plus rien pendant un moment. « Dans trois
          semaines, c’est la nouvelle lune. On ne verra plus Masser pendant trois jours. »
        </p>
        <Autrement titre="Si personne ne trouve">
          <p>
            Irius finit par donner son idée. Mais il ne veut pas envoyer un navire sur la lune sans être
            sûr, et il passe deux jours à comparer les dates. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La machine endormie de Masser">
        <p>
          Le groupe voulait déjà arriver sur Masser avant le Thalmor, sans savoir ce qu’il y trouverait.
          Irius, lui, en a une idée. Il ferme la porte de son bureau et sort d’une caisse un carnet moisi,
          le journal de bord d’un Mananaute.
        </p>
        <p>
          « Ils ont trouvé une machine là-haut. Plus vieille que les Dwemers. Plus vieille que tout. » Il
          montre la ficelle, restée sur la table. « C’est elle qui tire là-dessus. Pour l’instant, elle
          dort. Si on la réveille, elle tiendra le géant même les nuits sans lune. Il tombera peut-être en
          morceaux. »
        </p>
        <p>
          Le carnet l’appelle la Clé du Treillis. À la table, dites plutôt « la machine », pour ne pas la
          confondre avec le petit cristal. Irius y pense justement et demande à voir le coffret de plomb. Le
          groupe savait que ce cristal ouvrait quelque chose sur Masser. Irius vient de comprendre que c’est
          la machine.
        </p>

        <BookHeading>La page arrachée du carnet</BookHeading>
        <p>Il manque une page. Irius préfère l’avouer lui-même, et il rougit.</p>
        <p>
          « La page d’avant finit par “quant au prix”. Cette machine coûte quelque chose à celui qui s’en
          sert, et je ne sais pas quoi. Je voulais vous le dire avant que vous disiez oui. » Il passe le
          doigt sur le bord du papier. « La déchirure est récente. Aux archives, quelqu’un emprunte les
          mêmes livres que moi, toujours une semaine avant. »
        </p>
        <p>
          Le voleur est l’archimage Vaelion. Les joueurs ont le droit de le deviner, mais personne ici ne
          peut le prouver. Ils découvriront le prix sur la lune.
        </p>

        <BookHeading>Une nuit de calculs</BookHeading>
        <p>
          Avec le carnet, on peut calculer où se trouve la machine. Irius a essayé trois fois et il a trouvé
          trois endroits différents, assez proches les uns des autres. Il aimerait bien que quelqu’un
          vérifie.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer la nuit sur les cartes avec lui',
              test: 'Savoir DD 14',
              suite: 'On sait exactement où se poser. Le pilote aura +2 à son premier jet du scénario 12.',
              rate: 'une petite erreur est passée. Gardez-le pour vous. Le vaisseau se posera loin de la machine, et le groupe commencera le scénario 13 avec 5 d’air au lieu de 6.'
            },
            {
              quoi: 'Lui faire confiance',
              suite: 'Il s’est trompé, et personne ne le sait. Faites comme si le jet était raté.'
            }
          ]}
        />
        <p>
          Pour vérifier, on compare avec la route gravée sur la tablette dwemer du scénario 6, ou avec une
          copie. Si le groupe n’a ni l’une ni l’autre, ou si le coin de la tablette est cassé, le DD monte à
          16. Si le conseiller Daro est un allié, il a envoyé de vieilles cartes qui donnent +2.
        </p>
      </BookSection>

      <BookSection title="Conseil de guerre dans la salle commune">
        <p>
          Le lendemain, en fin d’après-midi, on pousse les bancs autour de la grande table. La{' '}
          <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande la Légion dans la
          région, dirige la réunion sans que personne le lui ait demandé. Si le groupe n’a pas d’accord avec
          elle, elle n’est pas venue. Caeso lit sa lettre et parle à sa place.
        </p>
        <p>
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> a écrit depuis la capitale. Il a
          peur des émeutes et veut qu’on cache au peuple l’existence du géant. Quelqu’un pose une chope sur
          la lettre et on passe à la suite.
        </p>

        <BookHeading>La lune ou la guerre</BookHeading>
        <p>« Et si ma flotte rase leur chantier d’Alinor ? » demande Serena.</p>
        <p>« Il est vide, madame, dit Irius. Le géant est déjà dehors. »</p>
        <p>
          « Alors attendons. La lune s’en va trois jours et elle revient. Elle l’a déjà fait le jour d’Anvil, et nous sommes toujours là. »
        </p>
        <p>
          « Le jour d’Anvil, on lui vissait encore un bras. Cette fois, il marchera trois jours et trois
          nuits sans s’arrêter. » Irius regarde les personnages. « À l’auberge, vous avez vécu deux nuits à
          la fois. Imaginez-en mille, pour tout le monde. Quand Masser reviendra, elle ne saura plus
          laquelle garder. »
        </p>
        <p>
          Reste la date. D’après le journal des Dwemers, la route de Masser s’ouvre un seul soir par mois,
          quand la petite lune passe devant la grande. La prochaine fois, ce sera deux jours avant la
          nouvelle lune, dans un peu moins de trois semaines. Un mois plus tard, il n’y aura plus rien à
          sauver.
        </p>
        <p>« Et pourquoi eux ? » demande Serena en montrant le groupe.</p>
        <p>
          Taisez-vous et regardez vos joueurs. Faites le tour de la table et laissez chacun répondre pour
          son personnage. La campagne continue sur Masser, vous le savez tous. Cette scène sert à entendre
          pourquoi ils y vont.
        </p>
        <Choix
          options={[
            {
              quoi: 'Défendre le voyage devant les alliés',
              test: 'Discours DD 14',
              suite: 'Tous les alliés restent, et ils reconnaissent que le navire appartient aux personnages.',
              rate: 'un allié menace de partir avec ses ouvriers. Il reste si le groupe lui promet ce qu’il veut faire de la machine (voir « Ce que chacun réclame »). Sinon, il s’en va et vous cochez 1 case.'
            },
            {
              quoi: 'Envoyer la flotte devant Alinor',
              prix: 'Des centaines de marins',
              suite: 'Prévenez les joueurs avant qu’ils décident : ces marins ne reviendront pas. En échange, l’armée ennemie rentrera défendre sa capitale, et personne ne tirera sur le vaisseau au départ. Préparer la flotte prend du temps, alors montez l’horloge à deux cases. Si elle y était déjà, des artisans partent avec la flotte et le vaisseau aura une avarie.'
            }
          ]}
        />
        <Autrement titre="Si l’allié qui s’en va prêtait le bastion">
          <p>
            Il laisse les murs au groupe, mais ses ouvriers font leurs bagages. Ne cochez rien ce soir.
            Vous cocherez la case au début du scénario 11.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs refusent d’aller sur la lune">
          <p>
            Serena envoie ses troupes contre le géant. Deux jours plus tard, un cavalier vient raconter la
            bataille. Les soldats ont chargé dans la brume toute la matinée sans rien toucher. La moitié
            d’entre eux jurent qu’ils sont morts écrasés, et ils sont là pour le dire. Cochez une case et
            reprenez le conseil.
          </p>
          <p>
            S’ils refusent encore, prévenez-les que la campagne s’arrête là, puis respectez leur choix. La
            nouvelle lune arrive et rien n’arrête plus le géant. Passez à « L’aube sans réponse », au
            scénario 15.
          </p>
        </Autrement>

        <BookHeading>À qui promettre la lune</BookHeading>
        <p>
          Irius réfléchit tout haut. « À l’auberge, vous avez choisi laquelle des deux nuits resterait.
          Cette machine fait pareil, en plus grand. Alors, celui qui s’en sert pourrait choisir pour tout le
          monde. » Il lève la tête. Plus personne ne mange.
        </p>
        <p>
          Chaque allié a son avis sur ce qu’il faudra faire de cette machine après la victoire. Faites
          parler ceux qui sont là. Les absents donneront le leur plus tard.
        </p>
        <RuleBox title="Ce que chacun réclame" label="Pour le MJ">
          <p>
            <strong>Serena</strong> veut la détruire. Elle ne voit pas à qui on pourrait confier une chose
            pareille. Si elle est absente, Caeso le dit pour elle.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara</Pnj></strong>, du Synode des mages, veut la
            garder intacte et
            l’étudier.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene</Pnj></strong>, espionne du Collège des
            Murmures, veut qu’on la
            détruise et que personne n’en rapporte les plans.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj></strong>, l’envoyé des Elfes
            noirs, veut les restes du
            géant pour son pays.
          </p>
        </RuleBox>
        <p>
          Le groupe peut dire oui à l’un d’eux, dire oui à tout le monde, ou répondre qu’il décidera seul.
          Écrivez ses mots exacts, on les lui rappellera au dernier scénario.
        </p>

        <BookHeading>Une trêve entre deux rivales</BookHeading>
        <p>
          Au scénario 8, Calara menaçait de partir si elle croisait un seul mage du Collège des Murmures.
          Mais ce soir, elle a entendu parler du géant et elle est toute pâle. « Je propose une trêve à
          Silene, le temps du voyage. Je ne lui demande pas de m’aimer. » Si Calara n’est pas là, elle l’a
          écrit et Caeso lit sa lettre.
        </p>

        <BookHeading>Les vieilles dettes du bastion</BookHeading>
        <p>Avant de se lever, les alliés réclament ce qu’on leur a promis au scénario 8. Ne jouez que les accords passés à votre table.</p>
        <Autrement titre="Si Serena attend un rapport par semaine">
          <p>
            Caeso réclame celui de cette semaine. Demandez à un joueur de le dicter en trois phrases. S’il
            cache quelque chose, notez-le, la légate s’en souviendra à l’épilogue.
          </p>
        </Autrement>
        <Autrement titre="Si Vedran a reçu un journal incomplet">
          <p>
            Vedran a compté les pages du journal dwemer, et il en manque. Il demande devant tout le monde
            où elles sont passées. Si le groupe les lui donne, l’affaire est close. Sinon, il rompt
            l’accord et repart avec ses savants. Cochez une case.
          </p>
        </Autrement>
        <Autrement titre="Si un allié a signé contre un service">
          <p>
            C’est ce soir qu’il le réclame. Il a par exemple un neveu à faire embaucher, ou il veut voir
            le petit cristal. Si le groupe refuse, l’allié s’en va et vous cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="Si l’on se bat contre l’espion Vaelor et ses hommes"
        liste={[
          { nom: 'Espion Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. S’enfuit dès qu’il est touché.' },
          { nom: 'Suiveur de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Attend sur la route. Arrive au troisième tour si le combat fait du bruit.' }
        ]}
      />

      <BookSection title="Une lettre de menace à la tombée du jour">
        <p>
          Pendant qu’on range les bancs, une lettre circule de main en main. Elle est signée Vaelor et tient
          en une ligne : « Votre prochain voyage sera plus court que vous ne l’espérez. » L’espion espère
          leur faire peur, parce que des gens qui ont peur travaillent mal.
        </p>

        <BookHeading>L’enveloppe dans la pièce fermée</BookHeading>
        <p>
          Jouez cette version si Vaelor sait où est le bastion. Irius a trouvé l’enveloppe dans son bureau,
          posée sur ses calculs. Il avait pourtant fermé à clé, et la serrure est intacte. Quelqu’un, ici, a
          un double.
        </p>
        <Choix
          options={[
            {
              quoi: 'Déménager une partie du chantier',
              prix: '1 case',
              suite: 'Des hommes de Vaelor surveillaient le bastion depuis les collines. Ils perdent la trace du groupe.'
            },
            {
              quoi: 'Ne rien changer',
              suite: 'Des hommes de Vaelor surveillent le bastion et notent chaque départ. Deux soldats de plus attendront le groupe au Marais noir, au scénario 11.'
            }
          ]}
        />

        <BookHeading>Une lettre pour un faux nom</BookHeading>
        <p>
          Jouez celle-ci si Vaelor cherche encore le bastion. La lettre est arrivée par le courrier de la
          capitale. Elle est adressée au faux nom que le groupe utilisait en croyant que personne ne le
          connaissait. Vaelor sait donc leur écrire, mais il ne sait pas où ils dorment.
        </p>

        <BookHeading>Un nouveau venu trop serviable</BookHeading>
        <p>
          Dans la cour, un homme bien coiffé s’arrête devant une caisse. Il sort sa plume, corrige une faute
          sur l’étiquette, puis tient la porte au groupe. N’en dites pas plus, et ne donnez surtout pas son
          nom.
        </p>
        <p>
          Si les joueurs ont interrogé le greffier Tullus au scénario 8, ils vont peut-être sursauter.
          Tullus vendait des listes de noms à un inconnu, et l’inconnu les lui rendait avec les fautes
          corrigées.
        </p>
        <RuleBox title="Le secret de Lucan Meroval" label="Pour vous seul">
          <p>
            L’homme bien coiffé s’appelle Lucan Meroval et il travaille pour Vaelor. Caeso l’a engagé à la
            capitale pour contrôler les pièces du navire. Il est arrivé cette semaine dans un chariot
            bâché, sans voir la route. Si l’enveloppe était dans le bureau d’Irius, c’est lui qui l’a
            posée.
          </p>
          <p>
            Il lit le courrier de Caeso, mais il ne sait pas ce qu’Irius dit aux personnages de vive voix.
            Au scénario 11, Irius leur parlera ainsi du voyage au Marais noir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Veillée sous la vieille coque">
        <p>
          Gardez vingt minutes pour finir. Les joueurs ont beaucoup appris ce soir, et cette scène remet
          tout en ordre. Irius n’arrive pas à tenir en place. Il leur demande de descendre avec lui dans la
          cale.
        </p>
        <ALire>
          <p>
            Les ouvriers sont montés dîner. Ils ont laissé une lampe au pied des échafaudages. La vieille
            coque pend au-dessus de vous, longue comme une église. Quelqu’un a commencé à gratter la vase,
            et dessous, le métal a la couleur du miel.
          </p>
          <p>
            Là-haut, on a laissé un panneau de la cour ouvert. Une moitié de lune rouge brille au bord du mur et sa
            lumière descend jusqu’à la coque. Irius a dessiné une lune à la craie sur le mur du fond. Il ajoute un trait
            pour chaque nuit qui reste.
          </p>
        </ALire>
        <p>
          « Racontez-moi tout, dans l’ordre, demande-t-il. J’ai besoin de l’entendre de quelqu’un d’autre. »
          Laissez un joueur résumer la situation avec ses mots, et les autres compléter. Irius n’intervient
          que s’ils oublient quelque chose.
        </p>
        <RuleBox title="Six questions que vos joueurs poseront" label="Conseil">
          <p>
            <strong>Le géant ?</strong> Une vieille machine de guerre dwemer. Le Thalmor l’a remontée et l’envoie sur la
            capitale.
          </p>
          <p>
            <strong>Les deux nuits ?</strong> Le géant est fait de morceaux de plusieurs histoires. À côté
            de lui, on peut en vivre deux à la fois.
          </p>
          <p>
            <strong>Ce qui l’arrête ?</strong> La vue de Masser, la grande lune rouge.
          </p>
          <p>
            <strong>Pourquoi aller là-haut ?</strong> Une machine y dort. Réveillée, elle tiendra le géant
            même quand on ne voit
            plus la lune.
          </p>
          <p>
            <strong>Pourquoi maintenant ?</strong> Dans trois semaines, le géant marchera trois jours sans
            s’arrêter, et le monde ne s’en remettra pas. La route de Masser s’ouvre un seul soir, deux
            jours avant.
          </p>
          <p>
            <strong>Pourquoi nous ?</strong> Le groupe a la clé de la machine, et il a déjà réussi à
            choisir entre deux nuits.
          </p>
        </RuleBox>
        <p>
          Irius a gardé une chose pour la fin. « Les Mananautes l’ont écrit. Pour réveiller la machine, il
          faut garder un seul monde dans sa tête pendant que tous les autres essaient d’y entrer. » Il
          regarde sa craie. « Moi, je n’y arriverais pas. Vous, vous l’avez fait au petit déjeuner. »
        </p>
        <p>
          Puis il sort une liste. Il manque trois pièces pour que le vaisseau vole et garde son air, et il
          faudra aller les chercher dans trois endroits dangereux. Le premier est un dépôt de l’Empire, et
          Caeso écrit ce soir au gardien. Irius attendra d’être seul avec les personnages pour leur parler
          des deux autres.
        </p>
        <p>
          La conversation traîne et la lune descend derrière le mur. Sa lumière rouge remonte lentement le
          long de la coque, touche les chaînes et disparaît. Il ne reste que la lampe.
        </p>
        <p>
          Laissez un silence. Quelqu’un à la table va comprendre que la lune est couchée et que le géant,
          quelque part dans l’ouest, vient de reposer son pied. Arrêtez la séance là. Le scénario 11 reprend
          quatre jours plus tard.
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
            { fait: 'Vaelor connaît le bastion et le chantier n’a pas bougé.', change: 'Deux soldats de plus attendent au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a la sacoche de Vaelor.', change: 'Il connaît l’écriture penchée de son complice. +2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
            { fait: 'Il aurait fallu cocher une troisième case.', change: 'Les ouvriers sont épuisés. -2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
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
