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

export const metadata: Metadata = { title: 'La Nuit où Brisegrès brûla' }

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
          Les joueurs doivent sortir vivants avant que le bâtiment s’effondre. S’ils font vite, ils arriveront dans la cour à temps pour sauver Ammar. Mais ils peuvent aussi s’arrêter en route pour récupérer leurs affaires, prendre le dossier et sauver des gens. Chaque arrêt leur fait
          perdre du temps, mais leur donne un avantage pour la suite de la campagne. Tout le scénario repose sur ce choix, et il
          apprend aux joueurs comment fonctionne le jeu : on n’a jamais le temps de tout faire, et ce qu’on a fait compte plus
          tard.
        </p>
      </BookSection>

      <BookSection title="Le secret de Fort Brisegrès">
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
          Le Thalmor cherchait ses papiers depuis l’été. Un greffier du palais impérial, qui lui vend des renseignements, a fini par lui dire où ils étaient. Il envoie la{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, une de ses meilleures officières, avec une douzaine
          d’agents. Elle doit reprendre le dossier en priorité, puis capturer Ammar. Or l’Empire et le Thalmor sont
          officiellement en paix, depuis un accord qu’on appelle le Traité de l’Or Blanc. Si l’on apprenait que des
          Hauts-Elfes ont attaqué un fort impérial, ce serait la guerre. Larethil a donc l’ordre de ne laisser aucun
          survivant, que ce soit parmi les soldats, les cuisiniers ou les prisonniers.
        </p>
      </BookSection>

      <BookSection title="Avant que tout s’embrase">
        <p>
          Prenez dix minutes pour faire le tour de la table et demandez à chacun pourquoi son personnage est en prison.
          Il peut être coupable, innocent, ou coupable d’autre chose que ce qu’on lui reproche. Demandez aussi quel objet
          on lui a confisqué en arrivant. Notez les réponses, parce que ces affaires existent : elles sont rangées dans une salle du premier étage, et les joueurs auront envie d’aller les chercher. Placez ensuite les personnages dans les cellules du sous-sol, seuls ou à deux.
        </p>
        <p>
          En attendant, personne n’a d’arme ni d’armure. Une chaîne qu’on fait tournoyer ou un barreau descellé feront
          l’affaire et comptent comme une arme légère (1d6).
        </p>
        <RuleBox title="L’horloge du fort en ruine" label="Règle">
          <p>
            Dessinez un cercle coupé en six parts, que nous appellerons des crans, et laissez-le bien en vue des joueurs. C’est
            votre horloge. Elle mesure le temps qu’il reste avant que le fort s’effondre.
          </p>
          <p>
            Vous cochez un cran chaque fois que le groupe s’arrête pour faire quelque chose de long, comme aider un blessé.
            Annoncez toujours ce prix avant que les joueurs décident. Vous en cochez un aussi quand un test est raté de 5 points
            ou plus. Quand il est raté de 1 à 4 points seulement, le personnage réussit quand même mais il le paie, et le prix
            le plus simple est là encore un cran.
          </p>
          <p>
            Le fort devient plus dangereux à mesure que l’horloge avance. Au deuxième cran, la fumée descend dans les couloirs
            et tous les tests de Perception se font à -2.
          </p>
          <p>
            Au quatrième cran, la tour sud s’effondre avec le bureau du capitaine. Si les joueurs n’ont pas encore trouvé le
            dossier, l’espion du Thalmor qui le cherchait vient de quitter la salle des casiers avec.
          </p>
          <p>
            Au cinquième cran, Larethil juge que le bâtiment ne tiendra plus et donne l’ordre du départ. Elle emmène son
            prisonnier Ammar, ainsi que le dossier si son espion le lui a rapporté. Si le groupe n’est pas encore arrivé dans la
            cour, il la verra partir sans pouvoir l’en empêcher. La scène de la cour explique comment jouer ce cas.
          </p>
          <p>
            Au sixième cran, la poterne s’écroule. C’est la petite porte de derrière, la sortie la plus discrète. Il ne reste alors que les remparts, ou la porte de l’espion pour ceux qui la connaissent, et chaque personnage reçoit 1d6 dégâts dans l’effondrement, sauf s’il réussit un test
            d’Athlétisme DD 12, c’est-à-dire s’il atteint 12 en ajoutant sa compétence d’Athlétisme au résultat d’un dé à vingt
            faces.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Réveil dans les cachots">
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
          S’rifa cache un secret, et vous en aurez besoin plus tard. Une de ces gaines débouche dans la salle où l’on range les
          affaires confisquées. Il y a trois semaines, juste avant son arrestation, elle y a trouvé un bel étui de cuir et l’a
          ouvert en espérant de l’argent. Il contenait trois feuilles, dont une qui ressemblait à une carte au trésor. Elle l’a
          recopiée, puis elle a recollé le cachet de cire du mieux qu’elle a pu pour que personne ne remarque sa visite. Elle ignore que c’est le dossier que le
          Thalmor est venu reprendre cette nuit. Elle a même recopié le dessin du cachet, trois plumes autour d’un œil, parce qu’elle le trouvait joli. La copie est toujours cousue dans la doublure de sa veste. Elle n’en parle pas
          ce soir, mais grâce à elle, le groupe retrouvera la ruine de l’acte II même s’il perd le dossier.
        </p>
        <p>
          Si les personnages prennent l’épingle et refusent ensuite de lui ouvrir, elle finit par sortir toute seule : la
          prochaine secousse fait tomber sa grille. Elle fuira de son côté et leur en voudra au scénario suivant.
        </p>
        <p>
          Il y a aussi quatre autres détenus dans le couloir. Quand ils voient des portes s’ouvrir, ils tapent sur leurs
          barreaux et supplient qu’on les libère aussi. Le faire prend du temps et coûte un cran, mais cela aide le groupe :
          ces hommes partiront en courant dans tous les sens, les soldats leur courront après, et le prochain test de
          Furtivité se fera à +2. Si les personnages les abandonnent, il n’y aura pas de conséquence en jeu. Décrivez
          simplement les visages derrière les grilles au moment où ils passent devant. L’un d’eux est un grand gaillard à l’oreille abîmée, et un de ses amis leur demandera de ses nouvelles au scénario 2.
        </p>

        <BookHeading>Le gardien aux mauvaises affaires</BookHeading>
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

      <BookSection title="À travers les étages en feu">
        <p>
          À partir d’ici, les joueurs vont où ils veulent. S’rifa ou Brolin peuvent leur expliquer ce qu’il y a dans le fort. Au
          premier étage se trouvent la salle des casiers, où l’on a rangé leurs affaires, et l’infirmerie, qui est en face. Le
          bureau du capitaine est dans la tour sud. Pour sortir, il faudra de toute façon passer par la cour, au rez-de-chaussée. L’escalier des cachots débouche sous une arcade, au bord de cette cour, et un second escalier, tout près, monte au premier étage. À ce moment-là, la fumée et la pluie cachent les personnages, et ils peuvent passer de l’un à l’autre sans test. Les gaines d’entretien de S’rifa relient aussi le sous-sol à la salle des casiers. Montrez-leur l’horloge et dites-leur franchement qu’ils n’auront pas le temps d’aller
          partout. Dites-leur aussi ce que chaque endroit peut leur rapporter, pour qu’ils choisissent en connaissance de cause.
        </p>

        <BookHeading>Une lueur au fond des casiers</BookHeading>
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
          Un test de Perception DD 12 permet alors de remarquer une lueur au fond de la pièce. Quelqu’un fouille les dernières
          étagères en cachant sa lampe avec sa main. Dalia, qui surveillait la porte, ne l’a pas vu entrer, et pour cause : il
          est passé par la gaine d’entretien. C’est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion déguisé en
          marchand à qui Brolin a vendu le plan du fort. Larethil l’a envoyé en avant, avec une seule mission : retrouver le
          dossier pendant que ses soldats occupent la garnison. Il vient de mettre la main dessus. Si personne ne le remarque,
          il repart par la gaine et rejoint Larethil dans la cour avec l’étui sous son manteau.
        </p>
        <p>
          S’il est découvert, il se retrouve seul face à tout un groupe et il préfère discuter. Il propose un marché : si on le
          laisse partir avec le dossier, il indique une petite porte au nord du fort que ses collègues ne surveillent pas. Il
          dit la vérité. Les joueurs qui acceptent pourront quitter le fort par là, sans test et sans perdre de temps. En
          échange, le Thalmor récupère ses preuves, et Elyndor aura bien vu leurs visages. Il s’en servira au scénario 3, quand
          il viendra les chercher dans le village où ils se seront réfugiés.
        </p>
        <p>
          Ils peuvent aussi lui voler l’étui ou se battre pour l’avoir. Dans ce cas, il ne cherche pas à gagner. Il s’enfuit dès
          qu’il a perdu la moitié de sa Santé, et il laisse tomber l’étui pour qu’on ne le poursuive pas.
        </p>
        <RuleBox title="Les trois feuilles du dossier" label="Invention de campagne">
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
            Si le groupe repart sans le dossier, la campagne continue quand même, puisque S’rifa garde une copie de la deuxième
            feuille, celle de la ruine. Elle l’avouera au scénario 2 ou 3. Le groupe aura seulement perdu les preuves contre le
            Thalmor, et il aura plus de mal à se faire croire.
          </p>
          <p>
            Conseillez aussi aux joueurs qui ont l’étui de garder le cachet de cire, même cassé. En ville, à l’acte II, il
            prouvera à leurs futurs alliés qu’ils disent la vérité.
          </p>
        </RuleBox>

        <BookHeading>Quintus sous les décombres</BookHeading>
        <p>
          La pièce brûle déjà par un coin. Quintus Arle, un légionnaire de dix-neuf ans, est couché sur le dos avec une
          poutre en travers de la jambe, et il a cessé de crier parce que la fumée le fait tousser. « Hé ! Par ici ! » Il voit les haillons, comprend à qui il a affaire et se met à parler plus vite. « Je suis Quintus. Je vous descendais l’eau, le mardi, vous vous rappelez ? Ne partez pas. J’ai essayé de tirer dessus, ça ne bouge pas. S’il vous plaît, ne partez pas. »
        </p>
        <p>
          La poutre est lourde, et la soulever coûte un cran. Quintus porte autour du cou la clé de la poterne, la petite
          porte de derrière par laquelle on peut quitter le fort. S’ils le dégagent, il la leur donne aussitôt. Ils peuvent
          aussi prendre la clé et le laisser là. Mais d’autres soldats en fuite passent dans le couloir et voient la scène. Le
          lendemain matin, à Puits-Maigre, le village où les personnages iront se réfugier au scénario 3, tout le monde
          racontera que des évadés ont abandonné un gamin dans les flammes, et on les accueillera beaucoup moins bien.
        </p>

        <BookHeading>Le dernier feu du capitaine Varo</BookHeading>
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
          et a préféré le cacher. Elle est signée du conseiller Daro. Ils le rencontreront au scénario 8, et cette lettre leur donnera alors un moyen de pression sur lui.
        </p>
        <p>
          Si les personnages arrivent à convaincre Varo qu’ils ont le même ennemi, il les aide. Lui montrer le cachet du dossier
          donne +2 à ce test. Il envoie alors ses derniers archers sur les remparts, ce qui rendra la scène de la cour plus
          facile, et il ordonne à ses soldats de ne pas poursuivre les évadés. Il leur donne aussi la lettre du Conseil, parce qu’il ne veut plus garder ce secret pour lui. S’ils préfèrent le voler, ils peuvent prendre
          la lettre et une carte des collines, qui donnera +2 au premier test du scénario 2. Mais Varo les prendra pour des
          complices du Thalmor et enverra ses soldats à leurs trousses.
        </p>
      </BookSection>

      <BookSection title="L’homme à genoux dans la cour">
        <p>
          Toutes les sorties du fort donnent sur la cour, alors le groupe finit forcément par y revenir. Au début de la nuit, la
          fumée et la pluie le cachaient. Maintenant, les écuries brûlent et éclairent tout. Larethil, l’officière qui commande
          l’attaque, a rassemblé ses soldats au milieu de la cour. Ils ont trouvé Ammar al-Rihad, l’homme qui avait volé le
          dossier, et ils s’apprêtent à l’emmener. Les joueurs doivent décider s’ils risquent leur vie pour lui.
        </p>
        <p>
          Jouez cette scène si l’horloge est au quatrième cran ou avant. Si elle est déjà au cinquième, passez directement au
          dernier paragraphe de cette partie.
        </p>
        <ALire>
          <p>
            Vous arrivez sous l’arcade, au bord de la cour, et vous vous arrêtez. Les écuries brûlent et on y voit comme en plein
            jour. Au milieu de la cour, la pluie ne touche plus le sol : elle se change en vapeur au-dessus de quatre soldats en
            armure dorée, protégés par la magie d’un cinquième elfe qui garde les bras levés. Les quatre soldats entourent un
            homme à genoux. C’est un Rougegarde d’une quarantaine d’années, les mains liées et la chemise déchirée. Vous ne
            l’avez jamais vu dans les cachots.
          </p>
          <p>
            Une femme se tient à côté d’eux. C’est une Haut-Elfe, très grande, dans une robe claire qui n’a pas une tache. Elle
            donne un ordre à l’un des soldats, puis elle tourne la tête et vous regarde. Elle n’a l’air ni surprise ni en
            colère.
          </p>
        </ALire>
        <p>
          « Des prisonniers, dit Larethil. On m’avait assuré que le sous-sol était réglé. » Elle parle à ses hommes plus qu’au
          groupe. « Je suis venue chercher cet homme, et je l’ai. Je n’ai rien contre vous. Retournez à l’intérieur, et personne
          ne vous fera de mal. »
        </p>
        <p>
          Elle ment, puisqu’elle a l’ordre de tuer tous les témoins. Mais elle est pressée de partir avec son prisonnier, et elle
          préfère les voir reculer dans un bâtiment qui va s’écrouler sur eux que de perdre du temps à se battre.
        </p>
        <p>
          L’homme à genoux comprend que ces inconnus sont sa dernière chance. « Je m’appelle Ammar ! crie-t-il. Je leur ai volé un
          dossier, c’est pour ça qu’ils sont là, c’est pour ça qu’ils tuent tout le monde ! Ils construisent quelque chose, à
          Alinor, quelque chose d’énorme ! Il faut que quelqu’un le sache ! » Un soldat le frappe au ventre et il se tait.
        </p>
        <p>
          Prévenez les joueurs sans détour : s’ils attaquent toute l’escorte de face, ils perdront. Trois possibilités s’offrent
          à eux.
        </p>

        <BookHeading>Arracher Ammar à ses gardiens</BookHeading>
        <p>
          Quelqu’un se jette sur les soldats, coupe la corde d’Ammar et repart en courant avec lui. C’est un test difficile, DD
          15. Il passe à DD 13 si le groupe reçoit de l’aide. Cette aide peut venir du capitaine Varo : s’ils l’ont convaincu
          tout à l’heure, dans son bureau, ses archers tirent maintenant depuis les remparts. Elle peut aussi venir des écuries,
          si un personnage a l’idée d’en ouvrir les portes pour lâcher les chevaux affolés au milieu des elfes.
        </p>
        <p>
          Ammar libre, c’est un allié qui connaît toute l’affaire. Il expliquera au scénario 3 ce que contient le dossier et chez
          qui demander de l’aide. Il a cependant deux côtes cassées et il ralentira le groupe pendant la fuite.
        </p>

        <BookHeading>Un prisonnier contre un secret</BookHeading>
        <p>
          Si le groupe a pris l’étui à Elyndor, il peut le proposer à Larethil en échange du prisonnier. Elle accepte, parce que
          le dossier compte plus que l’homme pour ses chefs. Elle rend Ammar et laisse le groupe quitter la cour. Sa parole
          s’arrête là : dès qu’elle aura fait sortir ses soldats du fort, elle les lancera à leur poursuite, comme elle l’aurait
          fait de toute façon.
        </p>
        <p>
          Si au contraire Elyndor a gardé l’étui, il arrive à ce moment-là et traverse la cour pour le remettre à Larethil. C’est
          la dernière occasion de le lui prendre, avec le même test que dans la salle des casiers, mais sous les yeux de tous les
          soldats.
        </p>

        <BookHeading>Laisser Ammar derrière soi</BookHeading>
        <p>
          Les personnages peuvent aussi décider qu’ils n’y arriveront pas. C’est une décision raisonnable, et vous n’avez pas à la
          leur faire regretter. Larethil les laisse reculer, puis emmène Ammar vivant à Alinor pour l’interroger. Personne ne le
          reverra avant longtemps.
        </p>
        <p>
          Avant qu’on le relève, Ammar fait tomber de sa manche un petit bâtonnet d’os et le pousse du pied vers eux. C’est un
          signe de reconnaissance de caravaniers. On coupe un os en deux dans la longueur, deux amis en gardent chacun une moitié,
          et le jour où quelqu’un présente la moitié qui manque, on sait qu’il vient de la part de l’autre. L’ami qui possède la
          seconde moitié vit dans la ville où se passera l’acte II. Quand les personnages lui montreront l’os, il saura qu’il peut
          leur faire confiance.
        </p>

        <BookHeading>Arriver trop tard dans la cour</BookHeading>
        <p>
          Si l’horloge a atteint le cinquième cran, Larethil est déjà en train de partir. Les personnages voient de loin ses
          soldats franchir la grande porte en traînant un homme aux mains liées. Il se retourne, il voit des gens en haillons sous
          l’arcade, et il a juste le temps de lâcher quelque chose dans la boue. C’est Ammar, et c’est le bâtonnet d’os dont on
          vient de parler. Personne ne peut plus le rattraper. En revanche, la cour est vide, et le groupe peut la traverser sans
          que personne ne l’attaque.
        </p>
      </BookSection>

      <BookSection title="Les chemins de la liberté">
        <p>
          Il ne reste plus qu’à sortir. Larethil a placé des soldats devant la grande porte, donc il faut passer ailleurs. Le
          chemin choisi décide de l’avance que les personnages auront sur leurs poursuivants au début du scénario 2, qui raconte
          cette poursuite dans les collines. Nous appelons cette avance la Distance : plus le chiffre est grand, plus ils sont
          loin devant.
        </p>

        <BookHeading>Course sur les remparts</BookHeading>
        <p>
          L’escalier part du coin sud-est de la cour. C’est le chemin le plus rapide et il ne coûte aucun cran, mais on y court à
          découvert, éclairé par l’incendie, et les archers ennemis voient tout. Chaque personnage réussit un test d’Athlétisme DD
          11 ou reçoit une flèche (1d8 dégâts). Comme on les a vus partir, la Distance commence à 2.
        </p>

        <BookHeading>Le vieil égout de la poterne</BookHeading>
        <p>
          La poterne est la petite porte de derrière, percée dans le mur ouest de la cour. Elle donne sur un ancien égout où il
          faut ramper. Ce chemin est plus long et coûte un cran, mais personne ne voit les évadés sortir, si bien que la Distance commence à 3. Si ce cran est le sixième, le groupe passe de justesse et l’égout s’effondre derrière lui sans blesser personne. La porte est fermée par une grille. On l’ouvre avec la clé que Quintus portait autour du cou, avec le
          trousseau de Brolin, ou en crochetant la serrure (DD 12).
        </p>

        <BookHeading>La porte de l’espion</BookHeading>
        <p>
          Seuls les groupes qui ont laissé Elyndor partir avec le dossier connaissent la petite porte du nord, puisque c’est ce
          qu’il leur a donné en échange. Elle ne demande aucun test, ne coûte aucun cran, et la Distance commence à 3.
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
            reussite: 'Le groupe récupère l’étui, avec son cachet de cire.',
            echec: 'Elyndor s’échappe avec l’étui et se souviendra de son voleur. Le groupe devra compter sur la copie de S’rifa pour retrouver la ruine.'
          },
          {
            situation: 'Dégager Quintus',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Il peut marcher si quelqu’un le soutient, et il donne la clé de la poterne.',
            echec: 'La poutre roule du mauvais côté. Quintus est libre, mais celui qui la tenait reçoit 1d6 dégâts et l’horloge avance d’un cran de plus.'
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

      <BookSection title="Sous la pluie devant le fort en feu">
        <p>
          La séance se termine quand le groupe est dehors. Gardez un quart d’heure pour cette fin, parce que les joueurs viennent
          de courir pendant trois heures et qu’ils ont besoin de comprendre ce qui leur est arrivé.
        </p>
        <ALire>
          <p>
            Vous courez jusqu’aux premiers rochers et vous vous laissez tomber derrière. Au-dessus de vous, le fort brûle. Le dernier pan de la grande tour penche, il reste un moment comme ça, et il s’écroule dans la cour que vous venez de traverser. Vous sentez le
            choc dans le sol.
          </p>
          <p>
            Hier soir, vous étiez des prisonniers et vous ne connaissiez même pas le nom de votre voisin de cellule. Maintenant
            vous êtes libres, il pleut, et il fait encore nuit pour des heures. En haut de la pente, la grande porte s’ouvre. Des
            soldats en sortent avec des torches, un par un, et ils regardent vers le bas de la montagne.
          </p>
        </ALire>
        <p>
          Laissez ensuite quelqu’un résumer la situation à voix haute, pour que tous les joueurs repartent avec la même histoire
          en tête. Si S’rifa est là, c’est elle, parce qu’elle connaît la région. Elle s’est faufilée dehors pendant la scène de
          la cour et elle les attendait derrière les rochers.
        </p>
        <p>
          « Ces elfes tuent tous ceux qu’ils trouvent, dit-elle. Les soldats, le cuisinier, tout le monde. Vous, vous les avez vus
          faire. Alors ils vont vous courir après, c’est obligé. »
        </p>
        <p>
          Elle montre la pente de l’autre côté, à l’ouest. « La frontière est en bas. Après, c’est Lenclume, et là-bas on déteste
          les Hauts-Elfes. Ils n’oseront pas s’y montrer en plein jour. Il y a un village, Puits-Maigre, S’rifa y connaît une
          auberge. Il faut y être demain matin. Vous tenez debout ? Bon. Alors on y va. »
        </p>
        <p>
          Si S’rifa n’est pas avec eux, laissez parler Ammar, Brolin ou le soldat Quintus, s’ils ont suivi le groupe.
          Sinon, dites-les vous-même aux joueurs : à force d’écouter les gardes parler, leurs personnages savent où se
          trouvent la frontière et le village.
        </p>
        <p>
          Voilà où ils en sont. Ils ont vu le Thalmor attaquer un fort impérial, ce que personne ne doit savoir. Ils doivent
          atteindre la frontière avant le jour. Le scénario 2 commence à cet instant, quand les torches se mettent à descendre
          vers eux.
        </p>
      </BookSection>

      <BookSection title="Ce que la nuit laisse derrière elle">
        <p>
          Avant de ranger les dés, relisez cette liste et gardez seulement les lignes qui correspondent à votre partie. Montrez-la
          aux joueurs si vous voulez : ils verront que chaque arrêt dans le fort leur a servi à quelque chose. Chaque personnage
          gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a pris le dossier.',
              change: 'Il possède les trois feuilles et le cachet de cire. Il pourra prouver ce que prépare le Thalmor, mais Larethil le poursuivra pour les reprendre.',
              quand: 'Scénarios 2 à 4'
            },
            {
              fait: 'Le Thalmor a gardé le dossier.',
              change: 'S’rifa a une copie de la feuille qui indique la ruine. Elle l’avouera pendant la fuite ou au village.',
              quand: 'Scénario 2 ou 3'
            },
            {
              fait: 'Ammar est libre.',
              change: 'Il marche avec le groupe malgré ses côtes cassées. Au village, il expliquera l’affaire et donnera le nom de deux personnes à aller voir.',
              quand: 'Scénarios 2 et 3'
            },
            {
              fait: 'Ammar a été emmené par Larethil.',
              change: 'Le groupe a son bâtonnet d’os, qui lui servira à se faire reconnaître en ville. Quelqu’un d’autre lui donnera les deux noms.',
              quand: 'Scénarios 3 et 4'
            },
            {
              fait: 'Le groupe a porté les blessés de la sergente Dalia.',
              change: 'Elle a inscrit les personnages parmi les morts du registre. Le Thalmor ne connaît pas leurs noms.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a sauvé Quintus de l’incendie.',
              change: 'Il part soigner sa jambe chez sa famille, dans la vallée, et raconte partout que des évadés l’ont sauvé.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a laissé Quintus sous la poutre.',
              change: 'Des soldats l’ont vu et le racontent. Au village, on accueillera mal les personnages.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le capitaine Varo a cru le groupe.',
              change: 'Il envoie ses soldats chercher les évadés du mauvais côté de la montagne. Ajoutez 1 à la Distance de départ.',
              quand: 'Scénario 2'
            },
            {
              fait: 'Le groupe a la lettre du Conseil trouvée chez Varo.',
              change: 'Elle prouve que le conseiller Daro a fait enfermer Ammar en secret. Elle donnera +2 pour lui parler, à lui ou à la légate Serena.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Varo a été volé, attaqué ou n’a pas cru le groupe.',
              change: 'Il prend les évadés pour des complices du Thalmor. Des soldats de l’Empire les poursuivent en plus des elfes.',
              quand: 'Scénario 2'
            },
            {
              fait: 'Le gardien Brolin a été volé et abandonné.',
              change: 'Il décrit les évadés au Thalmor pour sauver sa peau. Leurs portraits seront ressemblants sur l’avis de recherche affiché au village.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a tenu sa promesse à S’rifa.',
              change: 'Elle guide les personnages dans les collines, où elle leur donnera +2 à un test.',
              quand: 'Scénario 2'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
