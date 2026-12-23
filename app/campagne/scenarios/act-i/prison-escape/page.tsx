import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Nuit sans témoins' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont prisonniers dans un fort impérial. Une nuit, ce fort est attaqué par le Thalmor, c’est-à-dire
          par les Hauts-Elfes qui dirigent le Domaine aldmeri, le grand ennemi de l’Empire. Les attaquants viennent chercher
          deux choses : un dossier secret qu’on leur a volé et l’homme qui l’a volé, Ammar al-Rihad. Ils ont ordre de tuer
          tous les témoins, donc les personnages aussi.
        </p>
        <p>
          Le but des joueurs est de sortir vivants avant que le bâtiment s’effondre. En chemin, ils peuvent aussi récupérer
          leurs affaires, prendre le dossier et sauver Ammar, mais ils n’auront sans doute pas le temps de tout faire. Ce
          qu’ils emportent en partant décide de la suite de la campagne.
        </p>
      </BookSection>

      <BookSection title="Ce qui se passe cette nuit">
        <p>
          Fort Brisegrès est une vieille forteresse impériale perchée sur un col, entre Cyrodiil et Lenclume. Pendant la
          Grande Guerre, on s’est battu pour elle. Aujourd’hui, l’Empire y envoie les soldats dont il ne sait plus quoi
          faire et les prisonniers qu’il préfère oublier. Il reste une trentaine de légionnaires, les soldats de l’Empire, qui attendent leur solde
          depuis quatre mois, et une poignée de détenus au sous-sol. Les personnages en font partie. Ils sont là pour des
          raisons qui n’ont aucun rapport entre elles, et la plupart ne se sont encore jamais parlé autrement qu’à travers
          un mur.
        </p>
        <p>
          Ce qu’ils ignorent, c’est qu’un autre prisonnier est enfermé à l’étage, en secret : son nom n’est écrit dans aucun
          registre. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> était employé aux écritures chez un négociant de
          Sentinelle. Pendant un an, il a recopié des factures étranges. Des Hauts-Elfes achetaient des chariots entiers de vieilles pièces de machines et les payaient au prix de l’or. Ces machines avaient été construites par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Inquiet, il a volé une partie de ces papiers
          et les a apportés à l’Empire, persuadé qu’on le remercierait. Mais accuser le Thalmor, c’était risquer une nouvelle
          guerre. L’Empire a donc préféré étouffer l’affaire : on a enfermé le dossier dans une salle du fort et Ammar dans
          une cellule, sans rien dire à personne.
        </p>
        <p>
          Vous, vous devez savoir ce que cachent ces factures : le Thalmor reconstruit le Numidium, un colosse de métal assez
          puissant pour écraser l’Empire. Les joueurs ne le découvriront que bien plus tard. Pour l’instant, ils verront
          seulement que des gens sont prêts à tuer pour ce dossier.
        </p>
        <p>
          Le Thalmor cherchait ses papiers depuis l’été et il a fini par apprendre où ils étaient. Il envoie la{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, une de ses meilleures officières, avec une douzaine
          d’agents. Elle doit reprendre le dossier en priorité, puis capturer Ammar. Or l’Empire et le Thalmor sont
          officiellement en paix, depuis un accord qu’on appelle le Traité de l’Or Blanc. Si l’on apprenait que des
          Hauts-Elfes ont attaqué un fort impérial, ce serait la guerre. Larethil a donc l’ordre de ne laisser aucun
          survivant, que ce soit parmi les soldats, les cuisiniers ou les prisonniers.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Prenez dix minutes pour faire le tour de la table et demandez à chacun pourquoi son personnage est en prison.
          Il peut être coupable, innocent, ou coupable d’autre chose que ce qu’on lui reproche. Demandez aussi quel objet
          on lui a confisqué en arrivant. Notez les réponses, parce que ces affaires existent : elles sont rangées dans une salle du premier étage, et les joueurs auront envie d’aller les chercher. Placez ensuite les personnages dans les cellules du sous-sol, seuls ou à deux.
        </p>
        <p>
          En attendant, personne n’a d’arme ni d’armure. Une chaîne qu’on fait tournoyer ou un barreau descellé feront
          l’affaire et comptent comme une arme légère (1d6).
        </p>
        <RuleBox title="Le fort s’écroule petit à petit" label="Règle">
          <p>
          Le temps est compté. Dessinez un cercle coupé en six parts, que nous appellerons des crans, et laissez-le bien en vue
            des joueurs. C’est votre horloge. Vous cochez un cran chaque fois qu’un test est raté, et chaque fois que le groupe fait quelque chose de long. Rappelez-vous aussi qu’un test raté de 1 à 4 points est une réussite avec un prix : ici, le prix le plus
            simple est de cocher un cran. Plus l’horloge avance, plus le fort est dangereux.
        </p>
          <p>
          Au deuxième cran, la fumée descend dans les couloirs et tous les tests de Perception se font à -2. Au quatrième, la
            tour sud s’effondre : le bureau du capitaine disparaît, et si les joueurs n’ont pas encore trouvé le dossier, un
            agent du Thalmor l’a déjà emporté. Au cinquième, Larethil quitte le fort avec ce qu’elle a pu prendre, le dossier,
            Ammar ou les deux. Au sixième, la poterne s’écroule. C’est la petite porte de derrière, la sortie la plus sûre. Il
            ne reste alors plus que les remparts, et chacun encaisse 1d6 dégâts dans l’effondrement à moins de réussir un test d’Athlétisme DD 12, c’est-à-dire d’atteindre 12 en ajoutant sa compétence d’Athlétisme au résultat d’un dé à vingt faces.
        </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au fond du couloir">
        <ALire>
          <p>
            Il fait noir et vous avez froid. Le couloir compte six cellules, trois de chaque côté, et la seule lumière
            vient d’une torche que le gardien accroche près de l’escalier quand il y pense. Ce soir, il y a pensé. On voit
            la paille mouillée, les barreaux mangés de rouille, et les mains de votre voisin d’en face posées sur la
            grille. Au-dessus, il pleut si fort qu’on entend l’eau courir dans les murs.
          </p>
          <p>
            Vous étiez en train de vous endormir quand le sol a bougé. Un choc énorme, quelque part dans les étages, puis
            de la poussière qui tombe du plafond et vous colle au visage. Pendant quelques secondes, plus personne ne
            parle dans le couloir. Ensuite les cris commencent. Des ordres, d’abord, lancés par les soldats du fort. Puis d’autres voix leur répondent, plus calmes, et celles-là parlent la langue des Hauts-Elfes. Personne ici ne devrait la parler.
          </p>
        </ALire>
        <p>
          Les personnages peuvent s’interpeller d’une cellule à l’autre ou appeler le gardien, mais personne ne vient. Quelqu’un finira par remarquer que
          la secousse a fait jouer les vieilles pierres et que les grilles tiennent moins bien qu’hier. On peut tirer dessus
          à plusieurs jusqu’à ce que les gonds sortent du mur, ou bien crocheter la serrure, à condition d’avoir quelque
          chose pour le faire.
        </p>
        <p>
          C’est là que la voisine d’en face s’en mêle. <Pnj slug="srifa">S’rifa</Pnj> est une Khajiite, une femme-chat, maigre, au pelage gris de poussière. Comme beaucoup de Khajiits, elle dit son nom au lieu de dire « je ». On l’a arrêtée pour contrebande, et elle connaît le fort bien mieux que ceux qui le gardent. Pendant des
          années, elle a fait passer ses marchandises par les gaines d’entretien, ces boyaux étroits qui courent derrière
          les murs. Elle a gardé une longue épingle en os dans la fourrure de son poignet, et elle veut bien la faire
          glisser sur les dalles si on lui promet d’ouvrir sa porte juste après.
        </p>
        <p>
          « S’rifa peut vous faire sortir d’ici, chuchote-t-elle. Mais vous lui ouvrez sa porte juste après. Juste après, hein, pas quand vous y penserez. Le gardien, Brolin, elle le payait pour passer ses caisses. Il prenait l’argent, il disait qu’elle pouvait compter sur lui. Et puis il a eu peur de se faire prendre, alors il l’a dénoncée. Voilà pourquoi elle est ici. Donc vous allez promettre. Sur votre mère, sur qui vous voulez. »
        </p>
        <p>
          Il y a aussi quatre autres détenus dans le couloir. Quand ils voient des portes s’ouvrir, ils tapent sur leurs
          barreaux et supplient qu’on les libère aussi. Le faire prend du temps et coûte un cran, mais cela aide le groupe :
          ces hommes partiront en courant dans tous les sens, les soldats leur courront après, et le prochain test de
          Furtivité se fera à +2. Si les personnages les abandonnent, il n’y aura pas de conséquence en jeu. Décrivez
          simplement les visages derrière les grilles au moment où ils passent devant.
        </p>

        <BookHeading>Le gardien et son trousseau</BookHeading>
        <p>
          Le groupe n’a pas fait vingt pas que <Pnj slug="warden-brolin">Brolin</Pnj> dévale l’escalier. C’est un gros
          homme essoufflé, qui garde les cachots et qui s’est toujours arrangé pour que son travail lui rapporte un peu plus
          que sa solde. Il est descendu se cacher. Il ne s’attendait pas à trouver les cellules ouvertes, et il reste planté sur la dernière marche, le trousseau serré contre lui. Quand il aperçoit S’rifa, il regarde ailleurs.
        </p>
        <p>
          « Bon. Bon, écoutez, retournez là-dedans et je dirai que je n’ai rien vu. D’accord ? C’est moi qui ai les clés,
          alors c’est moi qui… » Un éclair bleu passe dans la cage d’escalier derrière lui, sans un bruit de tonnerre. Il
          rentre la tête dans les épaules. « Par tous les dieux, ils sont déjà en bas de la tour. Vous savez vous battre, vous,
          non ? »
        </p>
        <p>
          Brolin est terrorisé et il voudrait que les personnages le protègent, mais il est trop fier pour le demander. À eux de
          décider ce qu’ils font de lui.
        </p>
        <p>
          S’ils l’emmènent, il leur ouvre avec ses clés toutes les portes jusqu’à la sortie. Au bout d’un moment, une fois qu’il
          se sent un peu en sécurité, il finit par leur avouer une bêtise. Il y a un mois, un marchand elfe lui a offert une
          belle somme contre un plan du fort, celui où figurent les gaines d’entretien, et il le lui a vendu. Cette nuit, il
          vient de comprendre que ce marchand était un espion du Thalmor, et que les attaquants sont entrés par là. C’est
          donc en partie sa faute, et il le sait. Cette information prévient aussi les joueurs qu’un ennemi circule déjà
          dans les murs : ils vont bientôt tomber sur lui.
        </p>
        <p>
          Ils peuvent aussi se contenter de lui prendre ses clés, soit en les volant discrètement, soit en le menaçant. Il n’est
          pas courageux et les donnera vite. Le danger vient après. Si on l’abandonne là, volé et humilié, il ira trouver les
          soldats du Thalmor pour sauver sa peau et leur décrira les évadés un par un. Au scénario 3, les personnages
          découvriront leurs têtes sur un avis de recherche placardé dans un village, avec une récompense. Grâce à Brolin, les
          portraits seront ressemblants, et il leur sera bien plus difficile de passer inaperçus.
        </p>
      </BookSection>

      <BookSection title="Dans les étages">
        <p>
          À partir d’ici, les joueurs vont où ils veulent. S’rifa ou Brolin peuvent leur expliquer ce qu’il y a dans le fort. Au
          premier étage se trouvent la salle des casiers, où l’on a rangé leurs affaires, et l’infirmerie, qui est en face. Le
          bureau du capitaine est dans la tour sud. Pour sortir, il faudra de toute façon passer par la cour, au rez-de-chaussée. L’escalier des cachots débouche sous une arcade, au bord de cette cour, et un second escalier, tout près, monte au premier étage. À ce moment-là, la fumée et la pluie cachent les personnages, et ils peuvent passer de l’un à l’autre sans test. Les gaines d’entretien de S’rifa relient aussi le sous-sol à la salle des casiers. Montrez-leur l’horloge et dites-leur franchement qu’ils n’auront pas le temps d’aller
          partout.
        </p>

        <BookHeading>La salle des casiers</BookHeading>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> a poussé un banc en travers de la porte et elle
          se tient derrière, l’épée à la main. Elle a peut-être trente ans, le visage noir de suie, et la voix de quelqu’un
          qui n’a pas dormi depuis deux jours. Deux légionnaires sont assis contre le mur, dans leur sang. Elle a compris
          depuis un moment que le fort était perdu, et elle ne pense plus qu’à ces deux garçons qu’elle ne peut pas porter
          seule.
        </p>
        <p>
          « Je sais d’où vous sortez, ne me racontez pas d’histoires. » Elle regarde leurs mains, puis leurs épaules.
          « L’infirmerie est juste en face. Aidez-moi à les y emmener et vous reprendrez vos affaires. Le registre est là, sous le banc. Je vous marque morts dans l’incendie, cette nuit, devant vous si vous voulez. »
        </p>
        <p>
          L’aider à porter ses blessés prend un cran. En ouvrant l’infirmerie, on découvre qu’elle brûle et qu’un soldat y est coincé, ce que raconte la scène suivante. Dalia installe alors ses deux hommes dans le couloir et les panse sur place. Elle tient tout de même parole : elle ouvre la porte des casiers, puis elle prend le
          registre des prisonniers, demande à chacun son nom et écrit à côté qu’il est mort cette nuit dans l’incendie. C’est
          un vrai cadeau. Le Thalmor fouillera ce registre avant de partir, il croira ces prisonniers morts, et leurs noms ne
          figureront pas sur l’avis de recherche du scénario 3. Si le groupe préfère forcer le passage, Dalia recule pour
          protéger ses hommes et laisse les personnages reprendre leurs affaires, mais elle n’écrit rien, et le Thalmor
          connaîtra leurs noms.
        </p>
        <p>
          Dans la salle, chacun retrouve ce qu’on lui avait pris en arrivant, rangé dans un casier avec une étiquette à son nom.
          Demandez à chaque joueur ce que son personnage attrape en premier.
        </p>
        <p>
          Pendant ce temps, un test de Perception DD 12 permet de remarquer une lueur au fond de la pièce. Dalia, qui gardait la porte, ne sait pas qu’il y a quelqu’un. Quelqu’un fouille les
          étagères en cachant sa lampe avec sa main. C’est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion à qui
          Brolin a vendu le plan. Il porte encore son costume de marchand. Il est entré par les gaines avant tous les autres,
          avec une seule mission, et il vient de la remplir : il tient le dossier. Si personne ne le remarque, il s’en va
          avec.
        </p>
        <p>
          Elyndor est seul face à tout un groupe et il préfère discuter. Il propose un marché : si on le laisse partir avec le
          dossier, il indique une petite porte au nord du fort que ses collègues ne surveillent pas. Il dit la vérité. Les
          joueurs qui acceptent pourront sortir par là à la fin du scénario, sans faire aucun test. En échange, ils perdent le
          dossier, et Elyndor aura bien vu leurs visages. Ils peuvent aussi essayer de lui voler l’étui ou se battre. Dans ce
          cas, il ne cherche pas à gagner et s’enfuit dès qu’il a perdu la moitié de sa Santé.
        </p>
        <RuleBox title="Ce que contient le dossier" label="Invention de campagne">
          <p>
          C’est un étui de cuir plat, fermé par un cachet de cire. On y voit trois plumes autour d’un œil, la marque de ceux qui
            préparent ce projet en secret au sein du Thalmor. Les joueurs reverront ce dessin plusieurs fois. L’étui contient
            trois feuilles.
        </p>
          <p>
          La première est une liste d’achats : des centaines de pièces de machines dwemers, livrées à un chantier sur la côte
            d’Alinor, la capitale des Hauts-Elfes. Elle prouve qu’on y construit quelque chose d’énorme. La deuxième indique
            où se trouve une ruine dwemer appelée l’Airain creux, que le groupe explorera à l’acte II. La position est écrite
            dans le langage des arpenteurs, alors les personnages ne sauront pas la lire tout seuls et devront trouver un
            spécialiste. La troisième est un ordre : « Achevez les achats avant l’hiver. Quiconque a lu ces comptes ne doit
            plus pouvoir en parler. » Il est signé de l’archimage Vaelion Sul, le grand adversaire de la campagne. C’est la
            première fois que les joueurs voient son nom.
        </p>
          <p>
          Si le groupe repart sans le dossier, la campagne continue quand même. S’rifa a les doigts agiles : dans la confusion,
            elle a réussi à sortir de l’étui la deuxième feuille, celle de la ruine. Elle l’avouera au scénario 2 ou 3.
            Conseillez aussi aux joueurs de garder le cachet de cire, même cassé, parce qu’il les aidera à se faire
            reconnaître de leurs futurs alliés.
        </p>
        </RuleBox>

        <BookHeading>L’infirmerie</BookHeading>
        <p>
          La pièce brûle déjà par un coin. Quintus Arle, un légionnaire de dix-neuf ans, est couché sur le dos avec une
          poutre en travers de la jambe, et il a cessé de crier parce que la fumée le fait tousser. « Hé ! Par ici ! » Il voit les haillons, comprend à qui il a affaire et se met à parler plus vite. « Je suis Quintus. Je vous descendais l’eau, le mardi, vous vous rappelez ? Ne partez pas. J’ai essayé de tirer dessus, ça ne bouge pas. S’il vous plaît, ne partez pas. »</p> <p>
          La poutre est lourde, et la soulever peut coûter un cran. Quintus porte autour du cou la clé de la poterne, la petite
          porte de derrière par laquelle on peut quitter le fort. S’ils le dégagent, il la leur donne aussitôt. Ils peuvent
          aussi prendre la clé et le laisser là. Mais d’autres soldats en fuite passent dans le couloir et voient la scène. Le
          lendemain matin, à Puits-Maigre, le village où les personnages iront se réfugier au scénario 3, tout le monde
          racontera que des évadés ont abandonné un gamin dans les flammes, et on les accueillera beaucoup moins bien.
        </p>

        <BookHeading>Le bureau du capitaine</BookHeading>
        <p>
          Cette scène est facultative, et elle disparaît avec la tour au quatrième cran. Le{' '}
          <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> est agenouillé devant son poêle et y enfourne des
          papiers par poignées. Il a posé son épée à côté de lui. Quand la porte s’ouvre, il ne se relève même pas tout de
          suite.
        </p>
        <p>
          « Si c’est vous qui avez fait entrer ces gens chez moi, je vous pendrai de mes mains. » Il se retourne, voit les
          haillons, les fers encore attachés aux poignets, et sa colère retombe d’un coup. « Non. Évidemment que non. Alors
          dites-moi ce que vous avez vu en bas, parce que je n’arrive pas à comprendre ce qu’ils viennent chercher. »
        </p>
        <p>
          En réalité, Varo a sa petite idée. Il y a des mois, le Conseil des Anciens, qui gouverne l’Empire avec l’empereur, lui
          a envoyé une lettre. Elle lui ordonnait de garder Ammar en secret, sans donner de raison, et il a obéi. Il devine
          maintenant que c’est à cause de ce prisonnier que ses hommes sont en train de mourir, et il en a honte. Cette lettre
          est restée sur la table. Si les joueurs la lisent, ils apprennent que quelqu’un de haut placé connaissait le dossier
          et a préféré le cacher. Cela leur servira au scénario 8, quand ils auront affaire à ce Conseil.
        </p>
        <p>
          Si les personnages arrivent à convaincre Varo qu’ils ont le même ennemi, il les aide. Lui montrer le cachet du dossier
          donne +2 à ce test. Il envoie alors ses derniers archers sur les remparts, ce qui rendra la scène de la cour plus
          facile, et il ordonne à ses soldats de ne pas poursuivre les évadés. S’ils préfèrent le voler, ils peuvent prendre
          la lettre et une carte des collines, qui donnera +2 au premier test du scénario 2. Mais Varo les prendra pour des
          complices et enverra ses soldats à leurs trousses.
        </p>
      </BookSection>

      <BookSection title="La cour">
        <p>
          Quand le groupe redescend des étages pour s’en aller, il se retrouve sous l’arcade, au bord de la cour. Larethil y a maintenant rassemblé ses hommes et son prisonnier. C’est la grande scène du scénario.
        </p>
        <ALire>
          <p>
            Les écuries brûlent et on y voit comme en plein jour. La pluie tombe toujours, mais au milieu de la cour elle
            s’arrête à un pas du sol et s’en va en vapeur, autour de quatre soldats en armure dorée. Ils forment un carré.
            À l’intérieur du carré, il y a un homme à genoux, un Rougegarde d’une quarantaine d’années, les mains liées
            devant lui et la chemise ouverte.
          </p>
          <p>
            Une femme se tient un peu à l’écart. Elle est grande, même pour une Haut-Elfe, et sa robe claire n’a pas une
            tache. Elle vous a vus arriver. Elle finit de parler à l’un de ses soldats, elle ajuste son gant, puis elle tourne la tête vers vous. Elle n’a l’air ni surprise ni en colère.
          </p>
        </ALire>
        <p>
          « Des prisonniers, dit Larethil. On m’avait assuré que le sous-sol était réglé. » Elle ne s’adresse pas vraiment au
          groupe. « Écartez-vous de cette porte, s’il vous plaît. Je n’ai rien contre vous, et je préférerais que cela reste
          vrai. »
        </p>
        <p>
          Elle ment, puisqu’elle a l’ordre de tuer tout le monde. Mais elle est pressée, et elle préfère les faire reculer que
          perdre du temps à se battre.
        </p>
        <p>
          La vapeur vient d’un mage de bataille, posté près d’elle, qui protège l’escorte avec un sort. L’homme à genoux est Ammar. Il a relevé la tête. Il comprend que ces inconnus sont sa dernière chance et il parle très
          vite, pendant qu’un soldat le secoue pour le faire taire. « Le dossier ! Ne leur laissez pas le dossier, même si vous
          me laissez, moi. Ils construisent quelque chose là-bas. Vous m’entendez ? Ils construisent quelque chose ! »
        </p>
        <p>
          Prévenez les joueurs sans détour : s’ils attaquent Larethil et ses soldats de face, ils perdront. Ils ont tout de même
          plusieurs possibilités.
        </p>
        <p>
          La première est d’arracher Ammar à ses gardiens et de courir. C’est un test difficile, DD 15. Il passe à DD 13 si les
          archers de Varo tirent depuis les remparts, ou si quelqu’un a l’idée d’ouvrir les écuries pour lâcher les chevaux
          affolés dans la cour. Il faut faire vite, car un soldat de plus arrive à chaque tour.
        </p>
        <p>
          Si le groupe a le dossier, il peut aussi proposer un échange. Larethil accepte de rendre Ammar contre l’étui, et elle tient parole tant qu’ils sont dans le fort. Une fois dehors, elle les fera poursuivre. Le groupe ne perd pas tout, car S’rifa aura eu le temps de sortir de l’étui la feuille qui indique la ruine. Si au contraire c’est Elyndor qui a pris le dossier dans la salle des casiers, il traverse
          justement la cour pour le remettre à Larethil, et c’est la dernière occasion de le lui prendre.
        </p>
        <p>
          Enfin, ils peuvent partir sans Ammar. C’est une décision raisonnable, et vous n’avez pas à la leur faire regretter. En
          les voyant s’éloigner, Ammar sort de sa manche un petit bâtonnet d’os coupé en deux dans la longueur et le fait
          rouler vers eux. C’est un signe de reconnaissance que les caravaniers utilisent entre eux : deux personnes gardent
          chacune une moitié, et quand les deux moitiés s’emboîtent, elles savent qu’elles peuvent se faire confiance. À
          l’acte II, un allié d’Ammar possède l’autre moitié, et ce bâtonnet prouvera que les personnages viennent de sa
          part. Quant à Ammar, Larethil l’emmène vivant pour l’interroger. S’ils l’ont libéré puis abandonné dans la cour, il
          meurt quand le fort s’écroule, au sixième cran.
        </p>
      </BookSection>

      <BookSection title="Sortir">
        <p>
          Il y a deux façons de quitter le fort. Selon celle qu’ils choisissent, les personnages auront plus ou moins d’avance sur
          ceux qui les poursuivent au scénario 2. Cette avance s’appelle la Distance.
        </p>
        <p>
          Par les remparts, dont l’escalier part du coin sud-est de la cour, on sort vite, mais on court à découvert devant l’incendie et les archers ennemis vous voient. Il faut
          réussir un test d’Athlétisme DD 11 ou prendre une flèche (1d8 dégâts). La Distance de départ sera de 2.
        </p>
        <p>
          Par la poterne, la petite porte de derrière percée dans le mur ouest de la cour, on rampe dans un ancien égout. C’est plus long, et cela coûte un cran, mais
          personne ne voit les évadés sortir : la Distance de départ sera de 3. Il faut la clé, celle de Quintus ou celle de
          Brolin, ou bien crocheter la grille (DD 12). Ceux qui ont accepté le marché d’Elyndor peuvent passer par sa porte au
          nord. Elle donne aussi une Distance de 3, sans test et sans perdre de cran.
        </p>
        <p>
          Si les personnages ont ouvert à S’rifa, elle s’est faufilée dehors pendant la scène de la cour et elle les attend. Elle est trempée et elle tremble de froid. « Il y a encore des soldats devant la grande
          porte, dit-elle. S’rifa a compté neuf torches. Venez, on descend, venez. »
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Sortir de la cellule',
            competence: 'Athlétisme ou Crochetage',
            dd: 10,
            reussite: 'La grille cède sans trop de bruit, et le groupe peut attendre le bon moment pour sortir.',
            echec: 'Elle tombe sur les dalles dans un vacarme terrible. Cochez un cran, et Brolin arrive avec un garde.'
          },
          {
            situation: 'Obtenir les clés de Brolin',
            competence: 'Discours ou Vol à la tire',
            dd: 10,
            reussite: 'Il accepte de venir, ou ne s’aperçoit de rien. Les portes du sous-sol s’ouvrent toutes.',
            echec: 'Il panique et le trousseau tombe dans l’égout. On peut le repêcher, mais cela prend un cran.'
          },
          {
            situation: 'Subtiliser le dossier à Elyndor',
            competence: 'Vol à la tire ou Furtivité',
            dd: 13,
            reussite: 'Le groupe récupère l’étui, avec son cachet intact.',
            echec: 'Elyndor s’échappe avec l’étui et se souviendra de son voleur. S’rifa a tout de même sauvé un feuillet.'
          },
          {
            situation: 'Dégager Quintus',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Il peut marcher si quelqu’un le soutient, et il donne la clé de la poterne.',
            echec: 'La poutre roule du mauvais côté. Il est libre, mais celui qui la tenait prend 1d6 dégâts et l’horloge avance.'
          },
          {
            situation: 'Rallier Varo',
            competence: 'Discours',
            dd: 12,
            reussite: 'Ses archers couvrent la cour et ses hommes ne poursuivront pas le groupe.',
            echec: 'Il appelle la garde. Deux soldats entrent, et la Légion se lancera à la poursuite des évadés.'
          },
          {
            situation: 'Arracher Ammar à son escorte',
            competence: 'Athlétisme, Discours ou Illusion',
            dd: '15 (13 avec de l’aide)',
            reussite: 'Ammar court avec le groupe, les poignets encore liés.',
            echec: 'Larethil l’emmène vivant. Il a juste le temps de lancer son bâtonnet d’os au personnage le plus proche.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise en priorité celui qui porte le dossier. Elyndor a le même profil et fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et ferme les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. On ne la bat pas ce soir : elle se retire au cran 5.' }
        ]}
      />

      <BookSection title="Comment finir la séance">
        <p>
          Arrêtez-vous quand les personnages sont dehors, dans le noir, avec la pluie dans les yeux et le fort qui brûle
          derrière eux. Le jour est encore loin. Avant de ranger les dés, notez ce qui servira la prochaine fois.
        </p>
        <p>
          Notez d’abord qui possède le dossier. Si c’est le groupe, il a les trois feuilles. Si c’est le Thalmor, S’rifa cache
          celle de la ruine et n’ose pas encore le dire.
        </p>
        <p>
          Notez ensuite où se trouve Ammar. S’il est libre, il suit les personnages, avec deux côtes cassées. S’il est prisonnier,
          on l’emmène à Alinor. S’il est mort, le groupe devra se débrouiller avec le cachet pour savoir qui est derrière tout
          cela.
        </p>
        <p>
          Notez enfin ce que le Thalmor sait d’eux. Il a leur description si Brolin est allé la donner, et il a leurs noms sauf si
          Dalia les a déclarés morts. Pour finir, pensez au capitaine Varo. Si les personnages l’ont
          convaincu, les soldats de l’Empire ne les poursuivent pas et vous ajoutez 1 à leur Distance de départ. S’ils l’ont
          volé ou attaqué, ou s’il ne les a pas crus, ils auront l’Empire et le Thalmor derrière eux. S’ils ne l’ont jamais
          rencontré, seul le Thalmor les poursuit.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
