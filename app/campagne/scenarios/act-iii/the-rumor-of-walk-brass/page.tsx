import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Marche du colosse d’airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de défendre Anvil, un port de l’ouest attaqué par les Hauts-Elfes, et ils en rapportent
          une grosse pierre d’éthérium. Ce cristal bleu donnera sa force au vaisseau volant que leurs alliés construisent au
          bastion, la forteresse que les joueurs ont choisie au scénario 8. Il faut une huitaine de jours pour y retourner. En
          chemin, ils croisent un géant de laiton haut comme une montagne. C’est le Numidium, la machine de guerre que le
          Thalmor, le gouvernement des Hauts-Elfes, construisait en secret depuis le début de la campagne.
        </p>
        <p>
          On ne peut pas blesser ce géant, et il brise l’histoire du monde partout où il passe. Après son passage, les
          personnages se souviennent de deux nuits différentes, et les deux ont vraiment eu lieu. Au bastion, ils interrogent
          des témoins et découvrent ce qui l’arrête : il se fige dès qu’on voit dans le ciel Masser, la grande lune rouge. (Ce monde a deux lunes, et la petite s’appelle Secunda.) Or
          dans trois semaines viendra la nouvelle lune, et pendant quelques jours on ne verra plus Masser du tout. Le groupe comptait déjà aller sur cette lune pour y arriver avant le Thalmor. Il apprend maintenant qu’il y dort une machine très ancienne, la seule qui puisse retenir le colosse, et qu’il faut partir avant cette date.
        </p>
        <p>
          Les joueurs ont donc un mystère à résoudre, puis un départ à décider avec leurs alliés. Le choix qui revient dans
          tout le scénario est celui-ci : gagner du temps contre l’armée qui cherche le bastion, ou protéger une personne, un
          secret ou une promesse.
        </p>
      </BookSection>

      <BookSection title="Un géant marche dans la brume">
        <p>
          La bataille d’Anvil a eu lieu il y a trois jours. Depuis, les routes de l’ouest sont pleines de réfugiés et de
          soldats, et tous parlent d’un géant. L’un l’a vu au sud, un autre à l’est, le même soir et à la même heure. Une
          femme pleure sa grange écrasée pendant que son mari jure qu’il y a dormi la veille. Les gens se fâchent quand on les
          contredit, parce que chacun raconte exactement ce qu’il a vécu. Aucun ne ment, et c’est la première chose que vous
          devez savoir.
        </p>
        <p>
          Le Numidium, que les vieilles légendes appellent aussi Marche-Airain, a été construit il y a très longtemps par les
          Dwemers, un peuple d’ingénieurs aujourd’hui disparu. Tiber Septim, le fondateur de l’Empire, s’en est servi pour
          conquérir le continent. Sa force ne vient pas seulement de sa taille. Là où il pose le pied, un même événement peut
          se dérouler de deux façons à la fois. Un pont s’écroule et tient encore debout, une femme meurt et se réveille le
          lendemain. Nous appellerons cela une distorsion. Elle dure quelques heures, puis le monde se répare tout seul en ne
          gardant qu’une des deux histoires.
        </p>
        <RuleBox title="D’où revient le colosse" label="Canon et invention de campagne">
          <p>
            Voici ce que disent les jeux. En l’an 417 de la Troisième Ère, il y a environ deux siècles, quelqu’un a réveillé
            le Numidium dans l’ouest du continent. Le temps s’est brisé, et plusieurs royaumes ennemis ont tous gagné la même
            guerre, chacun dans sa propre version des faits. Ensuite, ces versions se sont mélangées pour n’en faire qu’une.
            On nomme cet événement la Distorsion de l’Ouest.
          </p>
          <p>
            Voici ce que la campagne ajoute. Il était resté des morceaux du géant dans chacune de ces versions. Le Thalmor les
            a cherchés pendant des années, puis il les a assemblés sur un chantier de la côte d’Alinor, sa capitale. Le
            nouveau colosse est donc fait de pièces qui viennent d’histoires différentes. Elles tiennent mal ensemble, si bien
            qu’il disparaît et reparaît sans cesse, et il traîne ces histoires avec lui partout où il va.
          </p>
          <p>
            Pendant l’assemblage, on apercevait déjà des morceaux du géant loin d’Alinor, quelques minutes à peine. C’était le
            cas du bras vu dans la brume près de Rimmen, dont Vedran, l’envoyé des Elfes noirs, parlait au scénario 8. Le colosse est entier
            depuis la bataille d’Anvil, et c’est depuis ce jour qu’il marche.
          </p>
        </RuleBox>
        <RuleBox title="Le rêve de l’archimage Vaelion" label="Pour vous seul">
          <p>
            L’archimage Vaelion Sul, le grand adversaire de la campagne, a donné au colosse un seul ordre : marcher vers la
            Cité impériale, la capitale de l’Empire. Le géant obéit sans que personne ait besoin de le conduire. Comme il
            s’arrête et disparaît tout le temps, il mettra des semaines à faire un trajet de quelques jours.
          </p>
          <p>
            Détruire la capitale n’est pourtant pas le vrai but de l’archimage. Il veut que le monde ait toujours connu une autre
            histoire, dans laquelle l’Empire n’a jamais existé. Le colosse lui sert à ébranler le monde. Ensuite, il compte
            aller sur Masser et se servir de la machine dont parle ce scénario pour choisir cette autre histoire. Depuis le scénario 8, les personnages savent que le Thalmor veut aller sur Masser, mais ils ignorent pourquoi. Ils auront ici un premier soupçon, quand Irius leur montrera un carnet dont on a arraché une page, et ils comprendront tout aux scénarios 11 et 13.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois semaines avant la nuit sans lune">
        <p>
          Quand le groupe arrivera au bastion, il restera trois semaines avant la nouvelle lune. Les joueurs apprendront
          pourquoi cette date compte en écoutant les témoins, mais vous avez besoin de le savoir dès maintenant, parce qu’un
          compteur commence avec cette séance.
        </p>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            Le Thalmor sait que le groupe construit un vaisseau quelque part en Cyrodiil, et son armée finira par trouver où.
            Pour montrer qu’elle approche, dessinez une horloge, c’est-à-dire un cercle coupé en huit cases, et posez-la sur
            la table. Une case représente deux ou trois jours. Vous en cochez une chaque fois que le groupe perd du temps ou
            laisse une piste à l’ennemi.
          </p>
          <p>
            La date du départ, elle, ne bouge pas, et Irius l’expliquera au conseil. Si les huit cases sont cochées ce soir-là,
            l’armée est arrivée avant et le vaisseau décolle sous ses tirs. S’il en reste une vide, il part tranquillement.
          </p>
          <p>
            Dans ce scénario, l’horloge ne peut pas faire perdre les joueurs. Elle prépare le suivant, où trois voyages
            obligatoires prendront cinq cases à eux seuls. Vous n’en cocherez donc jamais plus de deux ici. Si un troisième
            retard arrive, le chantier le paie autrement : les ouvriers s’épuisent, plus personne ne vérifie rien, et le
            premier test du scénario 11 pour repérer un sabotage se fera à -2. Il y aura en effet un saboteur parmi les ouvriers, et vous le verrez arriver à la fin de ce scénario. Ce malus ne compte qu’une fois.
          </p>
        </RuleBox>
        <p>
          Relisez aussi vos notes du scénario 8. Cinq personnes puissantes y avaient proposé leur aide pour construire le vaisseau. Il y avait la légate Serena pour l’armée, le conseiller Daro pour le gouvernement, la magistère Calara et l’espionne Silene pour deux assemblées de mages rivales, et Vedran pour les Elfes noirs. Celles avec qui le groupe a passé un accord l’attendent au bastion ou y ont écrit. S’il avait refusé
          tout le monde, celle que les joueurs avaient désignée comme alliée secrète est venue seule, de nuit, sans prévenir son camp.
        </p>
        <p>
          Deux autres personnes sont là dans tous les cas. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> est l’assistant de
          la légate Serena, la générale de la Légion. Elle a exigé, après la bataille d’Anvil, qu’il s’installe au bastion
          pour trouver des ouvriers et des vivres. Il est parti devant, avec les chevaux de relais de la Légion.{' '}
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, lui, est un savant qui étudie les Mananautes, les
          explorateurs que l’Empire envoyait autrefois vers les lunes. Caeso l’avait rencontré aux archives de la Cité
          impériale, pendant qu’il cherchait dans les registres la pierre d’Anvil. Irius était le seul lecteur de la salle et
          il lisait des carnets sur Masser, alors Caeso l’a envoyé au chantier.
        </p>
        <p>
          Si le groupe a promis un abri à Tomas et à Linneve, les deux compagnons du mercenaire Cassian, ils sont arrivés
          d’Anvil avec les chariots de Caeso et ils travaillent à l’écurie. Montrez-les en passant, car les joueurs
          aimeront voir que leur promesse est tenue.
        </p>
      </BookSection>

      <BookSection title="L’auberge aux deux nuits">
        <p>
          À trois jours d’Anvil, sur la route de l’est, le groupe s’arrête pour la nuit dans une auberge au bord de la Strid.
          Il vient de traverser ce grand fleuve par un vieux pont de pierre qui débouche devant la porte. L’eau en crue passe à
          dix pas des murs, car il pleut depuis des jours. C’est ici que les joueurs vont voir le colosse et vivre leur
          première distorsion. Vous allez leur faire aimer quelqu’un, puis leur demander si cette personne est vivante ou
          morte.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Livia Cento dîne à la table voisine et finit vite par s’installer à celle du groupe. C’est une grande fille rousse de
          vingt-huit ans, crottée jusqu’aux genoux, qui porte les messages de la Légion. Elle doit remettre une lettre
          urgente, une dépêche cachetée, à la garnison de Skingrad, la ville suivante. Elle la garde dans une sacoche qu’elle
          ne quitte pas, même pour manger. Elle adore les cartes et elle y joue très mal.
        </p>
        <p>« Vous avez des enfants, vous ? » demande-t-elle en distribuant.</p>
        <p>« Vous venez de vous donner cinq cartes », remarque son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi, j’ai une fille, Junia. Quatre ans. Ma mère la garde à
          Skingrad, et la dernière fois que je suis rentrée, la petite lui a demandé qui j’étais. Alors j’ai demandé un poste
          fixe là-bas. » Elle tape sur la sacoche. « Si cette dépêche arrive demain soir, ils me le donnent. Ils me l’ont
          promis. »
        </p>
        <p>
          Prenez le temps de jouer ce repas avec toute la table. Laissez Livia perdre, tricher mal et demander à chacun d’où il vient. La nuit est à peine tombée quand un premier coup sourd monte du sol. Arrêtez-vous là, au moment où les verres glissent tous du même côté. Le colosse
          remonte la vallée vers la capitale, et il est en train de passer à côté de l’auberge.
        </p>

        <BookHeading>Le genou au-dessus du pont</BookHeading>
        <ALire>
          <p>
            Vous êtes tous sortis. La pluie a cessé et une brume épaisse est posée sur le fleuve, si bien que vous devinez à
            peine le pont. Le sol tremble encore une fois. Puis la brume s’ouvre très haut au-dessus de vous, et il vous faut
            un moment pour comprendre ce que vous regardez. C’est un genou. Il est en laiton, il a la taille d’un beffroi, et
            l’eau du fleuve coule par toutes ses jointures.
          </p>
          <p>
            Le genou se plie lentement. Le reste du corps doit suivre, quelque part dans la brume, mais vous ne le voyez pas.
            Livia a pris le bras de la personne la plus proche et elle serre très fort. À ce moment-là, le ciel se dégage à l’ouest. Un mince croissant de lune rouge apparaît au-dessus des collines, et le métal prend sa couleur. Le genou s’arrête net.
          </p>
          <p>
            Pendant quelques secondes, plus rien ne bouge. Il y a des gens sur le pont, une famille avec une charrette, et ils
            regardent en l’air comme vous. Puis un nuage passe devant la lune. Le genou recommence à se plier, et la brume se
            referme.
          </p>
        </ALire>
        <p>
          Tout ce qu’il faut pour résoudre le mystère est déjà dans cette scène. Le géant s’arrête quand la lune rouge se
          montre, et il repart quand un nuage la cache. N’en dites rien, mais relisez ce passage si un joueur vous le demande plus tard, au bastion. Sachez aussi que la dernière nouvelle lune est tombée le jour de la bataille d’Anvil. Masser n’est donc encore qu’un croissant, qu’on voit seulement en début de soirée et qui se couche tôt.
        </p>
        <RuleBox title="S’approcher du colosse" label="Règle du scénario">
          <p>
            Un joueur voudra peut-être attaquer. Le Numidium n’a pas de profil, parce qu’on ne peut pas le blesser. Quand un
            coup devrait l’atteindre, le géant se trouve déjà dans une version de la nuit où il était ailleurs.
          </p>
          <p>
            Un personnage qui s’approche de lui fait un test de Sang-froid DD 15 à chaque tour. S’il le rate, il se met à
            vivre une autre version des événements que ses compagnons, qui ne le voient et ne l’entendent plus. Prévoyez
            toujours un moyen de le sauver. Un ami peut le ramener en l’appelant par son nom, ou bien la lune reparaît un
            instant et le géant se fige, ce qui laisse le temps de fuir.
          </p>
        </RuleBox>
        <p>
          Quand la brume se referme, le Numidium a disparu et la nuit s’est dédoublée. Séparez les joueurs en deux moitiés.
          Emmenez-les à l’écart l’une après l’autre et racontez à chacune la suite de la nuit, en lui laissant croire que
          c’est la seule. Demandez aux deux groupes de ne pas en parler avant votre signal.
        </p>

        <BookHeading>La nuit où le fleuve emporta Livia</BookHeading>
        <p>
          Racontez ceci à la première moitié de la table. Le pont a tenu encore quelques minutes, mais il se fendait et la
          famille à la charrette n’arrivait plus à avancer. Livia a mis sa dépêche dans la main de l’un des personnages, que
          vous désignez. « Gardez-moi ça au sec, je reviens. » Elle a couru sur le pont, elle a pris les deux enfants sous les
          bras, puis elle est retournée tirer la mère. La famille est passée. Le pont s’est effondré derrière elle, et le
          fleuve a emporté Livia sous leurs yeux. On l’a cherchée sur la rive jusqu’à l’aube sans la retrouver.
        </p>

        <BookHeading>La nuit où l’on joua jusqu’à l’aube</BookHeading>
        <p>
          Racontez cela à la seconde moitié. Quand la brume s’est rouverte, le pont était déjà tombé et la famille avait reculé
          à temps sur l’autre rive. On s’est fait signe de loin avec des lanternes. Comme il n’y avait plus rien à faire,
          Livia est rentrée se sécher et tout le monde a repris la partie. Elle a perdu jusqu’à l’aube, et sa dépêche n’a pas
          quitté sa sacoche.
        </p>

        <BookHeading>Le retour de la noyée</BookHeading>
        <p>
          Réunissez toute la table au petit déjeuner et laissez les joueurs se contredire. Ne dites pas qui a raison. Au bout
          de quelques minutes, donnez une preuve de chaque version. La dépêche est bien dans la poche du personnage à qui
          Livia l’a confiée avant de mourir, et le papier est encore humide. Au même instant, Livia descend l’escalier en
          bâillant.
        </p>
        <p>« Qui a pris la dépêche dans ma sacoche ? Ce n’est pas drôle, je dois la porter à Skingrad ce soir. »</p>
        <p>
          Chaque personnage fait un test de Sang-froid DD 13 pour supporter ce qu’il voit. S’il le rate, il est si troublé qu’il subit -2 à tous ses jets, jusqu’à ce qu’un compagnon lui parle d’un souvenir plus ancien dont ils ont tous les deux la même version. Expliquez ensuite clairement la
          situation aux joueurs. Les deux nuits ont eu lieu, mais le monde ne peut pas en garder deux, et il hésite encore. Il
          gardera celle sur laquelle les témoins s’accorderont.
        </p>
        <p>
          Cela se voit à l’œil nu. Quand Livia s’approche du papier, l’encre s’efface. Quand quelqu’un commence à lire la
          dépêche, c’est Livia qui pâlit, au point qu’on aperçoit l’escalier à travers elle. Si la dépêche est dans la poche
          du personnage, c’est que Livia la lui a donnée avant de se noyer. Si Livia est vivante, elle n’a jamais donné sa
          dépêche à personne. Il faut donc choisir entre la lettre et la messagère. Pour cela, il suffit que tous les
          personnages racontent ensemble, à voix haute, la même nuit.
        </p>
        <p>
          Livia le comprend en regardant ses mains, et elle a très peur. « Je suis tombée dans l’eau, c’est ça ? » Elle
          s’assoit. « Je ne m’en souviens pas. Je me souviens des cartes. Dites-moi que c’était les cartes. »
        </p>
        <p>
          Si les joueurs s’inquiètent pour la famille du pont, rassurez-les. Elle est saine et sauve dans les deux histoires,
          sur une rive ou sur l’autre.
        </p>

        <BookHeading>Le destin d’une messagère</BookHeading>
        <p>
          S’ils racontent la nuit du fleuve, Livia disparaît et plus personne ne se souvient d’elle en dehors du groupe.
          L’aubergiste trouve une assiette de trop sur la table, il cherche pour qui il l’avait mise, puis il la remporte en
          cuisine. Les personnages peuvent maintenant lire la dépêche. Des éclaireurs de la Légion y ont dressé la liste des
          routes que l’armée du Thalmor va fouiller pour trouver le bastion. Les chariots du chantier passeront donc ailleurs, et Caeso laissera de fausses traces sur ces routes pour que l’armée s’y perde. Ajoutez une neuvième case à l’horloge. Si le
          groupe cherche la petite Junia à Skingrad, il la trouvera chez sa grand-mère, qui raconte qu’on a déposé cette enfant devant sa porte il y a quatre ans.
        </p>
        <p>
          S’ils racontent la nuit des cartes, Livia reste en vie et la dépêche devient une feuille blanche. Elle a échoué dans
          sa mission, si bien qu’elle n’aura pas son poste à Skingrad tout de suite. Elle embrasse sa fille en passant dans
          la ville, puis elle accompagne le groupe jusqu’au bastion, où Caeso lui promet de s’occuper de cette place après la
          guerre. Désormais, une fois par scénario, un personnage qui rate un test de Sang-froid face à une distorsion peut le
          relancer en pensant à elle.
        </p>
        <p>
          S’ils ne se mettent pas d’accord, le monde choisit seul à midi. Lancez un dé. Sur un chiffre pair, Livia s’efface au
          milieu d’une phrase et l’encre de la dépêche a tellement pâli qu’on n’y lit plus aucun nom de route. Sur un chiffre
          impair, la feuille devient blanche et Livia est vivante, mais elle se souvient aussi de s’être noyée et elle repart
          chez elle sans se retourner. Dans les deux cas, le groupe n’obtient ni la neuvième case ni la relance.
        </p>
        <p>
          Retenez bien ce que les personnages viennent de faire, car toute la fin de la campagne repose dessus. Le monde
          hésitait entre deux histoires, et il a gardé celle que des gens ont tenue ensemble dans leur tête. La machine qu’ils iront réveiller sur Masser fait la même chose pour le monde entier.
        </p>
      </BookSection>

      <BookSection title="Filature dans les vignes de Skingrad">
        <p>
          La ville de Skingrad, entourée de vignes, est à une journée de l’auberge, et le bastion à quatre jours encore après
          elle. Pendant cette journée de marche, trois personnes suivent le groupe à tour de rôle, un colporteur, une nonne et
          un garçon d’écurie. Elles sont payées par <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’agent du Thalmor qui surveille
          les personnages depuis l’acte II. Il sait qu’ils rapportent la pierre d’Anvil à leur chantier, et il veut découvrir
          où ce chantier se trouve.
        </p>
        <p>
          Demandez un test de Perception DD 13. Il gagne +2 si l’espionne Silene Noct est une alliée du groupe, parce qu’elle
          lui a décrit les gens que l’agent Vaelor emploie d’habitude. Si le test est raté, le groupe ne remarque rien. Les espions
          le suivent jusqu’au bastion et l’agent Vaelor connaît l’adresse. Il ne la donne pas aux généraux, pour une raison que vous lirez plus bas, dans la scène de la chapelle. Il leur indique seulement la région à fouiller, et vous cochez une case.
        </p>
        <p>Si le test est réussi, les joueurs ont vu leurs suiveurs les premiers et décident quoi en faire. S’ils choisissent de les ignorer, les espions vont jusqu’au bastion, exactement comme si le test avait été raté.</p>

        <BookHeading>Perdre les espions entre les rangs</BookHeading>
        <p>
          Les vignes sont hautes, les chemins se croisent partout et les vendangeurs n’aiment pas les curieux. Le groupe peut y
          semer ses trois suiveurs sans aucun test. L’agent Vaelor ne saura pas où est le bastion, et l’histoire s’arrête là.
        </p>

        <BookHeading>Une fausse cachette dans un fort abandonné</BookHeading>
        <p>
          Le groupe peut aussi conduire les espions vers un vieux fort vide et leur faire croire que c’est sa base. Il faut un
          volontaire pour jouer la comédie, par exemple en criant des ordres à des ouvriers qui n’existent pas, et un test de
          Discours ou d’Illusion DD 13.
        </p>
        <p>
          En cas de réussite, l’agent Vaelor envoie l’armée fouiller le mauvais endroit. Effacez une case de l’horloge, ou ne cochez
          pas la prochaine s’il n’y en a encore aucune. En cas d’échec, les espions ne se laissent pas prendre. Le groupe doit
          faire un détour de deux jours pour les perdre, et vous cochez une case, mais l’agent Vaelor n’apprend pas l’adresse.
        </p>

        <BookHeading>Les aveux du colporteur</BookHeading>
        <p>
          Le groupe peut enfin attraper l’un des trois. Les deux autres s’enfuient sans avoir vu le bastion, et il reste le colporteur, un pauvre homme
          qui vend des rubans et qui avait besoin d’argent. Il ne connaît pas le nom de son patron, mais il dit tout ce qu’il
          sait. Chaque soir, il glisse un message dans le tronc d’une chapelle de Skingrad, la boîte où les fidèles déposent
          leurs aumônes, et quelqu’un vient le prendre à la nuit tombée.
        </p>
        <p>
          Les joueurs peuvent alors tromper l’agent Vaelor sans le rencontrer. Ils vont à la chapelle avant la nuit et remplacent le
          message par un faux, sans aucun test. Le papier annonce par exemple que le groupe est parti vers le nord. L’agent le croit, rappelle ses espions et cherche du mauvais côté. Il n’apprendra pas où est le bastion.
        </p>
        <p>
          Ils peuvent aussi attendre dans la chapelle pour voir qui vient. C’est la seule occasion de l’acte de parler à l’agent Vaelor
          en face.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          L’agent Vaelor arrive seul à la nuit tombée. C’est un Haut-Elfe mince et poli, qu’on prendrait pour le fils d’un marchand.
          S’il est mort à l’acte II, un autre agent a repris son nom et vient à sa place. Les deux soldats de son escorte sont restés sur la route, assez loin pour ne pas entendre une conversation. Quand les personnages l’abordent, il
          finit de compter les pièces du tronc, les remet dedans et s’assoit sur un banc. Il n’a pas envie de se battre seul contre tout un groupe, et il pense pouvoir acheter ce qu’il cherche.
        </p>
        <p>« Vous avez dû marcher vite, dit-il. Je vous croyais encore à deux jours d’ici. »</p>
        <p>« Qu’est-ce que vous voulez ? »</p>
        <p>
          « Savoir où vous construisez votre navire. En échange, je vous dirai quelles routes notre armée va fermer ce mois-ci.
          Il y en a deux, et je crois que vos chariots comptaient en prendre une. Vous pouvez refuser, bien sûr. Je trouverai
          autrement, cela me prendra seulement plus de temps. »
        </p>
        <p>
          Si le groupe accepte, l’agent dit la vérité. Les chariots du chantier évitent les deux routes, alors effacez une case
          de l’horloge, ou ne cochez pas la prochaine s’il n’y en a encore aucune. En contrepartie, il connaît désormais l’adresse du bastion. Si le groupe refuse, il salue et s’en va. Il n’a rien appris et vous ne cochez rien.
        </p>
        <p>
          Un joueur demandera pourquoi il n’y envoie pas l’armée le soir même. Vous seul connaissez la réponse. Son maître, l’archimage Vaelion Sul, veut que ce navire parte avec le petit
          fragment d’éthérium trouvé au scénario 6 dans l’Airain creux, une ruine dwemer. Ce cristal est la clé de la machine
          de Masser, et l’archimage compte le prendre au groupe là-haut, où personne ne viendra l’aider. Il veut aussi que
          le navire soit mal fini, pour qu’il ne puisse pas revenir.
        </p>
        <p>
          L’agent Vaelor envoie donc exprès l’armée dans la bonne région, sans dire aux généraux qu’il connaît l’adresse.
          Tant qu’elle cherche, le chantier se dépêche et travaille mal. Il ne la leur donnera que lorsque l’horloge sera
          pleine, trop tard pour que le groupe ait une autre issue que de décoller.
        </p>
        <p>
          Si le groupe préfère l’attaquer par surprise, demandez un test de Furtivité DD 14 avant le combat. S’il est raté, l’agent les voit venir et ils perdent l’effet de surprise. Dans tous les cas, il s’enfuit au
          premier coup reçu et abandonne sa sacoche. Il s’y trouve un laissez-passer d’ouvrier pour le chantier du groupe. L’agent vient en effet de faire embaucher un complice à la Cité impériale, et cet homme a rempli le papier lui-même, d’une écriture qui penche vers la gauche, comme celle de beaucoup de gauchers. Il n’y manque que l’adresse, parce que les recruteurs ne disent aux ouvriers où
          ils vont qu’au moment du départ. Comme il saura reconnaître cette écriture, le groupe aura +2 au premier test du scénario 11 pour
          repérer un sabotage sur le vaisseau.
        </p>
      </BookSection>

      <BookSection title="La coque oubliée du lac Rumare">
        <p>
          Quatre jours après Skingrad, le groupe arrive enfin au bastion. Reprenez le nom et tous les détails que les joueurs
          ont inventés au scénario 8, et rappelez-leur la disposition des lieux. La porte est au sud. La forge et l’écurie
          sont à gauche de la cour, la cuisine et les chambres à droite. Au fond, contre la falaise, le bâtiment principal
          abrite la salle commune, et un escalier y descend jusqu’à la cale sèche, l’immense cave creusée sous la cour.
        </p>
        <p>
          Caeso, l’assistant de la légate, les attend à la porte avec une liste à la main. Des ouvriers que les personnages
          n’ont jamais vus les saluent par leur nom. « Venez voir en bas, dit Caeso. La carcasse du lac Rumare, c’était bien une coque de navire. »
        </p>
        <p>
          Rappelez de quoi il parle. Jusqu’ici, le groupe n’avait que les plans d’un vaisseau volant dessiné par les Dwemers.
          Or l’Empire gardait depuis deux siècles, dans un hangar du lac Rumare, une grande carcasse de métal que personne
          n’avait su identifier. Caeso l’avait signalée à la fin du scénario 8. En la comparant aux plans rapportés de
          l’Airain creux, la ruine du scénario 6, les artificiers y ont reconnu un navire du même genre. On l’a démontée, transportée en chariots et remontée ici. Elle pend maintenant à des chaînes au milieu
          de la cale, trouée et couverte de vase sèche. Si le groupe travaille en cachette, c’est son allié secret qui l’a
          fait sortir du hangar sans rien dire à personne.
        </p>
        <p>
          Profitez de cette visite pour faire ranger les deux pierres d’éthérium, parce que les joueurs les confondent
          souvent. La grosse, celle d’Anvil, sera placée au centre du navire pour le faire voler. Le petit fragment trouvé
          dans l’Airain creux ne fait rien voler. C’est une clé. Le journal des Dwemers, que les personnages ont trouvé dans la même ruine, dit qu’elle ouvre une machine sur Masser, et personne ne sait encore laquelle. Caeso la fait mettre dans un coffret de plomb, au fond d’une niche fermée.
        </p>

        <BookHeading>Les deux vies d’un marchand</BookHeading>
        <p>
          Irius Quill, le savant que Caeso a envoyé au chantier, attend le groupe à l’étage, dans un bureau encombré de livres. C’est un
          Impérial d’une quarantaine d’années, long et voûté, mal rasé, avec des lunettes rayées. Pendant vingt ans, ses
          collègues ont ri de ses recherches. Quand les personnages lui racontent l’auberge, il ne rit pas. Il veut leur
          prouver qu’ils ne sont pas devenus fous.
        </p>
        <p>
          « Regardez, c’est le même homme, dit-il en ouvrant deux livres de comptes. Un marchand de Sentinelle, il y a deux
          siècles, l’année où le Numidium a marché dans l’ouest. Le même mois. Ici, il est ruiné. Là, il est riche et il marie
          sa fille. J’ai vérifié l’encre, j’ai vérifié le papier, aucun des deux n’est un faux. Il lui est arrivé les deux
          choses. Comme à vous, à l’auberge. Pardon, je commence par la fin. »
        </p>
        <p>
          « D’habitude, reprend-il, il n’y a qu’une histoire. Imaginez un bateau attaché à un quai. Le bateau, c’est le monde, et
          la corde l’empêche de partir n’importe où. Votre géant est fait de morceaux pris dans plusieurs histoires. Quand il
          marche, il secoue le bateau, et pendant quelques heures on se retrouve à deux endroits à la fois. Ensuite la corde
          se retend et une seule histoire reste. »
        </p>
        <p>
          Rappelez alors aux joueurs la première feuille du dossier volé au Thalmor, à l’acte I, ou ce qu’on leur en a dit.
          C’était une liste d’achats, des centaines de pièces de machines dwemers livrées à un chantier d’Alinor. Si l’envoyé
          Vedran leur avait parlé au scénario 8, il y avait reconnu des genoux et des coudes. C’étaient les pièces de ce
          géant. Voilà ce que le Thalmor construisait, et voilà pourquoi il a tué la garnison de Fort Brisegrès, d’où les personnages se sont évadés, pour reprendre ce qui ressemblait à une simple liste de comptes.
        </p>
      </BookSection>

      <BookSection title="Trois témoins sous la lune rouge">
        <p>
          Reste à savoir comment arrêter le colosse. Sur la route d’Anvil, les charretiers de Caeso ont ramassé trois personnes
          qui l’avaient vu de près. Ils voyagent avec des chevaux frais et sont arrivés la veille du groupe, dans un chariot
          fermé pour que l’adresse reste secrète. Ces trois témoins ont croisé le géant entre le troisième et le cinquième
          soir après la bataille, sous le même croissant de lune qu’à l’auberge. Irius a une idée de la réponse. Il craint seulement de la souffler aux témoins en les
          interrogeant, alors il demande aux personnages de le faire à sa place.
        </p>
        <p>
          Un vieux guetteur et une soldate attendent dans deux petites pièces voisines, à côté de la salle commune. La cloison
          qui les sépare est mince. Le troisième témoin se chauffe devant la cheminée de la salle. Le groupe les voit dans
          l’ordre qu’il veut. Le guetteur et la soldate sont encore terrifiés, et il faut un test de Discours ou de Guérison DD
          12 pour les aider à raconter la fin de leur histoire. S’il est raté, le témoin fond en larmes avant d’avoir parlé
          de la lune. Le troisième parle sans qu’on le prie.
        </p>

        <BookHeading>Le guetteur de la mer de verre</BookHeading>
        <p>
          Il a passé quarante ans dans une tour de la côte, à surveiller les bateaux. Trois soirs après la bataille d’Anvil, il a vu le géant debout dans la baie et il s’est enfui jusqu’à la route. C’était le soir où le groupe jouait aux cartes avec Livia, loin de là. Le colosse se trouvait donc à deux endroits à la fois, et cela n’étonne même plus Irius. Il tourne son
          bonnet entre ses mains et il parle surtout de la mer, parce que c’est ce qu’il connaît.
        </p>
        <p>
          « Elle bouillait autour de ses jambes, l’eau. Et puis elle a durci, on aurait dit du verre. Il venait vers la tour, il
          faisait un pas, un autre. » Il s’arrête un moment. « Et là, le ciel s’est ouvert et on a vu la lune, la rouge. Rien qu’un croissant, mais toute l’eau est devenue rouge. Lui, il s’est arrêté d’un coup, le pied en l’air. Alors j’ai couru. »
        </p>
        <p>Son récit apprend aux joueurs à quel moment le géant s’arrête.</p>

        <BookHeading>Une heure entre les pieds du géant</BookHeading>
        <p>
          Elle a vingt-deux ans et une main bandée. Quatre jours après la bataille, son unité marchait sous un ciel couvert quand le géant a
          projeté sur elle un rayon de lumière. « C’était glacé, dit-elle. Mais Rufio, à côté de moi, il criait que ça brûlait.
          On a été touchés en même temps. » Elle s’est évanouie et ne s’est réveillée que le lendemain soir. Le ciel s’était dégagé, le croissant de Masser brillait au-dessus des arbres, et le géant se tenait juste au-dessus d’elle. « J’ai rampé entre ses pieds. J’ai mis
          une heure. Il n’a pas bougé une seule fois. »
        </p>
        <p>Son récit montre que le géant reste arrêté aussi longtemps qu’on voit la lune.</p>
        <p>
          Elle n’est jamais retournée à son poste, et la Légion punit durement les déserteurs. Elle supplie donc le groupe de
          ne rien dire à Caeso, qui travaille pour la légate Serena. Les joueurs doivent décider s’ils la protègent.
        </p>
        <p>
          S’ils se taisent, elle reste au bastion et aide à la cuisine sous un autre nom. Caeso finira par le découvrir et la
          légate l’apprendra. Elle n’en dira rien pendant la guerre, mais elle le leur rappellera dans l’épilogue.
        </p>
        <p>
          S’ils la livrent, Caeso la fait conduire à la garnison la plus proche. Le guetteur a tout entendu à travers la
          cloison. Il a quitté son poste lui aussi, il prend peur et il refuse désormais d’ouvrir la bouche. Si le groupe ne
          l’avait pas encore interrogé, son témoignage est perdu.
        </p>

        <BookHeading>La prière de Ra’zzir</BookHeading>
        <p>
          Le dernier témoin est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le caravanier khajiit que les personnages ont
          connu à Puits-Maigre, au scénario 3. Si sa nièce Zahrasha conduisait la caravane au scénario 5, c’est elle qui est
          venue. Si l’on ne peut plus voir ni l’un ni l’autre, prenez un caravanier khajiit inconnu. Les Khajiits parlent souvent d’eux-mêmes en disant leur nom, alors remplacez « Ra’zzir » dans la réplique par le nom de celui qui témoigne.
          Si Ra’zzir a perdu une caisse au col du scénario 5 à cause du groupe, il commence par rappeler ce qu’elle valait. Il témoigne
          quand même, parce que le géant lui a fait plus peur que la perte.
        </p>
        <p>
          Les Khajiits, le peuple félin d’Elsweyr, vénèrent les deux lunes. Quatre soirs après la bataille d’Anvil, Ra’zzir les priait au bord d’une plaine quand
          il a aperçu le colosse, debout et immobile. « Ra’zzir avait envie de courir, dit-il. Mais une prière commencée, on la
          termine, sinon la mère de Ra’zzir lui aurait tiré les oreilles. Alors Ra’zzir a prié jusqu’au bout, et le géant
          n’a pas bougé. Après, Masser s’est couchée derrière la montagne. Elle se couche tôt, en ce moment. Et là, mes amis, il a remis son pied par terre et il
          est parti. »
        </p>
        <p>Son récit dit à quel moment le géant repart.</p>

        <BookHeading>Le secret de la lune rouge</BookHeading>
        <p>
          Laissez les joueurs comparer les récits entre eux, puis avec ce qu’ils ont vu à l’auberge. Le Numidium s’arrête dès
          qu’on voit Masser dans le ciel, il reste figé tant qu’elle se montre, et il repart quand elle se couche ou qu’un
          nuage la cache. C’est la grande découverte de l’acte et ils seront fiers de la faire seuls, alors ne la soufflez
          pas.
        </p>
        <p>
          S’ils n’y arrivent pas, Irius finit par leur donner son idée. Mais il refuse d’envoyer un navire quelque part sur une
          simple intuition, et il lui faut deux jours pour comparer toutes les dates avec ses tables du ciel. Cochez une case.
        </p>
        <p>
          Que la réponse vienne des joueurs ou de lui, Irius explique alors pourquoi la lune arrête le géant. « La corde du bateau, ce sont les lunes. Surtout la grande. Elles obligent le monde à
          n’avoir qu’une seule histoire, et lui, il est fait de plusieurs. Quand on voit Masser au-dessus de lui, elle le
          tient. Il ne peut plus bouger. » Il regarde son almanach et son visage change. « Dans trois semaines, c’est la
          nouvelle lune. On ne verra plus Masser du tout. »
        </p>
        <p>
          S’ils veulent en savoir plus, dites-leur que Masser grandit et rétrécit dans le ciel comme la lune de chez nous. Une fois par mois, son côté éclairé nous tourne le dos. Elle est toujours là, mais on ne la voit plus pendant trois jours, et rien n’arrêtera alors le colosse.
        </p>
      </BookSection>

      <BookSection title="La machine endormie de Masser">
        <p>
          Le groupe devait déjà aller sur Masser pour devancer le Thalmor, sans savoir ce qu’il y trouverait. Irius croit maintenant le savoir. Il a peur de le dire, parce que tout reposera alors sur ce voyage et qu’il en ignore les risques. Il ferme la porte de son bureau et sort d’une caisse un carnet à la
          couverture moisie. C’est le journal de bord d’un Mananaute, l’un de ces explorateurs qui sont allés sur Masser il y
          a plusieurs siècles.
        </p>
        <p>
          « Ils ont trouvé quelque chose là-haut, dit-il. Une machine, plus vieille que les Dwemers, plus vieille que tout. Les
          Khajiits disent que les deux lunes forment un treillis, une sorte de grille qui tient le monde en place. Eh bien,
          cette machine commande la grille. Eux, ils l’appelaient la Clé du Treillis. Elle dort depuis très longtemps, et les
          lunes font leur travail sans elle. Mais si on la réveille, elle tire sur la corde. Elle tire de toutes ses forces.
          Même quand on ne verrait plus Masser, le géant serait tenu. Et peut-être qu’il se déferait pour de bon. »
        </p>
        <p>
          Attention aux mots, car il y a deux clés dans cette histoire. La Clé du Treillis est le nom de la machine, qui est
          immense et qu’on ne peut pas déplacer. Le petit fragment d’éthérium de l’Airain creux est la clé qui la met en
          marche. Le journal des Dwemers trouvé au scénario 6 raconte en effet qu’ils avaient taillé ce cristal à la taille d’une serrure, celle d’une machine plus vieille qu’eux qui dormait sur Masser. Irius vient de faire le rapprochement, et il demande à voir le coffret de plomb. À la table, dites « la
          machine » pour l’une et « le fragment » pour l’autre.
        </p>

        <BookHeading>La page arrachée du carnet</BookHeading>
        <p>
          Le carnet indique où se trouve la machine sur la lune. Mais il y manque une page, et Irius préfère le dire lui-même,
          en rougissant un peu.
        </p>
        <p>
          « Elle parlait du prix à payer pour s’en servir. Je le sais parce que la page d’avant finit par “quant au prix”. Je
          n’ai pas la suite. J’ignore ce que cela vous coûtera, et je voulais que vous le sachiez avant de dire oui. » Il
          montre le bord du papier. « La déchirure est récente. Depuis des mois, aux archives, quelqu’un emprunte les mêmes
          livres que moi. Chaque fois, il passe une semaine avant. »
        </p>
        <p>
          Cette personne est Vaelion Sul, l’archimage du Thalmor, qui prépare le même voyage. Les joueurs y penseront sans doute, puisqu’ils savent que le Thalmor veut aller sur Masser. Laissez-les le soupçonner, car personne ici ne peut le prouver. Ils apprendront la première partie du prix sur Masser, au
          scénario 13, et la seconde au dernier scénario.
        </p>

        <BookHeading>Une nuit de calculs</BookHeading>
        <p>
          Irius n’est pas certain d’avoir bien compris la position notée dans le carnet. Un personnage peut passer la nuit à
          refaire ses calculs avec lui, avec un test de Savoir DD 14. Il les compare à la route de Masser gravée sur la
          tablette dwemer, la plaque de métal trouvée au scénario 6. Une copie suffit, par exemple celle que le groupe a
          gardée après avoir confié l’original au conseiller Daro. S’il n’a plus rien, ou s’il manquait à la tablette le coin où la route est gravée, le
          test passe à DD 16. Il gagne +2 si Daro est un allié, parce qu’il a fait envoyer de vieilles cartes des archives du
          Conseil.
        </p>
        <p>
          Si le test est raté, ne le dites pas. Il reste une petite erreur que personne ne remarque, et le vaisseau se posera
          loin de la machine au scénario 13. Si personne ne propose de vérifier, comptez le test comme raté.
        </p>
      </BookSection>

      <BookSection title="Conseil de guerre dans la salle commune">
        <p>
          Le lendemain, en fin d’après-midi, tous ceux qui comptent au bastion se réunissent autour de la grande table. Irius
          leur a appris ce qu’est le géant et ce qui l’arrête. Jusqu’ici, on construisait le navire pour arriver sur Masser
          avant le Thalmor. Il faut maintenant décider si l’on mise tout sur ce voyage, et chacun a son idée.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande la Légion dans la région. Elle a lu la
          liste trouvée sur un officier ennemi à Anvil, qui dit que l’assemblage se fait sur la côte d’Alinor, alors elle
          veut y envoyer la flotte. Si elle est l’alliée du groupe, elle est venue d’Anvil avec les chevaux de relais. Sinon, elle a écrit,
          et Caeso lit sa lettre puis répond à sa place dans la discussion qui suit.
        </p>
        <p>
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj>, qui siège au gouvernement de l’Empire, a envoyé une
          lettre dans tous les cas. Il demande qu’on cache à la population l’existence du géant, parce qu’il redoute des
          émeutes. Irius, lui, veut envoyer le vaisseau sur Masser pour réveiller la machine.
        </p>

        <BookHeading>La lune ou la guerre</BookHeading>
        <p>
          « Je vous laissais finir ce navire pour devancer le Thalmor sur la lune, dit Serena. C’était un pari. Vous me
          demandez maintenant de ne plus compter que sur lui. »
        </p>
        <p>
          « Oui, madame, répond Irius. Il faut aller sur Masser, la grande. La petite, Secunda, ne nous servirait à rien, la machine n’y est pas. »
        </p>
        <p>« Et si ma flotte rase leur chantier d’Alinor ? »</p>
        <p>
          « Le chantier est vide, madame. Le géant est fini, il est déjà dehors. Vos navires peuvent lui tirer dessus, mais la
          moitié du temps il n’est pas là. »
        </p>
        <p>
          « Alors attendons. Il s’arrête quand on voit cette lune, vous venez de le dire. Elle disparaît trois jours, elle revient. Le monde a survécu à la dernière nouvelle lune. »
        </p>
        <p>
          « Elle est tombée le jour d’Anvil, dit Irius. On lui posait encore sa dernière pièce. La prochaine sera la première depuis qu’il est entier. Pour l’instant, il s’arrête
          chaque fois que Masser se montre, et le monde en profite pour se réparer. Là, il marchera trois jours et trois nuits
          sans s’arrêter. Quand Masser reviendra, il y aura tellement d’histoires mélangées qu’elle ne saura plus laquelle
          retenir. » Il cherche ses mots. « À l’auberge, il y avait deux nuits. Imaginez-en mille, partout, pour tout le
          monde. »
        </p>
        <p>
          Quelqu’un demande quand il faudrait partir. Irius ouvre une copie du journal des Dwemers. « Il est écrit qu’on part
          “quand les deux lunes n’en font qu’une”. C’est le soir où la petite passe devant la grande. Les autres soirs, le
          chemin est fermé. Ce mois-ci, cela tombe deux jours avant la nouvelle lune. La fois d’après, ce sera un mois plus
          tard, et ce sera trop tard. Donc nous avons une date, une seule, dans moins de trois semaines. »
        </p>
        <p>
          « Et pourquoi eux ? » demande Serena en regardant les personnages. Laissez aux joueurs le temps de répondre s’ils le
          souhaitent. Sinon, elle répond elle-même. « Mes soldats perdent la tête après une nuit comme la vôtre. Vous, vous
          êtes arrivés ici avec les idées claires. Vous avez lu ce journal, vous avez rapporté le fragment et vous savez le
          manier. Je n’ai personne d’autre. »
        </p>
        <p>
          Faites alors un tour de table et demandez à chaque joueur ce que son personnage en pense, à voix haute. Dites-vous
          bien que ce conseil ne sert pas à choisir la destination, puisque la campagne continue sur Masser. Il sert à ce que
          les joueurs disent eux-mêmes pourquoi ils y vont. Deux vraies décisions leur restent, la diversion et les promesses,
          et vous les trouverez juste après.
        </p>
        <p>
          Demandez ensuite un test de Discours DD 14 au personnage qui a le mieux défendu le voyage. S’il est réussi, tous
          restent et acceptent que le groupe commande le navire. S’il est raté, l’un des alliés menace de partir avec ses
          ouvriers. Il restera si le groupe cède sur ce qu’il réclame au sujet de la machine. Vous trouverez les demandes de chacun plus bas, sous le titre « À qui promettre la lune ». Sinon,
          il s’en va et vous cochez une case.
        </p>
        <p>
          Une seule exception vaut pour tout ce scénario. Si l’allié qui s’en va est celui qui prête le bastion, ne cochez
          rien ce soir. Le groupe garde les murs, mais les ouvriers de cet allié font leurs bagages, et la case se cochera
          au début du scénario 11.
        </p>
        <p>
          Il se peut que les joueurs refusent d’aller sur la lune. Ne les forcez pas. Serena fait attaquer le colosse par ses troupes, et deux jours plus tard un cavalier vient raconter la bataille. Les soldats ont chargé dans la brume toute une matinée, sans jamais toucher le géant. La moitié d’entre eux jurent qu’ils ont été écrasés, et ils sont là pour le dire. Cochez une case, puis reprenez le conseil. Cette fois, tout le monde sait que la guerre n’arrêtera pas le géant, et Irius rappelle que la date du départ se rapproche.
        </p>
        <p>
          Si les joueurs refusent une seconde fois, respectez leur choix et dites-leur qu’il termine la campagne. La nouvelle
          lune arrive, le colosse marche trois jours et trois nuits, et personne n’est là-haut pour le retenir. Racontez-le,
          puis allez au scénario 15 et lisez la fin prévue pour un monde perdu.
        </p>

        <BookHeading>Des voiles devant Alinor</BookHeading>
        <p>
          Même si l’on part pour Masser, la flotte de Serena peut servir. Les joueurs peuvent lui demander, par l’intermédiaire de Caeso si elle est absente, d’attaquer Alinor pendant qu’on termine le vaisseau. Cela n’arrêtera pas le colosse, mais l’ennemi rappellera ses soldats pour défendre
          sa capitale. Personne ne tirera sur le vaisseau le soir du départ, même si l’horloge est pleine.
        </p>
        <p>
          Dites franchement le prix aux joueurs avant qu’ils décident. Des centaines de marins mourront pour une diversion.
          L’organiser prend aussi du temps, si bien que l’horloge monte aussitôt à deux cases cochées. Si elles l’étaient
          déjà, une partie des artisans embarque avec la flotte et le vaisseau aura une avarie, un défaut qui le fragilise et
          que l’on compte au scénario 11.
        </p>

        <BookHeading>À qui promettre la lune</BookHeading>
        <p>
          Reste une question plus délicate. Irius la soulève sans le vouloir. « Si cette machine oblige le monde à garder une
          seule histoire, alors celui qui s’en sert peut peut-être choisir laquelle. Je n’aime pas beaucoup cette idée. »
          Autour de la table, tout le monde se tait, puis tout le monde parle en même temps. Que fera-t-on de la machine une
          fois le colosse vaincu ?
        </p>
        <p>
          Faites parler seulement ceux qui sont là. Serena veut qu’on la détruise, car elle ne connaît personne à qui elle
          oserait la confier, et Caeso le dit pour elle si elle est absente. La{' '}
          <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, du Synode, l’assemblée officielle des mages, tient
          à la garder intacte pour l’étudier. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège
          des Murmures, l’assemblée rivale, demande que personne ne rapporte de plans permettant d’en construire une autre.{' '}
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, réclame les restes du géant pour
          les emporter dans son pays. Si Calara et Silene ne sont pas des alliées, elles donneront leur avis à bord, au
          scénario 12.
        </p>
        <p>
          Le groupe peut promettre à quelqu’un ce qu’il demande, promettre à tous des choses qui se contredisent, ou annoncer
          qu’il décidera seul. Écrivez les mots exacts des joueurs. Au dernier scénario, ils devront vraiment choisir le sort
          de cette machine, et ces alliés viendront leur rappeler ce qu’on leur avait dit.
        </p>

        <BookHeading>Une trêve entre deux rivales</BookHeading>
        <p>
          Au scénario 8, Calara jurait de rappeler ses ouvriers si un mage du Collège des Murmures approchait de son atelier.
          Elle vient d’apprendre ce qu’est le Numidium, et elle change d’avis. Si elle est là, elle se tourne vers Silene, ou
          demande à Caeso du papier pour lui écrire. « Je propose une trêve, dit-elle. Le temps de ce voyage. Je ne lui
          demande pas de m’aimer. » Si elle est absente, elle prend la même décision dans son atelier, et Caeso lit sa lettre
          le lendemain. À partir de ce soir, leur querelle ne menace plus le chantier.
        </p>

        <BookHeading>Les vieilles dettes du bastion</BookHeading>
        <p>
          Terminez la réunion par les comptes qui restent ouverts depuis le scénario 8. Ne jouez que ceux qui concernent votre
          groupe.
        </p>
        <p>
          Si Serena est une alliée, le groupe lui doit un rapport par semaine, et Caeso réclame celui qui est en retard.
          Demandez à un joueur de résumer la semaine en trois phrases, et notez s’il cache quelque chose. La légate s’en
          souviendra à l’épilogue.
        </p>
        <p>
          Si Vedran avait reçu une copie du journal dwemer à laquelle il manquait des pages, il s’en est aperçu. Ses anciens
          l’en tiendront responsable, et il demande devant tout le monde ce que disaient ces pages. Si le groupe les lui
          donne, l’affaire est close. S’il refuse, Vedran rompt l’accord, rappelle ses spécialistes, et vous cochez une case.
        </p>
        <p>
          Si un allié n’avait signé qu’en échange d’un service à rendre plus tard ou d’un délai à respecter, il le réclame
          maintenant. Il peut vouloir par exemple qu’on embauche son neveu ou qu’on lui montre le fragment. Si le groupe refuse,
          il se retire et vous cochez une case.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Supporter le souvenir de deux nuits',
            competence: 'Sang-froid',
            dd: 13,
            reussite: 'Le personnage garde la tête froide et remarque le premier que l’encre et le visage de Livia pâlissent tour à tour.',
            echec: 'Il subit -2 à tous ses jets, jusqu’à ce qu’un compagnon évoque avec lui un souvenir plus ancien, par exemple leur évasion de Fort Brisegrès, dont ils ont tous les deux la même version.'
          },
          {
            situation: 'Remarquer les espions sur la route de Skingrad',
            competence: 'Perception (+2 si Silene est une alliée)',
            dd: 13,
            reussite: 'Le groupe repère ses trois suiveurs sans être vu et choisit ce qu’il fait d’eux.',
            echec: 'Cochez une case. Les espions suivent le groupe jusqu’au bout et l’agent Vaelor connaît l’adresse du bastion.'
          },
          {
            situation: 'Attirer les espions dans un fort abandonné',
            competence: 'Discours ou Illusion',
            dd: 13,
            reussite: 'L’armée fouille le mauvais endroit. Effacez une case, ou ne cochez pas la prochaine.',
            echec: 'Le groupe perd deux jours à semer ses suiveurs. Cochez une case, mais l’agent Vaelor n’apprend rien.'
          },
          {
            situation: 'Aider un témoin à parler',
            competence: 'Discours ou Guérison',
            dd: 12,
            reussite: 'Le témoin va au bout de son récit et raconte ce que faisait la lune rouge.',
            echec: 'Il fond en larmes avant d’avoir parlé de la lune. Les joueurs devront deviner avec les autres récits et ce qu’ils ont vu à l’auberge.'
          },
          {
            situation: 'Vérifier les calculs d’Irius',
            competence: 'Savoir (ciel et étoiles, Dwemers ou histoire), +2 si Daro est un allié',
            dd: '14 (16 sans la route de la tablette)',
            reussite: 'La position de la machine est sûre. Celui qui pilotera le vaisseau au scénario 12 aura +2 à son premier test.',
            echec: 'Il reste une erreur que personne ne voit. Le vaisseau se posera loin de la machine, et le groupe commencera le scénario 13 avec 5 d’air au lieu de 6.'
          },
          {
            situation: 'Mettre d’accord les alliés pendant le conseil',
            competence: 'Discours',
            dd: 14,
            reussite: 'Tous restent et acceptent que les personnages commandent le navire.',
            echec: 'L’un d’eux se retire avec ses ouvriers et vous cochez une case, à moins que le groupe ne cède sur ce qu’il demande au sujet de la machine.'
          }
        ]}
      >
        <p>
          Le test de Sang-froid se refait après chaque passage du Numidium. Un personnage qui l’a réussi peut aussitôt aider un
          compagnon qui l’a raté, en lui parlant d’un souvenir qu’ils partagent.
        </p>
      </EnJeu>

      <Adversaires
        titre="Si l’on se bat contre l’agent Vaelor et ses espions"
        liste={[
          { nom: 'Agent Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques. Se retire dès qu’il est touché.' },
          { nom: 'Espion de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit dès qu’il a perdu la moitié de sa Santé. Porte toujours une fausse lettre de recommandation.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Deux soldats attendent l’agent Vaelor sur la route. Ils arrivent au troisième tour si le combat fait du bruit.' }
        ]}
      />

      <BookSection title="Une lettre de menace à la tombée du jour">
        <p>
          Le jour baisse, le conseil est fini et l’on range les bancs. C’est le moment de rappeler aux joueurs que le Thalmor les cherche, avec
          une lettre signée de Vaelor, l’agent qui les faisait suivre à Skingrad. « Votre prochain voyage sera plus court que
          vous ne l’espérez. » L’agent veut leur faire peur, parce que des gens qui ont peur vérifient mal leur travail, et
          qu’il compte sur un navire mal fini. La façon dont la lettre arrive dépend de ce qu’il sait.
        </p>

        <BookHeading>L’enveloppe dans la pièce fermée</BookHeading>
        <p>
          Jouez ceci si l’agent Vaelor connaît le bastion, parce que ses espions ont suivi le groupe ou parce qu’on lui a vendu l’adresse, comme le groupe a pu le faire dans la chapelle. Irius remonte dans son bureau, qu’il avait fermé à clé, et trouve l’enveloppe posée sur ses calculs. La
          serrure est intacte. Quelqu’un du bastion a donc un double de la clé, et les joueurs ont raison de s’inquiéter.
        </p>
        <p>
          Le danger est que des guetteurs, autour du bastion, notent désormais chaque départ du groupe. Les personnages peuvent
          déménager une partie du chantier pour brouiller les pistes, ce qui coche une case et règle le problème. S’ils ne
          font rien, deux soldats de plus les attendront au Marais noir, l’un des voyages du scénario 11.
        </p>

        <BookHeading>Une lettre pour un faux nom</BookHeading>
        <p>
          Jouez plutôt cela si l’agent Vaelor ignore où est le bastion. La lettre arrive avec le courrier de la Cité impériale, adressée
          à un faux nom que le groupe croyait sûr. L’agent Vaelor sait donc comment lui écrire, mais pas où il habite. Il n’aura pas
          le temps de placer ses guetteurs, et il n’y aura pas de soldats en plus au Marais noir.
        </p>

        <BookHeading>Un nouveau venu trop serviable</BookHeading>
        <p>
          Dans les deux cas, le complice de l’agent Vaelor vient d’arriver au bastion. Il s’appelle Lucan Meroval. Caeso l’a engagé à la
          Cité pour contrôler les pièces du chantier, sans se douter de rien, et on l’a amené cette semaine dans un chariot
          bâché. Si l’agent Vaelor connaissait déjà l’adresse, c’est Lucan qui a posé l’enveloppe sur le bureau d’Irius. Le garçon d’écurie, l’un des trois espions de Skingrad, la lui avait passée à la porte. Sinon, il vient seulement de découvrir où il est et il va l’écrire à l’agent Vaelor. Les joueurs ont
          tout de même gagné quelque chose, car Lucan ne sait que ce qui passe par le courrier de Caeso. Il ignorera où part
          le groupe chaque fois qu’Irius ne le dira qu’aux personnages, et ce sera le cas du Marais noir.
        </p>
        <p>
          Ne donnez pas son nom aux joueurs. Décrivez seulement, en traversant la cour, un employé bien coiffé qui s’arrête
          devant une caisse pour corriger une faute sur l’étiquette, puis qui leur tient la porte. S’ils ont interrogé Tullus Adrio au scénario 8, ce détail doit leur rappeler quelque chose. Ce greffier vendait des listes à un inconnu, et il leur avait raconté que son acheteur corrigeait toujours les fautes des autres. S’ils ne l’ont pas rencontré, la scène ne leur dira rien, et le scénario 11 leur donnera d’autres indices.
        </p>
      </BookSection>

      <BookSection title="Veillée sous la vieille coque">
        <p>
          Gardez vingt minutes pour cette dernière scène. Les joueurs ont appris beaucoup de choses en deux jours, et toute la suite de la campagne en dépend. La nuit vient de tomber. Après une lettre pareille, Irius ne tient pas en place, et il demande aux personnages de descendre avec lui dans la cale où l’on répare leur vaisseau.
        </p>
        <ALire>
          <p>
            Les ouvriers sont montés dîner et il ne reste qu’une lampe au pied de l’échafaudage. La vieille coque pend
            au-dessus de vous, longue comme une église, avec ses trous et ses plaques couleur de miel sombre. Quelqu’un a déjà
            commencé à gratter la vase. Dans la cour, au-dessus de la cale, on a laissé un des grands panneaux ouvert pour
            faire entrer l’air.
          </p>
          <p>
            Par cette ouverture, vous voyez le ciel. Il est clair ce soir, et une moitié de lune rouge brille à l’ouest, juste au-dessus du mur. Sa lumière descend jusque sur le métal. Vous pensez au genou au-dessus du fleuve, et vous savez que
            quelque part dans l’ouest, en ce moment, il ne bouge pas.
          </p>
          <p>
            Irius s’est assis sur une caisse. Il a un morceau de craie à la main, et il vient de tracer une lune sur le mur du
            fond, avec un trait pour chaque nuit qui reste.
          </p>
        </ALire>
        <p>
          Laissez ensuite Irius récapituler. Il parle autant pour lui que pour eux, parce qu’il a besoin d’entendre l’histoire
          dans l’ordre au moins une fois. Si les joueurs ont envie de la raconter à sa place, c’est encore mieux, et il se
          contente de corriger. S’il ne peut pas être là, Caeso fait la même chose avec ses notes du conseil.
        </p>
        <p>
          « Bon. Le Thalmor a ramassé les morceaux d’un vieux géant, et il l’a remonté. Ces morceaux viennent de plusieurs
          histoires, alors partout où il marche, les gens en vivent deux à la fois. C’est ce qui vous est arrivé à l’auberge.
          Jusqu’ici, le monde se répare, parce que la grande lune l’oblige à n’en garder qu’une. Et quand on la voit, le géant
          ne peut plus bouger. »
        </p>
        <p>
          Il montre les traits à la craie. « Dans trois semaines, on ne la verra plus. Il marchera trois jours et trois nuits, et après, le monde sera trop abîmé pour se réparer. Seulement, là-haut, il y a une machine qui commande la lune. Si on la
          réveille, elle le tiendra même les nuits où la lune ne se montre pas. On ne peut faire le voyage que le soir où les deux lunes s’alignent,
          deux jours avant. Et la clé de la machine, c’est vous qui l’avez. »
        </p>
        <p>
          Il hésite avant de continuer. « Il y a autre chose. À l’auberge, vous aviez deux nuits dans la tête et vous avez tenu debout. Les Mananautes écrivent que pour réveiller la machine, quelqu’un
          doit garder un seul monde en tête. Je n’y arriverais pas, moi. Je crois que vous, oui. »
        </p>
        <RuleBox title="Six questions que vos joueurs poseront" label="Conseil">
          <p>
            Avant de vous quitter, demandez à un joueur de raconter la situation avec ses mots. S’il lui manque un morceau,
            voici les réponses à lui donner.
          </p>
          <p>
            Qu’est-ce que ce colosse ? Le Numidium, une machine de guerre dwemer. Le Thalmor l’a reconstruit avec des morceaux
            venus de plusieurs versions du monde, et il l’envoie vers la capitale de l’Empire.
          </p>
          <p>
            Pourquoi avons-nous deux souvenirs de la même nuit ? Parce que le géant traîne plusieurs histoires avec lui. Près
            de lui, un même moment se déroule de deux façons, puis le monde n’en garde qu’une.
          </p>
          <p>
            Qu’est-ce qui l’arrête ? La vue de Masser, la lune rouge. Les lunes obligent le monde à n’avoir qu’une seule
            histoire, et un géant fait de plusieurs histoires ne peut plus bouger sous leur regard.
          </p>
          <p>
            Pourquoi aller sur la lune ? Une machine ancienne y commande les lunes. Si on la réveille, elle retiendra le géant
            même quand on ne voit plus Masser.
          </p>
          <p>
            Pourquoi maintenant ? La prochaine nouvelle lune sera la première depuis que le géant est entier, et le monde ne
            s’en remettrait pas. Le seul soir où l’on peut faire la traversée tombe deux jours avant.
          </p>
          <p>
            Pourquoi nous ? Le groupe possède le fragment qui met la machine en marche et il connaît le journal des Dwemers. Il
            a aussi supporté une nuit dédoublée sans devenir fou, ce qu’il faudra refaire là-haut.
          </p>
        </RuleBox>
        <p>
          Finissez sur du concret. La coque a des trous, et Irius a dressé la liste de ce qui manque encore pour qu’elle puisse
          voler et garder de l’air. Il y a trois pièces à trouver, dans trois endroits dangereux. Caeso écrit le soir même au
          gardien du premier, un dépôt de l’Empire, pour qu’il prépare la sienne. Irius garde pour lui les deux autres
          destinations et n’en parlera qu’aux personnages. Le scénario 11 commence quatre jours plus tard, quand les
          charpentiers ont commencé à boucher les trous et que le groupe s’apprête à prendre la route.
        </p>
      </BookSection>

      <BookSection title="Ce que le retour a changé">
        <p>
          Avant de ranger les dés, comptez les cases cochées, deux au plus, et notez ce chiffre pour la prochaine séance. Gardez
          ensuite les lignes qui correspondent à votre partie. Chaque personnage gagne aussi +1 dans une compétence qu’il a
          utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a gardé la dépêche, et Livia est morte dans le fleuve.',
              change: 'Il connaît les routes que l’armée ennemie va fouiller, et Caeso y laisse de fausses traces pour la faire dévier. L’horloge a neuf cases au lieu de huit.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a gardé Livia, la messagère de l’auberge.',
              change: 'Une fois par scénario, un personnage peut relancer un test de Sang-froid raté face à une distorsion en pensant à elle.',
              quand: 'Scénarios 11 à 15'
            },
            {
              fait: 'L’agent Vaelor connaît l’adresse du bastion et le chantier n’a pas bougé.',
              change: 'Ses guetteurs notent les départs du groupe. Deux soldats de plus attendent au Marais noir.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a pris la sacoche de l’agent Vaelor dans la chapelle.',
              change: 'Il a vu l’écriture penchée du complice. Il a +2 au premier test pour repérer un sabotage.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Un troisième retard est arrivé alors que deux cases étaient déjà cochées.',
              change: 'Les ouvriers sont épuisés et vérifient mal. Le premier test pour repérer un sabotage se fait à -2.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Un personnage a vérifié les calculs d’Irius avec succès.',
              change: 'La position de la machine est sûre. Le pilote du vaisseau a +2 à son premier test.',
              quand: 'Scénario 12'
            },
            {
              fait: 'Les calculs d’Irius sont faux, ou personne ne les a vérifiés.',
              change: 'Le vaisseau se posera loin de la machine. Le groupe commencera sur la lune avec 5 d’air au lieu de 6.',
              quand: 'Scénario 13'
            },
            {
              fait: 'La flotte de l’Empire attaque Alinor pour faire diversion.',
              change: 'L’armée ennemie rentre défendre sa capitale. Personne ne tire sur le vaisseau au départ, même si l’horloge est pleine.',
              quand: 'Scénarios 11 et 12'
            },
            {
              fait: 'Le groupe a demandé la diversion alors que deux cases étaient déjà cochées.',
              change: 'Des artisans sont partis avec la flotte. Le vaisseau a une avarie de plus.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a caché la soldate qui avait déserté.',
              change: 'La légate Serena finira par l’apprendre et leur en parlera après la guerre.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Le groupe a promis quelque chose au sujet de la machine de Masser.',
              change: 'Ses alliés se souviennent des mots exacts. Ils viendront demander des comptes quand le sort de la machine sera décidé.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Un allié a quitté le conseil ou rompu son accord.',
              change: 'Son aide et ses ouvriers ne comptent plus. Si c’est lui qui prêtait le bastion, vous cocherez une case au début du scénario 11. S’il s’agit de Vedran, il ne montera pas à bord du vaisseau.',
              quand: 'Scénarios 11 et 12'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
