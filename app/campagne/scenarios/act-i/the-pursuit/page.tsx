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

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de s’évader des cachots de Fort Brisegrès, une forteresse impériale où ils étaient enfermés et que le Thalmor a attaquée cette nuit. Le Thalmor est le parti de Hauts-Elfes qui gouverne le Domaine aldmeri, le grand ennemi de l’Empire. Cette attaque devait rester secrète, parce qu’elle viole la paix entre les deux pays. Or les évadés ont tout vu, et ils ont peut-être lu le dossier que le Thalmor venait reprendre. Ses soldats les poursuivent donc dans les collines pour les capturer, les interroger et les empêcher de parler.
        </p>
        <p>
          Les joueurs doivent descendre de la montagne, passer la frontière de Lenclume, le pays des Rougegardes, et rester libres jusqu’au lever du soleil. À ce moment-là, les elfes devront faire demi-tour, parce que les habitants de Lenclume les tueraient s’ils les voyaient. Au matin, le groupe arrivera au village de Puits-Maigre, où se passe le scénario suivant.
        </p>
        <p>
          Toute la nuit, les joueurs choisissent entre garder leur avance et s’arrêter pour quelqu’un. Un chiffre, la Distance, mesure cette avance. Plus elle est grande à l’aube, plus ils auront de temps au village pour se soigner et s’équiper. Mais ils rencontreront aussi Fenn, un jeune soldat blessé qui rentre chez lui, à Puits-Maigre. S’ils l’aident, ils risquent de perdre de l’avance, mais il leur rendra service le lendemain au village. S’ils se font prendre, ils perdent leur équipement et leurs papiers, puis ils s’échappent avant l’aube et l’histoire continue.
        </p>
      </BookSection>

      <BookSection title="Une ligne de torches sur la montagne">
        <p>
          Le scénario commence quelques minutes après la fin du précédent. Le groupe a quitté les premiers rochers, au pied du fort en feu, et il vient de courir pendant un bon kilomètre dans la pente.
        </p>
        <ALire>
          <p>
            Vous courez jusqu’à ce que vos côtes vous fassent mal, puis vous ralentissez, et quelqu’un vous pousse dans le dos pour que vous repartiez. La pluie s’est arrêtée. L’eau continue de couler entre les pierres, et maintenant que l’orage est passé, on entend chaque caillou qui roule sous vos pieds.
          </p>
          <p>
            Vous arrivez sur un petit replat, derrière un gros rocher, et vous pouvez enfin vous retourner. Le fort est plus loin que vous ne le pensiez. Il brûle toujours, et sa lumière orange éclaire le bas des nuages. Des soldats sont sortis avec des torches. Ils se placent côte à côte dans l’herbe, à bonne distance les uns des autres, jusqu’à former une longue ligne en travers de la montagne. Puis la ligne commence à descendre vers vous.
          </p>
          <p>
            De l’autre côté, vers le bas, il fait trop noir pour voir grand-chose. Vous devinez une longue crête de rocher à votre gauche. Un fossé rempli de broussailles court juste en dessous. Plus à droite, une bande de sable clair marque le lit d’une rivière à sec.
          </p>
        </ALire>
        <p>
          Il reste environ quatre heures de nuit, et toute l’histoire se déroule d’est en ouest, en descendant. Le fort est derrière les personnages, à l’est. Ils se trouvent sur le replat, d’où partent trois chemins. Ces chemins se rejoignent à mi-pente, à la frontière, qui est marquée par une rangée de pierres peintes en rouge. Après la frontière viennent de hautes herbes, puis une barre de falaises que l’on traverse par un seul passage étroit, le goulet. Juste derrière, un creux de terrain permet d’attendre le jour à l’abri. Puits-Maigre est tout en bas, à moins d’une heure de là. C’est le seul endroit où trouver de l’eau et un toit à moins d’une journée de marche, si bien que les personnages finiront forcément par s’y rendre.
        </p>
        <p>
          La poursuite est dirigée par la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière du Thalmor qui commandait l’attaque du fort. Elle veut prendre les évadés vivants pour savoir ce qu’ils ont lu et à qui ils en ont parlé. Elle aussi manque de temps. Tant qu’elle est du côté de l’Empire, le traité de paix permet aux gens du Thalmor de circuler. En Lenclume, plus rien ne la protège. Les Rougegardes ont chassé le Domaine de leur pays au prix de milliers de morts, et ils ne l’ont pas oublié. Larethil prend le risque de passer la frontière dans le noir, mais elle devra ramener tous ses hommes avant le lever du soleil.
        </p>
        <p>
          Dites-le assez tôt aux joueurs, par la bouche d’un compagnon ou à l’occasion d’un test réussi, parce que cela change leur façon de jouer. Ils n’ont pas besoin de vaincre la patrouille. Il leur suffit de lui échapper jusqu’à l’aube.
        </p>
      </BookSection>

      <BookSection title="Le départ des fugitifs">
        <p>
          Avant de lancer la course, reprenez vos notes du scénario 1. Elles vous disent qui poursuit le groupe, qui marche avec lui, et surtout qui possède le dossier que le Thalmor venait reprendre au fort. Ce dossier est un étui de cuir qui contient trois feuilles. La première est une liste d’achats de machines anciennes, la deuxième donne la position d’une ruine, et la troisième ordonne de faire taire tous ceux qui ont lu les deux autres. Ou bien le groupe a emporté l’étui, ou bien Larethil l’a récupéré. Notez-le, car ce qu’elle dira cette nuit en dépend.
        </p>

        <BookHeading>Des sifflets sur la pente</BookHeading>
        <p>
          Les soldats du Thalmor sont là dans tous les cas. Ils avancent sans crier et se répondent par de brefs coups de sifflet. Faites entendre ces sifflets aux joueurs dès le début, parce qu’ils leur diront toute la nuit si les elfes se rapprochent ou s’éloignent.
        </p>
        <p>
          Des soldats de l’Empire s’y ajoutent si le groupe s’est fait un ennemi du <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, qui commandait le fort. C’est le cas s’il a été volé ou attaqué, ou si les personnages n’ont pas réussi à le convaincre. Il les prend alors pour des complices du Thalmor et il a envoyé quatre légionnaires sur leurs traces. Si Varo les a crus, il a fait exprès d’envoyer ses hommes chercher les évadés du mauvais côté de la montagne. Et si le groupe n’est jamais passé par son bureau, il n’a donné aucun ordre à leur sujet.
        </p>

        <BookHeading>Les compagnons d’évasion</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite de la cellule d’en face, guide le groupe si on lui a ouvert sa porte comme promis. Les Khajiits sont des hommes-chats et des femmes-chats, et S’rifa dit son nom au lieu de dire « je ». Elle a fait ce trajet des dizaines de fois avec des ballots de marchandises sur le dos. Une fois dans la nuit, au moment que les joueurs choisiront, ses conseils leur donnent +2 à un test. Si les personnages l’ont trahie ou laissée dans sa cellule, elle s’est échappée sans eux quand une secousse a fait tomber sa grille. Elle descend vers Puits-Maigre de son côté, ne se montre pas de la nuit et y arrivera la première.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar</Pnj>, l’homme qui avait volé le dossier au Thalmor, est là si les personnages l’ont tiré des mains de Larethil dans la cour du fort. Les soldats lui ont cassé deux côtes et il a besoin d’un bras pour marcher. Celui qui le soutient subit -2 à ses tests d’Athlétisme. Ammar refuse pourtant qu’on le porte. Il a honte de ralentir des gens qui ont risqué leur vie pour lui, et il s’excuse à peu près chaque fois qu’il trébuche.
        </p>
        <p>
          Demandez aussi quels personnages portent encore aux poignets les fers des cachots. Ils ont pu les ouvrir au fort avec une clé du gardien Brolin ou de la salle des casiers. Les autres subissent -2 à leurs tests d’Athlétisme tant qu’ils les gardent. Une clé se présentera au milieu de la nuit. Sinon, S’rifa pourra les ouvrir avec son épingle à la halte du matin, si elle est là, et le forgeron de Puits-Maigre a les outils pour le faire.
        </p>
        <p>
          Brolin, le gardien des cachots, et Quintus, un jeune soldat blessé à la jambe, ont peut-être suivi le groupe hors du fort. Dans ce cas, ils le quittent ici, sur le replat. Quintus ne peut pas courir et sa famille habite la vallée, du côté de l’Empire. Brolin n’a aucune envie d’entrer chez les Rougegardes, ni de passer la nuit à côté de S’rifa, qu’il a dénoncée aux soldats du fort. S’ils sont là tous les deux, il emmène le garçon en le tenant par l’épaule. Le Thalmor ne les suit pas, car il cherche des prisonniers en fuite vers l’ouest.
        </p>

        <RuleBox title="La Distance entre le groupe et la patrouille" label="Règle">
          <p>
            La Distance est un chiffre de 0 à 5 qui mesure l’avance du groupe sur ses poursuivants. À 5, les soldats ont perdu sa trace. À 0, ils l’ont rattrapé. Écrivez-la bien en vue des joueurs et changez-la au fil de la nuit.
          </p>
          <p>
            Elle commence à 2 si les personnages ont quitté le fort par les remparts, parce qu’on les a vus partir. Elle commence à 3 s’ils sont sortis sans être vus, par la poterne, la petite porte de derrière, ou par la porte nord que leur avait indiquée Elyndor, l’espion du Thalmor. Ajoutez 1 si le capitaine Varo est de leur côté.
          </p>
          <p>
            Quand ce scénario demande un test sans préciser qu’il s’agit d’un test de groupe, un seul personnage lance le dé pour tout le monde, et les joueurs choisissent lequel. Un test réussi augmente la Distance de 1, sauf indication contraire. Un test raté de 5 points ou plus est un véritable échec, et la Distance baisse de 1. Quand il est raté de 1 à 4 points seulement, le groupe passe quand même et la Distance ne bouge pas, mais il le paie autrement. Une arme tombe dans le noir, il faut abandonner un sac, ou bien quelqu’un se tord la cheville et perd 1d6 de Santé. Pour un test de groupe, ne calculez pas cet écart. Il est réussi si la moitié des personnages réussissent, et raté sinon.
          </p>
          <p>
            Avant le goulet, la Distance ne dépasse jamais 4. Les soldats savent que tous les chemins mènent à ce passage, donc ils ne peuvent pas perdre le groupe pour de bon. Si un gain devait la faire monter plus haut, les personnages profitent de cette avance pour souffler, et chacun regagne 1d6 de Santé à la place.
          </p>
          <p>
            Dès que la Distance tombe à 0, jouez la scène « L’assaut de la patrouille », qui se trouve après celle du goulet. Elle peut arriver n’importe où, donc lisez-la avant la partie.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois chemins dans le noir">
        <p>
          Les torches descendent, et le groupe doit quitter le replat. Trois chemins mènent à la frontière. Les joueurs en choisissent un seul, et ce choix décide de ce qu’ils risquent pendant la première moitié de la nuit. Si S’rifa est là, c’est elle qui leur montre le terrain, accroupie derrière le rocher, parce qu’elle veut partir vite. Ammar, s’il est là aussi, essaie surtout de savoir lequel il pourra suivre avec ses côtes cassées. En leur absence, décrivez les trois chemins vous-même.
        </p>
        <p>
          « Par la crête, à gauche, on va vite, explique S’rifa. C’est de la roche, on n’y laisse pas de traces. Mais tout le monde peut vous voir marcher dessus. »
        </p>
        <p>« Les soldats aussi ? demande Ammar. Ils sont encore loin. »</p>
        <p>
          « Les soldats aussi. » Elle montre du menton la ligne de torches. « En dessous, il y a la ravine. On y est bien caché, seulement il y a des épines jusqu’ici. » Elle pose la main sur son ventre. « Il faut protéger ses yeux. »
        </p>
        <p>« Et la rivière, à droite ? Elle a l’air plate. »</p>
        <p>
          « Elle est plate. Mais elle fait tout le tour. Si on passe par là, il faudra marcher jusqu’au matin sans s’arrêter, et vous, vous ne respirez déjà pas bien. »
        </p>
        <p>« Je respire très bien », dit Ammar, qui se tient les côtes.</p>
        <p>
          Si les personnages ont pris la carte des collines dans le bureau du capitaine Varo, elle leur donne +2 au test du chemin choisi. Vous trouverez ces trois tests dans le tableau « En jeu ». Le +2 de S’rifa ne s’y ajoute pas, puisqu’elle leur dirait la même chose que la carte. Ils ont donc intérêt à garder l’aide de S’rifa pour plus tard.
        </p>
        <p>
          Demandez aussi si quelqu’un porte une armure lourde, prise au fort par exemple. Elle donne -2 à tous les tests de Furtivité. Un personnage qui prend le temps d’envelopper ses boucles dans du tissu supprime ce malus pendant une scène. Faites-lui dire quel vêtement il a déchiré pour cela.
        </p>

        <BookHeading>Course à découvert sur la crête</BookHeading>
        <p>
          La crête est une longue arête de rocher, au sud, qui domine toute la pente. C’est le chemin le plus rapide. Une réussite y rapporte 2 de Distance au lieu de 1. Mais que le test soit réussi ou raté, les soldats aperçoivent des silhouettes contre le ciel. Ils sauront donc mieux où chercher quand ils fouilleront les herbes, au milieu de la nuit, et il sera un peu plus difficile de leur échapper à ce moment-là.
        </p>

        <BookHeading>Sous les ronces de la ravine</BookHeading>
        <p>
          La ravine est un fossé profond qui court au pied de la crête. On y avance à moitié courbé, sous les épines, et les torches passent au-dessus sans éclairer le fond. C’est le chemin le plus discret. À mi-parcours, il longe un gros rocher sur lequel Larethil, l’officière du Thalmor, s’est installée pour donner ses ordres. Si le test est réussi, le groupe l’entend parler juste au-dessus de lui, sans courir de risque. Jouez alors tout de suite la conversation écrite plus loin, sous le titre « Les ordres de Larethil ». Larethil n’a pas encore passé la frontière à ce moment-là, mais elle prévoit déjà de le faire. Comme il est plus tôt dans la nuit, on lui répond qu’il reste trois heures avant le jour, et non deux.
        </p>

        <BookHeading>Le grand détour de la rivière à sec</BookHeading>
        <p>
          Le lit de la rivière part vers le nord et fait une large boucle avant de revenir vers la frontière. On y marche sur du sable et des galets, ce qui en fait le chemin le plus facile, mais il est presque deux fois plus long que les autres. D’habitude, dix minutes de repos après un combat rendent 1d6 de Santé et 2 de Magie. Un groupe passé par la rivière n’a pas ces dix minutes et ne pourra pas se reposer ainsi avant l’aube.
        </p>
      </BookSection>

      <BookSection title="Les pierres rouges de la frontière">
        <p>
          Les trois chemins se rejoignent à mi-pente. Les personnages voient enfin la frontière, à une centaine de pas devant eux. Des pierres peintes en rouge sont plantées dans l’herbe, tous les vingt pas, et la ligne se perd dans le noir des deux côtés. C’est ici que des poursuivants plus rapides que le reste de la patrouille les rejoignent. Une forme bouge entre les rochers derrière eux, puis une deuxième un peu plus haut. Si Varo, le capitaine du fort, les prend pour des complices de l’attaque, ce sont les quatre légionnaires qu’il a envoyés. Sinon, ce sont deux éclaireurs du Thalmor. Jouez seulement celle des deux scènes suivantes qui correspond à votre partie.
        </p>

        <BookHeading>La colère du caporal Decius</BookHeading>
        <p>
          Les quatre soldats de Varo arrivent essoufflés et couverts de boue. Le caporal Decius les commande. En quittant le fort, il a trouvé le corps de son ami Marcus au pied de l’escalier des cachots, à côté des cellules ouvertes, et il en a conclu que les évadés l’avaient tué. En réalité, ce sont les elfes. Decius veut ramener les prisonniers au fort pour qu’ils soient jugés, et il leur crie de se rendre.
        </p>
        <p>« Arrêtez-vous ! Revenez avec nous et on ne vous fera rien ! »</p>
        <p>« Ah bon ? » dit le plus jeune des quatre, qui croyait qu’on venait venger Marcus.</p>
        <p>
          « Tais-toi. » Decius se penche, les mains sur les genoux, pour reprendre son souffle. « Marcus jouait aux dés avec moi hier soir. Je l’ai trouvé en bas, devant vos cellules. Vous l’avez tué, et il ne vous avait rien fait ! »
        </p>
        <p>
          Les personnages peuvent courir jusqu’aux pierres rouges. Les légionnaires n’iront pas plus loin. L’Empire a abandonné Lenclume à la fin de la guerre contre le Domaine, et si des soldats impériaux y entraient en armes, ils risqueraient d’en déclencher une nouvelle. Un personnage qui s’y connaît en politique ou en histoire militaire le sait sans lancer de dé, et S’rifa peut aussi le dire. Cette course ne demande aucun test. Dès que le groupe passe de l’autre côté, les soldats s’arrêtent net et la Distance augmente de 1. Decius reste au bord, le pied presque sur la borne. Quand il voit les torches des elfes descendre vers lui, il comprend qu’elles n’appartiennent pas à la Légion et il ramène ses hommes par la rivière à sec. On ne les reverra plus.
        </p>
        <p>
          Les personnages peuvent aussi s’arrêter et lui dire la vérité. Avec un test de Discours DD 12, ils lui font comprendre que les assassins de Marcus sont les porteurs de torches, juste derrière lui. Decius a vu des éclairs de magie bleue dans la cour du fort. Il sait bien que des prisonniers sans armes n’en auraient pas été capables, et il finit par les croire. Les légionnaires se retournent alors contre le Thalmor pour venger leur camarade, ce qui retarde la patrouille. La Distance augmente aussi de 1. Mais ils sont fatigués et moins nombreux que les elfes. Les personnages entendent le combat dans leur dos, et un ou deux de ces hommes y laissent la vie avant que les autres s’enfuient.
        </p>
        <p>
          Enfin, le groupe peut se battre contre eux avant la frontière. Decius et ses hommes sont épuisés et se rendent facilement, mais le bruit attire les elfes et la Distance baisse de 1.
        </p>

        <BookHeading>Deux éclaireurs entre les rochers</BookHeading>
        <p>
          Si aucun soldat de l’Empire ne poursuit le groupe, les deux formes sont des éclaireurs du Thalmor, partis en avant pour chercher des traces. Ils ne sont pas certains d’avoir trouvé la bonne piste. Il suffit donc d’un bruit sur l’autre versant pour les éloigner. On peut y lancer des pierres avec un test d’Athlétisme, ou créer ce bruit avec un sort mineur d’Illusion. Le DD est de 10 dans les deux cas. Si cela marche, ils partent vérifier et le groupe gagne 1 de Distance. Si les joueurs préfèrent courir ou se cacher, gardez le même DD et les mêmes conséquences. La frontière, elle, n’arrêtera pas ces éclaireurs, puisque Larethil leur a ordonné de la passer.
        </p>
        <p>
          Les joueurs préféreront peut-être leur tendre une embuscade. Le combat leur prend du temps et réduit la Distance de 1, mais il leur rapporte une cape elfique. Demain, au village, le forgeron Hadring l’acceptera comme paiement pour équiper tout le groupe, parce qu’il déteste le Thalmor et qu’une cape prise à l’un de ses soldats lui fera plaisir. Si la Distance était à 1, prévenez les joueurs avant qu’ils attaquent, car ils auront le reste de la patrouille sur le dos aussitôt après.
        </p>
      </BookSection>

      <BookSection title="Cachés dans les herbes hautes">
        <p>
          Il reste maintenant deux heures avant l’aube. Le groupe a passé la frontière et il traverse des herbes qui montent jusqu’à la taille. Il croyait peut-être que les elfes s’arrêteraient aux pierres rouges, mais Larethil les a franchies derrière lui, parce qu’il fait encore assez noir pour que les Rougegardes ne la voient pas. Comme elle n’arrive pas à le rattraper en courant, elle change de méthode. Elle partage ses hommes en deux groupes, l’un au sud et l’autre au nord, et les fait marcher l’un vers l’autre en fouillant chaque buisson.
        </p>
        <ALire>
          <p>
            Les coups de sifflet s’arrêtent. Vous mettez un moment à le remarquer, parce que vous les entendez depuis que vous avez quitté le fort. Puis vous voyez des torches apparaître à votre gauche, au bout de l’herbe, et d’autres torches à votre droite. Elles avancent lentement. De temps en temps, l’une d’elles se baisse pour éclairer un buisson, puis elle repart.
          </p>
          <p>
            Vous êtes pris entre ces deux lignes de torches et vous n’avez plus le temps de courir. L’herbe est haute et trempée. En vous couchant tout de suite, vous avez une chance qu’ils passent à côté de vous sans vous voir.
          </p>
        </ALire>
        <p>
          C’est un test de groupe de Furtivité ou de Survie. La difficulté est de 12, ou de 13 si le groupe est passé par la crête et que les soldats ont vu ses silhouettes. Demandez à chaque joueur où son personnage s’est caché et contre qui il est serré. Si les joueurs parlent d’attaquer, dites-leur franchement que ce serait une folie, puisque toute la patrouille est réunie ici. Larethil a une dizaine de soldats autour d’elle, et les joueurs ont déjà vu au fort qu’ils ne sont pas de taille.
        </p>
        <p>
          Larethil suit la fouille de près, et on peut surprendre ce qu’elle dit à son officier. Chaque personnage qui a réussi son propre jet l’entend, même si le test est raté pour l’ensemble du groupe. Jouez d’abord cette conversation, écrite juste après, puis le résultat du test. Si le groupe a réussi, un soldat s’arrête tout près avec sa torche, puis il repart. S’il a raté, un éclaireur isolé tombe sur l’un des personnages. Le groupe a deux tours pour le neutraliser. S’il y parvient, la Distance ne bouge pas. Sinon, l’éclaireur donne l’alerte et elle baisse de 1.
        </p>

        <BookHeading>Les ordres de Larethil</BookHeading>
        <p>
          Larethil, qui dirige la poursuite, parle avec l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion qui cherchait le dossier dans la salle des casiers du fort. S’il est mort là-bas, un autre officier lui répond. Elle veut savoir si elle a encore le temps de prendre les évadés cette nuit, et ce qu’elle fera si elle n’y arrive pas.
        </p>
        <p>« Combien de temps nous reste-t-il ? » demande-t-elle.</p>
        <p>« Deux heures avant le jour. Un peu moins, si vous voulez que tout le monde ait repassé la frontière. »</p>
        <p>
          « Je le veux. Du côté de l’Empire, le traité nous protège. En Lenclume, on tuerait nos soldats, et tout le monde saurait que nous étions au fort cette nuit. Où en est l’avis de recherche ? »
        </p>
        <p>
          « Le cavalier est prêt. C’est un homme que nous payons, on le prendra pour un messager ordinaire. J’attends d’avoir une meilleure description des évadés. Il partira par la route une heure avant l’aube, et l’avis sera affiché dans les villages avant l’ouverture du marché. »
        </p>
        <p>
          « Bien. Écrivez qu’on cherche des voleurs, et ne parlez surtout pas de nous. Rappelez aussi à vos hommes que je veux ces gens vivants. Je dois savoir ce qu’ils ont lu dans notre dossier et à qui ils en ont parlé. Après cela, il faudra les faire taire, comme tous ceux qui ont lu ces feuilles. »
        </p>
        <p>
          La suite dépend de celui qui possède l’étui. Si c’est le groupe, Larethil ajoute : « Ils ont emporté l’étui avec les trois feuilles. Je veux les trois. » Si Larethil l’a repris, elle dit plutôt : « L’étui est revenu, mais quelqu’un avait décollé le cachet de cire, puis l’avait recollé. On a donc ouvert ce dossier avant nous, et on l’a peut-être recopié. S’il existe une copie, trouvez-la. Trouvez aussi la personne qui l’a faite. » Cette personne est S’rifa, la contrebandière, qui avait ouvert l’étui trois semaines avant l’attaque. Les joueurs l’apprendront à la halte du matin ou au village. Si elle est couchée près d’eux à ce moment-là, elle rentre la tête dans les épaules.
        </p>
        <p>« Et si nous ne les trouvons pas avant le jour ? » demande Elyndor.</p>
        <p>« Alors vous changerez de vêtements et vous irez les chercher ce matin, déguisés en marchands. »</p>
        <p>
          Si les personnages avaient passé un marché avec Elyndor au fort, et que c’est bien lui qui parle ici, ajoutez un échange. Larethil lui demande s’il a vu leurs visages dans la salle des casiers. « Non, répond-il. Il faisait trop sombre. » Les joueurs savent qu’il ment. Il les a laissés partir contre les ordres et il a peur que Larethil l’apprenne, donc il ne les décrira pas pour l’avis de recherche.
        </p>
        <p>
          Si Elyndor s’est au contraire battu avec eux, ou s’il les a surpris en train de lui voler l’étui, il n’a pas besoin d’attendre une description. Faites-lui dire que l’avis est déjà écrit et qu’il a décrit lui-même les visages qu’il a vus.
        </p>
        <p>
          Les joueurs savent maintenant que la chasse s’arrêtera au lever du soleil, que leur description sera affichée au village et que de faux marchands viendront les y chercher. Un personnage peut rester à écouter encore un peu. Il entend alors Larethil parler de l’homme à qui elle doit rendre compte, « l’archimage Sul ». C’est Vaelion Sul, le grand adversaire de la campagne, celui qui a signé l’ordre contenu dans le dossier. Mais il faut attendre que tout le monde se soit éloigné avant de bouger, et cela coûte 1 de Distance.
        </p>
        <p>
          Un groupe passé par la ravine a surpris cette conversation plus tôt dans la nuit. Dans ce cas, Elyndor annonce trois heures avant le jour au lieu de deux, et vous n’avez pas à rejouer la scène dans les herbes. Larethil y passe simplement avec sa torche, assez près pour qu’on voie le bas de sa robe claire. Si personne n’a entendu la conversation, ni ici ni dans la ravine, Fenn, le garçon de la scène suivante, pourra la raconter.
        </p>
      </BookSection>

      <BookSection title="Le garçon dans les épines">
        <p>
          Les soldats qui fouillaient les herbes sont passés, et le groupe repart vers l’ouest. Au bout des hautes herbes, il tombe sur un autre fugitif, blessé et incapable de marcher seul. C’est la décision la plus importante de la nuit. Aider ce blessé peut coûter de l’avance alors que les soldats sont encore tout près, mais il peut rendre de vrais services au groupe, ce soir et demain.
        </p>
        <ALire>
          <p>
            Vous repartez à quatre pattes, puis courbés, en écartant l’herbe avec les coudes. Les sifflets ont repris derrière vous et ils s’éloignent un peu. Vous alliez contourner un gros buisson d’épines quand vous entendez quelqu’un respirer à l’intérieur.
          </p>
          <p>
            C’est un garçon maigre aux cheveux ras, dans une tunique de la Légion trop large pour lui. Il a des griffures plein le visage et il se mord le poing pour ne pas faire de bruit. Une de ses chevilles est gonflée et tournée d’une façon qui vous fait mal à regarder. Il vous a vus aussi. Il tient une petite clé dans son autre main, et il secoue la tête très vite pour vous supplier de ne pas parler.
          </p>
        </ALire>
        <p>
          Il s’appelle Fenn et il a dix-sept ans. Il est né à Puits-Maigre, le village d’en bas, et il s’est engagé au printemps parce que la Légion promettait une solde et des bottes. Il était soldat au fort. Pendant l’attaque, il a pris au corps de garde la clé qui ouvre les fers des prisonniers, parce qu’il voulait libérer un ami enfermé au sous-sol. Il est resté en haut de l’escalier sans trouver le courage de descendre, puis il s’est enfui vers chez lui. Il s’est tordu la cheville en courant dans le noir. Depuis, il pense à cet ami, et il reconnaît sur les personnages les vêtements des cachots.
        </p>
        <p>
          « Vous étiez au sous-sol, vous aussi ? chuchote-t-il. Il y avait un prisonnier dans votre couloir, un grand, avec une oreille abîmée. C’est mon ami. Est-ce qu’il est sorti ? »
        </p>
        <p>
          Il parle de l’un des quatre détenus qui tapaient sur leurs barreaux, au scénario 1, pour qu’on les libère aussi. Si le groupe leur a ouvert, il est parti en courant avec les autres, et Fenn se met à pleurer de soulagement. S’il est resté derrière sa grille, laissez un joueur choisir s’il le dit au garçon ou s’il lui ment. Dans les deux cas, des soldats se répondent en sifflant à deux cents pas de là, et le groupe doit décider maintenant de ce qu’il fait de Fenn.
        </p>

        <BookHeading>Fenn sur le chemin de sa maison</BookHeading>
        <p>
          Pour l’emmener, quelqu’un doit lui remettre la cheville en place et l’empêcher de crier, avec un test de Guérison ou de Survie DD 10. Si le test est vraiment raté, il crie et la Distance baisse de 1, mais il peut marcher. Fenn ouvre ensuite avec sa clé les fers de ceux qui en portent encore. Il a grandi dans ces collines et il indique la suite du chemin, c’est-à-dire le goulet et le creux abrité où l’on peut attendre le jour.
        </p>
        <p>
          Depuis son buisson, il a aussi entendu Larethil donner ses ordres. Si les personnages n’ont pas surpris sa conversation, il leur répète que les elfes partiront avant l’aube, qu’un avis de recherche sera affiché au village et que des soldats y viendront habillés en marchands. Au matin, Keld, le guetteur de Puits-Maigre, reconnaîtra ce garçon qu’il a vu grandir. Il laissera entrer ceux qui l’ont ramené, et les habitants les écouteront plus volontiers.
        </p>

        <BookHeading>La clé prise à un blessé</BookHeading>
        <p>
          Les personnages peuvent lui prendre sa clé, ouvrir leurs fers et repartir sans lui. Comme ils n’ont personne à soutenir, ils gagnent 1 de Distance. Mais les soldats du Thalmor trouvent Fenn dans son buisson quelques minutes plus tard. Il a très peur et il leur décrit tous les évadés. Le Thalmor ajoute ces détails à son avis de recherche, donc les portraits affichés au village seront ressemblants.
        </p>
        <p>
          Si le groupe s’éloigne sans rien lui prendre, il arrive la même chose à Fenn, et l’avis de recherche sera tout aussi précis. La Distance ne bouge pas, et ceux qui ont encore des fers aux poignets les gardent pour l’instant.
        </p>

        <BookHeading>Un cri pour attirer les soldats</BookHeading>
        <p>
          Il arrive qu’une table pense à se servir de lui comme appât. Les personnages le forcent à crier, les soldats courent vers lui, et le groupe s’éloigne pendant ce temps. Cela rapporte 2 de Distance. Les elfes interrogent Fenn durement et le groupe l’entend crier pendant un long moment. Il décrit les évadés, si bien que les portraits de l’avis seront ressemblants. Les soldats l’emmèneront ensuite avec eux, et sa famille croira qu’il est mort dans l’incendie du fort.
        </p>
        <p>
          Si S’rifa guide le groupe, elle est écœurée, parce qu’on l’a elle-même livrée un jour aux soldats pour se tirer d’affaire, et qu’elle sait ce que cela fait. Elle marche devant sans parler à personne et n’aide plus le groupe jusqu’au matin. Son +2 est donc perdu s’il n’a pas encore servi.
        </p>
      </BookSection>

      <BookSection title="Le piège du goulet">
        <p>
          Une bonne heure avant l’aube, le groupe a laissé les hautes herbes derrière lui et il arrive au pied des falaises qui barrent les collines. Le chemin s’enfonce entre deux grandes dalles de roche penchées l’une vers l’autre. C’est le goulet, un couloir d’une vingtaine de pas où l’on passe un par un. À pied, il n’y a pas d’autre chemin pour descendre. La route des cavaliers existe, mais elle fait un long détour par le nord et il faudrait la matinée pour la suivre en marchant. C’est par là que viendront les faux marchands du scénario 3. Ils mettront deux ou trois heures à cheval, même si le groupe bouche le goulet.
        </p>
        <p>
          Les soldats du Thalmor suivent toujours le groupe, et ils devront donc entrer dans ce couloir eux aussi. C’est la dernière occasion de les ralentir, et la seule de leur faire perdre complètement sa trace. À partir d’ici, la Distance peut monter jusqu’à 5.
        </p>
        <p>
          Montrez aux joueurs ce qu’ils ont sous la main. Au-dessus de l’entrée, un bloc de la taille d’une charrette tient en équilibre sur le bord de la dalle. À gauche de l’entrée se dresse une vieille tour de guet à moitié écroulée. Un personnage qui grimpe dans la tour voit toute la pente et peut dire aux autres combien de soldats arrivent, et de quel côté. Il ne doit pas s’y attarder, puisque les éclaireurs voudront monter au même endroit pour repérer les fuyards.
        </p>
        <p>
          Les joueurs se mettent d’accord sur un seul plan, qui se règle par un seul test à DD 12. La compétence dépend de ce qu’ils racontent. Ils peuvent traverser le couloir, puis faire tomber le bloc derrière eux pour le boucher, avec un test d’Athlétisme. Avec de la Survie, ils effacent leurs traces et en laissent de fausses qui longent la falaise. Avec de l’Illusion, ils font apparaître leurs silhouettes sur une crête voisine pour que les soldats les poursuivent là-bas. Acceptez toute autre idée qui tient debout.
        </p>
        <p>
          Si le plan réussit, la Distance augmente de 2. Les soldats s’arrêtent, discutent et cherchent du mauvais côté. S’il échoue pour de bon, la Distance baisse de 1 et celui qui l’a proposé perd 1d6 de Santé. Le bloc, par exemple, bascule trop tôt et roule dans la pente sans boucher le passage. Dans les deux cas, le groupe franchit le goulet. S’il lui reste au moins 1 de Distance, la poursuite est finie et vous pouvez passer à « Halte au lever du soleil ».
        </p>
        <p>
          Il y a souvent un joueur pour proposer que son personnage reste seul à l’entrée et retienne les soldats pendant que les autres préparent le plan. Faites-lui jouer trois tours de combat contre un vétéran du Thalmor. S’il est encore debout à la fin, il rejoint ses compagnons et le test du plan reçoit +2. S’il tombe à 0 Santé avant, les autres le tirent dans le couloir par les bras. Il a une Blessure et le bonus est perdu, mais il reste avec le groupe.
        </p>
      </BookSection>

      <BookSection title="L’assaut de la patrouille">
        <p>
          Jouez cette scène au moment où la Distance tombe à 0, que ce soit sur la crête, dans les herbes ou devant le goulet. Si cela n’arrive jamais, vous n’en avez pas besoin. Le groupe n’a plus aucune avance, et un vétéran du Thalmor et deux ou trois éclaireurs l’ont rejoint. Le reste des soldats est encore loin, et le vétéran siffle pour les appeler. Comme Larethil veut interroger les évadés, elle a ordonné de les prendre vivants. Les éclaireurs essaient d’attraper les personnages et de les jeter à terre plutôt que de les tuer.
        </p>
        <p>
          Le groupe peut se battre. Il a trois tours pour l’emporter avant l’arrivée des renforts, au quatrième. S’il gagne, il peut emporter une cape elfique, qui servira à payer le forgeron de Puits-Maigre.
        </p>
        <p>
          Il peut aussi rompre le combat et s’enfuir. Utilisez la règle habituelle de la fuite, un test de groupe d’Athlétisme ou de Furtivité. Le DD est de 13, l’Attaque du vétéran. Si au moins la moitié des personnages réussissent, le groupe s’échappe. Ceux qui ont raté alors qu’un ennemi était au contact reçoivent un dernier coup en partant.
        </p>
        <p>
          Dans ces deux cas, la Distance remonte à 2 et la nuit reprend là où elle s’était arrêtée. Ne faites pas refaire le test raté qui a mené à cette scène, et passez simplement à la suite du trajet. Si le groupe est vaincu ou s’il se rend, passez à « Prisonniers de Larethil », après les profils des adversaires.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Courir sur la crête',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Le groupe file et gagne 2 de Distance. On a vu ses silhouettes, donc il faudra faire 13 au lieu de 12 pour se cacher dans les herbes.',
            echec: 'Un archer a eu le temps de viser. La Distance baisse de 1 et le dernier de la file perd 1d8 de Santé. Il faudra aussi faire 13 pour se cacher dans les herbes.'
          },
          {
            situation: 'Se glisser dans la ravine',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'La Distance augmente de 1, et le groupe entend la conversation de Larethil sans courir de risque.',
            echec: 'Un pan de terre s’effondre et un objet du groupe reste accroché dans les épines. Les soldats le trouvent et comprennent par où il est passé. La Distance baisse de 1.'
          },
          {
            situation: 'Suivre le lit de la rivière',
            competence: 'Survie',
            dd: 10,
            reussite: 'La Distance augmente de 1. Le groupe n’aura pas le temps de se reposer avant l’aube.',
            echec: 'Le groupe s’engage dans un bras sans issue, arrive devant un mur de rocher et doit revenir sur ses pas. La Distance baisse de 1. Il n’aura pas non plus le temps de se reposer avant l’aube.'
          },
          {
            situation: 'Dire la vérité à Decius',
            competence: 'Discours',
            dd: 12,
            reussite: 'Le caporal comprend que ce sont les elfes qui ont tué son ami Marcus. Les légionnaires se retournent contre le Thalmor et la Distance augmente de 1.',
            echec: 'Decius refuse d’écouter et ses cris attirent les elfes. La Distance baisse de 1. Le groupe passe la frontière, où les légionnaires ne le suivent pas, sans rien gagner de plus.'
          },
          {
            situation: 'Éloigner les deux éclaireurs avec un bruit',
            competence: 'Athlétisme ou Illusion',
            dd: 10,
            reussite: 'Ils partent vérifier sur l’autre versant. La Distance augmente de 1.',
            echec: 'Ils devinent la ruse et sifflent pour appeler les autres. La Distance baisse de 1.'
          },
          {
            situation: 'Rester caché dans les herbes (test de groupe)',
            competence: 'Furtivité ou Survie',
            dd: '12 (13 après la crête)',
            reussite: 'Un soldat s’arrête tout près avec sa torche, puis il repart. La Distance augmente de 1.',
            echec: 'Un éclaireur isolé découvre l’un des personnages. S’il n’est pas neutralisé en deux tours, il donne l’alerte et la Distance baisse de 1.'
          },
          {
            situation: 'Remettre la cheville de Fenn en place',
            competence: 'Guérison ou Survie',
            dd: 10,
            reussite: 'Il serre les dents et parvient à suivre le groupe. La Distance ne change pas.',
            echec: 'Il peut marcher, mais il a crié. La Distance baisse de 1.'
          },
          {
            situation: 'Ralentir les poursuivants au goulet',
            competence: 'Selon le plan',
            dd: 12,
            reussite: 'La Distance augmente de 2. Les soldats s’arrêtent, discutent et repartent du mauvais côté.',
            echec: 'Le plan tourne mal. La Distance baisse de 1 et celui qui l’a proposé perd 1d6 de Santé.'
          }
        ]}
      >
        <p>
          Voici les tests de la nuit, dans l’ordre où ils se présentent. La ligne « Échec » s’applique quand il manque 5 points ou plus, ou quand un test de groupe est raté. S’il manque seulement de 1 à 4 points, le groupe passe quand même et la Distance ne bouge pas, mais il le paie d’un petit ennui, comme l’explique la règle de la Distance.
        </p>
      </EnJeu>

      <Adversaires
        titre="La patrouille (pour quatre PJ)"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il siffle pour appeler du renfort, et deux éclaireurs arrivent au quatrième tour.' },
          { nom: 'Éclaireur', nombre: '2 ou 3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cherche surtout à immobiliser sa cible, pour la capturer. Il fuit à la moitié de sa Santé.' },
          { nom: 'Légionnaire de Brisegrès', nombre: '4, si Varo est hostile', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il ne franchit pas la frontière, marquée par les pierres rouges, et se rend facilement. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Prisonniers de Larethil">
        <p>
          Jouez cette partie seulement si la patrouille a vaincu le groupe ou si celui-ci s’est rendu. Sinon, passez directement à « Halte au lever du soleil ». Elle remplace tout ce qui restait à jouer de la nuit, et elle se termine par une évasion. Les joueurs vont perdre des affaires auxquelles ils tiennent, mais aucun personnage ne doit mourir ici.
        </p>
        <p>
          Les soldats ramènent les prisonniers aux pierres rouges, du côté de l’Empire, où le traité protège Larethil. On leur met des fers de la Légion, pour qu’ils aient l’air de simples détenus si quelqu’un passe. On leur prend leur équipement et tous leurs papiers, c’est-à-dire le dossier, s’ils l’avaient, et la lettre trouvée chez le capitaine Varo, s’ils l’avaient prise. S’rifa et Fenn, s’ils marchaient avec le groupe, se sont jetés dans les broussailles dès le premier coup, et personne ne les a cherchés.
        </p>
        <p>
          Si Ammar était là, Larethil le fait aussitôt emmener par deux soldats vers la côte, parce que c’est lui qui avait volé le dossier. Un bateau l’y attend pour le conduire à Alinor, la capitale des Hauts-Elfes. En passant devant les personnages, il laisse tomber un petit bâtonnet d’os et le pousse du pied vers eux. C’est la moitié d’un signe de reconnaissance entre deux amis. L’autre moitié appartient à la personne qu’ils iront voir à l’acte II, et elle saura ainsi qu’ils viennent de sa part. S’ils avaient déjà ce bâtonnet depuis le scénario 1, le garde qui les fouille le prend pour un déchet et le leur laisse.
        </p>

        <BookHeading>Les questions de la justicière</BookHeading>
        <p>
          Larethil interroge les personnages elle-même. Elle veut savoir ce qu’ils ont lu et à qui ils en ont parlé, parce que chaque personne au courant est un témoin de plus à faire taire. Elle reste polie et s’accroupit pour être à leur hauteur.
        </p>
        <p>
          « Vous étiez au mauvais endroit cette nuit, dit-elle. Je le sais bien. Dites-moi seulement ce que vous avez lu dans ce dossier, et si quelqu’un d’autre l’a eu entre les mains. »
        </p>
        <p>
          Laissez chaque joueur répondre, se taire ou mentir. Rien de ce qu’ils disent ne les fera libérer, et rien n’aggrave leur sort tout de suite. S’ils disent que S’rifa a eu le dossier entre les mains, ou s’ils la dénoncent d’une autre façon, celle-ci l’entend depuis les broussailles et ne viendra pas les aider. Quand le ciel commence à pâlir, Larethil se relève. Elle annonce qu’on reprendra cette conversation au fort et elle va rassembler ses hommes pour le départ.
        </p>

        <BookHeading>L’évasion avant l’aube</BookHeading>
        <p>
          On est à une demi-heure de l’aube. Les soldats préparent leurs sacs, et un seul homme à moitié endormi surveille les prisonniers. C’est alors que quelqu’un se glisse derrière eux.
        </p>
        <p>
          Si le groupe a aidé Fenn, le jeune déserteur du buisson, c’est lui. Il est revenu en boitant avec la clé des fers, et ses mains tremblent si fort qu’il doit s’y reprendre à plusieurs fois. Sinon, c’est S’rifa, qui ouvre les fers avec son épingle en os. Elle ne vient que si elle guidait le groupe, qu’il n’a pas livré son nom et qu’il ne s’est pas servi de Fenn comme appât. Si un personnage a échappé à la capture, c’est lui qui vient délivrer ses compagnons. Dans ces trois cas, l’évasion ne demande aucun test, le sauveur a pris l’arme du garde et il repart avec le groupe.
        </p>
        <p>
          Si personne ne peut venir, les joueurs ouvrent leurs fers eux-mêmes avec une longue épine ramassée par terre. C’est un test de Crochetage DD 12. Un échec réveille le garde et il faut le neutraliser avant qu’il siffle. S’il siffle quand même, les personnages s’enfuient sous les traits des archers. Chacun perd 1d6 de Santé et ils partent sans arme.
        </p>
        <p>
          Quelle que soit la façon dont il s’est libéré, le groupe repasse la frontière en courant. Larethil ne le fait pas poursuivre en Lenclume, parce que le jour se lève et que des bergers rougegardes pourraient voir ses soldats. Comme il n’a plus besoin de se cacher, il retraverse vite les herbes, passe le goulet et atteint le creux abrité au moment où le soleil paraît. Il lui reste ses vêtements, le bâtonnet d’os d’Ammar s’il l’a reçu, et l’arme du garde s’il a pu la prendre. S’il avait le dossier, il l’a perdu. Heureusement, S’rifa possède une copie de la feuille la plus utile, celle qui donne la position de la ruine, et la campagne peut continuer. Notez que le groupe a été capturé, car cela réduira le temps dont il dispose au village. De plus, Larethil a vu les personnages de près. Elle avait retenu le cavalier qui doit afficher l’avis de recherche dans les villages, pour lui donner une bonne description. Il part dès qu’elle découvre leur fuite, et les portraits seront ressemblants.
        </p>
      </BookSection>

      <BookSection title="Halte au lever du soleil">
        <p>
          Que les personnages aient couru toute la nuit ou qu’ils se soient échappés à l’aube, ils arrivent au même endroit. C’est un creux de terrain à l’abri du vent, juste après le goulet. Les soldats du Thalmor doivent repasser la frontière avant qu’on les voie, et le groupe a enfin quelques minutes de calme. Servez-vous-en pour que les personnages fassent connaissance et pour que les joueurs sachent quels papiers ils possèdent.
        </p>
        <ALire>
          <p>
            Vous entendez encore un coup de sifflet, très loin derrière les falaises. Un autre lui répond, plus loin encore. Vous attendez le suivant, et il ne vient pas.
          </p>
          <p>
            Le ciel devient gris, puis rose, du côté de la montagne que vous venez de descendre. Une colonne de fumée monte de l’endroit où se trouvait le fort. Vous vous êtes tous assis par terre, là où vous vous étiez arrêtés. Vous avez passé la nuit à vous tirer par le bras dans le noir, et c’est la première fois que vous voyez bien le visage des autres.
          </p>
        </ALire>
        <p>
          Proposez à chaque joueur de poser une question au personnage de son voisin. Il peut lui demander son nom, la raison de sa prison ou ce qu’il compte faire maintenant. Demandez aussi qui monte la garde et qui arrive à dormir un peu. S’il reste des fers aux poignets et que S’rifa est là, elle a enfin le temps de les ouvrir avec son épingle. Sans elle, il faudra les cacher sous ses manches jusqu’à la forge de Puits-Maigre.
        </p>
        <p>
          Si le groupe a encore l’étui de cuir pris au fort, il peut enfin lire les trois feuilles du dossier au calme. La liste d’achats montre que le Thalmor paie très cher des centaines de pièces de machines, livrées près d’Alinor, la capitale des Hauts-Elfes. Ces machines ont été construites par les Dwemers, un peuple disparu. La feuille de la ruine donne la position d’un lieu appelé l’Airain creux, mais dans le langage des arpenteurs, et personne ici ne sait la lire. La troisième feuille est un ordre, qui demande de faire taire quiconque a vu ces comptes. Il est signé Vaelion Sul, l’archimage du Thalmor à qui Larethil obéit. Les personnages comprennent donc pourquoi on les poursuit, sans savoir encore ce que le Thalmor construit. Si Ammar est là, il pourrait leur en dire plus, puisque c’est lui qui a volé ce dossier, mais il a trop mal pour parler longtemps. Il promet de tout leur expliquer au village, quand on lui aura bandé les côtes.
        </p>

        <BookHeading>Le secret de S’rifa</BookHeading>
        <p>
          Cette scène concerne un groupe qui n’a plus le dossier, parce que le Thalmor l’a gardé au fort ou repris cette nuit. S’rifa, la contrebandière, possède une copie de la feuille de la ruine. Trois semaines avant l’attaque, quand elle n’était pas encore en prison, elle avait trouvé l’étui en se glissant dans les gaines du fort, et elle l’avait ouvert en espérant y trouver de l’argent. Elle a pris cette feuille pour une carte au trésor. Elle l’a recopiée, avec le dessin des trois plumes qui ornait le cachet, puis elle a recollé la cire. La copie est cousue dans la doublure de sa veste.
        </p>
        <p>
          Elle voudrait dire au groupe qu’elle a cette copie, mais elle a peur qu’on lui reproche de s’être tue si longtemps. Si elle est là ce matin, un test de Perception DD 12 permet de remarquer qu’elle touche sans arrêt la doublure de sa veste.
        </p>
        <p>« Quoi ? dit-elle quand on la regarde. S’rifa a froid, c’est tout. »</p>
        <p>
          Il suffit d’insister un peu. Elle soupire, défait la couture avec une griffe et garde encore un instant le papier plié dans sa main. « Bon. Ce dossier que les elfes cherchaient, S’rifa l’avait déjà ouvert. Il y a trois semaines, avant qu’on l’arrête. Elle a recopié une feuille parce qu’elle croyait que c’était un trésor. Elle allait vous le dire. Elle voulait d’abord être sûre que vous n’alliez pas la livrer aux soldats. On lui a déjà fait ça. »
        </p>
        <p>
          Elle peut aussi raconter les deux autres feuilles, qu’elle a lues sans les recopier. L’une était une longue liste de pièces de machines, et l’autre un ordre de tuer ceux qui avaient lu cette liste, signé d’un certain Vaelion Sul. Avec cette copie, le groupe pourra trouver la ruine. Il lui manquera seulement les originaux pour prouver ce qu’il avance.
        </p>
        <p>
          S’rifa donne la feuille si le groupe lui promet de lui rendre un service plus tard, et elle insiste pour entendre cette promesse à voix haute. Notez cette dette, car elle viendra la réclamer au scénario 8, à la Cité impériale. Si les joueurs ne remarquent rien, si S’rifa leur en veut encore de s’être servis de Fenn comme appât, ou si elle n’est pas avec eux, ne vous inquiétez pas. La copie leur reviendra au scénario 3, à l’auberge du village.
        </p>
        <p>
          Quand le groupe a gardé le dossier jusqu’ici, il n’a pas besoin de cette copie. S’rifa hausse les épaules en voyant l’original et ne demande rien, puisqu’elle n’a plus rien à vendre.
        </p>
      </BookSection>

      <BookSection title="Le sentier de Puits-Maigre">
        <p>
          C’est la fin de la séance. Le soleil est levé et plus personne ne poursuit le groupe pour l’instant. Prenez dix minutes pour que tous les joueurs repartent avec la même histoire en tête, et qu’ils sachent pourquoi ils ne peuvent pas rester dans ce creux. Ils n’y ont ni eau ni nourriture, et le Thalmor enverra bientôt des hommes déguisés sur leurs traces.
        </p>
        <ALire>
          <p>
            Le soleil passe enfin par-dessus les falaises et vous réchauffe le dos. Devant vous, un sentier descend entre des collines jaunes et disparaît derrière une bosse de terrain. Une fumée mince monte de l’autre côté. Quelqu’un, là-bas, vient d’allumer un feu pour la journée.
          </p>
          <p>
            Vous vous levez l’un après l’autre. Vos vêtements ont séché sur vous et ils sont raides de boue. Vous avez faim, et vous vous apercevez que vous parlez de nouveau à voix normale.
          </p>
        </ALire>
        <p>
          Si S’rifa guide toujours le groupe, c’est elle qui résume la situation, parce qu’elle connaît le village et veut partir devant pour vérifier que la voie est libre.
        </p>
        <p>
          « Les elfes sont rentrés du côté de l’Empire, dit-elle. Ici, en plein jour, on les tuerait. Mais ils ne vont pas vous oublier. Vous les avez vus attaquer le fort, et ils ne peuvent pas vous laisser le raconter. Alors ils vont afficher votre description, et puis ils viendront vous chercher, habillés comme des gens ordinaires. »
        </p>
        <p>
          Elle renoue sa ceinture en regardant le sentier. « Donc on descend à Puits-Maigre. Là-bas, vous mangez, vous vous faites soigner et vous trouvez de quoi vous défendre. Et vous cherchez quelqu’un qui comprend ces papiers, parce qu’il faut bien savoir pourquoi on veut vous tuer. S’rifa pense que vous avez deux ou trois heures avant qu’ils arrivent. »
        </p>
        <p>
          « Et vous ? » peut demander un joueur. S’rifa montre le village du menton. « S’rifa passe devant. Si elle voit des soldats, elle revient vous le dire. Comptez jusqu’à mille avant de la suivre. Et trouvez-vous des noms, des noms bien ordinaires. On va vous demander qui vous êtes, et il ne faudra pas hésiter. » Les personnages la retrouveront à l’auberge du village, le Seau percé. Laissez aux joueurs le temps de choisir leurs faux noms avant de ranger les dés, car on leur demandera qui ils sont dès leur arrivée.
        </p>
        <p>
          Si S’rifa n’est pas là, ou si elle ne parle plus au groupe, donnez ce résumé à Fenn, qui rentre chez lui, ou bien à Ammar, qui connaît les méthodes du Thalmor. S’il n’y a personne, faites-le vous-même en rappelant ce que les personnages ont vu et entendu cette nuit. L’avis de recherche et les faux marchands ne sont connus que si quelqu’un a surpris la conversation de Larethil ou si Fenn l’a racontée. Si ce n’est pas le cas, ne donnez pas ces détails, même quand c’est S’rifa qui parle. Dites seulement que les elfes trouveront sûrement un moyen de les chercher en Lenclume sans se montrer.
        </p>
        <p>
          Voilà où ils en sont. Ils sont libres, dans un pays où le Thalmor doit se cacher, et ils savent qu’on veut les faire taire à cause d’un dossier. Il leur faut des soins, des armes et une explication. Le scénario 3 commence une petite heure plus tard, quand ils arrivent en haut de la rue de Puits-Maigre et qu’un guetteur les regarde approcher.
        </p>
      </BookSection>

      <BookSection title="Le prix d’une nuit de fuite">
        <p>
          Relisez cette liste avec les joueurs et gardez seulement les lignes qui correspondent à votre partie. La Distance, qui mesurait leur avance sur les soldats, se transforme en temps au village. Vous compterez ce temps sur une horloge, c’est-à-dire un cercle découpé en parts que nous appelons des crans. Chaque cran vaudra une demi-heure, et quand ils seront tous cochés, trois soldats du Thalmor déguisés en marchands entreront dans Puits-Maigre. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'La Distance est à 5 au lever du soleil.',
              change: 'Le Thalmor a perdu la trace du groupe et le cherche d’abord ailleurs. Les personnages ont trois heures au village, soit six crans.',
              quand: 'Scénario 3'
            },
            {
              fait: 'La Distance est à 3 ou 4.',
              change: 'Leurs traces descendent vers le village et les éclaireurs finiront par les suivre. Les personnages ont cinq crans.',
              quand: 'Scénario 3'
            },
            {
              fait: 'La Distance est à 1 ou 2, ou le groupe a été capturé.',
              change: 'Le Thalmor sait où il va et ses hommes déguisés sont presque en route. Les personnages ont quatre crans.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a ramené Fenn.',
              change: 'Le guetteur Keld, qui l’a vu grandir, laisse entrer les personnages, et leur premier test de Discours au village reçoit +2.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a abandonné Fenn, s’en est servi comme appât, ou a été capturé.',
              change: 'Le Thalmor a une description précise des évadés. Leurs portraits seront ressemblants sur l’avis de recherche, et les agents du Thalmor les reconnaîtront plus facilement en ville.',
              quand: 'Scénarios 3 et 4'
            },
            {
              fait: 'Le groupe a pris une cape elfique.',
              change: 'Le forgeron Hadring hait le Thalmor. Il l’accepte comme paiement pour donner une arme et une armure légère à chacun.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Le groupe a toujours le dossier.',
              change: 'Il possède les trois feuilles et le cachet de cire. Il peut trouver la ruine et prouver ce que prépare le Thalmor.',
              quand: 'Scénarios 3 et 4'
            },
            {
              fait: 'S’rifa a donné sa copie.',
              change: 'Le groupe peut trouver la ruine de l’acte II sans avoir le dossier. En échange, il doit un service à S’rifa, qui viendra le réclamer à la Cité impériale.',
              quand: 'Acte II et scénario 8'
            },
            {
              fait: 'Le groupe n’a ni le dossier ni la copie de S’rifa.',
              change: 'Il recevra cette copie à l’auberge du village, de la main de S’rifa ou de celle d’un homme à qui elle l’a vendue.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Ammar est arrivé au matin avec le groupe.',
              change: 'Une fois soigné, il expliquera d’où vient le dossier et donnera le nom de deux personnes à aller voir.',
              quand: 'Scénario 3'
            },
            {
              fait: 'Ammar a été repris par Larethil pendant la nuit.',
              change: 'Le groupe a son bâtonnet d’os, qui prouvera en ville, à la personne qui garde l’autre moitié, qu’il vient de sa part. Quelqu’un d’autre lui donnera le nom des deux personnes à aller voir.',
              quand: 'Scénarios 3 et 4'
            },
            {
              fait: 'Le groupe avait la lettre de Varo et il a été capturé.',
              change: 'La lettre est perdue, et avec elle le +2 qu’elle devait donner face au conseiller Daro ou à la légate Serena.',
              quand: 'Scénario 8'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
