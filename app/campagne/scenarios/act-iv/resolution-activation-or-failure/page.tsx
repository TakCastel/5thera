import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Prix de l’aube' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont sur Masser, la lune rouge, dans la salle du Pylône d’Aetherius. Ils viennent de vaincre l’archimage Vaelion Sul et de réveiller cette très vieille machine. Elle a figé le Numidium, le colosse de métal qui ravageait leur monde et qui se tient maintenant immobile au milieu de Cyrodiil, le pays de l’Empire. Mais elle ne le retiendra que jusqu’à l’aube, et il leur reste donc une nuit pour trouver une solution qui dure.
        </p>
        <p>
          Il en existe deux, et tout le scénario repose sur le choix entre elles : faire payer le monde entier, ou faire payer une seule personne. Si le groupe détruit le Pylône, le colosse tombe pour toujours, mais les lunes se dérèglent et la magie s’affaiblit partout pendant des années. Si le groupe le reconfigure, c’est-à-dire s’il change son réglage, la machine démonte le colosse sans abîmer le reste. Il faut alors que quelqu’un reste assis dans le siège du Pylône, sur Masser, jusqu’à la fin de sa vie.
        </p>
        <p>
          Les joueurs passent ces dernières heures ensemble, ils apprennent le prix des deux solutions, ils en discutent et ils choisissent. Vient ensuite le retour sur Nirn, leur monde, puis un épilogue pour chaque personnage un an plus tard. C’est la fin de la campagne.
        </p>
      </BookSection>

      <BookSection title="La dernière nuit sur la lune rouge">
        <p>
          Le combat est terminé et il n’y aura plus d’ennemi à battre ce soir. La séance se joue surtout en paroles, avec un seul test par personnage au moment d’agir. Vos joueurs vont peut-être se disputer pour de bon, parce que chacun défendra ce qui compte pour son personnage. Laissez-les faire, et n’intervenez que pour rappeler un fait qu’ils auraient oublié.
        </p>
        <ALire>
          <p>
            Personne n’essaie plus de vous tuer. Vous restez pourtant debout, l’arme à la main, à écouter s’il vient encore des pas dans le puits. La poussière du combat flotte à hauteur d’épaule et retombe très lentement. À côté de vous, un compagnon s’est assis par terre et essaie de défaire une boucle de son armure. Ses doigts tremblent trop. Vous vous accroupissez pour l’aider.
          </p>
          <p>
            Au-dessus des trois anneaux de pierre, l’image de Nirn tourne lentement. Il fait nuit sur Cyrodiil. Vous voyez un petit point de laiton au milieu de la plaine, et vous savez que c’est le colosse, arrêté un pied en l’air. Loin à l’est, sur la mer, une ligne claire avance vers lui. C’est le matin qui vient, et il lui reste encore toute une mer à traverser avant de l’atteindre.
          </p>
          <p>
            La pierre s’est ouverte au pied de la colonne. Elle découvre un étau, deux mâchoires de métal larges comme la main, juste à droite du vieux siège usé que vous aviez remarqué en arrivant.
          </p>
        </ALire>
        <p>
          Dites aux joueurs à quoi correspond ce qu’ils voient. Le siège sert à garder la machine en marche, et c’est là que quelqu’un s’assoira si le groupe la reconfigure. L’étau sert à la détruire. On y broierait le fragment d’éthérium, le cristal bleu rapporté de la ruine de l’Airain creux au scénario 6. Ce fragment est la clé du Pylône, et il se trouve encore dans son encoche, sur le côté droit de la colonne. Montrez-leur enfin le pied levé du colosse, car il y a un village juste en dessous. Ses habitants ont la nuit pour s’enfuir.
        </p>
        <p>
          Rappelez-leur aussi pourquoi l’aube est une limite. Le colosse n’existe que là où plusieurs histoires du monde se mélangent. Tant qu’on voit Masser dans le ciel, elle n’en laisse qu’une et le retient. Le Pylône renforce cette prise, mais le fragment ne lui donne de la force que pour une nuit. Au lever du jour, cette force sera épuisée, la lumière effacera le croissant de lune au-dessus de la plaine, et le colosse repartira. La nuit suivante sera celle de la nouvelle lune. Masser ne se montrera plus du tout, et rien ne pourra l’arrêter avant qu’il ait défait le monde.
        </p>
        <RuleBox title="Les heures avant l’aube" label="Règle">
          <p>
            Dessinez une horloge, c’est-à-dire un cercle coupé en 6 parts que nous appelons des crans. Coupez-le en 4 seulement si tous les personnages étaient tombés pendant le combat du scénario 14, parce qu’ils ont perdu du temps à se réveiller.
          </p>
          <p>
            Vous cochez un cran chaque fois que le groupe consacre du temps à quelque chose : souffler et se soigner, étudier la machine, enterrer un mort ou avoir une longue conversation. Si les personnages se séparent, tout ce qu’ils font en même temps ne coûte qu’un seul cran.
          </p>
          <p>
            Réparer l’Espoir de Cyrodiil, le vaisseau volant qui a amené le groupe jusqu’ici, coûte aussi un cran et rend 1 point de Coque. La Coque est la solidité du navire, et il en faut au moins 2 pour rentrer. L’artificier Helvion Sarn, qui a construit le vaisseau, y arrive sans test. Sans lui, il faut un test de Savoir (Dwemers) DD 14. Les Dwemers sont le peuple disparu dont on a retrouvé les machines dans des ruines comme l’Airain creux. Si le test est raté, la réparation réussit quand même, mais elle prend un cran de plus.
          </p>
          <p>
            Le débat final ne coûte rien. Quand le dernier cran est coché, annoncez que le jour touche presque la plaine. Le groupe peut encore discuter le temps qu’il faut à la table, puis il doit agir tout de suite, sans aller nulle part ailleurs.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les promesses emportées sur la lune">
        <p>
          Cette fin s’appuie sur tout ce que vos joueurs ont fait depuis le début, alors relisez vos notes avant qu’ils n’arrivent. Cherchez d’abord la Coque du vaisseau et l’ancre de chaque personnage. L’ancre est le lieu ou la personne qu’il a cherché des yeux en quittant Nirn, au scénario 12, et qui le rattache à la maison. Il risque ce soir d’en perdre le souvenir.
        </p>
        <p>
          Retrouvez ensuite ce que le groupe a promis. Au scénario 8, dans la Cité impériale, il a pu passer des accords avec des gens puissants pour faire construire le vaisseau. Au scénario 10, pendant le conseil tenu au bastion où l’on construisait ce vaisseau, il leur a dit ce qu’il ferait du Pylône, ou il a refusé de répondre. Ces gens lui demanderont des comptes dans les épilogues.
        </p>
        <p>
          Dressez enfin la liste des alliés encore en vie sur Masser. Chacun a son avis sur le choix de ce soir, et vous le trouverez plus bas. Si l’un d’eux est mort, personne ne parle à sa place. Vous pouvez seulement rappeler à la table ce qu’il aurait défendu.
        </p>
        <p>
          Gardez aussi en tête la règle de cette salle, que les joueurs ont découverte face à l’archimage Vaelion au scénario 14. Quand quelqu’un ment, les rayons de lumière qui sortent de la colonne pâlissent et tout le monde le voit. Si un personnage affirme ce soir qu’il n’a pas peur de rester, ses amis sauront tout de suite s’il dit vrai.
        </p>
      </BookSection>

      <BookSection title="Veillée sous la coupole">
        <p>
          Avant de parler du choix, laissez les personnages dépenser leurs premiers crans comme ils veulent. Ils sortent d’un combat et certains ont perdu un ami. Tant que le Pylône est éveillé, l’air circule partout et l’on n’a pas besoin de lanterne. En haut du puits se trouve l’observatoire, la salle ronde sous sa coupole. Une porte basse y mène au dortoir et une arche couverte de cristaux mène à la serre. Un couloir en pente remonte ensuite vers la surface et le vaisseau. Si les lames de pierre du puits tournent encore depuis le scénario 14, Irius trouve le volant qui les commande, au premier palier, en descendant rejoindre le groupe, et il prend le temps de les arrêter. S’il est mort, le premier personnage qui remonte teste Athlétisme DD 14 pour atteindre ce volant et les arrêter, ou subit 1d10 dégâts en passant.
        </p>
        <p>
          L’un voudra réparer le navire et l’autre s’asseoir dans la serre avec un compagnon. Un troisième voudra peut-être étudier la machine, ce qui donnera au groupe un avantage au moment d’agir, comme l’indique le tableau des tests plus bas. Encouragez surtout les scènes entre deux personnages, et demandez-leur ce qu’ils n’ont jamais eu le temps de se dire. Trois rencontres peuvent aussi avoir lieu pendant ces heures. Elles dépendent de ce que le groupe a fait aux scénarios 13 et 14, alors passez celles qui ne correspondent pas à votre partie.
        </p>

        <BookHeading>L’archimage vaincu</BookHeading>
        <p>
          L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> a reconstruit le Numidium pour ébranler le monde, puis il est venu ici choisir une histoire où l’Empire n’aurait jamais existé. Il voulait que ses soixante élèves, envoyés à la guerre contre cet Empire, n’y soient jamais morts. Si le groupe l’a laissé en vie, il est assis contre le mur de la salle et regarde l’image de Nirn. Il a perdu et il le sait. Il répond à voix basse quand on lui parle, et il ne cherche plus à se battre.
        </p>
        <p>
          S’il est mort, on trouve son carnet dans sa manche, avec une vieille page pliée à l’intérieur. Elle vient des notes des Mananautes, les anciens explorateurs des lunes, et c’est celle qui manquait au savant Irius Quill. Au scénario 10, Irius avait avoué au conseil que cette page parlait du prix de la machine et qu’on l’avait arrachée. Les agents de l’archimage Vaelion l’avaient prise dans les archives. Il connaissait donc le prix depuis longtemps, et il l’a recopié dans son carnet sans le commenter.
        </p>

        <BookHeading>La justicière sans maître</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> commandait l’attaque de Fort Brisegrès, la prison des personnages, au scénario 1. Elle a suivi l’archimage Vaelion jusqu’ici. Si un personnage l’a convaincue de quitter la salle au scénario 14, elle attend dans l’observatoire et elle a posé son arme par terre devant elle. L’Oiseau du soleil, le navire de son maître, s’est écrasé à une heure de marche. Elle n’a plus aucun moyen de rentrer.
        </p>
        <p>
          « Je voudrais une place à bord, dit-elle. Je sais ce que j’ai fait dans votre fort. Je ne vous demande pas de l’oublier. J’ai deux sœurs à Alinor, chez les Hauts-Elfes, et elles n’ont que moi. » Quelques mages sont aussi restés près de l’épave, et ils se rendront sans combattre. Le groupe décide s’il emmène ces gens. Ils tiennent tous à bord, en se serrant.
        </p>
        <p>
          Si personne n’a convaincu Larethil, elle est morte au combat ou elle s’est enfuie dans l’épave avec ces mages. Elle ne viendra pas d’elle-même. Un groupe qui se rend là-bas la trouve assise contre la coque, trop fatiguée pour se battre, et il peut l’emmener elle aussi.
        </p>

        <BookHeading>La dernière habitante de Masser</BookHeading>
        <p>
          Jazhira est le fantôme qui habite le dortoir. C’était une Khajiite, du peuple des félins, et elle parle d’elle-même en disant son propre nom, comme beaucoup des siens. Il y a des siècles, elle pilotait le navire d’une expédition installée ici avec ses familles. Elle s’est assise dans le siège du Pylône pour que les siens aient de l’air, et elle y est restée jusqu’à sa mort. Si le groupe l’a rencontrée au scénario 13, il peut remonter la voir. Elle est la seule qui sache ce que c’est que de rester.
        </p>
        <p>
          Un joueur qui pense à prendre le siège lui demandera peut-être si elle a regretté. « Certains jours, oui, répond-elle. Surtout quand les petits jouaient en haut et que Jazhira les entendait sans les voir. Et puis quelqu’un descendait lui raconter sa journée, et ça allait mieux. Il ne faut pas laisser la personne toute seule. C’est tout ce que Jazhira peut vous dire. »
        </p>
      </BookSection>

      <BookSection title="Le secret de la page arrachée">
        <p>
          Avant le débat, les joueurs doivent connaître le prix entier des deux solutions. Jouez cette scène au plus tard quand il ne reste que deux crans, dans la salle du Pylône, avec tout le monde autour de la colonne. Elle n’en coûte aucun. Si un joueur veut se servir de l’étau ou du siège avant cela, jouez-la tout de suite, pour qu’il sache ce qu’il s’apprête à faire.
        </p>
        <p>
          Au scénario 13, Jazhira a déjà donné la première moitié du prix, qui concerne le siège. Le Pylône s’endort dès que plus personne n’est assis dedans. Si le groupe ne l’avait pas rencontrée, elle apparaît maintenant, debout à côté du dossier. C’est le fantôme d’une femme qui vivait ici il y a des siècles, et elle ne sait pas qu’elle est morte. Elle raconte qu’elle est restée assise là jour et nuit pendant des années. Elle a fini par s’endormir et la machine s’est arrêtée. Depuis, ses mains passent à travers la pierre et elle ne comprend pas pourquoi. Les joueurs, eux, comprendront qu’elle est morte dans ce siège.
        </p>
        <p>
          La seconde moitié concerne la destruction. Elle vient d’<Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le savant qui a tracé la route de Masser et qui est descendu du vaisseau dès la fin du combat. La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> l’accompagne. Elle appartient au Synode, une grande assemblée de mages de l’Empire. Elle dirige les mages du bord et étudie l’éthérium depuis quarante ans. Tous deux viennent d’examiner la colonne et ils ont compris ce qui se passerait si on la brisait. Irius s’est promis de ne rien cacher à ceux qui l’ont suivi ici.
        </p>
        <p>
          « Il faut que je vous dise quelque chose, et vous n’allez pas aimer », commence Irius. Il a les yeux rouges. « En ce moment, le Pylône tient le colosse et il tient aussi les lunes. Si on le casse pendant qu’il les tient, tout ce qu’il tient reçoit le choc. Le colosse se brise, et c’est ce qu’on veut. Mais les lunes se dérèglent, et vous savez tout ce qui dépend d’elles. Il y a les marées, il y a la forme que prennent les enfants khajiits à la naissance, et il y a une grande partie de la magie. »
        </p>
        <p>« Pendant combien de temps ? » demande Calara.</p>
        <p>« Des années. Je ne sais pas combien, je ne vais pas inventer un chiffre. »</p>
        <p>
          « Il y a six cents malades à l’hospice du Synode, à la Cité impériale, reprend Calara. Ce sont nos sorts qui les gardent en vie. Si la magie faiblit à ce point, beaucoup vont mourir. »
        </p>
        <p>« Je sais, dit Irius. Ma sœur y travaille. »</p>
        <p>
          Si l’un des deux est mort, l’autre explique tout cela seul. Si les deux sont morts, le groupe l’apprend par la page que l’archimage Vaelion avait fait voler. On la trouve sur son corps. S’il est vivant, il tend lui-même son carnet aux personnages, parce qu’il ne veut pas qu’on choisisse sans savoir.
        </p>
        <RuleBox title="Le prix des deux solutions" label="À dire aux joueurs">
          <p>
            Dites tout, avec vos mots ou avec ceux-ci, et répondez franchement aux questions. Le choix n’a de valeur que si les joueurs savent ce qu’ils font payer et à qui.
          </p>
          <p>
            Si l’on détruit le Pylône avant l’aube, le Numidium se brise pour toujours et personne ne pourra recommencer. Personne n’est obligé de rester sur Masser. Mais le choc atteint Nirn. Le village qui se trouve sous le pied du colosse sera écrasé, même si ses habitants ont eu la nuit pour s’enfuir. Des marées trop hautes noieront des ports. Les enfants khajiits, dont la forme dépend des lunes, naîtront sans qu’on puisse prévoir à quoi ils ressembleront. La magie faiblira pendant des années, et des malades qu’elle maintenait en vie mourront.
          </p>
          <p>
            Si on reconfigure le Pylône, le Numidium se démonte pièce par pièce et Nirn ne sent presque rien. Un personnage ou un allié prend alors le siège et il y passe sa vie. La machine le nourrit, mais il vieillira. Il pensera, il verra Nirn de là-haut et il parlera à ceux qui viendront le voir. S’il se lève sans que quelqu’un le remplace aussitôt, le Pylône s’endort. Plus rien ne retient alors les morceaux du colosse, et ils se rassemblent. Il faudra donc le relever avant sa mort.
          </p>
          <p>
            Il y a un dernier point, que les joueurs doivent entendre avant de choisir quelqu’un. La personne assise commande aussi le colosse. Elle peut le démonter, et elle pourrait tout aussi bien le remettre debout et le faire marcher. Il faut lui faire entièrement confiance. Et comme le Pylône existera toujours, d’autres que l’archimage Vaelion voudront un jour s’en emparer.
          </p>
        </RuleBox>

        <BookHeading>Les questions qui viendront</BookHeading>
        <p>
          Un joueur demandera sans doute pourquoi l’on ne peut pas attendre pour détruire la machine. C’est qu’à l’aube, le Pylône aura lâché le colosse. Le casser après ne toucherait plus que les lunes, et le Numidium continuerait sa route.
        </p>
        <p>
          Un autre proposera de démonter le colosse, de faire fondre les morceaux et de laisser ensuite le gardien rentrer. Irius ou Calara y a déjà pensé. Le Thalmor, le parti qui gouverne les Hauts-Elfes, a refait ce géant avec des éclats venus de plusieurs histoires du monde. On peut fondre un morceau dans celle-ci, il en restera un dans une autre, et il reviendra dès que le Pylône s’endormira.
        </p>
        <p>
          On vous demandera enfin pourquoi l’on ne choisit pas une histoire où le Numidium n’a jamais existé, puisque la machine en est capable. « C’est ce que l’archimage Vaelion voulait faire, répond Irius en secouant la tête. On ne retire pas une seule chose d’une histoire. On en prend une autre, avec d’autres gens dedans. Nous n’y serions peut-être pas. » Si le groupe le fait malgré tout, il obtient la fin que préparait l’archimage : les personnages se réveillent dans un monde sans Empire, où ils ne se sont jamais rencontrés.
        </p>
      </BookSection>

      <BookSection title="Conseil au pied du Pylône">
        <p>
          Tout le monde connaît maintenant le prix et il faut choisir. Les alliés présents donnent leur avis une fois, puis ils se taisent, car ils savent que cette décision revient à ceux qui ont apporté la clé jusqu’ici. Vous n’aurez besoin de dés que si deux personnages en viennent à s’empêcher d’agir, comme on le verra à la fin de cette partie.
        </p>
        <p>
          Aucun allié ne propose de lui-même de rester, sauf l’archimage Vaelion. Si un personnage veut que l’un d’eux prenne le siège, il doit le lui demander en face. La réponse dépend de ce qu’ils ont vécu ensemble.
        </p>

        <BookHeading>Ceux qui pourraient rester</BookHeading>
        <p>
          Irius veut qu’on reconfigure la machine, à cause des malades dont s’occupe sa sœur. Si on lui demande de rester, il accepte beaucoup trop vite. Il a toujours rêvé de vivre ici, et c’est vrai. Il jure ensuite qu’il ne regrettera rien, et les rayons pâlissent. « Bon, reconnaît-il. Ma sœur, un peu. » Il restera si on insiste.
        </p>
        <p>
          Calara veut aussi reconfigurer le Pylône. Elle pense à ses malades, et elle refuse de casser une chose que personne ne saurait refaire. Elle accepterait de rester si un personnage promettait de protéger Aude, Corvus et Tibère, ses trois jeunes apprentis, qui attendent à bord du vaisseau. Sans elle, ils rentreraient seuls au milieu des querelles du Synode, son assemblée de mages. Elle demande qu’on lui répète leurs prénoms, pour être sûre qu’on les a retenus.
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est l’envoyé de la Maison Redoran, une grande famille d’Elfes noirs. S’il est encore là, c’est que le groupe l’a rattrapé au scénario 13, quand il dérivait au-dessus du cratère. Il accepte donc de prendre le siège. « Sans vous, je serais mort avant d’avoir vu cette salle, dit-il. Je peux bien vous rendre cela. » Il demande seulement qu’on aille prononcer son nom devant les anciens de sa Maison et qu’on explique à sa fille pourquoi il n’est pas rentré.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier qui a construit le vaisseau, a peur et le dit. Il veut savoir ce qu’on mange, si l’on dort et si l’on peut bouger les mains. « Et vous reviendriez ? Quelqu’un viendrait me remplacer un jour, je veux dire ? Parce que si c’est oui, alors d’accord. Normalement, je devrais pouvoir. » Si on lui promet cette relève et que les rayons ne pâlissent pas, il accepte.
        </p>

        <BookHeading>L’espionne qui veut tout casser</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne du Collège des Murmures, une assemblée de mages rivale du Synode. Elle est la seule à vouloir détruire le Pylône, parce qu’elle a passé sa vie à voler des choses qu’on croyait bien gardées. « Si vous le laissez debout, on mettra des soldats autour. Dans vingt ans, quelqu’un comme moi entrera quand même et s’en servira. »
        </p>
        <p>
          Elle refuse de prendre le siège, et elle explique pourquoi. « Je tiendrais six mois. Ensuite j’ouvrirais à n’importe qui pour avoir de la compagnie. Je préfère vous le dire. » Si elle est morte au scénario 14 en refermant le portail ennemi, rappelez aux joueurs ce qu’elle pensait, pour que cet avis soit entendu lui aussi.
        </p>

        <BookHeading>L’offre du vieil archimage</BookHeading>
        <p>
          Si l’archimage Vaelion est en vie, il attend que les autres aient parlé, puis il propose de prendre le siège. « Laissez-moi m’en charger. Vous rentreriez tous. Je n’ai plus personne à retrouver en bas et je connais cette machine mieux que vous. Je la tiendrais bien. » Les rayons ne bougent pas, puisqu’il dit la vérité. L’offre est tentante, car personne du groupe n’aurait à se sacrifier.
        </p>
        <p>
          Il lui manque pourtant une phrase. L’archimage n’a jamais dit qu’il démonterait le colosse, alors que la personne assise le commande. Si un joueur lui demande ce qu’il en ferait, il ne le cache pas. « Je finirais ce que j’ai commencé », répond-il. Il se servirait du Pylône pour effacer l’Empire, comme il le voulait en arrivant. Si personne ne pose la question, un allié présent la pose. S’il n’y a plus aucun allié, faites remarquer vous-même aux joueurs ce qu’il n’a pas promis.
        </p>
        <p>
          La table peut accepter en connaissance de cause. Dans ce cas, il laisse partir le groupe comme il l’a dit, et il lui ouvre un passage vers Nirn si le vaisseau ne vole plus. Le Numidium se remet en marche dès que tout le monde est parti, et le monde sans Empire remplace celui des personnages. Passez alors directement à la dernière image, dans la partie « Il pleut sur Fort Brisegrès », qui a une version pour cette fin.
        </p>
        <p>
          Si la table refuse, elle doit encore décider ce qu’elle fait de lui. Il ne résiste pas si on l’emmène pour qu’il soit jugé. Si on le laisse libre et que la machine est détruite, il ne court pas vers la sortie avec les autres. Il reste assis devant l’image de Nirn, et il faut que quelqu’un vienne le chercher pour qu’il vive. Si on le laisse libre et que la machine est reconfigurée, il ne peut plus rien contre personne, car le fragment est pris dans le Pylône, le siège est occupé et son navire est détruit. Il finit ses jours à l’observatoire avec le gardien, à moins que le groupe ne le ramène pour le faire juger.
        </p>

        <RuleBox title="S’ils cherchent un autre chemin" label="Conseil">
          <p>
            Encouragez les joueurs qui veulent inventer leur propre solution, du moment qu’il reste un prix à payer. En voici deux qui fonctionnent.
          </p>
          <p>
            La première est la relève. Quelqu’un prend le siège maintenant et les autres jurent de revenir le remplacer. Il leur faudra garder un vaisseau en état, donc laisser à l’Empire le moyen d’aller sur les lunes. Le fantôme de Jazhira peut tenir compagnie à celui qui reste, si on lui a dit au scénario 13 que les siens ne reviendraient pas. Sinon, elle est trop occupée à les attendre.
          </p>
          <p>
            La seconde est de détruire la machine un peu plus tard. Une personne s’assoit pendant quelques jours, ce qui prolonge la prise du Pylône, et un compagnon reste avec elle. Les autres rentrent prévenir les ports pour qu’on les évacue, ce qui demande un vaisseau encore capable de voler. Quand la personne assise voit d’en haut que les maisons sont vides, elle ouvre un passage magique vers Nirn, son compagnon ferme l’étau, et ils s’y jettent tous les deux. Les habitants des ports sont sauvés, mais les lunes et la magie sont touchées comme prévu. Cet effort abîme aussi celui qui était assis. Un personnage oublie son ancre pour toujours, et un allié perd la mémoire.
          </p>
        </RuleBox>

        <BookHeading>Une main sur la pierre</BookHeading>
        <p>
          Si la table est partagée, demandez à chacun d’aller poser une main sur l’étau s’il veut détruire la machine, ou sur le siège s’il veut la reconfigurer. Tout le monde voit alors qui pense quoi, et la conversation repart souvent d’elle-même. Ce vote n’oblige personne à obéir.
        </p>
        <p>
          Un personnage peut donc décider d’agir seul, soit en prenant le fragment pour le mettre dans l’étau, soit en s’asseyant dans le siège. Un autre peut essayer de le retenir. Les deux joueurs lancent alors Discours ou Athlétisme, et en cas d’égalité, celui qui retient l’emporte. Ne faites ce jet qu’une fois. Celui qui perd accepte que la décision soit prise, et il choisit s’il aide les autres ou s’il les regarde faire.
        </p>
        <p>
          Il arrive aussi que tout le monde refuse de détruire et que personne ne veuille rester. Redites alors, sans insister, que l’aube vient et que ne rien choisir est aussi un choix.
        </p>
      </BookSection>

      <BookSection title="La dernière heure avant l’aube">
        <p>
          La décision est prise et il reste à l’exécuter. Le Pylône est déjà éveillé, donc on ne refait pas les étapes du scénario 14. Chaque joueur raconte comment son personnage aide, avec la compétence qui montre le mieux ce qu’il est devenu, puis il fait un seul test à DD 15. La décision réussit de toute façon. Le test dit seulement si le personnage obtient quelque chose de plus ou s’il y laisse quelque chose.
        </p>
        <RuleBox title="Ce que la machine prend" label="Règle">
          <p>
            Quand un test est raté, le joueur choisit ce qu’il perd parmi trois possibilités. Chacune ne peut servir que deux fois pour tout le groupe.
          </p>
          <p>
            Il peut faire souffrir le vaisseau. La secousse arrache des plaques là-haut et la Coque perd 1 point, ce qui peut rendre le retour bien plus difficile. Si la Coque est déjà à 0, il faut choisir l’un des deux autres prix.
          </p>
          <p>
            Il peut laisser un allié présent se placer entre lui et la décharge de la machine. L’allié survit, mais il en gardera une infirmité que le joueur décrit.
          </p>
          <p>
            Il peut enfin perdre un souvenir. Il raye son ancre de sa feuille. Le lieu ou la personne qu’il avait cherché des yeux en quittant Nirn ne lui dit plus rien, et ses compagnons devront s’en souvenir à sa place.
          </p>
          <p>
            Celui qui prend le siège ne lance pas de dé. Il doit dire qu’il accepte et le penser vraiment, sinon les rayons pâlissent et la machine ne le prend pas. S’il hésite, attendez-le.
          </p>
        </RuleBox>

        <BookHeading>La nuit où la lune se fendit</BookHeading>
        <p>
          Jouez cette scène si le groupe détruit le Pylône. Quelqu’un retire le fragment de son encoche, le place entre les mâchoires de l’étau et commence à les refermer. Pendant ce temps, les rayons de la colonne s’affolent et balaient l’image de Nirn. Partout où ils passent, le choc sera plus violent. Les autres personnages essaient donc d’en détourner un. Celui qui réussit son test épargne un endroit ou des gens de son choix.
        </p>
        <ALire>
          <p>
            Le cristal résiste, puis il cède d’un coup et tombe en poussière bleue entre les mâchoires. La note que chantait la colonne monte jusqu’à vous faire mal aux dents, puis elle s’arrête et la salle devient silencieuse. Sur l’image de Nirn, vous voyez le colosse pencher en avant. Il se casse à la taille, et une grande tache de poussière couvre la plaine à l’endroit où il se tenait.
          </p>
          <p>
            L’image s’éteint aussitôt. Le sol se fend sous vos pieds et une lumière bleue monte de la fissure. Elle grimpe le long du mur, elle atteint la voûte et des pierres commencent à se détacher. Il faut remonter tout de suite.
          </p>
        </ALire>
        <p>
          Tout le monde court vers la surface par le puits, l’observatoire et le couloir en pente. Ne demandez aucun test, car les personnages ont déjà payé. En haut du puits, le fantôme de Jazhira retient la porte ronde pour qu’elle ne se referme pas sur eux. Ses mains passaient au travers des choses, mais le Pylône, en s’éveillant, lui a rendu assez de force pour cela. Quelqu’un lui criera sûrement de venir. « Jazhira est chez elle, répond-elle. Allez, sortez, la porte est lourde ! »
        </p>

        <BookHeading>Un gardien pour Masser</BookHeading>
        <p>
          Jouez cette scène si le groupe reconfigure le Pylône. Le fragment reste dans son encoche. Les personnages poussent les anneaux vers leur nouvelle position pendant que la personne choisie s’installe. Celui qui réussit son test lui laisse un cadeau qui l’aidera à vivre ici, un objet ou une chose qu’il lui apprend.
        </p>
        <ALire>
          <p>
            Les rayons se replient l’un après l’autre et viennent se poser sur la personne assise dans le siège. Elle ferme les yeux. La colonne baisse d’un ton, puis encore d’un autre, jusqu’à une note grave et tranquille qui ne s’arrête plus.
          </p>
          <p>
            Sur l’image de Nirn, le pied du colosse se défait au-dessus du village. Les pièces de laiton descendent vers les champs aussi lentement que vous retombiez vous-mêmes sur cette lune. Les toits sont toujours là. Des gens sortent sur la route et regardent en l’air, sans savoir que vous les voyez.
          </p>
        </ALire>
        <p>
          Quand la personne assise rouvre les yeux, elle voit Nirn comme si elle la survolait. S’il s’agit d’un personnage, demandez à son joueur ce qu’il regarde en premier. S’il s’agit d’un allié, racontez-le vous-même : Irius cherche la fenêtre de l’hospice où travaille sa sœur, et Vedran la maison de sa fille.
        </p>
        <p>
          Accordez ensuite une dernière conversation à ceux qui se séparent. Si les joueurs ne savent pas par où commencer, demandez à celui qui reste ce qu’il veut garder avec lui et à qui il faudra annoncer la nouvelle.
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Si l’horloge est pleine et que personne n’a rien choisi, demandez une dernière fois à la table ce qu’elle fait, et dites clairement que c’est la pire des fins. Si les joueurs se taisent, la ligne du jour atteint le colosse. Il repose son pied et le village disparaît. La nuit suivante, il n’y a plus de lune pour l’arrêter, et le monde se défait ville après ville sous les yeux de ceux qui sont restés sur Masser.
        </p>
        <p>
          Un groupe qui quitte Masser avant l’aube sans avoir choisi arrive à la même fin. Il voit la ligne du jour toucher la plaine depuis le pont de son navire, trop loin pour revenir.
        </p>
        <p>
          On peut aussi arriver ici sans être passé par cette nuit. Si le fragment a été détruit ou jeté pendant le combat du scénario 14, la machine n’a jamais arrêté le colosse, et les personnages voient la catastrophe depuis Masser. Si le groupe a refusé deux fois de partir pour la lune, au scénario 10, il la vit depuis Nirn. Racontez alors la nouvelle lune, le colosse qui ne s’arrête plus et les villes qui changent d’histoire l’une après l’autre.
        </p>
        <p>
          La campagne peut continuer, mais autrement. Pour un groupe resté là-haut, il y a sur la lune une poignée de survivants, un vaisseau à réparer, une serre qui donne de l’air et tout un monde à reconquérir. Des textes apocryphes, écrits en dehors des jeux, appellent cette catastrophe <em>Landfall</em>. Si vous préférez vous arrêter là, passez directement à la dernière image, dans la partie « Il pleut sur Fort Brisegrès », qui a une version pour cette fin.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Aider à détruire le Pylône',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage détourne un rayon et protège une partie de Nirn. Le joueur nomme un port, un peuple ou les malades d’un hospice, qui échapperont au choc.',
            echec: 'Il perd quelque chose au choix : un point de Coque, la santé d’un allié ou son ancre, comme l’explique la règle.'
          },
          {
            situation: 'Aider à reconfigurer le Pylône',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage laisse un cadeau à celui qui reste, par exemple un livre, une plante ou un air de musique.',
            echec: 'Il perd quelque chose au choix : un point de Coque, la santé d’un allié ou son ancre, comme l’explique la règle.'
          },
          {
            situation: 'Étudier la machine avant de choisir',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'Vous répondez à une question précise sur l’une des deux solutions. Tous les personnages gagnent +2 à leur test au moment d’agir.',
            echec: 'Vous répondez quand même, mais la machine montre au personnage ce que deviendra son ancre si l’on choisit la solution qu’il redoute.'
          },
          {
            situation: 'Réparer le vaisseau à temps',
            competence: 'Savoir (Dwemers), aucun test avec Helvion',
            dd: 14,
            reussite: 'La Coque regagne 1 point.',
            echec: 'La Coque regagne 1 point, mais la réparation prend un cran de plus.'
          },
          {
            situation: 'Poser un navire dont le cœur s’éteint',
            competence: 'Athlétisme ou Survie, test de groupe',
            dd: 14,
            reussite: 'Le vaisseau glisse sur un lac au petit matin et s’arrête dans les roseaux, sans un blessé.',
            echec: 'Chacun encaisse 2d6 dégâts. L’Espoir de Cyrodiil finit dans un champ et ne volera plus.'
          }
        ]}
      />

      <BookSection title="Le long retour vers Nirn">
        <p>
          Ceux qui ne restent pas doivent maintenant rentrer. Le navire n’a pas besoin d’attendre un alignement des lunes, qui servait seulement à monter. Pour redescendre, il se laisse tomber vers Nirn. Ce qui compte, c’est la Coque et ce que le groupe a fait du Pylône.
        </p>

        <BookHeading>L’Espoir redescend du ciel</BookHeading>
        <p>
          Avec une Coque de 2 ou plus, l’Espoir de Cyrodiil peut repartir. Si le Pylône a été reconfiguré, le voyage dure une nuit et se passe bien. Laissez les joueurs regarder Masser s’éloigner, avec un petit point bleu à l’endroit du cratère.
        </p>
        <p>
          Si le Pylône a été détruit, la magie faiblit, et la grosse pierre d’éthérium qui fait voler le navire faiblit avec elle. Le cœur s’éteint pendant la descente et il faut finir en vol plané, avec un test de groupe d’Athlétisme ou de Survie DD 14. Un échec blesse tout le monde et détruit le vaisseau, mais personne n’en meurt.
        </p>

        <BookHeading>Une porte ouverte sur un pré</BookHeading>
        <p>
          Avec une Coque de 0 ou 1, le navire ne décolle pas. Si le Pylône a été reconfiguré, la personne assise peut ouvrir un passage magique vers Nirn, une seule fois. Il donne sur un pré, à deux lieues du bastion où le vaisseau avait été construit. Elle doit le garder ouvert jusqu’à ce que le dernier soit passé, et elle les regarde donc partir un par un. Rien ne l’empêcherait de se lever pour les suivre, sauf que le colosse reviendrait. Jouez ce moment.
        </p>
        <p>
          L’Espoir reste alors sur Masser, et il n’y a plus de navire sur Nirn pour aller chercher cette personne ou la relever. Il faudra en construire un autre, ce qui donnera du travail aux survivants pendant des années.
        </p>

        <BookHeading>Des mois dans la cendre</BookHeading>
        <p>
          Si le Pylône a été détruit et que la Coque est à 0 ou 1, personne ne peut ouvrir de passage et le navire ne vole plus. Il reste l’épave de l’Oiseau du soleil, le navire de l’archimage Vaelion, à une heure de marche vers l’ouest. Les plaques de verre des deux navires donnent de l’air, et leurs réserves donnent à manger. En assemblant les pièces des deux coques, les personnages arrivent à réparer un vaisseau, mais ils ne rentrent qu’au bout de plusieurs mois.
        </p>
        <p>
          Demandez à chaque joueur ce qui a permis à son personnage de tenir, et avec qui il s’est disputé. Demandez-leur aussi ce qu’on a raconté d’eux sur Nirn pendant tout ce temps, puisqu’on les croyait morts.
        </p>
      </BookSection>

      <BookSection title="Matin devant le bastion">
        <p>
          La nuit est finie et les personnages retrouvent leur monde. Où que le voyage les ait déposés, ils finissent la route à pied jusqu’au bastion d’où ils étaient partis. Jouez cette arrivée même si elle est courte. Les joueurs viennent de prendre une décision énorme, et ils ont besoin d’entendre quelqu’un la redire simplement avant de passer aux épilogues.
        </p>
        <ALire>
          <p>
            Vous marchez dans l’herbe, et vous aviez oublié son odeur. Après la lune, où vous ne pesiez presque rien, vos jambes sont si lourdes que vous devez vous arrêter pour souffler. Le jour se lève derrière le bastion que vous aviez quitté en pleine tempête. Quelqu’un a laissé une lanterne allumée au-dessus de la porte.
          </p>
          <p>
            Une silhouette se tenait assise contre le battant, enroulée dans une couverture. Elle se lève d’un bond et vous regarde arriver. Vous voyez ses lèvres bouger, et vous comprenez qu’elle est en train de vous compter.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Elle tenait le registre des prisonniers à Fort Brisegrès, la nuit de leur évasion, et elle avait promis de garder cette porte jusqu’à leur retour. Si elle est morte pendant la campagne, c’est le caporal Tarn qui les attend. Ce pêcheur devenu milicien avait défendu le port d’Anvil au scénario 9, et il a pris la garde de la porte à sa place.
        </p>
        <p>
          Elle doit écrire à la légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj>, qui commande la Légion et veut savoir si la guerre est finie. Elle demande d’abord qui manque. Laissez les joueurs répondre et prononcer les noms. Puis elle leur demande ce qu’ils ont fait, et elle répète leur réponse pour être sûre de ne pas se tromper.
        </p>
        <p>
          S’ils ont détruit le Pylône, elle dit ceci. « Donc le colosse est tombé et il ne reviendra pas, parce que vous avez cassé la machine qui le tenait. Et c’est à cause de ça que nos guérisseurs ratent la moitié de leurs sorts depuis hier, et que la mer va monter. » Elle attend un peu avant de poser sa question. « Vous le saviez, avant de le faire ? » Quelle que soit la réponse, elle l’écrit telle qu’ils la donnent.
        </p>
        <p>
          S’ils ont reconfiguré le Pylône, elle dit cela. « Donc le colosse est en morceaux, et il le restera tant qu’il y aura quelqu’un assis là-haut. Et ce quelqu’un, vous l’avez laissé. » Elle prononce le nom de la personne et regarde la lune qui s’efface dans le jour. « Pour toute sa vie ? Alors il faudra que des gens y retournent. Pour le voir, et pour prendre sa place un jour. Je vais l’écrire aussi, sinon ils feront semblant de ne pas y avoir pensé. »
        </p>
        <p>
          Adaptez ces répliques si le groupe est rentré après plusieurs mois ou s’il a choisi la destruction retardée. L’important est que tout le monde quitte cette scène en sachant ce que le groupe a sauvé, qui l’a payé et ce qu’il reste à faire. Faites ensuite une vraie pause, et profitez-en pour parcourir la liste placée à la toute fin de cette page, qui vous aidera à choisir les scènes à jouer. La partie suivante se passe un an plus tard.
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Gardez au moins une heure pour les épilogues. Commencez par raconter en deux minutes ce que le monde est devenu, puis prenez un personnage à la fois pendant environ cinq minutes. Son joueur raconte un moment de sa vie, et vous jouez les gens qu’il rencontre.
        </p>

        <BookHeading>Le monde sous la lune fendue</BookHeading>
        <p>
          Racontez ceci si le Pylône a été détruit. Le Domaine aldmeri, le royaume des Hauts-Elfes, a perdu son colosse et une grande partie du pouvoir de ses mages. La guerre s’est donc éteinte faute de moyens. Masser porte une longue cicatrice bleue. Les pêcheurs ne se fient plus à leurs tables de marées, et dans les temples, les guérisseurs réapprennent à se servir des plantes. En jeu, toute magie coûte le double pendant les années qui suivent.
        </p>
        <p>
          Presque partout, on remercie les personnages. Dans les ports noyés par la mer, on leur demande aussi s’ils savaient ce qui allait arriver. Nommez l’un de ces ports, et nommez également l’endroit que chaque joueur a réussi à protéger, parce qu’il existe encore grâce à lui.
        </p>

        <BookHeading>Un point bleu dans la nuit</BookHeading>
        <p>
          Racontez cela si le Pylône a été reconfiguré. Sans son colosse, le Domaine aldmeri, le royaume des Hauts-Elfes, a dû accepter une trêve. Il est humilié, mais son armée est encore intacte. Les paysans trouvent des engrenages dans leurs champs et ils en trouveront pendant un siècle. Par nuit claire, on voit un point bleu sur Masser. C’est la lumière du Pylône, et les enfants lui ont donné le nom de la personne qui le garde.
        </p>
        <p>
          À la Cité impériale, on se dispute déjà à son sujet. La légate Serena voulait qu’on détruise cette machine. Puisqu’elle est toujours debout, elle voudrait maintenant installer des soldats là-haut pour la protéger. Son assistant <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> préférerait que personne n’en parle. Celui qui est assis dans le siège a sûrement un avis, et l’un des personnages devra le leur rappeler.
        </p>

        <BookHeading>Quelqu’un frappe à la porte</BookHeading>
        <p>
          Pour aider un joueur à démarrer, demandez-lui où se trouve son personnage quand il lève les yeux vers Masser. Il fait partie des rares personnes qui savent comment on va sur les lunes, alors demandez-lui aussi s’il en a parlé. Relisez ce qu’il avait répondu à l’archimage Vaelion, qui a pu lui offrir une autre vie au scénario 14, et ce qu’il avait avoué au greffier fantôme de la bibliothèque, au scénario 11. Ce greffier lui avait demandé ce qu’il était venu réparer, et son joueur peut dire maintenant s’il y est arrivé. Choisissez ensuite dans vos notes quelqu’un que ce personnage a aidé, trahi ou simplement aimé, et faites-le frapper à la porte.
        </p>
        <p>
          Les parties suivantes proposent des visiteurs. Prenez-en un par joueur, deux au maximum, et ne faites venir que des gens que le groupe a vraiment rencontrés et qui sont encore en vie. Ils viennent tous dire ou demander quelque chose de précis.
        </p>
      </BookSection>

      <BookSection title="Les visiteurs du soir">
        <BookHeading>Les anciens de Brisegrès</BookHeading>
        <p>
          La sergente Dalia vient avec le vieux registre du fort sous le bras. C’est là qu’étaient écrits le nom de chaque prisonnier et le motif de son arrestation. Avant le départ pour la lune, elle avait demandé à un personnage à qui il faudrait écrire s’ils ne revenaient pas. Elle lui rend cette lettre, qu’elle n’a pas eu à envoyer. Puis elle ouvre le registre à la page de son nom et lui tend la plume, pour qu’il corrige lui-même la ligne. Si Dalia est morte, le caporal Tarn, qui gardait la porte du bastion à sa place, apporte la lettre et le registre.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> est la contrebandière khajiite qui occupait la cellule d’en face, la nuit de l’évasion, et qui gardait une copie de la feuille menant à l’Airain creux. Elle vient rendre un petit objet qu’elle avait volé à un personnage avant de le quitter, au tout début de leur fuite. « S’rifa allait vous le dire, explique-t-elle, très gênée. Et puis vous êtes partis sauver le monde, et ce n’était plus le moment. »
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> avait volé le dossier secret du Thalmor, et toute l’histoire a commencé à cause de lui. S’il a été sauvé, il vient rechercher sa moitié du bâtonnet d’os, le signe de reconnaissance qu’il leur avait confié pour trouver son ami en ville, et il reste dîner. S’il a été emmené à Alinor, une lettre arrive avec la liste des prisonniers libérés à la fin de la guerre. Son nom y est. Pendant tous ces mois, il n’a jamais dit chez qui il avait envoyé le groupe. S’il est mort au scénario 1, passez cette visite.
        </p>
        <p>
          Joss est le fils de Mara-Lys, l’aubergiste qui les avait cachés à Puits-Maigre au lendemain de l’évasion. Il apporte une lettre du village. Si l’on s’était battu sur la place au scénario 3, ou si le guetteur Keld avait sonné la cloche, le Thalmor est revenu se venger pendant l’hiver. Les tours de garde de Keld et les lances du forgeron Hadring ont suffi à le repousser. Sinon, la lettre donne des nouvelles de chacun et demande quand ils repasseront.
        </p>

        <BookHeading>Les amis rencontrés en chemin</BookHeading>
        <p>
          Nilo est le petit garçon d’Anvil qui comptait les bateaux le matin de la bataille, au scénario 9. Il sait maintenant compter jusqu’à mille. Il vient avec Odalie, la grand-mère qui l’élève, ou avec Dalia, qui s’occupe de lui, si sa grand-mère est morte dans l’incendie de la halle. Si Dalia est morte aussi, une voisine l’accompagne. Si le groupe a détruit le Pylône sans protéger Anvil, la mer a pris leur maison et ils vivent chez des cousins, sur la colline. Nilo veut entendre la fin de l’histoire de l’évasion. Laissez un joueur la lui raconter, car c’est une très bonne dernière visite.
        </p>
        <p>
          Cassian Vel est le mercenaire que le Thalmor avait envoyé contre eux à la sortie de l’Airain creux. S’il est devenu leur allié, il a ouvert une auberge avec Tomas et Linneve, son archer et sa mage. Il refuse qu’un personnage paie sa chambre, et il finit par demander s’ils lui en veulent encore pour cette nuit-là.
        </p>
        <p>
          Les compagnons du voyage sur la lune peuvent venir eux aussi, s’ils en sont rentrés. Irius a passé l’année à l’hospice auprès de sa sœur. Il aide à soigner sans magie si le Pylône a été détruit. Sinon, il apporte ses calculs pour le prochain départ. Helvion, l’artificier, a dessiné un nouveau vaisseau et cherche quelqu’un d’assez honnête pour lui dire ce qui n’y va pas. Pendant la traversée, un personnage a peut-être promis à Vedran d’écrire l’histoire vraie de ce voyage. Dans ce cas, la fille de l’envoyé vient chercher le récit, et elle veut le lire à côté de la version officielle des anciens.
        </p>

        <BookHeading>Les puissants réclament des comptes</BookHeading>
        <p>
          Au scénario 8, plusieurs personnes puissantes avaient aidé le groupe en échange d’une promesse. Au scénario 10, ou à bord du vaisseau, elles ont aussi dit ce qu’elles attendaient du Pylône. Serena et Silene voulaient qu’on le détruise. Calara voulait qu’on le garde, et Vedran réclamait les restes du colosse pour son pays. Au moins l’une d’elles a donc été déçue.
        </p>
        <p>
          Si le groupe avait été franc avec cette personne, elle vient en discuter et finit par rester boire quelque chose. Si le groupe lui avait menti, elle est en colère, et elle a déjà raconté ce mensonge à d’autres. Si elle est morte ou restée sur Masser, quelqu’un vient à sa place.
        </p>
        <RuleBox title="Les accords de la Cité impériale" label="Aide-mémoire">
          <p>
            Ne reprenez que les accords qui ont été conclus et qui n’ont pas été rompus.
          </p>
          <p>
            Serena avait demandé un rapport chaque semaine. Caeso a compté ceux qui manquent, et il a apporté du papier. Si le groupe a protégé une déserteuse de la Légion au scénario 10, Serena vient elle-même demander pourquoi on ne lui a rien dit.
          </p>
          <p>
            Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> avait pris la tablette dwemer, ou à défaut le journal, et il exigeait le secret. Il rend l’objet si l’affaire est restée secrète jusqu’au départ du vaisseau. Sinon, il nie l’avoir jamais reçu. Un personnage peut aussi lui parler d’Ammar, qu’il avait fait enfermer à Brisegrès pour étouffer le dossier.
          </p>
          <p>
            Calara envoie Aude, Corvus et Tibère, ses apprentis, qui demandent une place sur le prochain chantier. Ils ont apporté son règlement de sécurité, avec un signet à chaque page que le groupe n’a pas respectée. Si le groupe avait faussé l’essai qu’elle menait sur le fragment, au scénario 8, personne ne vient.
          </p>
          <p>
            Silene avait interdit qu’on écrive son nom, parce qu’une simple lettre avait fait tuer un de ses amis. Si un personnage l’a écrit quelque part, elle vient chercher le papier. Sinon, elle vient quand même vérifier et elle reste dîner. Si elle est morte, un inconnu sans nom demande à quel endroit elle est enterrée.
          </p>
          <p>
            Vedran avait reçu une copie du journal dwemer. Sa Maison a construit une machine d’après ces pages. S’il manquait des pages, la machine ne marche pas comme prévu, et un ancien de sa famille voudrait savoir pourquoi.
          </p>
        </RuleBox>
        <p>
          Il reste Tullus Adrio, un greffier du palais, si le groupe l’avait démasqué au scénario 8. Il vendait des noms à l’ennemi pour payer les remèdes de son petit garçon, malade des poumons, et le groupe a pu lui promettre de protéger l’enfant. Si quelqu’un a tenu cette promesse, le garçon ouvre la porte en courant et il n’est même pas essoufflé. Si on l’a oubliée, c’est le père qui ouvre. Il est seul et il ne les fait pas entrer.
        </p>

        <BookHeading>Les ennemis d’hier à la porte</BookHeading>
        <p>
          Si le groupe a ramené Larethil, elle vient trouver un personnage avec ses deux sœurs. Elle veut raconter devant un tribunal ce qu’elle a fait à Fort Brisegrès, où elle avait l’ordre de ne laisser aucun survivant. Si l’archimage Vaelion a été ramené vivant, c’est à son procès qu’elle veut parler. Elle demande qu’on l’accompagne, parce que les seuls témoins de cette nuit sont les anciens prisonniers.
        </p>
        <p>
          L’agent <Pnj slug="agent-vaelor">Vaelor</Pnj> est l’homme du Thalmor qui les a fait suivre pendant des semaines. S’il est encore libre, il n’a plus de maître. Il envoie une feuille blanche avec une simple adresse. Si un personnage s’y rend, l’agent Vaelor lui propose ses services et lui offre le carnet où il avait noté tous leurs déplacements.
        </p>
        <p>
          <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj> avait saboté le vaisseau pendant sa construction. S’il s’est enfui ou si personne ne l’a découvert à temps, il a repris un métier de fonctionnaire sous un autre nom. Un personnage venu chercher un papier entend une voix aimable rassurer une vieille dame dans le bureau voisin, et il la reconnaît. À lui de décider ce qu’il en fait.
        </p>
        <p>
          Deux autres conviennent aux tables qui veulent sourire un peu. Syllandil, l’inquisiteur cultivé qui achetait des savants à l’acte II, écrit une histoire de la guerre et demande très poliment à un personnage de relire son chapitre. Elyndor, l’espion qui fouillait la salle des casiers de Brisegrès, joue dans une troupe de théâtre. Il reconnaît le groupe dans la salle et il en oublie son texte.
        </p>
        <p>
          Enfin, un personnage a peut-être donné son nom au kynreeve, l’officier daedra qui voulait marquer le vaisseau au scénario 12. En échange, l’officier était reparti sans rien graver, et il avait prévenu qu’il réclamerait un service. Il frappe à la porte un soir, et le joueur imagine lui-même ce qu’il demande. Si la marque avait été gravée et jamais effacée, elle se remet à briller une nuit sur l’épave ou dans le hangar de l’Espoir.
        </p>

        <BookHeading>La berceuse des filles du forgeron</BookHeading>
        <p>
          Le groupe a pu promettre à Jazhira, le fantôme de Masser, de chercher ce qu’étaient devenus les siens. Une partie de son expédition avait pris l’unique navire pour aller chercher du grain, avec les deux filles du forgeron à bord, et n’était jamais revenue. Un personnage qui tient cette promesse voyage jusqu’en Elsweyr, le pays des Khajiits.
        </p>
        <p>
          Une très vieille femme y chante une berceuse que sa famille se transmet depuis toujours. Le personnage reconnaît l’air, car Jazhira le fredonnait en raccommodant ses hamacs. Les paroles parlent d’une tante restée dans la lune. « Et à la fin, il y a deux petites filles qui descendent du ciel avec du grain plein les poches, dit-elle. On n’a jamais su ce que ça voulait dire. » Les joueurs, eux, le savent. Le navire a donc atteint Nirn, et les deux petites ont vécu assez longtemps pour raconter leur histoire. Il s’est sans doute trop abîmé en arrivant pour repartir.
        </p>
        <p>
          Si le Pylône est encore debout, celui qui est dans le siège entend cette berceuse et peut la répéter à Jazhira. S’il a été détruit, laissez le joueur la chanter vers la lune fendue. Vous pouvez lui dire que quelqu’un, là-haut, connaît l’air.
        </p>
      </BookSection>

      <BookSection title="Ceux qui manquent à l’appel">
        <p>
          Certains personnages ne peuvent pas ouvrir leur porte à un visiteur, parce qu’ils sont morts, qu’ils ont oublié ou qu’ils sont restés sur la lune. Leurs joueurs ont droit à un épilogue comme les autres. Gardez ces scènes pour la fin.
        </p>
        <p>
          Le joueur d’un personnage mort choisit qui apprend la nouvelle, et il joue cette personne. Un autre personnage vient la lui annoncer. Faites la même chose pour Vedran s’il est mort au scénario 13. Il avait lancé sa bague de famille vers le groupe pour qu’on la rapporte aux siens. En Morrowind, c’est sa fille qui ouvre, et elle demande si son père a eu peur.
        </p>
        <p>
          Celui qui a perdu son ancre joue la scène avec un autre joueur, qui incarne la personne oubliée ou un habitant du lieu oublié. Cette personne le reconnaît dans la rue, elle lui prend les mains et lui demande où il était passé. Lui reste poli, il cherche, et il ne trouve pas. Laissez un compagnon s’approcher et lui expliquer qui elle est, si quelqu’un veut le faire.
        </p>

        <BookHeading>Des pas dans le puits</BookHeading>
        <p>
          S’il y a un gardien sur Masser, terminez par lui. Un an a passé. Il a gravé un trait par jour sur l’accoudoir, à la suite de ceux de Jazhira, et il connaît par cœur l’heure où l’on allume les lampes à Anvil. Décrivez aussi les cadeaux que les autres lui avaient laissés, et ce qu’il en a fait.
        </p>
        <p>
          Ce jour-là, il entend des pas dans le puits. Quelqu’un a refait le voyage pour venir le voir, ou pour le remplacer. Demandez à la table qui descend. Si l’Espoir n’est jamais revenu de Masser ou s’il ne vole plus, l’Empire a mis l’année à construire un autre navire, plus petit. Ne reprenez la parole que lorsque les joueurs auront fini.
        </p>
        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant qu’on peut quitter Nirn. L’Empire ressort les archives des Mananautes, ses anciens explorateurs du ciel. Les Hauts-Elfes d’Alinor redessinent leurs Oiseaux du soleil, et des Khajiits réclament le droit d’aller en pèlerinage sur leurs propres lunes. Au Marais noir, les Argoniens, le peuple reptile, font pousser un arbre en forme de coque de navire. Vos joueurs pourraient reprendre l’histoire le jour où il faudra relever le gardien de Masser, ou quand quelqu’un voudra réparer la lune fendue.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Il pleut sur Fort Brisegrès">
        <p>
          La campagne avait commencé par une nuit de pluie, dans les cachots de Fort Brisegrès. Six cellules donnaient sur un couloir éclairé par une seule torche, quand le gardien pensait à l’accrocher. La dernière image revient au même endroit, bien des années plus tard, et montre ce que le choix du groupe a changé.
        </p>
        <p>
          Le vieux gardien est Quintus Arle, si les personnages l’ont sauvé de l’incendie au scénario 1. C’était le jeune légionnaire coincé sous une poutre, qui leur descendait l’eau le mardi. Dites alors qu’il boite. S’il est mort ou si le groupe ne l’a jamais croisé, c’est un gardien sans nom qui a appris l’histoire des anciens.
        </p>
        <p>
          Lisez le premier texte, puis celui qui correspond à la fin de votre table. Remplacez les mots entre crochets par les noms des personnages.
        </p>
        <ALire>
          <p>
            Il pleut sur le col, entre Cyrodiil et Lenclume. Le fort avait brûlé et on a fini par le reconstruire, sauf un mur où l’on voit encore des pierres noires. Un vieux gardien fait traverser la cour à une prisonnière arrivée le matin même. À mi-chemin, les nuages s’ouvrent et la lune rouge apparaît au-dessus des remparts. La jeune femme s’arrête pour la regarder.
          </p>
          <p>
            « Quand ma mère était petite, elle n’était pas comme ça, dit-elle. Qu’est-ce qui lui est arrivé ? »
          </p>
          <p>
            « Des gens d’ici, répond le gardien. Venez, vous allez prendre froid. » Il la conduit au sous-sol, dans un couloir où il y a trois cellules de chaque côté. Il lui montre les portes l’une après l’autre. « Là, il y avait [nom]. Et en face, [nom]. Ils ne se connaissaient pas. Ils sont sortis la nuit de l’incendie, et il pleuvait comme ce soir. »
          </p>
        </ALire>

        <BookHeading>Une histoire pour la prisonnière</BookHeading>
        <p>Lisez cette suite si le Pylône a été détruit, tout de suite ou quelques jours plus tard.</p>
        <ALire>
          <p>
            « C’est eux qui l’ont fendue ? » demande-t-elle.
          </p>
          <p>
            « C’est eux. Il y avait un colosse qui écrasait tout, et c’était le seul moyen de l’arrêter. Ça a coûté cher à beaucoup de monde. Mon frère vivait dans un port, et il ne leur a jamais pardonné. Moi, je me dis que sans eux je ne serais pas là pour en parler. »
          </p>
          <p>
            Il accroche la torche près de l’escalier. D’habitude il la remporte. Ce soir, il la laisse allumée et il s’assoit sur la dernière marche. « Vous voulez que je vous raconte ? On a toute la nuit. »
          </p>
        </ALire>

        <BookHeading>Un signe vers la lune</BookHeading>
        <p>Lisez cette suite si le Pylône a été reconfiguré, avec ou sans promesse de relève.</p>
        <ALire>
          <p>
            « Et le point bleu, sur la lune ? » demande-t-elle.
          </p>
          <p>
            « C’est là qu’il y a quelqu’un. La première personne qui s’y est assise s’appelait [nom du gardien de Masser]. Il y avait un colosse qui écrasait tout, et il reviendrait si la place restait vide. Alors il y a toujours quelqu’un. On dit que de là-haut, on nous voit. »
          </p>
          <p>
            Il accroche la torche près de l’escalier. D’habitude il la remporte. Ce soir, il la laisse allumée. La jeune femme pose les mains sur la grille et lève la tête, même si on ne voit plus la lune d’ici. Elle fait un petit signe de la main, au cas où.
          </p>
        </ALire>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Lisez seulement ce texte si l’aube est venue sans que personne choisisse, ou si l’archimage Vaelion a obtenu le siège. Il remplace les précédents, y compris le premier. L’homme ou la femme sous le rocher est un personnage de votre choix. Si l’aube est venue sans réponse, il est redescendu de Masser dans un monde défait, ou il n’a jamais quitté Nirn. Si l’archimage Vaelion a gagné, il s’est réveillé dans l’autre histoire, et il est le seul du groupe à se rappeler les autres.
        </p>
        <ALire>
          <p>
            Il pleut sur un col, entre deux pays dont plus personne ne connaît les noms. On ne trouve à cet endroit ni fort ni mur noirci, et aucune route n’y monte. L’eau court entre les pierres et descend vers la vallée.
          </p>
          <p>
            Quelqu’un est assis là, sous un rocher, et regarde la lune rouge. Il se rappelle un couloir, une torche et des mains posées sur une grille en face de la sienne. Dans la vallée, plus personne ne sait de quoi il parle. Il se lève et il se met en marche pour retrouver les autres.
          </p>
        </ALire>
        <p>
          Laissez passer un moment avant de parler. Votre campagne est terminée.
        </p>
      </BookSection>

      <BookSection title="Ce que la campagne laisse derrière elle">
        <p>
          Cette liste vous servira pendant la pause, juste avant les épilogues. Gardez les lignes qui correspondent à votre partie et choisissez les visiteurs de chaque joueur en conséquence. Si vous comptez reprendre un jour ces personnages, chacun gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu, et un +1 de plus parce que l’acte se termine.
        </p>
        <Bilan
          titre="Les derniers choix et leurs conséquences"
          lignes={[
            {
              fait: 'Le groupe a détruit le Pylône.',
              change: 'Le colosse est brisé pour toujours et personne ne pourra le relever. Les lunes sont déréglées, des ports sont noyés et toute magie coûte le double pendant des années.',
              quand: 'Un an plus tard'
            },
            {
              fait: 'Le groupe a reconfiguré le Pylône.',
              change: 'Le colosse est en morceaux tant qu’une personne reste assise sur Masser. Il faudra la remplacer avant sa mort, et empêcher qu’on lui prenne sa place.',
              quand: 'Un an plus tard et bien après'
            },
            {
              fait: 'Une relève a été promise à la personne qui reste.',
              change: 'Le groupe doit garder un vaisseau en état, ce qui donne à l’Empire un chemin vers les lunes. Si personne ne revient, la promesse est rompue et le gardien le voit de là-haut.',
              quand: 'Des pas dans le puits'
            },
            {
              fait: 'La destruction a été retardée de quelques jours.',
              change: 'Les habitants des ports ont été évacués à temps. La personne qui a tenu le siège a perdu son ancre ou sa mémoire, et le reste du prix a été payé quand même.',
              quand: 'Un an plus tard'
            },
            {
              fait: 'L’archimage Vaelion a pris le siège, ou l’aube est venue sans décision.',
              change: 'Le colosse repart et le monde que les joueurs connaissaient disparaît. Il n’y a pas d’épilogue, mais une autre campagne peut commencer.',
              quand: 'Dernière image'
            },
            {
              fait: 'Un personnage a réussi son dernier test.',
              change: 'Il a protégé un endroit de Nirn ou laissé un cadeau au gardien. Montrez cet endroit ou cet objet au moins une fois.',
              quand: 'Épilogues'
            },
            {
              fait: 'Un personnage a perdu son ancre.',
              change: 'Il ne reconnaît plus le lieu ou la personne qui le rattachait à la maison. Un autre joueur incarne ce qu’il a oublié.',
              quand: 'Épilogues'
            },
            {
              fait: 'Le groupe a ramené Larethil.',
              change: 'La femme qui a attaqué Fort Brisegrès veut témoigner devant un tribunal et demande aux anciens prisonniers de l’accompagner.',
              quand: 'Épilogues'
            },
            {
              fait: 'Le groupe avait promis à Jazhira de chercher les siens.',
              change: 'En Elsweyr, une berceuse prouve que les filles du forgeron sont arrivées vivantes sur Nirn.',
              quand: 'Épilogues'
            },
            {
              fait: 'Le groupe avait menti à un allié sur le sort du Pylône.',
              change: 'Cet allié l’a appris. Il est en colère et il a raconté le mensonge à d’autres avant de venir.',
              quand: 'Épilogues'
            },
            {
              fait: 'Quintus Arle avait été sauvé de l’incendie du fort.',
              change: 'C’est lui, devenu vieux, qui raconte l’histoire des personnages dans leur ancien couloir.',
              quand: 'Dernière image'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
