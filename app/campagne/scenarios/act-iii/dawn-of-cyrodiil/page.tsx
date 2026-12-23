import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont au bastion, la forteresse où leurs alliés construisent un vaisseau capable de
          quitter le monde. Ils doivent s’en servir pour rejoindre Masser, la lune rouge, où se trouve une
          machine ancienne. Elle seule peut arrêter le Numidium, le géant de laiton que le Thalmor, le
          gouvernement des Hauts-Elfes, a lancé contre l’Empire. Il faut partir avant la nouvelle lune, dans
          moins de trois semaines, car c’est la présence de Masser dans le ciel qui oblige le géant à s’arrêter.
        </p>
        <p>
          Il manque trois pièces au vaisseau. Les personnages vont les chercher dans trois endroits dangereux,
          dans l’ordre qu’ils veulent : un dépôt de l’Empire installé dans une ruine, une bibliothèque hantée
          sous la capitale et un marais occupé par l’ennemi. Pendant leurs absences, un employé du chantier,
          payé par le Thalmor, abîme le navire en cachette. Ils doivent aussi découvrir qui c’est.
        </p>
        <p>
          Le vaisseau partira de toute façon à la fin du scénario. Ce que font les joueurs décide de son état et
          des gens qui seront à bord.
        </p>
      </BookSection>

      <BookSection title="Un vaisseau dans une cave">
        <p>
          Le vaisseau est construit dans la cale sèche, une immense cave creusée sous la cour du bastion. Une
          quarantaine d’ouvriers y travaillent jour et nuit, à partir de la carcasse d’un vieux navire volant
          fabriqué par les Dwemers, le peuple d’ingénieurs disparu. Un fonctionnaire de la capitale l’a baptisé
          l’Espoir de Cyrodiil, du nom de la province. Les charpentiers ont trouvé cela ridicule pendant deux
          jours, puis ils ont pris l’habitude, et maintenant ils disent « l’Espoir ».
        </p>
        <p>
          La séance avance toujours de la même façon. Le groupe part chercher une pièce, il revient au bastion,
          on monte la pièce, et l’on découvre que quelque chose a été abîmé entre-temps. Chaque retour donne un
          indice sur le saboteur. Après le troisième voyage, on fait un dernier essai, puis c’est la veille du
          départ.
        </p>
      </BookSection>

      <BookSection title="Ce que le groupe a laissé derrière lui">
        <p>
          Le bastion est la forteresse que les joueurs ont choisie et nommée au scénario 8, alors ressortez les
          détails qu’ils avaient inventés. S’ils avaient refusé toutes les offres d’aide, leur chantier est
          clandestin et moins bien équipé, et le vaisseau a déjà une avarie, c’est-à-dire un défaut qui le
          fragilise. Même dans ce cas, le Synode et le Collège des Murmures, les deux assemblées de mages de
          l’Empire, ont fini par envoyer des gens les aider. Depuis que la guerre a commencé, plus personne ne
          pense à leur confisquer le navire.
        </p>
        <p>
          Il y a deux pierres d’éthérium, ce cristal bleu chargé d’énergie, et vos joueurs risquent de les
          confondre. La plus grosse vient du port d’Anvil, au scénario 9. On l’a placée au centre du navire pour
          le faire voler, et on l’appelle le cœur. Si elle s’est fêlée pendant la bataille, comptez une avarie.
          Si elle a été perdue, le Synode en donne une plus petite, et cela coûte aussi une avarie. L’autre
          pierre est le fragment de l’Airain creux, la ruine du scénario 6. Il ne fait rien voler, c’est une
          clé, qui mettra en marche la machine de la lune. On le garde à part, dans un coffret doublé de plomb.
          Trouvez une occasion de rapprocher les deux pierres devant les joueurs. Elles se mettent à vibrer et à
          chanter ensemble, et il est utile qu’ils l’aient entendu avant le scénario 14.
        </p>
        <p>
          Enfin, le groupe a peut-être perdu la tablette de métal qui montrait la route vers Masser, ou bien il
          lui manque un coin. Ce n’est pas grave. La carte du ciel qu’il doit aller chercher à la bibliothèque
          la remplacera.
        </p>
        <RuleBox title="Le temps qui reste et l’état du navire" label="Règle">
          <p>
            Reprenez l’horloge du scénario 10, le cercle qui montre le temps restant avant la nouvelle lune.
            Elle a huit cases, ou neuf si les personnages ont gardé la dépêche de Livia, la messagère de
            l’auberge. Une ou deux sont peut-être déjà cochées.
          </p>
          <p>
            Chaque voyage en coche d’autres. Le dépôt de Vilverin en prend une, la bibliothèque une, et le
            Marais noir trois. Cela fait cinq en tout. Il reste donc au moins une case de marge, et davantage si
            le groupe n’a pas perdu de temps au scénario 10. Cochez une case de plus pour chaque perte de temps,
            comme une nuit de repos inutile, un détour ou une fouille complète du chantier.
          </p>
          <p>
            Si toutes les cases sont cochées, l’armée du Domaine aldmeri, le pays des Hauts-Elfes, arrive avant
            le décollage. Le vaisseau part alors sous les tirs et subit une avarie. Il y a une exception : si
            les personnages ont fait attaquer Alinor, la capitale ennemie, au scénario 10, cette armée est
            restée chez elle. Il n’y a ni tirs ni avarie.
          </p>
          <p>
            La Coque mesure la solidité du vaisseau. Elle commence à 6 et chaque avarie lui retire 1 point, sans
            jamais la faire descendre sous 2 au moment du décollage. Écrivez ce chiffre là où tout le monde le
            voit, car il servira jusqu’à la dernière séance.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le chantier">
        <ALire>
          <p>
            On vous avait prévenus que la cale était grande. Il faut tout de même lever la tête deux fois pour voir
            le navire en entier. Il pend au bout de ses chaînes, au-dessus des échafaudages, avec sa vieille coque
            dwemer couleur de miel sombre et, par endroits, des plaques toutes neuves que les forgerons de la Légion
            ont rivetées là où il y avait des trous. Une quarantaine de personnes travaillent dessus. On cogne, on
            s’engueule en trois langues, et l’odeur de l’huile chaude vous prend à la gorge dès l’escalier.
          </p>
          <p>
            Au centre de la coque, par une trappe ouverte, passe une lumière bleue. C’est la pierre que vous avez
            rapportée d’Anvil. Elle bourdonne doucement dans un berceau de pinces, et les ouvriers font un détour
            pour ne pas passer trop près. Sur le mur du fond, quelqu’un a peint une lune et compte les jours à la
            craie. Il n’en reste pas beaucoup.
          </p>
        </ALire>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> descend l’escalier à la rencontre du groupe
          avec un rouleau de plans sous chaque bras. C’est le savant qui a eu l’idée d’aller sur Masser. Il a
          passé vingt ans à étudier les Mananautes, les explorateurs que l’Empire envoyait autrefois vers les
          lunes, et comme personne d’autre n’a lu leurs carnets, on lui a confié la direction des travaux. Il
          n’a jamais commandé personne et cela se voit, mais les ouvriers l’aiment bien, parce qu’il les
          remercie.
        </p>
        <p>
          « Vous voilà. Bon. Il tiendra, je crois qu’il tiendra, seulement il me manque trois choses. » Il
          cherche où poser ses rouleaux et finit par les donner au personnage le plus proche. « D’abord une
          bride. C’est un anneau dwemer qui se referme autour du cœur et qui le calme, sinon il s’emballera dès
          que nous monterons. Il y en a une à Vilverin, dans un dépôt de l’Empire. Ensuite un schéma céleste,
          une carte du ciel, parce que je sais où est Masser vue d’ici, mais une fois en haut, je ne saurai
          plus. Il y en a une dans l’ancienne bibliothèque, sous la Cité impériale. Et puis du verre de garde,
          six plaques. C’est un verre enchanté qui retient l’air. Sans lui, on ne pourra pas respirer là-haut.
          Celles-là sont au Marais noir. Je suis désolé, c’est très loin. »
        </p>

        <BookHeading>Trois personnes à surveiller</BookHeading>
        <p>
          Profitez de cette première visite du chantier pour présenter trois personnes qui auront toutes l’air
          suspectes. Une seule est coupable, la troisième. Un détail permet de la trouver : le saboteur est
          gaucher.
        </p>
        <p>
          La première est <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, le maître artificier du
          Synode, qui construit le navire avec les ouvriers. C’est un homme bourru. Il revient seul la nuit
          démonter ce qu’ils ont monté le jour, et il refuse d’expliquer pourquoi. En réalité, il corrige de
          vraies erreurs. Un jour, il a oublié de vérifier une machine et deux hommes sont morts, alors il ne
          fait plus confiance à personne et il en a honte. Montrez qu’il est droitier, par exemple en le faisant
          signer un papier.
        </p>
        <p>
          La deuxième est <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des
          Murmures. On la croise dans la cale à des heures où elle n’a rien à y faire, et elle ne signe jamais
          le registre des entrées. Elle sait qu’il y a un traître sur le chantier et elle le cherche de son
          côté. Elle ne l’avouera que si on l’accuse en face.
        </p>
        <p>
          Le troisième est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un Impérial d’une quarantaine
          d’années, qui contrôle les pièces à leur arrivée et signe les bons. C’est lui, le saboteur. Il est
          toujours prêt à rendre service et connaît le prénom de tout le monde. Il reste propre et bien coiffé
          au milieu de gens couverts d’huile, ce qui fait un peu rire. Pour cacher qu’il est gaucher, il signe
          de la main droite quand on le regarde. Mais si on lui lance un outil, il l’attrape de la gauche, et
          vous pouvez montrer ce geste sans insister. C’est aussi lui qui achetait la liste des visiteurs de la
          légate à Tullus Adrio, le greffier du scénario 8. Si les joueurs ont l’idée de faire venir Tullus au
          bastion, il le reconnaîtra.
        </p>
        <p>
          « Vous arrivez de loin, leur dit Lucan, vous devez être épuisés. J’ai fait mettre des draps propres
          dans vos chambres. Attendez, donnez-moi cette caisse, je vais l’inscrire tout de suite et vous n’aurez
          plus à vous en occuper. » Derrière lui, Helvion grogne qu’il voudrait bien voir ce qu’il y a dans
          cette caisse avant qu’on l’inscrive. « Bien sûr, maître Sarn, répond Lucan. Je vous la mets de côté ?
          » Helvion hausse les épaules et s’en va. Il a l’air désagréable et Lucan a l’air charmant. C’est
          voulu, car les joueurs soupçonneront ainsi le mauvais homme.
        </p>
      </BookSection>

      <BookSection title="Vilverin, ou le gardien qui avait deux ordres">
        <p>
          Le premier voyage est court et prend une case d’horloge. Vilverin est une ruine construite par les
          Ayléides, d’anciens elfes disparus, au bord du lac Rumare, celui qui entoure la Cité impériale, à une journée du bastion. L’Empire y a
          installé un dépôt où il range les objets dangereux ou gênants, puis il l’a presque
          oublié. <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> le garde depuis dix-neuf ans avec
          deux jeunes recrues. C’est un homme de soixante ans, droit et lent, qui note tout ce qui se passe dans
          son registre et qui n’y a jamais écrit un mensonge.
        </p>
        <p>
          Les lieux sont simples. Un escalier descend du rivage jusqu’au poste de garde, une petite pièce avec
          une table, le registre et les lits des recrues. Au fond du poste, une grille fermée à clé donne sur la
          réserve, une longue salle remplie de caisses numérotées. Au bout de la réserve, une arche ouvre sur
          l’annexe, la partie la plus ancienne, où se trouve la bride. Il existe un second accès : une galerie
          inondée part du lac, à une centaine de pas de l’escalier, et ressort par un puits dans la réserve,
          derrière la grille.
        </p>
        <p>
          « Vous venez pour la caisse quarante et un, dit Hestor. J’ai reçu deux lettres à ce sujet. » Il fait
          asseoir le groupe devant sa table et y pose les deux feuilles, bien alignées. « Celle-ci me demande de
          vous la donner. Celle-là me demande de relever vos noms et de vous renvoyer. Elles sont arrivées à
          trois jours d’intervalle et elles ont toutes les deux un sceau officiel. J’ai relu le règlement hier
          soir, il ne prévoit pas ce cas. Qu’est-ce que vous feriez, vous, à ma place ? »
        </p>
        <p>
          La question est sincère. La première lettre est authentique, c’est Caeso Vibius, l’assistant de la
          légate Serena, qui l’a envoyée. La seconde est un faux, écrit par Vaelor, l’agent du Thalmor qui suit
          les personnages depuis l’acte II.
        </p>
        <p>
          Le groupe peut prouver que ce sceau est faux, ou simplement convaincre Hestor de lui faire confiance.
          Les deux tests sont donnés dans « En jeu ». Hestor ouvre alors la grille, soulagé, et montre même la
          page de la veille dans son registre. Un homme est venu examiner la caisse quarante et un, avec un
          laissez-passer du bastion. C’était Lucan, le saboteur, qui avait donné un faux nom. Sa signature
          penche à gauche, comme celle d’un gaucher, et c’est un premier indice.
        </p>
        <p>
          Le groupe peut aussi éviter Hestor en passant par la galerie inondée. C’est plus rapide et cela ne
          demande aucun test. Mais Hestor trouvera ensuite la caisse vide et des traces de pas mouillés, et il
          écrira dans son registre le nom des personnages, qu’il connaît par les lettres. Vaelor finira par lire
          cette page et comprendra quelles pièces ils cherchent. Il enverra deux soldats de plus les attendre au
          Marais noir. S’il les avait déjà envoyés à cause du scénario 10, il n’en ajoute pas d’autres.
        </p>
        <p>
          Il reste à prendre la bride. L’annexe est une salle allongée, éclairée par des pierres de Welkynd, des
          cristaux lumineux que les Ayléides fixaient aux murs. De chaque côté, des morts sont couchés dans des
          niches, un par personnage. Ce sont des gardiens, et ils restent endormis tant que la lumière brille.
          La bride est tout au fond, dans un coffret dwemer posé sur un socle et relié aux cristaux par des fils
          de cuivre. C’est la fameuse caisse quarante et un.
        </p>
        <p>
          Si l’on arrache le coffret, les cristaux s’éteignent et les morts se lèvent. Ils barrent alors le
          chemin de la sortie, mais ils ne quitteront pas l’annexe. Faites comprendre ce mécanisme aux joueurs
          avant qu’ils touchent au coffret, par exemple avec une lumière qui baisse et un mort qui remue quand
          on frôle un fil.
        </p>
        <p>
          Il y a deux façons d’éviter le combat. On peut débrancher les fils dans le bon ordre, avec un test de
          Savoir (Ayléides ou Dwemers) ou d’Altération DD 14. Si le test est raté, la lumière s’éteint et les morts se lèvent. On peut aussi créer une lumière magique, qui remplace celle des cristaux quand on prend le coffret. Elle coûte 3 de Magie et dure dix minutes, ce qui laisse le temps de ressortir.
        </p>
      </BookSection>

      <BookSection title="La bibliothèque sous la ville">
        <p>
          Ce voyage prend lui aussi une case. Sous la Cité impériale se trouve une très vieille bibliothèque, si
          grande que les archivistes n’y descendent plus. On y conserve le schéma céleste, la carte du ciel dont
          Irius a besoin. Au bas de l’escalier, il y a une salle avec un comptoir, et derrière ce comptoir
          commencent des allées de rayonnages qui se perdent dans le noir. La carte est dans un meuble fermé à
          clé, au bout de l’allée centrale.
        </p>
        <p>
          Le greffier qui tient le comptoir est mort depuis des siècles. C’est un fantôme, un petit homme au col
          boutonné, qui continue de faire son travail. Il n’est pas dangereux. Il lève sa plume en entendant des
          pas, avec un empressement un peu triste, car il n’a pas eu de lecteurs depuis très longtemps. Pour
          ouvrir le meuble, il faut qu’il inscrive chaque personnage dans son livre, et il pose à chacun trois
          questions.
        </p>
        <p>
          « Votre nom, je vous prie, et votre métier. » Il écrit, puis il attend, la tête penchée. « Et
          qu’est-ce que vous êtes venu réparer dans votre vie ? Une faute, une dispute, quelque chose que vous
          regrettez. C’est la troisième ligne du formulaire, je ne peux pas la laisser en blanc. »
        </p>
        <p>
          Posez vraiment la question à chaque joueur. Après dix séances, leurs personnages ont tous quelque
          chose à regretter. Notez les réponses, elles vous serviront à l’épilogue.
        </p>
        <p>
          Celui qui dit la vérité est inscrit au registre, et le meuble s’ouvre. Plus tard, sur la lune, il
          pourra ajouter +2 à un test de Sang-froid de son choix.
        </p>
        <p>
          Celui qui préfère mentir fait un test de Discours DD 14. Le meuble s’ouvre dans tous les cas, mais si
          le test est raté, le greffier se vexe et lui prend sa voix. Le personnage est muet jusqu’au lendemain.
        </p>
        <p>
          Enfin, le groupe peut refuser de répondre et casser la serrure. Des morts gardiens sortent alors des
          allées, un par personnage, et la carte se déchire dans la bagarre. Il sera plus difficile de diriger
          le vaisseau au scénario 12, où l’un des tests de pilotage passera de DD 14 à DD 16.
        </p>
      </BookSection>

      <BookSection title="Le Marais noir">
        <ALire>
          <p>
            Cela fait six jours que vous avez les pieds mouillés. Tout est vert et noir, l’eau est tiède, et des
            insectes gros comme le pouce se posent sur vous dès que vous arrêtez de marcher. Votre guide vous
            fait signe de vous baisser. Entre les roseaux, vous apercevez un village sur pilotis, une vingtaine
            de maisons de jonc reliées par des passerelles. Aucune fumée n’en sort, alors que c’est l’heure du
            repas.
          </p>
          <p>
            Les habitants sont un peu plus loin. Ils font la chaîne dans la tourbe, avec de l’eau jusqu’à la taille,
            les vieux comme les jeunes, et ils se passent des caisses qui sortent d’une bouche de pierre à moitié
            enfoncée dans la boue. Des soldats en armure dorée les surveillent depuis les planches. L’un d’eux, qui
            s’ennuie, jette des cailloux dans l’eau.
          </p>
        </ALire>
        <p>
          Ce voyage prend trois cases d’horloge, et c’est le seul des trois où l’ennemi est arrivé avant le
          groupe. Autrefois, les mages du Synode ont caché leurs plaques de verre de garde dans un petit abri de
          pierre enterré près de ce village. Ils n’ont rien dit aux habitants, des pêcheurs argoniens, le peuple
          reptile du Marais noir. Des soldats du Domaine aldmeri ont découvert cet abri. Depuis deux jours, ils
          obligent les pêcheurs à le vider pour eux.
        </p>
        <p>
          Le village se trouve au nord. L’abri est au sud, à une centaine de pas, au milieu d’une étendue de
          tourbe où l’on s’enfonce jusqu’à la taille. Une passerelle de planches relie les deux, et c’est là que
          se tiennent les soldats. Le groupe arrive par l’ouest, à travers les roseaux.
        </p>
        <p>
          Leur officière porte un masque de cuivre contre les insectes. Elle donne deux ou trois ordres d’une
          voix égale, elle ajuste ses gants, et les joueurs la reconnaîtront sans doute avant que vous ne la
          nommiez. C’est la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui avait attaqué le fort
          Brisegrès au scénario 1, la nuit de leur évasion. Elle avait l’ordre de ne laisser aucun témoin en vie, les personnages lui ont échappé, et ses chefs l’ont
          punie en l’envoyant dans ce marais. Elle doit rapporter les plaques à l’archimage Vaelion Sul, le
          grand ennemi de la campagne. Il a son propre vaisseau, l’Oiseau du soleil, et il a besoin de ce verre, lui aussi, pour garder de l’air à bord. Si Larethil est morte plus tôt dans la campagne, prenez une autre officière, qui fera la même offre. </p>
        <p>
          « Je me demandais si ce serait vous, dit-elle en voyant arriver les personnages. J’ai lu tellement de
          rapports à votre sujet. » Elle regarde les pêcheurs, puis l’eau noire. « Il y a six plaques de verre.
          J’en ai besoin, vous aussi. J’ai deux sœurs à Alinor qui vivent de ma solde et je n’ai aucune envie de
          mourir ici. Trois pour vous, trois pour moi, et personne ne se bat. Réfléchissez, mais décidez avant
          la pluie. »
        </p>
        <p>Les joueurs ont plusieurs possibilités, et aucune n’est parfaite.</p>
        <p>
          Ils peuvent accepter le partage. Larethil est sincère et tiendra parole. Mais avec trois plaques au
          lieu de six, leur vaisseau partira avec une avarie. Et celui de Vaelion, mieux protégé, sera plus
          dangereux au scénario 14.
        </p>
        <p>
          Ils peuvent attaquer. Larethil ordonne la retraite dès qu’elle a perdu la moitié de sa Santé, et ses
          soldats emportent les plaques qu’ils ont sous la main.
        </p>
        <p>
          Ils peuvent se cacher dans les roseaux, attendre que les soldats aient sorti toutes les plaques, et
          leur tomber dessus au moment où ils s’en vont. C’est une bonne idée, qui permet une attaque surprise.
          Le risque est que ces soldats portent les plaques dans les bras pendant le combat, et qu’elles se
          cassent.
        </p>
        <p>
          Ils peuvent enfin commencer par libérer les pêcheurs. Ces gens connaissent chaque trou d’eau, et ils
          transporteront les plaques bien à plat sur leurs pirogues, sans aucun test. Mais Wuleen, la doyenne du
          village, pose une question. « Et nous, quand vous serez partis ? Les soldats reviendront. » Elle a
          raison. Si personne n’aide les habitants à partir, le Domaine brûlera le village pour se venger. Les
          mettre à l’abri prend une case d’horloge.
        </p>
        <p>
          Quelle que soit la solution, si une ou plusieurs plaques sont perdues ou fêlées, le vaisseau subit une
          avarie, une seule en tout. Notez aussi si Larethil est repartie avec du verre, et si elle est encore
          en vie.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un abîme le navire">
        <p>
          Cette partie se joue en trois fois, entre les voyages. À chaque retour du groupe, donnez les nouvelles
          de la guerre, puis racontez qu’on monte la nouvelle pièce sur le navire. Quelque chose cloche, parce
          que Lucan est passé par là. Demandez un test de Perception.
        </p>
        <p>
          Si un personnage réussit, il découvre le sabotage à temps, on le répare, et il trouve en même temps un
          indice sur le coupable. Si tout le monde échoue, ne dites rien. Comptez une avarie en secret, que vous
          annoncerez au décollage. Le premier de ces tests a un bonus de +2 si les personnages ont pris la
          sacoche de Vaelor au scénario 10, parce qu’ils y ont vu une écriture de gaucher.
        </p>
        <p>
          Au premier retour (DD 12), l’une des pinces qui tiennent le cœur du vaisseau est fendue. Tout près, au
          tableau où l’on accroche les outils, un compas a été rangé à l’envers, comme le ferait quelqu’un qui
          se sert de sa main gauche.
        </p>
        <p>
          Au deuxième retour (DD 13), la carte du ciel, qu’on vient de fixer près de la barre, a été décalée d’un cheveu, assez pour faire dévier le navire. Dans le registre, la ligne qui note son arrivée a été réécrite. L’encre a bavé,
          comme il arrive aux gauchers, dont la main frotte ce qu’ils viennent d’écrire. Si le groupe n’a pas encore rapporté la carte, échangez ce sabotage avec le suivant et gardez les DD dans l’ordre. </p>
        <p>
          Au troisième retour (DD 14), l’un des signes magiques qui protègent la coque a été tracé à l’envers,
          de droite à gauche. De plus, quelqu’un a mis de l’eau dans le tonique qui aide les mages à garder leur
          concentration.
        </p>
        <p>
          Deux de ces indices suffisent pour comprendre que l’on cherche un gaucher. Il reste à regarder quelle
          main chacun utilise sur le chantier, et Lucan se trahira si on lui lance quelque chose.
        </p>
        <p>
          Vos joueurs se tromperont peut-être de coupable. S’ils accusent Helvion ou Silene, ils perdent du
          temps à fouiller et à interroger, ce qui coche une case, et ils leur doivent de vraies excuses.
        </p>
        <p>
          Si c’est Helvion, il pose ses outils, devient tout rouge et finit par avouer à voix basse pourquoi il
          revient la nuit. Il y a douze ans, dans la ville de Cheydinhal, il a signé une pompe de mine sans la
          vérifier. Elle a cédé, et deux hommes qui se trouvaient dessous sont morts. Depuis, il ne peut pas
          dormir sans avoir tout contrôlé.
        </p>
        <p>
          Quand les joueurs accusent enfin Lucan, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> fait fermer
          les portes de la cale. L’assistant de la légate Serena aide à recruter les ouvriers du chantier, et
          c’est lui qui avait embauché Lucan.
        </p>
        <p>
          « Je vous ai demandé des lettres de vos anciens patrons, dit-il. J’ai écrit à Skingrad pour vérifier.
          J’ai même écrit deux fois. »
        </p>
        <p>
          « Je sais, dit Lucan. C’est moi qui recevais le courrier, et c’est moi qui vous ai répondu. Je le
          regrette, Caeso, vous avez toujours été correct avec moi. »
        </p>
        <p>
          Il ne crie pas et ne cherche pas à nier. Quand il était enfant, l’armée des Hauts-Elfes a pris et
          pillé la Cité impériale, et il a vu mourir beaucoup de gens de son quartier. Il en a gardé la
          conviction que chaque fois que l’Empire résiste, ce sont les pauvres qui paient. Vaelor lui a fourni
          les faux papiers et l’argent, mais il n’a pas eu besoin de le convaincre.
        </p>
        <p>
          Lucan est persuadé que le Numidium suivra le vaisseau dans le ciel. Il veut donc que le navire décolle
          et qu’il se perde là-haut, avec le géant derrière lui. « Il ira où vous irez, explique-t-il aux
          personnages. Une dizaine de morts là-haut, ou des villes entières ici. Dites-moi que vous n’y avez
          jamais pensé. »
        </p>
        <p>
          Si on le capture, il montre ce qu’il a abîmé et le groupe répare une avarie. Ses papiers révèlent
          aussi que Vaelion Sul possède un vaisseau, l’Oiseau du soleil, prêt à quitter Alinor pour Masser. Les
          personnages savent donc qu’ils ne seront pas seuls sur la lune.
        </p>
        <p>
          Si Lucan s’enfuit, on ne le retrouve pas. Il change de nom et redevient un fonctionnaire de l’Empire
          parmi d’autres. Les joueurs le reverront à l’épilogue.
        </p>

        <BookHeading>Le dernier essai</BookHeading>
        <p>
          Quand les trois pièces sont montées, Irius demande qu’on allume le cœur, la grosse pierre d’éthérium,
          à pleine puissance. Pendant une minute, tout se passe si bien que les ouvriers commencent à applaudir.
          Puis un tuyau casse. L’énergie de la pierre s’échappe sous forme de lumière brûlante. Irius est juste
          à côté. Il plonge les deux mains dedans pour tenir la bride fermée, parce que, s’il la lâche, toute la
          cale prendra feu.
        </p>
        <p>
          « Ne me touchez pas ! crie-t-il. Je le tiens, je le tiens. Est-ce que quelqu’un peut… Non, je ne crois pas
          que je le tienne. »
        </p>
        <p>Les joueurs n’ont qu’un instant pour réagir, et vous leur donnez clairement les trois possibilités.</p>
        <p>
          Ils peuvent tirer Irius en arrière et refermer la bride à sa place, avec un test d’Athlétisme DD 14.
          S’il est réussi, Irius survit, avec des brûlures et un tremblement des mains qui reviendra chaque fois
          que le vaisseau vibrera. S’il est raté, il tient la bride jusqu’au bout et il en meurt. Dans les deux
          cas, le cœur est intact.
        </p>
        <p>
          L’un d’eux peut prendre la décharge à sa place, sans aucun test. Il encaisse 2d6 dégâts, et Irius est
          sauvé.
        </p>
        <p>
          Ils peuvent enfin éteindre le cœur d’un seul coup, avec le levier d’arrêt. Cela sauve Irius, mais le
          choc abîme le navire, qui subit une avarie.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Convaincre Hestor d’ouvrir le dépôt',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il ouvre la grille et montre la page de la veille dans son registre.',
            echec: 'Il ouvre la grille, mais il insiste pour accompagner le groupe jusqu’à la bride. Il ne sait pas se battre et il faudra le ramener vivant.'
          },
          {
            situation: 'Prouver à Hestor que la seconde lettre est un faux',
            competence: 'Savoir (politique) ou Perception',
            dd: 13,
            reussite: 'Hestor se range aussitôt du côté du groupe et donne la fausse lettre au groupe, comme preuve contre Vaelor.',
            echec: 'Il hésite et envoie l’une de ses recrues vérifier à la Cité. Cela coûte une case d’horloge.'
          },
          {
            situation: 'Transporter les plaques de verre à travers le marais',
            competence: 'Survie ou Athlétisme, test de groupe',
            dd: 14,
            reussite: 'Les six plaques arrivent intactes. Avec les pirogues argoniennes, ce test est inutile.',
            echec: 'L’une d’elles se fêle pendant le trajet, et le vaisseau subit une avarie.'
          },
          {
            situation: 'Approcher de l’abri sans déclencher l’alarme magique',
            competence: 'Furtivité',
            dd: 14,
            reussite: 'Le groupe peut attaquer par surprise ou rejoindre les pêcheurs prisonniers sans être vu.',
            echec: 'Quelqu’un accroche un fil enchanté tendu entre les roseaux. Les soldats sont prévenus, et des nuages d’insectes s’envolent, ce qui donne -2 en Archerie à tout le monde.'
          },
          {
            situation: 'Faire parler Lucan une fois capturé',
            competence: 'Discours',
            dd: 15,
            reussite: 'Il décrit l’Oiseau du soleil, le vaisseau de Vaelion Sul, et prévient que l’archimage arrivera sur Masser peu de temps après le groupe.',
            echec: 'Il se contente de répéter la phrase qu’on lui a apprise : « Le ciel n’attend pas les empires. »'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage, à Vilverin ou à la bibliothèque', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige +1d6. Il ne quitte pas sa salle, et il suffit donc d’en sortir pour lui échapper.' },
          { nom: 'Soldat du Thalmor', nombre: 'trois au Marais noir, cinq si Vaelor les a prévenus', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il vise celui qui porte les plaques.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle se replie quand elle tombe à 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'On le combat au milieu des échafaudages. Un sort raté contre lui touche une conduite et inflige 1d6 à tous ceux qui sont près du cœur.' }
        ]}
      />

      <BookSection title="La veille du départ">
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> vient elle-même donner l’ordre de
          mission, dans la cale, devant les ouvriers. Il faut aller sur Masser et y trouver la machine que
          cherchaient déjà les Mananautes, qu’on l’appelle la Clé du Treillis ou le Pylône d’Aetherius. Il faut
          s’en servir avant que le Numidium ne détruise une autre ville. Serena voudrait ajouter quelque chose,
          elle regarde le navire, et elle finit par leur demander s’ils ont assez de couvertures.
        </p>
        <p>
          Faites la liste de ceux qui partent avec les personnages. Il y a Helvion, l’artificier, et l’espionne
          Silene. Il y a aussi la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, du Synode,
          avec trois jeunes mages. Silene et Calara sont du voyage même si le groupe n’a passé aucun accord avec
          elles, car Serena refuse de laisser partir le navire sans mages. Irius embarque s’il a
          survécu. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé de Morrowind, les
          accompagne s’il est devenu leur allié au scénario 8. Tous les autres restent à terre.
        </p>
        <p>
          Accordez à chaque personnage une dernière soirée et demandez à qui il va dire au revoir. Si
          la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, de la prison du scénario 1, est
          encore en vie, elle est venue au bastion. Elle leur annonce qu’elle en gardera la porte jusqu’à leur
          retour. Puis elle demande au personnage qu’elle connaît le mieux à qui il faudra écrire s’ils ne
          reviennent pas.
        </p>
        <p>
          Avant de ranger, notez ce qui servira plus tard. Il vous faut la Coque du vaisseau et le nom des
          personnages qui ont dit la vérité au greffier de la bibliothèque, à cause de leur bonus de +2.
        </p>
        <p>
          Regardez aussi ce qu’est devenu Lucan. S’il a été pris, le groupe sait que Vaelion Sul viendra sur la
          lune et il pourra préparer ses défenses au scénario 14. S’il n’a jamais été découvert, c’est Helvion
          qui comprendra tout pendant le décollage, trop tard pour réparer.
        </p>
        <p>
          Reste Larethil. Si elle s’est enfuie ou si l’on a partagé avec elle, les joueurs la retrouveront sur
          Masser, dans la garde de l’archimage. Si elle est morte, un soldat ordinaire prend sa place. Et si
          elle a rapporté des plaques de verre de garde, le vaisseau de Vaelion sera mieux protégé et pourra
          tirer deux fois sur le groupe au scénario 14, au lieu d’une.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
