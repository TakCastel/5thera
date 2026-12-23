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
          Vos joueurs arrivent au bord de la mer pour chercher une pierre. Ils sont à Anvil, un port de l’ouest de l’Empire, et il faut attendre trois jours qu’on leur ouvre un entrepôt. Laissez-les manger, se promener et apprendre le prénom des gens, parce que le quatrième matin, la flotte des Hauts-Elfes attaque la ville.
        </p>
        <p>
          La pierre est un gros cristal bleu, l’éthérium, si plein d’énergie qu’il peut porter un navire dans le ciel. Les personnages en font construire un pour aller sur la lune, et sans cette pierre, il ne décollera jamais.
        </p>
        <p>
          Pendant la bataille, ils aident les habitants à tenir la porte du port le temps que les familles se mettent à l’abri. Puis tout arrive en même temps. À un bout du quai, quarante personnes se retrouvent enfermées dans une halle en feu. À l’autre bout, des voleurs emportent la pierre vers leur chaloupe. Laissez les joueurs se disputer, et demandez à chacun de quel côté il court.
        </p>
        <p>
          Quoi qu’ils choisissent, la pierre leur reviendra, intacte ou fêlée, et la campagne continuera. Les gens d’Anvil, eux, peuvent mourir pour de bon. Prenez donc votre temps pendant les trois jours d’attente, car c’est là que les joueurs rencontrent ceux qu’ils devront sauver.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La pierre appartenait au Thalmor, le parti qui gouverne les Hauts-Elfes et que le groupe fuit depuis sa première nuit. Le mois dernier, le Thalmor a voulu l’envoyer par bateau à Alinor, sa capitale. Les douaniers d’Anvil ont trouvé les papiers louches et ils ont gardé la caisse, sans savoir ce qu’il y avait dedans. Depuis, un greffier du palais impérial a vendu au Thalmor le numéro de l’entrepôt.
        </p>
        <p>
          Son acheteur s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un très vieux mage haut-elfe et le grand ennemi de la campagne. Lui aussi possède un navire volant, et lui aussi veut aller sur Masser, la grande lune rouge. Sans la pierre, il devra porter ce navire avec sa propre magie, et il arrivera là-haut épuisé. En la gardant, les joueurs l’affaiblissent pour le dernier combat.
        </p>
        <p>
          Mais il n’a pas envoyé toute une flotte pour une seule caisse. Près d’Alinor, il finit de remonter le Numidium, un géant de métal capable d’écraser une ville, et il ne veut pas que l’Empire regarde de ce côté-là. Trois jours avant Anvil, ses navires ont donc attaqué les ports de Hauteroche, une province du nord-ouest. La moitié de la Légion, l’armée de l’Empire, est partie les défendre, et il ne reste presque personne à Anvil.
        </p>
      </BookSection>

      <BookSection title="Un port bâti devant ses remparts">
        <p>
          Il y a une soixantaine d’années, pendant la Grande Guerre, les Hauts-Elfes ont assiégé Anvil et ils l’ont prise. L’Empire l’a récupérée ensuite, et on a relevé les remparts. Seulement, les marins veulent dormir près de leurs bateaux. Tout un quartier a repoussé entre les remparts et la mer, et trois cents familles y habitent. Aucun mur ne les protège, à part celui du port.
        </p>
        <p>
          Regardez le plan une minute avant la partie, parce que les joueurs vont courir partout. Un long quai de pierre longe l’eau sur deux cents pas, du nord au sud. Tout au nord se trouve l’entrepôt numéro 7, avec la pierre. Tout au sud, il y a la halle aux filets, un grand hangar en bois où les pêcheurs rangent leurs cordages. Juste après la halle, un petit mur ferme le port, et on le traverse par une seule porte. Derrière commence la plage où l’ennemi va débarquer.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          En face du quai, une digue de pierre arrête les vagues. Entre les deux, l’eau est calme, et c’est le bassin. Les bateaux sortent en mer par la passe, une ouverture étroite tout près de l’entrepôt.
        </p>
        <p>
          Cinquante légionnaires et cent miliciens défendent la ville. Les miliciens sont des boulangers et des marins à qui on a donné une pique. Vingt d’entre eux gardent la porte du port, et c’est à côté d’eux que les personnages vont se battre. Dans la suite, on les appelle l’escouade.
        </p>
      </BookSection>

      <BookSection title="Trois jours devant un entrepôt fermé">
        <p>
          Le groupe a fait huit jours de route pour arriver ici. Racontez les trois journées à grands traits et jouez la dernière soirée en détail.
        </p>
        <p>
          La première fois que les personnages passent sous les remparts, montrez-leur la sirène. C’est une grande statue de pierre, dressée près de l’entrée de la ville. Elle ne porte aucun nom, et elle est plus vieille que toutes les maisons, si bien qu’on a sans doute bâti Anvil autour d’elle. Chaque marin a son histoire à son sujet, et il jure que c’est la vraie. Demandez à un joueur laquelle on a racontée à son personnage, et notez-la. Les gens du port la connaîtront aussi.
        </p>

        <BookHeading>Qui est à Anvil ce soir</BookHeading>
        <p>
          Avant la partie, regardez vos notes des scénarios 1 et 7, et gardez seulement les lignes qui valent pour votre table.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Dalia est vivante.</strong> Cette sergente de Fort Brisegrès commande l’escouade.
          </li>
          <li>
            <strong>Dalia est morte.</strong> Le caporal Tarn commande à sa place. C’est un pêcheur, milicien depuis un mois, et lui non plus n’a jamais vu de bataille. Remplacez Dalia par lui dans tout le chapitre.
          </li>
          <li>
            <strong>Cassian est un ami du groupe.</strong> Ce capitaine mercenaire est à l’auberge avec ses compagnons, Tomas et Linneve. Si l’un des deux est mort au scénario 7, il ne parle que de l’autre et ne demande qu’un lit.
          </li>
          <li>
            <strong>Le groupe a humilié Cassian.</strong> Il lui a pris ses armes et ses mules, ou il a tué un de ses compagnons qui se rendait. Cassian retravaille donc pour le Thalmor, qui a promis de le pendre avec Tomas et Linneve s’il échouait encore. Il commandera les voleurs demain. Ne le montrez pas ce soir.
          </li>
          <li>
            <strong>Cassian est mort ou inconnu du groupe, ou bien ses deux compagnons sont morts.</strong> Il n’est pas à Anvil. L’inquisiteur Syllandil, un vieux Haut-Elfe du Thalmor, commandera les voleurs.
          </li>
        </ul>

        <BookHeading>Olvar garde une caisse sans savoir pourquoi</BookHeading>
        <p>
          Le port est commandé par le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, un homme de cinquante ans qui porte un manteau de pêcheur par-dessus sa cuirasse et qui dort trois heures par nuit. Il réclame des renforts depuis le printemps. À la place, on lui a envoyé l’ordre de protéger l’entrepôt numéro 7 avant tout le reste, même avant les habitants, sans lui dire pourquoi.
        </p>
        <p>
          « J’ai trois cents familles dans ce quartier, et on me fait garder une boîte. Vous savez ce qu’il y a dedans ? Non, ne me le dites pas. Je serais capable de la jeter à l’eau. »
        </p>
        <p>
          Le groupe a normalement un papier pour se faire ouvrir l’entrepôt, préparé par l’allié principal qu’il a choisi au scénario 8. Demandez aux joueurs lequel ils tendent à Olvar. C’est le sauf-conduit de la légate Serena, qui commande la Légion, ou l’ordre scellé du conseiller Daro, ou la réquisition de la mage Calara, ou la plainte de Vedran, l’envoyé de Morrowind, ou encore le très beau faux de l’espionne Silene.
        </p>
        <p>
          Olvar lit le papier jusqu’au bout et le leur rend. « C’est très bien, ça vous laisse entrer dans le port. Ça ne parle pas de ma caisse. » Même avec le sauf-conduit de Serena, il lui faut un ordre signé d’elle qui nomme l’entrepôt numéro 7. La légate fait le tour des forts de l’ouest. Son secrétaire, Caeso, est parti la chercher pour qu’elle signe. Il devrait arriver d’un jour à l’autre.
        </p>
        <p>
          Les joueurs vont insister, et c’est normal. Ne demandez pas de jet, Olvar ne cédera pas, et il a une bonne raison. « Si j’ouvre sans son ordre, je dors au cachot demain soir. Et vous, vous irez expliquer à trois cents familles qui commande ici. » Il ne reste que deux solutions, attendre Caeso ou voler la caisse.
        </p>
        <Autrement titre="Si le groupe a refusé tous les alliés au scénario 8">
          <p>
            Les personnages sont à Anvil sous un faux nom et sans aucun papier, donc Olvar les envoie promener. Ils peuvent voler la caisse pendant la nuit ou guetter une occasion. La bataille en sera une, mais ils ne le savent pas encore.
          </p>
        </Autrement>

        <BookHeading>Dalia s’invite à la table du groupe</BookHeading>
        <p>
          Le premier soir, à l’auberge, une femme pose son verre au milieu de la table et s’assoit sans demander. C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Les joueurs l’ont rencontrée au scénario 1, dans la prison en feu d’où ils se sont évadés, quand elle protégeait deux de ses soldats blessés. Depuis, la Légion l’a envoyée ici, et c’est elle qui commande l’escouade de la porte.
        </p>
        <p>
          « Je connais vos têtes. Poussez-vous un peu, j’ai crié toute la journée sur des boulangers. »
        </p>
        <p>
          Si le groupe l’avait aidée à porter ses blessés, ils sont vivants tous les deux, et l’un d’eux vient d’avoir une fille. Sinon, l’un des deux est mort sur la route. Elle l’a enterré elle-même, et elle le raconte en regardant son verre.
        </p>
        <p>
          Dalia a une idée derrière la tête. Ses vingt miliciens n’ont jamais vu de bataille, et elle aimerait que les personnages viennent leur montrer comment on tient une pique. Si l’un d’eux accepte, jouez cinq minutes de cet entraînement et présentez deux miliciens. Josse a seize ans, il serre sa pique beaucoup trop fort, et il demande si on a peur, la première fois. Berthe tient la boulangerie du quai, et elle appelle tout le monde par son prénom. Les joueurs les retrouveront tous les deux à la porte.
        </p>

        <BookHeading>Cassian cherche deux lits</BookHeading>
        <p>
          Une deuxième connaissance du groupe attend peut-être à l’auberge. Au scénario 7, le Thalmor avait payé le capitaine mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> pour prendre aux personnages ce qu’ils avaient trouvé dans une ruine. Si tout le monde s’est quitté en bons termes, il est ici ce soir. Le Thalmor le recherche, et il voudrait mettre à l’abri ses deux compagnons, Tomas et Linneve.
        </p>
        <p>
          « Ce n’est pas pour moi que je demande. Linneve saurait se cacher, mais Tomas parle à tout le monde, il a déjà donné notre nom à l’aubergiste. On dit que vous avez une forteresse. Est-ce qu’il y aurait deux lits ? »
        </p>
        <p>
          Cette forteresse, c’est le bastion, où le groupe vit et où l’on construit son navire. Si on demande à Cassian pourquoi il ne les accompagne pas, il répond que le Thalmor le cherche surtout lui, et qu’ils seront plus tranquilles sans sa compagnie.
        </p>
        <Choix
          options={[
            {
              quoi: 'Offrir une place aux compagnons de Cassian',
              suite: 'Cassian serre la main de chacun, et demain il se battra à côté de l’escouade. Elle gagne 1 point de Moral, une règle expliquée un peu plus bas. Si le groupe lui devait un service depuis le scénario 7, c’est réglé.'
            },
            {
              quoi: 'Refuser',
              suite: 'Cassian comprend et n’insiste pas. Dans la nuit, il trouve un bateau, part avec ses compagnons, et on ne le revoit plus.'
            }
          ]}
        />

        <BookHeading>Nilo réclame l’histoire de l’évasion</BookHeading>
        <p>
          Vient le troisième soir, la veille de l’attaque. Le groupe dîne à l’auberge, à deux rues du quai, avec la moitié du port. Demandez à chaque joueur comment son personnage passe la soirée.
        </p>
        <p>
          Présentez ensuite Odalie et Nilo, que les joueurs voudront sauver demain. Odalie répare les filets de tout le quartier. Elle avait l’âge de son petit-fils quand les Hauts-Elfes ont pris la ville, et elle n’aime pas qu’on en parle à table. Elle élève Nilo toute seule. Il a sept ans, il vient d’apprendre à compter, et il compte tout ce qu’il voit. Depuis trois jours, il suit partout le plus grand des personnages, et ce soir, il grimpe à côté de lui sur le banc.
        </p>
        <p>
          « Il paraît que tu t’es échappé d’une prison. Il y avait combien de gardes ? »
        </p>
        <p>
          « Laisse-le manger », dit Odalie.
        </p>
        <p>
          « Il peut manger et compter. »
        </p>
        <p>
          Laissez le joueur raconter l’évasion à sa façon, pendant quelques minutes, et faites poser à Nilo toutes les questions qu’un enfant poserait. Si on lui demande qui lui a parlé de la prison, il répond : « Personne. J’étais sous la table. » Il s’endort avant la fin. Demain soir, il réclamera la suite.
        </p>

        <BookHeading>Olvar veut savoir ce qu’il a oublié</BookHeading>
        <p>
          Plus tard, quand la salle s’est vidée, Olvar étale un plan du port sur un tonneau et appelle les personnages. Des pêcheurs ont vu des voiles au large, et il n’arrive pas à dormir.
        </p>
        <p>
          « Vous vous êtes déjà battus contre ces gens-là. Moi, ça fait dix fois que je regarde ce plan, je ne vois plus rien. Dites-moi ce que j’ai oublié. »
        </p>
        <p>
          Il a oublié deux choses. D’abord, une charrette de sel s’est coincée dans la porte du port, et un des deux battants ne ferme plus. Ensuite, presque personne ne surveille la digue, alors que de là-bas, on peut tirer sur tout le quai.
        </p>
        <p>
          Montrez le plan aux joueurs et laissez-les chercher. S’ils trouvent une bonne idée pour la porte ou pour la digue, Olvar y met des hommes cette nuit, et l’escouade gagne 1 point de Moral. Elle n’en gagne qu’un seul, même s’ils pensent aux deux. S’ils veulent mettre les familles à l’abri dès ce soir, Olvar envoie frapper aux portes. Les gens répondent qu’on voit des voiles au large toutes les semaines, et ils retournent se coucher.
        </p>

        <BookHeading>Voler la pierre pendant la nuit</BookHeading>
        <p>
          Certains groupes n’auront pas envie d’attendre le matin. Deux légionnaires font le tour de l’entrepôt, et par moments ils passent tous les deux derrière, ce qui laisse juste le temps de s’occuper de la serrure. À l’intérieur, il y a des dizaines de caisses. L’éthérium fait vibrer le métal, et dans le noir, on entend trembler les clous de la bonne. La pierre est grosse comme une tête, mais avec sa caisse, qui fait la taille d’un tonnelet, il faut être deux pour la porter.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la pierre cette nuit',
              test: 'Crochetage DD 14',
              suite: 'Le groupe a la pierre et la cache où il veut. Olvar ne s’en apercevra pas avant la bataille. Demain, les voleurs du Thalmor trouveront l’entrepôt vide, et vous jouerez « Syllandil propose un échange » quand la halle prendra feu.',
              rate: 'un garde donne l’alerte. Les personnages s’enfuient sans être reconnus, mais la caisse reste là et Olvar double la garde.'
            },
            {
              quoi: 'Attendre le matin',
              suite: 'À l’aube, Caeso arrivera avec l’ordre d’ouvrir, et la flotte ennemie arrivera aussi.'
            }
          ]}
        />
        <Autrement titre="Si le groupe quitte la ville avec la pierre">
          <p>
            La bataille se joue sans lui. L’ennemi prend la porte du port et Olvar est tué. La halle brûle sans que personne vienne aider, et la moitié des gens qui sont dedans meurent, dont Odalie.
          </p>
          <p>
            Le soir, le chef des voleurs du Thalmor et ses quatre soldats, présentés un peu plus bas, rattrapent le groupe sur la route de l’est. Si les personnages gagnent le combat, ils croisent ensuite le régiment de Serena, qui les ramène à Anvil pour la dernière scène. S’ils perdent, jouez « Si tout le groupe est fait prisonnier ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Nilo compte trop de bateaux">
        <p>
          Le quatrième matin, les personnages prennent leur petit déjeuner sur le quai, à côté d’Odalie et de Nilo. Lisez ce texte sans vous presser.
        </p>
        <ALire>
          <p>
            Le jour se lève. Vous êtes assis sur les marches du quai, avec du pain encore chaud. Une brume rose traîne sur la mer. À côté de vous, Odalie recoud un filet, et Nilo compte les bateaux à voix haute. Il en est à douze.
          </p>
          <p>
            À vingt, les pêcheurs du quai se sont arrêtés de parler. À vingt-cinq, la brume s’ouvre, et vous voyez des voiles bien trop hautes pour des barques, alignées d’un bout à l’autre de l’horizon. L’aiguille d’Odalie est tombée sur la pierre. Elle prend le petit par la main. « Mais je n’ai pas fini », dit Nilo. Derrière vous, dans la ville, une cloche se met à sonner.
          </p>
        </ALire>

        <BookHeading>Vaelion Sul parle à toute la ville</BookHeading>
        <p>
          Demandez aux joueurs ce qu’ils font. Autour d’eux, les miliciens courent à leur poste en bouclant leurs ceintures. Puis une voix d’homme sort de l’eau. C’est un sort, et on l’entend partout où il y a de l’eau, au fond des seaux, dans la soupe des auberges, dans le bassin tout entier. L’homme parle sans élever la voix, comme à un voisin de table.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats tiendront votre port avant midi. Rentrez chez vous et fermez vos volets. Tous ceux qui poseront leurs armes seront encore en vie ce soir, je vous en donne ma parole. Le ciel n’attend pas les empires. »
        </p>
        <p>
          Les joueurs entendent leur grand ennemi pour la première fois, alors aidez-les à le reconnaître. Son nom était au bas de l’ordre qu’ils ont pu trouver au scénario 1, dans la prison. Quant à la phrase sur le ciel et les empires, elle terminait la lettre du Thalmor qu’ils ont lue au scénario 7.
        </p>
        <p>
          S’ils veulent aller le chercher, il y a vingt-cinq navires au large et personne ne sait lequel est le sien. Parler à toute une ville l’a épuisé, et il ne se montrera pas de la journée.
        </p>
        <p>
          Sur le quai, plus personne ne court. Cent miliciens viennent d’entendre qu’ils auront la vie sauve s’ils rentrent chez eux. Plusieurs ont baissé leur pique, et les premiers commencent à reculer vers leur rue.
        </p>
        <Choix
          options={[
            {
              quoi: 'Répondre à Vaelion devant tout le monde',
              test: 'Discours DD 13',
              suite: 'Demandez au joueur ce qu’il crie. Les hommes l’écoutent et reprennent leur poste. L’escouade gagne 1 point de Moral, et on répétera cette réponse dans les tavernes.',
              rate: 'une dizaine d’hommes s’en vont, dont trois de l’escouade. Elle perd 1 point de Moral.'
            },
            {
              quoi: 'Laisser faire Dalia',
              suite: '« J’étais dans un fort où ces gens-là sont entrés, et ils n’ont voulu laisser personne en vie ! Alors ramassez-moi ces piques ! » Les miliciens retournent à leur poste. Ils n’ont pas plus de courage qu’avant, et le Moral ne bouge pas. Si c’est Tarn qui commande, il crie simplement leurs prénoms, l’un après l’autre.'
            }
          ]}
        />

        <BookHeading>Caeso a chevauché toute la nuit</BookHeading>
        <p>
          Un cavalier arrive par la ville, couvert de boue jusqu’à la ceinture. C’est <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, que les joueurs ont connu au palais, au scénario 8. Il a retrouvé la légate dans la ville de Kvatch, et elle a signé l’ordre d’ouvrir l’entrepôt. Mais elle venait de recevoir de mauvaises nouvelles, et il est reparti aussitôt pour prévenir Olvar.
        </p>
        <p>
          « Ils ont attaqué Hauteroche il y a trois jours, et la moitié de la Légion est là-bas. La légate est à Kvatch avec un régiment. Si vous allumez le feu d’alarme, elle viendra, mais il lui faut la journée. Je suis désolé, capitaine. Vous n’aurez personne avant ce soir. »
        </p>
        <p>
          Olvar regarde les voiles, puis il fait allumer le feu. Il va falloir se débrouiller sans aide jusqu’à la nuit.
        </p>
        <Autrement titre="Si le groupe n’a aucun allié">
          <p>
            Personne n’a demandé d’ordre pour lui. Caeso apporte seulement les mauvaises nouvelles, et l’entrepôt reste fermé.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Deux heures pour sauver trois cents familles">
        <p>
          Des chaloupes déposent les premiers soldats sur la plage. Pour entrer dans le quartier, ils doivent passer par la porte du port, et elle est assez étroite pour que vingt miliciens puissent la défendre.
        </p>
        <p>
          Olvar a besoin de deux heures pour emmener les trois cents familles derrière les remparts. Il l’explique aux personnages, puis il regarde de l’autre côté du bassin et s’arrête au milieu d’une phrase.
        </p>
        <p>
          « Ils ont mis des balistes sur ma digue. Trois. »
        </p>
        <p>
          Une baliste est une énorme arbalète posée sur un socle, qui lance des traits gros comme des troncs. Des soldats ennemis ont débarqué sur la digue pendant que tout le monde regardait la plage. Si Olvar y avait envoyé des hommes pendant la nuit, ils n’étaient que dix, et ils rentrent à la nage. Les trois balistes visent la porte du port. L’escouade peut tenir quand même, mais chaque baliste en moins lui redonnera du courage.
        </p>
        <p>
          « Vous n’êtes pas mes soldats, je ne peux rien vous ordonner, dit Olvar. Mais il me faut du monde ici, et il m’en faudrait là-bas. Où est-ce que vous allez ? »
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
              suite: 'Allez directement à « Saboter les balistes de la digue ».'
            },
            {
              quoi: 'Se partager entre les deux',
              suite: 'Jouez une vague à la porte, puis une baliste sur la digue, et recommencez. Comme ça, personne n’attend trop longtemps son tour. Avec un seul personnage à la porte, un problème sur deux reste sans réponse, et l’escouade perd 2 points de Moral à chaque vague. Prévenez les joueurs : elle ne tiendra que si les autres détruisent des balistes.'
            },
            {
              quoi: 'Aller d’abord chercher la pierre',
              prix: 'la première vague',
              suite: 'Caeso montre son ordre, et Olvar jette la clé de l’entrepôt en jurant. Un groupe sans papiers doit forcer la serrure, avec un jet de Crochetage DD 14. Ceux qui portent la pierre à l’abri ne sont pas là pour la première vague. Plus tard, quand la halle prendra feu, vous jouerez « Syllandil propose un échange ».'
            }
          ]}
        />

        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral, c’est le courage des vingt miliciens de la porte. Il dit combien de temps ils vont tenir avant de s’enfuir. Il commence à 5, avec en plus ou en moins les points gagnés et perdus depuis hier soir. Posez un dé au milieu de la table et tournez-le à chaque changement, pour que tout le monde voie le chiffre.
          </p>
          <p>
            L’ennemi attaque en trois vagues, et chaque vague apporte deux problèmes en même temps. Un personnage s’occupe du premier, un autre s’occupe du second, et le reste du groupe peut les Aider, ce qui donne +2 au jet.
          </p>
          <p>
            Le jet est toujours DD 14. Demandez au joueur ce que fait son personnage, puis choisissez la compétence qui correspond. S’il tire à l’arc, c’est Archerie. S’il crie des ordres, c’est Discours.
          </p>
          <p>
            <strong>Le jet est réussi.</strong> Le problème est réglé et le Moral ne bouge pas.
          </p>
          <p>
            <strong>Le jet est raté de moins de 5.</strong> Le problème est réglé aussi, mais le joueur choisit ce que ça coûte : son personnage reçoit 1d6 dégâts, ou l’escouade perd 1 point de Moral.
          </p>
          <p>
            <strong>Le jet est raté de 5 ou plus.</strong> Le problème n’est pas réglé et l’escouade perd 1 point de Moral.
          </p>
          <p>
            <strong>Personne ne s’occupe du problème.</strong> L’escouade perd 2 points de Moral. Prévenez les joueurs avant qu’ils se répartissent le travail.
          </p>
          <p>
            <strong>Le Moral tombe à 0.</strong> L’escouade s’enfuit et l’ennemi prend la porte. Olvar reste en arrière pour couvrir ses hommes, et il est tué. Dalia emmène les survivants à la chapelle de Dibella, derrière les remparts. Passez tout de suite à « La halle brûle et la pierre s’en va ».
          </p>
        </RuleBox>

        <p>
          La charrette de sel est toujours coincée dans la porte, avec un essieu cassé, et personne n’a réussi à la bouger. Les miliciens ont empilé des sacs tout autour pour en faire une barricade, et ils attendent derrière, épaule contre épaule. Josse et Berthe sont avec eux. Si les joueurs ne les ont pas encore rencontrés, présentez-les maintenant : le garçon a seize ans, et Berthe est la boulangère du quai.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>Un bélier remonte la plage</BookHeading>
        <p>
          Une dizaine de soldats avancent sur le sable, serrés sous leurs boucliers, avec un gros tronc pour enfoncer la porte. Ils marchent au pas, et on sent les coups de leurs bottes jusque dans les sacs. Dans le dos des personnages, une pique tombe par terre. Josse vient de lâcher son arme, et il court vers la ville.
        </p>
        <Choix
          titre="Les deux problèmes de la première vague"
          options={[
            {
              quoi: 'Arrêter le bélier',
              test: 'DD 14',
              suite: 'On peut tirer sur les porteurs, ou caler le battant de la porte avec une poutre. Les soldats finissent par lâcher le tronc et ils reculent.',
              rate: 'le bélier frappe la charrette, qui recule d’un pas avec toute la barricade. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'Rattraper Josse',
              test: 'DD 14',
              suite: 'Laissez le joueur trouver les mots, ou l’attraper par le col. Josse reprend sa place, rouge de honte. Ses voisins respirent mieux, parce qu’ils avaient bien envie de le suivre.',
              rate: 'Josse disparaît au coin de la rue et deux autres miliciens partent derrière lui. L’escouade perd 1 point de Moral.'
            }
          ]}
        />

        <BookHeading>Un mage se cache derrière une barque</BookHeading>
        <p>
          Une demi-heure plus tard, l’ennemi envoie un mage. Il s’abrite sur la plage derrière une barque retournée, et il lance des éclairs. La foudre saute d’un bouclier à l’autre, puis la charrette prend feu. Une fumée épaisse avale toute la porte, et un milicien vient de frapper son propre voisin.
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
          Avant la troisième vague, montrez ce qui arrive dans le quartier. Un trait énorme, tiré depuis un navire, arrache la façade d’une maison, et elle s’écroule en travers de la rue du sud. Les dernières familles passaient par là pour rejoindre les remparts. Elles font demi-tour vers le quai, mais la grande rue est pleine de monde et on n’y avance presque plus.
        </p>

        <BookHeading>Des soldats descendent par les toits</BookHeading>
        <p>
          Au bout d’une heure, des soldats posent des échelles et grimpent sur les maisons qui touchent le mur. Ils veulent redescendre de l’autre côté, dans le dos de l’escouade.
        </p>
        <p>
          Au même moment, on entend la voix de Berthe, et elle vient de la plage. Elle est tombée du mauvais côté de la barricade, blessée à la jambe, et elle appelle ses camarades par leur prénom. Plusieurs sont prêts à sortir la chercher, et s’ils sortent, ils se feront tuer.
        </p>
        <Choix
          titre="Les deux problèmes de la troisième vague"
          options={[
            {
              quoi: 'Chasser les soldats des toits',
              test: 'DD 14',
              suite: 'On peut monter les attendre là-haut, ou faire tomber leurs échelles. Aucun ne redescend derrière l’escouade.',
              rate: 'deux soldats sautent au milieu de l’escouade et blessent plusieurs hommes avant d’être tués. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'S’occuper de Berthe',
              test: 'DD 14',
              suite: 'On peut courir la chercher et la ramener sur son dos. On peut aussi convaincre les autres de ne pas sortir. Dans ce cas, tout le monde l’entend appeler jusqu’à ce qu’elle se taise.',
              rate: 'des soldats ennemis arrivent les premiers auprès d’elle. L’escouade perd 1 point de Moral.'
            }
          ]}
        />
        <p>
          Pendant cette vague, dites aux joueurs qu’Odalie passe derrière eux en tenant Nilo par la manche. Elle a peur que le petit soit écrasé dans la grande rue, alors elle va attendre dans la halle aux filets avec ses voisins. Ils sont quarante en tout.
        </p>
        <Autrement titre="Si un joueur veut les emmener ailleurs">
          <p>
            Son personnage peut quitter la porte et les conduire jusqu’aux remparts, en portant Nilo sur ses épaules. Il ne fait pas de jet, mais il manque cette vague. Odalie et Nilo sont sauvés, et plus rien ne peut leur arriver aujourd’hui. Leurs voisins, eux, sont entrés dans la halle.
          </p>
        </Autrement>
        <p>
          Puis l’ennemi recule, et l’escouade peut enfin poser ses boucliers. Passez à « La halle brûle et la pierre s’en va ».
        </p>

        <BookHeading>Saboter les balistes de la digue</BookHeading>
        <p>
          La digue est glissante et large de quelques pas seulement. Les trois balistes sont alignées dessus, à trente pas l’une de l’autre, avec deux soldats autour de chacune. À chaque tir, le câble claque si fort qu’on l’entend depuis le quai. Les soldats ne regardent que la porte du port.
        </p>
        <p>
          On peut traverser le bassin couché au fond d’une barque, sous une bâche qui sent le poisson. On peut aussi y aller à pied, du côté du large, où la marée basse a découvert un banc d’algues qui longe la digue. Ce chemin part de la plage, donc il faut sortir par la porte du port avant que la première vague arrive.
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
              suite: 'Jouez le combat. Si l’un des deux soldats est encore debout à la fin du deuxième tour, il donne l’alerte. Une fois la place libre, on casse la baliste sans jet et l’escouade gagne 1 point de Moral.'
            },
            {
              quoi: 'Mettre le feu à la réserve d’huile',
              test: 'Destruction DD 14',
              suite: 'Les soldats trempent leurs traits dans l’huile pour les enflammer, et ils ont rangé les tonneaux entre les deux balistes les plus proches de la plage. Tout explose, et ces deux balistes avec. L’escouade gagne 2 points de Moral, mais l’alerte est donnée.',
              rate: 'l’huile brûle sans toucher les balistes, et l’alerte est donnée.'
            }
          ]}
        />
        <p>
          Un joueur voudra sûrement retourner une baliste contre la plage. Laissez-le faire et décrivez les soldats qui plongent derrière leurs chaloupes. Ça compte comme une baliste détruite.
        </p>
        <p>
          Quand l’alerte est donnée, trois soldats et un mage de bataille arrivent en courant depuis la plage. Leurs chiffres sont dans le tableau des adversaires, après le dernier assaut. Le groupe peut se battre pour finir le travail, ou plonger dans le bassin et rentrer à la nage, sans jet.
        </p>
        <Autrement titre="Si tout le groupe est sur la digue">
          <p>
            Ne jouez pas les vagues et oubliez le Moral. Si le groupe détruit au moins une baliste, Dalia réussit à tenir la porte. S’il n’en détruit aucune, l’ennemi prend la porte et Olvar est tué.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La halle brûle et la pierre s’en va">
        <p>
          Lancez cette scène après la troisième vague, ou dès que l’ennemi a pris la porte. Ceux qui étaient sur la digue rentrent en barque et débarquent où ils veulent sur le quai.
        </p>
        <p>
          Si le groupe a déjà mis la pierre à l’abri, lisez seulement le premier paragraphe du texte, puis passez à « Syllandil propose un échange ».
        </p>
        <ALire>
          <p>
            Un trait enflammé arrive de la mer, passe au-dessus de vous en sifflant et crève le toit de la halle aux filets. Il y a du goudron et de la corde sèche là-dedans, et les flammes courent d’un bout à l’autre du toit. La grande porte s’entrouvre à peine, puis se bloque. Derrière, on frappe, et on crie.
          </p>
          <p>
            Au même moment, tout au nord du quai, des hommes en armure dorée sortent de l’entrepôt numéro 7. Quatre d’entre eux portent une caisse. Un cinquième marche devant et leur montre une chaloupe, amarrée au pied des marches.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          Un voisin arrive en courant et crie qu’Odalie et Nilo sont dans la halle, sauf si un personnage les a déjà mis à l’abri. Quarante personnes sont enfermées au sud, la pierre s’en va au nord, et il y a deux cents pas entre les deux.
        </p>
        <p>
          Si l’escouade tient toujours la porte, elle ne peut pas quitter son poste, car l’ennemi se regroupe déjà sur la plage. Dalia le crie aux personnages. « Si je vous donne mes hommes, ils entrent ! Allez-y, vous ! »
        </p>
        <p>
          Laissez les joueurs se disputer une minute, puis demandez à chacun où il court.
        </p>
        <p>
          Si l’ennemi a pris la porte du port, ses soldats laissent quand même les gens approcher du feu.
        </p>
        <p>
          Le chef des voleurs est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un vieux Haut-Elfe aux manières de professeur, chargé par le Thalmor d’acheter les pièces du géant de métal. Les joueurs l’ont peut-être vu au scénario 4, où il présidait une réunion secrète. Les voleurs sont entrés dans le bassin par la passe, en chaloupe, pendant que tout le monde se battait au sud. Personne ne gardait plus l’entrepôt, parce qu’Olvar a désobéi et envoyé ses gardes évacuer les familles. Syllandil sait reconnaître l’éthérium, et il est venu en personne pour être sûr qu’on emporte la bonne caisse.
        </p>
        <Autrement titre="Si le chef des voleurs est quelqu’un d’autre">
          <p>
            Si Cassian est retourné travailler pour le Thalmor, c’est lui qui commande les quatre soldats, et Syllandil n’est pas là. Si Syllandil est mort, prenez un officier du Thalmor.
          </p>
        </Autrement>
        <Choix
          titre="Sauver les gens ou la pierre"
          options={[
            {
              quoi: 'Courir à la halle',
              suite: 'Les voleurs ont le temps de mettre la caisse dans la chaloupe. Jouez « Ouvrir la halle avant que le toit tombe ».'
            },
            {
              quoi: 'Courir à l’entrepôt',
              suite: 'Le groupe arrive avant que la caisse soit à bord. Jouez « Reprendre la pierre aux voleurs ». Pendant ce temps, les derniers hommes d’Olvar essaient d’ouvrir la halle, mais ils ne sauvent que vingt personnes sur quarante. Si Odalie et Nilo étaient dedans, Nilo est vivant et Odalie est morte.'
            },
            {
              quoi: 'Se séparer',
              suite: 'Le groupe peut tout sauver ou tout rater. Jouez les deux scènes en même temps : un tour de combat au nord, puis le jet pour ouvrir la halle au sud, puis la suite du combat.'
            }
          ]}
        />

        <BookHeading>Ouvrir la halle avant que le toit tombe</BookHeading>
        <p>
          La halle n’a qu’une seule porte, et une poutre du toit est tombée en travers, à l’intérieur. Plus les gens poussent, plus ils la coincent. Quand les personnages s’approchent, ils voient des doigts passer par la fente. Si Nilo est dedans, ils l’entendent compter tout haut, parce que sa grand-mère lui a dit de compter jusqu’à ce qu’on ouvre.
        </p>
        <p>
          Avant le jet, demandez à chaque joueur présent ce que fait son personnage. L’un peut parler à Nilo par la fente, un autre faire reculer la foule qui pousse, un autre jeter des seaux d’eau sur la porte. Ces gestes comptent comme une Aide, avec le +2 habituel. Le groupe n’a qu’un seul jet pour les sortir de là. Si les joueurs préfèrent ouvrir un trou dans le mur de planches, à la hache ou par magie, c’est le même jet, avec la compétence qui convient. Pendant ce temps, un personnage libre peut encore courir vers le nord et empêcher la chaloupe de partir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dégager la porte',
              test: 'Athlétisme ou Altération DD 15',
              suite: 'Les quarante personnes sortent en toussant. Nilo se plante au milieu du quai et les compte une par une. Si le jet est raté de moins de 5, tout le monde est sauvé aussi, mais un morceau de toit tombe sur le personnage qui tient la porte et il reçoit 1d8 dégâts.',
              rate: 'le personnage reçoit 1d8 dégâts, et la porte s’ouvre trop tard pour quatre personnes. Nilo et Odalie sortent. Nilo compte tout le monde, s’arrête à trente-six, et recommence.'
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
          Si personne n’a coulé la chaloupe, la pierre n’est pas perdue pour autant. Un orage éclate juste après le dernier assaut, et une vague retourne la chaloupe dans la passe. Des pêcheurs retrouvent la caisse à la nuit, contre les rochers du nord. Mais le choc a fêlé la pierre. Le navire du groupe volera quand même, avec un défaut qu’on appelle une avarie. Notez-le pour le scénario 11.
        </p>

        <BookHeading>Reprendre la pierre aux voleurs</BookHeading>
        <p>
          Le groupe affronte les quatre soldats et leur chef, qui veulent surtout partir avec la caisse. Pendant que les uns se battent, les autres la tirent vers l’eau. Quand deux soldats sont hors de combat, ou quand le chef a perdu la moitié de sa Santé, les voleurs abandonnent. Ils sautent dans la chaloupe et laissent la caisse sur le quai. La pierre est intacte.
        </p>
        <p>
          L’entrepôt est loin de la porte du port. Les personnages qui se battent ici ne seront pas revenus à temps pour le dernier assaut.
        </p>
        <Autrement titre="Si Cassian commande les voleurs">
          <p>
            Les joueurs peuvent lui parler, parce qu’il n’a aucune envie d’être là. « S’il vous plaît, reculez. Je les ai cachés à deux rues d’ici, et si je rentre sans cette caisse, on nous pend tous les trois. »
          </p>
          <p>
            Si le groupe promet d’abriter Tomas et Linneve et réussit un jet de Discours DD 14, Cassian se bat à ses côtés contre les quatre soldats, et ses compagnons partiront demain pour le bastion. Si le jet est raté, ou si le groupe ne promet rien, il s’excuse et il attaque.
          </p>
        </Autrement>
        <Autrement titre="Si les voleurs gagnent ou si personne ne bouge">
          <p>
            La chaloupe part avec la pierre. L’orage la retourne dans la passe, et on retrouve la pierre fêlée. Si personne n’est allé aider à la halle, vingt personnes y meurent, dont Odalie si elle était dedans.
          </p>
        </Autrement>
        <p>
          Si Odalie est morte parce que le groupe a choisi la pierre, ne faites pas la leçon aux joueurs. Montrez Nilo sur le quai. Il arrête les passants l’un après l’autre pour leur demander où est sa grand-mère, et il finit par le demander au personnage qui lui racontait l’évasion hier soir. Laissez le joueur répondre.
        </p>

        <BookHeading>Syllandil propose un échange</BookHeading>
        <p>
          Jouez cette scène si le groupe avait déjà pris la pierre avant l’incendie. Syllandil a trouvé l’entrepôt vide. Il sait que des étrangers réclamaient cette caisse depuis trois jours, donc il devine qui s’est servi. Il descend le quai avec ses quatre soldats, les place devant la porte de la halle en feu et fait appeler les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent. Donnez-moi la pierre, et mes soldats ouvriront cette porte avec vous. Mais décidez-vous, s’il vous plaît. Le toit ne tiendra plus très longtemps. »
        </p>
        <p>
          Si on lui répond que c’est lui qui les laisse brûler, il a l’air sincèrement blessé. « Moi ? J’attends votre réponse. » Si on lui rappelle que Vaelion avait promis la vie sauve aux habitants, il baisse un peu la voix. « Ce trait visait la porte, pas la halle. Je le regrette. Aidez-moi à réparer cette erreur. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la pierre',
              suite: 'Syllandil tient parole. Ses soldats soulèvent la poutre avec le groupe, et les quarante personnes sortent vivantes. Il part avec la pierre, mais l’orage retourne sa chaloupe dans la passe. Des pêcheurs rapportent la pierre le soir, et elle est fêlée. Notez une avarie pour le scénario 11.'
            },
            {
              quoi: 'Se battre devant la halle',
              suite: 'Les voleurs abandonnent quand deux soldats sont hors de combat, ou quand leur chef a perdu la moitié de sa Santé. La pierre reste intacte. Ensuite, il faut dégager la porte comme dans « Ouvrir la halle avant que le toit tombe ». La porte du port est juste à côté, donc le groupe peut encore y retourner pour le dernier assaut.'
            },
            {
              quoi: 'Lui donner une fausse caisse',
              suite: 'Syllandil pose la main dessus et ne sent rien vibrer. « Vous avez une autre idée ? » Derrière lui, un morceau du toit tombe. Il faut donner la vraie pierre ou se battre.'
            },
            {
              quoi: 'S’en aller',
              suite: 'Quand Syllandil comprend que personne ne viendra, il fait ouvrir la porte, mais il est trop tard pour la moitié des gens. Vingt personnes sortent. Si Odalie était dedans, elle est morte.'
            }
          ]}
        />
        <Autrement titre="Si Cassian est à la place de Syllandil">
          <p>
            Il propose le même échange, à sa manière. « Bonjour. Je suis désolé qu’on se retrouve comme ça. Sans la pierre, on pend Tomas et Linneve avec moi. Donnez-la-moi, et on ira tous ensemble soulever cette poutre. » Ici aussi, si le groupe promet de les abriter et réussit un jet de Discours DD 14, Cassian change de camp.
          </p>
        </Autrement>

        <BookHeading>Retrouver le petit cristal perdu</BookHeading>
        <p>
          Si les personnages ont toujours le fragment, sautez ce passage. C’est le petit cristal d’éthérium, grand comme un pouce, qu’ils ont trouvé dans une ruine au scénario 6. S’ils l’ont perdu au scénario 7, ils doivent absolument le reprendre ici. C’est la clé d’une machine qui les attend sur la lune, et sans elle ils ne pourront pas finir la campagne.
        </p>
        <p>
          Le chef des voleurs le porte autour du cou, dans un étui de plomb. Deux morceaux d’éthérium vibrent quand on les rapproche, et il s’en est servi pour reconnaître la bonne caisse.
        </p>
        <p>
          Si les personnages se battent contre lui, l’étui tombe pendant la bagarre. Si la chaloupe coule près du quai, on repêche l’étui avec la caisse. Si Cassian change de camp, il le rend de lui-même.
        </p>
        <p>
          Dans tous les autres cas, la chaîne s’est cassée sur le quai et Nilo a ramassé l’étui. Il l’apporte au personnage qu’il aime bien, en lui expliquant que ça chatouille les doigts.
        </p>
      </BookSection>

      <BookSection title="Un dernier assaut avant l’orage">
        <p>
          Les deux heures sont presque passées, et presque toutes les familles sont à l’abri. Le ciel est devenu noir au-dessus de la flotte. L’ennemi essaie une dernière fois de prendre la porte du port, et un officier du Thalmor enjambe les restes de la charrette avec deux soldats.
        </p>
        <p>
          Si l’ennemi a déjà pris la porte, ou si tout le groupe était sur la digue pendant les vagues, cet assaut n’a pas lieu. Passez directement à l’orage, juste après les choix.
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
              suite: 'Enlevez ces 2 points. S’il en reste au moins 1, Dalia repousse l’officier et la porte a tenu. À 0, l’ennemi prend la porte et Olvar est tué.'
            }
          ]}
        />
        <p>
          Puis l’orage éclate. Les vagues passent par-dessus la digue, et la flotte doit s’éloigner de la côte pour ne pas s’y briser. La bataille s’arrête là.
        </p>
        <p>
          Si l’ennemi a pris la porte, les soldats déjà débarqués gardent le quai et ne vont pas plus loin. Ils laissent passer les habitants sans armes. Vaelion l’avait promis, et il tient parole. Le soir, leur flotte est loin et le régiment de Serena entre dans le quartier. Ils n’ont plus de bateaux pour fuir, et ils se rendent.
        </p>

        <BookHeading>Si tout le groupe est fait prisonnier</BookHeading>
        <p>
          Si tous les personnages tombent pendant un combat, la partie n’est pas finie. Le Thalmor veut les interroger, donc il les prend vivants. Ils se réveillent attachés au fond d’un navire qui tangue de plus en plus fort. La pierre est à bord, et le fragment aussi.
        </p>
        <p>
          Laissez-les défaire leurs liens. À ce moment-là, l’orage jette le navire contre les rochers, au nord du port. Dans la panique, ils reprennent les deux cristaux et rentrent à pied sous la pluie. La grosse pierre est fêlée, et chacun a perdu une partie de ses affaires.
        </p>
        <p>
          Il faut aussi savoir ce qui s’est passé à Anvil sans eux. Si le dernier assaut n’avait pas encore eu lieu, appliquez « Laisser l’escouade seule ». Si la halle était encore fermée, vingt habitants sont morts, dont Odalie si elle était dedans.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Trois arrivent sur la digue après l’alerte, quatre sont avec les voleurs, deux au dernier assaut. Ils visent le personnage qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1 sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste loin, caché dans la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1 au dernier assaut', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Se retire à la moitié de sa Santé. Syllandil et Cassian ont le même profil.' }
        ]}
      />

      <BookSection title="La nuit dans la chapelle de Dibella">
        <p>
          Gardez une demi-heure pour cette scène, elle compte autant que la bataille. On soigne les blessés chez Dibella, la déesse de la beauté et de l’amour, dans la grande chapelle derrière les remparts. La caisse avec la pierre est là aussi. Le groupe l’a apportée, ou bien des pêcheurs viennent de la poser par terre, encore toute mouillée.
        </p>
        <ALire>
          <p>
            La pluie tape si fort sur le toit qu’il faut hausser la voix. On a poussé les bancs contre les murs et couché les blessés au milieu, sous une grande statue de femme qui tient une fleur. Des voisines déchirent des draps. Un vieux pêcheur dort assis contre une colonne, sa pique encore dans la main.
          </p>
          <p>
            La caisse est posée dans un coin, et les bougeoirs tremblent quand on passe à côté. Dehors, des chevaux s’arrêtent. Une femme aux cheveux gris entre, trempée, avec un manteau rouge qui goutte sur les dalles. Elle s’accroupit près de chaque blessé, l’un après l’autre. Puis elle se relève et vient vers vous.
          </p>
        </ALire>
        <p>
          Avant qu’elle prenne la parole, montrez Nilo. Il dort contre Odalie, et il se réveille juste assez pour réclamer la fin de l’histoire. Si sa grand-mère est morte, il est assis tout seul à côté de la caisse. Ne dites rien de plus et laissez faire les joueurs.
        </p>
        <p>
          Si quelqu’un a ramené Berthe, elle est couchée près de l’entrée, la jambe bandée, et elle cherche déjà qui pourrait allumer son four demain matin.
        </p>

        <BookHeading>Serena s’assoit sur la caisse</BookHeading>
        <p>
          La femme aux cheveux gris est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande la Légion. Elle a vu le feu d’alarme et marché toute la journée avec son régiment, mais la bataille était finie quand elle est arrivée. Elle s’assoit sur la caisse, parce que tous les bancs sont pris.
        </p>
        <p>
          « Combien d’hommes avez-vous perdus, capitaine ? »
        </p>
        <p>
          « Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini de chercher. » S’il est mort, c’est Dalia qui répond, et elle doit s’y reprendre à deux fois.
        </p>
        <p>
          Caeso tend à la légate un papier trouvé sur un officier ennemi. C’est une liste d’ordres. Le Thalmor demande à ses hommes de lui rapporter de l’éthérium, des savants vivants et des tablettes des Dwemers, un peuple d’ingénieurs disparu depuis très longtemps. Serena lit tout, puis elle montre la dernière ligne au groupe.
        </p>
        <p>
          « Lisez ça. “Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor.” Toute cette flotte est venue pour qu’on regarde ailleurs. Mes espions me parlent d’une machine énorme, là-bas. Et pendant qu’on se battait, cinq hommes sont allés droit à cette caisse. »
        </p>
        <p>
          Aidez les joueurs à faire le lien. Dans la prison du scénario 1, ils ont pu trouver une liste d’achats du Thalmor. Il y avait des centaines de morceaux de vieilles machines, et tout partait déjà pour Alinor.
        </p>
        <p>
          Serena pose la main sur la caisse, et la retire quand elle la sent vibrer.
        </p>
        <p>
          « Ils veulent aller sur Masser, comme vous. Je ne sais pas ce qu’ils y cherchent, et je veux que vous y soyez avant eux. Partez à l’aube. Le Conseil va m’ordonner de vous reprendre cette pierre, et j’aimerais mieux que vous soyez déjà loin. »
        </p>
        <p>
          Elle pose une condition. Caeso part devant et s’installe au bastion, la forteresse du groupe. Il embauchera les ouvriers et il écrira à la légate pour lui raconter ce qui s’y passe. Personne n’avait prévenu Caeso. Il demande d’une petite voix s’il y aura une chambre avec une fenêtre.
        </p>
        <Autrement titre="Si Serena était venue les arrêter">
          <p>
            Serena est fâchée si le groupe a refusé tous les alliés au scénario 8, ou s’il a donné à Vedran, l’envoyé de Morrowind, une copie du journal des Dwemers sans la prévenir.
          </p>
          <p>
            « J’avais ceci pour vous. » Elle sort un ordre d’arrestation de sa cuirasse, le regarde et le replie. « Ce soir, j’ai plus besoin d’un navire que d’un procès. Mais je n’ai pas oublié. »
          </p>
          <p>
            Elle laisse partir la pierre comme prévu. Mais si elle était l’alliée du groupe, elle ne l’est plus. Au scénario 11, sa signature n’aidera personne.
          </p>
        </Autrement>

        <BookHeading>Le départ d’Anvil</BookHeading>
        <p>
          Si Olvar est vivant, il vient s’asseoir avec le groupe. Il a gardé cette caisse pendant un mois, et il veut enfin savoir pourquoi. « Bon. Maintenant, dites-moi ce qu’il y avait dans cette boîte. »
        </p>
        <p>
          Laissez les joueurs lui expliquer. Il écoute jusqu’au bout, puis il demande une plume et signe un ordre écrit de la Légion. Au scénario 11, les personnages devront convaincre Hestor Valens, qui garde un dépôt de l’armée, et ce papier leur donnera +2.
        </p>
        <p>
          Si le groupe a promis une place à Tomas et Linneve, les compagnons de Cassian, ils montent dans le chariot de Caeso, et Tomas parle déjà au cocher. Cassian les regarde partir. Il reste à Anvil, où Dalia manque de bras.
        </p>
        <p>
          Laissez les joueurs dire au revoir à qui ils veulent. À l’aube, leur chariot passe devant la sirène de pierre et quitte la ville par la route de l’est, sous la pluie. Arrêtez la partie ici.
        </p>
        <p>
          Gardez le reste pour vous. Pendant la bataille, près d’Alinor, on a posé la dernière pièce du Numidium, le géant de métal. Le scénario 10 commence trois jours plus tard, dans une auberge au bord d’un fleuve, quand le sol se met à trembler.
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
