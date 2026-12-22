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
      <BookSection title="Ce qui se passe cette nuit">
        <p>
          Fort Brisegrès est une vieille forteresse impériale perchée sur un col, entre Cyrodiil et Lenclume. Pendant la
          Grande Guerre, on s’est battu pour elle. Aujourd’hui, l’Empire y envoie les soldats dont il ne sait plus quoi
          faire et les prisonniers qu’il préfère oublier. Il reste une trentaine de légionnaires, qui attendent leur solde
          depuis quatre mois, et une poignée de détenus au sous-sol. Les personnages en font partie. Ils sont là pour des
          raisons qui n’ont aucun rapport entre elles, et la plupart ne se sont encore jamais parlé autrement qu’à travers
          un mur.
        </p>
        <p>
          Ce qu’ils ignorent, c’est qu’un autre prisonnier est enfermé à l’étage et qu’il ne figure sur aucun registre.{' '}
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les écritures d’un négociant de Sentinelle. Pendant un an,
          il a recopié des factures étranges : des Hauts-Elfes achetaient de la ferraille dwemer par chariots entiers et la
          payaient au prix de l’or. Il a fini par voler les ordres qui accompagnaient les factures et il les a apportés à
          l’Empire, persuadé qu’on le remercierait. L’Empire a pris peur. On a rangé ses papiers dans une salle fermée à
          clé, on l’a mis au cachot, et on a prié pour que personne ne pose de questions.
        </p>
        <p>
          Le Thalmor cherchait ses papiers depuis l’été et il a fini par apprendre où ils étaient. La{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> arrive ce soir, sous l’orage, avec une douzaine
          d’agents. Elle vient reprendre le dossier d’abord, et l’homme ensuite. Comme une attaque pareille viole le Traité
          de l’Or Blanc d’un bout à l’autre, elle a aussi reçu l’ordre de ne laisser derrière elle personne qui puisse la
          raconter. Cela concerne les soldats, les cuisiniers et les prisonniers du sous-sol.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Prenez dix minutes pour faire le tour de la table et demandez à chacun pourquoi son personnage est en prison.
          Il peut être coupable, innocent, ou coupable d’autre chose que ce qu’on lui reproche. Demandez aussi quel objet
          on lui a confisqué en arrivant. Notez les réponses, parce que ces affaires existent : elles sont rangées sur des
          étagères, deux étages plus haut, et les joueurs auront envie d’aller les chercher.
        </p>
        <p>
          En attendant, personne n’a d’arme ni d’armure. Une chaîne qu’on fait tournoyer ou un barreau descellé feront
          l’affaire et comptent comme une arme légère (1d6).
        </p>
        <RuleBox title="Le fort s’écroule petit à petit" label="Règle">
          <p>
            Dessinez une horloge de six crans et laissez-la bien en vue. Vous cochez un cran chaque fois qu’un test est
            raté, et chaque fois que le groupe s’attarde quelque part. Quand un test est raté de 1 à 4 points, les
            personnages réussissent quand même et c’est ce cran qui leur sert de prix, sauf si vous avez une meilleure
            idée sous la main.
          </p>
          <p>
            Au deuxième cran, la fumée descend dans les couloirs et tous les tests de Perception se font à -2. Au
            quatrième, la tour sud s’effondre en emportant le bureau du capitaine, et le dossier a déjà quitté les
            casiers. Au cinquième, Larethil s’en va avec ce qu’elle a pu prendre. Au sixième, la vieille poterne disparaît
            sous les gravats : il ne reste plus que les remparts pour sortir, et chacun encaisse 1d6 dégâts à moins de
            réussir un test d’Athlétisme DD 12.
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
            parle dans le couloir. Ensuite les cris commencent. Des ordres, d’abord, dans la langue de la Légion. Puis
            d’autres voix leur répondent, plus calmes, dans une langue que vous n’avez pas entendue depuis la fin de la
            guerre.
          </p>
        </ALire>
        <p>
          Les personnages peuvent s’interpeller d’une cellule à l’autre ou appeler le gardien, mais personne ne vient. Quelqu’un finira par remarquer que
          la secousse a fait jouer les vieilles pierres et que les grilles tiennent moins bien qu’hier. On peut tirer dessus
          à plusieurs jusqu’à ce que les gonds sortent du mur, ou bien crocheter la serrure, à condition d’avoir quelque
          chose pour le faire.
        </p>
        <p>
          C’est là que la voisine d’en face s’en mêle. <Pnj slug="srifa">S’rifa</Pnj> est une Khajiite maigre au pelage gris
          de poussière, arrêtée pour contrebande, et elle connaît le fort bien mieux que ceux qui le gardent. Pendant des
          années, elle a fait passer ses marchandises par les gaines d’entretien, ces boyaux étroits qui courent derrière
          les murs. Elle a gardé une longue épingle en os dans la fourrure de son poignet, et elle veut bien la faire
          glisser sur les dalles si on lui promet d’ouvrir sa porte juste après.
        </p>
        <p>
          « S’rifa peut vous faire sortir d’ici, chuchote-t-elle. Mais vous lui ouvrez sa porte juste après. Juste après, hein, pas quand vous y penserez. Le gardien, Brolin, elle le payait pour passer ses caisses. Il prenait l’argent, il disait qu’elle pouvait compter sur lui. Et puis il a eu peur de se faire prendre, alors il l’a dénoncée. Voilà pourquoi elle est ici. Donc vous allez promettre. Sur votre mère, sur qui vous voulez. »
        </p>
        <p>
          Il y a aussi quatre autres détenus dans le couloir, et ils ont bien compris que des portes s’ouvraient. Ils
          tapent sur leurs barreaux, ils supplient, l’un d’eux pleure. Les faire sortir coûte un cran. En échange, ils
          partiront en courant dans tous les sens et les soldats leur courront après, ce qui donne +2 au prochain test de
          Furtivité du groupe. Si les personnages les laissent là, il ne se passera rien de particulier ce soir. Mais
          décrivez les visages derrière les grilles pendant qu’ils passent devant.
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
          rentre la tête dans les épaules. « Par les Huit, ils sont déjà en bas de la tour. Vous savez vous battre, vous,
          non ? »
        </p>
        <p>
          Il a peur et il voudrait qu’on le protège, mais il est trop fier pour le demander clairement. Si les personnages
          l’emmènent, il ouvrira toutes les portes jusqu’à la poterne en se plaignant de ses genoux. Une fois rassuré, il
          avouera même une chose qui le travaille : il y a un mois, il a vendu le plan des gaines à un marchand elfe très
          aimable, et il commence à se demander s’il s’agissait bien d’un marchand. On peut aussi lui prendre ses clés, en
          douceur ou en lui montrant une chaîne de près. Il cédera vite. Seulement, si on le laisse derrière après l’avoir volé ou humilié, il ira décrire tout le monde au Thalmor dans l’heure qui suit, et l’avis de recherche du scénario 3 sera très
          ressemblant.
        </p>
      </BookSection>

      <BookSection title="Dans les étages">
        <p>
          À partir d’ici, les joueurs vont où ils veulent. S’rifa ou Brolin peuvent leur expliquer la disposition des
          lieux : la salle des casiers et l’infirmerie se font face au premier étage, le bureau du capitaine est dans la
          tour sud, et tous les couloirs finissent par ramener à la cour. Rappelez-leur l’horloge. Ils n’auront pas le temps
          de tout faire et c’est à eux de décider ce qui compte.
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
          « L’infirmerie est au bout du couloir. Aidez-moi à les y emmener et vous reprendrez vos affaires. Le registre est là, sous le banc. Je vous marque morts dans l’incendie, cette nuit, devant vous si vous voulez. »
        </p>
        <p>
          L’aider prend un cran, et elle tient parole. Une fois ses blessés couchés, elle ouvre le registre sur son genou, demande à chacun comment s’écrit son nom et le raye. Le Thalmor consultera ce registre avant de quitter le fort, et l’avis de recherche ne portera donc aucun nom. Si le groupe préfère
          forcer le passage, elle recule pour couvrir ses hommes et le laisse faire, mais elle n’écrira rien dans son registre.
        </p>
        <p>
          Derrière la porte, chacun retrouve ce qu’on lui avait pris, avec une étiquette et une date. Faites décrire à chaque joueur ce qu’il ressort de son casier et ce qu’il en fait en premier. Pendant ce temps, un test de Perception DD 12 permet de remarquer
          une lueur au fond de la salle. C’est l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, entré avant tout le
          monde grâce au plan de Brolin. Il porte une cape de marchand, il a masqué sa lampe avec un gant, et il vient de
          trouver le dossier.
        </p>
        <p>
          Elyndor n’a aucune envie de mourir dans un débarras. Il propose un marché, et il est sincère : on le laisse partir
          avec l’étui, et il indique une porte au nord que ses collègues ne surveillent pas. Accepter donne une sortie sans
          aucun test à la fin du scénario, mais il se souviendra des visages. Si on l’attaque, il s’enfuit dès qu’il a perdu
          la moitié de sa Santé.
        </p>
        <RuleBox title="Ce que contient le dossier" label="Invention de campagne">
          <p>
            C’est un étui de cuir plat, fermé par un cachet de cire où l’on distingue trois plumes autour d’un œil. Il
            renferme trois feuillets. Le premier est une liste d’achats : des centaines de pièces dwemers, livrées à un
            chantier de la côte d’Alinor. Le deuxième donne la position d’une ruine nommée l’Airain creux, mais en repères
            d’arpenteur, si bien qu’il faudra un archiviste ou un caravanier expérimenté pour la retrouver sur une carte. Le
            dernier est un ordre : « Achevez les achats avant l’hiver. Quiconque a lu ces comptes ne doit plus pouvoir en
            parler. » Il est signé de l’archimage Vaelion Sul.
          </p>
          <p>
            Si le groupe repart sans l’étui, tout n’est pas perdu. S’rifa aura réussi à tirer le deuxième feuillet par le
            bas, sans toucher à la cire, et elle finira par l’avouer au scénario 2 ou 3. Conseillez aux joueurs de garder
            le cachet, même brisé.
          </p>
        </RuleBox>

        <BookHeading>L’infirmerie</BookHeading>
        <p>
          La pièce brûle déjà par un coin. Quintus Arle, un légionnaire de dix-neuf ans, est couché sur le dos avec une
          poutre en travers de la jambe, et il a cessé de crier parce que la fumée le fait tousser. « Hé ! Par ici ! » Il voit les haillons, comprend à qui il a affaire et se met à parler plus vite. « Je suis Quintus. Je vous descendais l’eau, le mardi, vous vous rappelez ? Ne partez pas. J’ai essayé de tirer dessus, ça ne bouge pas. S’il vous plaît, ne partez pas. »</p> <p> La poutre est lourde, et la soulever peut coûter un cran. Quintus porte autour du cou la clé de la poterne, qu’il donnera sans hésiter à ceux qui le sortent de là. Rien n’empêche non plus de lui prendre la clé et de s’en aller. D’autres soldats en fuite passent dans le couloir, ils verront la scène, et dès le lendemain matin on racontera à Puits-Maigre que des évadés ont enjambé un gamin qui les appelait à l’aide.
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
          Il le sait un peu, en vérité. Une lettre du Conseil des Anciens a échappé au feu et traîne sur la table. Elle lui
          ordonnait de garder al-Rihad sans l’inscrire, sans fournir la moindre explication. Quelqu’un, à la Cité impériale,
          a donc lu ce dossier avant tout le monde et a préféré le cacher. Varo en a honte. Si les personnages parviennent à
          le convaincre, avec un bonus de +2 s’ils lui montrent le cachet, il fera monter ses derniers archers au-dessus de
          la cour et retiendra ses hommes quand le groupe passera le col. Ceux qui préfèrent le voler trouveront la lettre et
          une carte des collines, qui donne +2 au premier test du scénario 2. Dans ce cas, il lancera toute la garnison
          derrière eux.
        </p>
      </BookSection>

      <BookSection title="La cour">
        <p>
          Quel que soit le chemin choisi, le groupe finit par déboucher au rez-de-chaussée, sous une arcade. C’est la grande
          scène du scénario.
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
          Elle ment, car elle a l’ordre de tuer tout le monde. Mais elle est pressée, et elle s’éviterait volontiers un combat de plus. Ammar, lui, a relevé la
          tête. Il comprend que ces inconnus en haillons sont sa dernière chance et il parle très vite, sans se soucier du
          soldat qui le secoue. « Le dossier ! Ne leur laissez pas le dossier, même si vous me laissez, moi. Ils construisent
          quelque chose là-bas. Vous m’entendez ? Ils construisent quelque chose ! »
        </p>
        <p>
          Prévenez les joueurs sans détour : dans un combat régulier, cette femme et son escorte les écraseraient. Ils ont
          tout de même plusieurs cartes en main. Ils peuvent tenter d’arracher Ammar à ses gardiens, ce qui demande un test
          DD 15, ou 13 si les archers de Varo tirent depuis les remparts ou si quelqu’un a l’idée d’ouvrir les écuries et de
          lâcher les chevaux affolés dans la cour. Chaque tour passé à découvert fait arriver un vétéran de plus. Si ce sont
          eux qui ont le dossier, ils peuvent aussi l’échanger. Larethil acceptera de rendre Ammar contre l’étui et respectera
          l’accord jusqu’à la porte du fort, pas un pas plus loin, pendant que S’rifa s’arrangera pour garder un feuillet. Si
          c’est Elyndor qui l’a emporté, il traverse justement la cour pour le remettre à sa supérieure, et l’on peut encore
          essayer de le lui prendre.
        </p>
        <p>
          Enfin, ils peuvent s’en aller. La décision est raisonnable, et vous n’avez pas à la leur faire regretter. Ammar les regarde partir,
          fouille dans sa manche malgré ses liens et fait rouler vers eux un petit bâtonnet d’os fendu dans la longueur. Les
          caravaniers appellent cela une taille : deux personnes en gardent chacune une moitié pour se reconnaître. L’autre
          moitié attend quelque part en ville, et elle leur servira à l’acte II. Larethil emmènera Ammar vivant, car elle veut
          savoir à qui il a parlé. S’il est libéré puis abandonné dans la cour, il meurt au sixième cran.
        </p>
      </BookSection>

      <BookSection title="Sortir">
        <p>
          Il y a deux façons de quitter le fort. Les remparts sont le chemin le plus court, mais on y court à découvert, avec
          l’incendie dans le dos : il faut réussir un test d’Athlétisme DD 11 ou prendre une flèche (1d8 dégâts). Le groupe
          commencera le scénario suivant avec une Distance de 2. La poterne, elle, donne sur un ancien égout. On l’ouvre avec
          la clé de Quintus ou de Brolin, ou en crochetant la grille (DD 12), et il faut ensuite ramper longtemps dans une eau immonde. Cela prend un cran de plus mais on en sort bien plus loin, avec une Distance
          de 3. La porte d’Elyndor, au nord, mène au même endroit sans test et sans perdre de temps.
        </p>
        <p>
          S’rifa attend tout le monde de l’autre côté. Elle est trempée et elle tremble, ce qui ne lui ressemble pas. « Il y a encore des torches devant la porte, dit-elle. Celle-ci en a compté neuf. Venez, on descend, venez. »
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
            echec: 'Larethil l’emmène vivant. Il a juste le temps de lancer sa taille d’os au personnage le plus proche.'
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
          Il faut savoir qui possède le dossier. Si c’est le groupe, il a les trois feuillets ; si c’est le Thalmor, S’rifa
          cache celui de la ruine et n’osera pas le dire tout de suite. Il faut savoir aussi où se trouve Ammar. Libre, il
          suit les personnages en se tenant les côtes, dont deux sont cassées. Prisonnier, il est en route pour Alinor. S’il
          est mort, il ne reste que le cachet pour remonter la piste. Restent ceux qui ont vu leurs visages. Brolin a pu les décrire et Dalia les porter morts, tandis que Varo va les poursuivre ou les laisser filer. S’il a été
          rallié, ajoutez 1 à leur Distance de départ.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
