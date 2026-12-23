import type { Metadata } from 'next'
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

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Sous une petite forteresse de Cyrodiil, quarante ouvriers remettent en état un navire volant dwemer, vieux de plusieurs milliers d’années. Dans un peu plus de deux semaines, vos joueurs embarqueront à son bord pour Masser, la grande lune rouge. Ils vont y réveiller une machine capable d’arrêter le Numidium, le géant de métal que les Hauts-Elfes ont lancé contre l’Empire. Pour l’instant, Masser fige le géant dès qu’elle brille dans le ciel, mais elle décroît chaque nuit. À la nouvelle lune, plus rien ne le retiendra.
        </p>
        <p>
          Il manque trois pièces au navire. La première est gardée par des morts dans une ruine blanche, la deuxième par un fantôme dans une bibliothèque abandonnée, et la troisième dort dans un marais que les Hauts-Elfes fouillent déjà. Les joueurs choisissent l’ordre des voyages, et à chaque retour, ils découvrent qu’on a saboté le navire en leur absence.
        </p>
        <p>
          Une armée ennemie cherche aussi la forteresse. Un groupe pressé partira avant son arrivée, peut-être dans un navire saboté. Un groupe qui traque le traître et secourt les gens en chemin risque de décoller sous les flèches. Annoncez le prix de chaque détour et laissez les joueurs en débattre. Le navire décollera de toute façon au début du scénario 12.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le traître est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, l’aimable contrôleur des pièces, arrivé au chantier il y a une semaine. Pendant la Grande Guerre, il y a une soixantaine d’années, ses parents ont vu les Hauts-Elfes brûler la Cité impériale, et leurs récits ont rempli son enfance. Il est convaincu que l’Empire va perdre encore une fois, et qu’une reddition rapide épargnera des milliers de vies.
        </p>
        <p>
          Il obéit à l’espion <Pnj slug="agent-vaelor">Vaelor</Pnj>, qui suit les personnages depuis le scénario 4 pour le Thalmor, le parti au pouvoir chez les Hauts-Elfes. (Si Vaelor est mort, son successeur a repris son nom.) Lucan ouvre tout le courrier du chantier, le recopie pour l’espion et le recachette. Il voulait brûler le navire, et Vaelor le lui a interdit sans explication.
        </p>
        <p>
          L’ordre vient de l’archimage Vaelion Sul, le grand ennemi de la campagne. Lui aussi veut la machine de la lune, et il lui faut pour cela un petit cristal que possède le groupe. Il préfère que les personnages le lui apportent là-haut, dans un navire trop abîmé pour le retour. Ses généraux ignorent ce plan. Leur armée cherche le navire pour le détruire, et l’archimage compte sur l’espion pour la retarder. Les deux noms se ressemblent, alors dites toujours « l’espion » et « l’archimage ».
        </p>
        <p>
          Lucan est gaucher et s’en cache, car l’espion conserve des billets de sa main. Devant témoins, il écrit de la main droite, d’une belle écriture bien droite. Seul, il reprend la gauche, et presque tous les indices de ce scénario viennent de là.
        </p>
      </BookSection>

      <BookSection title="Les trois pièces qui manquent">
        <p>
          Quatre jours après le conseil du scénario 10, Irius Quill, le savant responsable du chantier, fait appeler les personnages. Ils traversent la cour du bastion, leur forteresse, et descendent dans l’immense cave où l’on répare le navire. Tout le monde l’appelle la cale. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Avant même le bas de l’escalier, vous sentez l’huile chaude et la soupe brûlée. Le navire est toujours suspendu à ses chaînes, mais on a gratté la vase, et sa vieille coque a la couleur du miel. Autour, des dizaines d’ouvriers cognent, scient et s’engueulent en trois langues.
          </p>
          <p>
            Une lumière bleue sort d’une trappe ouverte, au milieu du pont. Un apprenti la traverse avec son seau, frissonne et jure qu’il a senti de la neige. Sur le mur du fond, sous deux lunes peintes, des traits de craie comptent les jours avant le départ. Quatre sont déjà effacés.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="cale" />
        <p>
          Sur la coque, on peut lire « l’Espoir de Cyrodiil » en lettres toutes fraîches. <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, embauche les ouvriers, commande les vivres et tient le courrier. Un formulaire exigeait le nom du navire, et Caeso ne supporte pas les lignes vides. Les charpentiers se sont moqués de lui pendant deux jours, puis ils ont sorti les pinceaux.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius</Pnj> arrive, un rouleau de plans sous chaque bras. Il étudie depuis vingt ans les Mananautes, les explorateurs lunaires de l’ancien Empire, et n’avait jamais commandé personne avant ce chantier. Il remercie les ouvriers pour chaque clou, et ils l’adorent. Depuis la lettre de menace du scénario 10, il voit des espions partout. Il pousse le groupe dans la trappe lumineuse, la referme et cherche une table pour ses plans. Comme il n’y en a pas, il les confie au personnage le plus proche.
        </p>
        <p>
          « Pardon. Voilà. Il volera, j’en suis à peu près sûr. Pour qu’il vole longtemps, il me faut une bride, un anneau dwemer qu’on referme autour du cœur. Sinon, il chauffe jusqu’à tout brûler. L’Empire en garde une à Vilverin. Caeso a écrit au gardien. »
        </p>
        <p>
          « Il me faut aussi une carte du ciel. D’ici, la lune, je vous la montre du doigt. De là-haut, je ne saurai même plus où est le bas. On en conservait une sous la Cité impériale, dans la vieille bibliothèque. »
        </p>
        <p>
          Il vérifie la trappe et baisse la voix. « Et six plaques de verre de garde. C’est un verre enchanté qui retiendra l’air autour du pont. Le Synode en a caché au Marais noir. Trois jours pour y aller, trois pour revenir, je suis désolé. Le Marais noir, je n’en ai parlé qu’à vous. »
        </p>
        <p>
          Si on lui demande pourquoi l’Empire n’envoie pas ses soldats, il a l’air encore plus désolé. « Ils sont tous sur la route du géant. Il me reste des charpentiers, et sans charpentiers, je n’ai plus de navire. »
        </p>
        <p>
          Retenez que Lucan connaît la destination de Vilverin, grâce au courrier de Caeso, et qu’il ignore tout du Marais noir.
        </p>

        <BookHeading>Les deux pierres bleues chantent</BookHeading>
        <p>
          Dans le ventre du navire, la lumière vient du « cœur », la grosse pierre d’éthérium rapportée d’Anvil. Ce cristal magique très rare fera voler le navire. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> est assise à côté, un coffret de plomb sur les genoux. Cette mage appartient au Synode, une des deux grandes écoles de magie de l’Empire. Elle ne croit plus aux serrures depuis la lettre de menace, et dort avec le coffret.
        </p>
        <p>
          Dedans, il y a « le fragment », le petit cristal bleu trouvé au scénario 6, gros comme le pouce. C’est lui qui réveillera la machine de la lune. Puisque la trappe est fermée, Calara soulève le couvercle pour montrer au groupe qu’il est intact. Le cœur lui répond aussitôt. La grosse pierre chante très grave, la petite très aigu, et les plans tremblent dans les bras du personnage qui les porte. Calara referme le coffret d’un coup sec et tend l’oreille vers la trappe. Soignez ce moment, car les joueurs réentendront ce chant sur la lune.
        </p>
        <p>
          Elle confie le coffret aux personnages s’ils le réclament, mais elle le reprend avant chaque voyage. Le fragment ne quitte pas le bastion avant le départ.
        </p>

        <BookHeading>Par où commencer</BookHeading>
        <p>
          Laissez les joueurs choisir leur premier voyage. Pour cela, ils doivent connaître le prix de chacun. Posez donc sur la table l’horloge du scénario 10.
        </p>
        <RuleBox title="L’horloge de l’armée ennemie" label="Règle">
          <p>
            Ce cercle de huit cases suit l’approche de l’armée. Gardez les cases déjà cochées. Si le groupe a conservé la lettre de la messagère Livia, qui permettait d’égarer l’ennemi, il a neuf cases. Chacune représente environ deux jours.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Effacez une case si le groupe garde au moins deux alliés du scénario 8. Cochez-en une s’il s’est fâché avec le propriétaire du bastion.
          </p>
          <ul>
            <li>Vilverin coûte 1 case.</li>
            <li>La bibliothèque coûte 1 case.</li>
            <li>Le Marais noir, très loin, en coûte 3.</li>
            <li>Deux jours de repos ou une fouille complète du chantier coûtent 1 case.</li>
          </ul>
          <p>
            <strong>À la dernière case.</strong> L’armée encercle le bastion. Le navire subit aussitôt une avarie, et il décollera sous les flèches. Silene, l’espionne du groupe, a trouvé un passage secret, et les voyages restants se font de nuit. Ne cochez plus rien.
          </p>
          <p>
            <strong>Exception.</strong> Si la flotte impériale est partie attaquer Alinor, la capitale des Hauts-Elfes, au scénario 10, leur armée est rentrée la défendre. L’horloge pleine n’a alors aucun effet.
          </p>
        </RuleBox>
        <Autrement titre="Si les joueurs veulent se séparer">
          <p>
            Vilverin et la bibliothèque sont voisines de la capitale. Deux petits groupes peuvent y aller en même temps pour une seule case, avec moins de bras en cas de combat. Jouez un voyage puis l’autre, le premier sabotage le soir du retour et le deuxième le lendemain matin. Pour le Marais noir, conseillez franchement d’y aller au complet.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe renonce à une pièce">
          <p>
            Caeso envoie quelqu’un à sa place. Le voyage coûte autant de cases, la pièce revient cassée et le navire subit une avarie.
          </p>
        </Autrement>

        <BookHeading>Trois personnes que les joueurs vont soupçonner</BookHeading>
        <p>
          Avant le départ, laissez les personnages flâner dans la cale. Ils y croisent trois personnes un peu louches, dont une seule est coupable.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier du Synode, remonte les machines du navire. Ce grand costaud aux mains noires répond aux bonjours par des grognements. La nuit, il redescend seul démonter des pièces posées dans la journée, et il refuse de s’expliquer. Il est innocent et droitier. Montrez-le en train de signer un reçu.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures, l’école rivale du Synode, rôde dans la cale en pleine nuit et ne signe jamais le registre des entrées. Elle aussi est innocente. Elle a deviné qu’il y avait un traître et elle le cherche en secret, car elle soupçonne même les personnages. Elle et Calara respectent leur trêve sans s’adresser la parole. Leurs messages passent par Helvion, qui pose ses outils en soupirant pour aller les répéter.
        </p>
        <p>
          Lucan, le coupable, vient saluer le groupe de lui-même. À quarante ans passés, bien coiffé, il reste propre au milieu des ouvriers couverts d’huile, connaît tous les prénoms et demande des nouvelles des enfants.
        </p>
        <p>
          « Vous devez être épuisés. Il y a des draps propres dans vos chambres. Et quand vous aurez vos pièces, apportez-les-moi directement, je les contrôlerai moi-même. »
        </p>
        <p>
          « Elles passent d’abord par moi », grogne Helvion.
        </p>
        <p>
          « Avec votre dos, maître Sarn ? Laissez, je vous les descendrai. »
        </p>
        <p>
          Un ouvrier crie « Attention ! » du haut de l’échafaudage et lâche un marteau. Lucan l’attrape au vol, de la main gauche, et le lui rend en plaisantant. Décrivez ce geste une seule fois, puis enchaînez sur le départ.
        </p>
        <p>
          Si les joueurs réclament des gardes autour du navire, Caeso en a déjà mis. « Deux à la porte, jour et nuit. Ils contrôlent tous les laissez-passer. Personne n’entre sans que je l’aie embauché. » Il s’en félicite, sans voir ce que cela veut dire.
        </p>
      </BookSection>

      <BookSection title="Premier voyage à Vilverin">
        <p>
          Les trois voyages suivent ici l’ordre le plus courant, et les vôtres peuvent en prendre un autre. Celui-ci coûte une case et permet de trouver la bride, l’anneau qui empêchera le cœur de chauffer.
        </p>
        <p>
          Vilverin est une ruine au bord du lac Rumare, autour de la capitale. Les Ayléides, des elfes qui réduisaient les humains en esclavage, l’ont bâtie il y a des milliers d’années. Pour eux, la magie tombait des étoiles, et ils emprisonnaient cette lumière dans des cristaux. Leurs esclaves se sont révoltés, les Ayléides ont disparu, et les cristaux brillent encore. L’Empire entrepose là ses objets dangereux.
        </p>
        <p>
          Un escalier descend entre de vieilles colonnes jusqu’au poste de garde. Une grille sépare le poste de la réserve, encombrée de caisses, avec un puits dans un coin. Au fond, une arche mène à la salle blanche, la partie la plus ancienne, où dort la bride.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="vilverin" />

        <BookHeading>Le gardien a reçu deux lettres contraires</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj>, soixante ans, garde le dépôt depuis dix-neuf ans avec deux jeunes recrues qui s’ennuient. Il note tout dans son registre, même la pluie. Aujourd’hui, il a mal dormi. Il fait asseoir le groupe et aligne deux feuilles sur la table.
        </p>
        <p>
          « Caisse quarante et un. Cette lettre-ci m’ordonne de vous la donner. Celle-là m’ordonne de noter vos noms et de vous renvoyer chez vous. Les deux ont le sceau. J’ai relu le règlement cette nuit, du début à la fin, et il ne dit rien. Alors je vous le demande. À ma place, laquelle est-ce que vous jetteriez ? »
        </p>
        <p>
          Il attend vraiment leur réponse, car une erreur lui coûterait sa place, la seule qu’il ait jamais eue. La première lettre est de Caeso. La seconde est un faux de Lucan, destiné à retarder le groupe pour que les ouvriers bâclent ensuite les réparations.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre Hestor',
              test: 'Discours DD 14',
              suite: 'Soulagé, il ouvre la grille et abandonne la fausse lettre au groupe. L’ordre signé par le capitaine Olvar à Anvil, au scénario 9, donne +2, tout comme la signature de la légate Serena si elle est une alliée.',
              rate: 'il cède, mais il tient à voir partir la bride de ses yeux. Il accompagne le groupe dans la salle blanche sans savoir se battre, et donne la fausse lettre au retour.'
            },
            {
              quoi: 'Prouver que la seconde lettre est fausse',
              test: 'Savoir (politique) ou Perception DD 13',
              suite: 'Hestor ouvre la grille et donne le faux, soulagé de ne plus voir qu’une seule feuille sur sa table. L’ordre d’Olvar donne +2, puisqu’on peut comparer les sceaux.',
              rate: 'une recrue part vérifier à la Cité impériale. Cochez 1 case. À son retour, Hestor s’excuse, ouvre la grille et donne la fausse lettre.'
            },
            {
              quoi: 'Entrer sans passer par lui',
              prix: '1 case',
              suite: 'Une galerie inondée relie le lac au puits de la réserve, et on la traverse à la nage, sans jet. Hestor découvre les traces d’eau et porte plainte, ce qui occupe Caeso deux jours. Le groupe ne verra jamais la fausse lettre.'
            },
            {
              quoi: 'Prendre les clés de force',
              prix: '1 case',
              suite: 'Hestor et ses recrues lèvent les mains. Sa plainte arrive au bastion avant le groupe, et Caeso perd deux jours à calmer la Légion.'
            }
          ]}
        />
        <p>
          La fausse lettre est écrite de la vraie main de Lucan, et ses lettres penchent vers la gauche. Décrivez-le à qui la regarde de près, sans donner de nom. En rangeant ses clés, Hestor pose la bonne question. « Et chez vous, qui savait que vous viendriez ? »
        </p>

        <BookHeading>Des morts dorment dans la salle blanche</BookHeading>
        <p>Quand les personnages passent l’arche, lisez ce texte.</p>
        <ALire>
          <p>
            La salle est longue, toute en pierre blanche, et il y fait clair comme sous la pleine lune. La lumière vient de cristaux bleutés fixés le long des murs. Entre deux cristaux, chaque fois, il y a une niche, et dans chaque niche un mort est couché, les bras le long du corps. Aucun n’est tombé en poussière.
          </p>
          <p>
            Tout au fond, un coffret de cuivre est posé sur un socle. Des fils en sortent, courent sur le sol et montent jusqu’aux cristaux. Un gravier roule de l’arche et touche l’un d’eux. La lumière baisse. À votre gauche, une main se referme.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="salle-blanche" />
        <p>
          Une seconde plus tard, la lumière revient et la main se rouvre. Expliquez clairement le danger aux joueurs. Ces morts, un par personnage, gardent la salle et dorment tant qu’il fait clair. La bride est dans le coffret, verrouillé par les mêmes fils. Au moindre faux mouvement, les cristaux s’éteindront.
        </p>
        <Choix
          options={[
            {
              quoi: 'Débrancher les fils dans le bon ordre',
              test: 'Savoir (Ayléides ou Dwemers) ou Altération DD 14',
              suite: 'Les cristaux restent allumés. Le groupe ressort avec la bride, sur la pointe des pieds.',
              rate: 'le noir tombe d’un coup, et les morts se dressent devant l’arche. C’est un combat.'
            },
            {
              quoi: 'Éclairer la salle par magie',
              prix: '3 de Magie',
              suite: 'Un sort de lumière remplace les cristaux pendant dix minutes, largement assez pour emporter le coffret.'
            },
            {
              quoi: 'Éclairer les niches avec des torches',
              suite: 'La flamme d’une torche endort le mort le plus proche. Il faut un personnage devant chaque niche et un autre au coffret, donc un mort se réveille. Le groupe le bat ou le sème avant l’arche.'
            },
            {
              quoi: 'Arracher le coffret et courir',
              test: 'Athlétisme DD 12 pour chacun',
              suite: 'Les morts se dressent dans le noir, entre le groupe et l’arche, et le personnage se faufile entre eux. Ils ne franchissent jamais l’arche.',
              rate: 'une lame le touche au passage, pour 1d8 dégâts, mais il passe.'
            }
          ]}
        />
        <Autrement titre="Si tout le groupe tombe au combat">
          <p>
            Les cristaux se rallument, les morts se recouchent, et Hestor tire les blessés dehors avec ses recrues. En les soignant, il trouve la bride dans un poing serré, et la note dans son registre comme « sortie ». Cochez 1 case de convalescence.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier retour au bastion">
        <p>
          Pendant que les ouvriers montent la pièce, Caeso apporte les nouvelles du Numidium, en marche vers la Cité impériale. Sur son passage, plusieurs histoires du monde se mélangent, et les survivants n’ont plus les mêmes souvenirs.
        </p>
        <p>
          « Il a traversé un bourg de la Côte d’Or. Une moitié des habitants m’écrit que le bourg est en miettes, et l’autre moitié me demande de quoi je parle. Ils y dorment encore. » Caeso montre sa liste, divisée en deux colonnes. « Je les inscris où, moi ? Avec les morts ou avec les vivants ? »
        </p>
        <p>
          Si la messagère Livia a survécu au scénario 10, c’est ce soir qu’elle arrive au bastion. On la trouve dans la cour, assise sur une caisse, en train de perdre aux cartes contre trois charpentiers. Elle triche toujours aussi mal.
        </p>
        <p>
          Vient ensuite la question du navire. Expliquez aux joueurs la règle de la Coque, puis demandez qui descend l’inspecter.
        </p>
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque mesure la solidité du navire. Elle commence à 6, et chaque avarie lui coûte 1 point, sans jamais la faire passer sous 2 avant le décollage. La traversée du scénario 12 l’abîmera encore, et il en faudra 2 à l’arrivée pour se poser sans casse.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Retirez 1 point pour chacun de ces ennuis : aucun allié au scénario 8, une grosse pierre fêlée au scénario 9, des ouvriers partis avec la flotte au scénario 10.
          </p>
          <p>
            <strong>Les avaries secrètes.</strong> Les sabotages que personne n’a vus se notent sur une feuille cachée. Vous les révélerez au décollage.
          </p>
        </RuleBox>
        <RuleBox title="Un sabotage à chaque retour" label="Règle">
          <p>
            À chaque retour, un personnage peut inspecter le navire avec un jet de Perception, que vous lancez en cachette. Rappelez-le aux joueurs, car sans inspection, le jet est raté d’office.
          </p>
          <ul>
            <li><strong>Réussi.</strong> Le sabotage est découvert, réparé, et il livre un indice.</li>
            <li><strong>Raté de moins de 5.</strong> Notez une avarie secrète. Le personnage sent que quelque chose cloche, sans trouver quoi.</li>
            <li><strong>Raté de 5 ou plus.</strong> Notez une avarie secrète. Tout semble normal.</li>
          </ul>
          <p>
            Pour 1 case, le groupe peut fouiller tout le chantier et trouver le sabotage et son indice sans jet. Un personnage peut aussi manquer un voyage pour surveiller la cale. Il n’empêche rien, au milieu de quarante ouvriers, mais il a +2 au jet suivant.
          </p>
          <p>
            Les sabotages cessent dès que Lucan est pris, mort ou en fuite.
          </p>
        </RuleBox>
        <p>
          Lucan a limé une des pinces qui maintiennent le cœur. Elle a l’air solide, mais elle cassera en plein vol si personne ne la remplace.
        </p>
        <Choix
          titre="Le premier sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 12',
              suite: 'Le personnage repère la fente, puis va voir le râtelier à outils. Toutes les poignées sont tournées du même côté, sauf celle de la lime, raccrochée par un gaucher.',
              rate: 'notez une avarie secrète.'
            }
          ]}
        />
        <p>
          Ce jet a +2 si le groupe a volé la sacoche de l’espion Vaelor au scénario 10, car il connaît l’écriture de son complice. Il a -2 si vous avez dû renoncer à cocher une troisième case ce jour-là, parce que les ouvriers sont épuisés.
        </p>

        <BookHeading>Parler aux suspects pendant l’inspection</BookHeading>
        <p>
          Pendant qu’un personnage inspecte, les autres peuvent interroger un suspect chacun. Proposez-le à tous les retours.
        </p>
        <Choix
          titre="À qui parler ce soir"
          options={[
            {
              quoi: 'À Helvion',
              suite: 'Il est à genoux devant une lanterne et démonte une pièce posée l’après-midi. « Elle était de travers. Tenez-moi ça. » Il dit vrai. Si on lui demande pourquoi il travaille seul la nuit, il reprend sa pièce des mains du personnage et lui souhaite bonne nuit.'
            },
            {
              quoi: 'À Silene',
              suite: 'Elle est assise dans le noir, derrière une pile de planches. « Je digère. La cuisinière met trop de chou. Et toi, tu étais où, cet après-midi ? » Elle interroge le personnage plus qu’elle ne lui répond. Si on lui parle du registre, elle propose de le signer tout de suite, du nom qu’on voudra.'
            },
            {
              quoi: 'À Lucan',
              suite: 'Il s’inquiète pour Helvion. « Il descend toutes les nuits, le pauvre. Je n’en ai parlé à personne. » Puis il demande où part le groupe la prochaine fois, pour préparer les vivres. Il est le seul à poser la question. S’il apprend l’existence du Marais noir, deux soldats du Thalmor suivront le groupe là-bas.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Deuxième voyage à la bibliothèque">
        <p>
          Ce voyage coûte une case et permet de rapporter la carte du ciel, indispensable pour s’orienter dans le Vide, l’espace noir entre le monde et les lunes.
        </p>
        <p>
          La Cité impériale est célèbre pour ses prêtres de la Phalène, des moines qui lisent l’avenir dans les Parchemins des Anciens et en deviennent aveugles. Ils évitent de parler de l’autre bibliothèque, enfouie sous les caves, si vieille et si vaste que les archivistes l’ont abandonnée. Irius en a trouvé la porte il y a des années. Il est resté une heure en haut de l’escalier avec sa lampe, puis il est rentré chez lui.
        </p>
        <ALire>
          <p>
            L’escalier tourne longtemps, et l’air sent de plus en plus le vieux papier. En bas, il y a un comptoir de bois, avec un encrier et un grand registre ouvert. Derrière, des étagères plus hautes que des maisons s’enfoncent dans le noir, de chaque côté d’une allée. Tout au bout, votre lampe fait briller la vitre d’un meuble.
          </p>
          <p>
            Il n’y a pas un bruit. Puis une plume se lève toute seule et trempe dans l’encrier. Derrière le comptoir, vous commencez à distinguer un petit homme gris au col bien boutonné. On voit les étagères à travers lui, et il vous sourit.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="bibliotheque" />

        <BookHeading>Un fantôme inscrit les visiteurs</BookHeading>
        <p>
          Ce petit fantôme était le greffier de la bibliothèque. Il est mort il y a des siècles, personne ne l’a remplacé, et il continue. Il n’a pas eu de visite depuis si longtemps qu’il cherche à retenir celle-ci.
        </p>
        <p>
          « Votre nom, je vous prie. Votre métier. » Il écrit avec application, puis il relève la tête. « Et qu’est-ce que vous voudriez réparer dans votre vie ? Une dispute, une faute, ce que vous voulez. »
        </p>
        <p>
          Si on lui demande en quoi ça le regarde, il tourne le registre pour montrer la page. « Il y a trois lignes. Le nom, le métier, et ça. Je n’ai pas décidé des lignes. Mais je n’en ai jamais laissé une vide. »
        </p>
        <p>
          Interrogez chaque joueur l’un après l’autre, sans le presser, et notez les réponses pour l’épilogue du scénario 15. Une fois tout le monde inscrit, le fantôme sort une petite clé, remonte l’allée jusqu’au meuble vitré et rapporte la carte.
        </p>
        <Choix
          titre="Répondre au fantôme"
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Le personnage est soulagé d’en avoir parlé. Il gagne +2 à un jet de Sang-froid de son choix, sur la lune.'
            },
            {
              quoi: 'Mentir',
              test: 'Discours DD 14',
              suite: 'La plume court sur le papier, et le fantôme passe au suivant.',
              rate: 'la plume s’arrête. Le fantôme inscrit le mensonge et confisque la voix du menteur, muet jusqu’au lendemain.'
            },
            {
              quoi: 'Ne pas répondre',
              suite: 'Le fantôme est désolé, mais le règlement interdit l’entrée aux visiteurs non inscrits. Le personnage attend les autres en haut de l’escalier.'
            },
            {
              quoi: 'Casser la serrure du meuble',
              suite: 'C’est le seul recours si personne ne répond. Un mort par personnage surgit des étagères pour défendre les livres. Pendant le combat, la carte se déchire, et le navire sera plus dur à piloter au scénario 12.'
            }
          ]}
        />
        <Autrement titre="Si les morts gagnent le combat">
          <p>
            Ils s’arrêtent au comptoir. Le fantôme pousse les blessés dans l’escalier, avec les morceaux de la carte, et les prie de revenir un jour où ils seront plus calmes.
          </p>
        </Autrement>

        <BookHeading>La carte montre un cratère cerclé d’or</BookHeading>
        <p>
          Masser y est dessinée à la plume, et chaque cratère porte un nom. À côté du seul qui soit cerclé d’or, on lit « le Pylône d’Aetherius ».
        </p>
        <p>
          C’est la machine de la lune. Le carnet d’Irius l’appelait « la Clé du Treillis », un nom trompeur, puisque la clé qui la réveille est le fragment. Dites « le Pylône » à partir de maintenant, et précisez aux joueurs que c’est la même machine.
        </p>
        <p>
          Grâce au dessin, ils reconnaîtront le bon cratère en le survolant. Pour la route, le navire suivra les calculs du scénario 10, justes ou faux.
        </p>
      </BookSection>

      <BookSection title="Deuxième retour au bastion">
        <p>
          Ce soir, la cale est presque silencieuse. Les ouvriers entourent Caeso, qui lit les nouvelles sans lever les yeux. « Le géant a pris Kvatch. J’ai onze lettres, et pour une fois, elles racontent toutes la même chose. Il ne reste rien de la ville. » Beaucoup d’entre eux ont un cousin ou une sœur dans cette grande ville de l’ouest. Une charpentière demande à Caeso s’il a une lettre de la rue des Tanneurs. Il cherche, et il n’en a pas. Laissez les personnages réagir avant que quelqu’un reprenne son marteau.
        </p>
        <p>
          La carte du ciel est accrochée près de la barre, face à des repères gravés dans le métal. Resté le dernier, Lucan la décale d’un cheveu. Le navire volera de travers, et la coque en souffrira toute la nuit. Il réécrit aussi la dernière ligne du registre, pour effacer son heure de sortie.
        </p>
        <Choix
          titre="Le deuxième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 13',
              suite: 'Sur la carte, une étoile a glissé à côté de son repère. Au registre des entrées, la dernière ligne est toute baveuse. Un gaucher traîne la main dans l’encre fraîche en écrivant.',
              rate: 'notez une avarie secrète.'
            }
          ]}
        />
        <Autrement titre="Si le groupe n’a pas encore la carte">
          <p>
            Gardez les nouvelles de Kvatch, mais échangez les sabotages. Jouez ce soir celui du signe à l’envers, décrit au troisième retour, et réservez celui de la carte pour la fois suivante.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Troisième voyage au Marais noir">
        <p>
          Ce voyage coûte trois cases et doit fournir six plaques de verre de garde, pour garder de l’air autour du navire.
        </p>
        <p>
          Le Marais noir est le pays des Argoniens, un peuple d’hommes-lézards capables de respirer sous l’eau. Ses fièvres tuent les étrangers, et même l’Empire, au temps de sa puissance, n’en a jamais tenu que les bords. On descend le fleuve en bateau, puis on suit à pied un guide, un pêcheur argonien qui rentre chez lui.
        </p>
        <p>
          Il s’est pris d’affection pour ces étrangers qui tombent dans tous les trous. La première nuit, des lumières vertes se promènent entre les arbres et il leur dit bonsoir. Si un personnage lui demande ce que c’est, il a l’air surpris. « Je ne sais pas. Mais elles sont là tous les soirs, alors je suis poli. »
        </p>
        <p>
          Des mages du Synode ont caché le verre il y a longtemps dans un abri de pierre, tout près de son village, sans prévenir personne.
        </p>
        <ALire>
          <p>
            Depuis hier, vous marchez dans l’eau. Votre guide fredonnait, et il vient de s’arrêter. Il vous fait signe de vous baisser. Derrière les roseaux, vous voyez les maisons de son village, perchées sur des pilotis. C’est l’heure du repas et aucun toit ne fume.
          </p>
          <p>
            Plus loin, des Argoniens enfoncés dans la tourbe vident un abri de pierre, panier de boue après panier de boue. Sur une passerelle, des soldats en armure dorée les surveillent. Un vieux pêcheur glisse et disparaît. Le soldat le plus proche soupire, et lui jette un caillou pour qu’il remonte plus vite. Votre guide murmure un nom.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="marais" />
        <p>
          C’est le nom de son père. Ces soldats du Thalmor cherchent les mêmes plaques et font travailler les villageois de force. Deux plaques attendent sur la passerelle, quatre sont encore dans l’abri. La passerelle, seul passage au sec entre l’abri et le village, est aussi le chemin de retour des soldats.
        </p>
        <p>
          Le verre est destiné à l’archimage Vaelion Sul et à son propre navire volant, l’Oiseau du soleil. Grâce à lui, ce navire tiendra plus longtemps au-dessus de la lune et tirera deux fois pendant la bataille finale. Les joueurs l’ignorent encore.
        </p>

        <BookHeading>Larethil propose un marché</BookHeading>
        <p>
          Trois soldats obéissent à une officière au masque de cuivre, protégée ainsi des insectes. Décrivez sa voix très calme, car les joueurs la connaissent. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> commandait l’attaque de Fort Brisegrès, leur prison du scénario 1. Elle devait en éliminer tous les témoins, et ces témoins sont devant elle. Son échec lui a valu ce marais. Épuisée, elle doute de ses ordres et ne veut plus mourir pour ses chefs. Dès qu’elle aperçoit le groupe, elle arrête ses soldats d’un geste.
        </p>
        <p>
          « Vous. » Elle enlève son masque pour être sûre. « J’ai écrit quarante pages de rapport sur vous, et voilà où elles m’ont menée. » Elle se tourne vers les pêcheurs. « Sortez de là. Rentrez chez vous. » Ils la regardent sans oser bouger, puis le vieux part le premier. « Il y a six plaques. Prenez-en trois, laissez-m’en trois, et personne ne meurt dans cette boue. »
        </p>
        <p>
          Si on lui demande pourquoi elle ne prend pas tout, elle montre ses hommes, qui ne dorment plus depuis des jours. Si on lui demande pourquoi elle ne laisse pas tout, elle hésite avant de répondre. « J’ai deux sœurs à Alinor, et elles vivent de ma solde. Je ne peux pas rentrer les mains vides. Décidez-vous avant la pluie. »
        </p>
        <p>
          Elle est sincère. Un refus déclenche le combat, comme dans « Attaquer tout de suite ». Les personnages peuvent aussi agir avant qu’elle les voie, mais un fil enchanté tendu dans les roseaux donne l’alarme.
        </p>
        <p>
          Deux soldats de plus sortent des roseaux au deuxième tour de combat dans deux cas : l’espion Vaelor connaît le bastion depuis le scénario 10 et le chantier n’a pas déménagé, ou bien quelqu’un a parlé du Marais noir à Lucan.
        </p>
        <Choix
          options={[
            {
              quoi: 'Partager le verre',
              suite: 'Larethil tient parole. Le groupe rapporte ses trois plaques sans jet. Le navire manquera des trois autres, et l’archimage les aura.'
            },
            {
              quoi: 'Attaquer tout de suite',
              suite: 'Larethil ordonne la retraite dès qu’elle a perdu la moitié de sa Santé. Ses soldats valides fuient avec les deux plaques de la passerelle, à moins qu’un personnage leur barre la route.'
            },
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 14',
              suite: 'Le groupe surprend les soldats sur la passerelle, les bras chargés des six plaques. Répartissez-les entre eux. Les plaques d’un soldat abattu se brisent, sauf si un personnage voisin sacrifie son tour pour les rattraper.',
              rate: 'un pied accroche le fil et des nuages d’insectes s’envolent. Tout le monde a -2 en Archerie, et Larethil propose son marché.'
            },
            {
              quoi: 'Libérer d’abord les pêcheurs',
              test: 'Furtivité DD 14',
              suite: 'Wuleen, la doyenne du village, comprend au premier regard. Les plaques passent de main en main sous l’eau, y compris les deux de la passerelle, puis tous les pêcheurs plongent en même temps. On les retrouve plus loin, dans leurs pirogues, avec les six plaques intactes. Larethil contemple l’eau vide et rappelle ses hommes.',
              rate: 'un pied accroche le fil et des nuages d’insectes s’envolent. Tout le monde a -2 en Archerie, et Larethil propose son marché.'
            }
          ]}
        />
        <p>
          Libre, Larethil rejoindra la garde de l’archimage et reverra le groupe sur la lune. Prisonnière, elle ira dans une cellule de la légate Serena.
        </p>
        <Autrement titre="Si tout le groupe tombe au combat">
          <p>
            La pluie chasse Larethil, qui emporte quatre plaques. Les pêcheurs sortent les blessés de l’eau, puis replongent chercher les deux dernières plaques pour eux.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est morte dans un scénario précédent">
          <p>Une autre officière la remplace, avec les mêmes chiffres et la même offre.</p>
        </Autrement>

        <BookHeading>L’arbre du village connaît les noms</BookHeading>
        <p>
          Les soldats partis, le guide insiste pour présenter les personnages à l’arbre du village. C’est un Hist, bien plus vieux que les maisons. Les petits Argoniens en lèchent la sève à la sortie de l’œuf, et les villageois affirment que l’arbre leur parle depuis ce jour-là.
        </p>
        <p>
          Le guide appuie sa paume contre l’écorce, les yeux clos, et récite les vrais noms des personnages. Aucun ne les lui avait dits. « Il dit que là où vous allez, il n’y a pas d’arbres. Il vous plaint beaucoup. »
        </p>
        <p>
          Il laisse sa main où elle est. « Vous pouvez lui demander quelque chose. Une seule chose, il est lent. » L’arbre répond un peu à côté. Un homme souriant, dit-il, tient sa plume de la mauvaise main, là où l’on construit le navire. Si Lucan est déjà démasqué, l’arbre demande seulement aux personnages de revenir lui raconter la lune.
        </p>

        <BookHeading>Wuleen a peur pour son village</BookHeading>
        <p>
          Si Larethil est repartie sans verre ou après un combat, la doyenne Wuleen retient par la manche le dernier personnage de la file.
        </p>
        <p>
          « Eux, ils vont revenir. Vous, vous serez partis. Alors ils brûleront ce qu’ils trouveront, et ce qu’ils trouveront, c’est nous. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Déplacer le village',
              prix: '1 case',
              suite: 'On démonte les maisons planche par planche pour les rebâtir au fond du marais. Demandez à chaque joueur ce que porte son personnage. Wuleen prête ensuite ses pirogues, qui transportent le verre sans jet.'
            },
            {
              quoi: 'Repartir tout de suite',
              suite: 'Les Hauts-Elfes incendieront le village, et le guide l’apprendra au groupe la veille du décollage.'
            }
          ]}
        />

        <BookHeading>Rapporter les plaques sans les casser</BookHeading>
        <p>
          Le verre voyage sans risque après un accord avec Larethil ou à bord des pirogues. Sinon, on le porte sur le dos, dans la vase, jusqu’au bateau. C’est un jet de groupe, Survie ou Athlétisme DD 14, et la moitié des personnages doit réussir. L’envoyé elfe noir Vedran Relas, s’il est un allié, prête des passeurs du marais, pour +2. En cas d’échec, une plaque se fêle.
        </p>
        <RuleBox title="Combien de plaques le groupe rapporte" label="Règle">
          <ul>
            <li><strong>Six plaques intactes.</strong> Aucun problème.</li>
            <li><strong>Moins de six, ou une plaque fêlée.</strong> Le navire subit une avarie, une seule en tout.</li>
            <li><strong>Au moins une plaque aux mains du Thalmor.</strong> Le navire de l’archimage tirera deux fois au scénario 14, au lieu d’une.</li>
            <li><strong>Aucune plaque.</strong> Calara fond les vitres de sa serre. En plus de l’avarie, la lanterne à air du scénario 13 commencera avec un cran de moins.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Troisième retour au bastion">
        <p>
          Toutes les pièces sont là, et il ne reste que quelques traits de craie. À l’approche de la nouvelle lune, les arrêts du Numidium raccourcissent chaque nuit. Caeso emmène les personnages en haut du mur de la cour pour leur montrer l’horizon.
        </p>
        <p>
          « La lueur, là-bas, tout au fond. La semaine dernière, on ne la voyait pas. » Il a apporté des couvertures et il en tend une à chacun, sans quitter la lueur des yeux.
        </p>
        <p>
          Lucan a eu une semaine entière. Parmi les signes magiques peints sur la coque contre le froid du Vide, il en a repeint un à l’envers. Il a aussi coupé d’eau le tonique des mages, qui doit les tenir éveillés toute la traversée.
        </p>
        <Choix
          titre="Le troisième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 14',
              suite: 'Un des signes est à l’envers, et le tonique a un goût d’eau claire. Le pinceau est parti de la droite, comme dans la main d’un gaucher. Si Calara est une alliée, ses élèves aident à relire les signes, pour +2.',
              rate: 'notez une seule avarie secrète pour les deux sabotages.'
            }
          ]}
        />
        <p>
          Offrez un dernier indice aux joueurs qui cherchent encore. Lucan vient les aider à décharger, tout sourire. Un ouvrier lui lance une corde, et il l’attrape de la main gauche.
        </p>
      </BookSection>

      <BookSection title="Quand les joueurs accusent quelqu’un">
        <p>
          Jouez cette scène dès que les joueurs pensent tenir le traître. S’ils n’accusent personne, sautez-la, et Helvion comprendra tout pendant le décollage, au scénario 12.
        </p>
        <p>
          Ils tendront peut-être un piège. S’ils montent la garde près du navire, Lucan finit par venir et se fait surprendre, un pot de peinture à la main gauche. S’ils font écrire tout le monde, Lucan s’applique de la main droite, et aucune feuille ne ressemble à la fausse lettre. Mais il corrige les fautes sur les étiquettes des caisses, tout le chantier en plaisante, et ces corrections penchent vers la gauche. Sa propre feuille ne correspond donc pas à ses propres étiquettes.
        </p>
        <p>
          Un témoin peut aussi le reconnaître. Au scénario 8, le greffier Tullus vendait des listes de noms à un inconnu qui en corrigeait les fautes, et cet inconnu était Lucan. Si le groupe fait venir Tullus, il le désigne aussitôt.
        </p>
        <Choix
          titre="Qui les joueurs accusent"
          options={[
            {
              quoi: 'Accuser Helvion',
              prix: '1 case',
              suite: 'Rouge de colère, il pose ses outils, et le chantier s’arrête. Il finit par avouer autre chose. Il y a douze ans, il a validé une pompe de mine sans la contrôler, et elle a tué deux hommes. Depuis, il vérifie tout, la nuit, parce qu’il a honte de ce besoin. Contre des excuses, il signale qu’on range ses outils à l’envers depuis dix jours.'
            },
            {
              quoi: 'Accuser Silene',
              prix: '1 case',
              suite: 'Elle rit très fort, puis se fâche, car toute la cale sait maintenant qu’on cherche un traître. Contre des excuses, elle partage sa piste : les lettres de Caeso sont ouvertes puis recachetées, et c’est Lucan qui reçoit le courrier.'
            },
            {
              quoi: 'Accuser Lucan',
              suite: 'Son tiroir contient encore la cire des fausses fermetures. Si Caeso est prévenu avant la confrontation, il fait fermer la cale. Sinon, Lucan peut s’enfuir.'
            }
          ]}
        />

        <BookHeading>Lucan avoue tout</BookHeading>
        <p>
          Devant les preuves, Lucan pose sa plume et ne nie pas. Caeso, qui l’a embauché dans les règles, voudrait encore que ce soit une erreur.
        </p>
        <p>
          « J’ai écrit à Skingrad pour vérifier vos recommandations. J’ai même écrit deux fois. »
        </p>
        <p>
          « Je sais. J’ouvrais votre courrier, alors je vous ai répondu. » Lucan a l’air sincèrement gêné. « Les deux fois. Je suis désolé, Caeso. »
        </p>
        <p>
          Puis il se tourne vers les personnages, dans l’espoir que l’un d’eux lui donne raison. « Mes parents ont vu brûler la Cité impériale. L’Empire s’était battu jusqu’au bout, il en était très fier. Si on se rend demain, il y aura un autre drapeau sur la tour, et les gens iront au marché. Vous n’y avez jamais pensé, vous ? »
        </p>
        <p>
          Laissez les joueurs lui répondre. Quand ils ont fini, Caeso sort la liste du bourg de la Côte d’Or et la pose devant Lucan. Les mêmes noms figurent dans les deux colonnes. « Ils n’ont pas résisté, eux. Ils dormaient. »
        </p>
        <p>
          Le géant écrase aussi les villes qui se rendent. L’espion le savait et ne l’a jamais dit à Lucan. Celui-ci lit la liste jusqu’en bas, revient au début, et demande s’il peut s’asseoir.
        </p>
        <Autrement titre="Si les joueurs démasquent Lucan avant le premier retour">
          <p>
            Caeso n’a pas encore sa liste, seulement deux lettres du bourg, l’une pour réclamer des cercueils et l’autre des semences de printemps. Les signatures sont les mêmes. Il les pose devant Lucan de la même façon.
          </p>
        </Autrement>

        <BookHeading>Lucan essaie de s’enfuir</BookHeading>
        <p>
          Lucan se rend si la cale est fermée et qu’on lui parle avant de frapper. Autrement, il file par les échafaudages jusqu’à l’escalier du fond, en trois tours, et les personnages doivent le rattraper, le combattre ou lui couper la route. À 0 de Santé, l’auteur du dernier coup décide s’il est mort ou assommé.
        </p>
        <p>
          Avertissez les personnages magiciens que le cœur est tout proche. Un sort qui manque Lucan perce un tuyau de cuivre, et la vapeur inflige 1d6 dégâts à toutes les personnes autour.
        </p>
        <RuleBox title="Ce que devient Lucan" label="Pour le MJ">
          <p>
            <strong>Prisonnier.</strong> Il loge sous bonne garde à côté de la salle commune. Il montre ses sabotages à Helvion, qui répare une avarie au choix du groupe. Ses papiers révèlent l’existence de l’Oiseau du soleil et le voyage prochain de l’archimage. Le groupe emporte donc des câbles pour lui barrer le passage, ce qui vaut un tour d’avance au scénario 14.
          </p>
          <p>
            <strong>Mort.</strong> Ses papiers, retrouvés dans sa chambre, révèlent aussi le navire de l’archimage. On ne sait pas où étaient les sabotages, donc rien n’est réparé, et le groupe n’a pas de tour d’avance.
          </p>
          <p>
            <strong>En fuite.</strong> Il a tout brûlé avant de partir, et le groupe n’apprend rien. Il réapparaîtra dans l’épilogue sous un faux nom, employé modèle derrière un guichet.
          </p>
        </RuleBox>
        <Choix
          titre="Si Lucan est pris vivant"
          options={[
            {
              quoi: 'Le faire parler',
              test: 'Discours DD 15',
              suite: 'Il décrit le navire de l’archimage et donne l’heure de son départ, le même soir que l’Espoir, quelques heures plus tard.',
              rate: 'il récite une phrase apprise par cœur, « Le ciel n’attend pas les empires », la devise que l’archimage ajoute au bas de ses ordres.'
            }
          ]}
        />
        <p>
          Dans les deux cas, une question le tourmente, et il finit par la poser aux personnages. « Moi, ce navire, je l’aurais brûlé une nuit où il n’y avait personne dedans. Il me l’a interdit. Il tient à ce que vous arriviez là-haut. C’est votre retour qu’il ne veut pas. Vous savez pourquoi, vous ? »
        </p>
        <p>
          Si Lucan est mort, l’ordre de l’espion est dans ses papiers. « Ne brûlez rien. Ils doivent arriver. Ils ne doivent pas revenir. »
        </p>
        <p>
          Quand Irius l’apprend, il s’assoit sur une caisse. « Et si l’archimage voulait la machine, lui aussi ? » Il a vu juste, mais aucune preuve ne le confirmera avant la lune.
        </p>
      </BookSection>

      <BookSection title="Irius risque sa vie pendant le dernier essai">
        <p>
          Les trois pièces sont montées, et il faut pousser le cœur à pleine puissance pendant qu’une réparation est encore possible. Tout le chantier vient regarder, la cuisinière aussi. Irius attend ce jour depuis vingt ans, et il a mis une chemise propre. Demandez aux joueurs où se tiennent leurs personnages, et si l’un d’eux veut abaisser le levier avec lui.
        </p>
        <p>
          Le navire se soulève sur ses chaînes, si doucement que les ouvriers applaudissent. Au bout d’une minute, un tuyau éclate au-dessus de la bride. L’anneau s’écarte, et une lumière blanche en jaillit, brûlante. Irius, le plus proche, l’empoigne et le referme de toutes ses forces. S’il lâche, la cale entière prendra feu.
        </p>
        <p>
          « N’approchez pas ! Ça va, je la tiens. Je la tiens. Helvion, combien de temps avant qu’elle se verrouille ? Non, ne me dites pas. »
        </p>
        <p>
          Annoncez les choix et leur prix. Le groupe ne peut en tenter qu’un. Comptez à voix haute jusqu’à dix, puis exigez une réponse.
        </p>
        <Choix
          options={[
            {
              quoi: 'Prendre sa place',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage écarte Irius et tient la bride jusqu’au déclic. Ni lui, ni Irius, ni le navire n’ont rien.',
              rate: 's’il manque de 1 à 4 points, le personnage arrive un peu tard. Irius survit, les mains brûlées, et elles trembleront à chaque secousse du navire. S’il manque 5 points ou plus, la chaleur le repousse. Irius tient seul jusqu’au déclic, et il en meurt.'
            },
            {
              quoi: 'Se mettre entre la lumière et lui',
              prix: '2d6 dégâts',
              suite: 'Le personnage prend la brûlure à sa place jusqu’au déclic. Irius est indemne.'
            },
            {
              quoi: 'Baisser le levier d’arrêt',
              prix: '1 avarie',
              suite: 'Le cœur s’éteint, le navire retombe de tout son poids sur ses chaînes et se tord. Irius est indemne.'
            },
            {
              quoi: 'Ne rien faire',
              suite: 'Irius tient jusqu’au déclic, et il en meurt.'
            }
          ]}
        />
        <p>
          Pour une autre idée, comme un sort de froid ou une chaîne autour de la bride, appliquez « Prendre sa place » avec une compétence adaptée.
        </p>
        <Autrement titre="Si le groupe a trompé Calara au scénario 8">
          <p>
            Les joueurs ont alors truqué son essai pour qu’elle croie le fragment faible, et elle a prévu des protections trop légères. « Prendre sa place » passe à DD 16. Calara comprend ce soir d’où venait l’erreur. Elle regarde longuement les personnages, puis va refaire ses calculs sans demander d’explication. Elle s’en souviendra dans l’épilogue.
          </p>
        </Autrement>
        <Autrement titre="Si Irius meurt">
          <p>
            Jouez une courte veillée dans la cale. Irius remerciait toujours les ouvriers, alors ils passent l’un après l’autre devant lui, et chacun lui dit merci pour quelque chose. Demandez aux joueurs si leurs personnages veulent le faire aussi. Calara ramasse ses carnets et devient la savante du groupe.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'On en trouve à Vilverin et à la bibliothèque. Un sort de Guérison lui inflige 1d6 dégâts de plus. À Vilverin, il ne franchit pas l’arche. À la bibliothèque, il ne dépasse pas le comptoir.' },
          { nom: 'Soldat du Thalmor', nombre: '3 au Marais noir, parfois 2 de plus au deuxième tour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte les plaques. Si le greffier Tullus a vendu de faux noms pour le groupe, au scénario 8, ils sont 2 au départ, et il en arrive un seul de plus.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Au Marais noir. Deux attaques par tour. Se replie quand il lui reste 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'Dans la cale. Cherche à atteindre l’escalier plutôt qu’à se battre.' }
        ]}
      />

      <BookSection title="Le dernier soir avant le départ">
        <p>
          La route de Masser s’ouvre demain soir, au passage de la petite lune devant la grande. Gardez une demi-heure pour cette veillée. Le danger attendra demain, et les personnages ont le temps de dire au revoir.
        </p>
        <ALire>
          <p>
            Pour la première fois depuis des semaines, personne ne cogne sur rien. Les ouvriers se sont assis sur les échafaudages, les jambes dans le vide, et ils se passent une bouteille. L’Espoir flotte à un pied du sol. Ce matin, on a détaché ses chaînes et il n’est pas retombé. Sa lumière bleue bouge doucement sur les murs.
          </p>
          <p>
            Au fond, sous les deux lunes peintes, il n’y a plus qu’un trait de craie. Des bottes descendent l’escalier. C’est une femme aux cheveux gris, en manteau de voyage, et les soldats de garde se lèvent d’un bond.
          </p>
        </ALire>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, commandante de l’armée impériale dans la région, vient donner l’ordre de départ elle-même. Elle est là même si les joueurs ont refusé son aide au scénario 8, parce que ce navire est le dernier espoir de l’Empire. Elle a chevauché toute la journée et elle reste debout.
        </p>
        <p>
          « Le géant marche sur la Cité impériale. J’ai envoyé des archers, des machines, des mages, et je n’ai même pas rayé le métal. Il s’arrête quand la grande lune se montre. Dans trois jours, elle ne se montrera plus. Vous partez demain soir, vous réveillez cette machine, et vous revenez. »
        </p>
        <p>
          « Et si le Thalmor y va aussi ? » demande Calara, la main posée sur le coffret du fragment.
        </p>
        <p>
          « Alors arrivez avant lui. » Serena regarde le navire. Elle voudrait dire quelque chose de gentil aux personnages, et elle n’a pas l’habitude. « Vous avez assez de couvertures ? »
        </p>

        <BookHeading>Qui part avec le groupe</BookHeading>
        <p>
          Caeso fait l’appel des voyageurs. Les personnages d’abord, un par un, et laissez chaque joueur répondre à sa manière. Helvion répond en grognant. Pour Silene, Caeso annonce seulement « la dame », car elle lui a interdit d’écrire son nom. Calara emmène ses trois élèves, Aude, Corvus et Tibère, dont la magie portera le navire avec le cœur. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, embarque aussi s’il est encore un allié.
        </p>
        <p>
          Irius est le dernier de la liste. Caeso lit son nom même s’il est mort pendant l’essai. Laissez alors un silence. C’est Helvion qui répond « présent ».
        </p>

        <BookHeading>À qui chacun dit au revoir</BookHeading>
        <p>
          Chaque joueur choisit une personne à qui dire au revoir, la cuisinière du bastion par exemple, ou un parent lointain à qui il écrit. Quelques phrases suffisent. Si Livia est au bastion, elle propose de porter toutes les lettres elle-même.
        </p>
        <p>
          Les anciens mercenaires Tomas et Linneve, ou le survivant des deux, apportent un sac de pommes pour le voyage si le groupe les a accueillis à l’écurie.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> vient en dernier. Elle protégeait des blessés à Fort Brisegrès, la nuit de l’évasion, et Caeso lui a confié la garde du bastion. Elle s’approche du personnage qu’elle connaît le mieux, avec une feuille et une plume, et elle regarde surtout la feuille.
        </p>
        <p>
          « Je garde la porte jusqu’à votre retour. J’ai des vivres pour tout l’hiver. Il me faudrait juste un nom. Quelqu’un à qui écrire, si jamais. » Elle lui tend la plume. « Je n’enverrai rien avant d’être sûre. »
        </p>
        <p>
          Le joueur répond, et la séance s’arrête là. Le scénario 12 reprend le lendemain, en fin d’après-midi, quand on ouvre les panneaux de la cour au-dessus du navire et que la tempête entre dans la cale.
        </p>
        <Autrement titre="Si l’horloge de l’armée est pleine">
          <p>
            Les feux de camp ennemis entourent le bastion, et Serena est entrée par le passage secret, de la boue jusqu’aux genoux. Oubliez ces feux si la flotte est partie attaquer Alinor.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a laissé le village du marais sans protection">
          <p>
            Le guide argonien arrive au milieu des adieux. Les soldats ont brûlé toutes les maisons. Il le raconte sans crier, puis il demande à voir le verre, et si au moins il a servi à quelque chose.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte">
          <p>Le caporal Tarn, son remplaçant depuis la bataille d’Anvil, apporte la feuille et la plume.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée pendant ce scénario. Notez la valeur de la Coque et le nombre d’avaries secrètes pour le début du scénario 12, puis cochez les lignes qui correspondent à votre partie.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’horloge est pleine et la flotte n’a pas attaqué Alinor.', change: 'L’armée ennemie assiège le bastion et tire au décollage. Le jet du pont passe à DD 15.', quand: 'Scénario 12' },
            { fait: 'Des sabotages sont passés inaperçus.', change: 'Chacun coûte 1 point de Coque, révélé à l’allumage du cœur.', quand: 'Scénario 12' },
            { fait: 'Lucan est prisonnier.', change: 'Une avarie est réparée. Le groupe s’attend à voir l’archimage Vaelion sur la lune, et ses câbles lui donneront un tour d’avance.', quand: 'Scénarios 13 et 14' },
            { fait: 'Lucan est mort.', change: 'Le groupe connaît le navire de l’archimage grâce à ses papiers, sans tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Lucan s’est enfui.', change: 'Le groupe ignore que l’archimage a un navire. Lucan refait sa vie sous un faux nom.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le traître n’a jamais été démasqué.', change: 'Au décollage, Helvion remarque que Lucan a contrôlé toutes les pièces abîmées, trop tard pour les réparer.', quand: 'Scénario 12' },
            { fait: 'Un personnage a dit la vérité au fantôme de la bibliothèque.', change: 'Il a +2 à un jet de Sang-froid, une seule fois, au moment de son choix. Gardez toutes les réponses, même les mensonges, pour l’épilogue.', quand: 'Scénarios 13 à 15' },
            { fait: 'La carte du ciel est déchirée.', change: 'Tenir la barre au milieu de la traversée passe de DD 14 à DD 16.', quand: 'Scénario 12' },
            { fait: 'Le Thalmor a emporté du verre de garde.', change: 'Le navire de l’archimage tirera deux fois au lieu d’une.', quand: 'Scénario 14' },
            { fait: 'Le groupe est rentré sans aucune plaque.', change: 'Sa lanterne à air commence avec un cran de moins.', quand: 'Scénario 13' },
            { fait: 'Le village du marais est resté sans protection.', change: 'Les Hauts-Elfes l’ont brûlé, et le guide vient l’annoncer au bastion.', quand: 'Dernier soir' },
            { fait: 'Larethil est vivante et libre.', change: 'Elle sera sur la lune, dans la garde de l’archimage, et le groupe pourra tenter de la rallier.', quand: 'Scénario 14' },
            { fait: 'Irius est vivant.', change: 'Il guide le navire et aidera à comprendre le prix de la machine. Notez s’il a les mains brûlées.', quand: 'Scénarios 12 à 15' },
            { fait: 'Irius est mort.', change: 'Calara lit ses carnets à voix haute et tient son rôle de savant.', quand: 'Scénarios 12 à 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
