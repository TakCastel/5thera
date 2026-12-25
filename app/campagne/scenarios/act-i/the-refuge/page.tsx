import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Refuge au Seau percé' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="Introduction">
        <p>
          Au matin de leur évasion, les personnages atteignent Puits-Maigre, un village de Lenclume situé au bord du désert. Ils peuvent s’y nourrir, s’y faire soigner et s’y équiper, principalement à l’auberge du Seau percé et dans ses environs. Trois soldats du Thalmor déguisés en marchands sont déjà en route pour les retrouver et arriveront dans deux ou trois heures.
        </p>
        <p>
          Chaque service demandé aux habitants prend du temps et rapproche l’arrivée de ces hommes. Le groupe doit donc choisir ce qui lui est le plus utile, puis décider comment échapper à ses poursuivants sans mettre en danger ceux qui l’ont accueilli.
        </p>
        <p>
          À la fin du scénario, qui conclut l’acte I, les personnages doivent posséder la carte volée au Thalmor et connaître le nom de deux personnes capables de la déchiffrer. Celles-ci vivent dans deux villes différentes, et le groupe choisit celle où il se rend.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a attaqué Fort Brisegrès pour reprendre le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> et les trois documents du dossier : une liste de pièces de machines achetées à prix d’or, la carte d’une ruine appelée l’Airain creux et l’ordre d’éliminer tous ceux qui ont lu les deux autres. Cet ordre est signé Vaelion Sul, un archimage haut-elfe qui est l’adversaire principal de la campagne. Les personnages sont donc condamnés, qu’ils détiennent ou non le dossier.
        </p>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>, qui a dirigé l’assaut, ne peut pas se montrer en Lenclume en plein jour sans que l’alerte soit donnée. Elle a chargé un cavalier breton, payé par le Thalmor, d’afficher une prime dans les villages de la frontière, puis envoyé trois hommes sans uniforme capturer les fugitifs.
        </p>
        <p>
          Les Rougegardes, le peuple de Lenclume, haïssent le Thalmor. Il y a soixante ans, l’Empire a cédé une partie de leur pays aux Hauts-Elfes en échange de la paix, et ils ont repoussé seuls les envahisseurs. Toutes les familles de Puits-Maigre ont perdu un proche dans cette guerre. Les noms des morts sont gravés sur les pierres rouges de la frontière, que les villageois repeignent chaque printemps. Ils aident volontiers les ennemis du Thalmor, tout en craignant pour la vie de leurs enfants.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Puits-Maigre compte soixante habitants. Son unique rue descend du rocher qui abrite le sanctuaire (zone 4), passe devant la forge (zone 5) et s’achève sur la place du puits (zone 2), devant l’auberge (zone 3). Un œil bleu est peint au-dessus de chaque porte. Selon les villageois, le désert est curieux, et il n’ose pas entrer dans une maison qui le regarde.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <p>
          Les personnages arrivent par l’entrée du village (zone 1) et visitent ensuite les lieux dans l’ordre de leur choix. La scène 7 se joue au premier moment de calme, et la scène 8 dès que l’horloge est pleine.
        </p>

        <RuleBox title="L’horloge du village" label="Règle">
          <p>
            Le temps qui précède l’arrivée des faux marchands est représenté par une horloge dont chaque cran dure une demi-heure. Dessinez-la à la vue de tous lorsque les personnages découvrent l’avis de recherche (zone 2) ou, au plus tard, lorsqu’ils entrent dans l’auberge. Annoncez alors que quelqu’un viendra au village s’enquérir des fugitifs. S’ils ont espionné Larethil au scénario 2, les personnages savent déjà qu’il s’agira de faux marchands.
          </p>
          <p>
            Le nombre de crans dépend de la Distance que le groupe a conservée à la fin du scénario 2.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Distance 5.</strong> L’horloge compte six crans.</li>
            <li><strong>Distance 3 ou 4.</strong> L’horloge compte cinq crans.</li>
            <li><strong>Distance 1 ou 2, ou groupe capturé.</strong> L’horloge compte quatre crans.</li>
          </ul>
          <p>
            Un repas à l’auberge, les soins d’un blessé, une visite à la forge et la recherche de la mule coûtent chacun 1 cran. Annoncez toujours ce coût à l’avance. Les personnages peuvent se séparer pour mener plusieurs activités pendant le même cran, mais seuls ceux qui sont présents profitent du repas ou des armes, et soigner trois blessés coûte 3 crans.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure de votre choix. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="La surveillance de Keld" label="Règle">
          <p>
            Keld, le guetteur du village, peut avoir plusieurs raisons de se méfier des personnages. Tant qu’il les surveille, le DD de leurs jets de Furtivité à Puits-Maigre augmente de 2. Ce malus ne se cumule pas, quel que soit le nombre de ces raisons.
          </p>
        </RuleBox>
        <p>
          Les personnages qui ont récupéré leurs affaires au fort possèdent une vingtaine de septims en tout, les pièces d’or de Tamriel. Les autres paient les services en travaillant. Il est inutile de tenir le compte des petites dépenses.
        </p>
      </BookSection>

      <BookSection title="1. L’entrée du village">
        <p>Lorsque les personnages arrivent en vue des premières maisons, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Une odeur de pain chaud flotte dans l’air sec. Passé un énorme rocher, le sentier devient une rue de terre battue, bordée de maisons aux murs jaunes, qui descend vers un puits. Un œil bleu est peint au-dessus de chacune des portes.
          </p>
          <p>
            Sur le premier seuil, une petite fille mange un morceau de pain et agite la main. Une femme la ramène à l’intérieur, et une barre retombe derrière le battant. Un peu plus loin, un homme quitte son banc, une lance à la main, et s’avance au milieu de la rue. Son regard s’arrête sur vos poignets, puis remonte le sentier derrière vous.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> est le guetteur du village, comme son père avant lui, et veille sur la cloche d’alarme suspendue près de son banc. Il a vu brûler le fort pendant la nuit et reconnaît sur les personnages les marques laissées par les fers. Leurs crimes lui importent peu. Il veut savoir si quelqu’un les poursuit, afin de mettre les enfants à l’abri à temps.
        </p>
        <p>
          Keld n’a pas l’intention de les chasser, car le puits est le seul à une journée de marche à la ronde. « L’eau est à tout le monde. Dites-moi seulement qui vient derrière vous. » Il demande aussi leurs noms et accepte sans discuter ceux qu’on lui donne. Notez les personnages qui révèlent le vrai, car il figure peut-être sur l’avis de recherche affiché sur la place (zone 2).
        </p>
        <p>
          Si les personnages lui disent la vérité, Keld demande le nombre de leurs poursuivants et les laisse passer. Il promet de les prévenir si des inconnus se présentent, et le groupe obtient un bonus de +2 pour le convaincre de sonner la cloche dans la scène 8.
        </p>
        <p>
          S’ils nient le danger, aucun jet ne permet de le tromper, car les marques des fers et l’incendie les trahissent. Prévenez-en les joueurs. Keld les autorise tout de même à boire, mais il les surveille désormais.
        </p>
        <p>
          Le sentier du nord permet de l’éviter. Il contourne les maisons et rejoint l’arrière de l’auberge (zone 3). Keld découvre toutefois la présence des personnages une heure plus tard et commence alors à les surveiller.
        </p>

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Fenn, le soldat de dix-sept ans que le groupe a pu secourir au scénario 2, est né à Puits-Maigre. Keld, qui lui avait déconseillé de s’engager, le reconnaît de loin et abaisse sa lance. Il lui apprend que sa mère guette la fumée depuis le toit de leur maison et l’emmène se laver avant de la retrouver.
        </p>
        <p>
          Les personnages entrent alors sans autre question, et la nouvelle se répand dans le village. Leur premier jet de Discours à Puits-Maigre bénéficie d’un bonus de +2. Si ce jet sert à convaincre Keld de sonner la cloche, ce bonus ne se cumule pas avec celui qu’ils ont obtenu en lui disant la vérité.
        </p>
        <p>
          Si les personnages ont abandonné Fenn dans les hautes herbes, Keld leur demande s’ils l’ont croisé pendant la nuit. S’ils avouent l’avoir abandonné, Keld part prévenir la mère du garçon. Le village leur donne toujours à boire et à manger, mais ils perdent le bonus accordé pour leur franchise. S’ils mentent, la mère de Fenn frappe à toutes les portes et vient, une heure plus tard, leur demander à eux aussi des nouvelles de son fils.
        </p>
      </BookSection>

      <BookSection title="2. La place du puits">
        <p>
          La rue débouche sur une petite place, entre le puits et l’auberge. Un panneau d’affichage y porte quelques annonces du village et un avis de recherche, cloué un peu plus tôt dans la matinée par le cavalier de Larethil, qui est aussitôt reparti.
        </p>
        <p>
          Un jet de Perception DD 10 détermine qui voit l’avis en premier. En cas de réussite, les personnages remarquent l’avis avant tout le monde. En cas d’échec, un enfant le lit à voix haute, et un muletier de passage s’arrête pour l’écouter.
        </p>

        <RuleBox title="L’avis de recherche" label="Document">
          <p>
            L’avis promet deux cents septims pour la capture des « voleurs et incendiaires » de Fort Brisegrès, une somme que personne au village n’a jamais possédée. Pour toucher la prime, il faut laisser un message à l’auberge à l’attention de « marchands de passage ». L’aubergiste n’en a pas été informée.
          </p>
          <p>
            Le nom du Thalmor n’apparaît nulle part, car les villageois auraient aussitôt arraché la feuille. Larethil y a seulement apposé un cachet de cire destiné à ses hommes, qui représente trois plumes autour d’un œil. Ce cachet est identique à celui du dossier et révèle l’origine de la prime. Décrivez-le avec précision aux joueurs.
          </p>
          <p>
            L’avis mentionne les vrais noms des personnages, sauf si la sergente Dalia les a inscrits sur la liste des morts au scénario 1. Les portraits sont ressemblants si au moins un des événements suivants s’est produit. Dans le cas contraire, l’avis décrit des vagabonds quelconques.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>L’espion Elyndor a vu le visage des personnages dans la salle des casiers du fort.</li>
            <li>Les personnages ont pris les clés du gardien Brolin et l’ont abandonné.</li>
            <li>Fenn est tombé aux mains des Hauts-Elfes.</li>
            <li>Le groupe a été fait prisonnier au scénario 2. Larethil diffuse alors les portraits pour attirer les complices du groupe.</li>
          </ul>
        </RuleBox>

        <BookHeading>Que faire de l’avis</BookHeading>
        <p>
          Les personnages peuvent arracher l’avis et le conserver. Il suffira à convaincre Keld que les faux marchands servent le Thalmor (scène 8), et son cachet sera de nouveau utile au scénario 4. Un enfant assiste cependant à la scène, et tout le village l’apprend avant midi. S’ils laissent l’avis en place, personne ne leur prête attention, mais le muletier finit par le lire.
        </p>
        <p>
          Ils peuvent enfin le remplacer par un faux, avec l’aide de Riven Sloane, un faussaire installé à l’auberge (zone 3). Riven rédige un avis qui représente d’autres visages et signale les fugitifs sur la piste du sud. Échanger discrètement les deux feuilles demande un jet de Vol à la tire DD 12. En cas d’échec, l’échange a bien lieu, mais un habitant réclame dix septims pour ne rien dire aux marchands. Le groupe conserve l’avis original et doit un service à Riven.
        </p>
      </BookSection>

      <BookSection title="3. L’auberge du Seau percé">
        <p>
          La grande salle comprend cinq tables et un comptoir. Une porte donne sur la salle du fond, plus discrète, et une autre sur la cour où sont rangés les chariots.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          La patronne, <Pnj slug="mara-lys">Mara-Lys</Pnj>, est une Bretonne de quarante ans, veuve d’un caravanier. Les villageois l’ont nourrie lorsque son mari est tombé malade, et elle ne refuse jamais un repas à un affamé. Elle devine que les personnages viennent du fort et leur demande qui les recherche, car elle craint pour son jeune fils Joss, qui répète tout ce qu’il voit. « Vous aurez votre soupe de toute façon. Mais j’ai mon petit avec moi, ici. Alors dites-moi, qui est-ce qui vous cherche ? »
        </p>
        <p>
          Un personnage la rassure en réussissant un jet de Discours DD 10. Aucun jet n’est nécessaire si le groupe a sauvé Quintus, le jeune soldat de l’infirmerie, au scénario 1. Mara-Lys installe alors les personnages dans la salle du fond et leur montre une trappe cachée sous un tapis. Elle mène à la cave, d’où un passage secret ressort dans les buissons, derrière l’enclos des bêtes. L’aubergiste leur recommande de s’y réfugier dès qu’ils l’entendront parler fort.
        </p>
        <p>
          En cas d’échec, elle les sert à la table de la fenêtre, visible de toute la place, et envoie Joss avertir Keld, qui se met à les surveiller. Un groupe qui paie d’avance obtient la salle du fond sans jet, mais Mara-Lys ne mentionne pas la trappe tant qu’il n’a pas gagné sa confiance.
        </p>
        <p>
          Prendre un repas coûte 1 cran. Chaque personnage attablé récupère 1d6 points de Santé et 2 points de Magie.
        </p>

        <BookHeading>Les clients</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un Khajiit au pelage couleur de sable et aux doigts couverts de bagues, dirige une caravane marchande. Il cherche quelqu’un pour retrouver sa mule (zone 6). Ses palefreniers sont malades, et il ne peut pas reprendre la route avant leur rétablissement.
        </p>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un Breton assis à la table du coin, fixe la même page d’une lettre depuis l’arrivée des personnages. Ce faussaire attend le départ de la caravane pour quitter le village sans être suivi. Il peut fabriquer un faux avis de recherche (zone 2) et intervient dans la scène 7.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite rencontrée au scénario 1, feint de dormir sur un banc et écoute toutes les conversations. Elle est absente si les personnages l’ont laissée au fort, l’ont dénoncée à Larethil ou se sont servis de Fenn comme appât. Elle a dans ce cas vendu sa copie de la carte à Riven pour deux septims, puis quitté le village.
        </p>

        <BookHeading>Les rumeurs du fort</BookHeading>
        <p>
          Au comptoir, le muletier raconte l’incendie en échange de quelques verres. Il tient son récit de soldats impériaux croisés pendant la nuit. Si les personnages sont entrés dans l’infirmerie au scénario 1, les clients savent comment ils ont traité Quintus. S’ils l’ont sauvé, on leur fait une place et on leur offre à boire. S’ils l’ont abandonné, personne ne les dénonce, mais chaque service rendu au village leur coûte quelques pièces supplémentaires, ou bien une corvée et 1 cran de plus.
        </p>

        <BookHeading>Le muletier</BookHeading>
        <p>
          Le muletier est criblé de dettes que la prime suffirait à effacer. Il reconnaît les personnages au bout de 1 cran si les portraits sont ressemblants, ou si l’un d’eux a prononcé au village un vrai nom inscrit sur l’avis. Sinon, il lui faut 3 crans. Les personnages le voient alors sortir derrière eux, puis s’attarder à proximité en feignant de resserrer la sangle de sa mule.
        </p>
        <p>
          Dix septims suffisent à acheter son silence. Il renonce aussi à la prime si les personnages lui apprennent qu’elle vient du Thalmor, car le nom de son grand-père est gravé sur l’une des pierres rouges. S’il est menacé, il promet de se taire, puis parle à la première occasion. S’il est enfermé, il tambourine contre la porte jusqu’à ce qu’on le libère, et Keld se met à surveiller le groupe. Si personne ne s’occupe de lui, il repère la cachette des personnages et y conduit les faux marchands dans la scène 8.
        </p>

        <RuleBox title="La promesse faite à Joss" label="Événement étrange">
          <p>
            Joss tire un personnage de votre choix par la manche et lui réclame l’histoire qu’il lui a promise la veille. Il montre même le tabouret sur lequel le personnage était assis, près du feu. Celui-ci se trouvait pourtant en prison ce jour-là.
          </p>
          <p>
            L’enfant dit la vérité. Lorsque le Thalmor active le Numidium, un géant de métal qu’il reconstruit en secret, le monde tel qu’il aurait pu être devient visible un instant, et le personnage y a fait cette promesse. N’en révélez pas la cause, qui sera expliquée au scénario 10. Notez le nom du personnage, car Joss lui réclamera de nouveau son histoire au scénario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Le sanctuaire de Mara">
        <p>
          Le sanctuaire est une salle fraîche creusée dans le rocher qui domine l’entrée du village. Il contient un autel et quatre paillasses. Deux d’entre elles sont occupées par les palefreniers de Ra’zzir, en proie à une forte fièvre.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj>, une femme d’une soixantaine d’années, est prêtresse de Mara, la déesse de la compassion. Elle soigne tous ceux qui se présentent, à condition qu’ils laissent leurs armes à l’entrée. Pour distraire ses patients, elle commente la fresque du mur, où Morwha, la déesse aux quatre bras des Rougegardes, côtoie Mara, qui n’en a que deux.
        </p>
        <p>
          Se faire soigner coûte 1 cran par blessé. Anara rend toute sa Santé à un personnage ou guérit l’une de ses Blessures. Elle demande en paiement deux seaux d’eau du puits, que sa hanche malade ne lui permet plus de porter.
        </p>

        <BookHeading>La question d’Anara</BookHeading>
        <p>
          Pendant les soins, Anara demande à chacun ce qu’il compte faire de sa liberté retrouvée. Laissez à chaque joueur le temps de répondre pour son personnage. La prêtresse accepte toute réponse sincère, y compris l’aveu qu’il n’en sait rien.
        </p>
        <p>
          Si les personnages lui parlent franchement, Anara fait glisser la dalle de l’autel et leur montre une cachette où six personnes peuvent se serrer. Elle a soigné des victimes des interrogatoires du Thalmor et invite le groupe à s’y réfugier s’il entend arriver des chevaux.
        </p>
      </BookSection>

      <BookSection title="5. La forge">
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un Nordique de très grande taille aux bras marqués de brûlures. Dans son pays, Bordeciel, des soldats elfes ont emmené son petit frère, qui priait Talos, un dieu interdit par le Thalmor. Il ne l’a jamais revu. Depuis, il cache douze lances sous son tas de charbon, en prévision du jour où le Thalmor viendra au village. Il ne parle pas de son frère, mais offre son aide dès qu’il apprend qui poursuit les personnages.
        </p>

        <BookHeading>S’équiper</BookHeading>
        <p>
          Une visite à la forge coûte 1 cran. Chaque personnage présent reçoit une arme et une armure légère en échange de quelques pièces, ou de 1 cran supplémentaire passé à actionner le soufflet. Hadring retire gratuitement les fers que certains porteraient encore.
        </p>
        <p>
          Si les personnages lui offrent une cape ou une lame prise au Thalmor, Hadring la cloue au-dessus de sa porte et équipe tout le groupe, y compris les absents.
        </p>

        <BookHeading>La liste d’achats</BookHeading>
        <p>
          Si les personnages lui lisent la liste contenue dans le dossier, Hadring s’arrête sur les plus grands anneaux. Il a travaillé dix ans dans une mine et reconnaît les pièces d’une articulation, semblable à un genou. La machine à laquelle elles sont destinées serait plus haute que Fort Brisegrès.
        </p>
        <p>
          Hadring a raison, puisqu’il s’agit du Numidium. Ne révélez pas ce nom aux joueurs, qui découvriront la machine au scénario 10.
        </p>
      </BookSection>

      <BookSection title="6. La ravine">
        <p>
          Pendant l’orage de la nuit, Perle, la mule grise de Ra’zzir, s’est enfuie et a glissé dans une ravine, à un quart d’heure de marche du village. Trop corpulent pour descendre lui-même, le marchand demande aux personnages d’aller la chercher et de rapporter ses sacoches. Comme S’rifa, il parle de lui à la troisième personne. « Perle, la mule de Ra’zzir, est tombée dans la ravine. Ra’zzir donnerait beaucoup pour la revoir. Et ses sacoches aussi, puisque vous y serez. »
        </p>
        <p>
          Ra’zzir est sincèrement attaché à sa mule, mais ses sacoches l’inquiètent davantage qu’il ne l’admet. Il aide des fugitifs à passer la frontière, cachés sous ses tapis, et ses carnets contiennent tous leurs noms. Si on l’interroge à ce sujet, il prétend qu’il s’agit de simples comptes.
        </p>
        <p>
          Perle est bloquée sur un rebord à mi-pente et mord quiconque l’approche. La remonter coûte 1 cran et demande un jet de Survie ou d’Athlétisme DD 10. En cas d’échec, la mule est sauvée, mais un carnet reste au fond de la ravine, ouvert sur une page de noms. Le récupérer coûte 1 cran supplémentaire.
        </p>

        <BookHeading>Récompense</BookHeading>
        <p>
          Ra’zzir offre au groupe le voyage jusqu’à Sentinelle. Si les personnages choisissent l’autre ville, il leur donne de l’eau et des provisions. Une fois sa mule retrouvée, il reconnaît aussi le cachet aux trois plumes si on le lui montre, pour l’avoir vu sur des caisses dans le port de Sentinelle. Le Thalmor fait donc transiter ses achats par une ville qui lui est hostile.
        </p>
      </BookSection>

      <BookSection title="7. Les deux contacts">
        <p>
          Jouez cette scène au premier moment de calme, sans cocher de cran. Le groupe y apprend que deux personnes peuvent déchiffrer la carte : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, marchand à Sentinelle. Si les faux marchands arrivent avant que la scène n’ait eu lieu, jouez-la pendant le départ (scène 9).
        </p>
        <p>
          Une seule personne fournit ces renseignements. Il s’agit d’Ammar s’il accompagne le groupe et, en son absence, de S’rifa. Si celle-ci a quitté le village, ou si les personnages refusent son prix, Riven la remplace.
        </p>

        <BookHeading>Ammar</BookHeading>
        <p>
          Les côtes bandées, Ammar raconte enfin son histoire. Il tenait les comptes d’un marchand de Sentinelle lorsqu’il a vu des Hauts-Elfes payer de vieilles pièces de métal au prix de l’or. Il a porté ses preuves à l’Empire en espérant des remerciements, et celui-ci l’a emprisonné par crainte d’une nouvelle guerre.
        </p>
        <p>
          Il correspond depuis des années avec Celinne et Salim, sans les avoir jamais rencontrés. Il explique aussi comment s’assurer qu’ils sont libres de parler. « Parlez-leur des trois plumes. S’ils disent que ça ne leur rappelle rien, c’est qu’ils sont surveillés. Partez. S’ils ferment la porte à clé, vous pouvez rester. »
        </p>

        <BookHeading>S’rifa</BookHeading>
        <p>
          S’rifa a autrefois transporté des caisses marquées de trois plumes, et a compris pendant la nuit à qui elles appartenaient. Celinne et Salim l’avaient interrogée à leur sujet. Elle livre leurs noms en échange d’un service que les personnages doivent lui promettre à voix haute, sans pouvoir encore préciser lequel.
        </p>
        <p>
          Notez cette promesse, que S’rifa rappellera au scénario 8. Une seule suffit pour tout ce qu’elle donne au groupe, y compris au scénario 2. Si les personnages refusent, elle sort bouder près du puits, et Riven prend sa place.
        </p>

        <BookHeading>Riven</BookHeading>
        <p>
          L’hiver dernier, Riven a été payé pour livrer à Sentinelle six caisses marquées de trois plumes, avec interdiction de les ouvrir. Son associé Tobin en a ouvert une et a été tué. Depuis, Riven recherche leur commanditaire. Celinne et Salim enquêtaient sur les mêmes caisses, et il donne leurs noms sans rien demander, dans l’espoir que les personnages vengent son ami. Il ne peut pas mener l’enquête lui-même, car son lien avec Tobin est connu de tous.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Un groupe qui ne possède plus le dossier a besoin de la copie que S’rifa a réalisée trois semaines avant l’attaque, en croyant qu’elle menait à un trésor. Elle la garde cousue dans sa veste et la cède contre la même promesse de service. Elle a également lu les deux autres documents. Elle se souvient surtout d’anneaux plus larges que des roues de chariot, livrés près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Si les personnages refusent cette promesse, Riven achète la copie à S’rifa pour deux septims et la leur offre. Si S’rifa a quitté le village, il la possède déjà et la leur donne également.
        </p>
        <p>
          Précisez aux joueurs que cette copie permet de trouver la ruine, mais que seul le dossier original constitue une preuve.
        </p>

        <BookHeading>Choisir une destination</BookHeading>
        <p>
          Les deux villes permettent de poursuivre la campagne. Présentez-les aux joueurs, puis laissez-les en débattre.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville impériale, au nord. Le Thalmor s’y déplace sans entrave et donne ses ordres à la garde. Celinne y voit passer tous ceux qui s’intéressent aux machines anciennes. Riven propose de guider le groupe jusque-là.
        </p>
        <p>
          <strong>Sentinelle</strong>, à l’ouest, est un port de Lenclume d’où le Thalmor est banni. Il y envoie donc des espions, et n’importe quel acheteur peut en être un. Salim peut y retrouver le chemin suivi par les caisses. La caravane de Ra’zzir s’y rend.
        </p>

        <BookHeading>Si le groupe veut partir plus tôt</BookHeading>
        <p>
          Rappelez aux joueurs que la caravane ne peut pas rouler tant que les palefreniers sont malades, et que Riven attend son départ pour se mettre en route. Si les personnages quittent malgré tout le village, ils patientent sous les palmiers, à l’embranchement des routes. Lorsque l’horloge est pleine, ils aperçoivent trois cavaliers au loin. Passez alors directement à la scène 9.
        </p>
      </BookSection>

      <BookSection title="8. Les faux marchands">
        <p>
          Cette scène commence lorsque l’horloge est pleine. Demandez à chaque joueur où se trouve son personnage, puis lisez ou paraphrasez le texte suivant, qui décrit la place telle qu’on la voit depuis une fenêtre ou entre deux volets.
        </p>
        <ALire>
          <p>
            Des sabots résonnent dans la rue. Trois cavaliers avancent au pas entre les maisons, où les volets se ferment les uns après les autres. Près du puits, une femme balaie des traces de boue, les yeux fixés au sol.
          </p>
          <p>
            Les cavaliers s’arrêtent devant l’auberge. Ils portent des manteaux de marchands tout neufs, encore marqués par les plis. Le premier, un Haut-Elfe souriant, salue la femme et s’excuse pour la poussière. Le deuxième observe les fenêtres une à une. Le troisième se dirige vers le panneau d’affichage.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          L’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, un ancien comédien, commande deux éclaireurs armés de dagues dissimulées sous leurs manteaux. C’est lui qui fouillait la salle des casiers au scénario 1. Si le groupe l’y a rencontré, ils se reconnaissent au premier regard. Les trois hommes cherchent le dossier, ou la copie de la carte si Larethil a repris l’étui et constaté que le cachet avait été recollé. S’il est libre, ils doivent aussi reprendre Ammar. Demandez alors aux joueurs où il se cache.
        </p>
        <p>
          Si Elyndor est mort au fort, un vétéran du Thalmor le remplace avec le même profil. Il récite sans conviction un texte appris par cœur.
        </p>

        <BookHeading>Développement</BookHeading>
        <p>
          Elyndor a prétendu devant Keld avoir fui le Thalmor, comme d’autres Hauts-Elfes établis en Lenclume. Si les personnages ont dit la vérité au guetteur, celui-ci n’est pas dupe. Il passe par la cour pour les prévenir et leur demande s’ils connaissent ce Haut-Elfe. Les personnages installés à la table de la fenêtre voient arriver les cavaliers et ont juste le temps de sortir par la cour, d’où ils peuvent se glisser entre les maisons ou rejoindre Keld.
        </p>
        <p>
          Au comptoir, Elyndor dit chercher des amis disparus la nuit de l’incendie et demande si on a laissé un message pour lui. Mara-Lys répond d’une voix forte, que l’on entend depuis la salle du fond, et le prie de lui montrer le tissu qu’il prétend vendre. Comme il n’en a pas, il invente une attaque de brigands. Demandez aux joueurs ce que font leurs personnages pendant cette conversation.
        </p>
        <p>
          Sans intervention de leur part, les trois hommes consultent ensuite le panneau d’affichage. Si le faux avis de Riven s’y trouve, ils partent aussitôt au galop vers le sud, et il suffit aux personnages de rester cachés. Dans le cas contraire, ils fouillent les maisons une à une. Le muletier les conduit directement à la cachette du groupe si personne ne l’en a dissuadé. Entourés de soixante Rougegardes, ils n’attaquent pas les premiers.
        </p>

        <BookHeading>Se cacher ou fuir</BookHeading>
        <p>
          Si Mara-Lys leur a montré la trappe, les personnages peuvent s’enfuir par la cave. Ils ressortent derrière l’enclos sans aucun jet, et le muletier ignore l’existence de ce passage.
        </p>
        <p>
          Si Anara leur a montré la cachette de l’autel, ils peuvent s’y réfugier. Un éclaireur entre dans le sanctuaire, mais la prêtresse lui confie la bassine d’un malade et il ressort aussitôt. Lorsque le muletier a suivi le groupe, prévenez les joueurs qu’il approche avec les faux marchands. Les personnages doivent alors quitter leur cachette et se glisser entre les maisons.
        </p>
        <p>
          Quitter le village entre les maisons demande à chaque personnage un jet de Furtivité DD 12. Si la moitié d’entre eux au moins réussit, tout le groupe s’éloigne sans être vu. En cas d’échec, un éclaireur le repère derrière l’enclos et alerte ses compagnons. Les personnages peuvent combattre ou s’échapper en courant, mais le Thalmor connaîtra leurs visages.
        </p>

        <BookHeading>Menacer Elyndor</BookHeading>
        <p>
          Si Elyndor a négocié avec les personnages au fort, il l’a caché à Larethil. Ils peuvent le menacer de tout lui révéler en réussissant un jet de Discours DD 12. Elyndor annonce alors à ses hommes que la piste mène au sud, les emmène et ne décrit les personnages à personne. En cas d’échec, il ordonne à ses éclaireurs d’attaquer (voir « Combattre sur la place »).
        </p>

        <BookHeading>Sonner la cloche</BookHeading>
        <p>
          Keld accepte de donner l’alarme s’il a la preuve que ces hommes servent le Thalmor. L’avis de recherche suffit, sans aucun jet, car il invite à s’adresser à des « marchands de passage », et ceux-ci sont menés par un Haut-Elfe. À défaut, il faut le convaincre en réussissant un jet de Discours DD 12. En cas d’échec, il refuse de risquer la vie de ses voisins sur un simple soupçon, mais retient les marchands cinq minutes, le temps que le groupe disparaisse.
        </p>
        <p>
          Au son de la cloche, vingt habitants armés de fourches encerclent les chevaux, et Hadring leur distribue ses douze lances. Elyndor lève les mains. Hadring veut enfermer les trois hommes dans sa cave pour les interroger. Keld préfère les renvoyer, car leur disparition en attirerait trente autres. Il laisse la décision aux personnages, qui connaissent mieux l’ennemi.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Les renvoyer.</strong> Les villageois les reconduisent à pied à la frontière et gardent leurs chevaux. Les trois hommes décrivent les personnages à leurs supérieurs.</li>
          <li><strong>Les interroger.</strong> Elyndor parle pour ne pas être livré à Hadring (voir « Interroger un prisonnier »). Keld les renvoie ensuite, dans les mêmes conditions.</li>
          <li><strong>Les garder prisonniers.</strong> Keld y consent jusqu’au soir, ce qui donne une journée d’avance au groupe. Une fois relâchés, ils racontent ce qu’ils ont vu.</li>
          <li><strong>Les tuer.</strong> Keld s’interpose et refuse que le sang coule près du puits. Si les personnages insistent, ils doivent les combattre seuls. Les morts ne décrivent personne, mais plus aucune porte ne s’ouvrira au groupe à Puits-Maigre.</li>
        </ul>
        <p>
          Dans tous les cas, le Thalmor apprendra que le village a protégé les personnages et cherchera à se venger. Keld organise des tours de garde dès le soir même. Informez-en les joueurs et laissez-les lui donner un conseil.
        </p>
        <p>
          Les personnages peuvent aussi préparer une embuscade avec Keld avant l’arrivée des marchands. La question de la preuve se règle alors à l’avance. Demandez à chaque joueur où se poste son personnage et faites sonner la cloche lorsque les trois hommes atteignent le puits.
        </p>

        <BookHeading>Combattre sur la place</BookHeading>
        <p>
          Les villageois quittent la place et laissent le groupe face aux trois hommes. Chacun d’eux prend la fuite dès qu’il a perdu la moitié de sa Santé. Si un seul s’échappe, le Thalmor connaîtra les visages des personnages. Détacher les chevaux avant le combat oblige les fuyards à partir à pied et permet de les rattraper facilement.
        </p>

        <BookHeading>Interroger un prisonnier</BookHeading>
        <p>
          Un homme capturé échange ce qu’il sait contre sa vie. Larethil l’a chargé de récupérer des documents et de capturer ceux qui les ont lus. Elle reçoit elle-même ses ordres d’un mage nommé Vaelion Sul, qu’il redoute visiblement. Il sait que le Thalmor achète des machines en grand nombre, mais ignore dans quel but. S’il est relâché, il décrit les personnages à ses supérieurs.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Keld sonne la cloche sans attendre de preuve. Les villageois accourent, et les faux marchands s’enfuient avec le dossier si l’un des vaincus le portait. Ils ne trouvent pas la copie de S’rifa, dissimulée dans une doublure. Anara relève les blessés, et chaque personnage tombé à 0 point de Santé conserve une Blessure, selon la règle habituelle. Un groupe qui n’a plus de carte en recevra une pendant la scène 9.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Espion Elyndor', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Fuit par les toits à la moitié de sa Santé.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Dague sous le manteau. Fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="9. Le départ">
        <p>
          La caravane de Ra’zzir attend sous trois palmiers, à la sortie du village, là où la route de Haltevoie se sépare de celle de Sentinelle. Perle est attelée. Si les personnages ne l’ont pas secourue, un voisin s’en est chargé. La fièvre des palefreniers est tombée dans la matinée, et Ra’zzir ne veut plus attendre.
        </p>
        <p>
          S’ils se sont cachés ou enfuis, Mara-Lys a fini par déclarer aux faux marchands que les fugitifs étaient partis vers le sud, et ceux-ci suivent encore cette piste.
        </p>
        <p>Lorsque les personnages rejoignent la caravane, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            La chaleur monte déjà du sol. À l’ombre de trois palmiers, deux palefreniers au teint pâle vérifient l’attelage des chariots, tandis qu’une mule grise tire obstinément en arrière. Au sommet de la rue, le guetteur est de nouveau assis sur son banc. Une colonne de fumée s’élève toujours au-dessus des montagnes.
          </p>
          <p>
            La route se divise ici en deux. La branche de droite monte vers des collines grises. Celle de gauche file droit vers le désert, où l’horizon ondule sous le soleil. Un marchand khajiit aux doigts bagués grimpe sur le premier chariot et annonce que Ra’zzir n’attendra personne.
          </p>
        </ALire>

        <BookHeading>Vérifier la carte</BookHeading>
        <p>
          Aucun groupe ne doit terminer ce scénario sans la carte ni les deux noms. Demandez aux joueurs de vous confirmer qu’ils les ont. Si la carte leur manque, S’rifa découd sa veste et leur remet sa copie en échange de sa promesse de service. S’ils refusent, ou si elle est absente, Riven la leur donne gratuitement.
        </p>
        <p>
          Si les personnages sont partis sans prévenir personne, Riven les rattrape à cheval au bout d’une heure et leur apporte la carte et les deux noms.
        </p>

        <BookHeading>Les raisons de continuer</BookHeading>
        <p>
          La personne qui a donné les deux noms résume la situation : le Thalmor a brûlé un fort pour trois feuilles, fait livrer des machines près d’Alinor, s’intéresse à l’Airain creux, et Vaelion Sul veut éliminer les témoins. Laissez les joueurs compléter ce résumé avec ce qu’ils ont appris.
        </p>
        <p>
          Si les personnages envisagent de disparaître, elle leur fait remarquer que le Thalmor a tout intérêt à les tuer tant qu’ils sont les seuls à savoir. Leur mort deviendra inutile dès que le secret sera connu de tous. S’ils souhaitent alerter les Rougegardes, elle répond qu’un achat de vieilles pièces ne convaincra personne, et qu’il faut d’abord découvrir ce que contient la ruine.
        </p>

        <BookHeading>Le bâton d’Ammar</BookHeading>
        <p>
          Trop connu des espions pour franchir les portes d’une ville, Ammar part caché sous les tapis de Ra’zzir et descendra en chemin chez des cousins caravaniers. Il remercie les personnages de l’avoir sorti du fort et leur remet la moitié d’un petit bâton en os, fendu dans la longueur. Les caravaniers utilisent ce signe pour reconnaître les amis de leurs amis. Il a envoyé l’autre moitié avec sa première lettre.
        </p>
        <p>
          Si Ammar est absent, le groupe a reçu cet objet au scénario 1 ou 2, et S’rifa ou Riven lui en explique l’usage. Le contact choisi, Celinne ou Salim, possède l’autre moitié. Présenter le bâton donne un bonus de +2 au premier jet de Discours effectué avec lui.
        </p>

        <BookHeading>Les adieux de S’rifa</BookHeading>
        <p>
          Si elle est encore au village, S’rifa vient saluer les personnages avant de retourner à ses affaires. Elle leur recommande d’emporter davantage d’eau et les serre un à un dans ses bras. Elle en profite pour dérober un petit objet à l’un d’eux. Choisissez cet objet, notez-le et n’en dites rien aux joueurs, car S’rifa le rapportera au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Le voyage dure dix jours, quelle que soit la destination. Il laisse aux personnages le temps de se rétablir : leur Santé et leur Magie reviennent au maximum, et leurs Blessures sont guéries.
        </p>

        <BookHeading>La route de Sentinelle</BookHeading>
        <p>
          La caravane voyage de nuit pour éviter la chaleur, et ses membres dorment le jour sous les chariots. Le trajet est gratuit si le groupe a sauvé Perle. Sinon, les personnages paient leur passage en montant la garde et en déchargeant les tapis.
        </p>
        <p>
          Un soir, Ra’zzir leur montre le Serpent, la seule constellation qui se déplace dans le ciel, sous laquelle il refuse d’établir le camp. Demandez à chaque joueur sous quelle constellation son personnage est né et s’il croit à son influence.
        </p>

        <BookHeading>La route de Haltevoie</BookHeading>
        <p>
          Riven conduit le groupe par un col où il gèle la nuit, puis à travers une lande parsemée de pierres levées plus anciennes que tous les royaumes. Il les contourne toujours par la gauche, selon une coutume dont il a oublié l’origine.
        </p>
        <p>
          Chaque soir, il fabrique de faux papiers. Demandez à chaque joueur quel métier doit figurer sur ceux de son personnage. Ces papiers donnent un bonus de +2 aux jets de Discours face aux habitants de la ville. Riven fait demi-tour avant d’atteindre les portes.
        </p>

        <BookHeading>La lettre de Dalia</BookHeading>
        <p>
          Si le groupe a aidé la sergente Dalia au scénario 1, un cavalier le rattrape le septième jour et lui remet un message. Dalia l’a envoyé interroger les villages de la frontière, et Keld lui a indiqué la route.
        </p>
        <RuleBox title="Le message de la sergente" label="Document">
          <p>
            « Vous figurez toujours parmi les morts de mon registre. Faites en sorte que cela dure. On m’a ordonné d’écrire que l’incendie était un accident. Un envoyé du Conseil des Anciens a relu deux fois la liste des prisonniers, et l’absence d’un nom l’a mis en colère. J’ignore lequel. Détruisez cette lettre. Dalia »
          </p>
        </RuleBox>
        <p>
          L’envoyé cherchait Ammar. Le conseiller Daro, membre de ce Conseil qui gouverne aux côtés de l’empereur, avait fait enfermer le comptable en secret et redoute à présent le scandale. Les personnages qui ont lu la lettre du capitaine Varo peuvent le deviner. Les autres comprennent seulement que l’Empire dissimule quelque chose. Tous rencontreront Daro au scénario 8.
        </p>
        <p>
          Le dixième jour, les remparts de la ville apparaissent au bout de la route, et une longue file de voyageurs attend devant la porte. Avant d’arrêter la partie, demandez aux joueurs ce que leurs personnages comptent faire en arrivant. Rappelez-leur au besoin qu’ils cherchent une personne capable de lire la carte de l’Airain creux. Le scénario 4 commence devant cette porte.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario, puis un second +1 pour avoir terminé l’acte I.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne. L’Attention, un compteur introduit au scénario 4, mesure à quel point le Thalmor est sur la trace du groupe.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe part pour Haltevoie.', change: 'Son contact est l’archiviste Celinne Fairmont. Les faux papiers de Riven donnent un bonus de +2 en Discours face aux habitants de la ville.', quand: 'Scénario 4' },
            { fait: 'Le groupe part pour Sentinelle.', change: 'Son contact est le marchand Salim Jarin. Ra’zzir a pu lui parler des caisses marquées de trois plumes.', quand: 'Scénario 4' },
            { fait: 'Le groupe possède le dossier.', change: 'Il détient des preuves que le Thalmor cherche à reprendre.', quand: 'Acte II' },
            { fait: 'Le groupe ne possède que la copie de la carte.', change: 'Il peut trouver la ruine, mais n’a aucune preuve. Le Thalmor recherche toujours ceux qui ont lu les documents.', quand: 'Acte II' },
            { fait: 'Le groupe a conservé l’avis de recherche.', change: 'Le cachet aux trois plumes l’aide à convaincre Celinne ou Salim.', quand: 'Scénario 4' },
            { fait: 'Les portraits étaient ressemblants, ou un faux marchand a pu décrire le groupe.', change: 'Le Thalmor connaît le visage des personnages. L’Attention commence à 1, même si les deux conditions sont remplies.', quand: 'Scénario 4' },
            { fait: 'L’avis était vague et personne n’a pu décrire les personnages.', change: 'L’Attention commence à 0.', quand: 'Scénario 4' },
            { fait: 'Riven a rédigé un faux avis.', change: 'Le groupe lui doit un service. Il réclamera le nom du commanditaire des caisses, afin de venger Tobin.', quand: 'Fin du scénario 5' },
            { fait: 'Le groupe a promis un service à S’rifa.', change: 'Elle lui demandera de faire disparaître un ordre d’arrestation à son nom.', quand: 'Scénario 8' },
            { fait: 'Ammar est parti avec Ra’zzir.', change: 'Il est en sécurité, et les personnages pourront le revoir.', quand: 'Scénario 15' },
            { fait: 'Keld a sonné la cloche, ou un combat a eu lieu sur la place.', change: 'Le Thalmor se vengera du village, que les tours de garde et les lances de Hadring permettront de sauver.', quand: 'Scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
