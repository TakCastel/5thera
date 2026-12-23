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
          en a une à Anvil, un port de l’ouest, enfermée dans l’entrepôt numéro 7. Les personnages sont venus la
          chercher, et ils attendent qu’on leur ouvre la porte.
        </p>
        <p>
          Le quatrième matin, la flotte des Hauts-Elfes attaque la ville. Les personnages aident les miliciens à tenir
          le port pendant que les familles s’enfuient. Au plus fort des combats, quarante habitants se retrouvent
          coincés dans un bâtiment en feu. Au même moment, des voleurs emportent la pierre vers la mer.
        </p>
        <p>
          Les joueurs devront choisir où courir. Leur groupe repartira avec la pierre de toute façon, intacte ou
          fêlée. Mais des gens qu’ils connaissent par leur prénom peuvent mourir ce jour-là.
        </p>
      </BookSection>

      <BookSection title="Un port au bord de la guerre">
        <p>
          La pierre appartenait au Thalmor, le parti qui gouverne les Hauts-Elfes. Il l’envoyait à Alinor, sa
          capitale, avec de faux papiers. Le mois dernier, la douane d’Anvil a saisi la caisse sans savoir ce qu’il y
          avait dedans. Le Thalmor sait où la reprendre : Tullus, un greffier du palais impérial, lui a vendu le
          numéro de l’entrepôt.
        </p>
        <p>
          Ce qui suit est pour vous seul. Le grand ennemi de la campagne, l’archimage{' '}
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, construit lui aussi un navire pour aller sur Masser, la lune rouge. S’il n’a pas cette pierre, il devra faire voler son navire avec sa propre magie, et il arrivera là-haut épuisé.
        </p>
        <p>
          Il veut aussi que l’Empire regarde ailleurs pendant qu’il finit le Numidium, son géant de métal. Sa flotte a
          déjà frappé les ports de Hauteroche, au nord-ouest, et la moitié de la Légion est partie les défendre. Anvil
          est presque seule.
        </p>
        <p>
          Regardez le plan. Un quai de deux cents pas suit le rivage, avec l’entrepôt numéro 7 tout au nord. Au sud,
          on trouve la halle aux filets, un grand hangar en bois, puis la porte du port. La plage commence juste
          derrière cette porte.
        </p>
        <p>
          En face du quai, une digue de pierre ferme le bassin. Les bateaux sortent par un passage étroit, la passe,
          tout près de l’entrepôt. À l’est, trois cents familles habitent le quartier du port, du mauvais côté des
          remparts.
        </p>
        <p>
          Pour défendre tout ça, il reste cinquante légionnaires et cent miliciens. Les miliciens sont des boulangers
          et des marins à qui on a donné une pique. Vingt d’entre eux gardent la porte du port, et on les appellera
          l’escouade.
        </p>
      </BookSection>

      <BookSection title="Trois jours devant l’entrepôt numéro 7">
        <p>
          Le groupe arrive après huit jours de route. Racontez vite ses trois journées d’attente, et jouez pour de bon
          la dernière soirée. Les joueurs auront plus envie de sauver ces gens demain s’ils ont mangé avec eux ce
          soir.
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
          Demandez aux joueurs quel papier ils lui tendent. Il vient de leur allié du scénario 8. La légate Serena a
          signé un sauf-conduit, le conseiller Daro un ordre scellé, et la mage Calara une réquisition. Vedran a écrit
          une plainte au nom de Morrowind. L’espionne Silene a fabriqué un très beau faux.
        </p>
        <p>
          Olvar range le papier dans sa poche. Il n’ouvrira rien sans l’accord de la légate Serena, et son secrétaire
          à elle doit arriver le quatrième matin avec la réponse. Un espion du Thalmor apprend la date en même temps
          que le groupe, et la flotte attaquera ce jour-là.
        </p>
        <Autrement titre="Si le groupe a refusé tous les alliés">
          <p>
            Le groupe est à Anvil sous un faux nom et sans papiers, alors Olvar l’envoie promener. Il lui reste à
            voler la caisse la nuit, ou à profiter du chaos de la bataille.
          </p>
        </Autrement>

        <BookHeading>Vieilles connaissances sur les quais</BookHeading>
        <p>
          Le premier soir, une femme pose son verre sur la table du groupe et s’assoit sans demander. La{' '}
          <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> gardait la salle des casiers à Fort Brisegrès, la nuit de l’évasion, avec deux blessés sur les bras. Ici, elle commande l’escouade de la porte.
        </p>
        <p>
          Si le groupe l’a aidée cette nuit-là, ses deux soldats sont vivants, et l’un d’eux vient d’avoir une fille.
          Sinon, l’un des deux est mort sur la route. Elle l’a enterré elle-même, et elle le raconte en regardant son
          verre.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est peut-être là, lui aussi. Au scénario 7, le Thalmor avait engagé ce mercenaire contre les personnages. S’ils se sont quittés en bons termes, le Thalmor le recherche à son tour. Il est à l’auberge et il cherche un bateau pour ses compagnons, Tomas et Linneve.
        </p>
        <p>
          « Pas pour moi. Pour eux. Tomas ne sait pas se cacher, il parle à tout le monde. Il paraît que vous avez une
          forteresse. Vous auriez deux lits ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Offrir une place aux compagnons de Cassian',
              suite: 'Demain, Cassian se battra avec l’escouade, et elle gagne 1 point de Moral (voir la règle plus bas). Si le groupe devait un service à Cassian depuis le scénario 7, c’est réglé.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il embarque ses gens dans la nuit et on ne le revoit plus.'
            }
          ]}
        />
        <Autrement titre="Si Cassian n’est pas un ami du groupe">
          <p>
            Si le groupe l’a humilié, Cassian est retourné travailler pour le Thalmor. Demain, il commandera les
            voleurs, et s’il échoue, on le pendra avec Tomas et Linneve. Ne le montrez pas ce soir. S’il est mort, ou
            si le groupe ne l’a jamais rencontré, il n’est pas à Anvil.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte pendant l’acte I">
          <p>
            Le caporal Tarn prend son rôle. C’est un pêcheur, milicien depuis un mois, et il n’a encore jamais vu de
            bataille.
          </p>
        </Autrement>

        <BookHeading>L’histoire promise à Nilo</BookHeading>
        <p>
          La veille de l’attaque, le groupe dîne à l’auberge, à deux rues du quai, avec la moitié du port. Demandez à
          chaque joueur ce que fait son personnage. L’un d’eux peut perdre aux dés contre les miliciens.
        </p>
        <p>
          La vieille Odalie répare les filets de tout le quartier et élève seule son petit-fils. Nilo a sept ans, il
          vient d’apprendre à compter et il compte tout. Depuis trois jours, il suit partout le plus grand des
          personnages. Ce soir, il s’est assis contre lui sur le banc.
        </p>
        <p>« Hier, tu as dit que tu me raconterais comment tu t’es échappé de la prison. »</p>
        <p>« Laisse-le manger », dit Odalie.</p>
        <p>« Mais il l’a dit. Il y avait combien de gardes ? »</p>
        <p>
          Laissez le joueur raconter l’évasion à sa façon, quelques minutes. Nilo s’endort avant la fin. Il réclamera
          la suite demain.
        </p>

        <BookHeading>Une carte sur un tonneau</BookHeading>
        <p>
          Plus tard, Olvar étale un plan du port sur un tonneau. Des pêcheurs ont vu des voiles au large. « Vous vous
          êtes déjà battus contre ces gens-là. Dites-moi ce que j’ai oublié. »
        </p>
        <p>
          Il a oublié deux choses. Une charrette de sel est coincée dans la porte du port, et un des battants ne ferme
          plus. Et presque personne ne surveille la digue, alors que de là on peut tirer sur tout le quai.
        </p>
        <p>
          Si un joueur trouve comment régler l’un des deux, Olvar y met des hommes cette nuit et l’escouade gagne 1 point de
          Moral.
        </p>

        <BookHeading>Cambriolage par une nuit sans lune</BookHeading>
        <p>
          Certains groupes n’attendront pas le matin. Deux légionnaires font le tour de l’entrepôt, et par moments ils
          sont tous les deux derrière. À l’intérieur, on reconnaît la bonne caisse à ses clous qui vibrent. Elle a la
          taille d’un tonnelet et se porte à deux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la pierre cette nuit',
              test: 'Crochetage DD 14',
              suite: 'Le groupe a la pierre. Demain, les voleurs du Thalmor trouveront l’entrepôt vide. Voir « Marché devant les flammes ».',
              rate: 'l’alerte est donnée. Les personnages filent sans être reconnus, mais la caisse reste là et Olvar double la garde.'
            },
            {
              quoi: 'Attendre le matin',
              suite: 'À l’aube, le secrétaire de Serena arrivera avec l’ordre d’ouvrir. La flotte ennemie aussi.'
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
            À vingt, vous trouvez qu’il y a beaucoup de pêcheurs ce matin. À vingt-cinq, vous levez la tête. Ces
            voiles sont trop hautes pour des barques. Odalie a posé son aiguille et prend le petit par la main. « Je
            n’ai pas fini », dit Nilo. Dans la ville, une cloche se met à sonner.
          </p>
        </ALire>
        <p>
          Les miliciens courent à leur poste. Et là, une voix d’homme sort de l’eau. On l’entend dans les seaux, dans
          les marmites et jusque dans le bénitier de la chapelle. Elle parle doucement, comme à table.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats auront pris votre port avant midi. Restez chez
          vous. Tous ceux qui poseront leurs armes seront encore en vie ce soir, je vous en donne ma parole. Le ciel
          n’attend pas les empires. »
        </p>
        <p>
          Les joueurs entendent leur grand ennemi pour la première fois. Aidez-les à le reconnaître : il avait signé
          l’ordre trouvé à Fort Brisegrès, et la lettre de Cassian finissait par la même phrase sur le ciel. Parler
          ainsi à toute une ville l’a épuisé, et il ne quittera pas son navire de la journée.
        </p>
        <p>
          Sur le quai, plus personne ne court. On vient de promettre la vie sauve à cent miliciens s’ils rentrent chez
          eux, et ils y pensent très fort.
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
              suite: 'Elle hurle sur les miliciens jusqu’à ce qu’ils retournent à leur poste. Ça marche aussi, mais le Moral ne bouge pas.'
            }
          ]}
        />
        <p>
          Un cavalier arrive, couvert de boue jusqu’à la ceinture. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>,
          le secrétaire de la légate, a chevauché toute la nuit avec l’ordre d’ouvrir l’entrepôt.
        </p>
        <p>
          « Ils ont attaqué Hauteroche il y a trois jours, dit-il à Olvar. La moitié de la Légion est là-bas. La
          légate est à Kvatch avec un régiment. Si vous allumez le feu d’alarme, elle viendra, mais il lui faut la
          journée. Vous n’aurez personne avant ce soir, capitaine. Je suis désolé. »
        </p>
      </BookSection>

      <BookSection title="Deux heures pour sauver le quartier">
        <p>
          Des chaloupes déposent les premiers soldats sur la plage. Pour entrer en ville, ils doivent passer par la
          porte du port, qui est étroite. Olvar explique qu’il lui faut deux heures pour mettre les familles derrière
          les remparts. Puis il regarde de l’autre côté du bassin et il s’arrête de parler.
        </p>
        <p>
          « Ils ont mis des balistes sur ma digue. Trois. » Les balistes lancent des traits gros comme des troncs, et
          elles visent la porte. « Je ne suis pas votre capitaine et je ne peux rien vous ordonner. Mais il me faut du
          monde ici, et il m’en faudrait là-bas. Vous voulez faire quoi ? »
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
              quoi: 'Se partager entre les deux',
              suite: 'Jouez une vague à la porte, puis une baliste sur la digue, et recommencez.'
            },
            {
              quoi: 'Vider l’entrepôt d’abord',
              prix: 'la première vague',
              suite: 'Caeso montre son ordre et Olvar jette la clé en jurant. Un groupe sans papiers doit forcer la serrure, Crochetage DD 14. La pierre est à l’abri, mais les personnages qui la portent manquent toute la première vague. Quand la halle prendra feu, jouez « Marché devant les flammes ».'
            }
          ]}
        />
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral dit combien de temps les vingt miliciens tiendront avant de s’enfuir. Il commence à 5. Ajoutez ou
            enlevez les points gagnés et perdus depuis hier soir. Suivez-le avec un dé, devant les joueurs.
          </p>
          <p>
            Chaque vague pose deux problèmes à la fois. Un personnage s’occupe du premier, un autre du second, et on
            peut s’Aider (+2). Le jet est toujours DD 14, avec la compétence qui colle à ce que le joueur décrit.
          </p>
          <p>
            <strong>Réussi.</strong> Le problème est réglé et le Moral ne bouge pas.
          </p>
          <p>
            <strong>Raté de moins de 5.</strong> Le problème est réglé aussi, mais le joueur choisit : 1d6 dégâts pour son personnage, ou 1 point de Moral en moins.
          </p>
          <p>
            <strong>Raté de 5 ou plus.</strong> Le problème n’est pas réglé et l’escouade perd 1 point de Moral.
          </p>
          <p>
            <strong>Personne ne s’en occupe.</strong> L’escouade perd 2 points de Moral. Prévenez les joueurs avant les jets.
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
          personnages, une pique tombe par terre. Josse, un milicien de seize ans, court vers la ville.
        </p>
        <Choix
          titre="Première vague"
          options={[
            {
              quoi: 'Arrêter le bélier',
              test: 'DD 14',
              suite: 'On tire sur les porteurs, ou on cale le battant avec une poutre. Les soldats finissent par lâcher le bélier et reculent.',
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
          sautent d’un bouclier à l’autre. La charrette de sel prend feu. On n’y voit plus rien, et un milicien vient
          de frapper son propre voisin.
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
              suite: 'On éteint la charrette, ou on crie plus fort que tout le monde pour dire à chacun où se mettre.',
              rate: 'les hommes frappent au hasard et l’un d’eux tombe. -1 Moral.'
            }
          ]}
        />
        <p>
          Entre deux vagues, montrez le reste du port. Un trait de baliste arrache une façade, qui s’écroule en
          travers de la rue du sud. Les dernières familles ne peuvent plus passer et font demi-tour vers le quai.
        </p>

        <BookHeading>Des silhouettes sur les toits</BookHeading>
        <p>
          Au bout d’une heure, des soldats grimpent sur les maisons qui touchent le mur. Ils veulent redescendre
          derrière l’escouade. De l’autre côté de la porte, Berthe, une milicienne blessée, est restée couchée sur le
          sable. Elle appelle ses camarades par leur prénom, et plusieurs sont prêts à sortir la chercher.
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
              suite: 'Elle rentre sur le dos d’un personnage. On peut aussi, avec le même jet, convaincre les autres de ne pas sortir. Ils obéissent, et Berthe finit par se taire.',
              rate: 'des soldats ennemis arrivent les premiers. -1 Moral.'
            }
          ]}
        />
        <p>
          Pendant ce temps, Odalie passe derrière les personnages en tenant Nilo par la manche. La rue est bouchée,
          alors ils se réfugient dans la halle aux filets avec leurs voisins, une quarantaine de personnes en tout.
          Puis l’ennemi recule, et l’escouade souffle enfin. Passez à la scène du feu.
        </p>

        <BookHeading>Expédition sur la digue</BookHeading>
        <p>
          La digue est une bande de pierre glissante, large de quelques pas. Les trois balistes y sont alignées, à
          trente pas l’une de l’autre, avec deux ou trois soldats chacune. Ils sont occupés à tirer et ne regardent
          que la porte.
        </p>
        <p>
          On peut y aller à pied par le côté du large, sur un banc d’algues que la marée a découvert. On peut aussi
          traverser le bassin couché au fond d’une barque, sous une bâche.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’approcher sans bruit',
              test: 'Furtivité DD 13, test de groupe',
              suite: 'Aucun soldat ne se retourne. +2 au premier jet contre une baliste.',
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
              suite: 'La réserve est entre les deux premières balistes, et les deux partent en morceaux. L’escouade gagne 2 points de Moral, mais l’alerte est donnée.',
              rate: 'l’huile brûle sans toucher les machines, et l’alerte est donnée.'
            }
          ]}
        />
        <p>
          Si l’alerte est donnée, trois soldats et un mage de bataille accourent de la plage. Le groupe peut les
          affronter pour finir le travail, ou plonger dans le bassin et rentrer à la nage, sans jet.
        </p>
        <Autrement titre="Si tout le groupe est sur la digue">
          <p>
            Ne jouez pas les vagues et oubliez le Moral. Si le groupe détruit au moins une baliste, Dalia tient la
            porte jusqu’au bout. Sinon, la porte tombe et Olvar meurt.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe refuse de se battre">
          <p>
            L’escouade perd 4 points de Moral par vague et la porte cède à la deuxième. Les personnages sont sur le
            quai quand la halle prend feu.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe quitte la ville avec la pierre">
          <p>
            La porte tombe, Olvar meurt et la moitié des gens de la halle aussi, dont Odalie. Le soir, les cinq
            voleurs du Thalmor rattrapent le groupe sur la route de l’est. Si les personnages gagnent, ils croisent le
            régiment de Serena, qui les ramène à Anvil pour la dernière scène. S’ils perdent, jouez « Prisonniers dans
            la cale ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le feu à la halle aux filets">
        <p>
          Lancez cette scène après la troisième vague, ou dès que la porte tombe. Les personnages partis sur la digue
          rentrent en barque et débarquent où ils veulent sur le quai. Si le groupe a déjà pris la pierre, lisez
          seulement le premier paragraphe et passez à « Marché devant les flammes ».
        </p>
        <ALire>
          <p>
            Un trait enflammé arrive de la mer, passe au-dessus de vous et tombe sur la halle aux filets. Il y a de la
            corde et du goudron là-dedans, et le toit s’allume d’un bout à l’autre. La grande porte bouge un peu, puis
            se bloque. On frappe derrière. Quelqu’un appelle.
          </p>
          <p>
            Tout au nord du quai, des hommes en armure dorée sortent de l’entrepôt numéro 7. Quatre d’entre eux
            portent une caisse. Ils vont vers une chaloupe et ils ne se pressent pas.
          </p>
        </ALire>
        <p>
          Quarante personnes sont enfermées au sud. Un voisin crie qu’Odalie et Nilo sont dedans. La pierre s’en va au
          nord. Si la porte du port est tombée, les soldats qui la tiennent laissent les gens approcher du feu.
          Laissez les joueurs se disputer une minute, puis demandez à chacun où il court.
        </p>
        <p>
          Le chef des voleurs s’appelle <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>. Ce vieil inquisiteur aux
          manières de professeur présidait la réunion secrète du scénario 4, et il sait reconnaître l’éthérium. Si Cassian est retourné travailler pour le Thalmor, c’est lui qui commande à la place de Syllandil. Si Syllandil est mort, prenez un officier.
        </p>
        <Choix
          titre="Les gens ou la pierre"
          options={[
            {
              quoi: 'Courir à la halle',
              suite: 'Les voleurs ont le temps d’embarquer la pierre. Jouez « Sauvetage dans la halle en feu ».'
            },
            {
              quoi: 'Courir à l’entrepôt',
              suite: 'On arrive avant que la caisse soit à bord. Jouez « Mêlée autour de la caisse volée ». À la halle, les derniers hommes d’Olvar ne sauvent que vingt personnes sur quarante. Nilo est vivant, mais Odalie est morte.'
            },
            {
              quoi: 'Se séparer',
              suite: 'Le groupe peut tout sauver, ou tout rater. Jouez un tour de combat au nord, le jet de la porte au sud, puis la suite du combat.'
            }
          ]}
        />

        <BookHeading>Sauvetage dans la halle en feu</BookHeading>
        <p>
          À l’intérieur, une poutre est tombée en travers de la porte. Des doigts passent par la fente, puis de la
          fumée.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dégager la porte',
              test: 'Athlétisme ou Altération DD 15',
              suite: 'Les quarante sortent en toussant. Nilo se plante sur le quai et les compte un par un. Un jet raté de moins de 5 les sauve tous aussi, mais un morceau de toit tombe sur le personnage à la porte, 1d8 dégâts.',
              rate: 'le personnage reçoit aussi 1d8 dégâts, et la porte s’ouvre trop tard pour quatre personnes. Nilo s’arrête de compter à trente-six.'
            },
            {
              quoi: 'Couler la chaloupe depuis le quai',
              test: 'Archerie, Destruction ou Athlétisme DD 14',
              prix: 'pas de retour à la porte du port',
              suite: 'Un personnage remonte tout le quai en courant et coule la chaloupe dans l’eau calme du port. On repêche la caisse dans la journée, et la pierre est intacte.',
              rate: 'la chaloupe s’éloigne avec la pierre, et des soldats ennemis tirent sur le personnage, 1d6 dégâts.'
            }
          ]}
        />
        <p>
          Si personne ne coule la chaloupe, l’orage s’en charge juste après le dernier assaut. Une vague la retourne
          dans la passe, et des pêcheurs retrouvent la caisse à la nuit contre les rochers du nord. Cette fois, le
          choc a fêlé la pierre, et le vaisseau aura une avarie au scénario 11.
        </p>

        <BookHeading>Mêlée autour de la caisse volée</BookHeading>
        <p>
          Le groupe affronte quatre soldats et leur chef. Ils veulent partir avec la caisse et ne cherchent pas à
          tuer. Quand deux soldats sont hors de combat, ou quand le chef a perdu la moitié de sa Santé, les voleurs
          sautent dans la chaloupe et abandonnent la pierre, intacte.
        </p>
        <p>
          L’entrepôt est loin de la porte du port. Les personnages qui se battent ici ne seront pas revenus pour le
          dernier assaut.
        </p>
        <Autrement titre="Si Cassian commande les voleurs">
          <p>
            On peut lui parler. Si le groupe promet d’abriter ses compagnons Tomas et Linneve et réussit un jet de
            Discours DD 14, Cassian baisse son épée, puis il se retourne contre les quatre soldats. Sinon, il s’excuse
            et il attaque.
          </p>
        </Autrement>
        <Autrement titre="Si les voleurs gagnent, ou si personne ne bouge">
          <p>
            La chaloupe part, puis l’orage la retourne dans la passe et la pierre se fêle. Si personne n’est allé
            aider à la halle, vingt personnes y meurent, dont Odalie.
          </p>
        </Autrement>
        <p>
          Ne faites pas la leçon à un groupe qui a choisi la pierre. Montrez Nilo sur le quai. Il demande à tous les
          passants où est sa grand-mère. Il finit par le demander au personnage qui lui racontait l’évasion hier soir.
        </p>

        <BookHeading>Marché devant les flammes</BookHeading>
        <p>
          Jouez cette scène si le groupe a mis la pierre à l’abri avant l’incendie. Syllandil a trouvé l’entrepôt
          vide. Il descend le quai, place ses quatre soldats devant la halle en feu et fait appeler les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent. Donnez-moi la pierre et mes soldats ouvriront cette porte avec
          vous. Mais décidez-vous, s’il vous plaît. Le toit ne tiendra plus très longtemps. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la pierre',
              suite: 'Syllandil tient parole. Ses soldats soulèvent la poutre avec le groupe et les quarante sortent vivants. Il embarque la pierre, mais l’orage retourne sa chaloupe dans la passe. Des pêcheurs rapportent la pierre le soir, fêlée.'
            },
            {
              quoi: 'Se battre devant la halle',
              suite: 'Il faut battre les cinq, puis dégager la porte avec le jet DD 15. La pierre reste intacte, et le groupe peut encore revenir à la porte du port.'
            },
            {
              quoi: 'S’en aller',
              suite: 'Syllandil attend, puis il comprend que personne ne viendra et fait ouvrir la porte. Il a trop attendu. Vingt personnes sortent, et Odalie n’est pas parmi elles.'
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
          Cette scène ne sert que si le groupe a perdu au scénario 7 le fragment, ce petit cristal trouvé dans
          l’Airain creux. Il doit le retrouver, car c’est la clé de la machine sur la lune.
        </p>
        <p>
          Le chef des voleurs le porte au cou, dans un étui de plomb. Le fragment vibre près de la grosse pierre et l’a guidé vers la bonne
          caisse.
        </p>
        <p>
          L’étui tombe pendant la bagarre, ou on le repêche avec la caisse. Si Cassian change de camp, il le rend de
          lui-même. Dans tous les autres cas, la chaîne s’est cassée sur le quai. Nilo a ramassé l’étui, et il
          l’apporte au personnage qu’il aime bien.
        </p>
      </BookSection>

      <BookSection title="Dernier assaut avant l’orage">
        <p>
          Les deux heures sont presque passées, et presque toutes les familles sont à l’abri. Un officier du Thalmor
          enjambe les restes de la charrette avec deux soldats. Il tente une dernière fois de prendre la porte. Si
          elle est déjà tombée, ou si tout le groupe était sur la digue pendant les vagues, passez directement à
          l’orage.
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
              suite: 'S’il reste au moins 1 point de Moral, Dalia repousse l’officier. À 0, la porte tombe et Olvar meurt.'
            }
          ]}
        />
        <p>
          Puis l’orage éclate, et la flotte doit s’éloigner de la côte. Si la porte a cédé, les soldats débarqués
          gardent le quai et ne vont pas plus loin. Ils laissent passer les habitants sans armes, comme Vaelion
          l’avait promis.
        </p>

        <BookHeading>Prisonniers dans la cale</BookHeading>
        <p>
          Si tout le groupe tombe au combat, le Thalmor le prend vivant pour l’interroger. Les personnages se
          réveillent attachés au fond d’un navire qui tangue de plus en plus fort.
        </p>
        <p>
          Laissez-les défaire leurs liens au moment où la coque heurte les rochers, au nord du port. La pierre et le
          fragment sont à bord. Le groupe les emporte et rentre à pied sous la pluie.
        </p>
        <p>
          La pierre est fêlée et chacun a perdu une partie de son équipement. À Anvil, l’escouade a subi le dernier
          assaut toute seule, voir « Laisser l’escouade seule ». Si le groupe n’avait pas ouvert la halle, vingt
          habitants sont morts, dont Odalie.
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
          remparts. La caisse avec la pierre est là aussi. Le groupe l’a apportée, ou des pêcheurs viennent de la
          poser par terre, encore ruisselante.
        </p>
        <ALire>
          <p>
            La pluie tape si fort sur le toit qu’il faut hausser la voix. On a poussé les bancs et couché les blessés
            au milieu. Des femmes du quartier déchirent des draps. Un vieux pêcheur dort assis contre une colonne, sa
            pique encore dans la main.
          </p>
          <p>
            Dans un coin, il y a la caisse. Les bougeoirs tremblent quand on passe à côté. Des chevaux s’arrêtent
            dehors. Une femme aux cheveux gris entre, trempée. Elle regarde les blessés, un par un, puis elle vient
            vers vous.
          </p>
        </ALire>
        <p>
          Avant qu’elle parle, montrez Nilo. Il dort contre Odalie, et il se réveille juste assez pour réclamer la fin
          de l’histoire. Si sa grand-mère est morte, il est assis tout seul à côté de la caisse. Laissez faire les
          joueurs.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> a vu le feu d’alarme depuis Kvatch et a marché toute la journée avec son régiment. Elle s’assoit sur la caisse.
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
          Rappelez aux joueurs la liste d’achats du dossier de Fort Brisegrès. Toutes ces pièces de machines partaient
          déjà pour Alinor. La légate pose la main sur la caisse, qui vibre.
        </p>
        <p>
          « Ils veulent aller sur Masser, comme vous. Je ne sais pas ce qu’ils y cherchent, et je veux que vous y
          soyez avant eux. Partez à l’aube. Le Conseil va m’ordonner de vous reprendre cette pierre, et j’aimerais
          mieux que vous soyez déjà loin. »
        </p>
        <p>
          Elle pose une condition : Caeso part devant et s’installe au bastion, la forteresse du groupe. Il embauchera
          les ouvriers et lui écrira. Personne n’avait prévenu Caeso. Il demande d’une petite voix s’il y aura une
          chambre avec une fenêtre.
        </p>
        <Autrement titre="Si Serena était venue les arrêter">
          <p>
            Au scénario 8, le groupe a refusé tous les alliés, ou il a donné une copie du journal des Dwemers à Vedran
            dans le dos de la légate. Elle sait quand même ce qu’ils préparent, elle a vu les plans du vaisseau au
            palais.
          </p>
          <p>
            « J’avais ceci pour vous. » Elle sort une feuille de sa cuirasse, la regarde et la replie. « Ce soir, j’ai
            plus besoin d’un navire que d’un procès. Mais je n’ai pas oublié. » C’est un ordre d’arrestation, et elle
            ne s’en servira pas. Mais si elle était leur alliée, elle ne l’est plus, et sa signature n’aidera personne
            au scénario 11.
          </p>
        </Autrement>

        <BookHeading>Départ sous la pluie</BookHeading>
        <p>
          Olvar, s’il est vivant, vient s’asseoir avec le groupe. « Bon. Dites-moi ce qu’il y avait dans cette boîte.
          » Il écoute jusqu’au bout, puis il demande une plume et signe un ordre de mission de la Légion. Au scénario
          11, ce papier donnera +2 pour convaincre Hestor Valens, le gardien du dépôt de Vilverin.
        </p>
        <p>
          Si le groupe leur a promis une place, Tomas et Linneve, les compagnons de Cassian, montent dans le chariot
          de Caeso. Tomas parle déjà au cocher. Cassian les regarde partir. Il reste à Anvil, où Dalia manque de bras.
        </p>
        <p>
          Laissez les joueurs dire au revoir à qui ils veulent. À l’aube, leur chariot passe la porte de l’est sous la
          pluie.
        </p>
        <p>
          Gardez le reste pour vous. À Alinor, le Numidium est terminé. Le scénario 10 reprend trois jours plus tard,
          dans une auberge au bord d’un fleuve, quand le sol se met à trembler.
        </p>
      </BookSection>

      <BookSection title="Les cicatrices d’Anvil">
        <p>
          Cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1 dans une compétence qu’il a
          utilisée pendant la séance.
        </p>
        <Bilan
          lignes={[
            { fait: 'La pierre d’éthérium est intacte.', change: 'Elle servira de cœur au vaisseau, sans avarie.', quand: 'Scénario 11' },
            { fait: 'La pierre est fêlée.', change: 'Le vaisseau volera, avec une avarie.', quand: 'Scénario 11' },
            { fait: 'Le groupe a repris son fragment de l’Airain creux.', change: 'Il a de nouveau la clé de la machine sur Masser.', quand: 'Scénario 14' },
            { fait: 'Les quarante habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants, et tout le quartier en parle.', quand: 'Scénario 15' },
            { fait: 'Trente-six habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants. Quatre de leurs voisins sont morts à l’intérieur.', quand: 'Scénario 15' },
            { fait: 'Vingt habitants sont morts dans la halle.', change: 'Odalie est morte. Dalia s’occupe de Nilo, ou une voisine si Dalia est morte. Beaucoup de gens du port en veulent au groupe.', quand: 'Scénario 15' },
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
