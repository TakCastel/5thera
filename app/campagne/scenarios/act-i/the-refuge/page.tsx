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
          Au matin de leur évasion, les personnages atteignent Puits-Maigre, un village de Lenclume au bord du désert. Ils peuvent s’y nourrir, s’y faire soigner et s’y équiper, surtout à l’auberge du Seau percé et dans ses environs. Mais trois soldats du Thalmor, déguisés en marchands, sont déjà en route et arriveront dans deux ou trois heures.
        </p>
        <p>
          Chaque service demandé aux habitants prend du temps et rapproche l’arrivée de ces hommes. Les personnages doivent choisir ce qui leur est le plus utile, puis trouver comment échapper à leurs poursuivants sans mettre en danger ceux qui les ont accueillis.
        </p>
        <p>
          Ce scénario conclut l’acte I. À la fin, le groupe doit posséder la carte volée au Thalmor et connaître le nom de deux personnes capables de la déchiffrer. Elles vivent dans deux villes différentes, et les personnages choisissent celle où ils se rendent.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a attaqué Fort Brisegrès pour reprendre le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> et le dossier. Cet étui contient la liste de pièces de machines achetées à prix d’or, la carte d’une ruine appelée l’Airain creux et l’ordre d’éliminer quiconque a lu ces deux documents.
        </p>
        <p>
          L’ordre est signé Vaelion Sul, un archimage haut-elfe et l’adversaire principal de la campagne. Que les personnages détiennent ou non le dossier, ils sont condamnés.
        </p>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>, qui a dirigé l’assaut, ne peut pas se montrer en Lenclume en plein jour sans déclencher l’alerte. Elle a donc payé un cavalier breton pour afficher une prime dans les villages de la frontière, puis envoyé trois hommes sans uniforme capturer les fugitifs.
        </p>
        <p>
          Les Rougegardes, le peuple de Lenclume, haïssent le Thalmor. Il y a soixante ans, l’Empire a acheté la paix en cédant une partie de leur pays aux Hauts-Elfes, et les Rougegardes ont dû repousser seuls l’envahisseur. Toutes les familles de Puits-Maigre ont perdu un proche dans cette guerre. Les noms des morts sont gravés sur les pierres rouges de la frontière, que les villageois repeignent à chaque printemps. Ils aident volontiers les ennemis du Thalmor, mais tremblent pour leurs enfants.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Puits-Maigre compte soixante habitants et une seule rue. Elle descend du rocher qui abrite le sanctuaire (zone 4), passe devant la forge (zone 5) et s’achève sur la place du puits (zone 2), devant l’auberge (zone 3). Un œil bleu est peint au-dessus de chaque porte. Selon les villageois, le désert est curieux, et il n’ose pas entrer dans une maison qui le regarde.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <p>
          Les personnages arrivent par l’entrée du village (zone 1) et visitent ensuite les lieux dans l’ordre de leur choix. Jouez la scène 7 au premier moment de calme, et la scène 8 dès que l’horloge est pleine.
        </p>

        <RuleBox title="L’horloge du village" label="Règle">
          <p>
            Une horloge représente le temps qui précède l’arrivée des faux marchands. Chaque cran dure une demi-heure. Dessinez-la à la vue de tous lorsque les personnages découvrent l’avis de recherche (zone 2) ou, au plus tard, lorsqu’ils entrent dans l’auberge. Annoncez alors que quelqu’un viendra au village chercher les fugitifs. S’ils ont espionné Larethil au scénario 2, ils savent déjà qu’il s’agira de faux marchands.
          </p>
          <p>
            Le nombre de crans dépend de la Distance que le groupe a conservée à la fin du scénario 2.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Distance 5.</strong> L’horloge a six crans.</li>
            <li><strong>Distance 3 ou 4.</strong> L’horloge a cinq crans.</li>
            <li><strong>Distance 1 ou 2, ou groupe capturé.</strong> L’horloge a quatre crans.</li>
          </ul>
          <p>
            Un repas à l’auberge, les soins d’un blessé, une visite à la forge et la recherche de la mule coûtent chacun 1 cran. Annoncez toujours ce coût à l’avance. Les personnages peuvent se séparer pour mener plusieurs activités pendant le même cran, mais il faut être présent pour profiter du repas ou recevoir des armes, et soigner trois blessés coûte 3 crans.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet est un échec s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure de votre choix. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="La surveillance de Keld" label="Règle">
          <p>
            Selon la conduite des personnages, Keld, le guetteur du village, peut se mettre à les surveiller. Le DD de leurs jets de Furtivité à Puits-Maigre augmente alors de 2. Ce malus ne se cumule pas, même si Keld a plusieurs raisons de se méfier.
          </p>
        </RuleBox>
        <p>
          Les personnages qui ont récupéré leurs affaires au fort possèdent en tout une vingtaine de septims, les pièces d’or de Tamriel. Les autres paient en travaillant. Inutile de tenir le compte des petites dépenses.
        </p>
      </BookSection>

      <BookSection title="1. L’entrée du village">
        <p>
          Lorsque les personnages arrivent en vue des premières maisons, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Une odeur de pain chaud flotte dans l’air sec. Passé un énorme rocher, le sentier devient une rue de terre battue, bordée de maisons aux murs jaunes, qui descend vers un puits. Un œil bleu est peint au-dessus de chacune des portes.
          </p>
          <p>
            Sur le premier seuil, une petite fille mange un morceau de pain et agite la main. Une femme la ramène à l’intérieur, et une barre retombe derrière le battant. Un peu plus loin, un homme quitte son banc, une lance à la main, et s’avance au milieu de la rue. Son regard s’arrête sur vos poignets, puis remonte le sentier derrière vous.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> est le guetteur du village, comme son père avant lui, et veille sur la cloche d’alarme suspendue près de son banc. Il a vu brûler le fort pendant la nuit et reconnaît sans peine les marques de fers sur les poignets des personnages. Leurs crimes lui importent peu. Il veut savoir si quelqu’un les poursuit, pour avoir le temps de mettre les enfants à l’abri.
        </p>
        <p>
          Keld n’a pas l’intention de les chasser, car il n’existe aucun autre puits à une journée de marche. « L’eau est à tout le monde. Dites-moi seulement qui vient derrière vous. » Il demande aussi leurs noms et accepte sans discuter ceux qu’on lui donne. Notez quels personnages donnent leur vrai nom, car ce nom figure peut-être sur l’avis de recherche affiché sur la place (zone 2).
        </p>
        <p>
          Si les personnages disent la vérité, Keld s’enquiert du nombre de leurs poursuivants et les laisse passer. Il promet de les prévenir si des inconnus se présentent, et le groupe obtient un bonus de +2 pour le convaincre de sonner la cloche dans la scène 8.
        </p>
        <p>
          S’ils nient le danger, aucun jet ne permet de tromper Keld : les marques des fers et l’incendie parlent pour eux. Prévenez-en les joueurs. Il les autorise tout de même à boire, mais il les surveille désormais.
        </p>
        <p>
          Le sentier du nord permet d’éviter Keld. Il contourne les maisons et rejoint l’arrière de l’auberge (zone 3). Une heure plus tard, le guetteur découvre malgré tout la présence des personnages et se met à les surveiller.
        </p>

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Fenn, le soldat de dix-sept ans que le groupe a pu secourir au scénario 2, est né à Puits-Maigre. Keld, qui lui avait déconseillé de s’engager, le reconnaît de loin et abaisse sa lance. « Ta mère est sur le toit. Elle regarde la fumée depuis cette nuit. » Puis il emmène le garçon se débarbouiller avant de le conduire chez elle.
        </p>
        <p>
          Les personnages entrent alors sans autre question, et la nouvelle fait vite le tour du village. Leur premier jet de Discours à Puits-Maigre bénéficie d’un bonus de +2. Si ce jet sert à convaincre Keld de sonner la cloche, ce bonus ne se cumule pas avec celui qu’ils ont obtenu en lui disant la vérité.
        </p>
        <p>
          Si les personnages ont abandonné Fenn dans les hautes herbes, Keld leur demande s’ils l’ont croisé pendant la nuit. S’ils avouent, il part prévenir la mère du garçon. Le village leur donne toujours à boire et à manger, mais ils perdent le bonus que leur avait valu leur franchise.
        </p>
        <p>
          S’ils mentent, la mère de Fenn frappe à toutes les portes et vient, une heure plus tard, leur demander à eux aussi des nouvelles de son fils.
        </p>
      </BookSection>

      <BookSection title="2. La place du puits">
        <p>
          La rue débouche sur une petite place, entre le puits et l’auberge. Sur un panneau d’affichage, quelques annonces du village côtoient un avis de recherche, que le cavalier de Larethil a cloué là un peu plus tôt dans la matinée avant de repartir.
        </p>
        <p>
          Un jet de Perception DD 10 détermine qui voit l’avis en premier. En cas de réussite, les personnages le remarquent avant tout le monde. En cas d’échec, un enfant le lit à voix haute, et un muletier de passage s’arrête pour l’écouter.
        </p>

        <RuleBox title="L’avis de recherche" label="Document">
          <p>
            L’avis promet deux cents septims pour la capture des « voleurs et incendiaires » de Fort Brisegrès, une somme que personne au village n’a jamais tenue entre ses mains. Pour toucher la prime, il faut laisser à l’auberge un message destiné à des « marchands de passage ». L’aubergiste n’a pas été prévenue.
          </p>
          <p>
            Le nom du Thalmor n’apparaît nulle part, car les villageois auraient aussitôt arraché la feuille. Larethil y a seulement apposé, à l’intention de ses hommes, un cachet de cire qui représente trois plumes d’aigle. C’est le même que sur le dossier, et il trahit l’origine de la prime. Décrivez-le avec précision aux joueurs.
          </p>
          <p>
            L’avis mentionne les vrais noms des personnages, sauf si la sergente Dalia les a inscrits sur la liste des morts au scénario 1. Les portraits sont ressemblants si au moins un des événements suivants s’est produit. Dans le cas contraire, ils pourraient représenter n’importe quels vagabonds.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>L’espion Elyndor a vu les visages des personnages dans la salle des casiers du fort.</li>
            <li>Les personnages ont pris les clés du gardien Brolin, puis l’ont abandonné.</li>
            <li>Les elfes ont capturé Fenn.</li>
            <li>Les elfes ont capturé le groupe au scénario 2. Larethil diffuse alors les portraits pour attirer les complices des personnages.</li>
          </ul>
        </RuleBox>

        <BookHeading>Que faire de l’avis</BookHeading>
        <p>
          Les personnages peuvent arracher l’avis et le conserver. Il suffira à convaincre Keld que les faux marchands servent le Thalmor (scène 8), et son cachet sera de nouveau utile au scénario 4. Un enfant assiste cependant à la scène, et tout le village l’apprend avant midi.
        </p>
        <p>
          S’ils laissent l’avis en place, personne ne leur prête attention, mais le muletier finit par le lire.
        </p>
        <p>
          Ils peuvent enfin le remplacer par un faux, avec l’aide de Riven Sloane, un faussaire installé à l’auberge (zone 3). Riven dessine d’autres visages et signale les fugitifs sur la piste du sud. Échanger discrètement les deux feuilles demande un jet de Vol à la tire DD 12. En cas d’échec, l’échange a bien lieu, mais un habitant l’a vu et réclame dix septims pour se taire.
        </p>
        <p>
          Le groupe conserve l’avis original et doit un service à Riven.
        </p>
      </BookSection>

      <BookSection title="3. L’auberge du Seau percé">
        <p>
          La grande salle compte cinq tables et un comptoir. Une porte donne sur la salle du fond, plus discrète, et une autre sur la cour où l’on range les chariots.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          La patronne, <Pnj slug="mara-lys">Mara-Lys</Pnj>, est une Bretonne de quarante ans, veuve d’un caravanier. Les villageois l’ont nourrie lorsque son mari est tombé malade, et depuis, elle ne refuse jamais un repas à un affamé.
        </p>
        <p>
          Elle devine tout de suite d’où viennent les personnages, et elle s’inquiète pour son jeune fils, Joss, qui répète tout ce qu’il voit. « Vous aurez votre soupe de toute façon. Mais j’ai mon petit avec moi, ici. Alors dites-moi, qui est-ce qui vous cherche ? »
        </p>
        <p>
          Un personnage la rassure en réussissant un jet de Discours DD 10. Aucun jet n’est nécessaire si le groupe a sauvé Quintus, le jeune soldat de l’infirmerie, au scénario 1. Mara-Lys installe alors les personnages dans la salle du fond et leur montre une trappe cachée sous un tapis. La trappe mène à la cave, d’où un passage secret ressort dans les buissons, derrière l’enclos des bêtes. L’aubergiste leur conseille d’y filer dès qu’ils l’entendront parler fort.
        </p>
        <p>
          En cas d’échec, elle les sert à la table de la fenêtre, visible de toute la place, et envoie Joss avertir Keld, qui se met à les surveiller.
        </p>
        <p>
          Un groupe qui paie d’avance obtient la salle du fond sans jet, mais Mara-Lys ne mentionne pas la trappe tant qu’il n’a pas gagné sa confiance.
        </p>
        <p>
          Un repas coûte 1 cran. Chaque personnage attablé récupère 1d6 points de Santé et 2 points de Magie.
        </p>

        <BookHeading>Les clients</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un Khajiit au pelage couleur de sable et aux doigts couverts de bagues, dirige une caravane marchande. Il cherche quelqu’un pour retrouver sa mule (zone 6). Ses palefreniers sont malades, et il ne peut pas reprendre la route tant qu’ils ne tiennent pas debout.
        </p>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un Breton assis à la table du coin, fixe la même page d’une lettre depuis l’arrivée des personnages. Ce faussaire attend le départ de la caravane pour quitter le village sans se faire remarquer. Il peut fabriquer un faux avis de recherche (zone 2) et joue un rôle dans la scène 7.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite du scénario 1, fait semblant de dormir sur un banc et n’en perd pas une miette. Elle est absente si les personnages l’ont laissée au fort, l’ont dénoncée à Larethil ou se sont servis de Fenn comme appât. Dans ce cas, elle est passée au village avant eux, a vendu sa copie de la carte à Riven pour deux septims et a repris la route.
        </p>

        <BookHeading>Les rumeurs du fort</BookHeading>
        <p>
          Au comptoir, le muletier raconte l’incendie du fort à qui lui paie un verre. Il tient l’histoire de soldats impériaux croisés pendant la nuit. Si les personnages sont entrés dans l’infirmerie au scénario 1, tout le monde ici sait comment ils ont traité Quintus.
        </p>
        <p>
          S’ils l’ont sauvé, on leur fait une place et on leur offre à boire. S’ils l’ont abandonné, personne ne les dénonce, mais chaque service qu’ils demandent au village leur coûte quelques pièces de plus ou, s’ils ne peuvent pas payer, une corvée et 1 cran supplémentaire.
        </p>

        <BookHeading>Le muletier</BookHeading>
        <p>
          Le muletier est criblé de dettes que la prime suffirait à effacer. Il reconnaît les personnages au bout de 1 cran si les portraits sont ressemblants, ou si l’un d’eux a donné au village un vrai nom qui figure sur l’avis. Sinon, il lui faut 3 crans.
        </p>
        <p>
          Les personnages le voient alors sortir derrière eux, puis s’attarder à proximité en feignant de resserrer la sangle de sa mule.
        </p>
        <p>
          Dix septims suffisent à acheter son silence. Il renonce aussi à la prime s’il apprend qu’elle vient du Thalmor, car le nom de son grand-père est gravé sur l’une des pierres rouges.
        </p>
        <p>
          Menacé, il promet de se taire et parle à la première occasion. Enfermé, il tambourine contre la porte jusqu’à ce qu’on le libère, et Keld se met à surveiller le groupe. Si personne ne s’occupe de lui, il repère la cachette des personnages et y conduit les faux marchands dans la scène 8.
        </p>

        <RuleBox title="La promesse faite à Joss" label="Événement étrange">
          <p>
            Joss, le fils de l’aubergiste, tire un personnage de votre choix par la manche et réclame l’histoire promise la veille. Il montre même le tabouret sur lequel le personnage était assis, près du feu. Ce jour-là, pourtant, le personnage était en prison.
          </p>
          <p>
            L’enfant dit la vérité. Le Thalmor reconstruit en secret le Numidium, un géant de métal dont chaque activation laisse entrevoir le monde tel qu’il aurait pu être. Dans ce monde-là, le personnage est passé à l’auberge et a bel et bien fait cette promesse.
          </p>
          <p>
            N’en révélez pas la cause, qui sera expliquée au scénario 10. Notez le nom du personnage, car Joss lui réclamera de nouveau son histoire au scénario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Le sanctuaire de Mara">
        <p>
          Le sanctuaire est une salle fraîche, creusée dans le rocher qui domine l’entrée du village. Il contient un autel et quatre paillasses, dont deux sont occupées par les palefreniers de Ra’zzir, cloués là par une forte fièvre.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj>, une femme d’une soixantaine d’années, est prêtresse de Mara, la déesse de la compassion. Elle soigne tous ceux qui se présentent, à condition qu’ils laissent leurs armes à l’entrée. Pour distraire ses patients, elle commente la fresque du mur, où Mara côtoie Morwha, une déesse des Rougegardes. La première a deux bras, la seconde en a quatre.
        </p>
        <p>
          Les soins coûtent 1 cran par blessé. Anara rend toute sa Santé à un personnage ou guérit l’une de ses Blessures. Pour paiement, elle demande deux seaux d’eau du puits, que sa mauvaise hanche ne lui permet plus de porter.
        </p>

        <BookHeading>La question d’Anara</BookHeading>
        <p>
          Pendant les soins, Anara demande à chacun ce qu’il compte faire de sa liberté retrouvée. Laissez à chaque joueur le temps de répondre. La prêtresse accepte toute réponse sincère, y compris l’aveu qu’on n’en sait rien.
        </p>
        <p>
          Si les personnages lui parlent franchement, Anara fait glisser la dalle de l’autel et leur montre une cachette où six personnes peuvent se serrer. Elle a soigné des victimes des interrogatoires du Thalmor et sait de quoi il est capable. Elle invite le groupe à s’y réfugier dès qu’il entendra des chevaux.
        </p>
      </BookSection>

      <BookSection title="5. La forge">
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un Nordique immense aux bras marqués de brûlures. Dans son pays, Bordeciel, son petit frère priait Talos, un dieu interdit par le Thalmor. Des soldats elfes l’ont emmené, et Hadring ne l’a jamais revu.
        </p>
        <p>
          Depuis, il cache douze lances sous son tas de charbon, en prévision du jour où le Thalmor viendra au village. Il ne parle pas de son frère, mais offre son aide dès qu’il apprend qui poursuit les personnages.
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
          Si les personnages lui lisent la liste d’achats du dossier, Hadring les arrête aux plus gros anneaux. Il a travaillé dix ans dans une mine et reconnaît les pièces d’une articulation, semblable à un genou. La machine capable de les porter serait plus haute que Fort Brisegrès.
        </p>
        <p>
          Hadring a raison, puisqu’il s’agit du Numidium. Ne révélez pas ce nom aux joueurs, qui découvriront la machine au scénario 10.
        </p>
      </BookSection>

      <BookSection title="6. La ravine">
        <p>
          Pendant l’orage de la nuit, Perle, la mule grise de Ra’zzir, s’est enfuie et a glissé dans une ravine, à un quart d’heure de marche du village. Trop corpulent pour y descendre, le marchand demande aux personnages d’aller la chercher et de rapporter ses sacoches. Comme S’rifa, il parle de lui-même à la troisième personne. « Perle, la mule de Ra’zzir, est tombée dans la ravine. Ra’zzir donnerait beaucoup pour la revoir. Et ses sacoches aussi, puisque vous y serez. »
        </p>
        <p>
          Ra’zzir est sincèrement attaché à sa mule, mais ses sacoches l’inquiètent davantage qu’il ne l’admet. Il aide des fugitifs à passer la frontière, cachés sous ses tapis, et ses carnets contiennent tous leurs noms. Si on l’interroge, il prétend que ce sont de simples comptes.
        </p>
        <p>
          Perle est bloquée sur un rebord à mi-pente et mord quiconque l’approche. La remonter coûte 1 cran et demande un jet de Survie ou d’Athlétisme DD 10. En cas d’échec, la mule est sauvée, mais un carnet reste au fond de la ravine, ouvert sur une page de noms. Aller le récupérer coûte 1 cran supplémentaire.
        </p>

        <BookHeading>Récompense</BookHeading>
        <p>
          Ra’zzir offre au groupe le voyage jusqu’à Sentinelle. Si les personnages choisissent l’autre ville, il leur donne de l’eau et des provisions. Il reconnaît aussi le cachet aux trois plumes si on le lui montre, pour l’avoir vu sur des caisses dans le port de Sentinelle. Le Thalmor fait donc transiter ses achats par une ville qui le déteste.
        </p>
      </BookSection>

      <BookSection title="7. Les deux contacts">
        <p>
          Jouez cette scène au premier moment de calme, sans cocher de cran. Le groupe y apprend que deux personnes peuvent déchiffrer la carte : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, marchand à Sentinelle. Si les faux marchands arrivent avant, jouez-la pendant le départ (scène 9).
        </p>
        <p>
          Un seul PNJ fournit ces renseignements. Il s’agit d’Ammar s’il accompagne le groupe et, en son absence, de S’rifa. Si elle a quitté le village, ou si les personnages refusent son prix, Riven la remplace.
        </p>

        <BookHeading>Ammar</BookHeading>
        <p>
          Les côtes bandées, Ammar raconte enfin son histoire. Il tenait les comptes d’un marchand de Sentinelle lorsqu’il a vu des Hauts-Elfes payer de vieilles pièces de métal au prix de l’or. Il a volé des preuves et les a portées à l’Empire en s’attendant à des remerciements. Par peur d’une nouvelle guerre, l’Empire l’a jeté en prison.
        </p>
        <p>
          Ammar correspond depuis des années avec Celinne et Salim, sans les avoir jamais rencontrés. Il explique aux personnages comment vérifier que leur contact est libre de parler. « Parlez-leur des trois plumes. S’ils disent que ça ne leur rappelle rien, c’est qu’ils sont surveillés. Partez. S’ils ferment la porte à clé, vous pouvez rester. »
        </p>

        <BookHeading>S’rifa</BookHeading>
        <p>
          S’rifa a autrefois transporté des caisses marquées de trois plumes, et Celinne et Salim l’avaient interrogée à leur sujet. Cette nuit, elle a compris à qui elles appartenaient. Elle livre les deux noms en échange d’un service, que les personnages doivent promettre à voix haute sans savoir encore lequel.
        </p>
        <p>
          Notez cette promesse, que S’rifa rappellera au scénario 8. Une seule suffit pour tout ce qu’elle donne au groupe, y compris au scénario 2. Si les personnages refusent, elle sort bouder près du puits, et Riven prend sa place.
        </p>

        <BookHeading>Riven</BookHeading>
        <p>
          L’hiver dernier, on a payé Riven pour livrer à Sentinelle six caisses marquées de trois plumes, avec interdiction de les ouvrir. Son associé Tobin en a ouvert une, et on l’a tué pour cela. Depuis, Riven cherche à qui elles appartenaient.
        </p>
        <p>
          Celinne et Salim enquêtaient sur les mêmes caisses. Il donne donc leurs noms sans rien demander, dans l’espoir que les personnages vengent son ami. Lui-même ne peut pas s’en mêler, car tout le monde sait qu’il travaillait avec Tobin.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Un groupe qui ne possède plus le dossier a besoin de la copie de S’rifa. Trois semaines avant l’attaque, elle a recopié la carte en croyant tenir le chemin d’un trésor. Elle la garde cousue dans sa veste et la cède contre la même promesse de service.
        </p>
        <p>
          Elle a également lu les deux autres documents. Elle se souvient surtout d’anneaux plus larges que des roues de chariot, livrés près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Si les personnages refusent cette promesse, Riven achète la copie à S’rifa pour deux septims et la leur offre. Si S’rifa a déjà quitté le village, il possède la copie et la leur donne également.
        </p>
        <p>
          Précisez aux joueurs que cette copie permet de trouver la ruine, mais ne prouve rien. Seul le dossier original constitue une preuve.
        </p>

        <BookHeading>Choisir une destination</BookHeading>
        <p>
          L’acte II peut se dérouler dans l’une ou l’autre de ces deux villes. Présentez-les aux joueurs et laissez-les choisir.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville impériale, au nord. Le Thalmor y circule sans entrave et donne ses ordres à la garde. Celinne y voit passer tous ceux qui s’intéressent aux machines anciennes. Riven propose de guider le groupe jusque-là.
        </p>
        <p>
          <strong>Sentinelle</strong>, à l’ouest, est un port de Lenclume d’où le Thalmor est banni. Il y envoie donc des espions, et n’importe quel acheteur peut en être un. Salim peut y retrouver la trace des caisses. La caravane de Ra’zzir s’y rend.
        </p>

        <BookHeading>Si le groupe veut partir plus tôt</BookHeading>
        <p>
          Rappelez aux joueurs que la caravane ne peut pas rouler tant que les palefreniers sont malades, et que Riven attend son départ pour se mettre en route. Si les personnages quittent malgré tout le village, ils patientent sous les palmiers, à l’embranchement des routes. Lorsque l’horloge est pleine, ils aperçoivent trois cavaliers au loin. Passez alors directement à la scène 9.
        </p>
      </BookSection>

      <BookSection title="8. Les faux marchands">
        <p>
          Cette scène commence lorsque l’horloge est pleine. Demandez à chaque joueur où se trouve son personnage, puis lisez ou paraphrasez le texte suivant, qui décrit la place telle qu’on la voit depuis une fenêtre.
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
          Le Haut-Elfe souriant est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, un ancien comédien. C’est lui qui fouillait la salle des casiers au scénario 1, et s’il y a croisé le groupe, ils se reconnaissent au premier regard. Ses deux compagnons sont des éclaireurs, armés de dagues cachées sous leurs manteaux.
        </p>
        <p>
          Les trois hommes cherchent le dossier ou, si Larethil l’a déjà repris et a remarqué le cachet recollé, la copie de la carte. Si Ammar est libre, ils doivent aussi le reprendre. Demandez alors aux joueurs où il se cache.
        </p>
        <p>
          Si Elyndor est mort au fort, un vétéran du Thalmor le remplace, avec le même profil. Il récite sans conviction un texte appris par cœur.
        </p>

        <BookHeading>Développement</BookHeading>
        <p>
          À l’entrée du village, Elyndor a raconté à Keld qu’il avait fui le Thalmor, comme d’autres Hauts-Elfes établis en Lenclume. Si les personnages ont dit la vérité au guetteur, celui-ci ne croit pas Elyndor. Il passe par la cour pour les prévenir et leur demande s’ils connaissent ce Haut-Elfe.
        </p>
        <p>
          Les personnages installés à la table de la fenêtre voient arriver les cavaliers et ont juste le temps de sortir par la cour. De là, ils peuvent se glisser entre les maisons ou rejoindre Keld.
        </p>
        <p>
          Accoudé au comptoir, Elyndor dit chercher des amis disparus la nuit de l’incendie et demande si on a laissé un message pour lui. Mara-Lys lui répond d’une voix forte, qui porte jusqu’à la salle du fond, et le prie de lui montrer le tissu qu’il prétend vendre. Comme il n’en a pas, il improvise une attaque de brigands. Demandez aux joueurs ce que font leurs personnages pendant cette conversation.
        </p>
        <p>
          S’ils n’interviennent pas, les trois hommes consultent ensuite le panneau d’affichage. Si le faux avis de Riven s’y trouve, ils partent aussitôt au galop vers le sud, et il suffit aux personnages de rester cachés.
        </p>
        <p>
          Dans le cas contraire, ils fouillent les maisons une à une. Le muletier les mène tout droit à la cachette du groupe si personne ne l’en a dissuadé. Entourés de soixante Rougegardes, les faux marchands n’attaquent pas les premiers.
        </p>

        <BookHeading>Se cacher ou fuir</BookHeading>
        <p>
          Si Mara-Lys leur a montré la trappe, les personnages peuvent s’enfuir par la cave et ressortir derrière l’enclos, sans aucun jet. Le muletier ignore l’existence de ce passage.
        </p>
        <p>
          Si Anara leur a montré la cachette de l’autel, ils peuvent s’y réfugier. Un éclaireur entre dans le sanctuaire, mais la prêtresse lui colle la bassine d’un malade dans les mains, et il ressort aussitôt.
        </p>
        <p>
          Si le muletier a suivi le groupe, en revanche, il amène les faux marchands jusqu’au sanctuaire. Prévenez les joueurs, car leurs personnages doivent quitter leur cachette et se glisser entre les maisons.
        </p>
        <p>
          Quitter le village entre les maisons demande à chaque personnage un jet de Furtivité DD 12. Si la moitié d’entre eux au moins réussit, tout le groupe s’éloigne sans être vu. Dans le cas contraire, un éclaireur les repère derrière l’enclos et alerte ses compagnons. Les personnages peuvent combattre ou s’échapper en courant, mais le Thalmor connaîtra leurs visages.
        </p>

        <BookHeading>Menacer Elyndor</BookHeading>
        <p>
          Si Elyndor a négocié avec les personnages au fort, il l’a caché à Larethil. Ils peuvent menacer de tout révéler à la justicière en réussissant un jet de Discours DD 12. Elyndor annonce alors à ses hommes que la piste mène au sud, les emmène et ne décrit les personnages à personne. En cas d’échec, il ordonne à ses éclaireurs d’attaquer (voir « Combattre sur la place »).
        </p>

        <BookHeading>Sonner la cloche</BookHeading>
        <p>
          Keld accepte de donner l’alarme si on lui prouve que ces hommes servent le Thalmor. L’avis de recherche suffit, sans aucun jet : il invite à s’adresser à des « marchands de passage », et ceux-là sont menés par un Haut-Elfe.
        </p>
        <p>
          À défaut, il faut convaincre Keld en réussissant un jet de Discours DD 12. En cas d’échec, il refuse de risquer la vie de ses voisins sur un simple soupçon, mais retient les marchands cinq minutes, le temps que le groupe disparaisse.
        </p>
        <p>
          Au son de la cloche, vingt habitants armés de fourches encerclent les chevaux, et Hadring distribue ses douze lances. Elyndor lève les mains. Le forgeron veut enfermer les trois hommes dans sa cave pour les interroger. Keld préfère les renvoyer, car leur disparition en attirerait trente autres. Il s’en remet aux personnages, qui connaissent mieux l’ennemi.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Les renvoyer.</strong> Les villageois reconduisent les trois hommes à pied jusqu’à la frontière et gardent leurs chevaux. Une fois rentrés, ils décrivent les personnages à leurs supérieurs.</li>
          <li><strong>Les interroger.</strong> Elyndor parle pour ne pas être livré à Hadring (voir « Interroger un prisonnier »). Keld renvoie ensuite les trois hommes, dans les mêmes conditions.</li>
          <li><strong>Les garder prisonniers.</strong> Keld y consent jusqu’au soir, ce qui donne une journée d’avance au groupe. Une fois relâchés, les trois hommes racontent ce qu’ils ont vu.</li>
          <li><strong>Les tuer.</strong> Keld s’interpose et refuse que le sang coule près du puits. Si les personnages insistent, ils doivent combattre les trois hommes seuls. Les morts ne décrivent personne, mais plus aucune porte ne s’ouvrira au groupe à Puits-Maigre.</li>
        </ul>
        <p>
          Dans tous les cas, le Thalmor apprendra que le village a protégé les personnages et cherchera à se venger. Keld organise des tours de garde dès le soir même. Dites-le aux joueurs, et laissez leurs personnages lui donner un conseil.
        </p>
        <p>
          Les personnages peuvent aussi préparer une embuscade avec Keld avant l’arrivée des marchands. Il leur faut alors le convaincre à l’avance, avec l’avis de recherche ou un jet de Discours DD 12. Demandez à chaque joueur où se poste son personnage et faites sonner la cloche lorsque les trois hommes atteignent le puits.
        </p>

        <BookHeading>Combattre sur la place</BookHeading>
        <p>
          Les villageois désertent la place, et le groupe se retrouve seul face aux trois hommes. Chacun d’eux prend la fuite dès qu’il a perdu la moitié de sa Santé, et il suffit qu’un seul s’échappe pour que le Thalmor connaisse les visages des personnages. Détacher les chevaux avant le combat oblige les fuyards à partir à pied et permet de les rattraper facilement.
        </p>

        <BookHeading>Interroger un prisonnier</BookHeading>
        <p>
          Un homme capturé échange ce qu’il sait contre sa vie. Larethil l’a chargé de récupérer des documents et de capturer ceux qui les ont lus. Elle-même obéit à un mage nommé Vaelion Sul, dont le seul nom fait visiblement peur au prisonnier. Il sait que le Thalmor achète des machines en grand nombre, mais ignore dans quel but. S’il est relâché, il décrit les personnages à ses supérieurs.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Keld sonne la cloche sans attendre de preuve. Les villageois accourent, et les faux marchands s’enfuient, avec le dossier si l’un des vaincus le portait. La copie de S’rifa, dissimulée dans une doublure, leur échappe.
        </p>
        <p>
          Anara relève les blessés, et chaque personnage tombé à 0 point de Santé conserve une Blessure, selon la règle habituelle. Un groupe qui n’a plus de carte en recevra une pendant la scène 9.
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
          Si les personnages se sont cachés ou enfuis, Mara-Lys a fini par envoyer les faux marchands vers le sud, et ceux-ci suivent encore cette fausse piste.
        </p>
        <p>
          Lorsque les personnages rejoignent la caravane, lisez ou paraphrasez le texte suivant.
        </p>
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
          Aucun groupe ne doit terminer ce scénario sans la carte ni les deux noms, et vous pouvez demander aux joueurs de vérifier. Si la carte leur manque, S’rifa découd sa veste et leur remet sa copie contre une promesse de service. S’ils refusent, ou si elle est absente, Riven la leur donne gratuitement.
        </p>
        <p>
          Si les personnages sont partis sans prévenir personne, Riven les rattrape à cheval au bout d’une heure et leur apporte la carte et les deux noms.
        </p>

        <BookHeading>Les raisons de continuer</BookHeading>
        <p>
          Le PNJ qui a donné les deux noms résume la situation. Le Thalmor a brûlé un fort pour trois feuilles de papier. Il fait livrer des machines près d’Alinor, s’intéresse à une ruine appelée l’Airain creux, et un certain Vaelion Sul veut la mort de tous les témoins. Laissez les joueurs compléter ce résumé avec ce qu’ils ont appris.
        </p>
        <p>
          Si les personnages envisagent de disparaître, ce PNJ leur fait remarquer que le Thalmor les traquera tant qu’ils seront les seuls à savoir. Le jour où tout le monde connaîtra le secret, les tuer ne servira plus à rien.
        </p>
        <p>
          S’ils préfèrent alerter les Rougegardes, il leur répond qu’un achat de vieilles pièces ne convaincra personne. Il faut d’abord découvrir ce que cache la ruine.
        </p>

        <BookHeading>Le bâton d’Ammar</BookHeading>
        <p>
          Trop connu des espions pour franchir les portes d’une ville, Ammar part caché sous les tapis de Ra’zzir et descendra en chemin chez des cousins caravaniers. Il remercie les personnages de l’avoir sorti du fort et leur remet la moitié d’un petit bâton en os, fendu dans la longueur. Les caravaniers utilisent ce signe pour reconnaître les amis de leurs amis. L’autre moitié est partie avec sa première lettre.
        </p>
        <p>
          Si Ammar est absent, le groupe a reçu cet objet au scénario 1 ou 2, et S’rifa ou Riven lui en explique l’usage. Selon la ville choisie, Celinne ou Salim possède l’autre moitié. Présenter le bâton donne un bonus de +2 au premier jet de Discours effectué avec ce contact.
        </p>

        <BookHeading>Les adieux de S’rifa</BookHeading>
        <p>
          Si elle est encore au village, S’rifa vient dire adieu aux personnages. Elle leur recommande d’emporter davantage d’eau, les serre un à un dans ses bras et en profite pour dérober un petit objet à l’un d’eux. Choisissez cet objet, notez-le et n’en dites rien aux joueurs. S’rifa le rapportera au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Le voyage dure dix jours, quelle que soit la destination. Les personnages ont tout le temps de se rétablir : leur Santé et leur Magie reviennent au maximum, et leurs Blessures guérissent.
        </p>

        <BookHeading>La route de Sentinelle</BookHeading>
        <p>
          La caravane voyage de nuit pour éviter la chaleur, et l’on dort le jour sous les chariots. Le trajet est gratuit si le groupe a sauvé Perle. Sinon, les personnages paient leur passage en montant la garde et en déchargeant les tapis.
        </p>
        <p>
          Un soir, Ra’zzir leur montre le Serpent, la seule constellation qui se déplace dans le ciel, sous laquelle il refuse d’établir le camp. Demandez à chaque joueur sous quelle constellation son personnage est né et s’il croit à son influence.
        </p>

        <BookHeading>La route de Haltevoie</BookHeading>
        <p>
          Riven conduit le groupe par un col où il gèle la nuit, puis à travers une lande parsemée de pierres levées, plus anciennes que tous les royaumes. Il les contourne toujours par la gauche, selon une coutume dont il a oublié l’origine.
        </p>
        <p>
          Chaque soir, il fabrique de faux papiers. Demandez à chaque joueur quel métier doit figurer sur ceux de son personnage. Ces papiers donnent un bonus de +2 aux jets de Discours face aux habitants de la ville. Riven fait demi-tour avant d’atteindre les portes.
        </p>

        <BookHeading>La lettre de Dalia</BookHeading>
        <p>
          Si le groupe a aidé la sergente Dalia au scénario 1, un cavalier le rattrape le septième jour avec un message. Dalia l’a envoyé interroger les villages de la frontière, et Keld lui a indiqué la route.
        </p>
        <RuleBox title="Le message de la sergente" label="Document">
          <p>
            « Vous figurez toujours parmi les morts de mon registre. Faites en sorte que cela dure. On m’a ordonné d’écrire que l’incendie était un accident. Un envoyé du Conseil des Anciens a relu deux fois la liste des prisonniers, et l’absence d’un nom l’a mis en colère. J’ignore lequel. Détruisez cette lettre. Dalia »
          </p>
        </RuleBox>
        <p>
          L’envoyé cherchait Ammar. Le conseiller Daro, membre de ce Conseil qui gouverne aux côtés de l’empereur, avait fait enfermer le comptable en secret et redoute à présent le scandale.
        </p>
        <p>
          Les personnages qui ont lu la lettre du capitaine Varo peuvent le deviner. Les autres comprennent seulement que l’Empire dissimule quelque chose. Tous rencontreront Daro au scénario 8.
        </p>
        <p>
          Le dixième jour, les remparts de la ville apparaissent au bout de la route, et une longue file de voyageurs attend devant la porte. Avant d’arrêter la partie, demandez aux joueurs ce que leurs personnages comptent faire en arrivant. Rappelez-leur au besoin qu’ils cherchent quelqu’un pour lire la carte de l’Airain creux. Le scénario 4 commence devant cette porte.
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
            { fait: 'Les portraits étaient ressemblants, ou un faux marchand a pu décrire le groupe.', change: 'Le Thalmor connaît le visage des personnages. L’Attention commence à 1. Elle ne passe pas à 2 si les deux conditions sont remplies.', quand: 'Scénario 4' },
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
