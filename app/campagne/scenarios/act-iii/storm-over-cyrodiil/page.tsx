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

export const metadata: Metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages font construire un navire volant pour aller sur la lune. Pour qu’il vole, il leur faut une grosse pierre d’éthérium. L’éthérium est un cristal bleu, très rare et plein d’énergie. Ils ont appris qu’il y en avait une à Anvil, un port de l’ouest, enfermée dans un entrepôt de la douane. Ils sont donc venus la chercher.
        </p>
        <p>
          On les fait attendre trois jours devant la porte de l’entrepôt. Le quatrième matin, la flotte des Hauts-Elfes attaque la ville. Les personnages aident les habitants à défendre le port, le temps que les familles se mettent à l’abri.
        </p>
        <p>
          Au milieu de la bataille, deux choses arrivent en même temps. Quarante habitants se retrouvent enfermés dans un bâtiment en feu, et des voleurs emportent la pierre vers la mer. Les joueurs vont devoir choisir où courir.
        </p>
        <p>
          Quoi qu’ils fassent, ils repartiront avec la pierre, en bon état ou fêlée. Vous n’avez donc pas à craindre que l’aventure s’arrête là. Par contre, des gens qu’ils connaissent par leur prénom peuvent mourir ce jour-là.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La pierre appartenait au Thalmor. C’est le parti qui gouverne les Hauts-Elfes, et c’est l’ennemi du groupe depuis le début de la campagne. Le mois dernier, il a voulu l’envoyer par bateau à Alinor, sa capitale, avec de faux papiers. La douane d’Anvil a trouvé les papiers bizarres et elle a gardé la caisse, sans savoir ce qu’il y avait dedans.
        </p>
        <p>
          Le Thalmor veut la récupérer, et il sait où elle est. Un greffier du palais impérial, qui lui vendait des renseignements, lui a donné le numéro de l’entrepôt. C’est le numéro 7.
        </p>
        <p>
          Celui qui a besoin de cette pierre s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un très vieux mage haut-elfe, et le grand ennemi de la campagne. Il a lui aussi un navire volant et il veut aller sur Masser, la grande lune rouge. Sans la pierre, il sera obligé de porter son navire avec sa propre magie, et il arrivera là-haut épuisé. En prenant la pierre, les joueurs l’affaiblissent donc pour la bataille finale.
        </p>
        <p>
          Vaelion a une deuxième raison d’attaquer. Il finit en ce moment de construire le Numidium, un géant de métal capable d’écraser une ville, et il ne veut pas que l’Empire s’en aperçoive. Alors il l’occupe ailleurs. Trois jours avant Anvil, sa flotte a frappé les ports de Hauteroche, une province du nord-ouest. La moitié de la Légion, l’armée de l’Empire, est partie les défendre, et il ne reste presque personne pour protéger Anvil.
        </p>
      </BookSection>

      <BookSection title="À quoi ressemble le port d’Anvil">
        <p>
          Prenez deux minutes pour bien vous représenter l’endroit, parce que les joueurs vont courir partout. Le port est bordé par un long quai de pierre, qui fait deux cents pas du nord au sud. L’entrepôt numéro 7 est tout au nord. Tout au sud, il y a la halle aux filets, un grand hangar en bois où les pêcheurs rangent leurs cordages.
        </p>
        <p>
          Juste après la halle, un petit mur ferme le port, avec une seule porte, au bout du quai. C’est la porte du port. De l’autre côté commence la plage, et c’est là que l’ennemi va débarquer.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          En face du quai, de l’autre côté de l’eau, il y a une digue. C’est une longue bande de pierre qui protège les bateaux des vagues. Entre la digue et le quai, l’eau est calme, et on appelle cette partie le bassin. Pour sortir en mer, les bateaux passent par une ouverture étroite au bout de la digue, tout près de l’entrepôt. Les marins l’appellent la passe.
        </p>
        <p>
          Derrière le quai se trouve le quartier du port, où habitent trois cents familles. La ville a de solides remparts, mais ce quartier a été construit devant. Si l’ennemi passe la porte du port, rien ne protège plus ces familles.
        </p>
        <p>
          Pour défendre tout ça, il y a cinquante légionnaires et cent miliciens. Les miliciens sont des boulangers et des marins à qui on a donné une pique. Vingt d’entre eux gardent la porte du port. Dans la suite, on les appelle l’escouade.
        </p>
      </BookSection>

      <BookSection title="Trois jours d’attente avant la bataille">
        <p>
          Le groupe arrive à Anvil après huit jours de route. Racontez rapidement les trois journées d’attente, puis jouez en détail la dernière soirée. Elle est importante : les joueurs auront plus envie de sauver ces gens demain s’ils ont mangé avec eux ce soir.
        </p>

        <BookHeading>Le capitaine refuse d’ouvrir l’entrepôt</BookHeading>
        <p>
          Le port est commandé par le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, un homme de cinquante ans qui porte un manteau de pêcheur par-dessus sa cuirasse et qui dort trois heures par nuit. Ses chefs lui ont ordonné de protéger l’entrepôt numéro 7 avant tout le reste, même avant les habitants. Ils ne lui ont pas dit pourquoi, et il est furieux.
        </p>
        <p>
          « J’ai trois cents familles dans ce quartier et on me fait garder une boîte. Je ne sais pas ce qu’il y a dedans. Ne me le dites pas, je serais capable de la jeter à l’eau. »
        </p>
        <p>
          Le groupe a normalement un papier pour se faire ouvrir l’entrepôt. C’est l’allié qu’il a choisi au scénario 8 qui le lui a donné, et le papier change selon la personne. La légate Serena, qui commande la Légion, a signé un sauf-conduit. Le conseiller Daro a fait un ordre scellé, et la mage Calara une réquisition. Vedran, l’envoyé de Morrowind, a écrit une plainte officielle. L’espionne Silene a fabriqué un très beau faux. Demandez aux joueurs lequel ils tendent à Olvar.
        </p>
        <p>
          Olvar lit le papier et le met dans sa poche. La caisse est arrivée ici avec de faux papiers, alors il a la consigne de ne l’ouvrir pour personne sans un ordre de la légate Serena. Elle fait le tour des forts de l’ouest, et son secrétaire, Caeso, est parti la chercher pour qu’elle signe. Il ne devrait plus tarder.
        </p>
        <p>
          Les joueurs vont essayer de le convaincre d’ouvrir tout de suite. Ne demandez pas de jet. Si Olvar désobéit, on l’enferme, et le port n’a plus de capitaine. Il n’y a que deux solutions, attendre ou voler la caisse.
        </p>
        <Autrement titre="Si le groupe a refusé tous les alliés au scénario 8">
          <p>
            Les personnages sont à Anvil sous un faux nom et ils n’ont aucun papier, donc Olvar les envoie promener. Ils peuvent essayer de voler la caisse pendant la nuit, ou attendre une occasion. Ils ne le savent pas encore, mais la bataille en sera une.
          </p>
        </Autrement>

        <BookHeading>Dalia et Cassian sont en ville</BookHeading>
        <p>
          Le premier soir, à l’auberge, une femme pose son verre sur la table du groupe et s’assoit sans demander. C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Les joueurs l’ont rencontrée au tout début de la campagne, dans la prison d’où ils se sont évadés. Elle protégeait deux de ses soldats, blessés, pendant que le fort brûlait. Depuis, la Légion l’a envoyée ici, et c’est elle qui commande l’escouade de la porte.
        </p>
        <p>
          Si le groupe l’avait aidée à porter ses blessés, ils sont vivants tous les deux, et l’un d’eux vient d’avoir une fille. Si le groupe ne l’avait pas aidée, l’un des deux est mort sur la route. Elle l’a enterré elle-même, et elle le raconte en regardant son verre.
        </p>
        <p>
          Il y a peut-être une deuxième connaissance à l’auberge, <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Ce capitaine mercenaire avait été payé par le Thalmor, au scénario 7, pour prendre aux personnages ce qu’ils avaient trouvé dans une ruine. S’ils se sont quittés en bons termes, il est là ce soir. Le Thalmor ne lui a pas pardonné et le recherche. Il voudrait mettre à l’abri ses deux compagnons, Tomas et Linneve.
        </p>
        <p>
          « Ce n’est pas pour moi que je demande, c’est pour eux. Tomas ne sait pas se cacher, il parle à tout le monde. Il paraît que vous avez une forteresse. Vous auriez deux lits ? »
        </p>
        <p>
          La forteresse dont il parle, c’est le bastion. Le groupe y vit et y construit son navire.
        </p>
        <Choix
          options={[
            {
              quoi: 'Offrir une place aux compagnons de Cassian',
              suite: 'Cassian est soulagé, et demain il se battra à côté de l’escouade. Elle gagne 1 point de Moral, une règle expliquée un peu plus bas. Si le groupe devait un service à Cassian depuis le scénario 7, il ne lui doit plus rien.'
            },
            {
              quoi: 'Refuser',
              suite: 'Cassian trouve un bateau et fait partir ses compagnons dans la nuit. Il s’en va avec eux, et on ne le revoit plus.'
            }
          ]}
        />
        <Autrement titre="Si Cassian n’est pas un ami du groupe">
          <p>
            Au scénario 7, le groupe a peut-être battu Cassian et lui a pris ses armes et ses mules, ou bien il a tué un de ses compagnons qui se rendait. Dans ce cas, Cassian est retourné travailler pour le Thalmor, parce que personne d’autre n’engage une troupe sans armes. On lui a promis que s’il échouait encore, il serait pendu avec Tomas et Linneve. C’est lui qui commandera les voleurs demain. Ses deux compagnons se cachent en ville et l’attendent. Ne montrez personne ce soir.
          </p>
          <p>
            Si Cassian est mort, ou si le groupe ne l’a jamais rencontré, il n’est pas à Anvil.
          </p>
        </Autrement>
        <Autrement titre="Si Tomas ou Linneve est mort au scénario 7">
          <p>
            Cassian parle seulement de celui qui reste, et il ne demande qu’un lit. Dans tout le chapitre, oubliez le nom de l’autre. Le reste se joue pareil.
          </p>
          <p>
            Si les deux sont morts, Cassian n’a plus personne à protéger et il ne vient pas à Anvil. C’est Syllandil, un inquisiteur du Thalmor présenté plus bas, qui commandera les voleurs.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte pendant l’acte I">
          <p>
            Le caporal Tarn commande l’escouade à sa place. C’est un pêcheur, milicien depuis un mois, et il n’a encore jamais vu de bataille. Dans la suite du chapitre, remplacez Dalia par lui.
          </p>
        </Autrement>

        <BookHeading>Nilo veut entendre l’histoire de l’évasion</BookHeading>
        <p>
          Nous voilà au troisième soir, la veille de l’attaque. Le groupe dîne à l’auberge, à deux rues du quai, avec la moitié du port. Demandez à chaque joueur ce que fait son personnage. L’un d’eux peut par exemple perdre aux dés contre les miliciens.
        </p>
        <p>
          Présentez ensuite Odalie et Nilo, parce que ce sont eux que les joueurs voudront sauver demain. Odalie est une vieille dame qui répare les filets de tout le quartier. Elle élève seule son petit-fils, Nilo. Il a sept ans, il vient d’apprendre à compter, et il compte tout ce qu’il voit. Depuis trois jours, il suit partout le plus grand des personnages. Ce soir, il s’est assis contre lui sur le banc.
        </p>
        <p>« Hier, tu as dit que tu me raconterais comment tu t’es échappé de la prison. »</p>
        <p>« Laisse-le manger », dit Odalie.</p>
        <p>« Mais il l’a dit. Il y avait combien de gardes ? »</p>
        <p>
          Laissez le joueur raconter l’évasion à sa façon, pendant quelques minutes. Nilo s’endort avant la fin. Demain soir, il réclamera la suite.
        </p>

        <BookHeading>Olvar demande des conseils</BookHeading>
        <p>
          Plus tard dans la soirée, Olvar étale un plan du port sur un tonneau et appelle les personnages. Des pêcheurs ont vu des voiles au large, et il est inquiet.
        </p>
        <p>
          « Vous vous êtes déjà battus contre ces gens-là. Dites-moi ce que j’ai oublié. »
        </p>
        <p>
          Il a oublié deux choses. D’abord, une charrette de sel est coincée dans la porte du port, et un des deux battants ne ferme plus. Ensuite, presque personne ne surveille la digue, alors que de là-bas on peut tirer sur tout le quai.
        </p>
        <p>
          Montrez le plan aux joueurs et laissez-les chercher. S’ils trouvent une bonne idée pour la porte ou pour la digue, Olvar y met des hommes cette nuit, et l’escouade gagne 1 point de Moral. Elle n’en gagne qu’un seul, même s’ils trouvent les deux.
        </p>
        <p>
          Ils voudront peut-être mettre les familles à l’abri dès ce soir. Olvar envoie quelqu’un frapper aux portes. Les gens répondent qu’on voit des voiles au large toutes les semaines, et ils retournent se coucher.
        </p>

        <BookHeading>Voler la pierre pendant la nuit</BookHeading>
        <p>
          Certains groupes n’auront pas envie d’attendre le matin. Deux légionnaires font le tour de l’entrepôt, et par moments ils sont tous les deux derrière. C’est là qu’il faut y aller.
        </p>
        <p>
          À l’intérieur, il y a des dizaines de caisses. On reconnaît la bonne parce que l’éthérium fait vibrer le métal autour de lui, et que ses clous tremblent. Elle a la taille d’un tonnelet et il faut être deux pour la porter.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la pierre cette nuit',
              test: 'Crochetage DD 14',
              suite: 'Le groupe a la pierre et la cache où il veut. Olvar ne s’en apercevra pas avant la bataille. Demain, les voleurs du Thalmor trouveront l’entrepôt vide, et leur chef viendra négocier. Quand la halle prendra feu, vous jouerez « Syllandil propose un échange ».',
              rate: 'un garde donne l’alerte. Les personnages s’enfuient sans être reconnus, mais la caisse reste là et Olvar double la garde.'
            },
            {
              quoi: 'Attendre le matin',
              suite: 'À l’aube, Caeso, le secrétaire de Serena, arrivera avec l’ordre d’ouvrir. La flotte ennemie arrivera aussi.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La flotte des Hauts-Elfes arrive">
        <p>
          C’est le quatrième matin. Les personnages prennent leur petit déjeuner sur le quai, avec Odalie et Nilo à côté d’eux. Lisez ce texte sans vous presser.
        </p>
        <ALire>
          <p>
            Le jour se lève et vous mangez du pain chaud sur les marches du quai. Odalie est déjà là, un filet sur les genoux. Une brume rose traîne sur la mer. Nilo compte les bateaux. Il en est à douze.
          </p>
          <p>
            À vingt, vous trouvez qu’il y a beaucoup de pêcheurs ce matin. À vingt-cinq, vous levez la tête. Ces voiles sont trop hautes pour des barques. Odalie a posé son aiguille et prend le petit par la main. « Je n’ai pas fini », dit Nilo. Dans la ville, une cloche se met à sonner.
          </p>
        </ALire>

        <BookHeading>Vaelion Sul parle à toute la ville</BookHeading>
        <p>
          Les miliciens courent à leur poste. À ce moment-là, une voix d’homme sort de l’eau. C’est de la magie. On l’entend dans les seaux, dans les marmites et jusque dans le bénitier de la chapelle. L’homme parle doucement, comme s’il était assis à table avec vous.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats auront pris votre port avant midi. Restez chez vous. Tous ceux qui poseront leurs armes seront encore en vie ce soir, je vous en donne ma parole. Le ciel n’attend pas les empires. »
        </p>
        <p>
          C’est la première fois que les joueurs entendent leur grand ennemi, alors aidez-les à le reconnaître. Son nom était au bas de l’ordre qu’ils ont pu trouver au scénario 1, dans la prison. Et sa dernière phrase, sur le ciel et les empires, terminait la lettre que Cassian avait reçue du Thalmor au scénario 7.
        </p>
        <p>
          Vaelion est à bord d’un des navires. Si les joueurs veulent aller le chercher, il y a vingt-cinq navires au large et personne ne sait lequel est le sien. Il s’est épuisé en parlant à toute une ville, et il ne se montrera pas de la journée.
        </p>
        <p>
          Sur le quai, plus personne ne court. Cent miliciens viennent d’entendre qu’ils auront la vie sauve s’ils rentrent chez eux, et ils y pensent très fort.
        </p>
        <Choix
          options={[
            {
              quoi: 'Répondre à Vaelion devant tout le monde',
              test: 'Discours DD 13',
              suite: 'Demandez au joueur ce qu’il crie. Les hommes l’écoutent et ramassent leurs piques. L’escouade gagne 1 point de Moral, et on répétera cette réponse dans les tavernes.',
              rate: 'une dizaine d’hommes s’en vont, dont trois de l’escouade. Elle perd 1 point de Moral.'
            },
            {
              quoi: 'Laisser faire Dalia',
              suite: 'Elle hurle sur les miliciens jusqu’à ce qu’ils retournent à leur poste. Ça marche, mais ils n’ont pas plus de courage qu’avant. Le Moral ne bouge pas.'
            }
          ]}
        />

        <BookHeading>Caeso apporte l’ordre d’ouvrir</BookHeading>
        <p>
          Un cavalier arrive, couvert de boue jusqu’à la ceinture. C’est <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, celui qu’on attendait. Les joueurs le connaissent, il les a reçus au palais au scénario 8. Il a fini par trouver la légate dans la ville de Kvatch, et elle a signé. Mais elle venait de recevoir de mauvaises nouvelles, alors Caeso a chevauché toute la nuit pour prévenir Olvar.
        </p>
        <p>
          « Ils ont attaqué Hauteroche il y a trois jours. La moitié de la Légion est là-bas. La légate est à Kvatch avec un régiment. Si vous allumez le feu d’alarme, elle viendra, mais il lui faut la journée. Vous n’aurez personne avant ce soir, capitaine. Je suis désolé. »
        </p>
        <p>
          Olvar fait allumer le feu. Il va falloir tenir toute la journée sans aide.
        </p>
        <Autrement titre="Si le groupe n’a aucun allié">
          <p>
            Personne n’a demandé d’ordre pour lui. Caeso apporte seulement les mauvaises nouvelles, et l’entrepôt reste fermé.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Deux heures pour sauver les familles">
        <p>
          Des chaloupes déposent les premiers soldats ennemis sur la plage. Pour entrer dans le quartier, ils doivent passer par la porte du port, qui est étroite. C’est une chance, parce que vingt miliciens peuvent la défendre.
        </p>
        <p>
          Olvar explique son plan aux personnages. Il lui faut deux heures pour emmener les trois cents familles derrière les remparts. Pendant ces deux heures, la porte doit tenir. Puis il regarde de l’autre côté du bassin et il s’arrête de parler.
        </p>
        <p>
          « Ils ont mis des balistes sur ma digue. Trois. »
        </p>
        <p>
          Une baliste est une énorme arbalète posée sur un socle, qui lance des traits gros comme des troncs. Des soldats ennemis ont débarqué sur la digue pendant que tout le monde regardait la plage. Si Olvar y avait envoyé des hommes pendant la nuit, ils n’étaient que dix et ils rentrent à la nage. Leurs balistes visent la porte du port. Si personne ne va les détruire, l’escouade peut tenir quand même. Mais chaque baliste en moins lui redonne du courage.
        </p>
        <p>
          « Je ne suis pas votre capitaine et je ne peux rien vous ordonner, dit Olvar. Mais il me faut du monde ici, et il m’en faudrait là-bas. Vous voulez faire quoi ? »
        </p>
        <Choix
          titre="Où le groupe se bat"
          options={[
            {
              quoi: 'Tenir la porte avec l’escouade',
              suite: 'L’ennemi va attaquer trois fois. Jouez les trois vagues, juste après la règle du Moral.'
            },
            {
              quoi: 'Détruire les balistes',
              suite: 'Allez directement à « Attaquer les balistes sur la digue ».'
            },
            {
              quoi: 'Se partager entre les deux',
              suite: 'Jouez une vague à la porte, puis une baliste sur la digue, et recommencez. Personne n’attend trop longtemps son tour.'
            },
            {
              quoi: 'Aller d’abord chercher la pierre',
              prix: 'la première vague',
              suite: 'Caeso montre son ordre, et Olvar jette la clé de l’entrepôt en jurant. Un groupe sans papiers doit forcer la serrure, avec un jet de Crochetage DD 14. Ensuite la pierre est à l’abri, mais les personnages qui la portent ne sont pas là pour la première vague. Plus tard, quand la halle prendra feu, vous jouerez « Syllandil propose un échange ».'
            }
          ]}
        />

        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Les vingt miliciens de la porte n’ont jamais fait la guerre. Le Moral dit combien de temps ils vont tenir avant de s’enfuir. Il commence à 5. Ajoutez les points gagnés depuis hier soir et enlevez les points perdus. Posez un dé devant les joueurs pour qu’ils voient toujours le chiffre.
          </p>
          <p>
            L’ennemi attaque en trois vagues. À chaque vague, il y a deux problèmes en même temps. Un personnage s’occupe du premier et un autre s’occupe du second. Les autres peuvent les Aider, ce qui donne +2 au jet.
          </p>
          <p>
            Le jet est toujours DD 14. Demandez au joueur ce que fait son personnage, et choisissez la compétence qui correspond. S’il tire à l’arc, c’est Archerie. S’il crie des ordres, c’est Discours.
          </p>
          <p>
            <strong>Le jet est réussi.</strong> Le problème est réglé et le Moral ne bouge pas.
          </p>
          <p>
            <strong>Le jet est raté de moins de 5.</strong> Le problème est réglé aussi, mais ça coûte quelque chose. Le joueur choisit : soit son personnage reçoit 1d6 dégâts, soit l’escouade perd 1 point de Moral.
          </p>
          <p>
            <strong>Le jet est raté de 5 ou plus.</strong> Le problème n’est pas réglé et l’escouade perd 1 point de Moral.
          </p>
          <p>
            <strong>Personne ne s’occupe du problème.</strong> L’escouade perd 2 points de Moral. Dites-le aux joueurs avant qu’ils se répartissent le travail.
          </p>
          <p>
            <strong>Le Moral tombe à 0.</strong> L’escouade s’enfuit et l’ennemi prend la porte. Olvar reste en arrière pour couvrir ses hommes, et il est tué. Dalia emmène les survivants à la chapelle de Dibella, derrière les remparts. Ne jouez pas les vagues suivantes et passez tout de suite à « L’incendie de la halle aux filets ».
          </p>
        </RuleBox>

        <p>
          Voici l’endroit où l’escouade se bat. La charrette de sel est toujours coincée dans la porte. Son essieu est cassé, et personne n’a réussi à la bouger. Les miliciens ont empilé des sacs autour pour en faire une barricade, et ils se tiennent derrière.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>Première vague avec un bélier</BookHeading>
        <p>
          Une dizaine de soldats remontent la plage en portant un bélier, un gros tronc qui sert à enfoncer les portes. Ils avancent serrés sous leurs boucliers. Au même moment, dans le dos des personnages, une pique tombe par terre. Josse, un milicien de seize ans, vient de lâcher son arme et court vers la ville.
        </p>
        <Choix
          titre="Les deux problèmes de la première vague"
          options={[
            {
              quoi: 'Arrêter le bélier',
              test: 'DD 14',
              suite: 'On peut tirer sur les porteurs, ou caler le battant de la porte avec une poutre. Les soldats finissent par lâcher le bélier et ils reculent.',
              rate: 'le bélier frappe la charrette, qui recule d’un pas avec toute la barricade. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'Rattraper Josse',
              test: 'DD 14',
              suite: 'Josse revient à sa place, rouge de honte. Ses voisins sont soulagés, parce qu’ils avaient bien envie de le suivre.',
              rate: 'Josse disparaît au coin de la rue et deux autres miliciens partent derrière lui. L’escouade perd 1 point de Moral.'
            }
          ]}
        />

        <BookHeading>Deuxième vague avec un mage</BookHeading>
        <p>
          Une demi-heure plus tard, l’ennemi envoie un mage. Il s’abrite sur la plage derrière une barque retournée et il lance des éclairs. La foudre saute d’un bouclier à l’autre, et la charrette de sel prend feu. Avec la fumée, on n’y voit plus rien. Un milicien vient de frapper son propre voisin.
        </p>
        <Choix
          titre="Les deux problèmes de la deuxième vague"
          options={[
            {
              quoi: 'Faire taire le mage',
              test: 'DD 14',
              suite: 'On peut tirer sur lui, détourner la foudre par magie, ou crier aux hommes de lâcher leurs boucliers cerclés de fer. Le mage finit par se replier.',
              rate: 'un éclair traverse toute la rangée. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'Remettre de l’ordre dans la fumée',
              test: 'DD 14',
              suite: 'On peut éteindre la charrette, ou crier plus fort que tout le monde pour dire à chacun où se mettre. Les miliciens reprennent leur place.',
              rate: 'les hommes frappent au hasard et l’un d’eux tombe. L’escouade perd 1 point de Moral.'
            }
          ]}
        />
        <p>
          Avant la troisième vague, montrez ce qui se passe dans le quartier. Un énorme trait tiré depuis un navire arrache la façade d’une maison, qui s’écroule en travers de la rue du sud. C’était par là que les dernières familles rejoignaient les remparts. Elles font demi-tour vers le quai, mais la grande rue est pleine de monde et on n’y avance presque plus.
        </p>

        <BookHeading>Troisième vague par les toits</BookHeading>
        <p>
          Au bout d’une heure, des soldats posent des échelles et grimpent sur les maisons qui touchent le mur. Ils veulent redescendre de l’autre côté, dans le dos de l’escouade.
        </p>
        <p>
          Il y a aussi Berthe. C’est une milicienne blessée, qui est restée couchée sur le sable, du mauvais côté de la porte. Elle appelle ses camarades par leur prénom, et plusieurs sont prêts à sortir la chercher. S’ils sortent, ils se feront tuer.
        </p>
        <Choix
          titre="Les deux problèmes de la troisième vague"
          options={[
            {
              quoi: 'Chasser les soldats des toits',
              test: 'DD 14',
              suite: 'On peut monter les attendre là-haut, ou faire tomber leurs échelles. Aucun ne redescend derrière l’escouade.',
              rate: 'deux soldats sautent au milieu de l’escouade et font des dégâts avant d’être tués. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'S’occuper de Berthe',
              test: 'DD 14',
              suite: 'On peut courir la chercher et la ramener sur son dos. On peut aussi convaincre les autres de ne pas sortir. Ils obéissent, mais tout le monde entend Berthe jusqu’à ce qu’elle se taise.',
              rate: 'des soldats ennemis arrivent les premiers auprès d’elle. L’escouade perd 1 point de Moral.'
            }
          ]}
        />
        <p>
          Pendant cette vague, dites aux joueurs qu’Odalie passe derrière eux en tenant Nilo par la manche. Elle marche mal et elle a peur d’être bousculée dans la grande rue, alors elle va attendre dans la halle aux filets avec ses voisins. Ils sont quarante en tout.
        </p>
        <Autrement titre="Si un joueur veut les emmener ailleurs">
          <p>
            Son personnage peut quitter la porte et les conduire jusqu’aux remparts, en portant Nilo sur ses épaules. Il ne fait pas de jet, mais il n’est pas là pour cette vague. Odalie et Nilo sont sauvés, et plus rien ne peut leur arriver aujourd’hui. Leurs voisins, eux, sont entrés dans la halle.
          </p>
        </Autrement>
        <p>
          Puis l’ennemi recule et l’escouade peut souffler. Passez à « L’incendie de la halle aux filets ».
        </p>

        <BookHeading>Attaquer les balistes sur la digue</BookHeading>
        <p>
          Jouez cette scène si des personnages veulent détruire les balistes. La digue est glissante et large de quelques pas seulement. Les trois balistes sont alignées dessus, à trente pas l’une de l’autre. Il y a deux soldats autour de chacune. Ils sont occupés à tirer et ne regardent que la porte du port.
        </p>
        <p>
          Il y a deux chemins pour y aller. On peut traverser le bassin couché au fond d’une barque, sous une bâche. On peut aussi y aller à pied par l’autre côté, celui du large. La marée est basse, et elle a découvert un banc d’algues qui longe la digue. Ce chemin part de la plage, donc il faut sortir par la porte du port avant que la première vague arrive.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="digue" />
        <Choix
          options={[
            {
              quoi: 'S’approcher sans bruit',
              test: 'Furtivité DD 13, test de groupe',
              suite: 'Aucun soldat ne se retourne. Le groupe a +2 à son premier jet contre une baliste.',
              rate: 'un soldat vient voir. Un personnage a droit à un seul jet DD 14 pour le faire taire, avec la compétence qu’il veut. S’il le rate, l’alerte est donnée.'
            },
            {
              quoi: 'Saboter une baliste',
              test: 'Crochetage ou Athlétisme DD 14',
              suite: 'On retire une goupille, ou on tranche le gros câble. La baliste ne tire plus et l’escouade gagne 1 point de Moral. Il faut un jet par baliste.',
              rate: 'la baliste tire toujours. Au deuxième jet raté, même de peu, l’alerte est donnée.'
            },
            {
              quoi: 'Attaquer les soldats d’une baliste',
              suite: 'Jouez le combat contre les deux soldats. S’il en reste un debout à la fin du deuxième tour, il donne l’alerte. Une fois la place libre, on casse la baliste sans jet et l’escouade gagne 1 point de Moral.'
            },
            {
              quoi: 'Mettre le feu à la réserve d’huile',
              test: 'Destruction DD 14',
              suite: 'Les soldats trempent leurs traits dans l’huile pour les enflammer, et ils ont rangé les tonneaux entre les deux balistes les plus proches de la plage. Tout explose et ces deux balistes partent en morceaux. L’escouade gagne 2 points de Moral, mais l’alerte est donnée.',
              rate: 'l’huile brûle sans toucher les balistes, et l’alerte est donnée.'
            }
          ]}
        />
        <p>
          Un joueur voudra sûrement retourner une baliste contre la plage. Laissez-le faire, c’est très amusant. Pour le Moral, ça compte comme une baliste détruite.
        </p>
        <p>
          Quand l’alerte est donnée, trois soldats et un mage de bataille arrivent en courant depuis la plage. Leurs chiffres sont dans le tableau des adversaires, après le dernier assaut. Le groupe peut se battre contre eux pour finir le travail. Il peut aussi plonger dans le bassin et rentrer à la nage, sans jet.
        </p>
        <Autrement titre="Si tout le groupe est sur la digue">
          <p>
            Il n’y a plus de personnage à la porte, alors ne jouez pas les vagues et oubliez le Moral. Si le groupe détruit au moins une baliste, Dalia réussit à tenir la porte. S’il n’en détruit aucune, l’ennemi prend la porte et Olvar est tué.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe refuse de se battre">
          <p>
            L’escouade perd 4 points de Moral par vague, et la porte cède à la deuxième. Les personnages sont sur le quai quand la halle prend feu.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe quitte la ville avec la pierre">
          <p>
            L’ennemi prend la porte et Olvar est tué. La halle brûle sans que personne vienne aider, et la moitié des gens qui sont dedans meurent, dont Odalie.
          </p>
          <p>
            Le soir, cinq voleurs du Thalmor rattrapent le groupe sur la route de l’est pour lui prendre la pierre. Ce sont leur chef et quatre soldats, présentés un peu plus bas. Si les personnages gagnent le combat, ils croisent ensuite le régiment de Serena, qui les ramène à Anvil pour la dernière scène. S’ils perdent, jouez « Si tout le groupe est fait prisonnier ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="L’incendie de la halle aux filets">
        <p>
          C’est la grande scène du chapitre. Lancez-la après la troisième vague, ou dès que l’ennemi a pris la porte. Si des personnages étaient sur la digue, ils rentrent en barque et débarquent où ils veulent sur le quai.
        </p>
        <p>
          Si le groupe a déjà mis la pierre à l’abri, lisez seulement le premier paragraphe du texte, puis passez à « Syllandil propose un échange ».
        </p>
        <ALire>
          <p>
            Un trait enflammé arrive de la mer, passe au-dessus de vous et tombe sur la halle aux filets. Il y a de la corde et du goudron là-dedans, et le toit s’allume d’un bout à l’autre. La grande porte bouge un peu, puis se bloque. On frappe derrière. Quelqu’un appelle.
          </p>
          <p>
            Tout au nord du quai, des hommes en armure dorée sortent de l’entrepôt numéro 7. Quatre d’entre eux portent une caisse. Un cinquième marche devant. Ils vont vers une chaloupe et ils ne se pressent pas.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          Au sud, il y a donc quarante personnes enfermées dans la halle. Un voisin crie qu’Odalie et Nilo sont dedans, sauf si un personnage les a déjà mis à l’abri. Au nord, la pierre s’en va. Entre les deux, il y a deux cents pas, et personne ne peut être aux deux endroits.
        </p>
        <p>
          Laissez les joueurs se disputer une minute, puis demandez à chacun où il court. Si l’ennemi a pris la porte du port, ses soldats laissent quand même les gens approcher du feu.
        </p>
        <p>
          Voici qui sont les voleurs. Leur chef est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un vieux Haut-Elfe aux manières de professeur. Les joueurs l’ont peut-être vu au scénario 4, où il présidait une réunion secrète du Thalmor. Il achète les pièces du géant de métal et il sait reconnaître l’éthérium. Quatre soldats l’accompagnent.
        </p>
        <Autrement titre="Si le chef des voleurs est quelqu’un d’autre">
          <p>
            Si Cassian est retourné travailler pour le Thalmor, c’est lui qui commande les quatre soldats, et Syllandil n’est pas là. Si Syllandil est mort, prenez un officier du Thalmor à sa place.
          </p>
        </Autrement>
        <Choix
          titre="Sauver les gens ou la pierre"
          options={[
            {
              quoi: 'Courir à la halle',
              suite: 'Les voleurs ont le temps de mettre la caisse dans la chaloupe. Jouez « Sauver les gens de la halle ».'
            },
            {
              quoi: 'Courir à l’entrepôt',
              suite: 'Le groupe arrive avant que la caisse soit à bord. Jouez « Se battre pour la pierre ». Pendant ce temps, les derniers hommes d’Olvar essaient d’ouvrir la halle, mais ils ne sauvent que vingt personnes sur quarante. Si Odalie et Nilo étaient dedans, Nilo est vivant et Odalie est morte.'
            },
            {
              quoi: 'Se séparer',
              suite: 'Le groupe peut tout sauver ou tout rater. Jouez les deux scènes en même temps : d’abord un tour de combat au nord, puis le jet pour ouvrir la porte de la halle au sud, puis la suite du combat.'
            }
          ]}
        />

        <BookHeading>Sauver les gens de la halle</BookHeading>
        <p>
          La halle n’a qu’une seule porte, et à l’intérieur une poutre du toit est tombée en travers. Les gens poussent et n’arrivent pas à l’ouvrir. Quand les personnages s’approchent, ils voient des doigts passer par la fente, puis de la fumée.
        </p>
        <p>
          Le groupe a un seul jet pour les sortir de là, et les autres personnages peuvent Aider celui qui le fait. Les joueurs préféreront peut-être ouvrir un trou dans le mur de planches, à la hache ou par magie. C’est le même jet, avec la compétence qui convient.
        </p>
        <p>
          Si un personnage est libre, il peut encore courir vers le nord et empêcher la chaloupe de partir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dégager la porte',
              test: 'Athlétisme ou Altération DD 15',
              suite: 'Les quarante personnes sortent en toussant. Nilo se plante sur le quai et les compte une par une. Si le jet est raté de moins de 5, tout le monde est sauvé aussi, mais un morceau de toit tombe sur le personnage qui tient la porte et il reçoit 1d8 dégâts.',
              rate: 'le personnage reçoit 1d8 dégâts, et la porte s’ouvre trop tard pour quatre personnes. Nilo et Odalie sortent. Nilo compte tout le monde et s’arrête à trente-six.'
            },
            {
              quoi: 'Couler la chaloupe depuis le quai',
              test: 'Archerie, Destruction ou Athlétisme DD 14',
              prix: 'pas de retour à la porte du port',
              suite: 'Un personnage remonte tout le quai en courant et coule la chaloupe dans l’eau calme du bassin. On repêche la caisse dans la journée, et la pierre est intacte. Ce personnage est trop loin pour participer au dernier assaut.',
              rate: 'la chaloupe s’éloigne avec la pierre. Des soldats ennemis tirent sur le personnage et il reçoit 1d6 dégâts.'
            }
          ]}
        />
        <p>
          Si personne n’a coulé la chaloupe, le groupe ne perd pas la pierre pour autant. Un orage éclate juste après le dernier assaut, et une vague retourne la chaloupe dans la passe. Des pêcheurs retrouvent la caisse à la nuit, contre les rochers du nord.
        </p>
        <p>
          Mais le choc a fêlé la pierre. Le navire du groupe volera quand même, avec un défaut qu’on appelle une avarie. Notez-le pour le scénario 11.
        </p>

        <BookHeading>Se battre pour la pierre</BookHeading>
        <p>
          Le groupe affronte les quatre soldats et leur chef. Ils veulent surtout partir avec la caisse, et tuer les personnages ne les intéresse pas. Quand deux soldats sont hors de combat, ou quand le chef a perdu la moitié de sa Santé, les voleurs abandonnent. Ils sautent dans la chaloupe et laissent la caisse sur le quai. La pierre est intacte.
        </p>
        <p>
          L’entrepôt est loin de la porte du port. Les personnages qui se battent ici ne seront pas revenus à temps pour le dernier assaut.
        </p>
        <Autrement titre="Si Cassian commande les voleurs">
          <p>
            On peut lui parler, parce qu’il n’a aucune envie d’être là. Il obéit seulement pour sauver ses compagnons, Tomas et Linneve. Si le groupe promet de les abriter et réussit un jet de Discours DD 14, Cassian baisse son épée, puis il se bat aux côtés du groupe contre les quatre soldats. Demain, ses compagnons partiront pour le bastion. Si le jet est raté, ou si le groupe ne promet rien, il s’excuse et il attaque.
          </p>
        </Autrement>
        <Autrement titre="Si les voleurs gagnent ou si personne ne bouge">
          <p>
            La chaloupe part avec la pierre. L’orage la retourne dans la passe et des pêcheurs retrouvent la caisse le soir, avec la pierre fêlée. Si personne n’est allé aider à la halle, vingt personnes y meurent, dont Odalie si elle était dedans.
          </p>
        </Autrement>
        <p>
          Si Odalie est morte parce que le groupe a choisi la pierre, ne faites pas la leçon aux joueurs. Montrez simplement Nilo sur le quai. Il demande à tous les passants où est sa grand-mère. Il finit par le demander au personnage qui lui racontait l’évasion hier soir.
        </p>

        <BookHeading>Syllandil propose un échange</BookHeading>
        <p>
          Jouez cette scène si le groupe avait déjà pris la pierre avant l’incendie. Syllandil, le chef des voleurs, a trouvé l’entrepôt vide. Ses espions lui ont dit que des étrangers réclamaient cette caisse depuis trois jours, donc il devine qui s’est servi. Il descend le quai avec ses quatre soldats, les place devant la porte de la halle en feu et fait appeler les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent. Donnez-moi la pierre et mes soldats ouvriront cette porte avec vous. Mais décidez-vous, s’il vous plaît. Le toit ne tiendra plus très longtemps. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la pierre',
              suite: 'Syllandil tient parole. Ses soldats soulèvent la poutre avec le groupe, et les quarante personnes sortent vivantes. Il part avec la pierre, mais l’orage retourne sa chaloupe dans la passe. Des pêcheurs rapportent la pierre le soir. Elle est fêlée.'
            },
            {
              quoi: 'Se battre devant la halle',
              suite: 'Les voleurs abandonnent dans les mêmes conditions que dans « Se battre pour la pierre ». Ensuite, il faut dégager la porte avec un jet d’Athlétisme ou d’Altération DD 15, comme dans « Sauver les gens de la halle ». La pierre reste intacte. La porte du port est juste à côté, donc le groupe peut encore y retourner pour le dernier assaut.'
            },
            {
              quoi: 'Lui donner une fausse caisse',
              suite: 'Syllandil pose la main dessus et ne sent rien vibrer. « Une autre idée ? » Derrière lui, un morceau du toit tombe. Il faut donner la vraie pierre ou se battre.'
            },
            {
              quoi: 'S’en aller',
              suite: 'Syllandil attend. Quand il comprend que personne ne viendra, il fait ouvrir la porte, mais il est trop tard pour la moitié des gens. Vingt personnes sortent. Si Odalie était dedans, elle est morte.'
            }
          ]}
        />
        <Autrement titre="Si Cassian est à la place de Syllandil">
          <p>
            Il propose le même échange, à sa manière. « Bonjour. Je suis désolé qu’on se retrouve comme ça. Sans la pierre, on pend Tomas et Linneve avec moi. Donnez-la-moi, et on ira tous ensemble soulever cette poutre. »
          </p>
          <p>
            Ici aussi, le groupe peut promettre d’abriter Tomas et Linneve. Avec un jet de Discours DD 14 réussi, Cassian change de camp.
          </p>
        </Autrement>

        <BookHeading>Retrouver le petit cristal perdu</BookHeading>
        <p>
          Cette scène ne concerne pas tous les groupes. Au scénario 6, les personnages ont trouvé dans une ruine un petit cristal d’éthérium, grand comme un pouce. On l’appelle le fragment. S’ils l’ont toujours, sautez ce passage.
        </p>
        <p>
          S’ils l’ont perdu au scénario 7, ils doivent absolument le retrouver ici. C’est la clé d’une machine qui les attend sur la lune, et sans elle ils ne pourront pas finir la campagne.
        </p>
        <p>
          Le chef des voleurs porte le fragment autour du cou, dans un étui de plomb. Deux morceaux d’éthérium vibrent quand on les rapproche, et il s’en est servi pour reconnaître la bonne caisse. Voici comment le groupe peut le récupérer.
        </p>
        <p>
          Si les personnages se battent contre le chef, l’étui tombe pendant la bagarre. Si la chaloupe coule, on repêche l’étui avec la caisse. Si Cassian change de camp, il le rend de lui-même.
        </p>
        <p>
          Dans tous les autres cas, la chaîne s’est cassée sur le quai et Nilo a ramassé l’étui. Il l’apporte au personnage qu’il aime bien.
        </p>
      </BookSection>

      <BookSection title="Le dernier assaut contre la porte">
        <p>
          Les deux heures sont presque passées, et presque toutes les familles sont à l’abri. L’ennemi essaie une dernière fois de prendre la porte du port. Un officier du Thalmor enjambe les restes de la charrette avec deux soldats.
        </p>
        <p>
          Si l’ennemi a déjà pris la porte, cet assaut n’a pas lieu. C’est pareil si tout le groupe était sur la digue pendant les vagues, parce que vous savez déjà si Dalia a tenu. Dans ces deux cas, passez directement à l’orage, juste après les choix.
        </p>
        <Choix
          titre="Qui est encore à la porte"
          options={[
            {
              quoi: 'Se battre aux côtés de l’escouade',
              suite: 'Jouez un vrai combat contre l’officier et ses deux soldats. L’officier se retire quand il a perdu la moitié de sa Santé, et la porte a tenu. Si les personnages perdent ou s’enfuient, l’ennemi prend la porte et Olvar est tué en couvrant la retraite.'
            },
            {
              quoi: 'Laisser l’escouade seule',
              prix: '2 points de Moral',
              suite: 'Enlevez les 2 points, puis regardez ce qu’il reste. S’il reste au moins 1 point de Moral, Dalia repousse l’officier et la porte a tenu. À 0, l’ennemi prend la porte et Olvar est tué.'
            }
          ]}
        />
        <p>
          Puis l’orage éclate. Les vagues sont si fortes que la flotte doit s’éloigner de la côte, et la bataille s’arrête là.
        </p>
        <p>
          Si l’ennemi a pris la porte, les soldats déjà débarqués gardent le quai et ne vont pas plus loin. Ils laissent passer les habitants sans armes. Vaelion l’avait promis, et il tient parole.
        </p>

        <BookHeading>Si tout le groupe est fait prisonnier</BookHeading>
        <p>
          Si tous les personnages tombent pendant un combat, la partie n’est pas finie. Le Thalmor veut les interroger, donc il les prend vivants. Ils se réveillent attachés au fond d’un navire qui tangue de plus en plus fort. La pierre est à bord, et le fragment aussi.
        </p>
        <p>
          Laissez-les défaire leurs liens. À ce moment-là, l’orage jette le navire contre les rochers, au nord du port. Dans la panique, ils prennent la pierre et le fragment, et ils rentrent à pied sous la pluie.
        </p>
        <p>
          La pierre est fêlée, et chaque personnage a perdu une partie de ses affaires. Il faut aussi savoir ce qui s’est passé à Anvil sans eux. Si le dernier assaut n’avait pas encore eu lieu, l’escouade l’a subi toute seule, et vous appliquez « Laisser l’escouade seule ». Si le groupe n’avait pas ouvert la halle, vingt habitants sont morts, dont Odalie si elle était dedans.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Trois arrivent sur la digue après l’alerte, quatre sont avec les voleurs, deux au dernier assaut. Ils visent le personnage qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1 sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste loin, caché dans la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1 au dernier assaut', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Se retire à la moitié de sa Santé. Syllandil et Cassian ont le même profil.' }
        ]}
      />

      <BookSection title="Le soir à la chapelle">
        <p>
          Gardez une demi-heure pour cette scène, elle compte autant que la bataille. Le soir, on soigne les blessés dans la chapelle de Dibella, la déesse de la beauté. Elle est juste derrière les remparts.
        </p>
        <p>
          La caisse avec la pierre est là aussi. Si le groupe l’avait, il l’a apportée. Si elle était tombée à l’eau, des pêcheurs viennent de la poser par terre, encore toute mouillée.
        </p>
        <ALire>
          <p>
            La pluie tape si fort sur le toit qu’il faut hausser la voix. On a poussé les bancs et couché les blessés au milieu. Des femmes du quartier déchirent des draps. Un vieux pêcheur dort assis contre une colonne, sa pique encore dans la main.
          </p>
          <p>
            Dans un coin, il y a la caisse. Les bougeoirs tremblent quand on passe à côté. Des chevaux s’arrêtent dehors. Une femme aux cheveux gris entre, trempée. Elle regarde les blessés, un par un, puis elle vient vers vous.
          </p>
        </ALire>
        <p>
          Avant que cette femme parle, montrez Nilo. Il dort contre Odalie, et il se réveille juste assez pour réclamer la fin de l’histoire. Si sa grand-mère est morte, il est assis tout seul à côté de la caisse. Ne dites rien de plus et laissez faire les joueurs.
        </p>

        <BookHeading>La légate laisse partir la pierre</BookHeading>
        <p>
          La femme aux cheveux gris est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande la Légion. Elle était à Kvatch, elle a vu le feu d’alarme et elle a marché toute la journée avec son régiment. La bataille était finie quand elle est arrivée. Elle s’assoit sur la caisse.
        </p>
        <p>« Combien d’hommes avez-vous perdus, capitaine ? »</p>
        <p>
          « Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini de chercher. » S’il est mort, c’est Dalia qui répond, et elle doit s’y reprendre à deux fois.
        </p>
        <p>
          Caeso, le secrétaire, tend à la légate un papier trouvé sur un officier ennemi. C’est une liste d’ordres. Le Thalmor demande à ses hommes de lui rapporter de l’éthérium, des savants vivants et des tablettes des Dwemers, un peuple d’ingénieurs disparu depuis très longtemps. Serena lit tout, puis elle montre la dernière ligne au groupe.
        </p>
        <p>
          « Lisez ça. “Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor.” Toute cette flotte est venue pour qu’on regarde ailleurs. Mes espions me parlent d’une machine énorme, là-bas. Et pendant qu’on se battait, cinq hommes sont allés droit à cette caisse. »
        </p>
        <p>
          Aidez les joueurs à faire le lien. Dans la prison du scénario 1, ils ont pu trouver une liste d’achats du Thalmor. C’étaient des centaines de morceaux de vieilles machines, et tout partait déjà pour Alinor.
        </p>
        <p>
          La légate pose la main sur la caisse, qui vibre.
        </p>
        <p>
          « Ils veulent aller sur Masser, comme vous. Je ne sais pas ce qu’ils y cherchent, et je veux que vous y soyez avant eux. Partez à l’aube. Le Conseil va m’ordonner de vous reprendre cette pierre, et j’aimerais mieux que vous soyez déjà loin. »
        </p>
        <p>
          Elle pose une condition. Caeso part devant et s’installe au bastion, la forteresse du groupe. Il embauchera les ouvriers et il écrira à la légate pour lui raconter ce qui s’y passe. Personne n’avait prévenu Caeso. Il demande d’une petite voix s’il y aura une chambre avec une fenêtre.
        </p>
        <Autrement titre="Si Serena était venue les arrêter">
          <p>
            Il y a deux cas où Serena est fâchée contre le groupe. Soit il a refusé tous les alliés au scénario 8, soit il a donné à Vedran, l’envoyé de Morrowind, une copie du journal des Dwemers sans le dire à la légate. Elle sait quand même ce qu’il prépare, parce qu’elle a vu les plans du navire au palais.
          </p>
          <p>
            « J’avais ceci pour vous. » Elle sort une feuille de sa cuirasse, la regarde et la replie. « Ce soir, j’ai plus besoin d’un navire que d’un procès. Mais je n’ai pas oublié. »
          </p>
          <p>
            La feuille est un ordre d’arrestation. Elle ne s’en servira pas, et elle laisse partir la pierre comme prévu. Mais si elle était l’alliée du groupe, elle ne l’est plus. Au scénario 11, sa signature n’aidera personne.
          </p>
        </Autrement>

        <BookHeading>Le départ d’Anvil</BookHeading>
        <p>
          Si Olvar est vivant, il vient s’asseoir avec le groupe. Il a gardé cette caisse pendant un mois sans savoir pourquoi, et il veut comprendre. « Bon. Dites-moi ce qu’il y avait dans cette boîte. »
        </p>
        <p>
          Il écoute jusqu’au bout. Ensuite il demande une plume et signe un ordre écrit de la Légion pour aider le groupe. Au scénario 11, les personnages devront convaincre Hestor Valens, qui garde un dépôt de l’armée à Vilverin. Ce papier leur donnera +2.
        </p>
        <p>
          Si le groupe a promis une place à Tomas et Linneve, les compagnons de Cassian, ils montent dans le chariot de Caeso. Tomas parle déjà au cocher. Cassian les regarde partir. Il reste à Anvil, où Dalia manque de bras.
        </p>
        <p>
          Laissez les joueurs dire au revoir à qui ils veulent. À l’aube, leur chariot quitte la ville par la route de l’est, sous la pluie. Arrêtez la partie ici.
        </p>
        <p>
          Gardez le reste pour vous. Pendant la bataille, à Alinor, on a posé la dernière pièce du Numidium, le géant de métal. Le scénario 10 commence trois jours plus tard, dans une auberge au bord d’un fleuve, quand le sol se met à trembler.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi pendant la séance.
        </p>
        <p>
          Ensuite, cochez ce qui s’est passé à votre table. Chaque ligne vous dit ce que ça changera et dans quel scénario.
        </p>
        <Bilan
          lignes={[
            { fait: 'La pierre d’éthérium est intacte.', change: 'On la mettra au centre du navire et elle le fera voler sans problème.', quand: 'Scénario 11' },
            { fait: 'La pierre est fêlée.', change: 'Le navire volera, mais avec une avarie.', quand: 'Scénario 11' },
            { fait: 'Le groupe a retrouvé le fragment, le petit cristal perdu au scénario 7.', change: 'Il a de nouveau la clé de la machine qui se trouve sur la lune.', quand: 'Scénario 14' },
            { fait: 'Les quarante habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants, et tout le quartier parle de ce que le groupe a fait.', quand: 'Scénario 15' },
            { fait: 'Trente-six habitants sont sortis de la halle.', change: 'Odalie et Nilo sont vivants. Quatre de leurs voisins sont morts à l’intérieur.', quand: 'Scénario 15' },
            { fait: 'Vingt habitants sont morts dans la halle.', change: 'Odalie est morte, sauf si un personnage l’avait mise à l’abri avant l’incendie. Si elle est morte, Dalia s’occupe de Nilo, ou une voisine si Dalia est morte. Beaucoup de gens du port en veulent au groupe.', quand: 'Scénario 15' },
            { fait: 'La porte du port a tenu.', change: 'Anvil est libre et Olvar est vivant. Son ordre écrit donne +2 pour convaincre Hestor Valens, le gardien du dépôt.', quand: 'Scénario 11' },
            { fait: 'L’ennemi a pris la porte du port.', change: 'Olvar est mort et le groupe n’a pas d’ordre écrit.', quand: 'Scénario 11' },
            { fait: 'Tomas et Linneve ont une place au bastion.', change: 'Ils y vivent. Si l’un des deux est mort au scénario 7, l’autre y vit seul. Cassian reste un ami. Si le groupe lui devait un service depuis le scénario 7, c’est réglé.', quand: 'Scénarios 11 et 15' },
            { fait: 'Cassian a commandé les voleurs jusqu’au bout.', change: 'S’il a survécu, il s’enfuit avec ses compagnons. Le groupe ne le reverra pas.' },
            { fait: 'Serena a laissé partir la pierre.', change: 'Caeso vit au bastion. Il recrute les ouvriers et parle au nom de la légate.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a lu le papier de l’officier.', change: 'Il sait que la guerre sert à cacher une machine, près d’Alinor.', quand: 'Scénario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
