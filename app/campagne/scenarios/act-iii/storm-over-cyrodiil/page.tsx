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

export const metadata: Metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Le vaisseau du groupe ne volera pas sans une grosse pierre d’éthérium, un cristal bleu plein d’énergie. Il y
          en a une à Anvil, un port de l’ouest, enfermée dans l’entrepôt numéro 7. Les personnages attendent qu’on leur
          ouvre la porte.
        </p>
        <p>
          Le quatrième matin, la flotte des Hauts-Elfes attaque la ville. Les personnages aident les miliciens à tenir
          le port pendant que les familles s’enfuient. Au plus fort des combats, quarante habitants se retrouvent
          coincés dans un bâtiment en feu. Au même moment, des voleurs emportent la pierre vers la mer.
        </p>
        <p>
          Les gens ou la pierre ? Le groupe repartira avec elle de toute façon, intacte ou fêlée. Mais il peut perdre en
          route des gens qu’il appelle par leur prénom.
        </p>
      </BookSection>

      <BookSection title="Un port au bord de la guerre">
        <p>
          La pierre appartenait au Thalmor, le parti qui gouverne les Hauts-Elfes. Il l’envoyait chez lui, à Alinor,
          avec de faux papiers. Le mois dernier, la douane d’Anvil a saisi la caisse sans comprendre ce qu’il y avait
          dedans. Depuis, le greffier Tullus a vendu au Thalmor le numéro de l’entrepôt.
        </p>
        <p>
          Ce qui suit est pour vous seul. Le grand ennemi de la campagne, l’archimage{' '}
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, construit lui aussi un navire pour aller sur Masser, la
          lune rouge. Sans cette pierre, il devra le porter avec sa propre magie et il arrivera là-haut épuisé.
        </p>
        <p>
          Il veut aussi que l’Empire regarde ailleurs pendant qu’il finit le Numidium, son géant de métal. Sa flotte a
          déjà frappé les ports de Hauteroche, au nord-ouest, et la moitié de la Légion est partie les défendre. Anvil
          est presque seule.
        </p>
        <p>
          Regardez le plan. Un quai de deux cents pas suit le rivage. L’entrepôt numéro 7 est tout au nord. Au sud, il y
          a la halle aux filets, un grand hangar en bois, puis la porte du port, et derrière elle la plage.
        </p>
        <p>
          En face du quai, une digue de pierre ferme le bassin. Les bateaux sortent par un passage étroit, la passe,
          tout près de l’entrepôt. À l’est, trois cents familles habitent le quartier du port, du mauvais côté des
          remparts.
        </p>
        <p>
          Pour défendre tout ça, il y a cinquante légionnaires et cent miliciens, des boulangers et des marins avec une
          pique. Vingt d’entre eux gardent la porte du port. On les appelle l’escouade.
        </p>
      </BookSection>

      <BookSection title="Trois jours devant l’entrepôt numéro 7">
        <p>
          Le groupe arrive après huit jours de route. Racontez vite ses trois journées d’attente, et jouez pour de bon
          la dernière soirée. Pour avoir envie de sauver ces gens demain, il faut avoir mangé avec eux ce soir.
        </p>

        <BookHeading>Le refus du capitaine Olvar</BookHeading>
        <p>
          Le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj> commande le port. Il porte un manteau de pêcheur
          par-dessus sa cuirasse et dort trois heures par nuit. On lui a ordonné de protéger l’entrepôt numéro 7 avant
          tout le reste, sans lui dire pourquoi, et ça le met en rage.
        </p>
        <p>
          « J’ai trois cents familles dans ce quartier et on me fait garder une boîte. Je ne sais pas ce qu’il y a
          dedans. Ne me le dites pas, je serais capable de la jeter à l’eau. »
        </p>
        <p>
          Demandez aux joueurs quel papier ils lui tendent. Serena a signé un laissez-passer, Daro un ordre scellé,
          Calara une réquisition de ses mages. Vedran a écrit une plainte au nom de Morrowind, et Silene a fabriqué un
          très beau faux.
        </p>
        <p>
          Olvar range le papier dans sa poche. Il attend une confirmation pour tout. L’assistant de la légate Serena
          arrive le quatrième matin, et on ouvrira la caisse avec lui. Un espion du Thalmor apprend la date en même
          temps que le groupe. La flotte n’attendait plus que ça pour frapper Anvil.
        </p>
        <Autrement titre="Si le groupe a refusé tous les alliés">
          <p>
            Il est à Anvil sous un faux nom et sans papiers. Olvar l’envoie promener. Il reste à voler la caisse la
            nuit, ou à profiter du chaos de la bataille.
          </p>
        </Autrement>

        <BookHeading>Vieilles connaissances sur les quais</BookHeading>
        <p>
          Le premier soir, une femme pose son verre sur la table du groupe et s’assoit sans demander. La{' '}
          <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> gardait la salle des casiers à Fort Brisegrès,
          la nuit de l’évasion. Elle avait deux blessés sur les bras. Ici, elle commande l’escouade de la porte.
        </p>
        <p>
          Si le groupe l’a aidée cette nuit-là, ses deux soldats sont vivants, et l’un d’eux vient d’avoir une fille.
          Sinon, l’un des deux est mort sur la route. Elle l’a enterré elle-même, et elle le raconte en regardant son
          verre.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est peut-être là, lui aussi. Au scénario 7, il a
          refusé de tuer les personnages, et le Thalmor le recherche. Si le groupe et lui se sont quittés en bons
          termes, il est à l’auberge et il cherche un bateau pour ses compagnons, Tomas et Linneve.
        </p>
        <p>
          « Pas pour moi. Pour eux. Tomas ne sait pas se cacher, il parle à tout le monde. Il paraît que vous avez une
          forteresse. Vous auriez deux lits ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Offrir une place aux compagnons de Cassian',
              suite: 'Demain, Cassian se battra avec l’escouade, et elle gagne 1 point de Moral (voir la règle plus bas). Toute dette du scénario 7 est payée.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il embarque ses gens dans la nuit et on ne le revoit plus.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a humilié Cassian, ou s’il est mort">
          <p>
            Un Cassian humilié est retourné vers le Thalmor. Demain, il commandera les voleurs. S’il échoue, on le
            pendra avec Tomas et Linneve. Ne le montrez pas ce soir. S’il est mort ou inconnu du groupe, il n’est pas à
            Anvil.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte pendant l’acte I">
          <p>
            Le caporal Tarn prend son rôle. Ce pêcheur est milicien depuis un mois et n’a encore jamais vu de bataille.
          </p>
        </Autrement>

        <BookHeading>L’histoire promise à Nilo</BookHeading>
        <p>
          La veille de l’attaque, le groupe dîne à l’auberge, à deux rues du quai, avec la moitié du port. Demandez à
          chaque joueur ce que fait son personnage. L’un d’eux peut perdre aux dés contre les miliciens.
        </p>
        <p>
          La vieille Odalie répare les filets de tout le quartier et élève seule son petit-fils. Nilo a sept ans. Il
          vient d’apprendre à compter et il compte tout. Depuis trois jours, il suit partout le plus grand des
          personnages. Ce soir, il s’est assis contre lui sur le banc.
        </p>
        <p>« Hier, tu as dit que tu me raconterais comment tu t’es échappé de la prison. »</p>
        <p>« Laisse-le manger », dit Odalie.</p>
        <p>« Mais il l’a dit. Il y avait combien de gardes ? »</p>
        <p>
          Laissez le joueur raconter l’évasion à sa façon, quelques minutes. Nilo s’endort avant la fin, et il réclamera
          la suite.
        </p>

        <BookHeading>Une carte sur un tonneau</BookHeading>
        <p>
          Plus tard, Olvar étale un plan du port sur un tonneau. Des pêcheurs ont vu des voiles au large. « Vous vous
          êtes déjà battus contre ces gens-là. Dites-moi ce que j’ai oublié. »
        </p>
        <p>
          Il a oublié deux choses. Une charrette de sel est coincée dans la porte du port, et un des battants ne ferme
          plus. Et presque personne ne surveille la digue, d’où l’on peut tirer sur tout le quai. Si un joueur en repère
          une et propose une solution, Olvar s’en occupe dans la nuit. L’escouade gagne 1 point de Moral.
        </p>

        <BookHeading>Cambriolage par une nuit sans lune</BookHeading>
        <p>
          Certains groupes n’attendront pas le matin. Deux légionnaires font le tour de l’entrepôt, et par moments ils
          sont tous les deux derrière. À l’intérieur, on reconnaît la caisse à ses clous qui vibrent. La pierre a la
          taille d’un tonnelet et se porte à deux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la pierre cette nuit',
              test: 'Crochetage DD 14',
              suite: 'Ils l’ont. Demain, les voleurs du Thalmor trouveront l’entrepôt vide. Voir « Marché devant les flammes ».',
              rate: 'l’alerte est donnée. Ils filent sans être reconnus, la caisse reste là et Olvar double la garde.'
            },
            {
              quoi: 'Attendre le matin',
              suite: 'À l’aube, l’assistant de Serena arrivera avec l’ordre d’ouvrir. La flotte aussi sera là.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Des voiles dans la brume">
        <ALire>
          <p>
            Le jour se lève et vous mangez du pain chaud sur les marches du quai. Odalie est déjà là, un filet sur les
            genoux. Une brume rose traîne sur la mer. Nilo compte les bateaux. Il en est à douze.
          </p>
          <p>
            À vingt, vous trouvez qu’il y a beaucoup de pêcheurs ce matin. À vingt-cinq, vous levez la tête. Ces voiles
            sont trop hautes pour des barques. Odalie a posé son aiguille et prend le petit par la main. « Je n’ai pas
            fini », dit Nilo. Dans la ville, une cloche se met à sonner.
          </p>
        </ALire>
        <p>
          Les miliciens courent à leur poste. Et là, une voix d’homme sort de l’eau des seaux et des marmites, et même
          du bénitier de la chapelle. Toute la ville l’entend. Elle parle doucement, comme à table.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats auront pris votre port avant midi. Restez chez
          vous. Tous ceux qui poseront leurs armes seront encore en vie ce soir, je vous en donne ma parole. Le ciel
          n’attend pas les empires. »
        </p>
        <p>
          Les joueurs entendent leur grand ennemi pour la première fois. Aidez-les à le reconnaître : son nom était au
          bas de l’ordre de Fort Brisegrès, et sa phrase sur le ciel terminait la lettre de Cassian. Ce sort l’a vidé.
          Il ne quittera pas son navire de la journée.
        </p>
        <p>
          Sur le quai, plus personne ne court. On vient de dire à cent boulangers qu’ils vivront en restant chez eux, et
          ils y pensent très fort.
        </p>
        <Choix
          options={[
            {
              quoi: 'Répondre à Vaelion devant tout le monde',
              test: 'Discours DD 13',
              suite: 'Les hommes ramassent leurs piques. L’escouade gagne 1 point de Moral, et on répétera cette réponse dans les tavernes.',
              rate: 'une dizaine d’hommes s’en vont, dont trois de l’escouade. Elle perd 1 point de Moral.'
            },
            {
              quoi: 'Laisser faire Dalia',
              suite: 'Elle les renvoie à leur poste en hurlant. Ça marche aussi.'
            }
          ]}
        />
        <p>
          Un cavalier arrive, couvert de boue jusqu’à la ceinture. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>,
          l’assistant de la légate, a chevauché toute la nuit avec l’ordre d’ouvrir l’entrepôt.
        </p>
        <p>
          « Ils ont attaqué Hauteroche il y a trois jours, dit-il à Olvar. La moitié de la Légion est là-bas. La légate
          est à Kvatch avec un régiment. Allumez votre feu et elle viendra, mais il lui faut la journée. Vous n’aurez
          personne avant ce soir, capitaine. Je suis désolé. »
        </p>
      </BookSection>

      <BookSection title="Deux heures pour sauver le quartier">
        <p>
          Des chaloupes déposent les premiers soldats sur la plage. Ils doivent passer par la porte du port, et elle est
          étroite. Olvar a besoin de deux heures pour mettre les familles derrière les remparts. Puis il regarde de
          l’autre côté du bassin et il s’arrête de parler.
        </p>
        <p>
          « Ils ont mis des balistes sur ma digue. Trois. » Ces engins lancent des traits gros comme des troncs, et ils
          visent la porte. « Je ne suis pas votre capitaine et je ne peux rien vous ordonner. Mais il me faut du monde
          ici, et il m’en faudrait là-bas. Vous voulez faire quoi ? »
        </p>
        <Choix
          titre="Où le groupe se bat"
          options={[
            {
              quoi: 'Tenir la porte avec l’escouade',
              suite: 'Jouez les trois vagues ci-dessous.'
            },
            {
              quoi: 'Détruire les balistes',
              suite: 'Allez à « Expédition sur la digue ».'
            },
            {
              quoi: 'Faire deux équipes',
              suite: 'Jouez une vague à la porte, puis une baliste sur la digue, et recommencez.'
            },
            {
              quoi: 'Vider l’entrepôt d’abord',
              prix: 'la première vague',
              suite: 'Caeso a l’ordre et Olvar jette la clé en jurant. Un groupe sans papiers force la serrure, Crochetage DD 14. La pierre est à l’abri, mais ses porteurs manquent toute la vague. Voir ensuite « Marché devant les flammes ».'
            }
          ]}
        />
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral dit combien de temps les vingt miliciens tiendront avant de s’enfuir. Il commence à 5, avec les
            points gagnés ou perdus depuis hier soir. Suivez-le avec un dé, devant les joueurs.
          </p>
          <p>
            Chaque vague pose deux problèmes à la fois. Un personnage en prend un, un autre peut l’Aider (+2). Le jet
            est toujours DD 14, avec la compétence qui colle à ce que le joueur décrit.
          </p>
          <p>
            <strong>Réussi.</strong> Le problème est réglé et le Moral ne bouge pas.
          </p>
          <p>
            <strong>Raté de moins de 5.</strong> Il est réglé aussi, mais le joueur choisit : 1d6 dégâts pour lui, ou 1
            point de Moral en moins.
          </p>
          <p>
            <strong>Raté de 5 ou plus.</strong> 1 point de Moral en moins.
          </p>
          <p>
            <strong>Personne ne s’en occupe.</strong> 2 points de Moral en moins. Annoncez-le avant les jets.
          </p>
          <p>
            <strong>Moral à 0.</strong> L’escouade s’enfuit et la porte est perdue. Olvar couvre la retraite et meurt.
            Dalia emmène les survivants à la chapelle de Dibella, derrière les remparts. Passez tout de suite au feu de
            la halle.
          </p>
        </RuleBox>

        <BookHeading>Un bélier sur la plage</BookHeading>
        <p>
          Une dizaine de soldats remontent le sable avec un bélier, serrés sous leurs boucliers. Dans le dos des
          personnages, une pique tombe par terre. Josse a seize ans et il court vers la ville.
        </p>
        <Choix
          titre="Première vague"
          options={[
            {
              quoi: 'Arrêter le bélier',
              test: 'DD 14',
              suite: 'On tire sur les porteurs ou on cale le battant avec une poutre. Ils lâchent le bélier et reculent.',
              rate: 'la charrette recule d’un pas et toute la barricade avec elle. -1 Moral.'
            },
            {
              quoi: 'Rattraper Josse',
              test: 'DD 14',
              suite: 'Il revient à sa place, rouge de honte. Ses voisins aussi avaient regardé vers la ville.',
              rate: 'il disparaît au coin de la rue, et deux autres le suivent. -1 Moral.'
            }
          ]}
        />

        <BookHeading>La foudre sur les boucliers</BookHeading>
        <p>
          Une demi-heure plus tard, l’ennemi envoie un mage. Il s’abrite derrière une barque retournée, et ses éclairs
          sautent d’un bouclier à l’autre. La charrette prend feu. Dans la fumée, un milicien vient de frapper son
          propre voisin.
        </p>
        <Choix
          titre="Deuxième vague"
          options={[
            {
              quoi: 'Faire taire le mage',
              test: 'DD 14',
              suite: 'On détourne la foudre par magie, ou on crie aux hommes de lâcher leurs boucliers cerclés de fer.',
              rate: 'un éclair traverse toute la rangée. -1 Moral.'
            },
            {
              quoi: 'Reprendre l’escouade en main dans la fumée',
              test: 'DD 14',
              suite: 'On éteint la charrette, ou une voix plus forte que les autres dit à chacun où se mettre.',
              rate: 'les hommes frappent au hasard et l’un d’eux tombe. -1 Moral.'
            }
          ]}
        />
        <p>
          Entre deux vagues, montrez le reste du port. Un trait de baliste arrache une façade, et elle s’écroule en
          travers de la rue du sud. Les dernières familles font demi-tour.
        </p>

        <BookHeading>Des silhouettes sur les toits</BookHeading>
        <p>
          Au bout d’une heure, des soldats grimpent sur les maisons qui touchent le mur, pour redescendre derrière
          l’escouade. De l’autre côté de la porte, une milicienne est restée couchée sur le sable. Berthe appelle ses
          camarades par leur prénom, et plusieurs vont sortir la chercher.
        </p>
        <Choix
          titre="Troisième vague"
          options={[
            {
              quoi: 'Nettoyer les toits',
              test: 'DD 14',
              suite: 'On les attend là-haut ou on fait tomber leurs échelles.',
              rate: 'deux soldats sautent au milieu de l’escouade avant d’être tués. -1 Moral.'
            },
            {
              quoi: 'Aller chercher Berthe',
              test: 'DD 14',
              suite: 'Elle rentre sur le dos de quelqu’un. On peut aussi convaincre les autres de ne pas sortir : ils obéissent, et Berthe finit par se taire.',
              rate: 'la patrouille ennemie arrive la première. -1 Moral.'
            }
          ]}
        />
        <p>
          Pendant ce temps, Odalie passe derrière les personnages en tenant Nilo par la manche. Quarante voisins se
          réfugient avec eux dans la halle aux filets. Puis l’ennemi recule, et l’escouade souffle enfin. Passez à la
          scène du feu.
        </p>

        <BookHeading>Expédition sur la digue</BookHeading>
        <p>
          La digue est une bande de pierre glissante, large de quelques pas. Les trois balistes y sont alignées, à
          trente pas l’une de l’autre, avec deux ou trois soldats chacune. Ils tirent et ne regardent qu’en face.
        </p>
        <p>
          On y arrive à pied par le côté du large, sur un banc d’algues découvert par la marée. On peut aussi traverser
          le bassin couché au fond d’une barque, sous une bâche.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’approcher sans bruit',
              test: 'Furtivité DD 13, test de groupe',
              suite: 'Tous les soldats leur tournent le dos. +2 au premier jet contre une baliste.',
              rate: 'un guetteur vient voir. Il faut le faire taire tout de suite, sinon il donne l’alerte.'
            },
            {
              quoi: 'Saboter une baliste',
              test: 'Crochetage ou Athlétisme DD 14',
              suite: 'On retire une goupille ou on tranche le gros câble. L’escouade gagne 1 point de Moral. Un jet par baliste.',
              rate: 'elle tire toujours. Au deuxième jet raté, même de peu, l’alerte est donnée.'
            },
            {
              quoi: 'Faire sauter la réserve d’huile',
              test: 'Destruction DD 14',
              suite: 'La réserve est entre les deux premières balistes. Les deux partent en morceaux, 2 points de Moral. L’alerte est donnée.',
              rate: 'l’huile brûle sans toucher les machines, et l’alerte est donnée.'
            }
          ]}
        />
        <p>
          À l’alerte, trois soldats et un mage de bataille accourent de la plage. Le groupe peut les affronter pour
          finir le travail, ou plonger dans le bassin et rentrer à la nage, sans jet.
        </p>
        <Autrement titre="Si tout le groupe est sur la digue">
          <p>
            Ne jouez pas les vagues et oubliez le Moral. Avec au moins une baliste détruite, Dalia tient la porte
            jusqu’au bout. Sinon, la porte tombe et Olvar meurt.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe refuse de se battre">
          <p>
            L’escouade perd 4 points de Moral par vague et la porte cède à la deuxième. Les personnages sont sur le quai
            quand la halle prend feu.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe quitte la ville avec la pierre">
          <p>
            La porte tombe, Olvar meurt et la moitié des gens de la halle aussi, dont Odalie. Le soir, les cinq voleurs
            du Thalmor rattrapent le groupe sur la route de l’est. Vainqueurs, les personnages croisent le régiment de
            Serena, qui les ramène à Anvil pour la dernière scène. Vaincus, ils se réveillent dans « Prisonniers dans la
            cale ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le feu à la halle aux filets">
        <p>
          Lancez cette scène après la troisième vague, ou dès que la porte tombe. Les personnages partis sur la digue
          rentrent en barque, au bout du quai de leur choix. Si la pierre n’est plus dans l’entrepôt, lisez seulement le
          premier paragraphe. Les soldats qui ont pris la porte laissent les gens approcher de la halle.
        </p>
        <ALire>
          <p>
            Un trait enflammé passe au-dessus de vous et tombe sur la halle aux filets. Il y a de la corde et du goudron
            là-dedans, et le toit s’allume d’un bout à l’autre. La grande porte bouge un peu, puis se bloque. On frappe
            derrière. Quelqu’un appelle.
          </p>
          <p>
            Tout au nord du quai, des hommes en armure dorée sortent de l’entrepôt numéro 7. Quatre d’entre eux portent
            une caisse. Ils vont vers une chaloupe et ils ne se pressent pas.
          </p>
        </ALire>
        <p>
          Quarante personnes sont enfermées au sud. Un voisin crie qu’Odalie et Nilo sont dedans. La pierre s’en va au
          nord. Personne ne peut être aux deux endroits. Laissez les joueurs se disputer une minute, puis demandez à
          chacun où il court.
        </p>
        <p>
          Le chef des voleurs s’appelle <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>. Ce vieil inquisiteur aux
          manières de professeur présidait la réunion secrète du scénario 4, et il sait reconnaître l’éthérium. Prenez
          Cassian à sa place s’il est retourné vers le Thalmor. Si Syllandil est mort, un officier fera l’affaire.
        </p>
        <Choix
          titre="Les gens ou la pierre"
          options={[
            {
              quoi: 'Courir à la halle',
              suite: 'La chaloupe part avec la pierre.'
            },
            {
              quoi: 'Courir à l’entrepôt',
              suite: 'On arrive avant que la caisse soit à bord. À la halle, les derniers hommes d’Olvar sortent vingt personnes sur quarante. Nilo est vivant, Odalie non.'
            },
            {
              quoi: 'Faire deux équipes',
              suite: 'On peut tout sauver, ou tout rater. Jouez un tour de combat au nord, le jet de la porte au sud, puis la suite du combat.'
            }
          ]}
        />

        <BookHeading>Sauvetage dans la halle en feu</BookHeading>
        <p>
          Une poutre est tombée en travers de la porte, à l’intérieur. Dans la fente, on voit des doigts, puis de la
          fumée.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dégager la porte',
              test: 'Athlétisme ou Altération DD 15',
              suite: 'Les quarante sortent en toussant. Nilo se plante sur le quai et les compte un par un. Un jet raté de peu les sauve tous aussi, mais un morceau de toit tombe sur le personnage à la porte, 1d8 dégâts.',
              rate: 'mêmes dégâts, et la porte cède trop tard. Nilo s’arrête de compter à trente-six.'
            },
            {
              quoi: 'Couler la chaloupe depuis le quai',
              test: 'Archerie, Destruction ou Athlétisme DD 14',
              prix: 'pas de retour à la porte du port',
              suite: 'Il faut remonter tout le quai en courant. La caisse coule au bord et on la repêche dans la journée.',
              rate: 'la chaloupe se retourne plus loin, et une patrouille tire sur le personnage, 1d6 dégâts.'
            }
          ]}
        />
        <p>
          Si personne ne la coule, une vague d’orage retourne la chaloupe dans la passe, juste après le dernier assaut,
          et des pêcheurs retrouvent la caisse à la nuit contre les rochers du nord. Dans tous les cas, le choc a fêlé
          la pierre. Le vaisseau aura une avarie au scénario 11.
        </p>

        <BookHeading>Mêlée autour de la caisse volée</BookHeading>
        <p>
          Quatre soldats et leur chef. Ils veulent partir avec la caisse et ne cherchent pas à tuer. Quand deux porteurs
          sont hors de combat, ou quand le chef a perdu la moitié de sa Santé, ils sautent dans la chaloupe et
          abandonnent la pierre. Elle est intacte. L’entrepôt est trop loin pour revenir à temps à la porte du port.
        </p>
        <Autrement titre="Si Cassian commande les voleurs">
          <p>
            On peut lui parler. Promettez d’abriter Tomas et Linneve, et réussissez un jet de Discours DD 14 : il baisse
            son épée, puis il se retourne contre les quatre soldats. En cas d’échec, il s’excuse et il attaque.
          </p>
        </Autrement>
        <Autrement titre="Si les voleurs gagnent, ou si personne ne bouge">
          <p>
            La chaloupe chavire dans la passe et la pierre se fêle. À la halle, sans l’aide du groupe, vingt personnes
            meurent, dont Odalie.
          </p>
        </Autrement>
        <p>
          Ne faites pas la leçon à un groupe qui a choisi la pierre. Montrez Nilo sur le quai. Il demande à tous les
          passants où est sa grand-mère, et il finit par le demander au personnage qui lui devait une histoire.
        </p>

        <BookHeading>Marché devant les flammes</BookHeading>
        <p>
          Jouez cette scène quand le groupe a déjà mis la pierre à l’abri. Syllandil a trouvé l’entrepôt vide. Il
          descend le quai, place ses quatre soldats devant la halle en feu et fait appeler les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent. Donnez-moi la pierre et mes soldats ouvriront cette porte avec
          vous. Mais décidez-vous, s’il vous plaît. Le toit ne tiendra plus très longtemps. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la pierre',
              suite: 'Syllandil tient parole. Ses soldats soulèvent la poutre avec le groupe et les quarante sortent vivants. Sa chaloupe finit au fond comme plus haut, et la pierre est fêlée.'
            },
            {
              quoi: 'Se battre devant la halle',
              suite: 'Il faut battre les cinq, puis dégager la porte avec le jet DD 15. La pierre reste intacte, et le groupe peut encore revenir à la porte du port.'
            },
            {
              quoi: 'S’en aller',
              suite: 'Syllandil attend, puis il comprend et fait ouvrir la porte. Il est tard. Vingt personnes sortent, et Odalie n’est pas parmi elles.'
            }
          ]}
        />
        <Autrement titre="Si Cassian est à la place de Syllandil">
          <p>
            « Bonjour. Je suis désolé qu’on se retrouve comme ça. Sans la pierre, on pend Tomas et Linneve avec moi.
            Donnez-la-moi, et on ira tous ensemble soulever cette poutre. » Le jet de Discours DD 14 marche ici aussi.
          </p>
        </Autrement>

        <BookHeading>Le cristal au cou du voleur</BookHeading>
        <p>
          Jouez ceci si le groupe a perdu au scénario 7 le petit fragment de l’Airain creux. Il doit le retrouver
          aujourd’hui, c’est la clé de la machine sur la lune. Le chef des voleurs le porte au cou, dans un étui de
          plomb. Ce cristal vibre près de la grosse pierre et l’a conduit à la bonne caisse.
        </p>
        <p>
          L’étui tombe pendant la bagarre, ou on le repêche avec la caisse. Si Cassian change de camp, il le rend de
          lui-même. Dans tous les autres cas, la chaîne a cassé sur le quai. Nilo ramasse l’étui et l’apporte au
          personnage qu’il aime bien.
        </p>
      </BookSection>

      <BookSection title="Dernier assaut avant l’orage">
        <p>
          Les deux heures sont presque passées, et presque toutes les familles sont à l’abri. Un officier du Thalmor
          traverse la charrette brûlée avec deux soldats. Il veut la porte. Si elle est déjà tombée, ou si tout le
          groupe était sur la digue pendant les vagues, passez directement à l’orage.
        </p>
        <Choix
          titre="Qui est encore à la porte"
          options={[
            {
              quoi: 'Se battre aux côtés de l’escouade',
              suite: 'Jouez un vrai combat. L’officier se retire à la moitié de sa Santé et la porte a tenu. Si les personnages perdent ou s’enfuient, elle tombe, et Olvar meurt en couvrant la retraite.'
            },
            {
              quoi: 'Laisser l’escouade seule',
              prix: '2 points de Moral',
              suite: 'S’il reste au moins 1 point, Dalia repousse l’officier. À 0, la porte tombe et Olvar meurt.'
            }
          ]}
        />
        <p>
          Puis l’orage éclate. La flotte s’éloigne de la côte. Si la porte a cédé, les soldats débarqués gardent le quai
          et ne vont pas plus loin. Ils laissent passer les habitants sans armes, comme Vaelion l’avait promis.
        </p>

        <BookHeading>Prisonniers dans la cale</BookHeading>
        <p>
          Si tout le groupe tombe au combat, le Thalmor le prend vivant pour l’interroger. Les personnages se réveillent
          attachés au fond d’un navire. Ça tangue de plus en plus fort.
        </p>
        <p>
          Laissez-les défaire leurs liens au moment où la coque heurte les rochers, au nord du port. La pierre et le
          fragment sont à bord. Ils s’échappent avec et rentrent à pied sous la pluie.
        </p>
        <p>
          La pierre est fêlée et chacun a perdu une partie de son équipement. À Anvil, l’escouade a subi le dernier
          assaut toute seule. Si personne n’avait ouvert la halle, vingt habitants sont morts, dont Odalie.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Trois sur la digue, quatre à l’entrepôt, deux au dernier assaut. Vise le personnage qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1 sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste loin, caché dans la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Se retire à la moitié de sa Santé. Syllandil et Cassian ont le même profil.' }
        ]}
      />

      <BookSection title="Veillée à la chapelle de Dibella">
        <p>
          Gardez une demi-heure pour cette scène. Le soir, on soigne les blessés dans la chapelle, juste derrière les
          remparts, et la pierre est là. Le groupe l’a apportée, ou des pêcheurs viennent de la poser dans une flaque.
        </p>
        <ALire>
          <p>
            La pluie tape si fort sur le toit qu’il faut hausser la voix. On a poussé les bancs et couché les blessés au
            milieu. Des femmes du quartier déchirent des draps. Un vieux pêcheur dort assis contre une colonne, sa pique
            encore dans la main.
          </p>
          <p>
            Dans un coin, il y a la caisse. Les bougeoirs tremblent quand on passe à côté. Des chevaux s’arrêtent
            dehors. Une femme aux cheveux gris entre, trempée. Elle regarde les blessés, un par un, puis elle vient vers
            vous.
          </p>
        </ALire>
        <p>
          Avant qu’elle parle, montrez Nilo. Il dort contre Odalie, et il se réveille juste assez pour réclamer la fin
          de l’histoire. Si elle est morte, il est assis tout seul à côté de la caisse. Laissez faire les joueurs.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> a vu le feu depuis Kvatch et marché toute
          la journée avec son régiment. Elle s’assoit sur la caisse.
        </p>
        <p>« Combien d’hommes avez-vous perdus, capitaine ? »</p>
        <p>
          « Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini de chercher. » S’il est mort, Dalia répond à sa
          place, et elle doit s’y reprendre à deux fois.
        </p>
        <p>
          Caeso tend à la légate un papier trouvé sur un officier mort. Le Thalmor y demande à ses hommes de rapporter
          de l’éthérium, des savants vivants et des tablettes des Dwemers, ce peuple d’ingénieurs disparu. Serena lit
          tout, puis elle montre la dernière ligne au groupe.
        </p>
        <p>
          « Lisez ça. “Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor.” Toute cette flotte est venue pour qu’on
          regarde ailleurs. Mes espions me parlent d’une machine énorme, là-bas. Et pendant qu’on se battait, cinq
          hommes sont allés droit à cette caisse. »
        </p>
        <p>
          Rappelez aux joueurs la liste d’achats de Fort Brisegrès. La légate pose la main sur le bois, qui vibre.
        </p>
        <p>
          « Ils veulent aller sur Masser, comme vous. Je ne sais pas ce qu’ils y cherchent, et je veux que vous y soyez
          avant eux. Partez à l’aube. Le Conseil va m’ordonner de vous reprendre cette pierre, et j’aimerais mieux que
          vous soyez déjà loin. »
        </p>
        <p>
          Elle pose une condition : Caeso part devant et s’installe au bastion, la forteresse du groupe. Il embauchera
          les ouvriers et lui écrira. Personne n’avait prévenu Caeso. Il demande d’une petite voix s’il y aura une
          chambre avec une fenêtre.
        </p>
        <Autrement titre="Si Serena était venue les arrêter">
          <p>
            Le groupe a refusé tous les alliés, ou il a donné une copie du journal à Vedran dans le dos de la légate.
            Elle connaît quand même le projet, elle a vu les plans du vaisseau au palais.
          </p>
          <p>
            « J’avais ceci pour vous. » Elle sort une feuille de sa cuirasse, la regarde et la replie. « Ce soir, j’ai
            plus besoin d’un navire que d’un procès. Mais je n’ai pas oublié. » Elle ne s’en servira pas. En revanche,
            leur alliance est finie, et son bonus aussi.
          </p>
        </Autrement>

        <BookHeading>Départ sous la pluie</BookHeading>
        <p>
          Olvar, s’il est vivant, vient s’asseoir avec le groupe. « Bon. Dites-moi ce qu’il y avait dans cette boîte. »
          Il écoute jusqu’au bout, puis il demande une plume et signe un ordre de mission de la Légion. Le papier
          donnera +2 au scénario 11, face à Hestor Valens, le gardien du dépôt de Vilverin.
        </p>
        <p>
          Si on leur a promis une place, Tomas et Linneve montent dans le chariot de Caeso. Tomas parle déjà au cocher.
          Cassian les regarde partir. Il reste à Anvil, où Dalia manque de bras.
        </p>
        <p>
          Laissez les joueurs dire au revoir à qui ils veulent. À l’aube, leur chariot passe la porte de l’est sous la
          pluie.
        </p>
        <p>
          Un dernier point pour vous seul. À Alinor, le Numidium est terminé. Le scénario 10 reprend trois jours plus
          tard, dans une auberge au bord d’un fleuve, quand le sol se met à trembler.
        </p>
      </BookSection>

      <BookSection title="Les cicatrices d’Anvil">
        <p>
          Cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée
          pendant la séance.
        </p>
        <Bilan
          lignes={[
            { fait: 'La pierre d’éthérium est intacte.', change: 'Elle servira de cœur au vaisseau, sans avarie.', quand: 'Scénario 11' },
            { fait: 'La pierre est fêlée.', change: 'Le vaisseau volera, avec une avarie.', quand: 'Scénario 11' },
            { fait: 'Le groupe a repris son fragment de l’Airain creux.', change: 'Il a de nouveau la clé de la machine sur Masser.', quand: 'Scénario 14' },
            { fait: 'Les quarante habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants, et tout le quartier en parle.', quand: 'Scénario 15' },
            { fait: 'Trente-six habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants. Quatre de leurs voisins sont morts à l’intérieur.', quand: 'Scénario 15' },
            { fait: 'Vingt habitants sont morts dans la halle.', change: 'Odalie est morte. Dalia s’occupe de Nilo, ou une voisine à défaut. Beaucoup de gens en veulent au groupe.', quand: 'Scénario 15' },
            { fait: 'La porte du port a tenu.', change: 'Anvil est libre et Olvar est vivant. Son ordre de mission donne +2 face à Hestor Valens.', quand: 'Scénario 11' },
            { fait: 'La porte du port est tombée.', change: 'Olvar est mort et le groupe n’a pas d’ordre de mission.', quand: 'Scénario 11' },
            { fait: 'Tomas et Linneve ont une place au bastion.', change: 'Ils y vivent, et Cassian reste un ami. Une dette du scénario 7 est payée.', quand: 'Scénarios 11 et 15' },
            { fait: 'Cassian a commandé les voleurs jusqu’au bout.', change: 'S’il a survécu, il s’enfuit avec ses compagnons. Le groupe ne le reverra pas.' },
            { fait: 'Serena a laissé partir la pierre.', change: 'Caeso vit au bastion. Il recrute les ouvriers et parle au nom de la légate.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a lu le papier de l’officier.', change: 'Il sait que la guerre sert à cacher une machine, près d’Alinor.', quand: 'Scénario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
