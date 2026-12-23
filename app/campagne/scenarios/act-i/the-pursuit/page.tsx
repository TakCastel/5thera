import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Les Collines qui chassent' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de s’évader de Fort Brisegrès, une forteresse impériale que le Thalmor a attaquée pendant la nuit. Le Thalmor, c’est le parti de Hauts-Elfes qui gouverne le Domaine aldmeri, l’ennemi de l’Empire. Ses soldats poursuivent maintenant les évadés dans les collines, parce qu’ils ont vu l’attaque et qu’ils savent peut-être ce que contient le dossier secret que le Thalmor était venu reprendre.
        </p>
        <p>
          Les joueurs doivent descendre du col, passer la frontière de Lenclume, le pays des Rougegardes, et tenir jusqu’au lever du soleil. À ce moment-là, le Thalmor sera obligé de faire demi-tour. S’ils réussissent, ils atteignent au matin le village de Puits-Maigre, où se passe le scénario suivant, avec plus ou moins d’avance sur leurs ennemis. S’ils se font prendre, ils perdent leur équipement et le dossier, mais quelqu’un les délivre avant l’aube et l’histoire continue.
        </p>
      </BookSection>

      <BookSection title="Quatre heures avant le jour">
        <ALire>
          <p>
            Vous courez jusqu’à ce que vos côtes vous fassent mal, puis vous ralentissez, et quelqu’un vous pousse dans le dos pour que vous repartiez. Il ne pleut plus. L’eau continue de couler partout entre les pierres, vos vêtements collent, et maintenant que l’orage est passé, on entend chaque caillou qui roule sous vos pieds.
          </p>
          <p>
            Au bout d’un moment, la pente s’adoucit et vous pouvez enfin vous retourner. Le fort est plus loin que vous ne le pensiez. Une lumière orange monte des écuries en feu et éclaire le bas des nuages. Des soldats sortent du fort avec des torches. Vous les voyez apparaître une par une, se placer côte à côte dans l’herbe et finir par former une ligne aussi large que le col. Puis la ligne commence à descendre vers vous.
          </p>
          <p>
            Devant vous, il fait trop noir pour voir grand-chose. Vous devinez une longue crête de rocher à votre gauche, une ravine remplie de broussailles juste en dessous, et plus à droite la tache claire d’une rivière à sec.
          </p>
        </ALire>
        <p>
          Il reste environ quatre heures de nuit. Certains personnages ont encore les fers aux poignets. Le fort est derrière eux, à l’est, en haut du col, et toute la nuit ils vont descendre vers l’ouest. À peu près à mi-pente, ils passeront la frontière, marquée par une rangée de pierres peintes en rouge. Plus bas, les collines se referment sur un passage étroit, le goulet, et juste après vient un creux de terrain abrité où l’on peut attendre le jour. Puits-Maigre, une halte de caravanes, se trouve au pied des collines. C’est le seul endroit où trouver de l’eau et un toit à moins d’une journée de marche, et les personnages finiront forcément par s’y rendre.
        </p>
        <p>
          La poursuite est dirigée par la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière du Thalmor qui commandait l’attaque du fort. Elle aussi manque de temps. Après la Grande Guerre, les Rougegardes ont chassé le Domaine aldmeri de Lenclume au prix de milliers de morts, et ils n’ont rien pardonné. Si des habitants découvraient en plein jour des soldats elfes de leur côté de la frontière, ils les tueraient. Dans le noir, Larethil prend ce risque. Mais elle devra rappeler tous ses hommes avant le lever du soleil.
        </p>
        <p>
          Dites-le assez tôt aux joueurs, par la bouche d’un compagnon ou à l’occasion d’un test réussi, parce que cela change leur façon de jouer. Ils n’ont personne à vaincre cette nuit. Ils doivent seulement échapper à la patrouille jusqu’à l’aube, en gardant ce qu’ils ont pris au fort. Et comme ces gens se connaissaient à peine hier soir, c’est aussi pendant cette marche qu’ils vont apprendre à compter les uns sur les autres.
        </p>
      </BookSection>

      <BookSection title="Qui les suit et qui les accompagne">
        <p>
          Reprenez vos notes de la dernière séance, car les poursuivants et les compagnons dépendent de ce que les joueurs ont fait au fort.
        </p>
        <p>
          Le Thalmor est là dans tous les cas. Ses soldats avancent sans crier et se parlent par de brefs coups de sifflet, que les joueurs apprendront vite à détester.
        </p>
        <p>
          Les soldats de l’Empire s’y ajoutent si le groupe s’est fait un ennemi du <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, qui commandait le fort, en le volant, en l’attaquant ou en échouant à le convaincre. Varo prend alors les évadés pour des complices de l’attaque et il envoie ses derniers hommes valides. Quatre d’entre eux ont trouvé la bonne piste. Ils sont furieux, parce qu’un de leurs camarades, Marcus, vient de mourir et qu’ils croient que les évadés l’ont tué. Si au contraire les personnages ont convaincu Varo qu’ils avaient le même ennemi, il a envoyé exprès ses soldats du mauvais côté de la montagne.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière de la cellule d’en face, guide le groupe si on l’a libérée et bien traitée. C’est une Khajiite, une femme-chat, et elle dit son nom au lieu de dire « je ». Elle a fait ce trajet des dizaines de fois avec des ballots de marchandises sur le dos. Une fois dans la nuit, au moment que les joueurs choisiront, ses conseils leur donneront +2 à un test. Si on l’a trompée ou laissée dans sa cellule, elle s’est échappée sans eux et fait la même route toute seule, un peu plus loin dans le noir.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar</Pnj>, le prisonnier qui avait volé le dossier au Thalmor, est là si les personnages l’ont arraché à ses gardiens. Il a deux côtes cassées et il a besoin d’un bras pour marcher : celui qui le soutient subit -2 à ses tests d’Athlétisme. Il refuse en revanche qu’on le porte. Il a honte de ralentir des gens qui ont risqué leur vie pour lui, et il s’excuse à peu près chaque fois qu’il trébuche.
        </p>
        <RuleBox title="La Distance, de 0 à 5" label="Règle">
          <p>
            La Distance est un chiffre qui mesure l’avance du groupe sur ses poursuivants. À 5, ils ont perdu sa trace. À 0, ils l’ont rattrapé. Écrivez-la bien en vue des joueurs et changez-la au fil de la nuit.
          </p>
          <p>
            Elle commence à 2 si les personnages ont quitté le fort par les remparts, où on les a vus. Elle commence à 3 s’ils sont sortis discrètement, par la poterne (la petite porte de derrière) ou par la porte nord que leur avait indiquée Elyndor, l’espion du Thalmor. Ajoutez 1 si Varo est de leur côté. Ensuite, une réussite l’augmente de 1 et un échec la réduit de 1, sauf indication contraire. Elle ne peut pas dépasser 4 avant la scène du goulet, à la fin de la descente.
          </p>
          <p>
            Quand un test est raté de 1 à 4 points, la Distance ne bouge pas, mais le groupe perd autre chose en chemin : une arme qui tombe, un sac qu’il faut abandonner, ou une cheville qui enfle (1d6 dégâts).
          </p>
          <p>
            À 0, une patrouille les rattrape et il faut se battre ou trouver le moyen de lui échapper. Si le groupe s’en sort, la Distance remonte à 2. S’il est vaincu, passez à la section « Si on les reprend », plus bas.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Par où descendre">
        <p>
          Depuis l’endroit où ils se sont arrêtés, trois chemins descendent vers la frontière, et le groupe doit en choisir un seul. À gauche, au sud, une crête de rocher domine toute la pente. La ravine est un fossé profond et plein d’épines qui court au pied de cette crête. À droite, au nord, le lit d’une rivière à sec fait un grand détour avant de rejoindre les deux autres chemins près des bornes de la frontière.
        </p>
        <p>
          Si S’rifa est là, c’est elle qui présente les lieux, accroupie derrière un rocher. Si Ammar est là aussi, il s’en mêle. S’ils sont absents, donnez ces répliques à un joueur ou résumez.
        </p>
        <p>
          « Par la crête, on va vite, explique-t-elle. C’est de la roche, on n’y laisse pas de traces. Mais tout le monde peut vous voir marcher dessus. »
        </p>
        <p>« Les soldats aussi ? Ils sont loin », demande Ammar.</p>
        <p>« Les soldats aussi. » Elle montre du menton la ligne de torches, plus haut. « La ravine, c’est mieux caché. Mais il y a des épines jusqu’ici. » Elle pose la main sur son ventre. « Il faut protéger ses yeux, surtout. »</p>
        <p>« Et la rivière ? Ça a l’air plat, la rivière. »</p>
        <p>
          « Oui, c’est plat. C’est le plus long, surtout. Il faudra marcher toute la nuit sans s’arrêter, et vous, vous ne respirez déjà pas bien. »
        </p>
        <p>« Je respire très bien », dit Ammar, qui se tient les côtes.</p>
        <p>
          La crête est le chemin le plus rapide. Un test réussi y fait gagner 2 de Distance au lieu de 1. En revanche, les soldats auront aperçu des silhouettes, et il sera plus difficile de leur échapper quand ils fouilleront les collines, plus tard dans la nuit.
        </p>
        <p>
          La ravine est le chemin le plus discret. Elle passe juste sous le rocher où Larethil s’est installée pour donner ses ordres. Si le test est réussi, le groupe l’entend parler sans courir de risque : jouez tout de suite la conversation qui se trouve dans « Quand les sifflets s’arrêtent », un peu plus loin. Comme il est plus tôt dans la nuit, Elyndor annonce alors trois heures avant le jour, et non deux.
        </p>
        <p>
          Le lit de la rivière est le chemin le plus facile et aussi le plus long. Personne n’aura le temps de souffler avant l’aube. D’habitude, dix minutes de repos après un combat rendent un peu de Santé et de Magie. Cette nuit, un groupe passé par la rivière n’y aura pas droit.
        </p>
        <p>
          Demandez au passage qui porte une armure lourde. Elle coûte -2 à tous les tests de Furtivité, et cette nuit cela compte. Un personnage qui prend le temps d’envelopper ses boucles dans des bandes de tissu, pour qu’elles ne tintent plus, supprime ce malus pendant une scène. Les joueurs aiment bien qu’on leur demande quel vêtement ils ont déchiré pour le faire.
        </p>

        <BookHeading>Les bornes rouges</BookHeading>
        <p>
          À mi-pente, le groupe s’aperçoit qu’on le suit de près. Une forme bouge entre les rochers, puis une deuxième un peu plus haut. Selon ce qui s’est passé avec le capitaine Varo, ce sont des soldats de l’Empire ou des éclaireurs du Thalmor.
        </p>
        <p>
          Si Varo a lancé ses hommes derrière les évadés, ses quatre soldats arrivent les premiers, essoufflés et couverts de boue. Les personnages peuvent alors utiliser la frontière. Elle est à une centaine de pas devant eux : c’est la rangée de pierres peintes en rouge. L’Empire a abandonné Lenclume à la fin de la guerre, et des légionnaires qui y entreraient en armes déclencheraient une nouvelle guerre. Un personnage dont le Savoir porte sur la politique ou sur la guerre le sait sans avoir à lancer de dé. Il suffit donc de courir au-delà des pierres. Les soldats s’arrêtent net et le groupe gagne 1 de Distance. Decius, le caporal qui les commande, reste au bord avec le pied presque sur la borne.
        </p>
        <p>« Revenez ! crie-t-il. Revenez ici, on ne vous fera rien ! »</p>
        <p>« Ah bon ? » dit le plus jeune des quatre.</p>
        <p>« Tais-toi. Je ne sais pas. » Il se penche, les mains sur les genoux, pour reprendre son souffle. « Vous avez tué Marcus ! Il jouait aux dés avec moi il y a deux heures, et vous l’avez tué ! »</p>
        <p>
          Il se trompe : Marcus a été tué par les soldats du Thalmor pendant l’attaque. Les personnages ont donc une autre solution, qui est de le lui expliquer. Avec un test de Discours DD 12, ils convainquent ces hommes que les vrais coupables sont les porteurs de torches qui descendent juste derrière eux. Decius a vu des éclairs de magie bleue dans la cour du fort, ce dont des prisonniers sans armes auraient été bien incapables, et il finit par les croire.
        </p>
        <p>
          Les quatre légionnaires se retournent alors contre le Thalmor pour venger leur camarade. Cela retarde la poursuite et le groupe gagne aussi 1 de Distance. Mais ils sont fatigués et moins nombreux. Les personnages entendent le combat dans la pente, qui ne dure pas longtemps, et un ou deux de ces soldats y laissent la vie.
        </p>
        <p>
          Si Varo n’a envoyé personne de ce côté, ce sont deux éclaireurs du Thalmor, partis en avant pour chercher des traces. Ils ne sont pas certains d’avoir trouvé la bonne piste, et un bruit de pierres sur l’autre versant suffit à les éloigner. On peut lancer des pierres ou créer ce bruit avec un sort mineur d’Illusion, à DD 10 dans les deux cas. Si cela marche, le groupe gagne 1 de Distance.
        </p>
        <p>
          Les joueurs préféreront peut-être leur tendre une embuscade. La bagarre leur prend du temps et réduit la Distance de 1, mais elle leur rapporte une cape elfique. À Puits-Maigre, le forgeron Hadring, qui déteste le Thalmor, acceptera cette cape comme paiement pour leur fournir des armes et des armures.
        </p>
      </BookSection>

      <BookSection title="Quand les sifflets s’arrêtent">
        <p>
          Au milieu de la nuit, une fois la frontière franchie, les coups de sifflet cessent. Larethil a compris qu’elle s’épuisait à courir derrière les évadés, alors elle change de méthode. Elle partage ses hommes en deux groupes. Le premier est monté sur la crête, au sud, et le second est descendu dans le lit de la rivière, au nord. Ils marchent maintenant l’un vers l’autre en fouillant chaque buisson, et les personnages se trouvent entre les deux. Ils n’ont plus le temps de sortir de là. Il faut se coucher dans l’herbe trempée, ne plus bouger, et espérer que les soldats passeront à côté d’eux sans les voir.
        </p>
        <p>
          C’est un test de groupe : chacun lance les dés, et il faut que la moitié des personnages réussisse. La difficulté est de 12, ou de 13 s’ils sont passés par la crête et qu’on a vu leurs silhouettes. Demandez à chacun où il s’est caché et contre qui il est serré.
        </p>
        <p>
          Ceux qui réussissent sont assez près pour entendre Larethil, qui s’est arrêtée à une dizaine de pas. Elle est descendue de son rocher pour suivre la fouille. Elle parle avec l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion qui fouillait la salle des casiers au fort, ou avec un autre officier s’il est mort. Un groupe passé par la ravine a déjà surpris cette conversation, et vous n’avez pas à la rejouer.
        </p>
        <p>« Combien de temps encore ? » demande-t-elle.</p>
        <p>« Deux heures avant qu’il fasse jour. Un peu moins, si vous voulez que nous ayons repassé la frontière. »</p>
        <p>« Je le veux, Elyndor. Si les Rougegardes attrapent un seul de nos soldats chez eux, tout le monde saura que nous étions au fort cette nuit. L’avis de recherche est parti ? »</p>
        <p>« Un cavalier l’emporte vers les villages. Il l’affichera avant l’ouverture du marché. »</p>
        <p>
          « Bien. » Elle marche un peu, on entend l’herbe sous ses bottes. « Il y a trois feuillets dans le dossier. Si les évadés les ont encore, vous me les rapportez et vous tuez tout le monde. Sinon, gardez-m’en au moins un vivant. J’ai besoin de savoir ce qu’ils ont lu. »
        </p>
        <p>« Et si nous ne les trouvons pas avant le jour ? »</p>
        <p>« Alors vous irez les chercher demain au village, habillés en marchands », dit-elle.</p>
        <p>
          Les joueurs apprennent ainsi plusieurs choses utiles. Le dossier compte trois feuillets, la chasse s’arrêtera au lever du soleil, et un avis de recherche avec leur description sera affiché dans les villages avant qu’ils n’y arrivent. Ils savent aussi que des soldats du Thalmor déguisés en marchands les y suivront.
        </p>
        <p>
          S’ils tiennent à écouter encore, ils entendent le nom de l’homme à qui Larethil doit rapporter le dossier, « l’archimage Sul ». C’est Vaelion Sul, le grand adversaire de la campagne. Cela leur coûte 1 de Distance, car ils doivent attendre que tout le monde soit passé avant de bouger.
        </p>

        <BookHeading>Le garçon dans les épines</BookHeading>
        <p>
          Une fois les soldats passés, le groupe repart vers l’ouest et tombe sur un autre fugitif, à qui il peut choisir de venir en aide.
        </p>
        <ALire>
          <p>
            Vous repartez à quatre pattes, puis courbés, en écartant les branches avec les coudes. Les sifflets ont repris derrière vous et ils se sont un peu éloignés. Vous commencez à croire que le plus dur est passé quand vous entendez respirer, tout près, dans un gros buisson d’épines que vous alliez contourner.
          </p>
          <p>
            Il y a quelqu’un là-dedans. C’est un garçon maigre aux cheveux ras, avec une tunique de la Légion trop large pour lui. Il a des griffures plein le visage et il se mord le poing pour ne pas faire de bruit. Une de ses chevilles est gonflée et tournée d’une façon qui vous fait mal à regarder. Il vous a vus aussi. Il serre une petite clé dans son autre main et la ramène contre sa poitrine, puis il se met à secouer la tête, très vite, pour vous supplier de ne pas parler.
          </p>
        </ALire>
        <p>
          Il s’appelle Fenn et il a dix-sept ans. Il est né à Puits-Maigre, le village d’en bas, et il s’est engagé au printemps parce que la Légion promettait une solde et des bottes. Il était soldat au fort. Quand l’attaque a commencé, il a pris la clé qui ouvre les fers des prisonniers, avec l’idée de libérer un ami enfermé au sous-sol. Il est resté un moment en haut de l’escalier sans trouver le courage de descendre, puis il s’est enfui. Il a honte d’avoir abandonné cet ami, et il y pense depuis des heures.
        </p>
        <p>« Vous êtes du fort, chuchote-t-il. Vous étiez au sous-sol, dans les cellules ? Il y avait un prisonnier avec vous, un grand, avec une oreille abîmée. C’est mon ami. Est-ce qu’il est sorti ? »</p>
        <p>
          Il parle de l’un des quatre détenus qui, au scénario 1, tapaient sur leurs barreaux pour qu’on les libère aussi. Les personnages savent donc très bien si cet homme est sorti, puisque ce sont eux qui lui ont ouvert ou qui l’ont laissé enfermé. Laissez un joueur annoncer la nouvelle à Fenn, à voix basse, pendant que des soldats se répondent en sifflant à deux cents pas de là. Ensuite, le groupe doit décider quoi faire de lui.
        </p>
        <p>
          S’ils l’emmènent, quelqu’un doit lui remettre la cheville en place et l’empêcher de crier (Guérison ou Survie DD 10). Fenn ouvre leurs fers avec sa clé et leur montre le creux abrité où ils pourront attendre le jour, après le goulet. Le lendemain, il leur servira encore : le guetteur de Puits-Maigre, qui l’a vu grandir, laissera entrer le groupe sans se méfier.
        </p>
        <p>
          Ils peuvent aussi lui prendre la clé, ouvrir leurs fers et continuer sans lui. Ils avancent plus vite et gagnent 1 de Distance. Mais le Thalmor trouvera Fenn, et comme il a très peur, il décrira tous ceux qu’il a vus. L’avis de recherche affiché au village sera ressemblant.
        </p>
        <p>
          Il arrive enfin qu’une table envisage de s’en servir comme appât, en le forçant à crier pour que les soldats aillent vers lui pendant que le groupe s’éloigne. C’est possible, et cela rapporte 2 de Distance. Les soldats le trouvent et l’interrogent durement ; les personnages l’entendent crier pendant un long moment. Si S’rifa est avec eux, elle est écœurée. Elle marche devant sans leur parler et refuse de les aider jusqu’au matin, ce qui leur fait perdre son +2 s’ils ne l’ont pas encore utilisé.
        </p>

        <BookHeading>Le goulet</BookHeading>
        <p>
          Peu avant l’aube, le chemin s’enfonce entre deux grandes dalles de roche inclinées l’une vers l’autre. C’est un couloir d’une vingtaine de pas, si étroit qu’on y passe un par un, et il n’y a pas d’autre chemin pour descendre. À l’entrée, au-dessus du passage, un bloc de la taille d’une charrette tient en équilibre. À gauche de cette entrée se dresse une vieille tour de guet à moitié écroulée. En y grimpant, on voit toute la pente et la patrouille qui arrive. Il ne faut pas s’y attarder, puisque les soldats du Thalmor voudront monter au même endroit.
        </p>
        <p>
          Comme les poursuivants devront eux aussi passer par là, c’est la meilleure occasion de se débarrasser d’eux. Les joueurs se mettent d’accord sur un seul plan, qui se règle par un seul test à DD 12, avec la compétence qui correspond à ce qu’ils racontent.
        </p>
        <p>
          Ils peuvent traverser, puis faire tomber le bloc derrière eux pour boucher le passage, avec de l’Athlétisme. Ils peuvent effacer leurs traces et en laisser de fausses qui partent dans une autre direction, avec de la Survie. Ils peuvent aussi faire apparaître leurs silhouettes sur une crête voisine pour que les soldats les poursuivent là-bas, avec de l’Illusion. Acceptez toute autre idée qui tient debout.
        </p>
        <p>
          Il y a souvent un joueur pour proposer que son personnage reste seul à l’entrée du couloir et retienne les soldats pendant que les autres préparent le plan. Dans ce cas, donnez +2 au test et faites-lui jouer trois tours de combat contre un vétéran avant qu’il ne rejoigne les autres.
        </p>
      </BookSection>

      <BookSection title="Le jour se lève">
        <p>
          Les sifflets s’éloignent, reviennent une dernière fois, puis on ne les entend plus. Larethil a rappelé ses hommes et le Thalmor repasse la frontière. Le ciel blanchit du côté de Cyrodiil. Le groupe s’est arrêté dans un creux de terrain, à l’abri du vent, et tout le monde s’est assis là où il se trouvait.
        </p>
        <p>
          Les personnages ont passé la nuit à se tirer par le bras et à se faire la courte échelle, et certains ne savent toujours pas comment s’appelle celui qui les a aidés. Proposez à chaque joueur de poser une question au personnage de son voisin. Quand la conversation retombe, demandez qui prend le premier tour de garde et qui arrive à dormir. Si le groupe a le dossier, c’est aussi le premier endroit calme pour ouvrir l’étui et lire les trois feuillets.
        </p>
        <p>
          Si le groupe a perdu le dossier au fort, c’est le moment où S’rifa peut avouer qu’elle en a sauvé une partie. Pendant l’évasion, elle a fait glisser hors de l’étui le feuillet qui donne la position d’une ruine appelée l’Airain creux, et elle l’a caché dans sa veste. Si elle accompagne le groupe, elle a du mal à tenir en place. Un test de Perception DD 12 permet de remarquer qu’elle touche sans arrêt la doublure de sa veste.
        </p>
        <p>« Quoi ? dit-elle quand on la regarde. S’rifa a froid, c’est tout. »</p>
        <p>
          Il suffit d’insister un peu. Elle soupire, elle tire un papier plié en quatre et le garde encore un instant dans la main. « Bon. S’rifa a pris une feuille dans le dossier, au fort, d’accord. Elle allait vous le dire. Elle voulait d’abord être sûre que vous n’alliez pas l’abandonner en route, ou la livrer aux soldats. On lui a déjà fait ça. »
        </p>
        <p>
          Elle rend le feuillet si le groupe lui promet une faveur, c’est-à-dire un service qu’elle viendra réclamer plus tard, et elle insiste pour qu’on le lui promette à voix haute. Notez cette dette. Si les joueurs n’ont rien remarqué, elle fera le même aveu au village, dans le scénario 3.
        </p>
        <p>
          Ensuite, elle se lève pour aller vérifier qu’aucun soldat n’attend à Puits-Maigre. « Comptez jusqu’à mille avant de descendre, dit-elle en renouant sa ceinture. Et trouvez-vous de faux noms, des noms ordinaires. Au village, on va vous demander qui vous êtes, et si vous hésitez, ils vont comprendre que vous mentez. » Les personnages la retrouveront à l’auberge.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Prendre la crête',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Le groupe file et gagne 2 de Distance, mais on a vu ses silhouettes : il faudra faire 13 au lieu de 12 pour se cacher, quand les soldats fouilleront les collines.',
            echec: 'Un archer a eu le temps de viser. La Distance baisse de 1 et le dernier de la file prend 1d8 dégâts.'
          },
          {
            situation: 'Descendre dans la ravine',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'La Distance augmente de 1, et le groupe entend la conversation de Larethil sans courir de risque.',
            echec: 'Un pan de terre s’effondre. La Distance baisse de 1, et un objet du groupe reste accroché dans les épines, où le Thalmor le trouvera.'
          },
          {
            situation: 'Suivre le lit de la rivière',
            competence: 'Survie',
            dd: 10,
            reussite: 'La Distance augmente de 1. Le groupe arrivera fatigué, sans avoir pu souffler de la nuit.',
            echec: 'Le groupe se trompe de bras, arrive devant un mur de rocher et doit revenir sur ses pas. La Distance baisse de 1, et l’on entend déjà des soldats qui approchent.'
          },
          {
            situation: 'Rester caché pendant que les soldats fouillent (test de groupe)',
            competence: 'Furtivité ou Survie',
            dd: '12 (13 après la crête)',
            reussite: 'Un soldat s’arrête tout près avec sa torche, puis il repart. La Distance augmente de 1.',
            echec: 'Un éclaireur isolé les découvre. S’il n’est pas neutralisé en deux tours, il donne l’alerte et la Distance baisse de 1.'
          },
          {
            situation: 'Remettre Fenn debout',
            competence: 'Guérison ou Survie',
            dd: 10,
            reussite: 'Il serre les dents et parvient à suivre le rythme.',
            echec: 'Il peut marcher, mais il a crié. La Distance baisse de 1.'
          },
          {
            situation: 'Se débarrasser des poursuivants au goulet',
            competence: 'Selon le plan',
            dd: 12,
            reussite: 'La Distance augmente de 2. Les soldats s’arrêtent, discutent, et repartent du mauvais côté.',
            echec: 'Le plan tourne mal. La Distance baisse de 1 et celui qui l’a proposé prend 1d6 dégâts.'
          }
        ]}
      />

      <Adversaires
        titre="La patrouille (pour quatre PJ)"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il siffle pour appeler du renfort, et deux éclaireurs arrivent au quatrième tour.' },
          { nom: 'Éclaireur', nombre: '2 ou 3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cherche surtout à immobiliser sa cible, pour la capturer. Il fuit à la moitié de sa Santé.' },
          { nom: 'Légionnaire de Brisegrès', nombre: '4, si Varo est hostile', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il ne franchit pas la frontière, marquée par les bornes rouges, et se rend facilement.' }
        ]}
      />

      <BookSection title="Si on les reprend">
        <p>
          Jouez cette section seulement si la patrouille a vaincu le groupe. Elle ne tue pas les personnages tout de suite, même s’ils ont le dossier sur eux, car Larethil veut d’abord les interroger pour savoir ce qu’ils ont lu et à qui ils en ont parlé. On leur remet des fers de la Légion, pour qu’ils aient l’air de simples prisonniers de l’Empire si quelqu’un les croise, et on leur prend leur équipement ainsi que le dossier. Si Ammar était avec eux, des soldats l’emmènent tout de suite à part, et le groupe le perd.
        </p>
        <p>
          Une demi-heure avant l’aube, les autres soldats préparent le départ et un seul homme, à moitié endormi, surveille les prisonniers. C’est alors que quelqu’un se glisse derrière eux et ouvre leurs fers. Si le groupe a aidé Fenn, c’est lui, revenu en boitant avec sa clé et terrorisé. Autrement, c’est S’rifa. Si aucun des deux ne peut être là, laissez les joueurs tenter un test de Crochetage DD 12. En cas d’échec, le bruit réveille le garde et il faut le neutraliser avant qu’il ne siffle.
        </p>
        <p>
          Ils repartent avec leurs vêtements, une arme volée au garde et le feuillet qui donne la position de la ruine, celui dont ils auront besoin à l’acte II. Leur sauveur l’a pris dans l’étui en passant. S’ils se sont libérés seuls, il dépasse du sac du garde. Les deux autres feuillets sont perdus.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Au scénario 3, les personnages auront un temps limité à Puits-Maigre avant que trois soldats du Thalmor, déguisés en marchands, n’entrent dans le village pour les chercher. La Distance finale vous dit combien de temps ils ont. Vous le compterez sur une horloge, un cercle découpé en parts qu’on appelle des crans, et chaque cran vaudra une demi-heure.
        </p>
        <p>
          Si la Distance est à 5, le Thalmor a perdu leur trace et met longtemps à la retrouver. Ils ont trois heures, soit six crans. À 3 ou 4, leurs traces descendent vers le village et les éclaireurs finiront par les suivre, ce qui leur laisse cinq crans. À 1 ou 2, ou s’ils ont été capturés, les éclaireurs ont déjà changé de vêtements et sont presque en route. Ils n’ont que quatre crans.
        </p>
        <p>
          Notez aussi ce qu’est devenu Fenn, si quelqu’un a ramassé une cape elfique, qui garde quels feuillets, et si le groupe a promis une faveur à S’rifa. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
