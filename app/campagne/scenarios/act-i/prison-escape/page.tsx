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
          Il peut être coupable, innocent, ou coupable d’autre chose que ce qu’on lui reproche. Demandez aussi quel objet on lui a confisqué en arrivant, et notez les réponses. Ces affaires sont rangées dans une salle du premier étage, et les joueurs auront envie d’aller les chercher. Placez ensuite les personnages dans les cellules du sous-sol, seuls ou à deux.
        </p>
        <p>
          En attendant, personne n’a d’arme ni d’armure. Les personnages ont aussi des fers aux poignets, qui les gênent même une fois sortis de leur cellule. Celui qui les porte subit -2 à ses tests d’Athlétisme. Une clé du trousseau de Brolin, le gardien, les ouvre en quelques secondes, et une autre est accrochée dans la salle des casiers. Sans l’une de ces clés, il faudra les garder pendant la fuite. Une chaîne qu’on fait tournoyer ou un barreau descellé feront
          l’affaire et comptent comme une arme légère (1d6).
        </p>
        <RuleBox title="L’horloge du fort en ruine" label="Règle">
          <p>
            Dessinez un cercle coupé en six parts, que nous appellerons des crans, et laissez-le bien en vue des joueurs. C’est
            votre horloge. Elle mesure le temps qu’il reste avant que le fort s’effondre.
          </p>
          <p>
            Vous cochez un cran chaque fois que le groupe s’arrête pour faire quelque chose de long, comme aider un blessé.
            Annoncez toujours ce prix avant que les joueurs décident. Vous en cochez un aussi quand un test est raté de 5 points ou plus. Quand il est raté de 1 à 4 points seulement, le personnage réussit quand même mais il le paie, et le prix le plus simple est là encore un cran. Les jets faits pour attaquer ou pour éviter un coup ne font pas avancer l’horloge.
          </p>
          <p>
            Le fort devient plus dangereux à mesure que l’horloge avance. Au deuxième cran, la fumée descend dans les couloirs, on y voit mal et tous les tests de Perception se font à -2.
          </p>
          <p>
            Au quatrième cran, la tour sud s’effondre avec le bureau du capitaine Varo, qui commande le fort. Au même moment, si les joueurs n’ont pas encore trouvé le dossier, l’espion que Larethil avait envoyé le chercher quitte la salle des casiers en l’emportant.
          </p>
          <p>
            Au cinquième cran, Larethil juge que le bâtiment ne tiendra plus et donne l’ordre du départ. Elle emmène son
            prisonnier Ammar, ainsi que le dossier si son espion le lui a rapporté. Si le groupe n’est pas encore arrivé dans la cour, il la verra partir sans pouvoir l’en empêcher, et vous jouerez le passage « Arriver trop tard dans la cour ». S’il est déjà devant elle et qu’Ammar est encore prisonnier, elle s’en va aussitôt avec lui.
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
            vient d’une torche que le gardien a pensé, pour une fois, à accrocher près de l’escalier. On voit la paille mouillée, les barreaux mangés de rouille, et les mains de votre voisin d’en face posées sur la
            grille. Au-dessus, il pleut si fort qu’on entend l’eau courir dans les murs.
          </p>
          <p>
            Vous étiez en train de vous endormir quand le sol a bougé. Quelque chose d’énorme a cogné dans les étages, et la poussière qui tombe du plafond vous colle au visage. Pendant quelques secondes, plus personne ne parle dans le couloir. Ensuite, vous entendez les soldats du fort crier des ordres. D’autres voix leur répondent, plus calmes, dans la langue des Hauts-Elfes, que personne ne devrait parler dans un fort de l’Empire.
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
          glisser sur les dalles si on lui promet d’ouvrir sa porte juste après. Cette épingle pourrait aussi venir à bout des fers, mais il faudrait plusieurs minutes de calme pour chacun, et personne ne les a cette nuit.
        </p>
        <p>
          « S’rifa a de quoi ouvrir vos serrures, chuchote-t-elle. Elle vous le prête, mais vous lui ouvrez sa porte juste après. Juste après, hein, pas quand vous y penserez. Le gardien, Brolin, elle le payait pour qu’il laisse passer ses caisses. Il prenait l’argent et il disait qu’elle pouvait compter sur lui. Et puis il a eu peur de se faire prendre, alors il l’a dénoncée, et voilà pourquoi elle est ici. Donc maintenant, S’rifa veut qu’on lui promette. Sur votre mère, sur qui vous voulez. »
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
          Si les personnages prennent l’épingle et refusent ensuite de lui ouvrir, ou s’ils partent sans elle, elle finit par sortir toute seule, parce que la
          prochaine secousse fait tomber sa grille. Elle s’enfuit de son côté, leur en veut et arrive avant eux à Puits-Maigre, le village où ils se réfugieront au scénario 3.
        </p>
        <p>
          S’ils tiennent leur promesse, elle les accompagne dans les étages, répond à leurs questions sur le fort et passe devant dans les gaines. Elle s’éclipsera au moment d’entrer dans la cour, parce qu’elle préfère se faufiler dehors sans passer devant les soldats. Ils la retrouveront dehors, à la fin de la soirée.
        </p>
        <p>
          Il y a aussi quatre autres détenus dans le couloir. Quand ils voient des portes s’ouvrir, ils tapent sur leurs
          barreaux et supplient qu’on les libère aussi. Le faire prend du temps et coûte un cran, mais cela aide le groupe :
          ces hommes partiront en courant dans tous les sens, les soldats leur courront après, et le prochain test de
          Furtivité se fera à +2. Si les personnages les abandonnent, il n’y aura pas de conséquence en jeu. Décrivez
          simplement les visages derrière les grilles au moment où ils passent devant. Que les joueurs les libèrent ou non, faites-leur remarquer parmi ces hommes un grand gaillard à l’oreille abîmée. Un de ses amis leur demandera de ses nouvelles au scénario 2.
        </p>

        <BookHeading>Le gardien aux mauvaises affaires</BookHeading>
        <p>
          Le groupe n’a pas fait vingt pas que <Pnj slug="warden-brolin">Brolin</Pnj> dévale l’escalier. C’est un gros
          homme essoufflé, qui garde les cachots et qui s’est toujours arrangé pour que son travail lui rapporte un peu plus
          que sa solde. Il est descendu se cacher parce que les attaquants tuent tout le monde là-haut. Il ne s’attendait pas à trouver les cellules ouvertes, et il reste planté sur la dernière marche, le trousseau serré contre lui. Quand il aperçoit S’rifa, qu’il a dénoncée, il regarde ailleurs.
        </p>
        <p>
          « Bon. Bon, écoutez, retournez là-dedans et je dirai que je n’ai rien vu. D’accord ? C’est moi qui ai les clés,
          alors c’est moi qui… » Un éclair bleu passe dans la cage d’escalier derrière lui, sans un bruit de tonnerre. Il
          rentre la tête dans les épaules. « Par tous les dieux, les elfes sont déjà en bas de la tour. Vous savez vous battre, vous,
          non ? »
        </p>
        <p>
          Brolin est terrorisé et il voudrait que les personnages le protègent, mais il est trop fier pour le demander. À eux de
          décider ce qu’ils font de lui.
        </p>
        <p>
          S’ils l’emmènent, il leur retire leurs fers et leur ouvre avec ses clés toutes les portes jusqu’à la sortie. Au bout d’un moment, une fois qu’il
          se sent un peu en sécurité, il finit par leur avouer une bêtise. Il y a un mois, un marchand elfe lui a offert une
          belle somme contre un plan du fort, celui où figurent les gaines d’entretien, et il le lui a vendu. Cette nuit, il
          vient de comprendre que ce marchand était un espion du Thalmor, et que les attaquants sont entrés par là. C’est
          donc en partie sa faute, et il le sait. Cette information prévient aussi les joueurs qu’un ennemi circule déjà
          dans les murs : ils vont bientôt tomber sur lui.
        </p>
        <p>
          Ils peuvent aussi se contenter de lui prendre ses clés, soit en les volant discrètement, soit en le menaçant. Il n’est
          pas courageux et les donnera vite. Une fois le trousseau en main, ils peuvent ouvrir leurs fers. Le danger vient après. Si on l’abandonne là, volé et humilié, il ira trouver les
          soldats du Thalmor pour sauver sa peau et leur décrira les évadés un par un. Au scénario 3, les personnages
          découvriront leurs têtes sur un avis de recherche placardé dans un village, avec une récompense. Grâce à Brolin, les
          portraits seront ressemblants, et il leur sera bien plus difficile de passer inaperçus.
        </p>
        <p>
          Un dernier détail servira au scénario 2. Après le départ du groupe, les elfes tueront un légionnaire nommé Marcus au pied de l’escalier des cachots. Son ami, le caporal Decius, trouvera le corps à côté des cellules ouvertes et accusera les évadés. Les personnages n’en savent rien pour l’instant, alors gardez-le pour vous.
        </p>
      </BookSection>

      <BookSection title="À travers les étages en feu">
        <p>
          À partir d’ici, les joueurs vont où ils veulent. S’rifa ou Brolin peuvent leur expliquer ce qu’il y a dans le fort. Au
          premier étage se trouvent la salle des casiers, où l’on a rangé leurs affaires, et l’infirmerie, qui est en face. Le
          bureau du capitaine est dans la tour sud. Pour sortir, il faudra de toute façon passer par la cour, au rez-de-chaussée. L’escalier des cachots débouche sous une arcade, au bord de cette cour, et un second escalier, tout près, monte au premier étage. À ce moment de la nuit, la fumée et la pluie cachent les personnages, et ils peuvent passer de l’un à l’autre sans test. Les gaines d’entretien de S’rifa relient aussi le sous-sol à la salle des casiers, pour ceux qui préfèrent ne pas se montrer dehors.
        </p>
        <p>
          Montrez-leur l’horloge et dites-leur franchement qu’ils n’auront pas le temps d’aller
          partout. Dites-leur aussi ce que chaque endroit peut leur rapporter, pour qu’ils choisissent en connaissance de cause.
        </p>

        <BookHeading>Une lueur au fond des casiers</BookHeading>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, une légionnaire du fort, garde la salle des casiers. Elle a poussé un banc en travers de la porte et elle se tient derrière, l’épée à la main. Elle a peut-être trente ans, le visage noir de suie, et la voix de quelqu’un
          qui n’a pas dormi depuis deux jours. Deux légionnaires sont assis contre le mur, dans leur sang. Elle a compris
          depuis un moment que le fort était perdu, et elle ne pense plus qu’à ces deux garçons qu’elle ne peut pas porter
          seule.
        </p>
        <p>
          « Je sais d’où vous sortez, ne me racontez pas d’histoires. » Elle regarde leurs mains, puis leurs épaules.
          « L’infirmerie est juste en face. Aidez-moi à les y emmener et vous reprendrez vos affaires. Et puis j’ai le registre des prisonniers, là, sous le banc. J’écrirai que vous êtes morts cette nuit dans l’incendie, comme ça personne ne vous cherchera. »
        </p>
        <p>
          L’aider à porter ses blessés prend un cran. En ouvrant l’infirmerie, on découvre qu’elle brûle et qu’un soldat y est coincé, ce que raconte la scène suivante. Dalia installe alors ses deux hommes dans le couloir et les panse sur place. Elle s’en sortira avec eux, et les personnages auront de ses nouvelles à la fin du scénario 3. Elle tient tout de même parole : elle ouvre la porte des casiers, puis elle prend le
          registre des prisonniers, demande à chacun son nom et écrit à côté qu’il est mort cette nuit dans l’incendie. C’est
          un vrai cadeau. Le Thalmor fouillera ce registre avant de partir. Il saura que des prisonniers se sont enfuis, mais il ne saura pas lesquels, et leurs noms ne
          figureront pas sur l’avis de recherche affiché contre eux au scénario 3. Si le groupe préfère forcer le passage, Dalia recule pour
          protéger ses hommes et laisse les personnages reprendre leurs affaires, mais elle n’écrit rien, et le Thalmor
          connaîtra leurs noms. Elle survit aussi dans ce cas.
        </p>
        <p>
          Dans la salle, chacun retrouve ce qu’on lui avait pris en arrivant, rangé dans un casier avec une étiquette à son nom.
          Demandez à chaque joueur ce que son personnage attrape en premier. Une clé pendue à un clou, près de la porte, ouvre les fers de ceux qui en portent encore.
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
          S’il est découvert, il se retrouve seul face à tout un groupe et il préfère discuter. Il propose un marché : si on le laisse partir avec le dossier, il indique une petite porte, dans le mur nord de la cour, que ses collègues ne surveillent pas. Il
          dit la vérité. Les joueurs qui acceptent pourront quitter le fort par là, sans test et sans perdre de temps. En
          échange, le Thalmor récupère ses preuves, et Elyndor aura bien vu leurs visages. Il s’en servira au scénario 3, quand
          il viendra les chercher dans le village où ils se seront réfugiés.
        </p>
        <p>
          Ils peuvent aussi lui voler l’étui ou se battre pour l’avoir. Dans ce cas, il ne cherche pas à gagner. Il s’enfuit dès
          qu’il a perdu la moitié de sa Santé, et il laisse tomber l’étui pour qu’on ne le poursuive pas. Si on le vole ou si on le bat, il devra avouer à Larethil que des prisonniers ont le dossier, et c’est pour cela qu’elle les poursuivra avec autant d’acharnement au scénario 2.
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
            feuille, celle de la ruine. Elle l’avouera au scénario 2 ou 3. Le groupe aura seulement perdu les preuves contre le Thalmor, et ses futurs alliés auront plus de mal à le croire.
          </p>
          <p>
            Conseillez aussi aux joueurs qui ont l’étui de garder le cachet de cire, même cassé. En ville, à l’acte II, il
            prouvera à leurs futurs alliés qu’ils disent la vérité.
          </p>
        </RuleBox>

        <BookHeading>Quintus sous les décombres</BookHeading>
        <p>
          Cette scène se passe dans l’infirmerie, juste en face de la salle des casiers. Si le groupe n’y vient pas avec Dalia, il entend quelqu’un tousser derrière la porte en passant dans le couloir. La pièce brûle déjà par un coin. Quintus Arle, un légionnaire de dix-neuf ans, est couché sur le dos avec une
          poutre en travers de la jambe, et il a cessé de crier parce que la fumée le fait tousser. « Hé ! Par ici ! » Il voit les haillons, comprend qu’il a affaire à des prisonniers et se met à parler plus vite. « Je suis Quintus. C’est moi qui vous descendais l’eau, le mardi, vous vous rappelez ? J’ai la jambe coincée. J’ai essayé de pousser la poutre et elle ne bouge pas, tout seul je n’y arriverai jamais. S’il vous plaît, ne partez pas. »
        </p>
        <p>
          La poutre est lourde. La soulever coûte un cran et demande un test d’Athlétisme DD 12. Quintus porte autour du cou la clé de la poterne, la petite
          porte de derrière par laquelle on peut quitter le fort. S’ils le dégagent, il la leur donne aussitôt, et il peut les suivre dehors si quelqu’un le soutient. Ils peuvent
          aussi prendre la clé et le laisser là. Mais d’autres soldats en fuite passent dans le couloir et voient la scène. Le
          lendemain matin, à Puits-Maigre, le village où les personnages iront se réfugier au scénario 3, tout le monde
          racontera que des évadés ont abandonné un gamin dans les flammes, et on les accueillera beaucoup moins bien.
        </p>

        <BookHeading>Le dernier feu du capitaine Varo</BookHeading>
        <p>
          Cette scène est facultative. Elle se passe dans la tour sud, au bout du couloir du premier étage, et elle n’est plus possible après le quatrième cran, puisque la tour s’effondre. Le commandant du fort, le{' '}
          <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> est agenouillé devant son poêle et y enfourne des
          papiers par poignées. Il a posé son épée à côté de lui. Quand la porte s’ouvre, il ne se relève même pas tout de
          suite.
        </p>
        <p>
          « Si c’est vous qui avez fait entrer ces elfes chez moi, je vous pendrai de mes mains. » Il se retourne, voit les
          haillons, les marques des fers sur les poignets, et sa colère retombe d’un coup. « Non. Évidemment que non. Alors
          dites-moi ce que vous avez vu en bas, parce que je n’arrive pas à comprendre ce qu’ils viennent chercher. »
        </p>
        <p>
          En réalité, Varo a sa petite idée. Il y a des mois, le Conseil des Anciens, qui gouverne l’Empire avec l’empereur, lui
          a envoyé une lettre. Elle lui ordonnait de garder Ammar en secret, sans donner de raison, et il a obéi. Il devine
          maintenant que c’est à cause de ce prisonnier que ses hommes sont en train de mourir, et il en a honte. Cette lettre
          est posée à part, sur la table. C’est le seul papier qu’il n’arrive pas à brûler, parce qu’il prouve qu’il a obéi à un ordre. Si les joueurs la lisent, ils apprennent que quelqu’un de haut placé connaissait le dossier
          et a préféré le cacher. Elle est signée du conseiller Daro. Ils le rencontreront au scénario 8, et cette lettre leur donnera alors un moyen de pression sur lui.
        </p>
        <p>
          Si les personnages arrivent à convaincre Varo qu’ils ont le même ennemi, avec un test de Discours DD 12, il les aide. Lui montrer le cachet du dossier
          donne +2 à ce test. Il envoie alors ses derniers archers sur les remparts, ce qui rendra la scène de la cour plus
          facile, et il ordonne à ses soldats de ne pas poursuivre les évadés. Il leur donne aussi la lettre du Conseil, parce qu’il ne veut plus garder ce secret pour lui. S’ils préfèrent le voler, ils peuvent prendre
          la lettre et une carte des collines, qui donnera +2 au premier test du scénario 2. Mais Varo les prendra pour des
          complices du Thalmor et enverra ses soldats à leurs trousses. Dans tous les cas, il aura quitté la tour quand elle s’effondrera, et c’est pour cela qu’il pourra encore donner des ordres au scénario 2.
        </p>
      </BookSection>

      <BookSection title="L’homme à genoux dans la cour">
        <p>
          Toutes les sorties du fort donnent sur la cour, alors le groupe finit forcément par y revenir. Tout à l’heure, la
          fumée et la pluie le cachaient. Maintenant, les écuries brûlent et éclairent tout, si bien qu’on ne peut plus traverser sans être vu. Larethil, l’officière qui commande
          l’attaque, a rassemblé ses soldats au milieu de la cour. Ils ont sorti de sa cellule Ammar al-Rihad, l’homme qui avait volé le dossier au Thalmor et que l’Empire cachait à l’étage, et ils s’apprêtent à l’emmener. Les joueurs doivent décider s’ils risquent leur vie pour lui.
        </p>
        <p>
          Jouez cette scène si l’horloge est au quatrième cran ou avant. Si elle est déjà au cinquième, passez directement à « Arriver trop tard dans la cour », un peu plus bas.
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
            Une femme se tient à côté d’eux. C’est une Haut-Elfe, très grande, dans une robe claire que la suie n’a pas salie. Elle donne un ordre à l’un des soldats, puis elle tourne la tête et vous regarde, sans avoir l’air surprise.
          </p>
        </ALire>
        <p>
          Cette femme est Larethil. « Des prisonniers, dit-elle à ses hommes. On m’avait assuré qu’il n’y avait plus personne en vie au sous-sol. » Puis elle s’adresse au groupe. « C’est cet homme que je suis venue chercher, et je l’ai. Je n’ai rien contre vous. Retournez à l’intérieur, et personne ne vous fera de mal. »
        </p>
        <p>
          Elle ment, puisqu’elle a l’ordre de tuer tous les témoins. Mais elle est pressée de partir avec son prisonnier, et elle préfère les voir retourner dans un bâtiment qui va s’écrouler sur eux plutôt que de perdre du temps à se battre. Elle ne parle pas du dossier devant eux, alors que c’est lui qu’elle doit rapporter en priorité. Elle compte sur l’espion Elyndor pour le lui remettre. Si c’est le groupe qui a l’étui, elle ne le sait pas encore, et les joueurs peuvent choisir de le lui dire ou de se taire.
        </p>
        <p>
          L’homme à genoux comprend que ces inconnus sont sa dernière chance. « Je m’appelle Ammar ! crie-t-il. J’ai volé un dossier à ces elfes, c’est pour le reprendre qu’ils tuent tout le monde ici ! Ils construisent quelque chose d’énorme, chez eux, à Alinor, et l’Empire ne veut pas le savoir ! Ne les laissez pas m’emmener ! » Un soldat le frappe au ventre et il se tait.
        </p>
        <p>
          Prévenez les joueurs sans détour : s’ils attaquent toute l’escorte de face, ils perdront. Trois possibilités s’offrent à eux. Ils peuvent arracher Ammar aux soldats par surprise, l’échanger contre le dossier s’ils l’ont, ou renoncer à le sauver.
        </p>
        <p>
          S’ils se battent malgré votre avertissement, prenez les profils du tableau des adversaires et rappelez-vous que Larethil est pressée de partir et ne tient pas à se battre longtemps. Dès que les personnages reculent, elle rappelle ses soldats et emmène Ammar. Jouez alors « Laisser Ammar derrière soi ». Si tout le groupe tombe à terre, elle les laisse pour morts au milieu de l’incendie et s’en va de la même façon. Ils reviennent à eux dans la cour vide, avec 1 de Santé et la Blessure qu’ils ont reçue en tombant.
        </p>

        <BookHeading>Arracher Ammar à ses gardiens</BookHeading>
        <p>
          Il s’agit de tirer Ammar du cercle des soldats et de repartir en courant avec lui avant qu’ils réagissent. Un personnage peut foncer, inventer un mensonge qui détourne leur attention ou les tromper par une illusion. C’est un test difficile d’Athlétisme, de Discours ou d’Illusion, DD 15. Il passe à DD 13 si le groupe reçoit de l’aide. Cette aide peut venir du capitaine Varo : s’ils l’ont convaincu
          tout à l’heure, dans son bureau, ses archers tirent maintenant depuis les remparts. Elle peut aussi venir des écuries,
          si un personnage a l’idée d’en ouvrir les portes pour lâcher les chevaux affolés au milieu des elfes.
        </p>
        <p>
          Si le test réussit, les soldats se lancent derrière eux et il faut choisir tout de suite une sortie parmi celles de la partie suivante. Ammar court avec le groupe, mais il a deux côtes cassées et il le ralentira pendant la fuite. Il connaît toute l’affaire. Les joueurs voudront l’interroger dès ce soir, et il a trop de mal à respirer pour en dire plus que ce qu’il a crié dans la cour. Il racontera le reste au village, au scénario 3, et dira à qui demander de l’aide.
        </p>
        <p>
          Si le test échoue, les soldats repoussent celui qui a essayé et Larethil donne l’ordre de partir avec le prisonnier. Continuez avec « Laisser Ammar derrière soi ».
        </p>

        <BookHeading>Le dossier contre la vie d’Ammar</BookHeading>
        <p>
          Si le groupe a pris l’étui à Elyndor, il peut le proposer à Larethil en échange du prisonnier. Elle accepte sans qu’il y ait de test à faire, parce que ses chefs tiennent plus au dossier qu’à l’homme. Le groupe perd donc ses preuves et gagne Ammar, qui pourra au moins raconter ce qu’elles contenaient. Larethil les laisse quitter la cour par le chemin de leur choix, sauf par la grande porte, où ses soldats se rassemblent. Sa parole s’arrête là : dès qu’elle aura fait sortir ses soldats du fort, elle les lancera à leur poursuite, comme elle l’aurait
          fait de toute façon.
        </p>
        <p>
          Si le groupe n’a pas l’étui, c’est qu’Elyndor l’a trouvé dans la salle des casiers et l’a gardé. Il sort alors sous l’arcade et traverse la cour pour le remettre à Larethil. S’il avait passé un marché avec les personnages, il fait semblant de ne les avoir jamais vus, parce qu’il ne veut pas que sa cheffe l’apprenne. C’est la dernière occasion de lui prendre le dossier avant qu’il le donne, avec le même test que dans la salle des casiers, Vol à la tire ou Furtivité DD 13. En cas d’échec, l’étui passe dans les mains de Larethil et le groupe ne pourra plus le récupérer ce soir.
        </p>

        <BookHeading>Laisser Ammar derrière soi</BookHeading>
        <p>
          Les personnages peuvent aussi décider qu’ils n’y arriveront pas. C’est une décision raisonnable, et vous n’avez pas à la leur faire regretter. Larethil les laisse reculer sous l’arcade, puis elle fait emmener Ammar vivant, parce que ses chefs veulent l’interroger à Alinor. Personne ne le reverra avant longtemps. Une fois l’escorte sortie par la grande porte, la cour est vide et les personnages peuvent rejoindre les sorties.
        </p>
        <p>
          Avant que les soldats le relèvent, Ammar fait tomber de sa manche un petit bâtonnet d’os et le pousse du pied vers eux. C’est un
          signe de reconnaissance de caravaniers. On coupe un os en deux dans la longueur, deux amis en gardent chacun une moitié,
          et le jour où quelqu’un présente la moitié qui manque, on sait qu’il vient de la part de l’autre. L’ami qui possède la seconde moitié vit dans la ville où se passera l’acte II. Quand les personnages lui montreront l’os, il saura qu’il peut leur faire confiance. Ce soir, ils comprennent seulement qu’Ammar tenait à leur confier cet objet. On leur expliquera à quoi il sert au scénario 3, alors assurez-vous que quelqu’un le ramasse.
        </p>
        <p>
          Il arrive aussi qu’un groupe délivre Ammar, puis l’abandonne dans la cour parce qu’il court trop lentement. Il leur lance alors son bâtonnet avant qu’ils disparaissent, et il meurt sous les murs quand le fort s’écroule. C’est la seule façon dont il peut mourir ici, donc prévenez les joueurs avant qu’ils se décident.
        </p>

        <BookHeading>Arriver trop tard dans la cour</BookHeading>
        <p>
          Si l’horloge a atteint le cinquième cran, Larethil est déjà en train de partir. Les personnages voient de loin ses
          soldats franchir la grande porte en traînant un homme aux mains liées. Il se retourne, il voit des gens en haillons sous
          l’arcade, et il a juste le temps de lâcher quelque chose dans la boue. Dites aux joueurs qu’ils n’ont jamais vu cet homme, mais que les elfes semblent tenir beaucoup à lui. Vous savez, vous, que c’est Ammar, le voleur du dossier, et qu’il leur confie le bâtonnet d’os décrit au passage précédent. Personne ne peut plus le rattraper. En revanche, la cour est vide. Le groupe peut ramasser l’objet et traverser sans que personne ne l’attaque.
        </p>
      </BookSection>

      <BookSection title="Les chemins de la liberté">
        <p>
          Les personnages sont dans la cour, avec ou sans Ammar, et il ne leur reste plus qu’à sortir. Larethil a placé des soldats devant la grande porte, au sud, pour que personne ne s’échappe. Il faut donc passer ailleurs. Décrivez aux joueurs les remparts et la poterne, ainsi que la porte du nord s’ils la connaissent, puis laissez-les choisir. Le chemin choisi décide de l’avance que les personnages auront sur leurs poursuivants au début du scénario 2, qui raconte
          cette poursuite dans les collines. Nous appelons cette avance la Distance : plus le chiffre est grand, plus ils sont
          loin devant.
        </p>

        <BookHeading>Course sur les remparts</BookHeading>
        <p>
          Un escalier part du coin sud-est de la cour et monte sur le mur d’enceinte, d’où l’on redescend de l’autre côté. C’est le chemin le plus rapide et il ne coûte aucun cran, mais on y court à
          découvert, éclairé par l’incendie, et des archers ennemis tirent depuis la grande porte et le chemin qui y monte. Chaque personnage réussit un test d’Athlétisme DD 11 ou reçoit une flèche (1d8 dégâts). Le DD descend à 9 si le capitaine Varo a envoyé ses propres archers sur le mur, parce qu’ils répondent aux tirs. C’est un jet pour éviter un coup, donc le rater ne fait pas avancer l’horloge. Comme on les a vus partir, la Distance commence à 2.
        </p>

        <BookHeading>Le vieil égout de la poterne</BookHeading>
        <p>
          La poterne est la petite porte de derrière, percée dans le mur ouest de la cour. Elle donne sur un ancien égout où il
          faut ramper. Ce chemin est plus long et coûte un cran, mais personne ne voit les évadés sortir, si bien que la Distance commence à 3. Si ce cran est le sixième, celui où la poterne s’écroule, le groupe passe de justesse et l’égout s’effondre derrière lui sans blesser personne. La porte est fermée par une grille. On l’ouvre avec la clé que Quintus portait autour du cou, avec le
          trousseau de Brolin, ou en crochetant la serrure (DD 12).
        </p>

        <BookHeading>La porte de l’espion</BookHeading>
        <p>
          Elyndor, l’espion de la salle des casiers, a pu indiquer aux personnages une petite porte dans le mur nord de la cour, en échange du dossier. S’ils ont accepté ce marché, ils peuvent l’emprunter, et elle n’est pas gardée, comme il l’avait promis. Les autres groupes ignorent qu’elle existe. Elle ne demande aucun test, ne coûte aucun cran, et la Distance commence à 3.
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
            echec: 'Il panique et le trousseau tombe dans l’égout. On peut le repêcher, et c’est ce qui fait perdre un cran.'
          },
          {
            situation: 'Subtiliser le dossier à Elyndor',
            competence: 'Vol à la tire ou Furtivité',
            dd: 13,
            reussite: 'Le groupe récupère l’étui, avec son cachet de cire.',
            echec: 'Elyndor s’échappe avec l’étui et se souviendra de son voleur. Le groupe peut encore tenter de le lui reprendre dans la cour. Sinon, il devra compter sur la copie de S’rifa pour retrouver la ruine.'
          },
          {
            situation: 'Dégager Quintus',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Il peut marcher si quelqu’un le soutient, et il donne la clé de la poterne.',
            echec: 'La poutre roule du mauvais côté. Quintus est libre, mais celui qui la tenait reçoit 1d6 dégâts, et l’horloge avance d’un cran en plus de celui qu’il fallait déjà pour la soulever.'
          },
          {
            situation: 'Rallier Varo',
            competence: 'Discours',
            dd: 12,
            reussite: 'Ses archers couvrent la cour et ses hommes ne poursuivront pas le groupe.',
            echec: 'Il appelle la garde. Deux gardes du fort entrent pour arrêter les personnages, et Varo enverra des soldats de l’Empire à leur poursuite au scénario 2.'
          },
          {
            situation: 'Arracher Ammar à son escorte',
            competence: 'Athlétisme, Discours ou Illusion',
            dd: '15 (13 avec de l’aide)',
            reussite: 'Ammar court avec le groupe, les poignets encore liés. Il faut choisir une sortie tout de suite.',
            echec: 'Larethil l’emmène vivant. Il a juste le temps de lancer au personnage le plus proche son bâtonnet d’os, qui servira à l’acte II.'
          }
        ]}
      >
        <p>
          La ligne « Échec » s’applique quand il manque 5 points ou plus. Quand il en manque de 1 à 4, le personnage obtient la réussite et vous lui en faites payer le prix, le plus souvent avec un cran. Lorsqu’un échec vous dit de cocher un cran, c’est celui que coûte déjà tout test vraiment raté, donc ne le comptez pas deux fois.
        </p>
      </EnJeu>

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise en priorité celui qu’il voit porter le dossier. Elyndor a le même profil et fuit à la moitié de sa Santé.' },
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
            Vous courez jusqu’aux premiers rochers et vous vous laissez tomber derrière. Au-dessus de vous, le fort brûle. Un mur entier penche lentement et s’écroule dans la cour que vous venez de traverser, et vous sentez le choc dans le sol.
          </p>
          <p>
            Il y a quelques heures, vous étiez des prisonniers et vous ne connaissiez pas toujours le nom de votre voisin de cellule. Maintenant vous êtes dehors, il pleut toujours, et le jour ne se lèvera pas avant longtemps. En haut de la pente, la grande porte s’ouvre. Des
            soldats en sortent avec des torches, un par un, et ils regardent vers le bas de la montagne.
          </p>
        </ALire>
        <p>
          Laissez ensuite quelqu’un résumer la situation à voix haute, pour que tous les joueurs repartent avec la même histoire
          en tête. Si les personnages ont ouvert à S’rifa, la contrebandière des cachots, c’est elle qui parle, parce qu’elle connaît la région. Elle s’est faufilée dehors pendant qu’ils étaient dans la cour, et elle les attendait derrière les rochers.
        </p>
        <p>
          « Ces elfes sont en paix avec l’Empire, en principe, dit-elle. Ils n’avaient pas le droit d’attaquer ce fort. S’ils ont tué les soldats, le cuisinier et tous les autres, c’est pour que personne n’aille le raconter. Et vous, vous pouvez le raconter. Alors ils vont vous courir après, c’est obligé. »
        </p>
        <p>
          Elle montre la pente de l’autre côté, à l’ouest. « La frontière est en bas. Après, c’est Lenclume, et là-bas on déteste tellement les Hauts-Elfes qu’ils n’oseront pas s’y montrer en plein jour. S’rifa connaît une auberge dans un village, Puits-Maigre. Si on marche toute la nuit, on y sera au matin. Vous tenez debout ? Bon. Alors on y va. »
        </p>
        <p>
          Complétez avec ce qui s’est passé à votre table. Si le groupe a gardé l’étui, rappelez que ces elfes ont pris le fort d’assaut pour récupérer ces trois feuilles, et qu’ils ont donc une raison de plus de le poursuivre. Si Ammar a crié devant eux dans la cour, rappelez ce qu’il a dit : les elfes construisent quelque chose d’énorme à Alinor. Sinon, les joueurs peuvent repartir sans savoir ce que les attaquants cherchaient, et ils l’apprendront en chemin.
        </p>
        <p>
          Si S’rifa n’est pas avec eux, faites dire la même chose par Ammar, par le gardien Brolin ou par le jeune soldat Quintus, si l’un d’eux a suivi le groupe. S’ils sont seuls, donnez vous-même ces informations aux joueurs : à force d’écouter les gardes parler, leurs personnages savent où se
          trouvent la frontière et le village.
        </p>
        <p>
          Avant de vous arrêter, vérifiez que tout le monde a compris deux choses. Les personnages sont poursuivis parce qu’ils ont vu le Thalmor attaquer un fort impérial, ce que personne ne doit savoir. Et ils doivent passer la frontière de Lenclume avant le jour, parce que les soldats elfes n’oseront pas les y suivre une fois le soleil levé. Le scénario 2 commence à cet instant, quand les torches se mettent à descendre
          vers eux.
        </p>
      </BookSection>

      <BookSection title="Les traces de l’incendie">
        <p>
          Avant de ranger les dés, relisez la liste des choix de la séance et gardez seulement les lignes qui correspondent à votre partie. Montrez-la
          aux joueurs si vous voulez : ils verront que chaque arrêt dans le fort leur a servi à quelque chose. Chaque personnage
          gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a pris le dossier.',
              change: 'Il possède les trois feuilles et le cachet de cire. Il pourra prouver ce que prépare le Thalmor, mais Larethil le poursuivra pour les reprendre. Si l’espion Elyndor s’est battu avec les personnages ou les a surpris en train de le voler, il peut aussi décrire leurs visages, et les portraits de l’avis de recherche seront ressemblants.',
              quand: 'Scénarios 2 à 4'
            },
            {
              fait: 'Le Thalmor a récupéré le dossier.',
              change: 'Le groupe n’a plus de preuves. Mais S’rifa, la contrebandière, a une copie de la feuille qui indique la ruine dwemer. Elle l’avouera pendant la fuite ou au village.',
              quand: 'Scénario 2 ou 3'
            },
            {
              fait: 'Ammar est libre.',
              change: 'Il marche avec le groupe malgré ses côtes cassées. Au village, il expliquera pourquoi il a volé le dossier et donnera le nom de deux personnes capables d’aider.',
              quand: 'Scénarios 2 et 3'
            },
            {
              fait: 'Ammar a été emmené par Larethil, ou abandonné dans la cour.',
              change: 'Le groupe a son bâtonnet d’os, qui le fera reconnaître en ville par un ami d’Ammar. Au village, quelqu’un d’autre lui donnera les noms des deux personnes à aller voir.',
              quand: 'Scénarios 3 et 4'
            },
            {
              fait: 'Le groupe a porté les blessés de la sergente Dalia.',
              change: 'Pour les remercier, elle a inscrit les personnages parmi les morts du registre. Le Thalmor ne sait pas quels prisonniers se sont enfuis, et leurs noms ne seront pas sur l’avis de recherche.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a sauvé Quintus de l’incendie.',
              change: 'Il part soigner sa jambe chez sa famille, dans la vallée. Des soldats en fuite ont vu la scène et la racontent sur la route, si bien qu’on accueillera mieux les personnages au village.',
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
              fait: 'Le groupe a emmené le gardien Brolin.',
              change: 'Il a avoué qu’il avait vendu le plan du fort à un espion. Il quittera le groupe sans le trahir, donc les portraits de l’avis de recherche resteront vagues si personne d’autre ne décrit les évadés.',
              quand: 'Scénarios 2 et 3'
            },
            {
              fait: 'Le gardien Brolin a été volé et abandonné.',
              change: 'Il décrit les évadés au Thalmor pour sauver sa peau. Leurs portraits seront ressemblants sur l’avis de recherche affiché au village.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a laissé partir l’espion Elyndor avec le dossier, en échange de la porte du nord.',
              change: 'Il a bien vu leurs visages. C’est lui qui viendra les chercher au village, déguisé en marchand.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a laissé S’rifa dans sa cellule.',
              change: 'Elle s’est échappée toute seule et leur en veut. Elle ne les guidera pas dans les collines et arrivera avant eux au village, où elle vendra sa copie de la feuille à un faussaire.',
              quand: 'Scénarios 2 et 3'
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
