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
          Au matin, les personnages arrivent à Puits-Maigre, un village de Lenclume au bord du désert. Ils peuvent y manger, se faire soigner et trouver des armes. La plupart des rencontres ont lieu à l’auberge du Seau percé ou tout près. Mais trois soldats du Thalmor, déguisés en marchands, sont déjà en route. Ils arriveront dans deux ou trois heures.
        </p>
        <p>
          Chaque fois que les personnages demandent un service à un habitant, ils perdent du temps. Ils doivent donc choisir ce qui leur est le plus utile. Ils doivent ensuite trouver comment échapper aux soldats, sans mettre en danger les gens qui les ont accueillis.
        </p>
        <p>
          Ce scénario termine l’acte I. À la fin, les personnages doivent avoir la carte volée au Thalmor. Ils doivent aussi connaître le nom de deux personnes capables de la lire. Ces deux personnes vivent dans deux villes différentes, et le groupe choisit où il veut aller.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Thalmor, la faction qui gouverne les Hauts-Elfes, a attaqué Fort Brisegrès pour reprendre le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> et le dossier. Le dossier contient trois documents. Le premier est une liste de pièces de machines achetées très cher. Le deuxième est la carte d’une ruine appelée l’Airain creux. Le troisième est un ordre : il faut éliminer tous ceux qui ont lu les deux autres.
        </p>
        <p>
          Cet ordre est signé Vaelion Sul. C’est un archimage haut-elfe, et l’adversaire principal de la campagne. Les personnages sont donc condamnés, qu’ils aient le dossier ou non.
        </p>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj> a dirigé l’attaque du fort. Elle ne peut pas se montrer en Lenclume en plein jour, car les habitants donneraient l’alerte. Elle a donc payé un cavalier breton pour poser des avis de recherche dans les villages de la frontière. Puis elle a envoyé trois hommes sans uniforme pour capturer les fugitifs.
        </p>
        <p>
          Les Rougegardes, le peuple de Lenclume, détestent le Thalmor. Il y a soixante ans, l’Empire a donné une partie de leur pays aux Hauts-Elfes en échange de la paix. Les Rougegardes se sont battus seuls et ont chassé les Hauts-Elfes. Chaque famille de Puits-Maigre a perdu quelqu’un dans cette guerre. Les noms des morts sont gravés sur les pierres rouges de la frontière, et les villageois les repeignent à chaque printemps. Ils aident volontiers les ennemis du Thalmor. Mais ils ont aussi peur pour leurs enfants.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Puits-Maigre compte soixante habitants et une seule rue. En haut de la rue se dresse le rocher qui abrite le sanctuaire (zone 4). La rue descend, passe devant la forge (zone 5) et arrive sur la place du puits (zone 2), devant l’auberge (zone 3). Un œil bleu est peint au-dessus de chaque porte. Les villageois disent que le désert est curieux, et qu’il n’ose pas entrer dans une maison qui le regarde.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <p>
          Les personnages arrivent par l’entrée du village (zone 1). Ils visitent ensuite les lieux dans l’ordre qu’ils veulent. Jouez la scène 7 au premier moment de calme, et la scène 8 dès que l’horloge est pleine.
        </p>

        <RuleBox title="L’horloge du village" label="Règle">
          <p>
            Une horloge mesure le temps qu’il reste avant l’arrivée des faux marchands. Chaque cran représente une demi-heure. Dessinez-la devant les joueurs quand leurs personnages trouvent l’avis de recherche (zone 2), ou au plus tard quand ils entrent dans l’auberge. Dites-leur alors que quelqu’un viendra au village chercher les fugitifs. S’ils ont espionné Larethil au scénario 2, ils savent déjà que ce seront de faux marchands.
          </p>
          <p>
            Le nombre de crans dépend de la Distance que le groupe avait à la fin du scénario 2.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Distance 5.</strong> L’horloge a six crans.</li>
            <li><strong>Distance 3 ou 4.</strong> L’horloge a cinq crans.</li>
            <li><strong>Distance 1 ou 2, ou groupe capturé.</strong> L’horloge a quatre crans.</li>
          </ul>
          <p>
            Un repas à l’auberge coûte 1 cran. Soigner un blessé, passer à la forge ou aller chercher la mule coûte aussi 1 cran. Dites toujours ce prix aux joueurs avant qu’ils ne se décident. Les personnages peuvent se séparer et faire plusieurs choses pendant le même cran. Mais il faut être présent pour profiter du repas ou recevoir des armes. Et soigner trois blessés coûte 3 crans.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet est un échec s’il manque au moins 5 points pour atteindre le DD. S’il manque de 1 à 4 points, l’action réussit quand même, mais vous ajoutez une petite complication de votre choix. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="La surveillance de Keld" label="Règle">
          <p>
            Keld est le guetteur du village. Selon ce que font les personnages, il peut se mettre à les surveiller. Dans ce cas, le DD de leurs jets de Furtivité à Puits-Maigre augmente de 2. Même si Keld a plusieurs raisons de se méfier, le DD n’augmente que de 2.
          </p>
        </RuleBox>
        <p>
          Si les personnages ont récupéré leurs affaires au fort, ils ont une vingtaine de septims en tout. Les septims sont les pièces d’or de Tamriel. S’ils n’ont pas d’argent, ils paient en travaillant. Ne tenez pas le compte des petites dépenses.
        </p>
      </BookSection>

      <BookSection title="1. L’entrée du village">
        <p>
          Quand les personnages voient les premières maisons, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Vous sentez une odeur de pain chaud. Le sentier passe à côté d’un énorme rocher, puis il devient une rue de terre. Elle descend entre des maisons aux murs jaunes, jusqu’à un puits. Un œil bleu est peint au-dessus de chaque porte.
          </p>
          <p>
            Une petite fille mange du pain, assise devant la première maison. Elle vous fait un signe de la main. Une femme la prend par le bras et la fait rentrer. Vous entendez une barre tomber derrière la porte. Plus loin, un homme se lève de son banc, une lance à la main, et s’avance au milieu de la rue. Il regarde vos poignets, puis le sentier derrière vous.
          </p>
        </ALire>
        <p>
          L’homme s’appelle <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj>. Il est le guetteur du village, comme son père avant lui. La cloche d’alarme est suspendue près de son banc. Pendant la nuit, il a vu brûler le fort. Il reconnaît aussi les marques que les fers ont laissées sur les poignets des personnages. Il se moque de savoir pourquoi ils étaient en prison. Il veut seulement savoir si quelqu’un les poursuit, pour mettre les enfants à l’abri à temps.
        </p>
        <p>
          Keld ne va pas chasser les personnages, car il n’y a pas d’autre puits à une journée de marche. « L’eau est à tout le monde. Dites-moi seulement qui vient derrière vous. » Il leur demande aussi leurs noms, et il croit ce qu’on lui répond. Notez quels personnages donnent leur vrai nom. Ce nom est peut-être écrit sur l’avis de recherche affiché sur la place (zone 2).
        </p>
        <p>
          Si les personnages disent la vérité, Keld leur demande combien d’hommes les poursuivent, puis il les laisse passer. Il promet de les prévenir si des inconnus arrivent. Plus tard, dans la scène 8, le groupe aura un bonus de +2 pour le convaincre de sonner la cloche.
        </p>
        <p>
          Si les personnages répondent que personne ne les suit, Keld ne les croit pas. Les marques des fers et l’incendie les trahissent, et aucun jet ne peut le tromper. Prévenez les joueurs. Keld laisse quand même les personnages boire, mais il se met à les surveiller.
        </p>
        <p>
          Les personnages peuvent aussi éviter Keld par le sentier du nord. Ce sentier contourne les maisons et arrive derrière l’auberge (zone 3). Mais une heure plus tard, Keld découvre qu’ils sont au village, et il se met à les surveiller.
        </p>

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Fenn est le soldat de dix-sept ans que les personnages ont pu aider au scénario 2. Il est né à Puits-Maigre. Keld lui avait conseillé de ne pas s’engager dans l’armée. Il reconnaît Fenn de loin et baisse sa lance. « Ta mère est sur le toit. Elle regarde la fumée depuis cette nuit. » Puis il emmène Fenn se laver avant de le conduire chez elle.
        </p>
        <p>
          Les personnages entrent alors sans autre question, et tout le village apprend vite ce qu’ils ont fait. Leur premier jet de Discours à Puits-Maigre a un bonus de +2. S’ils ont aussi dit la vérité à Keld, ils n’ajoutent pas les deux bonus quand ils lui demandent de sonner la cloche.
        </p>
        <p>
          Si les personnages ont abandonné Fenn dans les hautes herbes, Keld leur demande s’ils l’ont croisé pendant la nuit. S’ils avouent qu’ils l’ont abandonné, Keld part prévenir la mère de Fenn. Le village leur donne toujours à boire et à manger. Mais ils perdent le bonus qu’ils avaient gagné en disant la vérité.
        </p>
        <p>
          S’ils mentent, la mère de Fenn frappe à toutes les portes pour chercher son fils. Une heure plus tard, elle vient leur demander, à eux aussi, s’ils l’ont vu.
        </p>
      </BookSection>

      <BookSection title="2. La place du puits">
        <p>
          La rue arrive sur une petite place, entre le puits et l’auberge. Quelques annonces du village sont affichées sur un panneau. Il y a aussi un avis de recherche. Le cavalier de Larethil l’a cloué là un peu plus tôt dans la matinée, puis il est reparti.
        </p>
        <p>
          Faites un jet de Perception DD 10 pour savoir qui voit l’avis en premier. En cas de réussite, les personnages le remarquent avant tout le monde. En cas d’échec, un enfant le lit à voix haute, et un muletier de passage s’arrête pour écouter.
        </p>

        <RuleBox title="L’avis de recherche" label="Document">
          <p>
            L’avis promet deux cents septims à qui aidera à capturer les « voleurs et incendiaires » de Fort Brisegrès. Personne au village n’a jamais eu autant d’argent. Pour toucher la prime, il faut laisser un message à l’auberge, pour des « marchands de passage ». Personne n’a prévenu l’aubergiste.
          </p>
          <p>
            L’avis ne parle pas du Thalmor, car les villageois l’auraient arraché aussitôt. Mais il porte un cachet de cire, que Larethil a mis là pour ses hommes. Le cachet représente trois plumes autour d’un œil. C’est le même que sur le dossier, et il montre d’où vient la prime. Décrivez-le bien aux joueurs.
          </p>
          <p>
            Les vrais noms des personnages sont écrits sur l’avis, sauf si la sergente Dalia les a inscrits sur la liste des morts au scénario 1. Les portraits sont ressemblants si au moins un des événements suivants s’est produit. Sinon, ils pourraient représenter n’importe quels vagabonds.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>L’espion Elyndor a vu les visages des personnages dans la salle des casiers du fort.</li>
            <li>Les personnages ont pris les clés du gardien Brolin, puis l’ont abandonné.</li>
            <li>Les elfes ont capturé Fenn.</li>
            <li>Les elfes ont capturé le groupe au scénario 2. Larethil se sert alors des portraits pour attirer les complices du groupe.</li>
          </ul>
        </RuleBox>

        <BookHeading>Que faire de l’avis</BookHeading>
        <p>
          Les personnages peuvent arracher l’avis et le garder. Dans la scène 8, il suffira à convaincre Keld que les faux marchands servent le Thalmor. Le cachet leur servira encore au scénario 4. Mais un enfant les voit faire, et tout le village l’apprend avant midi.
        </p>
        <p>
          S’ils laissent l’avis en place, personne ne fait attention à eux. Mais le muletier finit par le lire.
        </p>
        <p>
          Ils peuvent enfin remplacer l’avis par un faux. Pour cela, il leur faut l’aide de Riven Sloane, un faussaire installé à l’auberge (zone 3). Riven dessine d’autres visages et écrit que les fugitifs sont partis par la piste du sud. Un personnage doit ensuite échanger les deux feuilles sans se faire voir, avec un jet de Vol à la tire DD 12. En cas d’échec, il réussit l’échange, mais un habitant l’a vu. Cet homme demande dix septims pour ne rien dire.
        </p>
        <p>
          Les personnages gardent l’avis original. En échange de son aide, ils doivent un service à Riven.
        </p>
      </BookSection>

      <BookSection title="3. L’auberge du Seau percé">
        <p>
          La grande salle a cinq tables et un comptoir. Une porte mène à la salle du fond, où l’on est plus tranquille. Une autre porte donne sur la cour, où l’on range les chariots.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          La patronne s’appelle <Pnj slug="mara-lys">Mara-Lys</Pnj>. C’est une Bretonne de quarante ans, veuve d’un caravanier. Quand son mari est tombé malade, les villageois l’ont nourrie. Depuis, elle ne refuse jamais un repas à quelqu’un qui a faim.
        </p>
        <p>
          Mara-Lys devine que les personnages viennent du fort. Elle a peur pour son jeune fils, Joss, qui répète tout ce qu’il voit. « Vous aurez votre soupe de toute façon. Mais j’ai mon petit avec moi, ici. Alors dites-moi, qui est-ce qui vous cherche ? »
        </p>
        <p>
          Un personnage peut la rassurer avec un jet de Discours DD 10. Si le groupe a sauvé Quintus, le jeune soldat de l’infirmerie, au scénario 1, aucun jet n’est nécessaire. Mara-Lys installe alors les personnages dans la salle du fond. Sous un tapis, elle leur montre une trappe qui descend à la cave. De là, un passage secret mène dehors, dans les buissons derrière l’enclos des bêtes. Elle leur dit de s’y cacher dès qu’ils l’entendront parler fort.
        </p>
        <p>
          En cas d’échec, Mara-Lys sert les personnages à la table de la fenêtre. Toute la place peut les voir. Elle envoie aussi Joss prévenir Keld, qui se met à les surveiller.
        </p>
        <p>
          Si les personnages paient d’avance, ils obtiennent la salle du fond sans jet. Mais Mara-Lys ne leur parle pas de la trappe tant qu’elle n’a pas confiance en eux.
        </p>
        <p>
          Un repas coûte 1 cran. Chaque personnage qui mange récupère 1d6 points de Santé et 2 points de Magie.
        </p>

        <BookHeading>Les clients</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> dirige une caravane marchande. C’est un Khajiit au pelage couleur de sable, avec des bagues à tous les doigts. Il a perdu sa mule et cherche quelqu’un pour la retrouver (zone 6). Ses palefreniers sont malades, et il doit attendre qu’ils aillent mieux pour repartir.
        </p>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj> est un Breton assis à la table du coin. Il tient une lettre, mais il n’a pas tourné la page depuis l’arrivée des personnages. C’est un faussaire. Il attend que la caravane parte pour quitter le village sans se faire remarquer. Il peut fabriquer un faux avis de recherche (zone 2), et il joue un rôle dans la scène 7.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite du scénario 1, fait semblant de dormir sur un banc et écoute tout le monde. Elle n’est pas là si les personnages l’ont laissée au fort, s’ils l’ont dénoncée à Larethil ou s’ils se sont servis de Fenn comme appât. Dans ce cas, elle est passée au village avant eux. Elle a vendu sa copie de la carte à Riven pour deux septims, puis elle est repartie.
        </p>

        <BookHeading>Les rumeurs du fort</BookHeading>
        <p>
          Au comptoir, le muletier raconte l’incendie du fort à qui lui paie un verre. Il a entendu cette histoire pendant la nuit, de la bouche de soldats impériaux. Si les personnages sont entrés dans l’infirmerie au scénario 1, tous les clients savent ce qu’ils ont fait pour Quintus.
        </p>
        <p>
          S’ils l’ont sauvé, les clients leur font une place et leur offrent à boire. S’ils l’ont abandonné, personne ne les dénonce. Mais au village, chaque service leur coûte quelques pièces de plus. S’ils ne peuvent pas payer, ils font une corvée, qui coûte 1 cran de plus.
        </p>

        <BookHeading>Le muletier</BookHeading>
        <p>
          Le muletier a beaucoup de dettes, et la prime suffirait à les payer. Il reconnaît les personnages au bout de 1 cran si les portraits sont ressemblants. C’est aussi le cas si l’un d’eux a donné son vrai nom au village et que ce nom est écrit sur l’avis. Sinon, il lui faut 3 crans.
        </p>
        <p>
          Les personnages voient alors le muletier sortir derrière eux. Il reste tout près et fait semblant de resserrer la sangle de sa mule.
        </p>
        <p>
          Pour dix septims, le muletier se tait. Il renonce aussi à la prime si les personnages lui disent qu’elle vient du Thalmor, car le nom de son grand-père est gravé sur une des pierres rouges.
        </p>
        <p>
          Si les personnages le menacent, il promet de se taire, puis il parle à la première occasion. S’ils l’enferment, il tape contre la porte jusqu’à ce qu’on lui ouvre, et Keld se met à surveiller le groupe. S’ils ne s’occupent pas de lui, il trouve leur cachette et y conduit les faux marchands dans la scène 8.
        </p>

        <RuleBox title="La promesse faite à Joss" label="Événement étrange">
          <p>
            Joss, le fils de l’aubergiste, tire un personnage de votre choix par la manche. Il veut l’histoire que le personnage lui a promise hier. Joss montre même le tabouret où le personnage était assis, près du feu. Pourtant, hier, le personnage était en prison.
          </p>
          <p>
            L’enfant dit la vérité. Le Thalmor reconstruit en secret le Numidium, un géant de métal. Chaque fois qu’il l’active, on aperçoit un instant le monde tel qu’il aurait pu être. Dans cet autre monde, le personnage est venu à l’auberge et a fait cette promesse à Joss.
          </p>
          <p>
            N’expliquez rien aux joueurs, car ils le découvriront au scénario 10. Notez le nom du personnage. Au scénario 15, Joss lui demandera encore son histoire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. Le sanctuaire de Mara">
        <p>
          Le sanctuaire est une salle fraîche, creusée dans le rocher qui domine l’entrée du village. On y trouve un autel et quatre paillasses. Les deux palefreniers de Ra’zzir sont couchés sur deux d’entre elles. Ils ont beaucoup de fièvre.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj> est la prêtresse du sanctuaire. Elle a une soixantaine d’années, et elle sert Mara, la déesse de la compassion. Elle soigne tous ceux qui se présentent, mais ils doivent laisser leurs armes à l’entrée. Pour distraire ses malades, elle leur raconte la fresque peinte sur le mur. On y voit Mara à côté de Morwha, une déesse des Rougegardes. Mara a deux bras, et Morwha en a quatre.
        </p>
        <p>
          Les soins coûtent 1 cran par blessé. Anara rend toute sa Santé à un personnage, ou bien elle guérit une de ses Blessures. En échange, elle demande deux seaux d’eau du puits. Elle a mal à la hanche et ne peut plus les porter.
        </p>

        <BookHeading>La question d’Anara</BookHeading>
        <p>
          Pendant qu’elle soigne les personnages, Anara demande à chacun ce qu’il va faire maintenant qu’il est libre. Laissez à chaque joueur le temps de répondre. Anara accepte toutes les réponses sincères. Un personnage peut très bien lui dire qu’il n’en sait rien.
        </p>
        <p>
          Si les personnages lui parlent franchement, Anara fait glisser la dalle de l’autel. Dessous, il y a une cachette où six personnes peuvent se serrer. Anara a déjà soigné des gens que le Thalmor avait interrogés, et elle sait de quoi il est capable. Elle dit aux personnages de venir se cacher là s’ils entendent arriver des chevaux.
        </p>
      </BookSection>

      <BookSection title="5. La forge">
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un Nordique très grand, avec des brûlures sur les bras. Il vient de Bordeciel. Là-bas, son petit frère priait Talos, un dieu interdit par le Thalmor. Des soldats elfes l’ont emmené, et Hadring ne l’a jamais revu.
        </p>
        <p>
          Depuis, Hadring pense que le Thalmor finira par venir au village. Il a caché douze lances sous son tas de charbon. Il ne parle pas de son frère. Mais dès qu’il apprend qui poursuit les personnages, il leur propose son aide.
        </p>

        <BookHeading>S’équiper</BookHeading>
        <p>
          Une visite à la forge coûte 1 cran. Chaque personnage présent reçoit une arme et une armure légère contre quelques pièces. S’il n’a pas d’argent, il actionne le soufflet, ce qui coûte 1 cran de plus. Si certains portent encore des fers, Hadring les enlève gratuitement.
        </p>
        <p>
          Les personnages peuvent offrir à Hadring une cape ou une épée prise au Thalmor. Il la cloue au-dessus de sa porte. En échange, il équipe tout le groupe, même les absents.
        </p>

        <BookHeading>La liste d’achats</BookHeading>
        <p>
          Les personnages peuvent lire à Hadring la liste d’achats du dossier. Il les arrête quand ils arrivent aux plus gros anneaux. Il a travaillé dix ans dans une mine, et il sait à quoi servent ces pièces. Ensemble, elles forment une articulation, comme un genou. La machine qui irait avec serait plus haute que Fort Brisegrès.
        </p>
        <p>
          Hadring a raison, car ces pièces sont celles du Numidium. Ne donnez pas ce nom aux joueurs. Ils découvriront la machine au scénario 10.
        </p>
      </BookSection>

      <BookSection title="6. La ravine">
        <p>
          Pendant l’orage de la nuit, Perle, la mule grise de Ra’zzir, s’est enfuie. Elle est tombée dans une ravine, à un quart d’heure de marche du village. Ra’zzir est trop gros pour descendre la chercher. Il demande donc aux personnages d’y aller, et de rapporter aussi ses sacoches. Comme S’rifa, il parle de lui à la troisième personne. « Perle, la mule de Ra’zzir, est tombée dans la ravine. Ra’zzir donnerait beaucoup pour la revoir. Et ses sacoches aussi, puisque vous y serez. »
        </p>
        <p>
          Ra’zzir aime vraiment sa mule. Mais ses sacoches l’inquiètent encore plus, et il n’ose pas le dire. Il aide des fugitifs à passer la frontière, cachés sous ses tapis, et il a écrit tous leurs noms dans ses carnets. Si les personnages lui posent la question, il répond que ce sont ses comptes.
        </p>
        <p>
          Perle est coincée sur un rebord, au milieu de la pente. Elle mord tous ceux qui s’approchent. La remonter coûte 1 cran et demande un jet de Survie ou d’Athlétisme DD 10. En cas d’échec, les personnages sauvent la mule, mais un carnet tombe au fond de la ravine. Il est ouvert sur une page pleine de noms. Aller le chercher coûte 1 cran de plus.
        </p>

        <BookHeading>Récompense</BookHeading>
        <p>
          Pour les remercier, Ra’zzir propose d’emmener les personnages jusqu’à Sentinelle. S’ils choisissent l’autre ville, il leur donne de l’eau et de la nourriture. S’ils lui montrent le cachet aux trois plumes, il le reconnaît. Il l’a vu sur des caisses, dans le port de Sentinelle. Le Thalmor fait donc passer ses achats par une ville qui le déteste.
        </p>
      </BookSection>

      <BookSection title="7. Les deux contacts">
        <p>
          Jouez cette scène au premier moment de calme. Elle ne coûte aucun cran. Les personnages y apprennent que deux personnes peuvent lire la carte : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, marchand à Sentinelle. Si les faux marchands arrivent avant cette scène, jouez-la pendant le départ (scène 9).
        </p>
        <p>
          Un seul PNJ donne ces deux noms. Si Ammar est avec le groupe, c’est lui. Sinon, c’est S’rifa. Si S’rifa a quitté le village, ou si les personnages refusent ce qu’elle demande, c’est Riven.
        </p>

        <BookHeading>Ammar</BookHeading>
        <p>
          Ammar a un bandage autour des côtes, et il peut enfin raconter son histoire. Il tenait les comptes d’un marchand de Sentinelle. Un jour, il a vu des Hauts-Elfes acheter de vieilles pièces de métal au prix de l’or. Il a volé des preuves et les a apportées à l’Empire. Il s’attendait à des remerciements. Mais l’Empire a eu peur d’une nouvelle guerre et l’a mis en prison.
        </p>
        <p>
          Ammar écrit à Celinne et à Salim depuis des années, mais il ne les a jamais rencontrés. Il explique aux personnages comment savoir si Celinne ou Salim peut parler librement. « Parlez-leur des trois plumes. S’ils disent que ça ne leur rappelle rien, c’est qu’ils sont surveillés. Partez. S’ils ferment la porte à clé, vous pouvez rester. »
        </p>

        <BookHeading>S’rifa</BookHeading>
        <p>
          Autrefois, S’rifa a transporté des caisses marquées de trois plumes. Celinne et Salim lui avaient posé des questions sur ces caisses. Cette nuit, elle a compris qu’elles appartenaient au Thalmor. Elle donne les deux noms aux personnages s’ils promettent, à voix haute, de lui rendre un service. Elle ne sait pas encore lequel.
        </p>
        <p>
          Notez cette promesse, car S’rifa la rappellera au scénario 8. Les personnages n’ont besoin de promettre qu’une fois. Si S’rifa leur a déjà donné la carte au scénario 2 contre une promesse, elle ne leur demande rien de plus. S’ils refusent de promettre, elle va bouder près du puits, et Riven donne les noms à sa place.
        </p>

        <BookHeading>Riven</BookHeading>
        <p>
          L’hiver dernier, quelqu’un a payé Riven pour livrer six caisses à Sentinelle. Elles étaient marquées de trois plumes, et il n’avait pas le droit de les ouvrir. Son associé, Tobin, en a ouvert une, et on l’a tué. Depuis, Riven cherche à qui appartenaient ces caisses.
        </p>
        <p>
          Celinne et Salim cherchent la même chose. Riven donne donc leurs noms aux personnages sans rien demander. Il espère qu’ils vengeront son ami. Il ne peut pas s’en charger lui-même, car tout le monde sait qu’il travaillait avec Tobin.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Si les personnages n’ont plus le dossier, ils ont besoin de la copie de S’rifa. Trois semaines avant l’attaque, S’rifa a cru que la carte menait à un trésor, et elle l’a recopiée. La copie est cousue dans sa veste. S’rifa la donne contre la même promesse de service.
        </p>
        <p>
          Elle a lu aussi les deux autres documents. Elle se souvient surtout d’anneaux plus larges que des roues de chariot. On les livrait près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Si les personnages refusent de promettre, Riven achète la copie à S’rifa pour deux septims et la leur offre. Si S’rifa a quitté le village, Riven a déjà la copie, et il la leur donne aussi.
        </p>
        <p>
          Dites bien aux joueurs ce que vaut cette copie. Elle permet de trouver la ruine, mais elle ne prouve rien. Seul le dossier original est une preuve.
        </p>

        <BookHeading>Choisir une destination</BookHeading>
        <p>
          Les personnages peuvent aller dans l’une ou l’autre ville, et la campagne continue dans les deux cas. Présentez-les aux joueurs, puis laissez-les en discuter.
        </p>
        <p>
          <strong>Haltevoie</strong> est une ville impériale, au nord. Le Thalmor y circule librement et donne des ordres à la garde. Celinne y voit passer tous ceux qui s’intéressent aux vieilles machines. Riven propose de guider le groupe jusque-là.
        </p>
        <p>
          <strong>Sentinelle</strong> est un port de Lenclume, à l’ouest. Le Thalmor n’a pas le droit d’y entrer. Il y envoie donc des espions, et n’importe quel client peut en être un. Salim peut y retrouver le chemin des caisses. La caravane de Ra’zzir va dans cette ville.
        </p>

        <BookHeading>Si le groupe veut partir plus tôt</BookHeading>
        <p>
          Rappelez aux joueurs que la caravane ne peut pas partir tant que les palefreniers sont malades. Riven, lui, attend le départ de la caravane. Si les personnages quittent quand même le village, ils attendent sous les palmiers, là où les routes se séparent. Quand l’horloge est pleine, ils voient trois cavaliers au loin. Passez alors directement à la scène 9.
        </p>
      </BookSection>

      <BookSection title="8. Les faux marchands">
        <p>
          Jouez cette scène quand l’horloge est pleine. Demandez à chaque joueur où se trouve son personnage. Lisez ensuite ou paraphrasez le texte suivant. Il décrit la place telle qu’on la voit depuis une fenêtre.
        </p>
        <ALire>
          <p>
            Vous entendez des sabots dans la rue. Trois cavaliers avancent au pas entre les maisons. Les volets se ferment, les uns après les autres. Près du puits, une femme balaie des traces de boue. Elle garde les yeux baissés.
          </p>
          <p>
            Les cavaliers s’arrêtent devant l’auberge. Leurs manteaux de marchands sont tout neufs, et on voit encore les plis. Le premier est un Haut-Elfe. Il sourit, salue la femme et s’excuse pour la poussière. Le deuxième regarde les fenêtres, une par une. Le troisième marche vers le panneau d’affichage.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          Le Haut-Elfe est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, un ancien comédien. C’est lui qui fouillait la salle des casiers au scénario 1. Si les personnages l’ont rencontré là-bas, ils se reconnaissent tout de suite. Les deux autres sont des éclaireurs. Ils cachent des dagues sous leurs manteaux.
        </p>
        <p>
          Les trois hommes cherchent le dossier. Si Larethil l’a déjà récupéré, elle a vu que le cachet avait été recollé. Dans ce cas, ils cherchent la copie de la carte. Si Ammar est libre, ils doivent aussi le reprendre. Demandez alors aux joueurs où il se cache.
        </p>
        <p>
          Si Elyndor est mort au fort, un vétéran du Thalmor le remplace, avec le même profil. Il récite sans y croire un texte appris par cœur.
        </p>

        <BookHeading>Développement</BookHeading>
        <p>
          À l’entrée du village, Elyndor a dit à Keld qu’il avait fui le Thalmor, comme d’autres Hauts-Elfes installés en Lenclume. Si les personnages ont dit la vérité à Keld, il ne croit pas Elyndor. Il passe par la cour de l’auberge pour les prévenir, et il leur demande s’ils connaissent ce Haut-Elfe.
        </p>
        <p>
          Si les personnages sont assis à la table de la fenêtre, ils voient arriver les cavaliers. Ils ont juste le temps de sortir par la cour. De là, ils peuvent se glisser entre les maisons ou aller trouver Keld.
        </p>
        <p>
          Elyndor entre dans l’auberge et s’accoude au comptoir. Il dit qu’il cherche des amis, disparus la nuit de l’incendie, et il demande si on a laissé un message pour lui. Mara-Lys lui répond très fort, pour qu’on l’entende depuis la salle du fond. Elle lui demande de montrer le tissu qu’il vend. Elyndor n’en a pas. Il invente alors une attaque de brigands. Demandez aux joueurs ce que font leurs personnages pendant ce temps.
        </p>
        <p>
          Si les personnages ne font rien, les trois hommes vont lire le panneau d’affichage. S’ils y trouvent le faux avis de Riven, ils partent aussitôt au galop vers le sud. Les personnages n’ont qu’à rester cachés.
        </p>
        <p>
          Sinon, les trois hommes fouillent les maisons, une par une. Si personne n’a fait taire le muletier, il les conduit tout droit à la cachette du groupe. Les faux marchands n’attaquent pas les premiers, car il y a soixante Rougegardes autour d’eux.
        </p>

        <BookHeading>Se cacher ou fuir</BookHeading>
        <p>
          Si Mara-Lys leur a montré la trappe, les personnages peuvent s’enfuir par la cave. Ils ressortent derrière l’enclos, sans aucun jet. Le muletier ne connaît pas ce passage.
        </p>
        <p>
          Si Anara leur a montré la cachette sous l’autel, les personnages peuvent s’y glisser. Un éclaireur entre dans le sanctuaire. Anara lui met dans les mains la bassine d’un malade, et il ressort aussitôt.
        </p>
        <p>
          Mais si le muletier a suivi le groupe, il amène les faux marchands au sanctuaire. Prévenez les joueurs. Leurs personnages doivent sortir de la cachette et se glisser entre les maisons.
        </p>
        <p>
          Pour quitter le village entre les maisons, chaque personnage fait un jet de Furtivité DD 12. Si au moins la moitié d’entre eux réussissent, tout le groupe s’en va sans être vu. Sinon, un éclaireur les aperçoit derrière l’enclos et appelle les deux autres. Les personnages peuvent se battre ou s’enfuir en courant. Dans les deux cas, le Thalmor connaîtra leurs visages.
        </p>

        <BookHeading>Menacer Elyndor</BookHeading>
        <p>
          Si Elyndor a négocié avec les personnages au fort, il l’a caché à Larethil. Les personnages peuvent menacer de tout raconter à Larethil. Il faut réussir un jet de Discours DD 12. En cas de réussite, Elyndor annonce à ses hommes que les fugitifs sont partis vers le sud, et il les emmène. Il ne décrit les personnages à personne. En cas d’échec, il ordonne aux deux éclaireurs d’attaquer (voir « Combattre sur la place »).
        </p>

        <BookHeading>Sonner la cloche</BookHeading>
        <p>
          Keld accepte de sonner l’alarme si on lui prouve que ces hommes servent le Thalmor. L’avis de recherche suffit, sans aucun jet. Il dit de s’adresser à des « marchands de passage », et ces marchands-là sont menés par un Haut-Elfe.
        </p>
        <p>
          Sans l’avis, il faut convaincre Keld avec un jet de Discours DD 12. En cas d’échec, il refuse de mettre ses voisins en danger pour un simple soupçon. Mais il retient les marchands pendant cinq minutes, et le groupe a le temps de disparaître.
        </p>
        <p>
          Quand la cloche sonne, vingt habitants armés de fourches entourent les chevaux. Hadring leur distribue ses douze lances. Elyndor lève les mains. Hadring veut enfermer les trois hommes dans sa cave et les interroger. Keld préfère les renvoyer. S’ils disparaissent, trente autres viendront les chercher. Il laisse les personnages décider, car ils connaissent mieux l’ennemi.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Les renvoyer.</strong> Les villageois ramènent les trois hommes à la frontière, à pied, et gardent leurs chevaux. Les trois hommes décrivent les personnages à leurs chefs.</li>
          <li><strong>Les interroger.</strong> Elyndor parle, car il ne veut pas être livré à Hadring (voir « Interroger un prisonnier »). Keld les renvoie ensuite, comme dans le cas précédent.</li>
          <li><strong>Les garder prisonniers.</strong> Keld accepte de les garder jusqu’au soir. Le groupe gagne ainsi une journée d’avance. Une fois libres, les trois hommes racontent ce qu’ils ont vu.</li>
          <li><strong>Les tuer.</strong> Keld se met devant eux. Il refuse que du sang coule près du puits. Si les personnages insistent, ils doivent se battre seuls contre les trois hommes. Les morts ne décriront personne. Mais à Puits-Maigre, plus aucune porte ne s’ouvrira au groupe.</li>
        </ul>
        <p>
          Dans tous les cas, le Thalmor apprendra que le village a protégé les personnages, et il voudra se venger. Dès le soir, Keld organise des tours de garde. Dites-le aux joueurs, et laissez leurs personnages lui donner un conseil.
        </p>
        <p>
          Les personnages peuvent aussi préparer une embuscade avec Keld, avant l’arrivée des marchands. Dans ce cas, ils doivent d’abord convaincre Keld, avec l’avis de recherche ou un jet de Discours DD 12. Demandez à chaque joueur où se place son personnage. La cloche sonne quand les trois hommes arrivent au puits.
        </p>

        <BookHeading>Combattre sur la place</BookHeading>
        <p>
          Les villageois quittent la place, et les personnages se retrouvent seuls face aux trois hommes. Chaque ennemi s’enfuit quand il a perdu la moitié de sa Santé. Si un seul s’échappe, le Thalmor connaîtra les visages des personnages. Avant le combat, les personnages peuvent détacher les chevaux. Les ennemis devront alors s’enfuir à pied, et il sera facile de les rattraper.
        </p>

        <BookHeading>Interroger un prisonnier</BookHeading>
        <p>
          Un ennemi capturé dit ce qu’il sait si on lui laisse la vie. Larethil l’a envoyé reprendre des documents et capturer ceux qui les ont lus. Elle-même obéit à un mage appelé Vaelion Sul. On voit que le prisonnier a peur de lui. Il sait que le Thalmor achète beaucoup de machines, mais il ne sait pas pourquoi. Si les personnages le relâchent, il les décrit à ses chefs.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Keld n’attend pas d’avoir une preuve. Il sonne la cloche, et les villageois accourent. Les faux marchands s’enfuient. Si un des vaincus portait le dossier, ils l’emportent. Mais ils ne trouvent pas la copie de S’rifa, cachée dans une doublure.
        </p>
        <p>
          Anara relève les blessés. Comme d’habitude, chaque personnage tombé à 0 point de Santé garde une Blessure. Si le groupe n’a plus de carte, il en recevra une pendant la scène 9.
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
          La caravane de Ra’zzir attend sous trois palmiers, à la sortie du village. C’est là que se séparent la route de Haltevoie et celle de Sentinelle. Perle est attelée. Si les personnages ne sont pas allés la chercher, un voisin s’en est occupé. La fièvre des palefreniers est tombée dans la matinée, et Ra’zzir ne veut plus attendre.
        </p>
        <p>
          Si les personnages se sont cachés ou enfuis, Mara-Lys a fini par dire aux faux marchands qu’ils étaient partis vers le sud. Les trois hommes suivent encore cette piste.
        </p>
        <p>
          Quand les personnages arrivent à la caravane, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. À l’ombre de trois palmiers, deux palefreniers encore pâles vérifient l’attelage des chariots. Une mule grise tire en arrière et refuse d’avancer. En haut de la rue, le guetteur est retourné s’asseoir sur son banc. Au-dessus des montagnes, vous voyez toujours de la fumée.
          </p>
          <p>
            Ici, la route se sépare en deux. À droite, elle monte vers des collines grises. À gauche, elle file tout droit vers le désert, où l’air tremble au soleil. Un marchand khajiit, des bagues à tous les doigts, grimpe sur le premier chariot. « Ra’zzir part. Ra’zzir n’attendra personne. »
          </p>
        </ALire>

        <BookHeading>Vérifier la carte</BookHeading>
        <p>
          À la fin de ce scénario, le groupe doit avoir la carte et les deux noms. Demandez aux joueurs de vérifier. S’il leur manque la carte, S’rifa découd sa veste et leur donne sa copie contre une promesse de service. S’ils refusent, ou si elle n’est pas là, Riven leur donne la carte sans rien demander.
        </p>
        <p>
          Si les personnages sont partis sans prévenir personne, Riven les rattrape à cheval une heure plus tard. Il leur apporte la carte et les deux noms.
        </p>

        <BookHeading>Les raisons de continuer</BookHeading>
        <p>
          Le PNJ qui a donné les deux noms résume la situation. Le Thalmor a brûlé un fort pour trois feuilles de papier. Il fait livrer des machines près d’Alinor. Il s’intéresse à une ruine, l’Airain creux. Et Vaelion Sul veut faire tuer tous les témoins. Laissez les joueurs ajouter ce qu’ils ont appris.
        </p>
        <p>
          Les personnages voudront peut-être disparaître. Ce PNJ leur répond que le Thalmor les cherchera tant qu’ils seront les seuls à savoir. Quand tout le monde connaîtra le secret, le Thalmor n’aura plus de raison de les tuer.
        </p>
        <p>
          Ils voudront peut-être prévenir les Rougegardes. Le PNJ leur répond que personne ne s’inquiétera pour quelques vieilles pièces de métal. Il faut d’abord découvrir ce qu’il y a dans la ruine.
        </p>

        <BookHeading>Le bâton d’Ammar</BookHeading>
        <p>
          Les espions connaissent trop bien Ammar, et il ne peut pas entrer dans une ville. Il part donc caché sous les tapis de Ra’zzir. En chemin, il s’arrêtera chez des cousins caravaniers. Il remercie les personnages de l’avoir sorti du fort. Puis il leur donne la moitié d’un petit bâton en os, fendu dans la longueur. Les caravaniers se servent de ce signe pour reconnaître les amis de leurs amis. Ammar a envoyé l’autre moitié avec sa première lettre.
        </p>
        <p>
          Si Ammar n’est pas là, les personnages ont reçu le bâton au scénario 1 ou 2. S’rifa ou Riven leur explique à quoi il sert. Celinne ou Salim, selon la ville choisie, possède l’autre moitié. Si les personnages lui montrent le bâton, ils ont un bonus de +2 à leur premier jet de Discours avec cette personne.
        </p>

        <BookHeading>Les adieux de S’rifa</BookHeading>
        <p>
          Si S’rifa est encore au village, elle vient dire au revoir aux personnages avant de repartir de son côté. Elle leur conseille de prendre plus d’eau, puis elle les serre un par un dans ses bras. Elle en profite pour voler un petit objet à l’un d’eux. Choisissez cet objet et notez-le, mais ne dites rien aux joueurs. S’rifa le rapportera au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Le voyage dure dix jours, quelle que soit la ville choisie. Les personnages ont le temps de se remettre. Ils retrouvent toute leur Santé et toute leur Magie, et leurs Blessures guérissent.
        </p>

        <BookHeading>La route de Sentinelle</BookHeading>
        <p>
          La caravane voyage la nuit, quand il fait moins chaud. Le jour, tout le monde dort sous les chariots. Si les personnages ont sauvé Perle, le voyage est gratuit. Sinon, ils paient en montant la garde et en déchargeant les tapis.
        </p>
        <p>
          Un soir, Ra’zzir leur montre le Serpent. C’est la seule constellation qui se déplace dans le ciel, et Ra’zzir refuse de camper dessous. Demandez à chaque joueur sous quelle constellation son personnage est né, et s’il croit que cela change quelque chose.
        </p>

        <BookHeading>La route de Haltevoie</BookHeading>
        <p>
          Riven guide le groupe par un col où il gèle la nuit. Ils traversent ensuite une lande où se dressent de grandes pierres. Elles étaient là avant tous les royaumes. Riven passe toujours à leur gauche. C’est une vieille coutume, mais il ne sait plus d’où elle vient.
        </p>
        <p>
          Chaque soir, Riven fabrique de faux papiers. Demandez à chaque joueur quel métier il veut sur ceux de son personnage. Grâce à ces papiers, les personnages ont un bonus de +2 aux jets de Discours avec les habitants de la ville. Riven fait demi-tour avant d’arriver aux portes.
        </p>

        <BookHeading>La lettre de Dalia</BookHeading>
        <p>
          Si le groupe a aidé la sergente Dalia au scénario 1, un cavalier le rattrape le septième jour. Dalia l’a envoyé demander des nouvelles des personnages dans les villages de la frontière, et Keld lui a indiqué la route. Il leur apporte un message.
        </p>
        <RuleBox title="Le message de la sergente" label="Document">
          <p>
            « Dans mon registre, vous êtes toujours morts. Faites en sorte que ça dure. On m’a ordonné d’écrire que l’incendie était un accident. Un envoyé du Conseil des Anciens a lu deux fois la liste des prisonniers. Il y cherchait un nom, il ne l’a pas trouvé, et il s’est mis en colère. Je ne sais pas quel nom. Détruisez cette lettre. Dalia »
          </p>
        </RuleBox>
        <p>
          L’envoyé cherchait Ammar. Le conseiller Daro est membre du Conseil des Anciens. Ce Conseil gouverne avec l’empereur. C’est Daro qui a fait enfermer Ammar en secret, et il a peur que tout le monde l’apprenne.
        </p>
        <p>
          Si les personnages ont lu la lettre du capitaine Varo, ils peuvent le deviner. Sinon, ils comprennent seulement que l’Empire cache quelque chose. Ils rencontreront Daro au scénario 8.
        </p>
        <p>
          Le dixième jour, les personnages voient les remparts de la ville au bout de la route. Une longue file de voyageurs attend devant la porte. Avant d’arrêter la partie, demandez aux joueurs ce que leurs personnages veulent faire en arrivant. Rappelez-leur si besoin qu’ils cherchent quelqu’un pour lire la carte de l’Airain creux. Le scénario 4 commence devant cette porte.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario. Il gagne ensuite un deuxième +1, car l’acte I est terminé.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez ce qui s’est passé pendant la partie. Le tableau suivant indique ce que chaque événement change dans la suite de la campagne. Le scénario 4 introduit un nouveau compteur, l’Attention. Elle mesure à quel point le Thalmor est sur la trace du groupe.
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
