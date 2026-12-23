import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Nuit où Brisegrès brûla' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="L’essentiel">
        <p>
          Ce soir, vos joueurs s’évadent d’une prison qui s’écroule. Des soldats hauts-elfes ont attaqué le fort en pleine nuit, le feu gagne les étages, et les grilles des cellules se descellent.
        </p>
        <p>
          Ils pourraient filer droit vers la sortie. Seulement, leurs affaires sont à l’étage, un soldat de dix-neuf ans appelle à l’aide sous une poutre, et un espion vole les papiers que les elfes sont venus chercher. Chaque détour coûte du temps, et quelques jets ratés suffisent à leur fermer une porte. Donnez-leur envie de rester alors qu’ils devraient courir, annoncez le prix de chaque détour, et laissez-les se disputer.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Toute cette attaque vise un seul homme. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, a découvert que les Hauts-Elfes achetaient en secret, à prix d’or, des pièces de machines millénaires. Il a volé trois feuilles qui le prouvaient et les a portées à l’Empire, persuadé qu’on le remercierait.
        </p>
        <p>
          Mais l’Empire avait signé la paix, et ces trois feuilles risquaient de rallumer la guerre. Il a donc enfermé Ammar à Fort Brisegrès, une prison qui garde un col oublié entre les provinces de Cyrodiil et de Lenclume. Les trois feuilles y sont aussi, dans un étui de cuir rangé à l’étage avec les affaires des prisonniers. Dans toute la suite, cet étui s’appelle « le dossier ».
        </p>
        <p>
          Le Thalmor, le parti au pouvoir chez les Hauts-Elfes, a fini par retrouver Ammar. Cette nuit, il envoie <Pnj slug="justiciar-larethil">Larethil</Pnj>, une de ses justicières, avec une douzaine de soldats et un espion. Elle doit reprendre l’homme et le dossier, puis faire tuer tous les témoins, et vos joueurs en font partie.
        </p>
        <p>
          Gardez le dernier secret pour vous. Avec ces pièces, le Thalmor reconstruit le Numidium, un géant de métal capable d’écraser une ville en marchant dessus. Les joueurs ne l’apprendront que bien plus tard. S’ils demandent ce soir à quoi servent les machines, répondez que personne au fort ne le sait.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Il vous faut deux réponses de chaque joueur : pourquoi son personnage est en prison, et quel objet on lui a confisqué. Vous les avez déjà si vous avez joué l’arrivée au fort, sur la page de l’acte I. Notez les objets, ils attendent leurs propriétaires dans la salle des casiers.
        </p>
        <p>
          Les personnages partagent une cellule, ou deux cellules voisines s’ils sont nombreux. Ils portent des fers aux poignets, et ces fers leur donnent -2 à leurs jets d’Athlétisme. Comme arme, ils n’ont qu’une chaîne ou un barreau arraché, qui inflige 1d6 dégâts.
        </p>
      </BookSection>

      <BookSection title="Réveil dans les cachots">
        <p>Baissez un peu la lumière si vous le pouvez, et lisez ce texte.</p>
        <ALire>
          <p>
            Il fait nuit, il fait froid, et vous dormiez. Au fond du couloir des cachots, une seule torche brûle encore. En face de votre cellule, deux mains sont posées sur une grille. Quelqu’un d’autre est réveillé.
          </p>
          <p>
            Là-haut, un homme crie. Puis un choc énorme secoue le fort, le sol se soulève sous votre paillasse, et de la poussière vous tombe dans les yeux. Des bottes courent au-dessus de vos têtes.
          </p>
          <p>
            Les cris s’arrêtent les uns après les autres, et bientôt vous n’entendez plus que des voix très calmes, qui parlent elfique et se rapprochent de l’escalier. Un deuxième choc fend le mur. En face de vous, la grille s’arrache de la pierre et tombe dans le couloir.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          Les deux mains appartenaient à <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière maigre et grise, qui enjambe la grille et se retrouve libre avant tout le monde. C’est une Khajiite, du peuple des hommes-chats, et comme beaucoup des siens, elle ne dit pas « je », elle dit « S’rifa ».
        </p>
        <p>
          Elle pourrait filer, mais elle a entendu les cris elle aussi, et elle ne veut surtout pas monter la première. Elle vient s’accroupir devant la cellule des personnages et tire une épingle de sa fourrure.
        </p>
        <p>
          « S’rifa ouvre cette serrure le temps de compter jusqu’à dix. Ensuite vous l’emmenez, et c’est vous qui passez devant. »
        </p>
        <p>
          Demandez aux joueurs ce qu’ils répondent. S’ils hésitent, elle va faire la même offre à la cellule d’à côté, assez fort pour qu’ils l’entendent.
        </p>
        <p>
          Si on lui demande pourquoi elle ne part pas toute seule, elle regarde le plafond. « Parce que S’rifa est petite, et que vous, vous êtes gros. Les elfes viseront les gros. Alors, on ouvre ? »
        </p>
        <p>
          Si on lui demande pourquoi elle est encore en prison avec une épingle pareille, elle baisse la voix. « Toutes les nuits, il y a un garde en haut de l’escalier. Cette nuit, S’rifa l’a appelé. Il ne répond plus. »
        </p>
        <p>
          Les joueurs ont tout intérêt à dire oui, car elle connaît le fort mieux que les gardes. Un vieux passage secret court dans l’épaisseur des murs, et elle s’en servait pour monter sa marchandise à l’étage. Si on lui propose de le prendre, elle refuse tout net. « Pas ce soir. Il y a quelqu’un dedans. S’rifa l’a entendu marcher. »
        </p>
        <p>
          Quatre autres prisonniers appellent depuis leurs cellules. Décrivez l’un d’eux, un grand gaillard à l’oreille abîmée, car au scénario 2, un de ses amis demandera de ses nouvelles.
        </p>
        <RuleBox title="L’horloge du fort" label="Règle">
          <p>
            Quand la première grille s’ouvre, dessinez un cercle au milieu de la table et coupez-le en six parts. C’est l’horloge du fort. Chaque fois que le groupe perd du temps, coloriez une part devant tout le monde : il vient de perdre un cran. Pendant un combat, l’horloge s’arrête.
          </p>
          <p>
            Annoncez toujours le prix avant que les joueurs choisissent. « Vous pouvez dégager le soldat, mais ça vous coûte un cran. » Puis taisez-vous et laissez-les décider.
          </p>
          <p>
            Certains choix demandent un jet. Le joueur lance le dé à vingt faces, ajoute sa compétence, et doit atteindre le DD, le chiffre indiqué (tout est expliqué dans <Link href="/regles">les règles</Link>). S’il lui manque de 1 à 4 points, son personnage réussit avec un petit ennui de votre invention. S’il lui en manque 5 ou plus, lisez ce qui est écrit après « Raté ». Si rien n’est écrit, le groupe perd un cran.
          </p>
          <p>
            À certains crans, le fort change. Racontez d’abord l’événement, puis appliquez la règle.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>2 crans.</strong> La fumée envahit les couloirs. Tout le monde a -2 en Perception.</li>
            <li><strong>4 crans.</strong> La tour sud s’écroule avec le bureau du capitaine. L’espion Elyndor s’enfuit avec le dossier, sauf si le groupe l’a déjà pris.</li>
            <li><strong>5 crans.</strong> Larethil quitte le fort en emmenant Ammar.</li>
            <li><strong>6 crans.</strong> L’égout s’effondre et on ne peut plus sortir par là. Des pierres tombent partout : chaque personnage reçoit 1d6 dégâts, sauf s’il réussit un jet d’Athlétisme DD 12.</li>
          </ul>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Accepter le marché de S’rifa',
              suite: 'Elle ouvre la grille sans jet. Pour les fers, il lui faudrait dix minutes par personne, et elle refuse de rester en bas aussi longtemps. Elle guide le groupe dans le fort et répond à ses questions. Au moment de traverser la cour, elle aperçoit les elfes et disparaît. Les personnages la retrouveront dehors.'
            },
            {
              quoi: 'Ouvrir la cellule sans elle',
              test: 'Athlétisme ou Crochetage DD 10',
              suite: 'La grille cède, ou la serrure. S’rifa hausse les épaules et s’en va de son côté.',
              rate: 'la grille s’abat avec un bruit énorme. Un garde du fort descend voir, l’épée à la main, et le groupe perd 1 cran. L’homme est seul et mort de peur. On peut le battre ou l’embobiner.'
            },
            {
              quoi: 'Libérer les quatre autres prisonniers',
              prix: '1 cran',
              suite: 'Ils remontent l’escalier en courant et s’éparpillent dans le fort. Pendant que les soldats les poursuivent, le groupe gagne +2 à son prochain jet de Furtivité.'
            }
          ]}
        />
        <RuleBox title="S’rifa a une copie de la carte" label="Pour le MJ">
          <p>
            Une des trois feuilles du dossier est une carte. Il y a trois semaines, avant son arrestation, S’rifa fouillait la nuit parmi les affaires des prisonniers, et elle est tombée dessus. Elle a cru à un trésor. Elle a recopié la carte en vitesse, elle a recollé le cachet de l’étui, et la copie est cousue depuis dans la doublure de sa veste.
          </p>
          <p>
            Ce soir, elle n’en parle à personne. Si les joueurs laissent échapper le dossier, c’est avec cette copie que l’aventure continuera.
          </p>
        </RuleBox>
        <Autrement titre="Si le groupe part sans S’rifa">
          <p>
            Elle s’en sort toute seule et elle leur en veut. Au scénario 3, elle sera passée au village avant eux et n’aura pas voulu les attendre.
          </p>
        </Autrement>

        <BookHeading>Le gardien descend se cacher</BookHeading>
        <p>
          Des pas dégringolent l’escalier, et tout le monde se tait. Ce n’est que <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, un gros homme à bout de souffle qui serre ses clés contre son ventre. Il a vu le massacre et il descend se cacher chez ses prisonniers. En découvrant une cellule ouverte, il s’arrête net sur la dernière marche.
        </p>
        <p>
          « Bon. Bon, écoutez. Vous retournez là-dedans, et moi, je dirai que je n’ai rien vu. D’accord ? »
        </p>
        <p>
          Un éclair bleu traverse l’escalier derrière lui, et il rentre la tête dans les épaules.
        </p>
        <p>
          « Ils ont tué Marcus. Là, juste en haut. Vous savez vous battre, vous, non ? »
        </p>
        <p>
          Si S’rifa est là, il évite de la regarder. Elle le payait pour son silence, et il l’a dénoncée quand même. Elle, par contre, le regarde bien en face.
        </p>
        <p>
          « Tu as vendu S’rifa. »
        </p>
        <p>
          « Tu avais un mois de retard ! »
        </p>
        <p>
          Laissez les joueurs s’en mêler. S’ils préfèrent écouter, S’rifa continue.
        </p>
        <p>
          « Tu l’as vendue à qui ? »
        </p>
        <p>
          « Au capitaine ! »
        </p>
        <p>
          « Et il est vivant, le capitaine ? »
        </p>
        <p>
          Brolin n’en sait rien. Il se tourne vers les personnages, prêt à suivre le premier qui lui promettra de le protéger.
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener avec eux',
              suite: 'De soulagement, Brolin leur retire les fers et déverrouille toutes les portes du fort. En route, il finit par avouer que le mois dernier, il a vendu un vieux plan du fort à un marchand elfe très poli, et que le passage secret y était dessiné. Il comprend seulement maintenant à qui il a eu affaire. Vos joueurs, eux, sauront que l’ennemi circule dans les murs.'
            },
            {
              quoi: 'Lui prendre ses clés et le laisser là',
              test: 'Discours ou Vol à la tire DD 10',
              suite: 'Les clés ouvrent les fers et toutes les serrures du fort. Mais les Hauts-Elfes trouveront Brolin, et pour sauver sa peau, il leur décrira les évadés un par un. Leurs portraits seront affichés au scénario 3.',
              rate: 'il panique et lâche les clés dans la rigole. Il faut les repêcher à tâtons, et le groupe perd 1 cran.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="À travers le fort en feu">
        <p>
          L’escalier des cachots débouche sous une arcade, au bord de la cour. Le garde de nuit est couché en travers des dernières marches. C’est Marcus, le soldat qui descendait la soupe. Son épée est restée au fourreau, et une brûlure bleue lui traverse la poitrine. Montrez bien cette blessure aux joueurs : au scénario 2, son ami, le caporal Decius, les accusera de l’avoir tué, et ils auront de quoi lui répondre.
        </p>
        <p>
          Une fumée épaisse remplit la cour. On y distingue seulement des silhouettes en armure dorée, et une voix de femme qui donne des ordres en elfique, sans jamais hausser le ton. Les elfes n’ont pas vu le groupe. Juste à côté de l’arcade, un autre escalier monte à l’étage.
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />
        <p>
          Les joueurs vont où ils veulent. S’rifa ou Brolin leur disent ce qu’il y a là-haut : la salle des casiers, l’infirmerie et le bureau du capitaine. S’ils sont seuls, ils découvrent les trois portes dans le couloir.
        </p>
        <p>
          Montrez-leur l’horloge. Avec un peu de chance, ils peuvent tout visiter, mais un ou deux jets ratés feront tomber la tour sud avant qu’ils y entrent. S’ils préfèrent partir tout de suite, passez à la scène de la cour.
        </p>
        <Plan id="act-i/prison-escape" cle="etage" />

        <BookHeading>La sergente barre la porte des casiers</BookHeading>
        <p>
          Quelqu’un a poussé un banc en travers de la porte. Derrière, une femme en armure tient son épée à deux mains. C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, la cheffe de la garde de nuit. Elle n’a pas dormi depuis deux jours, et derrière elle, deux de ses soldats perdent leur sang, assis contre le mur.
        </p>
        <p>
          « Des prisonniers. Il ne manquait plus que vous. Écoutez, le plafond ne va pas tenir, et ces deux-là, je ne peux pas les porter toute seule. Aidez-moi à les descendre dans l’escalier. Après, vous reprendrez vos affaires, et j’écrirai dans le registre que vous êtes morts cette nuit. »
        </p>
        <p>
          Si on lui demande pourquoi elle ferait ça pour des prisonniers, elle montre l’escalier du menton. « Parce que vous avez des bras. Vous prenez les épaules ou les pieds ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Porter les blessés',
              prix: '1 cran',
              suite: 'Dalia les cache au pied des marches et les fera sortir après le départ des elfes. Puis elle ouvre son registre, demande à chacun son nom et l’ajoute à la liste des morts. Les Hauts-Elfes qui le liront ne sauront pas qui s’est évadé.'
            },
            {
              quoi: 'Forcer le passage',
              suite: 'Dalia ne se bat pas. Elle se met devant ses hommes et laisse entrer le groupe. Le registre, lui, garde les vrais noms des personnages, et les Hauts-Elfes le trouveront.'
            }
          ]}
        />
        <p>
          Chaque personnage retrouve son casier et l’objet confisqué. Demandez à chaque joueur ce que le sien attrape en premier. Près de la porte, une clé pend à un clou. C’est celle des fers, pour ceux qui les portent encore.
        </p>

        <BookHeading>Un espion fouille les étagères</BookHeading>
        <p>
          Pendant qu’ils se servent, demandez un jet de Perception DD 12. Ceux qui le réussissent voient bouger une petite lumière au fond de la salle. Un homme fouille les étagères, la main devant sa lampe.
        </p>
        <p>
          C’est <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion du Thalmor. Il est entré par le passage secret, qui débouche derrière les dernières étagères, et avec tout ce vacarme, Dalia ne l’a pas entendu. Il vient de trouver le dossier.
        </p>
        <p>
          Il est seul, ils sont plusieurs, et il n’a aucune envie de mourir pour des papiers qu’on lui a interdit de lire. Il lève sa main libre et sourit.
        </p>
        <p>
          « Attendez, attendez. On peut sûrement s’entendre. Vous me laissez cet étui, et je vous indique une sortie que personne ne surveille. »
        </p>
        <p>
          Si on lui demande ce que contient l’étui, il a l’air sincèrement navré. « On m’a défendu de l’ouvrir. Trois fois. Vous imaginez comme j’y pense. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Accepter son marché',
              suite: 'Il emporte le dossier et leur indique une petite porte au nord de la cour. Ce n’est pas un piège. Mais pendant toute la discussion, il a appris leurs visages par cœur, et il se lancera à leur recherche au scénario 3.'
            },
            {
              quoi: 'Lui voler le dossier',
              test: 'Vol à la tire ou Furtivité DD 13',
              suite: 'Le groupe a le dossier.',
              rate: 'il s’enfuit avec par le passage secret. Il reste une chance de le rattraper dans la cour.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'À son tour, Elyndor ne frappe pas, il recule entre les étagères vers le passage secret. S’il perd la moitié de sa Santé, il lâche le dossier et s’enfuit. S’il tient encore debout à la fin du deuxième tour, il disparaît avec.'
            }
          ]}
        />
        <Autrement titre="Si personne ne remarque la lumière">
          <p>
            L’espion repart par où il est venu, le dossier sous sa cape, et rejoint Larethil dans la cour.
          </p>
        </Autrement>
        <RuleBox title="Ce qu’il y a dans le dossier" label="Invention de campagne">
          <p>
            Le dossier est un étui de cuir plat, fermé par un cachet de cire orné de trois plumes autour d’un œil. Ce dessin reviendra souvent dans la campagne, alors dessinez-le pour vos joueurs. L’étui contient trois feuilles.
          </p>
          <p>
            <strong>Une liste d’achats.</strong> Des centaines de pièces de machines, toutes livrées sur un même chantier près d’Alinor, la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>Une carte.</strong> Elle mène à une ruine appelée l’Airain creux, mais elle est couverte de chiffres et de signes illisibles pour les personnages. Il leur faudra un érudit.
          </p>
          <p>
            <strong>Un ordre signé Vaelion Sul.</strong> « Terminez les achats avant l’hiver. Faites taire tous ceux qui ont lu ces comptes. » Les joueurs n’ont jamais entendu ce nom. C’est celui du grand ennemi de la campagne, un archimage haut-elfe.
          </p>
        </RuleBox>

        <BookHeading>Un soldat coincé sous une poutre</BookHeading>
        <p>
          De l’infirmerie, en face, vient une toux, puis un appel. Le feu a pris aux lits. Un soldat de dix-neuf ans est allongé sur le dos, une poutre en travers de la jambe, et il essaie de la repousser avec un manche à balai. Dalia l’entend aussi, mais elle ne peut pas quitter ses deux blessés.
        </p>
        <p>
          « Par ici ! C’est Quintus ! C’est moi qui descends l’eau, le matin, vous vous rappelez ? J’ai la jambe coincée. S’il vous plaît, ne partez pas. »
        </p>
        <p>
          Il porte autour du cou la clé de la poterne, une petite porte derrière le fort. S’il voit que les personnages l’ont remarquée, il pose la main dessus. « Elle ouvre derrière. Je vous la donne. Mais d’abord moi, et après la clé, d’accord ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Soulever la poutre',
              test: 'Athlétisme DD 12',
              prix: '1 cran',
              suite: 'Quintus est libre et tient parole pour la clé. Il boite, il lui faut une épaule pour marcher. Des fuyards ont vu la scène, et leur récit arrivera au village avant le groupe. Au scénario 3, on lui ouvrira les portes.',
              rate: 'Quintus se dégage quand même, mais la poutre retombe et blesse le personnage, qui reçoit 1d6 dégâts. Le groupe perd 1 cran de plus.'
            },
            {
              quoi: 'Prendre la clé et s’en aller',
              suite: 'Des fuyards l’ont vu aussi. Au village, on racontera que les évadés ont laissé brûler un gamin.'
            }
          ]}
        />

        <BookHeading>Le capitaine brûle ses papiers</BookHeading>
        <p>
          Au bout du couloir s’ouvre la tour sud. Le commandant du fort, le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, a mis sa cuirasse par-dessus sa chemise de nuit. À genoux devant son poêle, il y jette ses papiers par poignées pour que les Hauts-Elfes ne les trouvent pas. Les murs craquent déjà, et la tour tombera au quatrième cran.
        </p>
        <p>
          « Si c’est vous qui avez fait entrer ces elfes, je vous pendrai de mes mains », dit-il sans se retourner. Puis il voit leurs haillons de prisonniers et sa voix retombe. « Non. Évidemment que non. Mais qu’est-ce qu’ils viennent chercher, à la fin ? »
        </p>
        <p>
          Il s’en doute un peu. Il a posé une lettre à part sur la table, et il n’arrive pas à la brûler. C’est l’ordre de cacher Ammar et de n’en parler à personne, signé par le conseiller Daro, un homme puissant de la capitale. Cette lettre prouve que l’Empire savait tout, et aussi que Varo n’a fait qu’obéir.
        </p>
        <p>
          Si les joueurs lui parlent d’Ammar, il pose enfin ses papiers. « Je ne sais même pas ce qu’il a fait. On m’a dit de le cacher, y compris à mes gardes. J’ai demandé quatre fois des renforts, et on m’a envoyé un prisonnier. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre de leur innocence',
              test: 'Discours DD 12',
              suite: 'Varo leur confie la lettre. Il ordonne à ses soldats de les laisser partir et poste ses derniers archers sur les remparts pour couvrir leur fuite. Le groupe a +2 à ce jet s’il montre le cachet du dossier.',
              rate: 'il appelle deux gardes et leur ordonne d’arrêter ces menteurs. Au scénario 2, ses soldats seront à leurs trousses.'
            },
            {
              quoi: 'Le voler',
              suite: 'Il tourne le dos à la table. Pendant qu’un personnage l’occupe, un autre ramasse la lettre et une carte des collines, qui donnera +2 au premier jet du scénario 2. Varo s’en aperçoit quelques minutes plus tard. Il en conclut qu’ils travaillent pour les elfes, et il envoie ses soldats les arrêter.'
            }
          ]}
        />
        <Autrement titre="Si le groupe ne passe pas voir Varo">
          <p>
            Il quitte la tour juste avant qu’elle tombe. Des évadés, il ne sait qu’une chose, c’est que leurs cellules sont vides, et il envoie des soldats les rattraper au scénario 2.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un homme à genoux dans la cour">
        <p>
          Toutes les sorties sont de l’autre côté de la cour. C’est la grande scène du chapitre, alors prenez votre temps. Si l’horloge en est déjà à 5 crans, les elfes sont partis : ouvrez directement « Trop tard », un peu plus bas.
        </p>
        <ALire>
          <p>
            Le vent tourne, et la fumée se lève d’un coup. Les écuries brûlent, on y voit comme en plein jour, et les chevaux cognent contre leur porte. Au milieu de la cour, un mage elfe tient ses deux bras levés. Au-dessus de lui, la pluie s’est arrêtée. Des milliers de gouttes restent suspendues en l’air, rouges de feu.
          </p>
          <p>
            Dessous, quatre soldats en armure dorée gardent un homme à genoux, les mains liées, la chemise en morceaux. À côté d’eux, une très grande femme ajuste ses gants. Elle a traversé toute cette boue, et il n’y a pas une tache sur sa robe claire. Elle tourne la tête et vous regarde.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          La femme, c’est Larethil, et l’homme à genoux, c’est Ammar. Les joueurs les voient tous les deux pour la première fois.
        </p>
        <p>
          « Des prisonniers, dit Larethil à ses soldats. On m’avait dit que le sous-sol était réglé. » Puis elle s’adresse au groupe, très poliment. « J’ai l’homme que je suis venue chercher. Redescendez, s’il vous plaît. Mes soldats ne vous feront aucun mal, vous avez ma parole. »
        </p>
        <p>
          Elle tient toujours sa parole, mais jamais plus que ce qu’elle a dit. Elle veut partir avant l’arrivée des renforts de l’Empire, et elle compte sur l’écroulement du fort pour tuer les témoins à sa place. Si un joueur lui fait remarquer que le plafond ne tiendra pas, elle répond : « Je me suis engagée pour mes soldats. » Si Elyndor ne lui a pas encore apporté le dossier, elle l’attend, et elle ignore que le groupe l’a peut-être pris.
        </p>
        <p>
          Ammar a compris, lui aussi, et il se met à crier.
        </p>
        <p>
          « Je m’appelle Ammar ! J’ai volé leurs comptes, et ils tuent tout le monde pour les reprendre ! Ils construisent une chose énorme, à Alinor ! Ne les laissez pas m’emmener ! »
        </p>
        <p>
          Un soldat le frappe et il se tait. Dites franchement aux joueurs que ces soldats sont trop forts pour eux, et que pour sauver cet homme, il faudra être rapides ou malins. Puis demandez-leur ce qu’ils font. S’ils discutent trop longtemps, Larethil fait relever Ammar et s’en va : appliquez « Laisser Ammar ».
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher Ammar aux soldats et courir',
              test: 'Athlétisme, Discours ou Illusion DD 15',
              suite: 'Malgré deux côtes cassées, Ammar court avec eux. Le DD descend à 13 si la cour est en pagaille, par exemple parce qu’ils ont lâché les chevaux des écuries ou que les archers de Varo tirent.',
              rate: 'les soldats le rattrapent et l’emmènent. Continuez avec « Laisser Ammar ».'
            },
            {
              quoi: 'L’échanger contre le dossier',
              suite: 'Larethil accepte aussitôt. Les personnages gagnent Ammar et perdent leurs preuves. Elle promet de les laisser sortir de la cour. Dès qu’ils en sont sortis, elle envoie ses soldats derrière eux.'
            },
            {
              quoi: 'Laisser Ammar',
              suite: 'Larethil les regarde reculer. Quand les soldats relèvent Ammar, il laisse tomber la moitié d’un petit bâton en os et la pousse du pied vers les personnages. C’est un signe de reconnaissance. Un de ses amis garde l’autre moitié en ville, et si les deux morceaux s’emboîtent, il saura qu’Ammar lui envoie le groupe. Les joueurs l’apprendront au scénario 3.'
            },
            {
              quoi: 'Obéir et redescendre',
              suite: 'Larethil s’en va avec Ammar. Les personnages sont à peine en bas quand le plafond des cachots se fend. Ils remontent en courant, et vous passez à « Trop tard ».'
            }
          ]}
        />
        <Autrement titre="Trop tard">
          <p>
            À 5 crans, il ne reste dans la cour que la pluie et les écuries en feu. Les derniers elfes poussent Ammar vers la grande porte. Il se retourne, aperçoit le groupe sous l’arcade et lâche dans la boue la moitié d’un petit bâton en os, fendu dans la longueur. Son usage est expliqué plus haut, à « Laisser Ammar ».
          </p>
        </Autrement>
        <Autrement titre="Si l’espion Elyndor est parti avec le dossier">
          <p>
            Il traverse la cour pour le remettre à Larethil. Le groupe peut encore le lui prendre au passage, avec un jet de Vol à la tire ou de Furtivité DD 13. Après, il sera trop tard.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs se battent et perdent">
          <p>
            Larethil les laisse pour morts sous un fort qui s’écroule, et elle emmène Ammar. Ils reviennent à eux sous la pluie, avec 1 point de Santé et une Blessure, et trouvent dans la boue la moitié d’un petit bâton en os. Une sentinelle elfe les verra sortir et donnera l’alerte.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe délivre Ammar puis l’abandonne">
          <p>
            Avertissez les joueurs : avec ses côtes cassées, Ammar mourra ici sans leur aide. S’ils partent quand même, il leur lance la moitié d’un petit bâton en os, et il meurt quand le fort s’écroule.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trois façons de quitter le fort">
        <p>
          Impossible de passer par la grande porte. Même après son départ, Larethil laisse des soldats dehors pour attraper les survivants. Décrivez aux joueurs les remparts et l’égout, et la porte du nord si Elyndor la leur a indiquée.
        </p>
        <p>
          Plus la sortie est discrète, plus le groupe prend d’avance sur ses poursuivants. Cette avance se compte en points et s’appelle la Distance. Notez le chiffre, il servira dès le début du scénario 2.
        </p>
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Passer par les remparts',
              test: 'Athlétisme DD 11',
              prix: 'Distance 2',
              suite: 'On grimpe l’escalier en courant et on redescend de l’autre côté du mur, à la vue des archers elfes. Chaque personnage fait son jet, à DD 9 si les archers de Varo les couvrent.',
              rate: 'une flèche touche le personnage au passage. Il reçoit 1d8 dégâts.'
            },
            {
              quoi: 'Passer par l’égout',
              test: 'Crochetage DD 12 sans clé',
              prix: '1 cran, Distance 3',
              suite: 'On rampe dans l’eau sale jusqu’à la poterne, sans être vu. Sa grille s’ouvre sans jet avec la clé de Quintus ou celles de Brolin. Si l’horloge arrive à 6 crans pendant que le groupe rampe, il passe juste à temps, l’égout s’effondre derrière lui et chacun subit la chute de pierres.',
              rate: 'la grille finit par céder, mais le groupe perd 1 cran de plus.'
            },
            {
              quoi: 'Prendre la porte du nord',
              prix: 'Distance 3',
              suite: 'Seuls ceux qui ont accepté le marché d’Elyndor la connaissent. Il l’a repérée sur le plan de Brolin. Elle est cachée derrière un tas de vieux tonneaux, et les gardes eux-mêmes l’ont oubliée. On la franchit sans jet et sans être vu.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs veulent sortir par le passage secret">
          <p>
            Il ne mène pas dehors. S’rifa entrait par l’égout, puis elle montait sa marchandise de la cour à l’étage par l’intérieur des murs. Il peut seulement leur servir à descendre des casiers dans la cour sans croiser personne.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur du dossier. Mêmes chiffres pour Elyndor, qui fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Se tient à distance et bouche les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Si le groupe recule, elle s’en va.' }
        ]}
      />

      <BookSection title="Enfin dehors">
        <p>
          Réservez un quart d’heure à cette fin. Vos joueurs ont couru toute la soirée, et ils auront envie de parler de ce qu’ils ont fait.
        </p>
        <ALire>
          <p>
            Vous courez jusqu’aux premiers rochers et vous vous jetez derrière. Au-dessus de vous, un mur entier du fort se penche, puis il s’écroule dans la cour que vous venez de traverser. Le choc fait trembler la pente, et une gerbe d’étincelles monte dans la nuit.
          </p>
          <p>
            La pluie vous coule sur le visage. Elle sent la fumée et l’herbe mouillée. Plus bas, il n’y a ni mur ni grille, seulement la montagne qui descend dans le noir. Alors, plus haut, des torches contournent les remparts, et des soldats se penchent pour chercher des traces dans la boue.
          </p>
        </ALire>
        <p>
          S’rifa est déjà là, trempée, accroupie derrière le même rocher. Elle attendait des gens derrière qui marcher.
        </p>
        <p>
          « Vous en avez mis, du temps. Debout, debout. En bas, à l’ouest, c’est Lenclume, et là-bas, un Haut-Elfe qui se montre en plein jour, on lui jette des pierres. Il y a un village, Puits-Maigre, avec une auberge. Si on part maintenant, on y mange demain matin. Allez. Vous passez devant. »
        </p>
        <p>
          Si on lui demande pourquoi les elfes les poursuivraient, elle montre le fort du pouce. « Ils sont censés être en paix avec l’Empire. Ça, là-haut, ça ressemble à la paix ? Il suffit qu’un seul de vous le raconte, et c’est la guerre. »
        </p>
        <p>
          Entre deux phrases, elle cherche les lunes derrière les nuages. Cette nuit, on ne les voit pas, et S’rifa n’aime pas ça.
        </p>
        <p>
          Les soldats trouvent les traces et commencent à descendre. Arrêtez la partie ici. Le scénario 2 reprend à cet instant.
        </p>
        <Autrement titre="Si S’rifa n’est pas avec eux">
          <p>
            Ammar, Brolin ou Quintus peut leur dire où est la frontière et pourquoi on les poursuit. S’ils sont seuls, dites-le vous-même aux joueurs : à force d’écouter bavarder les gardes, leurs personnages connaissent la région.
          </p>
        </Autrement>
        <RuleBox title="Le fort n’a jamais brûlé" label="Quelque chose cloche">
          <p>
            Derrière les rochers, choisissez un personnage. En se retournant vers le fort, il le voit intact, sans une flamme, avec du linge qui sèche aux fenêtres. Il cligne des yeux, et le fort brûle.
          </p>
          <p>
            N’expliquez rien aux joueurs. La vision vient du Numidium, le géant que reconstruit le Thalmor. Chaque fois qu’on l’essaie, on aperçoit un instant le monde tel qu’il aurait pu être, et dans celui-là, personne n’a attaqué le fort. D’autres visions les attendent dans les scénarios suivants, et ils comprendront au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir. Laissez chaque joueur choisir la sienne et raconter à quel moment elle lui a servi.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table. Vous en aurez besoin dès la prochaine séance.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a le dossier.', change: 'Il tient la preuve que le Thalmor construit quelque chose en secret. Larethil veut la lui reprendre.', quand: 'Scénarios 2 à 4' },
            { fait: 'Le Thalmor a repris le dossier.', change: 'Il reste la copie de la carte, cousue dans la veste de S’rifa. Le groupe pourra la récupérer.', quand: 'Scénario 2 ou 3' },
            { fait: 'Ammar est libre.', change: 'Il s’enfuit avec le groupe, et au village, il racontera toute l’histoire.', quand: 'Scénarios 2 et 3' },
            { fait: 'Ammar est prisonnier ou mort.', change: 'Le groupe garde la moitié de son petit bâton en os. En ville, un ami d’Ammar la reconnaîtra.', quand: 'Scénarios 3 et 4' },
            { fait: 'Dalia les a inscrits sur la liste des morts.', change: 'Les avis de recherche ne donneront pas leurs noms.', quand: 'Scénario 3' },
            { fait: 'Quintus est sauvé.', change: 'Le village les accueillera à bras ouverts.', quand: 'Scénario 3' },
            { fait: 'Quintus a été abandonné sous la poutre.', change: 'Le village les recevra mal.', quand: 'Scénario 3' },
            { fait: 'Le groupe a la lettre du capitaine Varo.', change: 'Elle donnera +2 pour convaincre le conseiller Daro, son auteur, ou la légate Serena, à qui il avait tout caché.', quand: 'Scénario 8' },
            { fait: 'Varo est de leur côté.', change: 'Il lance ses soldats sur une fausse piste. Distance +1.', quand: 'Scénario 2' },
            { fait: 'Varo n’est pas de leur côté, ou ils ne l’ont pas rencontré.', change: 'Des soldats de l’Empire les poursuivent aussi.', quand: 'Scénario 2' },
            { fait: 'Brolin a été volé et abandonné, ou Elyndor a vu leurs visages.', change: 'Les portraits des avis de recherche seront ressemblants.', quand: 'Scénario 3' },
            { fait: 'S’rifa est leur amie.', change: 'Elle leur sert de guide dans les collines. +2 à un jet.', quand: 'Scénario 2' },
            { fait: 'Le groupe est parti sans S’rifa.', change: 'Elle atteint le village la première et vend sa copie de la carte à un faussaire.', quand: 'Scénario 3' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
