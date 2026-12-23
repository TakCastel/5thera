import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Intrigues à la Tour d’Or Blanc' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire. Ils rapportent de l’Airain creux, la ruine
          explorée au scénario 6, les plans d’un vaisseau volant dessiné par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Ce vaisseau devait emmener son équipage jusqu’à Masser, la grande lune rouge. Les personnages veulent le
          construire, parce que le Thalmor cherche lui aussi à atteindre cette lune. Le Thalmor est le gouvernement des
          Hauts-Elfes, l’ennemi de l’Empire, et il poursuit le groupe depuis le premier scénario.
        </p>
        <p>
          Seulement, les personnages n’ont ni argent ni ouvriers. Cinq puissants de la capitale proposent de les aider, et chacun
          veut quelque chose en échange. Le groupe a deux jours pour les rencontrer. Le matin suivant, le Conseil des Anciens, qui gouverne l’Empire avec l’empereur, votera pour décider s’il confisque leurs trouvailles, et seul un allié puissant peut l’en empêcher. À la fin de la séance, le groupe
          s’installe dans une forteresse où l’on construira le navire, puis il part pour le port d’Anvil chercher la pierre qui le
          fera voler.
        </p>
        <p>
          Le choix des joueurs tient en une phrase : chaque allié de plus apporte une aide pour la suite, mais il ajoute une
          promesse à tenir, et certaines de ces promesses se contredisent.
        </p>
      </BookSection>

      <BookSection title="Un secret connu de tout le palais">
        <p>
          À la fin de l’acte II, le contact du groupe en ville leur a dit que seules deux assemblées de mages sauraient lire ces
          plans, le Synode et le Collège des Murmures. Toutes deux ont leur siège à la capitale. Il leur a fallu trois semaines
          de route pour y venir, et l’on est maintenant au milieu de l’automne. Juste après leur départ, ce contact a écrit aux deux assemblées pour annoncer leur visite. Il croyait bien faire. Mais à la Cité impériale, le Conseil fait ouvrir ce genre
          de courrier, et en quelques jours tout le palais a su que des inconnus arrivaient avec des plans dwemers. Voilà
          pourquoi cinq personnes attendent le groupe avant même qu’il ait passé la porte.
        </p>
        <p>
          Les personnages ignorent ce que le Thalmor veut faire sur Masser, et personne au palais ne le sait non plus. On sait
          seulement ce qu’il a fait pour en trouver la route. Il a massacré la garnison de Fort Brisegrès, il a envoyé des bergers
          mourir dans les pièges de l’Airain creux, puis il a payé des mercenaires pour prendre les plans au groupe. Une chose
          pour laquelle on tue autant doit avoir une grande valeur, et aucun des cinq puissants ne veut que le Thalmor soit seul
          là-haut. C’est la raison qu’ils ont en commun. Les autres raisons leur sont propres, et vous les découvrirez en leur
          rendant visite.
        </p>
        <p>
          C’est un scénario de discussions, où l’on ne se bat presque pas. Les joueurs qui aiment moins parler auront un espion à
          démasquer dans les bureaux du palais, une expérience de magie dangereuse chez les mages du Synode et une forteresse à
          inventer.
        </p>
      </BookSection>

      <BookSection title="Les preuves au fond du sac">
        <p>
          Avant de commencer, demandez aux joueurs ce que leurs personnages ont encore dans leurs sacs. Ces objets viennent des
          deux premiers actes, et ils vont servir de preuves pendant les négociations. Chaque preuve montrée à la bonne personne
          donne +2 au test qui permet de conclure un accord avec elle. Un service rendu à l’acte II donne aussi +2 quand la
          personne en a entendu parler. Le total ne dépasse jamais +4.
        </p>
        <p>
          La tablette est la plaque de métal où sont gravés les plans du vaisseau et la route de Masser. Elle
          intéresse le conseiller Daro. Le fragment d’éthérium, un petit cristal bleu chargé d’énergie,
          intéresse la magistère Calara. Le journal des ingénieurs dwemers intéresse l’envoyé Vedran. Le groupe
          possède toujours ce journal, même s’il a perdu tout le reste.
        </p>
        <p>
          Les feuilles du dossier volé au Thalmor, au scénario 1, intéressent les deux femmes qui le combattent,
          la légate Serena et l’espionne Silene. C’est aussi le cas de l’ordre de <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Ce capitaine de
          mercenaires avait attaqué le groupe au scénario 7, et la lettre qu’il portait lui commandait de tuer tous les témoins. Même déchirée, elle compte.
        </p>
        <p>
          Il reste une dernière preuve possible. C’est la lettre que le groupe a pu trouver au scénario 1 à Fort Brisegrès, la prison dont il s’est évadé, dans le bureau du capitaine Varo qui commandait les lieux. Elle ordonnait à Varo de cacher un prisonnier, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, l’homme qui
          avait volé le dossier au Thalmor pour l’apporter à l’Empire. Elle est signée du conseiller Daro. Elle donne donc +2 face
          à lui, parce qu’il a très envie de la récupérer. Elle donne aussi +2 face à Serena, à qui le Conseil avait caché toute
          l’affaire. Elle sert une seule fois avec chacun des deux.
        </p>
        <p>
          Pour les services rendus, voici ceux dont on a entendu parler à la capitale. Serena sait qu’un hameau a été débarrassé
          de ses pillards au scénario 5. Silene sait que la voleuse Kesta Rook a été mise à l’abri du Thalmor, ou qu’elle s’est
          retournée contre lui. Daro a entendu l’histoire du berger ramené vivant de la ruine, et il la trouve très belle. Quant
          à Calara, elle sera touchée si un personnage a compris les plans dans l’atelier de l’Airain creux et sait les lui
          expliquer.
        </p>

        <BookHeading>Le conseil d’un ami lointain</BookHeading>
        <p>
          Une lettre attend le groupe à la porte de la ville. Elle vient de la personne qui l’a guidé pendant l’acte
          II, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, l’archiviste de Haltevoie,
          ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, le courtier de Sentinelle. Si cette personne a été arrêtée au
          scénario 4, la lettre est de la main de la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj>, qui a pris sa
          place. Elle s’excuse d’abord d’avoir écrit aux deux assemblées, car elle vient d’apprendre que son courrier avait été
          lu. Elle donne ensuite un conseil. Des acheteurs proposent des fortunes à ceux qui possèdent des objets dwemers et leur
          font signer un papier qui en cède la propriété. Que le groupe rencontre donc toutes les personnes intéressées avant de
          signer quoi que ce soit.
        </p>
        <p>
          Si Celinne avait recopié le dossier au scénario 4 et que le Thalmor n’a pas trouvé son double, elle le joint à sa lettre, et elle vaut l’original pour les
          bonus. Un groupe qui a perdu la tablette ou le fragment peut lui aussi continuer. Le journal suffit pour que les cinq
          puissants le reçoivent. S’il manque le fragment, rassurez les joueurs pendant la visite au palais : un douanier a vu passer sur la route d’Anvil un convoi du Thalmor qui transportait un petit cristal bleu, et ils pourront le reprendre là-bas au scénario 9.
        </p>
      </BookSection>

      <BookSection title="Au pied de la Tour d’Or Blanc">
        <p>
          La Cité impériale est bâtie sur une île, au milieu du lac Rumare. On y entre par un long pont de pierre, à l’ouest. Le
          groupe arrive dans l’après-midi. Le Conseil voulait voter tout de suite la confiscation de ses trouvailles, mais une générale de la Légion a obtenu deux jours de délai, que les personnages pourront passer à se chercher un protecteur. Ces deux jours ne commenceront que le lendemain matin.
        </p>
        <ALire>
          <p>
            Vous voyez la Tour d’Or Blanc depuis hier. Elle se dresse au centre de l’île, si haute que les nuages passent derrière
            elle, et la ville tout entière est serrée autour de son pied. Vous traversez le pont au pas, coincés entre une
            charrette de choux et une famille qui se dispute. Sous les arches, des barques attendent leur tour pour décharger. À
            la porte, un garde sort une feuille de sa manche. Il la lit en vous regardant l’un après l’autre, puis il la range et vous fait signe d’entrer sans vous avoir demandé vos noms.
          </p>
          <p>
            De l’autre côté des remparts, la foule se disperse dans les rues et vous pouvez enfin respirer. Un homme d’une
            quarantaine d’années se tient au pied d’une colonne, à l’abri du vent. Il est mince et bien rasé, dans un uniforme
            gris un peu usé aux coudes. Il vous compte à voix basse, il recompte, puis il s’avance avec une enveloppe à la main. «
            Bonjour, dit-il. Vous avez fait bonne route ? Je suis désolé de vous tomber dessus comme ça. C’est une convocation, et
            elle est pour vous. »
          </p>
        </ALire>
        <p>
          La feuille du garde porte la description des personnages. Le conseiller Daro la lui a remise, et vous saurez comment il l’a obtenue quand le groupe ira le voir. L’homme en gris s’appelle <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>. Il est l’assistant de la légate Serena Aquilios,
          c’est-à-dire d’une générale de la Légion, l’armée de l’Empire. La convocation accuse les personnages de détenir des «
          reliques illégales », autrement dit leurs trouvailles dwemers, et leur demande de venir s’expliquer au palais. Caeso n’a
          rien contre eux, et il est même curieux de les entendre. Comme ils ont trois semaines de route dans les jambes, il leur
          laisse une heure pour poser leurs bagages.
        </p>
        <p>
          Les joueurs choisissent ce qu’ils font de cette heure. Ils peuvent suivre Caeso tout de suite, avec
          leurs trouvailles sur le dos. Il y voit une marque de confiance, et le premier test qu’ils feront face à lui gagne +2.
          Ils peuvent aussi aller cacher leurs objets les plus précieux avant qu’on les interroge. S’ils ne se présentent pas au palais, Caeso vient leur poser ses questions le soir même à l’auberge, puis il leur conseille de le suivre chez la légate, parce que le Conseil votera avec ou sans eux.
        </p>

        <BookHeading>Une cave au bord du lac</BookHeading>
        <p>
          Le meilleur endroit pour cacher quelque chose est le Front de mer, le quartier des quais. Il se trouve hors des
          remparts, au sud-ouest, derrière une petite porte et un escalier. On y loue des caves à la semaine sans poser de
          questions.
        </p>
        <p>
          Mais une femme élégante aux gants fins suit les personnages depuis la porte de la ville. C’est une espionne du Thalmor,
          et il ne faut pas la confondre avec Silene Noct, l’espionne de l’Empire que le groupe rencontrera plus tard dans ce même
          quartier. Un test de Perception DD 13 permet de la remarquer. On peut alors la semer dans les ruelles, ou la suivre à son tour. Dans ce cas, on la verra le soir même recevoir une enveloppe d’un employé du palais qui vend des renseignements au Thalmor. Son histoire est racontée plus loin, dans « Le greffier qui vendait des noms ».
        </p>
        <p>
          Si personne ne la remarque, elle repère la cave et y entre au cours de la deuxième nuit, celle qui sépare les deux jours de délai. Rien ne manque au matin, car son chef lui a interdit de voler. Il s’agit de Vaelor, l’agent du Thalmor qui cherchait déjà le groupe à l’acte II. Il veut que le groupe construise son vaisseau et le conduise ainsi jusqu’au chantier. En revanche, l’espionne a recopié tous les papiers. Si la tablette se trouvait là, le Thalmor connaît désormais la
          route de Masser, et le groupe le paiera au scénario 14 : le chef de l’expédition ennemie, l’archimage Vaelion Sul, agira le premier quand ils s’affronteront sur la lune.
        </p>

        <BookHeading>La dette de S’rifa</BookHeading>
        <p>
          Au scénario 2 ou 3, <Pnj slug="srifa">S’rifa</Pnj> a pu aider les personnages contre une faveur à rendre plus tard.
          Cette contrebandière khajiite, une femme-chat au pelage gris, s’était évadée de Fort Brisegrès avec eux. Si la dette
          existe toujours, elle vient la réclamer aujourd’hui. Elle fait passer ses marchandises par le lac, et les gens des
          quais lui ont annoncé leur arrivée. Elle les attend devant les caves. S’ils ont préféré suivre Caeso, elle les rejoint
          le soir devant leur auberge.
        </p>
        <p>
          « Il existe une feuille avec le nom de S’rifa dessus, explique-t-elle. On l’a écrite le jour où on l’a arrêtée. Tant qu’elle
          existe, n’importe quel soldat peut la remettre en cage. Tous les papiers de Fort Brisegrès sont chez le monsieur poli en gris, celui qui vous attendait à la porte de la ville. S’rifa vous a aidés quand vous n’aviez rien. Alors vous allez dans le bureau de ce monsieur, vous trouvez
          la feuille et vous la brûlez. Après, vous ne lui devez plus rien. »
        </p>
        <p>
          Cela ne prend pas de temps, puisque Caeso, le monsieur poli, reçoit les personnages dans son bureau ce soir. S’ils ne voient S’rifa qu’après cet entretien, ils pourront y repasser lors d’une visite au palais. Ils peuvent y voler
          la feuille avec un test de Vol à la tire DD 13. Ils peuvent aussi la demander à Caeso, qui la donnera s’ils lui ont parlé
          franchement. S’ils refusent, S’rifa se rembourse autrement : elle vend l’adresse de leur cave à une dame aux gants fins, sans savoir pour qui celle-ci travaille, et les papiers cachés sont recopiés comme on vient de le dire. S’ils n’ont pas loué de cave, elle vend celle de leur auberge, et l’espionne fouille leur chambre à la place.
        </p>

        <BookHeading>Trois questions dans l’antichambre</BookHeading>
        <p>
          Une heure plus tard, Caeso reçoit les personnages au palais, dans la petite pièce du rez-de-chaussée qui lui sert de bureau. Avant de les
          conduire à la légate, il veut savoir s’ils sont honnêtes. Il les fait donc entrer un par un et compare leurs réponses.
          Jouez-le de la même façon. Prenez chaque joueur à part pendant une minute et posez à tous les mêmes questions : où
          avez-vous trouvé ces objets, qui est au courant, et qui vous a suivis jusqu’ici ?
        </p>
        <p>
          Un gros dossier est posé sur son bureau, et les joueurs reconnaîtront le nom écrit dessus. C’est celui de Fort Brisegrès,
          la prison d’où ils se sont évadés. Caeso sait donc qui ils sont. Si la sergente Dalia les avait inscrits parmi les morts,
          au scénario 1, leur page porte la mention « mort dans l’incendie ». Sinon, elle porte le mot « évadé ».
        </p>
        <p>
          « J’ai lu votre page dans le registre de la prison, dit-il en glissant le dossier sous une pile. Je n’en parlerai à personne tant que quelqu’un d’important répond de vous. Alors aidez-moi un peu, s’il vous plaît. La légate lira tout ce que je note. Si vous avez caché quelque
          chose en ville, il vaut mieux qu’elle l’apprenne ce soir par moi que demain par un garde. »
        </p>
        <p>
          Si les personnages se sont entendus sur un mensonge, faites un test de Discours DD 12 pour tout le groupe. En cas
          d’échec, Caeso devine qu’on lui cache quelque chose et le dit à la légate. Si l’un d’eux lui avoue la vérité, Caeso se
          met à lui faire confiance. Il revient le voir le soir même pour lui confier ce qui l’empêche de dormir : quelqu’un, dans
          ces bureaux, vend des renseignements au Thalmor, et il ne sait plus à quel collègue en parler. Il a raison, et vous
          trouverez le coupable plus loin.
        </p>
      </BookSection>

      <BookSection title="Querelle dans la salle des Sceaux">
        <p>
          Caeso conduit ensuite le groupe sous la Tour d’Or Blanc, par un escalier tout proche de son bureau. En bas se trouve la
          salle des Sceaux, une pièce ronde et sans fenêtre où l’on range les cachets officiels de l’Empire. Deux des cinq
          puissants y attendent. Cette scène sert à les présenter, à annoncer le vote et à montrer qu’ils ne sont d’accord sur
          rien.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> est debout. C’est une femme d’une cinquantaine
          d’années, large d’épaules, aux cheveux gris coupés court. Elle commande une partie des troupes de la province et se prépare depuis sa jeunesse à la prochaine guerre contre les Hauts-Elfes.
          Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> est assis. Il a vingt ans de plus qu’elle, un
          visage rond et un sourire de grand-père. Il siège au Conseil des Anciens, dont il garde les sceaux, et c’est lui qui a
          demandé la confiscation.
        </p>
        <p>« Ceux qui vous poursuivent, demande Serena, à combien de jours sont-ils derrière vous ? »</p>
        <p>
          « Laissez-les s’asseoir, dit Daro. J’aimerais surtout savoir à qui ils ont montré ces plans. Si le Conseil les met sous clé, il ne faudrait pas que des copies traînent en ville. »
        </p>
        <p>
          « Le Conseil ne met rien sous clé avant d’avoir voté, conseiller. J’ai obtenu deux jours de délai pour ces gens, et ils les auront. » Elle se tourne vers
          les personnages. « Demain et après-demain, vous êtes libres d’aller où vous voulez en ville. Le matin d’après, le Conseil décide s’il confisque vos plans et tout ce que vous avez rapporté de la ruine. Il n’osera pas le faire si quelqu’un de puissant vous protège, alors servez-vous de ces deux jours pour trouver cette personne. »
        </p>
        <p>
          Quand le groupe montre ses plans, les deux rivaux cessent de se disputer. Ils savent déjà que le Thalmor construit
          quelque chose d’énorme sur la côte d’Alinor, la capitale des Hauts-Elfes. Serena l’a appris par ses espions. Daro le sait par le dossier d’Ammar al-Rihad, le prisonnier de Fort Brisegrès, mais il se garde de le dire devant elle, puisque le Conseil lui a caché cette affaire. L’Empire n’a rien pour y répondre. « J’ignore ce qu’ils vont chercher sur cette lune, dit Serena. Mais
          ils ont tué pour en connaître le chemin. Je veux que quelqu’un y soit avant eux. »
        </p>
        <p>
          Si le groupe possède la première feuille du dossier, la liste des pièces achetées par le Thalmor, laissez les joueurs la
          relire. On y a commandé des articulations de laiton larges comme des roues de chariot. Aucun navire n’en a besoin. Le Thalmor prépare donc deux choses à la fois, un voyage vers Masser et cette machine d’Alinor, dont personne autour de la table ne connaît la nature.
        </p>

        <BookHeading>Un navire sans cœur</BookHeading>
        <p>
          Il reste une mauvaise nouvelle, et elle vient du journal des ingénieurs dwemers. Serena demande au groupe de lire à voix
          haute la page sur la mise en route du vaisseau. Expliquez-la clairement, parce que toute la fin de la séance en dépend.
        </p>
        <p>
          Il faut deux pierres d’éthérium. La première est le fragment trouvé dans l’Airain creux. Il est gros comme le pouce, et
          le journal l’appelle la clé. Il ouvre une machine qui se trouve sur Masser, sans que le journal dise laquelle, et il est bien trop petit pour faire voler un navire. La
          seconde doit être beaucoup plus grosse. On la place au centre du vaisseau pour lui donner son énergie, et le journal
          l’appelle le cœur. Les personnages ne l’ont pas. Caeso promet de passer ses nuits dans les registres des douanes, au cas
          où une pierre pareille serait entrée dans l’Empire.
        </p>
      </BookSection>

      <BookSection title="Cinq portes dans la ville blanche">
        <p>
          Le lendemain matin, les deux jours commencent. Serena et Daro ont chacun proposé au groupe de venir les voir. Pendant la
          nuit, trois autres invitations ont été glissées sous la porte de l’auberge. Elles viennent d’une magistère du Synode,
          d’un envoyé de Morrowind et d’une personne qui n’a pas signé. Les joueurs décident dans quel ordre ils vont frapper à ces
          cinq portes.
        </p>
        <RuleBox title="Quatre demi-journées avant le vote" label="Règle">
          <p>
            Dessinez quatre cases sur une feuille, à la vue des joueurs : deux matins et deux après-midi. Chaque visite à l’un des
            cinq puissants coche une case. Enquêter au palais ou déménager une cachette en coche une aussi. Il y a cinq personnes
            à voir et seulement quatre cases, donc le groupe devra renoncer à quelqu’un ou se séparer. S’il se sépare, chaque
            équipe ignore ce que l’autre est en train de promettre.
          </p>
          <p>
            À la fin d’une visite, un test de Discours DD 13 conclut l’accord. S’il est raté, le puissant signe quand même, mais il
            ajoute une condition : un surveillant au chantier, une date limite ou un service à rendre. Il la réclamera au scénario
            10. Si le groupe refuse alors de la remplir, ce puissant retirera son aide et vous cocherez une case de l’horloge du chantier. C’est une rangée de cases qui mesure le retard pris par la construction du vaisseau. Vous n’en avez pas besoin ce soir, elle servira aux scénarios 10 et 11.
          </p>
          <p>
            Chacun a aussi une ligne rouge, une chose qu’il ne pardonne pas. Si le groupe la franchit, l’accord est rompu et l’aide
            prévue disparaît. Si c’est l’allié qui prête la forteresse du groupe, on garde les murs, mais ses ouvriers s’en vont et
            vous cocherez une case de cette même horloge au début du scénario 11. Un même allié perdu n’en coûte jamais plus d’une.
          </p>
          <p>
            Quand les quatre cases sont cochées, la dernière nuit commence. Le groupe choisit parmi les gens qu’il a vus. Il peut
            toujours choisir Serena ou Daro, même sans leur avoir rendu visite, puisqu’il les a rencontrés dans la salle des
            Sceaux. Caeso leur porte alors la réponse, et le test se fait sans aucun bonus.
          </p>
        </RuleBox>

        <BookHeading>La légate au milieu des chevaux</BookHeading>
        <p>
          Serena Aquilios reçoit dans la cour des écuries, au sud du palais, pendant qu’on selle les chevaux d’une patrouille. Elle
          avait vingt ans pendant la Grande Guerre, et elle a vu les Hauts-Elfes prendre une ville que tout le monde croyait
          imprenable. Depuis, elle a peur d’être surprise une seconde fois. Elle veut donc que ce vaisseau existe et que l’armée
          sache à tout moment où il en est.
        </p>
        <p>
          « J’ai un fort vide au pied des monts Jerall, dans le nord, dit-elle. Le toit est à refaire, mais les murs sont bons. Je
          vous le donne pour y construire votre navire. Vous aurez une escorte et un laissez-passer signé de ma main. En échange, je
          veux un rapport par semaine, que vous remettrez à Caeso. »
        </p>
        <p>« Et les semaines où il ne se passe rien ? » demandera sûrement un joueur.</p>
        <p>
          « Vous écrirez qu’il ne s’est rien passé. Si je n’ai pas de courrier, j’envoie une patrouille voir si vous êtes morts. »
          Elle vérifie la sangle d’un cheval avant de continuer. « Vedran Relas, l’envoyé de Morrowind, va vous demander une copie du
          journal dwemer. Je n’ai rien contre lui. Mais si ces secrets passent la frontière, je ne saurai plus qui les possède, et je
          viendrai vous arrêter moi-même. Je préfère que vous le sachiez maintenant. »
        </p>
        <p>
          Voilà donc sa ligne rouge : aucune copie des plans ou du journal ne doit partir à l’étranger. Si Caeso a surpris un
          mensonge du groupe dans l’antichambre, elle exige deux rapports par semaine au lieu d’un.
        </p>
        <p>
          Elle a aussi une question. Le capitaine Varo, qui commandait Fort Brisegrès, est aux arrêts pour avoir perdu son fort. On a dit à Serena que c’était un simple incendie, et elle demande aux personnages ce qu’ils ont vu là-bas. Si les personnages racontent l’attaque du Thalmor, elle fait libérer Varo.
          S’ils lui montrent la lettre signée de Daro, elle la lit deux fois et comprend que le Conseil connaissait l’existence du dossier depuis le début. « Daro était assis à côté de moi dans la salle des Sceaux, dit-elle. Il m’a écoutée vous parler du Thalmor, et il ne m’a pas dit qu’il avait fait enfermer un témoin. »
        </p>

        <BookHeading>Des poires chez le conseiller Daro</BookHeading>
        <p>
          Vicentius Daro invite le groupe à finir un plat de poires dans son cabinet, au premier étage du palais. Après la Grande
          Guerre, il a vu les habitants de la capitale se révolter, et il a gardé la peur de ces émeutes. Il est persuadé que la nouvelle d’une arme secrète du Thalmor en provoquerait d’autres. C’est pour cela qu’il a demandé la confiscation, et c’est pour cela aussi qu’il peut y renoncer si le groupe lui promet le silence.
        </p>
        <p>
          « Je peux faire annuler le vote, dit-il. Je peux vous trouver de l’or, et vous ouvrir des archives que la légate n’a jamais
          lues. Pour votre chantier, il y a un vieil arsenal en ville, contre le rempart nord. En échange, confiez-moi la tablette.
          Je parle de l’original, qui dormira dans un coffre du Conseil. Vous en garderez une copie, bien sûr. Si vous ne l’avez
          plus, je prendrai le journal aux mêmes conditions. »
        </p>
        <p>
          Il pousse le plat vers ses invités. « Je vous demande surtout d’être discrets jusqu’au départ de ce navire. Si l’on
          raconte votre histoire sur les marchés, je dirai que je ne vous connais pas. Je dirai même que vous mentez, et l’on me
          croira. » C’est sa ligne rouge : l’affaire ne doit pas devenir publique avant que le vaisseau ait décollé.
        </p>
        <p>
          Les joueurs ont une bonne raison de se méfier de lui. C’est Daro qui a fait enfermer Ammar al-Rihad à Fort Brisegrès,
          parce que son dossier pouvait déclencher une guerre. Après l’attaque du fort, il a envoyé quelqu’un vérifier la liste des prisonniers, parce qu’il voulait savoir ce qu’Ammar et son dossier étaient devenus. La sergente Dalia a peut-être prévenu le groupe de cette visite, dans un billet reçu au scénario 3. Daro a ainsi obtenu la description des personnages, et le garde de la porte la portait dans sa manche. Enfin, c’est lui qui a ordonné de raconter que le fort avait brûlé par accident.
        </p>
        <p>
          Il ne ment pas si on l’interroge. « J’ai fait enfermer Ammar al-Rihad, oui. Si son dossier devenait public, nous risquions une guerre, et j’ai préféré garder un homme en prison. J’ai mal dormi, mais j’ai signé. Est-ce que vous savez s’il est vivant ? » Les joueurs lui répondent selon ce qu’Ammar est devenu dans votre partie. S’ils lui montrent la lettre adressée à Varo, il tient beaucoup à ce qu’elle ne sorte pas de la pièce, et c’est ce qui leur donne le +2 annoncé au début. La lui montrer en privé ne franchit pas sa ligne
          rouge. La lire sur une place publique la franchirait aussitôt.
        </p>

        <BookHeading>La savante aux mains brûlées</BookHeading>
        <p>
          Le Synode est la grande assemblée de mages reconnue par l’Empire. Sa déléguée,
          la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, travaille dans un atelier du quartier est que l’on
          reconnaît à sa haute cheminée. C’est une Bretonne maigre et très droite, aux cheveux blancs relevés sous un bonnet, avec
          de petites cicatrices de brûlure sur les mains et les avant-bras. Elle étudie l’éthérium depuis quarante ans et n’en a
          jamais possédé plus d’un grain. Elle voudrait comprendre ce cristal avant de mourir, sans que cela tue encore quelqu’un.
        </p>
        <p>
          « Vous l’avez transporté dans quoi ? demande-t-elle à propos du fragment. Dans un sac ? Un sac en toile ? Asseyez-vous là.
          Non, pas là, c’est mouillé. » Elle déplace elle-même le tabouret. « Je voudrais le voir réagir une fois, une seule, dans ma
          cuve. Ensuite, je vous envoie mes artificiers pour construire le vaisseau. Le Synode possède aussi une vieille tour de
          garde sur une île du lac. Personne ne s’en sert et vous pourriez vous y installer. »
        </p>
        <p>« Et sur le chantier, qui décide ? » demandera sans doute un joueur.</p>
        <p>
          « Vous. Mais on suivra mes règles de sécurité, même les pages qui vous paraîtront inutiles. J’ai perdu deux assistants dans
          un accident, et j’ai écrit ces pages après. » Elle range un outil qui était déjà à sa place. « Et je ne veux personne du
          Collège des Murmures. Ces gens prennent nos travaux, ils les utilisent en secret et ils ne nous préviennent pas du danger.
          Si l’un d’eux entre dans mon atelier ou s’approche de mes ouvriers, je rappelle tout le monde le jour même. »
        </p>
        <p>
          Sa ligne rouge vise donc le Collège des Murmures, l’assemblée rivale, à laquelle appartient Silene. Si le groupe accepte
          l’essai dans la cuve, il a lieu pendant cette visite et ne coche pas de case de plus. Il est raconté dans la partie
          suivante, « Le chant du cristal bleu ». S’il refuse l’essai, Calara ne signe rien.
        </p>

        <BookHeading>La marchande de poisson du Front de mer</BookHeading>
        <p>
          L’invitation sans signature donne rendez-vous dans une gargote bruyante du Front de mer, face aux quais. La cliente assise
          au fond ressemble à une marchande de poisson. C’est une petite femme brune d’environ trente-cinq ans, et elle commande
          pour tout le monde sans demander. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est espionne pour le Collège des
          Murmures, la seconde assemblée de mages de l’Empire. Son service est si secret que ses propres chefs nient qu’il existe.
          Depuis des mois, des gens qui ont parlé à la légate disparaissent, et elle cherche qui donne leurs noms au Thalmor.
        </p>
        <p>
          « Mangez, sinon on va nous regarder, dit-elle. Dans les bureaux de la légate, il y a quelqu’un qui vend la liste de ses
          visiteurs. J’ai écrit une fausse note, avec un rendez-vous qui n’existe pas. Vous la posez sur le bureau de Caeso, l’assistant de la légate, et vous repartez. Si le Thalmor vient à ce rendez-vous, c’est que la note a été vendue, et je saurai où chercher. »
        </p>
        <p>Un joueur demandera peut-être pourquoi on ne prévient pas Caeso.</p>
        <p>
          « Parce que c’est peut-être lui qui vend la liste. Je ne crois pas, mais je me suis déjà trompée. » Elle pousse le pain vers son voisin. « Si
          vous faites ça, je vous donne de faux papiers, des caches et une ancienne prison creusée dans la falaise, au-dessus du
          lac. C’est humide, mais personne n’y va. Seulement, vous n’écrivez mon nom nulle part. Le dernier qui l’a fait voulait me remercier dans une lettre, et le Thalmor a lu cette lettre. J’ai déménagé dans la nuit, et l’ami qui me logeait n’a pas eu le temps de
          partir. Ils l’ont tué. »
        </p>
        <p>
          Sa ligne rouge est donc très simple : son nom ne doit figurer sur aucun papier, même dans un rapport à Serena. Si le groupe a loué une cave dans le quartier et n’a pas semé l’espionne du Thalmor, Silene ajoute qu’une dame aux gants fins s’est renseignée ce matin sur les
          locataires. Les personnages qui viennent la voir le premier jour ont ainsi le temps de déménager leurs affaires, ce qui
          coche une case.
        </p>
        <p>
          Poser la note ne demande ni case ni test, à condition d’avoir une raison d’entrer dans le bureau de Caeso, par exemple
          pour lui apporter une preuve. Si Caeso s’est confié au groupe, les joueurs auront sans doute mauvaise conscience, car ils
          tendent un piège dans le dos d’un homme qui les a bien traités. Ils peuvent le mettre dans le secret. Le piège marche
          aussi bien, et Silene sera seulement vexée qu’on ait décidé sans elle. Si le groupe refuse de poser la note, elle ne passe pas d’accord avec lui, mais elle finit son repas sans lui en vouloir.
        </p>

        <BookHeading>Un géant dans la brume de Rimmen</BookHeading>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> habite le quartier des délégations étrangères, un peu au nord de
          la porte de la ville. C’est un Elfe noir, grand et sec, dont la joue gauche porte la marque d’une vieille brûlure. Il
          représente la maison Redoran, l’une des grandes familles qui gouvernent Morrowind, le pays des Elfes noirs. Les Dwemers
          vivaient là-bas, et leurs ruines y sont encore. Vedran estime donc que leur héritage appartient à son pays autant qu’à
          l’Empire.
        </p>
        <p>
          Il s’intéresse d’abord à la première feuille du dossier volé, la liste des pièces achetées par le Thalmor. Les joueurs peuvent la lui montrer ou lui raconter ce qu’elle contient. S’ils ne l’ont jamais eue, passez directement à l’histoire du bras de métal. Quand il a pris connaissance de la liste, Vedran va fermer la
          porte, puis se rassoit. « J’ai vu des pièces de cette forme sur les machines de mon pays, dit-il. Elles étaient bien plus
          petites. Ce sont des genoux et des coudes. Je crois que le Thalmor assemble un corps de métal. »
        </p>
        <p>Les joueurs voudront savoir de quel genre de corps il parle.</p>
        <p>
          « J’ai une idée, et je prie pour me tromper. Laissez-moi écrire d’abord aux anciens de ma Maison. Mais écoutez ceci. Près de
          Rimmen, à la frontière du sud, une patrouille a vu un bras de métal sortir de la brume. Il était plus haut qu’un clocher.
          Au matin, il n’y avait pas une trace dans l’herbe. On me l’a raconté hier, et je n’ai pas dormi. »
        </p>
        <p>
          Pour vous seul, sachez qu’il a deviné juste. Il pense au Numidium, un colosse de laiton construit autrefois par les
          Dwemers. Les joueurs le verront marcher au scénario 10, et vous n’avez pas à leur donner ce nom avant. Si le groupe avait
          laissé partir vers Alinor la caisse gardée au col, au scénario 5, Vedran la reconnaît dans la liste et leur demande
          doucement s’ils savaient ce qu’elle contenait.
        </p>
        <p>
          Il propose ensuite son aide. Il prête des spécialistes qui connaissent ces machines, des passeurs et un comptoir fortifié
          près de Cheydinhal, une ville de l’est. En échange, il demande une copie complète du journal dwemer. « Mes anciens la
          vérifieront page par page, prévient-il. S’il en manque une, l’accord s’arrête, et je viendrai vous demander pourquoi. »
          C’est sa ligne rouge. Si l’on veut savoir pourquoi il y tient autant, il finit par l’avouer : ses anciens lui ont donné une
          dernière chance de rapporter quelque chose d’utile, et il perdra sa charge s’il rentre les mains vides.
        </p>
        <p>
          Les joueurs peuvent être tentés de lui remettre une copie à laquelle il manque des pages. Le test est donné dans « En jeu
          ». Même s’il ne voit rien aujourd’hui, il découvrira la tromperie au scénario 10.
        </p>

        <BookHeading>Deux ennemis à la même table</BookHeading>
        <p>
          Après deux ou trois visites, les joueurs auront compris le problème. Vedran réclame une copie du journal, et Serena les
          arrêtera s’ils la lui donnent. Calara rappellera ses ouvriers si Silene s’en approche. Ils peuvent choisir un camp et
          renoncer à l’autre. Ils peuvent aussi dire oui aux deux et mentir à l’un, en espérant qu’il ne l’apprenne pas.
        </p>
        <p>
          Il existe une troisième solution, et elle donne souvent la meilleure scène de la séance. Le groupe réunit les deux rivaux
          dans la même pièce et les oblige à s’entendre. Cela coche une case. Laissez-les d’abord se disputer, puis demandez aux
          joueurs ce qu’ils proposent. Vedran pourrait par exemple lire le journal sur le chantier, devant Caeso, et n’envoyer à ses
          anciens que les pages acceptées par Serena. Silene pourrait surveiller les environs et laisser l’atelier aux gens de
          Calara. Demandez alors un seul test de Discours DD 13. S’il est réussi, les deux rivaux signent chacun leur accord avec le groupe et leurs lignes rouges ne se
          gênent plus. S’il échoue, ils partent fâchés l’un contre l’autre, et le groupe doit choisir.
        </p>
        <p>Ce tableau résume les cinq offres, pour que vous l’ayez sous les yeux pendant les visites.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Qui et où</th>
                <th>Demande</th>
                <th>Offre</th>
                <th>Rompt l’accord si</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Serena, légate, dans la cour des écuries</td>
                <td>Un rapport par semaine, remis à Caeso</td>
                <td>Laissez-passer, escorte, fort des monts Jerall</td>
                <td>Une copie des plans ou du journal part à l’étranger</td>
              </tr>
              <tr>
                <td>Daro, du Conseil, dans son cabinet du palais</td>
                <td>L’original de la tablette, ou à défaut le journal</td>
                <td>Annulation du vote, or, archives, vieil arsenal en ville</td>
                <td>L’affaire devient publique avant le départ du vaisseau</td>
              </tr>
              <tr>
                <td>Calara, du Synode, dans l’atelier du quartier est</td>
                <td>Un essai sur le fragment, puis le respect de ses règles de sécurité</td>
                <td>Artificiers, tour sur une île du lac Rumare</td>
                <td>Un membre du Collège des Murmures approche de son atelier ou de ses ouvriers</td>
              </tr>
              <tr>
                <td>Silene, des Murmures, dans une gargote du Front de mer</td>
                <td>Déposer une fausse note chez Caeso</td>
                <td>Faux papiers, caches, prison de la falaise</td>
                <td>On écrit son nom quelque part</td>
              </tr>
              <tr>
                <td>Vedran, des Redoran, dans le quartier des délégations</td>
                <td>Une copie complète du journal</td>
                <td>Spécialistes, passeurs, comptoir près de Cheydinhal</td>
                <td>La copie est incomplète ou falsifiée</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Le chant du cristal bleu">
        <p>
          Cette scène se joue dans l’atelier du Synode, si le groupe a accepté l’essai demandé par la magistère Calara. Elle veut
          mesurer la force de l’éthérium pour savoir quelles protections installer autour du cœur du vaisseau. Elle plonge le
          fragment dans une cuve de verre épais entourée de tiges de cuivre, puis elle lance un sort pour le faire réagir. Si le
          groupe n’a plus le fragment, elle se sert du minuscule grain que possède le Synode, et la scène se déroule de la même
          façon.
        </p>
        <ALire>
          <p>
            D’abord, il ne se passe rien, et la magistère fronce les sourcils. Puis le bord de la cuve se met à vibrer. C’est une
            note très basse, que vous sentez dans vos dents avant de l’entendre. Elle monte peu à peu. Sur les étagères, les
            outils de métal la reprennent l’un après l’autre, et vous sentez la boucle de votre ceinture trembler contre votre
            ventre.
          </p>
          <p>
            Un apprenti recule jusqu’au mur en regardant le sol. Vous baissez les yeux à votre tour. Deux lampes brûlent derrière
            la cuve, et vos ombres devraient s’étirer vers la porte. Elles sont toutes tournées vers la pierre. « Il faut que
            quelqu’un tienne cette note avec moi, dit Calara sans quitter le cristal des yeux. Vite, s’il vous plaît. »
          </p>
        </ALire>
        <p>
          Le son devient de plus en plus fort, et il finira par briser la cuve. Un personnage doit aider Calara à le garder
          régulier le temps qu’elle prenne ses mesures, avec un test d’Altération ou de Sang-froid DD 14. S’il réussit, elle obtient
          ce qu’elle voulait. S’il échoue, la cuve éclate et blesse tout le monde. Elle a tout de même vu réagir le cristal, et
          dans les deux cas elle accepte de négocier. La visite se conclut alors comme les autres, par un test de Discours.
        </p>
        <p>
          Un joueur méfiant voudra peut-être cacher au Synode la vraie puissance du fragment. Il étouffe alors le son au lieu de le tenir, avec le même test, et la cuve éclate aussi en cas d’échec. Si ce test réussit, Calara croit l’éthérium plus faible qu’il n’est. Elle signe l’accord sans
          réclamer davantage, mais elle fera construire des protections trop légères pour le vaisseau. L’erreur se paiera au
          scénario 11, le jour du dernier essai, et Calara comprendra ce soir-là qui l’a trompée.
        </p>
        <p>
          Si la cuve a éclaté, les vitres du quartier ont tremblé et les voisins posent des questions. Daro ne considère pas encore
          l’affaire comme publique. S’il a passé un accord avec le groupe, il lui fait seulement savoir qu’au prochain incident de ce genre, il jugera que sa ligne rouge est franchie.
        </p>
      </BookSection>

      <BookSection title="Le greffier qui vendait des noms">
        <p>
          Caeso et Silene ont raison tous les deux : quelqu’un vend des renseignements au palais. Cette enquête est facultative.
          Elle peut commencer de trois façons, et toutes mènent au même homme.
        </p>
        <p>
          Si le groupe a déposé la fausse note de Silene, trois agents du Thalmor se présentent le soir même au rendez-vous
          inventé, puis s’enfuient en comprenant qu’on les attendait. La note a donc bien été vendue. Or, à part Caeso, une seule personne avait accès au bureau où elle se trouvait, et c’est le greffier de la pièce voisine. Si un personnage a repéré la femme aux gants fins et décidé de la suivre, il la voit le premier soir
          recevoir une enveloppe d’un employé, à la sortie du palais. Ces deux pistes ne coûtent aucune case. Sinon, on peut passer
          une demi-journée avec Caeso à comparer les écritures et les registres, ce qui en coche une.
        </p>
        <p>
          Le coupable s’appelle Tullus Adrio. Il est greffier, il travaille dans la pièce voisine de celle de Caeso depuis
          vingt-deux ans et déjeune avec lui chaque semaine. Son petit garçon est malade des poumons, et les remèdes coûtent plus
          que son salaire. Pour les payer, il recopie les noms des gens qui viennent au palais et les vend à un inconnu. Quand on lui
          montre ce qu’on a trouvé, il ne cherche pas à nier.
        </p>
        <p>« C’étaient seulement des noms, dit-il. On ne m’a jamais demandé que des noms. »</p>
        <p>« Qui te les demandait ? » dit Caeso, s’il est là. Sinon, un joueur posera la question.</p>
        <p>
          « Un homme d’ici, un Impérial très correct. Je ne sais pas comment il s’appelle. Quand il ne peut pas venir, il envoie une dame avec des gants fins. Il me
          rend parfois mes feuilles avec les fautes d’orthographe corrigées. Je me disais qu’un homme qui corrige les fautes ne
          pouvait pas être bien méchant. »
        </p>
        <p>
          Laissez alors les joueurs faire le lien, ou aidez-les en parlant d’Ammar al-Rihad. Au début de l’été, Tullus a vendu le nom de cet homme, venu montrer son dossier au palais. Il y a deux mois, il a aussi vendu la copie d’un vieil ordre qui l’envoyait à Fort Brisegrès. C’est ainsi que le Thalmor a trouvé le fort où les personnages étaient enfermés. Si quelqu’un lui apprend ce qui
          s’y est passé, Tullus doit s’asseoir. « Ils ont tué toute la garnison ? » demande-t-il. Il comprend qu’on va l’arrêter, et il regarde le groupe. « Et mon fils, qui va s’occuper de lui ? »
        </p>
        <p>
          L’homme qui achetait ces noms s’appelle Lucan Meroval et travaille pour Vaelor, l’agent du Thalmor qui traque les personnages. Le groupe ne peut pas l’attraper maintenant, car il
          disparaît dès qu’il se sent surveillé. Les joueurs le rencontreront au chantier du vaisseau, où il viendra comme
          saboteur. Son habitude de corriger les fautes des autres les aidera à le reconnaître, alors insistez un peu sur ce détail.
        </p>

        <BookHeading>Le sort de Tullus et de son fils</BookHeading>
        <p>
          C’est au groupe de décider ce qu’on fait du greffier. S’il le livre à Serena, elle lui en est reconnaissante, et cela vaut
          +2 pour conclure un accord avec elle. Tullus restera aux arrêts jusqu’à la fin de la guerre contre les Hauts-Elfes, qui va bientôt éclater, et son fils se retrouvera seul
          si personne ne s’en occupe.
        </p>
        <p>
          Le groupe peut aussi laisser Tullus à son poste et lui faire vendre de faux renseignements. Il accepte si on lui promet de
          protéger son fils et de payer les remèdes. Au scénario 11, pendant que le groupe voyagera au Marais noir, l’agent Vaelor croira ces faux renseignements et enverra une partie de ses soldats au mauvais endroit.
        </p>
        <p>
          Dans les deux cas, écrivez ce que les personnages ont promis pour l’enfant. Ils reverront cette famille dans l’épilogue de
          la campagne, et ce qu’ils y trouveront dépendra de cette promesse. Si le groupe n’a jamais découvert Tullus, celui-ci
          continue de vendre ses listes et rien d’autre ne change pour l’instant.
        </p>
      </BookSection>

      <BookSection title="La nuit des promesses">
        <p>
          Au soir du deuxième jour, les quatre cases sont cochées et le Conseil vote le lendemain matin. Le groupe se retrouve à
          l’auberge pour décider. Il doit choisir son allié principal, c’est-à-dire celui dont il accepte le bâtiment pour y
          construire le vaisseau. Il garde aussi les accords passés avec les autres, tant qu’il n’a pas franchi leur ligne rouge.
          Relisez avec les joueurs la liste de leurs promesses avant qu’ils se décident, car c’est maintenant qu’ils verront
          lesquelles se contredisent.
        </p>
        <p>
          Si aucun accord ne leur convient, ou s’ils se sont fâchés avec tout le monde, ils peuvent refuser les cinq offres.
          L’encadré qui suit explique ce que cela leur coûte.
        </p>
        <RuleBox title="Seuls contre tous dans la mine noyée" label="S’ils refusent tout le monde">
          <p>
            Refuser est un choix respectable. Personne ne donnera d’ordres au groupe, mais personne ne le protégera devant le
            Conseil. Demandez aux joueurs lequel des cinq puissants s’est le mieux entendu avec leurs personnages. Celui-là devient
            leur allié secret. Il les aide en cachette de son propre camp, sans contrat et sans rien exiger. Il ne donne donc pas l’avantage promis aux vrais alliés, celui qui est indiqué dans le bilan à la fin de cette page.
          </p>
          <p>
            Cette nuit-là, l’allié secret vient les prévenir que le Conseil votera la confiscation. Il les fait sortir avant l’aube
            par le Front de mer, avec toutes leurs affaires, et leur indique une vieille mine à moitié inondée, à une journée de la
            ville. C’est là qu’ils installeront leur chantier. La Légion les recherche désormais, sans beaucoup de zèle. Comme ils
            manqueront de matériel, le vaisseau partira avec une avarie. C’est un défaut qui le rend plus fragile, et vous le
            compterez au scénario 11.
          </p>
        </RuleBox>

        <BookHeading>Le matin du vote</BookHeading>
        <p>
          Dès que le groupe a un allié principal, le vote tourne en sa faveur, et la façon dépend de cet allié. Daro fait
          simplement annuler la séance. Si c’est Serena, Calara ou Vedran, le Conseil n’ose pas se fâcher avec la Légion, avec le
          Synode ou avec Morrowind, et il remet sa décision à plus tard. Si c’est Silene, personne ne sait qu’elle protège le
          groupe. Le dossier de l’affaire a seulement disparu des bureaux pendant la nuit, et l’on ne peut pas voter sans dossier. Le Conseil n’aura pas le temps d’y revenir, car la guerre contre les Hauts-Elfes éclatera avant.
        </p>

        <BookHeading>Une caisse saisie au port d’Anvil</BookHeading>
        <p>
          Ce même matin, dès que l’affaire du vote est réglée, Caeso Vibius rattrape les personnages dans l’escalier du palais. L’assistant de la légate a cherché toutes ces
          nuits une pierre assez grosse pour servir de cœur au vaisseau, et il a les yeux rouges. Si le groupe a refusé tout le
          monde, Caeso ne peut plus se montrer avec lui, et c’est l’allié secret qui apporte ces nouvelles à la mine.
        </p>
        <p>
          « Je crois que j’ai trouvé votre cœur d’éthérium, dit-il en dépliant une page de registre. À Anvil, le mois dernier, la douane a saisi une caisse avec de faux
          papiers. Écoutez ce que le douanier a noté : une pierre bleue de la taille d’une tête, qui fait sonner tout le métal
          autour d’elle. Il l’a fait enfermer dans l’entrepôt numéro 7, parce que ses clous vibraient et que cela lui faisait peur.
          »
        </p>
        <p>
          Il a trouvé autre chose. L’Empire garde depuis deux siècles, dans un hangar du lac Rumare, une grande carcasse de métal
          dwemer que personne n’a jamais su identifier. Elle ressemble beaucoup au vaisseau dessiné sur les plans du groupe. Des artificiers vont la comparer
          aux plans pendant le voyage. Si c’est bien une coque de navire, il ne sera pas nécessaire d’en forger une.
        </p>
        <p>
          La mauvaise nouvelle concerne la caisse d’Anvil. Elle appartenait au Thalmor, qui l’envoyait en secret à Alinor. Le Thalmor sait qu’on la lui a prise dans ce port, mais il ignorait dans quel entrepôt elle était rangée. Or le greffier Tullus, qui vendait des renseignements au Thalmor, a eu cette page
          entre les mains avant l’arrivée du groupe et il l’a recopiée. Que les joueurs l’aient démasqué ou non, l’ennemi connaît donc maintenant le numéro de l’entrepôt. Il faut arriver avant lui, et Anvil se trouve à huit jours de route vers l’ouest.
        </p>

        <BookHeading>Une lettre sur l’oreiller</BookHeading>
        <p>
          Le groupe passe une dernière nuit à l’auberge avant de quitter la ville. Demandez aux joueurs où dorment leurs
          personnages. Une enveloppe les attend sur l’oreiller, alors que la porte était fermée à clé. Un groupe qui a refusé tout le
          monde la trouve en venant chercher ses bagages, la nuit de sa fuite.
        </p>
        <p>
          « Nous vous avons vus entrer dans la ville. Nous vous verrons aussi en sortir. » La lettre est
          signée <Pnj slug="agent-vaelor">Vaelor</Pnj>. C’est lui qui a envoyé l’espionne aux gants fins et qui faisait acheter les noms de Tullus. Ne le confondez pas avec son chef, l’archimage Vaelion Sul, dont le nom figure dans le dossier du scénario 1. L’agent sait où les personnages dorment, mais il ignore où ils vont construire leur vaisseau. Il espère qu’en leur faisant peur, il les poussera à courir tout droit à leur chantier, où ses espions n’auront plus qu’à les suivre.
        </p>
        <p>
          Si l’agent Vaelor est mort à l’acte II, un autre agent a repris son nom et sa mission, et vous le jouerez de la même manière. Les
          joueurs voudront sans doute partir sans être suivis. Laissez-les inventer leur ruse et faites-la réussir, car c’est au
          scénario 10 que l’on saura si l’ennemi a fini par trouver le chantier.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Repérer l’espionne aux gants fins',
            competence: 'Perception',
            dd: 13,
            reussite: 'On peut la semer, et la cachette reste secrète. On peut aussi la suivre : le soir même, un employé du palais nommé Tullus Adrio lui remet une enveloppe.',
            echec: 'Elle fouille la cachette au cours de la deuxième nuit. Rien ne manque au matin, mais elle a recopié chaque page pour le Thalmor.'
          },
          {
            situation: 'Tenir la même version devant Caeso',
            competence: 'Discours, test de groupe',
            dd: 12,
            reussite: 'Caeso croit leur version, la note dans son rapport et les conduit chez la légate.',
            echec: 'Il comprend qu’on lui cache quelque chose et le dit à Serena. Elle exigera deux rapports par semaine au lieu d’un si le groupe s’allie avec elle.'
          },
          {
            situation: 'Voler la feuille d’arrestation de S’rifa chez Caeso',
            competence: 'Vol à la tire',
            dd: 13,
            reussite: 'La feuille disparaît dans une manche et la dette envers S’rifa est payée.',
            echec: 'Caeso retient la main du voleur. Il donne la feuille si on lui explique à qui elle sert, mais il perd confiance, et le prochain test face à lui se fait à -2.'
          },
          {
            situation: 'Conclure un accord',
            competence: 'Discours (+2 par preuve ou service, +4 au plus)',
            dd: 13,
            reussite: 'Le puissant signe aux conditions qu’il avait annoncées.',
            echec: 'Il signe, mais il ajoute une condition qu’il réclamera au scénario 10 : un surveillant qui vivra au chantier, un service à rendre ou une date limite.'
          },
          {
            situation: 'Garder régulier le son de l’éthérium',
            competence: 'Altération ou Sang-froid',
            dd: 14,
            reussite: 'Calara obtient ses mesures et reconnaît devant tout l’atelier que le mérite revient au groupe.',
            echec: 'La cuve éclate et chacun prend 1d6 dégâts. Tout le quartier sait désormais que le Synode étudie de l’éthérium.'
          },
          {
            situation: 'Donner à Vedran une copie du journal avec des pages en moins',
            competence: 'Savoir (Dwemers) ou Illusion',
            dd: 15,
            reussite: 'Il ne remarque rien et l’accord tient. Il découvrira la tromperie au scénario 10 et demandera des comptes.',
            echec: 'Il s’en aperçoit tout de suite et demande où est la page manquante. L’accord est rompu, sauf si on lui avoue pourquoi on l’a retirée.'
          }
        ]}
      />

      <BookSection title="Premier feu au bastion">
        <p>
          La séance se termine dans la forteresse du groupe, que la suite de la campagne appelle le bastion. Avant de partir pour
          Anvil, les personnages doivent y laisser une copie de leurs plans, sans quoi les ouvriers ne pourraient rien préparer en
          leur absence. Selon le lieu choisi, le détour prend quelques heures ou quelques jours. Vous n’avez pas à les compter.
        </p>
        <p>
          Les cinq bâtiments sont différents, mais gardez le même plan partout pour vous simplifier la vie. C’est une cour carrée
          entourée d’un mur, avec une porte au sud. À gauche se trouvent la forge et l’écurie. À droite, il y a la cuisine, avec les
          chambres au-dessus. Au fond, un bâtiment de pierre abrite la salle commune et les bureaux. Il est adossé à une falaise, ou
          au vieux rempart de la ville s’il s’agit de l’arsenal de Daro. Un escalier descend de là dans la cale sèche, une immense
          cave creusée sous la cour, où l’on construira le vaisseau. Au-dessus d’elle, le sol de la cour est fait de grands panneaux
          de bois qu’on écartera le jour du départ. Dans la mine de ceux qui ont refusé tout le monde, la cour est l’ancienne aire
          où l’on triait le minerai, et la cale est la plus grande salle, qu’il a fallu vider de son eau.
        </p>
        <ALire>
          <p>
            Le chariot s’arrête à la nuit tombée devant une grande porte de bois. Il faut s’y mettre à trois pour la pousser.
            Derrière, vous trouvez une cour vide où l’herbe a poussé entre les planches, et de vieux bâtiments aux volets fermés.
            Quelqu’un est venu avant vous, car une lampe brûle à la fenêtre de la cuisine et il y a du bois sec près de la
            cheminée.
          </p>
          <p>
            Au fond de la cour, un escalier s’enfonce sous la terre. Vous descendez avec la lampe et vous débouchez dans une cave si
            grande que la lumière n’atteint pas le mur d’en face. Il n’y a rien ici, à part une flaque et l’écho de vos pas. C’est
            à cet endroit que vous allez construire un navire pour aller sur la lune.
          </p>
        </ALire>
        <p>
          Demandez aux joueurs de donner un nom à cet endroit, puis à chacun d’inventer un détail, comme l’odeur de la cuisine ou une
          marche trop haute dans l’escalier. Écrivez tout. Ils reviendront ici pendant tout l’acte III, et ils défendront mieux un
          lieu qu’ils ont imaginé.
        </p>
        <p>
          Quand le feu a pris dans la cuisine, quelqu’un résume la situation pour que tout le monde reparte avec la même histoire en
          tête. Caeso est venu les installer si leur allié principal est Serena ou Daro, qui ne quittent pas la capitale. Calara,
          Silene et Vedran viennent en personne, et l’allié secret aussi. Gardez les informations de la réplique qui suit et
          donnez-leur la voix du personnage présent.
        </p>
        <p>
          « Reprenons depuis le début, si vous le voulez bien, dit Caeso en approchant ses mains du feu. Le Thalmor prépare deux
          choses. Il fabrique une machine énorme à Alinor, et nous ne savons pas laquelle. Il veut aussi aller sur Masser, et nous ne
          savons pas pourquoi. Il a tué trop de gens pour que ce soit une promenade. Vous, vous avez les plans d’un navire qui peut y
          aller, et depuis ce soir un endroit pour le construire. »
        </p>
        <p>
          Il montre l’ouest, par la fenêtre. « Il vous manque la pierre qui le fera voler. Elle est au port d’Anvil, dans l’entrepôt numéro 7, et le Thalmor sait maintenant qu’elle s’y trouve. Laissez-nous une copie de vos plans. Pendant votre voyage, on remettra les bâtiments en état et on préparera le chantier. Votre travail à vous est de ramener cette pierre. Sans elle, nous aurons construit le plus beau bateau du monde au fond d’une
          cave. »
        </p>
        <p>
          Donnez pour finir au groupe le papier qu’il montrera au port pour réclamer la caisse. Il vient de son allié principal. Serena a signé un laissez-passer, et Daro un ordre scellé du
          Conseil. Calara a rédigé une réquisition du Synode, et Vedran une réclamation au nom de Morrowind. Silene fournit un faux
          ordre très bien imité, qui ne résistera pas à une vérification sérieuse. Prévenez les joueurs que, depuis la saisie, la douane d’Anvil fait confirmer chaque papier officiel par un courrier de la légate, et qu’il faudra donc attendre là-bas quelques jours. Un groupe sans allié entrera dans Anvil sous un faux nom.
        </p>
        <p>
          Le scénario 9 commence à Anvil. Les personnages y attendent depuis trois jours qu’on leur ouvre l’entrepôt numéro 7, et la flotte
          des Hauts-Elfes est déjà en mer.
        </p>
      </BookSection>

      <BookSection title="Ce que la Cité impériale n’oubliera pas">
        <p>
          Gardez les lignes qui correspondent à votre partie, et ajoutez-y mot pour mot tout ce que le groupe a promis. Notez aussi les conditions ajoutées après un test raté, puisqu’elles seront réclamées au scénario 10. À l’épilogue
          du scénario 15, les alliés de ce soir viendront demander ce que ces promesses sont devenues. Chaque personnage gagne aussi
          +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe s’est allié à la légate Serena.',
              change: 'Il lui doit un rapport par semaine. Sa signature donnera +2 pour convaincre Hestor Valens, un gardien de la Légion qui ne laisse entrer personne sans ordre.',
              quand: 'Scénarios 10 et 11'
            },
            {
              fait: 'Le groupe s’est allié au conseiller Daro.',
              change: 'Daro garde l’original de la tablette, ou du journal, et le groupe en a une copie, qui suffit pour travailler. Les archives du Conseil donneront +2 pour vérifier les calculs de la route vers Masser.',
              quand: 'Scénario 10'
            },
            {
              fait: 'Le groupe s’est allié à la magistère Calara.',
              change: 'Elle rappellera ses ouvriers si quelqu’un du Collège des Murmures les approche. En attendant, ses mages relisent les signes gravés sur la coque, ce qui donnera +2 au troisième test contre le saboteur.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe s’est allié à l’espionne Silene.',
              change: 'Son nom ne doit être écrit nulle part. Elle a décrit au groupe les gens de l’agent Vaelor, ce qui donnera +2 pour repérer ses espions sur la route du retour.',
              quand: 'Scénario 10'
            },
            {
              fait: 'Le groupe s’est allié à l’envoyé Vedran.',
              change: 'Ses passeurs donneront +2 pour transporter les plaques de verre du vaisseau, et Vedran sera du voyage vers la lune s’il est encore allié au groupe. S’il a reçu une copie incomplète, il le découvrira et demandera des comptes devant tout le monde.',
              quand: 'Scénarios 10 à 13'
            },
            {
              fait: 'Vedran a reçu une copie du journal sans l’accord de Serena.',
              change: 'Les douaniers de la légate trouvent cette copie dans les bagages d’un courrier. Serena rompt tout accord avec le groupe et arrive à Anvil avec un ordre d’arrestation dans la poche.',
              quand: 'Scénario 9'
            },
            {
              fait: 'Le groupe a gardé au moins deux alliés.',
              change: 'Le chantier avance plus vite. Effacez une case de l’horloge au début du scénario 11 si deux accords tiennent encore. En revanche, ces rivaux s’assiéront à la même table pour décider de la suite.',
              quand: 'Scénarios 10 et 11'
            },
            {
              fait: 'Le groupe a refusé tout le monde.',
              change: 'La Légion le recherche et Serena aura un ordre d’arrestation dans la poche. À Anvil, on refusera au groupe l’entrée de l’entrepôt, et le vaisseau partira avec une avarie. Un allié secret aide le groupe en cachette.',
              quand: 'Scénarios 9 à 11'
            },
            {
              fait: 'L’espionne aux gants fins a recopié la tablette dans la cachette.',
              change: 'L’archimage Vaelion Sul connaît la route de Masser. Quand le groupe l’affrontera sur la lune, il agira le premier.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a faussé l’essai de Calara.',
              change: 'Les protections du vaisseau seront trop légères. Le test du dernier essai passera à DD 16, et Calara comprendra pourquoi.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le greffier Tullus vend maintenant de faux renseignements pour le groupe.',
              change: 'L’agent Vaelor enverra une partie de ses soldats au mauvais endroit pendant le voyage au Marais noir.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a promis de s’occuper du fils de Tullus.',
              change: 'L’enfant a besoin de remèdes et de quelqu’un pour veiller sur lui. Demandez de temps en temps aux joueurs qui s’en charge, car ils le reverront un an après la fin de l’aventure.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Le groupe a fait disparaître la feuille d’arrestation de S’rifa.',
              change: 'La contrebandière n’est plus recherchée, et la dette que le groupe avait envers elle depuis sa fuite est payée. S’il a refusé, elle s’est remboursée en vendant son adresse, et il ne lui doit plus rien non plus.'
            },
            {
              fait: 'Le groupe a raconté à Serena l’attaque de Fort Brisegrès.',
              change: 'Le capitaine Varo, qui commandait la prison, est libéré. Il n’est plus puni pour un incendie qui n’en était pas un, et la légate sait que le Conseil lui a menti.'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
