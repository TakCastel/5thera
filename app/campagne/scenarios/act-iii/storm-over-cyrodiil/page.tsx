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
          Ce soir, vos joueurs vont défendre un port et ses habitants contre une flotte entière. Ils viennent à Anvil, sur la côte ouest de l’Empire, chercher une énorme pierre d’éthérium. Ce cristal bleu fera voler le navire qu’on leur construit en secret pour atteindre Masser, la grande lune rouge.
        </p>
        <p>
          La pierre est enfermée dans un entrepôt, et le capitaine du port ne peut pas l’ouvrir sans un ordre écrit. Pendant trois jours d’attente, le groupe mange et rit avec les gens du quai. Au quatrième matin, les Hauts-Elfes débarquent, et ces nouveaux amis se retrouvent sur leur chemin.
        </p>
        <p>
          Au plus fort de la bataille, une halle prend feu avec quarante personnes à l’intérieur, au moment où des voleurs emportent la pierre à l’autre bout du quai. Les joueurs devront choisir leur côté, et ils ne pourront peut-être pas tout sauver. La pierre leur reviendra de toute façon, intacte ou fêlée, mais leurs amis du quai peuvent mourir pour de bon.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, un très vieil archimage haut-elfe, est le grand ennemi de la campagne. Il possède déjà un navire volant, et cette pierre devait le porter jusqu’à Masser. Le mois dernier, la douane d’Anvil l’a saisie avec de faux papiers, sans comprendre à quoi elle servait. S’il ne la récupère pas, Vaelion devra soulever son navire par sa seule magie, et il arrivera sur la lune épuisé, face au groupe.
        </p>
        <p>
          Il dirige les travaux du Thalmor, le parti au pouvoir chez les Hauts-Elfes, et un greffier corrompu lui a vendu le numéro de l’entrepôt. Une poignée de voleurs suffirait donc à reprendre la pierre. La flotte sert à autre chose. Près d’Alinor, leur capitale, les Hauts-Elfes achèvent le Numidium, un géant de métal capable d’écraser une ville, et l’Empire ne doit rien remarquer avant qu’il marche. Trois jours plus tôt, d’autres navires ont attaqué Hauteroche, une province du nord-ouest, et la moitié de la Légion, l’armée impériale, y a couru. Aujourd’hui, c’est le tour d’Anvil.
        </p>
      </BookSection>

      <BookSection title="Trois jours devant un entrepôt fermé">
        <BookHeading>Qui est à Anvil ce soir</BookHeading>
        <p>
          Relisez vos notes des scénarios 1 et 7, puis cochez les lignes vraies à votre table. Elles décident aussi du chef des voleurs.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Dalia a survécu au scénario 1.</strong> La sergente commande ici les vingt miliciens du port, « l’escouade ».
          </li>
          <li>
            <strong>Dalia est morte.</strong> Donnez toutes ses scènes au caporal Tarn, un pêcheur entré dans la milice le mois dernier. Il n’a jamais vu de bataille et il l’avoue.
          </li>
          <li>
            <strong>Cassian est resté en bons termes avec le groupe.</strong> Cet ancien capitaine mercenaire se cache à l’auberge avec Tomas et Linneve, ou avec le survivant des deux. Syllandil, un inquisiteur du Thalmor, commandera les voleurs.
          </li>
          <li>
            <strong>Le groupe a pris à Cassian ses armes et ses mules, ou tué un de ses compagnons désarmé.</strong> Le Thalmor l’a repris à son service en le menaçant de la corde. Il commandera les voleurs, et vous ne le montrez pas avant.
          </li>
          <li>
            <strong>Tous les autres cas.</strong> Cassian n’est pas à Anvil, et Syllandil commandera les voleurs.
          </li>
        </ul>

        <BookHeading>La sirène à l’entrée de la ville</BookHeading>
        <p>
          Après huit jours de route, le groupe entre à Anvil et passe devant une immense sirène de pierre. Elle ne porte aucune inscription, et elle est plus vieille que la ville bâtie autour d’elle. Les habitants se disputent à son sujet depuis des siècles.
        </p>
        <p>
          Faites naître cette dispute au premier repas, entre deux dockers. L’un reconnaît la Selkie de West Skerry, une fille-phoque qui guide les marins dans le brouillard de la côte. L’autre soutient que c’est Azura, la déesse du crépuscule, sculptée par un peuple de la mer. Ils prennent les personnages pour juges. Notez la version gagnante, car on la reverra au matin de la bataille.
        </p>

        <BookHeading>Olvar déteste cette caisse</BookHeading>
        <p>
          Le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj> commande le port, un manteau de pêcheur jeté sur sa cuirasse rouillée. À cinquante ans, il dort trois heures par nuit et connaît le prénom de tous les enfants du quai. Depuis le printemps, il réclame des renforts pour eux. La capitale lui a répondu de protéger d’abord l’entrepôt numéro 7.
        </p>
        <p>
          « Trois cents familles, et on me fait garder une boîte ! Vous savez ce qu’il y a dedans ? Non, taisez-vous. Je serais capable de la jeter à l’eau. »
        </p>
        <p>
          Demandez aux joueurs quel laissez-passer ils lui tendent. Leur allié du scénario 8 le leur a remis au départ. Olvar le lit et le leur rend.
        </p>
        <p>
          « Avec ça, vous pouvez vous promener dans mon port. Ma caisse, elle, ne sort que sur un ordre de la légate Serena, apporté par son secrétaire. Il s’appelle Caeso, il devrait déjà être là, et si vous le croisez, dites-lui de courir. »
        </p>
        <p>
          Serena, la générale de la Légion dans la région, inspecte les forts de l’ouest, et Caeso la cherche. Aucun jet ne fera changer Olvar d’avis, même avec un sauf-conduit signé d’elle. « Si je désobéis, on me remplace. Par quelqu’un qui obéira, lui, et qui laissera brûler le quartier. »
        </p>
        <Autrement titre="Si le groupe a refusé tous les alliés">
          <p>
            Il voyage sous un faux nom, sans laissez-passer, et Olvar le chasse de l’entrepôt. Personne n’a demandé d’ordre pour lui. Il devra forcer la serrure, cette nuit ou pendant la bataille.
          </p>
        </Autrement>

        <BookHeading>Dalia recrute à l’auberge</BookHeading>
        <p>
          Le premier soir, la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> pose son verre au milieu de la table du groupe et tire une chaise. La dernière fois, elle barrait une porte de Fort Brisegrès, la prison en flammes, pour protéger deux soldats blessés.
        </p>
        <p>
          « Poussez-vous un peu. J’ai crié toute la journée sur des boulangers. »
        </p>
        <p>
          Donnez des nouvelles des deux blessés. Portés par le groupe, ils ont survécu, et l’un vient d’avoir une fille. Sans son aide, l’un est mort sur la route. Dalia a creusé la tombe seule, et elle le dit sans reproche, en regardant son verre.
        </p>
        <p>
          Elle est surtout venue demander un service. Ses vingt recrues n’ont jamais combattu, et elle voudrait une heure d’entraînement avec des gens sortis vivants de Brisegrès. Si un personnage accepte, jouez la leçon. Josse, seize ans, serre sa pique à deux mains et veut savoir si on a peur, la première fois. Berthe, la boulangère du quai, corrige la position de tout le monde, y compris celle du professeur. Les joueurs combattront à côté d’eux.
        </p>

        <BookHeading>Cassian cherche deux lits</BookHeading>
        <p>
          Si <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est là en ami, il attend le deuxième soir, au fond de la salle, assis face à la porte. Au scénario 7, le Thalmor l’avait payé pour voler la découverte du groupe, et pour tuer les témoins. Il a épargné tout le monde. Depuis, sa tête est mise à prix, et celles de Tomas et de Linneve avec.
        </p>
        <p>
          « Linneve sait se cacher. Tomas, lui, a déjà raconté notre vie à l’aubergiste. Il paraît que vous avez une forteresse. Vous n’auriez pas deux lits ? »
        </p>
        <p>
          Il parle du bastion, le refuge des personnages, où l’on construit leur navire. Si on lui propose un troisième lit, il refuse en souriant. « Non, merci. Moi, on me suit. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Accueillir ses compagnons',
              suite: 'Cassian serre toutes les mains, deux fois celle du plus méfiant. Demain, il défendra la porte avec l’escouade, et vous notez dès ce soir +1 au Moral de celle-ci. Une dette du groupe envers lui est effacée.'
            },
            {
              quoi: 'Refuser',
              suite: '« Je comprends. Il fallait que je demande. » Il embarque dans la nuit avec les siens, et la campagne ne le reverra plus.'
            }
          ]}
        />

        <BookHeading>Nilo veut l’histoire de l’évasion</BookHeading>
        <p>
          Jouez la troisième soirée en détail, car la flotte arrive à l’aube. L’auberge est pleine, et chaque joueur choisit l’occupation de son personnage.
        </p>
        <p>
          Un petit garçon grimpe sur le banc, à côté du plus grand du groupe, qu’il suit partout depuis trois jours. Nilo a sept ans. Il vient d’apprendre à compter, et il s’entraîne sur tout, les marches, les mouettes, les dents du cuisinier. Sa grand-mère Odalie répare les filets du port et l’élève seule.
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
          Donnez la parole au joueur, et interrompez-le avec les questions de Nilo. Combien de portes ? Et le méchant, il était grand comment ? À la question de savoir qui lui a parlé de la prison, l’enfant répond : « Personne. J’étais sous la table. » Puis il s’endort au milieu d’une réponse, contre le bras du personnage, et il réclamera la suite demain.
        </p>
        <p>
          Odalie en profite pour finir son verre. Elle avait l’âge de Nilo pendant la Grande Guerre, il y a une soixantaine d’années, quand les Hauts-Elfes ont pris Anvil. Sa mère l’avait cachée sous les cordages de la halle aux filets, et aucun soldat n’y est entré. Si on l’interroge, elle raconte cela en une phrase, puis elle regarde par la fenêtre. « Rentrez votre linge. Demain, avant le soir, ça va souffler. »
        </p>

        <BookHeading>Olvar étale son plan sur un tonneau</BookHeading>
        <p>
          Quand la salle s’est vidée, Olvar rejoint le groupe avec une carte roulée sous le bras. Des pêcheurs ont aperçu des voiles, très loin.
        </p>
        <p>
          « Vous les avez déjà combattus, vous. Moi, je regarde ce dessin depuis une heure et je n’y vois plus rien. Qu’est-ce que j’ai oublié ? »
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="port" />
        <p>
          Donnez le plan aux joueurs et faites parler Olvar. Le quai s’étire sur deux cents pas, entre l’entrepôt numéro 7, au nord, et la halle aux filets, un grand hangar en bois, au sud. À côté de la halle, une porte étroite s’ouvre sur la plage. En face, une digue protège l’eau calme du bassin, et les bateaux sortent par la passe, tout près de l’entrepôt.
        </p>
        <p>
          Le quartier du port a grandi hors des remparts, parce que les marins veulent dormir près de leurs bateaux. Trois cents familles y vivent. Pour toute la ville, Olvar dispose de cinquante légionnaires et de cent miliciens, des boulangers et des marins armés d’une pique, dont les vingt de la porte.
        </p>
        <p>
          Deux dangers lui ont échappé. Une charrette de sel, l’essieu cassé, bloque un battant de la porte. Quant à la digue, deux vieux gardes y jouent aux dés, alors que des archers y tiendraient tout le quai sous leurs tirs. Une bonne idée pour l’un ou l’autre rapporte +1 au Moral de l’escouade, une seule fois.
        </p>
        <p>
          Les joueurs voudront peut-être évacuer le quartier dès ce soir. Olvar frappe aux portes avec eux. La plupart des gens ont déjà vu passer cent fois des voiles au large, et ils se recouchent. Une vieille voisine ouvre pourtant tout habillée, un sac à la main, et une dizaine de familles la suivent derrière les remparts. Odalie promet de partir au matin, car elle ne veut pas réveiller Nilo.
        </p>

        <BookHeading>Voler la pierre pendant la nuit</BookHeading>
        <p>
          Deux légionnaires tournent autour de l’entrepôt. À chaque ronde, la porte reste sans surveillance le temps de compter jusqu’à cinquante. À l’intérieur, des centaines de caisses se ressemblent, mais les clous de l’une d’elles tremblent tout seuls dans le noir. L’éthérium fait vibrer le métal. La pierre a la taille d’une tête, sa caisse celle d’un tonnelet, et il faut deux porteurs.
        </p>
        <Choix
          options={[
            {
              quoi: 'Forcer la serrure cette nuit',
              test: 'Crochetage DD 14',
              suite: 'La pierre est à eux, et les joueurs choisissent sa cachette. Olvar n’en saura rien avant la bataille. Demain, les voleurs découvriront un entrepôt vide. Vous jouerez alors « Syllandil propose un échange ».',
              rate: 'un garde crie. Le groupe s’échappe sans être reconnu, mais la caisse n’a pas bougé et Olvar double les rondes.'
            },
            {
              quoi: 'Patienter jusqu’au matin',
              suite: 'Caeso arrivera à l’aube avec l’ordre signé, en même temps que la flotte.'
            }
          ]}
        />
        <Autrement titre="Si le groupe s’enfuit d’Anvil avec la pierre">
          <p>
            La bataille a lieu sans lui. La porte tombe, Olvar meurt, et la halle brûle avec vingt personnes, dont Odalie.
          </p>
          <p>
            Au soir, le chef des voleurs et ses quatre soldats rattrapent les personnages sur la route de l’est. En cas de victoire, le régiment de Serena arrive en sens inverse et les ramène à Anvil, pour la scène de la chapelle. En cas de défaite, jouez « Si tout le groupe est fait prisonnier ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Nilo compte trop de bateaux">
        <p>
          Au quatrième matin, le groupe déjeune sur le quai avec Odalie et Nilo. Prenez une voix tranquille et lisez.
        </p>
        <ALire>
          <p>
            Le jour se lève. Vous êtes assis sur les marches du quai, avec du pain encore chaud. Une brume rose traîne sur la mer. À côté de vous, Odalie recoud un filet, et Nilo compte les bateaux à voix haute. Il en est à douze.
          </p>
          <p>
            À vingt, les pêcheurs se taisent. À vingt-cinq, la brume s’ouvre, et des voiles immenses barrent l’horizon, bien trop hautes pour des barques. Dans la ville, une cloche se met à sonner. Odalie a déjà rempli la cruche et rangé le pain dans son panier. Elle prend le petit par la main. « Mais je n’ai pas fini », dit Nilo.
          </p>
        </ALire>
        <p>
          Un vieux pêcheur se tourne vers la ville et marmonne une prière à la sirène, sous le nom choisi par les personnages au premier repas. Demandez aux joueurs leur réaction, puis lisez la suite.
        </p>

        <BookHeading>Une voix sort de la cruche</BookHeading>
        <ALire>
          <p>
            L’eau tremble dans la cruche d’Odalie. Personne ne l’a touchée. Une voix d’homme en sort, aimable, un peu fatiguée, et la même voix monte des seaux, des marmites, du bassin tout entier.
          </p>
          <p>
            « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats tiendront votre port avant midi. Rentrez chez vous et fermez vos volets. Tous ceux qui poseront leurs armes seront encore en vie ce soir, je vous en donne ma parole. Le ciel n’attend pas les empires. »
          </p>
          <p>
            L’eau redevient lisse. Sur le quai, plus personne ne court.
          </p>
        </ALire>
        <p>
          Laissez les joueurs reconnaître leur ennemi. Il a signé l’ordre caché dans la prison du scénario 1, et sa dernière phrase terminait la lettre du Thalmor au scénario 7. Il parle par un sort lancé depuis l’un des navires, impossible de savoir lequel, et l’effort l’a épuisé pour la journée.
        </p>
        <p>
          Autour du groupe, les miliciens hésitent. L’un d’eux a déjà posé sa pique contre un mur, sans oser la lâcher tout à fait. Quelqu’un doit leur parler maintenant.
        </p>
        <Choix
          options={[
            {
              quoi: 'Répondre à Vaelion devant tout le quai',
              test: 'Discours DD 13',
              suite: 'Demandez au joueur ses mots exacts. Les piques se relèvent, l’escouade gagne 1 point de Moral, et les tavernes d’Anvil répéteront cette phrase pendant des années.',
              rate: 'dix miliciens rentrent chez eux, dont trois de l’escouade, qui perd 1 point de Moral.'
            },
            {
              quoi: 'Laisser parler Dalia',
              suite: '« J’étais dans un fort où ces gens-là sont entrés, et ils n’ont voulu laisser personne en vie ! Alors ramassez-moi ces piques ! » Chacun reprend sa place, et le Moral ne change pas. Tarn, lui, appelle ses voisins par leur prénom jusqu’à ce qu’ils reviennent.'
            }
          ]}
        />

        <BookHeading>Caeso a chevauché toute la nuit</BookHeading>
        <p>
          Un cheval blanc d’écume s’arrête devant Olvar. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de Serena, en descend couvert de boue, un papier plié contre la poitrine. Il apporte l’ordre d’ouvrir l’entrepôt, signé hier soir à Kvatch, et de mauvaises nouvelles.
        </p>
        <p>
          « Hauteroche est attaquée depuis trois jours, et la moitié de la Légion y est partie. La légate n’a qu’un régiment à Kvatch. Allumez le feu d’alarme et elle viendra, mais pas avant ce soir. Je suis désolé, capitaine. J’ai fait aussi vite que le cheval. »
        </p>
        <p>
          Olvar fait allumer le feu. Rappelez alors aux joueurs la phrase d’Odalie. Quand le vent se lèvera, une flotte aussi près des rochers devra regagner le large, et il suffit à Anvil de résister jusque-là.
        </p>
        <Autrement titre="Si le groupe n’a aucun allié">
          <p>
            Caeso ne vient que pour Olvar. Il reconnaît les personnages, baisse les yeux et ne les dénonce pas. L’entrepôt reste fermé.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Deux heures pour sauver trois cents familles">
        <p>
          Les premières chaloupes touchent le sable. Pour atteindre les maisons, l’ennemi doit franchir la porte du port, si étroite que vingt miliciens peuvent la défendre. Olvar demande deux heures, le temps d’emmener les familles derrière les remparts. Au milieu de ses explications, il regarde vers la digue et s’interrompt.
        </p>
        <p>
          « Ils ont mis des balistes sur ma digue. Trois. »
        </p>
        <p>
          Ces arbalètes géantes lancent des traits gros comme des troncs, et elles visent la porte. Les soldats ennemis les ont débarquées pendant que toute la ville surveillait la plage. Les gardes de la digue, même renforcés pendant la nuit, reviennent à la nage. Chaque baliste détruite rendra du courage à l’escouade.
        </p>
        <p>
          « Vous n’êtes pas mes soldats, dit Olvar. Je vous demande, c’est tout. J’ai besoin de monde à la porte, et j’en aurais besoin là-bas. Où est-ce que vous allez ? »
        </p>
        <Choix
          titre="Où le groupe se bat"
          options={[
            {
              quoi: 'Défendre la porte',
              suite: 'Expliquez le Moral, puis jouez les trois vagues.'
            },
            {
              quoi: 'Détruire les balistes',
              suite: 'Passez à « Ramper jusqu’aux balistes ».'
            },
            {
              quoi: 'Se partager',
              suite: 'Alternez une vague et une baliste, pour que personne ne reste longtemps sans jouer. Prévenez la table : un défenseur seul laisse un problème de côté à chaque vague, et l’escouade ne tiendra que si ses amis réussissent sur la digue.'
            },
            {
              quoi: 'Mettre d’abord la pierre à l’abri',
              prix: 'la première vague',
              suite: 'Olvar lance sa clé à Caeso. « Prenez-la, votre boîte, et revenez ! » Sans ordre écrit, il faut forcer la serrure, Crochetage DD 14. Les porteurs manquent la première vague, et l’incendie de la halle amènera « Syllandil propose un échange ».'
            }
          ]}
        />

        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral mesure le courage des vingt miliciens. Partez de 5, appliquez les points gagnés ou perdus depuis la veille, et montrez le total avec un dé au milieu de la table.
          </p>
          <p>
            Chaque vague pose deux problèmes à la fois. Un personnage affronte le premier, un autre le second, et tous les autres peuvent les Aider, pour +2 au jet. Le joueur décrit son action, vous choisissez la compétence, par exemple Archerie pour un tir ou Discours pour un ordre crié. Le DD est toujours de 14.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Réussi.</strong> Le problème est réglé, sans perte.
            </li>
            <li>
              <strong>Raté de moins de 5.</strong> Le problème est réglé, mais le joueur choisit entre 1d6 dégâts pour son personnage et 1 point de Moral en moins.
            </li>
            <li>
              <strong>Raté de 5 ou plus.</strong> Le problème reste entier, et le Moral baisse de 1.
            </li>
            <li>
              <strong>Problème ignoré.</strong> Le Moral baisse de 2. Annoncez-le avant la répartition des tâches.
            </li>
            <li>
              <strong>Moral à 0.</strong> L’escouade fuit et la porte tombe. Olvar meurt en couvrant la retraite, et Dalia conduit les survivants à la chapelle de Dibella, derrière les remparts. Passez aussitôt à « La halle brûle et la pierre s’en va ».
            </li>
          </ul>
        </RuleBox>

        <p>
          Faute d’avoir pu déplacer la charrette de sel, les miliciens en ont fait une barricade, avec des sacs empilés jusqu’à la poitrine. Josse est au premier rang. Berthe distribue du pain, parce qu’on se bat mal le ventre vide. Si les joueurs ne les connaissent pas encore, prenez un instant pour les présenter.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="porte" />

        <BookHeading>Un bélier remonte la plage</BookHeading>
        <p>
          Dix soldats avancent au pas sous un toit de boucliers dorés, un tronc d’arbre dans les bras. À chaque foulée, le sel coule un peu des sacs. Puis une pique tombe sur les pavés, derrière les personnages. Josse s’enfuit vers la ville, et plusieurs têtes se tournent pour le suivre des yeux.
        </p>
        <Choix
          titre="Les deux problèmes de la première vague"
          options={[
            {
              quoi: 'Arrêter le bélier',
              test: 'DD 14',
              suite: 'Une flèche entre deux boucliers, de l’huile sous les bottes ou une poutre contre le battant, toutes les bonnes idées conviennent. Les porteurs lâchent le tronc et reculent.',
              rate: 'le choc repousse la charrette d’un pas, avec tous ceux qui s’y appuyaient. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'Rattraper Josse',
              test: 'DD 14',
              suite: 'Le joueur le raisonne ou le ramène par le col. « Je n’allais pas loin », dit Josse, et ses voisins lui rendent sa pique sans se moquer.',
              rate: 'Josse disparaît au coin de la rue, et deux hommes jettent leur casque pour le suivre. L’escouade perd 1 point de Moral.'
            }
          ]}
        />

        <BookHeading>Un mage se cache derrière une barque</BookHeading>
        <p>
          Une demi-heure passe. Sur la plage, un mage s’accroupit derrière une barque retournée, et la foudre bondit de bouclier en bouclier. Un éclair allume la charrette. La fumée du bois goudronné engloutit la barricade, et un tonnelier vient de frapper son beau-frère en le prenant pour un elfe.
        </p>
        <Choix
          titre="Les deux problèmes de la deuxième vague"
          options={[
            {
              quoi: 'Réduire le mage au silence',
              test: 'DD 14',
              suite: 'On peut viser sa main quand elle dépasse de la coque, absorber la foudre par magie ou faire jeter les boucliers cerclés de fer. Il se replie en traînant une jambe.',
              rate: 'un éclair parcourt tout le rang. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'Ramener l’ordre dans la fumée',
              test: 'DD 14',
              suite: 'Un seau sur le feu, une voix plus forte que les autres, et chacun retrouve sa place derrière les sacs.',
              rate: 'un homme tombe sous les coups de son propre camp. L’escouade perd 1 point de Moral.'
            }
          ]}
        />
        <p>
          Montrez ensuite la rue derrière la porte. Un trait de baliste, parti d’un navire, abat une façade en travers de la rue du sud. Les dernières familles marchaient vers les remparts, et les voilà refoulées vers le quai, leurs matelas sur la tête. La grande rue est déjà pleine, et la foule n’y avance plus.
        </p>

        <BookHeading>Des soldats descendent par les toits</BookHeading>
        <p>
          Au bout d’une heure, des tuiles tombent dans la rue. L’ennemi a dressé des échelles contre les maisons voisines, et ses soldats courent sur les toits pour sauter derrière l’escouade.
        </p>
        <p>
          Au même instant, une femme appelle depuis la plage. « Eh, les garçons ? Vous m’entendez ? » Berthe a basculé du mauvais côté de la barricade, une flèche dans la cuisse. Ses camarades enjambent déjà les sacs pour la rejoindre, sous les arcs ennemis.
        </p>
        <Choix
          titre="Les deux problèmes de la troisième vague"
          options={[
            {
              quoi: 'Nettoyer les toits',
              test: 'DD 14',
              suite: 'Les joueurs peuvent accueillir les grimpeurs là-haut, ou renverser les échelles. Aucun soldat ne touche le pavé vivant.',
              rate: 'deux d’entre eux sautent au milieu du rang et blessent plusieurs miliciens avant de mourir. L’escouade perd 1 point de Moral.'
            },
            {
              quoi: 'S’occuper de Berthe',
              test: 'DD 14',
              suite: 'Un personnage court la chercher et la rapporte sur son dos. Un autre peut préférer retenir ses camarades. Dans ce cas, elle les appelle encore quelques minutes, chacun par son prénom, puis on ne l’entend plus.',
              rate: 'des soldats l’atteignent avant tout secours. L’escouade perd 1 point de Moral.'
            }
          ]}
        />
        <p>
          Pendant cette vague, Odalie traverse la rue, Nilo serré contre elle. Elle a renoncé à la cohue et elle emmène ses voisins vers la halle aux filets, la cachette de son enfance. « On sera bien, là-dedans », dit-elle au personnage préféré de Nilo. Ils sont quarante à y entrer.
        </p>
        <Autrement titre="Si un joueur veut les conduire aux remparts">
          <p>
            Il réussit sans jet, Nilo sur ses épaules, en échange de cette vague. Odalie et Nilo n’ont plus rien à craindre aujourd’hui. Les voisins, eux, restent dans la halle.
          </p>
        </Autrement>
        <p>
          Quand l’ennemi se replie, passez à « La halle brûle et la pierre s’en va ».
        </p>

        <BookHeading>Ramper jusqu’aux balistes</BookHeading>
        <p>
          La digue est une bande de pierre mouillée, large de quelques pas, où trois balistes se suivent tous les trente pas. Deux soldats servent chacune d’elles. Quand le câble claque, les dents en vibrent. Entre deux tirs, le silence dure le temps de recharger, et la moindre pierre qui roule s’entend.
        </p>
        <p>
          Les joueurs peuvent traverser le bassin à plat ventre dans une barque, sous une bâche pleine d’écailles. Ils peuvent aussi longer la digue à pied, côté large, sur les algues découvertes par la marée. Ce second chemin commence sur la plage, et il faut l’emprunter avant la première vague.
        </p>
        <Plan id="act-iii/storm-over-cyrodiil" cle="digue" />
        <Choix
          options={[
            {
              quoi: 'Approcher sans bruit',
              test: 'Furtivité DD 13, test de groupe',
              suite: 'Les personnages arrivent si près qu’ils entendent deux soldats parier sur leur prochain tir. Le premier jet contre une baliste gagne +2.',
              rate: 'un servant se penche au-dessus de l’eau. Un personnage a droit à un jet DD 14, avec la compétence de son choix, pour le faire taire. Un échec déclenche l’alerte.'
            },
            {
              quoi: 'Saboter une baliste',
              test: 'Crochetage ou Athlétisme DD 14',
              suite: 'Une goupille arrachée ou un câble tranché suffit, et l’escouade regagne 1 point de Moral. Chaque baliste demande son propre jet.',
              rate: 'elle tire encore. Le deuxième échec, même léger, déclenche l’alerte.'
            },
            {
              quoi: 'Attaquer ses servants',
              suite: 'Le combat doit finir en deux tours, sinon le dernier soldat debout donne l’alerte. La baliste abandonnée se casse ensuite sans jet, pour 1 point de Moral.'
            },
            {
              quoi: 'Enflammer la réserve d’huile',
              test: 'Destruction DD 14',
              suite: 'Les tonneaux attendent entre les deux balistes les plus proches de la plage. L’explosion emporte les deux, rend 2 points de Moral et déclenche l’alerte.',
              rate: 'l’huile brûle pour rien, et l’alerte est donnée.'
            }
          ]}
        />
        <p>
          Si un joueur préfère retourner une baliste contre la plage, acceptez, et décrivez les officiers à plat ventre derrière leurs chaloupes. Elle compte comme détruite.
        </p>
        <p>
          À l’alerte, un mage de bataille et trois soldats accourent depuis la plage. Leurs profils se trouvent dans le tableau des adversaires. Le groupe peut les affronter, ou plonger et rentrer à la nage, sans jet.
        </p>
        <Autrement titre="Si tous les personnages sont sur la digue">
          <p>
            Les vagues se jouent sans eux, et le Moral ne sert plus. Une seule baliste détruite permet à Dalia de garder la porte. Sinon, elle est prise et Olvar meurt.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La halle brûle et la pierre s’en va">
        <p>
          Lisez ce texte à la fin de la troisième vague, ou dès la chute de la porte. Les saboteurs rentrent en barque et accostent n’importe où sur le quai. Si la pierre est déjà à l’abri, arrêtez-vous après le premier paragraphe et jouez « Syllandil propose un échange ».
        </p>
        <ALire>
          <p>
            Un trait enflammé siffle au-dessus de vos têtes et crève le toit de la halle aux filets. Le goudron prend aussitôt, et le feu court d’un bout à l’autre du bâtiment. La grande porte s’entrouvre d’une main, puis se bloque. Des doigts passent dans la fente. Derrière, on tousse, on frappe, on crie des prénoms.
          </p>
          <p>
            Tout au nord du quai, cinq silhouettes en armure dorée sortent de l’entrepôt numéro 7. Quatre portent une caisse. La cinquième montre une chaloupe, au bas des marches.
          </p>
        </ALire>
        <Plan id="act-iii/storm-over-cyrodiil" cle="quai" />
        <p>
          Si Odalie et Nilo sont à l’intérieur, un voisin le crie aux personnages. La halle est à quelques pas, la pierre à deux cents. Laissez la dispute durer une minute, puis demandez à chaque joueur dans quelle direction il court.
        </p>
        <p>
          Dalia garde ses hommes à la barricade, car l’ennemi se rassemble déjà sur la plage. « Si je vous en donne un seul, ils entrent ! Allez-y, vous ! » Si la porte est tombée, les vainqueurs laissent approcher tous ceux qui portent des seaux.
        </p>
        <p>
          L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un vieux Haut-Elfe aux manières de professeur, conduit les voleurs. Le groupe l’a peut-être espionné au scénario 4. Il est entré en chaloupe par la passe pendant les combats, et il a trouvé l’entrepôt sans gardes, car Olvar les a envoyés évacuer les familles malgré ses ordres. Remplacez-le par Cassian selon votre liste du début, ou par un officier s’il est mort.
        </p>
        <Choix
          titre="Les gens ou la pierre"
          options={[
            {
              quoi: 'Courir à la halle',
              suite: 'La caisse atteint la chaloupe. Jouez « Quarante personnes derrière une porte ».'
            },
            {
              quoi: 'Courir à l’entrepôt',
              suite: 'Le groupe rejoint les voleurs au bord de l’eau. Jouez « Reprendre la pierre aux voleurs ». Au sud, Olvar et une poignée d’hommes sauvent vingt personnes sur quarante. Si Odalie et Nilo étaient à l’intérieur, on en sort Nilo, mais pas sa grand-mère.'
            },
            {
              quoi: 'Se séparer',
              suite: 'Tout sauver devient possible, et tout perdre aussi. Alternez un tour de combat au nord, le jet de la halle, puis la fin du combat.'
            }
          ]}
        />

        <BookHeading>Quarante personnes derrière une porte</BookHeading>
        <p>
          Une poutre est tombée en travers de l’unique porte, côté intérieur, et la foule la coince davantage à chaque poussée. Si Nilo est là, sa voix passe par la fente. Il compte, parce qu’Odalie lui a promis qu’on ouvrirait avant cent. Il en est à soixante et onze.
        </p>
        <p>
          Un seul jet décidera de tout, alors donnez d’abord un geste à chaque joueur. Celui qui parle à Nilo l’entend perdre le compte et recommencer. Celui qui calme la foule obtient enfin un peu de place derrière le battant. Avec un seau, on voit la peinture cloquer à travers la vapeur. Ces gestes donnent +2 en tout, quel que soit leur nombre.
        </p>
        <Choix
          options={[
            {
              quoi: 'Ouvrir la halle',
              test: 'Athlétisme ou Altération DD 15',
              suite: 'Quarante personnes s’écroulent sur le quai en toussant, et Nilo les compte toutes. Sur un jet raté de moins de 5, tout le monde sort aussi, mais une poutre inflige 1d8 dégâts au sauveteur. Pour percer le mur à la hache ou par un autre moyen, gardez le même DD et changez la compétence.',
              rate: 'le sauveteur reçoit 1d8 dégâts, et la porte cède trop tard pour quatre voisins. Nilo arrive à trente-six. Il recommence depuis le début, en touchant chaque épaule.'
            },
            {
              quoi: 'Couler la chaloupe des voleurs',
              test: 'Archerie, Destruction ou Athlétisme DD 14',
              prix: 'ce personnage manquera le dernier assaut',
              suite: 'Pendant le sauvetage, un personnage remonte le quai à toutes jambes et envoie la chaloupe par le fond, dans l’eau calme du bassin. On y repêchera la caisse avant le soir, avec une pierre intacte.',
              rate: 'elle s’éloigne, et les tireurs du bord infligent 1d6 dégâts au coureur.'
            }
          ]}
        />
        <p>
          Si la chaloupe s’échappe, elle n’ira pas loin. La tempête annoncée par Odalie la renversera dans la passe, et des pêcheurs trouveront la caisse à la nuit, sur les rochers du nord. La pierre sera fêlée, et le navire du groupe souffrira d’un défaut permanent, une avarie, au scénario 11.
        </p>

        <BookHeading>Reprendre la pierre aux voleurs</BookHeading>
        <p>
          Quatre soldats et leur chef défendent la caisse. À chaque tour, deux d’entre eux la traînent plus près de l’eau au lieu de frapper, et ses clous grincent sur la pierre du quai. Ils l’abandonnent et sautent dans la chaloupe après la perte de deux soldats, ou quand leur chef tombe à la moitié de sa Santé. La pierre est alors intacte. Ces personnages se trouvent trop loin de la porte pour le dernier assaut.
        </p>
        <Autrement titre="Si Cassian commande les voleurs">
          <p>
            « Reculez, s’il vous plaît. Tomas et Linneve m’attendent à deux rues d’ici. Si je rentre sans cette caisse, on nous pend tous les trois. »
          </p>
          <p>
            La promesse d’un abri pour eux et un jet de Discours DD 14 le font changer de camp. Il se retourne contre ses quatre soldats, et ses compagnons rejoindront le bastion. Sans promesse, ou après un échec, il murmure « Pardon » et attaque.
          </p>
        </Autrement>
        <Autrement titre="Si les voleurs l’emportent, ou si personne n’intervient">
          <p>
            La chaloupe chavire dans la passe, et la pierre revient fêlée. Sans secours à la halle, vingt personnes y meurent, dont Odalie si elle s’y trouvait.
          </p>
        </Autrement>
        <p>
          Si Odalie est morte, montrez Nilo dès la fin du combat. Il demande à chaque passant où est sa grand-mère. Il arrive enfin devant le personnage de l’évasion, et il lui pose la même question. Attendez la réponse du joueur, même si elle tarde.
        </p>

        <BookHeading>Syllandil propose un échange</BookHeading>
        <p>
          Cette scène remplace la course quand le groupe a déjà mis la pierre à l’abri. Devant l’entrepôt vide, Syllandil comprend aussitôt. Des étrangers réclament cette caisse depuis trois jours. Il poste ses quatre soldats devant la halle en feu et envoie chercher les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent. Rendez-moi la pierre, et nous soulèverons cette poutre ensemble. Mais décidez-vous, je vous prie, ce toit me paraît bien mauvais. »
        </p>
        <p>
          Si on l’accuse de les brûler vifs, il est sincèrement blessé. « Moi ? J’attends votre réponse. » Et si on lui rappelle la promesse de Vaelion, il baisse la voix. « Ce trait visait la porte. C’est une erreur affreuse. Aidez-moi à la réparer. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Rendre la pierre',
              suite: 'Il tient parole, retrousse ses manches et pousse avec les autres. Les quarante personnes sont sauvées. Sa chaloupe chavire ensuite dans la passe, et la pierre revient au soir, fêlée. Comptez une avarie au scénario 11.'
            },
            {
              quoi: 'L’attaquer devant la halle',
              suite: 'Ses soldats s’enfuient à la deuxième perte, ou quand il a perdu la moitié de sa Santé. La pierre reste intacte et cachée. Il faut encore ouvrir la halle, comme dans « Quarante personnes derrière une porte ». Le dernier assaut se joue juste à côté, et le groupe peut y participer.'
            },
            {
              quoi: 'Lui remettre une fausse caisse',
              suite: 'Il pose la paume sur le couvercle et n’y sent aucune vibration. « Vous avez une autre idée ? » Un pan du toit s’effondre derrière lui. Il reste deux choix, la vraie pierre ou les armes.'
            },
            {
              quoi: 'L’abandonner à son chantage',
              suite: 'Il attend trop longtemps, puis il fait ouvrir la halle quand même, le visage gris. Vingt personnes en sortent. Si Odalie s’y trouvait, elle n’est pas parmi elles.'
            }
          ]}
        />
        <Autrement titre="Si Cassian remplace Syllandil">
          <p>
            « Bonjour. Je suis désolé, vraiment. Donnez-moi cette pierre, et on soulève la poutre tous ensemble. Sinon, on pend Tomas et Linneve avec moi. » Un abri promis et un jet de Discours DD 14 le font changer de camp ici aussi.
          </p>
        </Autrement>

        <BookHeading>Reprendre le fragment perdu</BookHeading>
        <p>
          Oubliez ce passage si le groupe possède encore le fragment, le petit cristal bleu du scénario 6. S’il l’a perdu au scénario 7, il le récupère forcément aujourd’hui, car ce cristal est la clé d’une machine de la lune, indispensable à la fin de la campagne.
        </p>
        <p>
          Le chef des voleurs le porte au cou, dans un étui de plomb ouvert. Deux morceaux d’éthérium vibrent ensemble, et le petit l’a mené droit au grand. L’étui tombe pendant un combat contre lui, ou se repêche avec la caisse si la chaloupe a coulé près du quai. Cassian le rend spontanément s’il change de camp.
        </p>
        <p>
          Dans les autres cas, Nilo l’a ramassé sur les pavés. Il l’apporte à son personnage préféré en le tenant à bout de bras. « Ça chatouille. »
        </p>
      </BookSection>

      <BookSection title="Un dernier assaut avant la tempête">
        <p>
          Cette scène a lieu si la porte tient encore et si le groupe n’a pas passé toute la bataille sur la digue. Sinon, passez directement à la tempête.
        </p>
        <ALire>
          <p>
            Le vent se lève d’un coup. Des volets claquent dans tout le quartier, et le bassin se creuse. Au large, les premiers navires tournent leur proue vers la haute mer.
          </p>
          <p>
            Sur la plage, les soldats regardent leurs chaloupes. Un officier leur tourne le dos. Il grimpe seul sur la charrette calcinée, l’épée basse, et deux hommes finissent par le suivre.
          </p>
        </ALire>
        <p>
          Dalia a vu les navires, elle aussi. « C’est leur dernière ! Après ça, on rentre ! » Si Josse est toujours là, il monte sur les sacs avant tout le monde, et quelqu’un doit le retenir par la ceinture.
        </p>
        <Choix
          titre="Qui est encore à la porte"
          options={[
            {
              quoi: 'Combattre avec l’escouade',
              suite: 'L’officier et ses deux soldats se battent pour de bon. À la moitié de sa Santé, il recule, salue et s’en va, et la porte est sauvée. Une défaite ou une fuite des personnages coûte la porte, et la vie d’Olvar, resté le dernier.'
            },
            {
              quoi: 'Laisser l’escouade seule',
              prix: '2 points de Moral',
              suite: 'Avec au moins 1 point restant, Dalia repousse l’officier à coups de bouclier, et la porte est sauvée. À 0, l’ennemi entre et Olvar est tué.'
            }
          ]}
        />
        <p>
          La tempête éclate. Des vagues entières franchissent la digue, et la flotte fuit vers le large en abandonnant ses hommes à terre. Si la porte est prise, ces soldats occupent le quai et respectent la promesse de Vaelion : aucun habitant désarmé n’est touché. Ils se rendront le soir même au régiment de Serena, faute de bateaux.
        </p>

        <BookHeading>Si tout le groupe est fait prisonnier</BookHeading>
        <p>
          Le Thalmor veut des réponses, et il garde donc ses vaincus en vie. Les personnages reviennent à eux dans la cale d’un navire, les poignets liés, de l’eau jusqu’aux chevilles. La caisse a glissé contre la coque, et le fragment brille dans un coffret tout proche. Au-dessus, les marins hurlent en elfique.
        </p>
        <p>
          Demandez qui se libère en premier, et avec quoi. Toute bonne idée marche, et le premier détache les autres. Puis un rocher ouvre la coque. L’eau monte vite, il faut deux porteurs pour la pierre, et chaque joueur choisit un objet de son sac qu’il abandonne pour passer par la brèche. Le groupe rentre à pied le long de la côte, sous la pluie, avec le fragment et une pierre fêlée.
        </p>
        <p>
          À Anvil, la bataille s’est terminée sans lui. Si le dernier assaut restait à jouer, appliquez « Laisser l’escouade seule ». Si la halle était encore fermée, comptez vingt morts, dont Odalie si elle s’y trouvait.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Deux par baliste, trois en renfort après l’alerte, quatre avec les voleurs, deux au dernier assaut. Ils visent en priorité le personnage qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1 sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Il garde ses distances et tire à travers la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1 au dernier assaut', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Il attaque deux fois par tour et se retire à la moitié de sa Santé. Utilisez ce profil pour Syllandil et Cassian.' }
        ]}
      />

      <BookSection title="La nuit dans la chapelle de Dibella">
        <p>
          Réservez une bonne demi-heure à cette soirée. Les blessés sont soignés chez Dibella, déesse de la beauté et de l’amour, dans la chapelle derrière les remparts. La caisse s’y trouve aussi, apportée par le groupe ou déposée à l’instant par des pêcheurs trempés.
        </p>
        <ALire>
          <p>
            La pluie tape si fort sur le toit qu’il faut hausser la voix. On a poussé les bancs et couché les blessés au milieu. Une prêtresse découpe la nappe brodée de l’autel pour en faire des bandages. Une autre lave le visage des morts, lentement, et coiffe leurs cheveux.
          </p>
          <p>
            Dans un coin, autour d’une caisse, tous les bougeoirs tremblent. Des chevaux s’arrêtent dehors. Une grande femme aux cheveux gris entre, et son manteau rouge goutte sur les dalles. Elle s’accroupit près de chaque blessé, sans en oublier un, avant de vous chercher du regard.
          </p>
        </ALire>
        <p>
          Retenez Serena encore un moment, et montrez Nilo. Contre l’épaule d’Odalie, il ouvre un œil et réclame la fin de l’évasion. S’il a perdu sa grand-mère, il est assis seul près de la caisse, le panier de pain sur les genoux. Donnez du temps aux joueurs.
        </p>
        <p>
          Une Berthe rescapée s’inquiète de son four. Il faudrait quelqu’un pour l’allumer avant l’aube, et elle regarde les personnages.
        </p>

        <BookHeading>La dernière ligne de la liste</BookHeading>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> a marché toute la journée avec son régiment, et elle arrive après la bataille. Elle s’assoit sur la caisse, faute de banc libre.
        </p>
        <p>
          « Combien, capitaine ? »
        </p>
        <p>
          « Soixante et un, dit Olvar. On cherche encore. » S’il est mort, Dalia répond à sa place, et elle doit s’y reprendre à deux fois.
        </p>
        <p>
          Serena ferme les yeux un instant, puis elle tend au groupe un papier trouvé sur un officier ennemi. Son elfique est mauvais, et Caeso a traduit dans la marge. Lisez-le à voix haute.
        </p>
        <ALire>
          <p>
            « Saisir tout éthérium. Ramener vivants les savants. Reprendre les tablettes dwemers. Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor. »
          </p>
        </ALire>
        <p>
          Demandez aux joueurs leur avis sur la dernière ligne, et laissez-les chercher. La liste d’achats du scénario 1 peut les aider, avec ses centaines de pièces des Dwemers, un peuple d’ingénieurs disparu, toutes livrées près d’Alinor. S’ils trouvent, Serena hoche la tête. « Soixante et un hommes, pour nous faire regarder ailleurs. » S’ils sèchent, elle demande seulement : « Pourquoi envoyer vingt-cinq navires, si cinq voleurs suffisent ? »
        </p>
        <p>
          Elle ignore quelle machine on assemble là-bas. Elle sait en revanche que le Conseil, à la capitale, voudra garder la pierre. « Je recevrai son ordre demain, vers midi. Soyez partis à l’aube. Et soyez sur Masser avant eux. »
        </p>
        <p>
          En échange, elle envoie Caeso vivre au bastion. Il y embauchera les ouvriers, et il lui écrira tout ce qui s’y passe. Caeso l’apprend en même temps que les personnages. « Est-ce qu’il y aura une fenêtre ? »
        </p>
        <Autrement titre="Si Serena était venue les arrêter">
          <p>
            C’est le cas si le groupe a refusé tous les alliés au scénario 8, ou livré à Vedran, l’envoyé de Morrowind, une copie du journal des Dwemers sans l’accord de la légate.
          </p>
          <p>
            « J’avais ceci pour vous. » Elle montre un ordre d’arrestation, taché par la pluie, et le remet dans sa cuirasse. « Ce soir, il me faut un navire plus qu’un procès. Demain, je ne promets rien. »
          </p>
          <p>
            La pierre part quand même avec eux, et Caeso aussi. Une ancienne alliance avec elle est rompue, et sa signature n’ouvrira aucune porte au scénario 11.
          </p>
        </Autrement>

        <BookHeading>Le départ d’Anvil</BookHeading>
        <p>
          Olvar, s’il a survécu, s’assoit lourdement à côté du groupe. « Bon. Maintenant, dites-moi ce qu’il y a dans cette boîte. » Laissez les joueurs lui répondre, la vérité ou un mensonge. Puis il emprunte la plume de Caeso et rédige un ordre au nom de la Légion. « Je ne sais pas de quoi vous aurez besoin. J’ai laissé un blanc. » Au scénario 11, ce papier donnera +2 auprès de Hestor Valens, le gardien d’un dépôt militaire.
        </p>
        <p>
          Les protégés de Cassian grimpent dans le chariot de Caeso, si le groupe leur a promis un abri, et Tomas a déjà lié connaissance avec les chevaux. Cassian, lui, reste auprès de l’escouade. Il manque des bras à la porte.
        </p>
        <p>
          À l’aube, chaque joueur dit au revoir à la personne de son choix. Le chariot passe devant la grande sirène, ruisselante de pluie. Un docker la salue par le nom choisi au premier repas, puis il aide à pousser une roue embourbée. Arrêtez la partie sur la route de l’est.
        </p>
        <p>
          Vous seul savez la suite. Pendant la bataille, les Hauts-Elfes ont posé la dernière pièce du Numidium, et le géant s’est mis en marche. Dans trois jours, au scénario 10, le groupe sentira le sol trembler sous une auberge.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée pendant la séance. Cochez ensuite les lignes vraies à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'La pierre d’éthérium est intacte.', change: 'Elle deviendra le cœur du navire et le portera sans défaut.', quand: 'Scénario 11' },
            { fait: 'La pierre est fêlée.', change: 'Le navire volera avec une avarie.', quand: 'Scénario 11' },
            { fait: 'Le groupe a repris le fragment perdu au scénario 7.', change: 'Il possède de nouveau la clé de la machine de la lune.', quand: 'Scénario 14' },
            { fait: 'Quarante personnes sont sorties de la halle.', change: 'Odalie et Nilo vont bien, et tout le port connaît le nom des personnages.', quand: 'Scénario 15' },
            { fait: 'Trente-six personnes sont sorties de la halle.', change: 'Odalie et Nilo sont sauvés, mais ils ont perdu quatre voisins.', quand: 'Scénario 15' },
            { fait: 'Vingt personnes sont mortes dans la halle.', change: 'Odalie est morte, sauf si un personnage l’avait conduite aux remparts. Dalia recueille alors Nilo, ou une voisine si Dalia n’est plus là. Une partie du port en veut au groupe.', quand: 'Scénario 15' },
            { fait: 'La porte du port a tenu.', change: 'Olvar est vivant, et son ordre écrit donne +2 auprès de Hestor Valens, le gardien du dépôt.', quand: 'Scénario 11' },
            { fait: 'L’ennemi a pris la porte.', change: 'Olvar est mort, et le groupe n’a pas son ordre écrit.', quand: 'Scénario 11' },
            { fait: 'Tomas et Linneve ont une place au bastion.', change: 'Ils s’y installent, ou le survivant des deux. Cassian reste un ami, et une dette du scénario 7 envers lui est effacée.', quand: 'Scénarios 11 et 15' },
            { fait: 'Cassian a dirigé les voleurs jusqu’au bout.', change: 'S’il a survécu, il disparaît avec ses compagnons et ne revient plus.' },
            { fait: 'Serena a laissé partir la pierre.', change: 'Caeso vit au bastion, embauche les ouvriers et parle au nom de la légate.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a lu la liste de l’officier.', change: 'Il sait que la guerre cache l’assemblage d’une machine, près d’Alinor.', quand: 'Scénario 10' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
