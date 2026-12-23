import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont à Anvil, un port de la côte ouest de Cyrodiil. Ils viennent y chercher une grosse
          pierre d’éthérium, un cristal bleu chargé d’énergie, qui servira de cœur au vaisseau volant que leurs
          alliés sont en train de construire. Cette pierre est dans une caisse, enfermée dans l’entrepôt numéro
          7. Ils attendent depuis trois jours qu’on leur ouvre la porte.
        </p>
        <p>
          Le quatrième matin, la flotte du Domaine aldmeri, le pays des Hauts-Elfes, attaque la ville. C’est le
          début d’une nouvelle guerre contre l’Empire. Les personnages aident à défendre le port et comprennent
          peu à peu que cette bataille est une diversion, car le Thalmor, qui gouverne le Domaine, est venu
          voler la même pierre qu’eux.
        </p>
        <p>
          Au plus fort des combats, ils devront choisir entre empêcher ce vol et sauver quarante habitants
          enfermés dans un bâtiment en feu. Quoi qu’ils choisissent, ils repartiront avec la pierre, mais elle
          sera peut-être abîmée, et des gens seront peut-être morts.
        </p>
      </BookSection>

      <BookSection title="Le quatrième matin">
        <p>
          Le choix entre la pierre et les habitants est le moment le plus important de la séance, et tout le
          reste sert à le préparer. Pour qu’il soit difficile, il faut que les joueurs connaissent ces habitants
          par leur nom avant que le feu ne prenne. Ne passez donc pas trop vite sur la première partie, celle où
          il ne se passe presque rien.
        </p>
        <p>
          La même attaque a lieu au même moment sur la côte de Hauteroche, une autre province de l’Empire, au
          nord-ouest. Aucun renfort n’arrivera avant le soir.
        </p>
        <p>
          Voici comment le port est disposé, car vos joueurs vont beaucoup courir d’un endroit à l’autre. La mer
          est à l’ouest. Un long quai va du nord au sud. L’entrepôt numéro 7 se trouve à son extrémité nord. À
          son extrémité sud, il y a la halle aux filets, un grand hangar en bois, et juste après la porte du
          port, qui sépare le quai de la plage. En face du quai, une digue de pierre part de la plage, remonte
          vers le nord et ferme le bassin. Les bateaux passent entre le bout de la digue et le rivage, tout près
          de l’entrepôt : on appelle ce passage la passe. Derrière le quai, vers l’est, s’étendent les rues du
          quartier du port, puis les remparts de la ville. Des familles entières habitent dans ce quartier, en
          dehors des remparts.
        </p>
      </BookSection>

      <BookSection title="Trois jours à attendre">
        <p>
          Racontez rapidement les trois journées d’attente. L’entrepôt est gardé et il faut une autorisation
          pour l’ouvrir. Si le groupe a des papiers fournis par l’un de ses alliés du scénario 8, la légate Serena Aquilios ou le conseiller Daro par exemple, on lui promet d’ouvrir le quatrième jour, quand la confirmation arrivera de la capitale. S’il est venu sans allié et sous un faux nom, on refuse. Il lui reste à chercher un moyen d’entrer, et l’un d’eux est donné plus bas, dans « La dernière soirée ».
        </p>
        <p>
          C’est le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, le commandant du port, qui leur
          répond. C’est un homme épais d’une cinquantaine d’années, à la barbe grise et aux yeux rougis, qui
          dort trois heures par nuit. La capitale lui a ordonné de protéger cet entrepôt avant tout le reste,
          alors qu’il manque déjà de soldats pour protéger les habitants. On ne lui a pas dit pourquoi. Cela le
          met en colère contre tous ceux qui lui parlent de cette caisse.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> dirige l’escouade du port, une
          vingtaine de miliciens. C’est elle qui gardait la salle des casiers du fort Brisegrès, la prison dont
          les personnages se sont évadés au scénario 1. Elle leur avait alors demandé de l’aider à porter deux
          soldats blessés. Dès le premier soir, elle vient s’asseoir à leur table pour leur en donner des
          nouvelles. S’ils l’avaient aidée, les deux garçons sont vivants. S’ils avaient refusé, l’un des deux
          est mort sur la route, elle l’a enterré elle-même, et elle ne fera pas semblant de l’avoir oublié.
        </p>
        <p>
          Si Dalia est morte à l’acte I, donnez son rôle au caporal Tarn, un pêcheur engagé dans la milice
          depuis un mois, qui n’a jamais tiré l’épée ailleurs que dans la cour de la caserne.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> peut également reparaître. C’est le
          mercenaire que le Thalmor avait payé, au scénario 7, pour prendre leurs trouvailles aux personnages.
          S’il les a quittés en bons termes, il vient se battre à leurs côtés le jour de l’attaque, et
          l’escouade commencera la bataille avec 1 point de Moral de plus. Le Moral est un compteur qui mesure le courage des miliciens, et vous vous en servirez pendant l’assaut. S’il leur en veut, il travaille
          toujours pour le Thalmor, et c’est lui qui commandera la petite troupe chargée de voler la caisse. On
          pourra encore le convaincre de changer de camp en lui offrant mieux.
        </p>
        <p>
          Enfin, certains groupes ont perdu au scénario 7 leur fragment d’éthérium, le petit cristal trouvé dans
          la ruine de l’Airain creux, qui doit servir de clé une fois sur la lune. C’est le moment de le leur
          rendre. Le chef de la troupe qui vise l’entrepôt, quel qu’il soit, porte ce fragment autour du cou,
          dans un étui de plomb. Il s’en sert pour trouver la bonne caisse, car deux morceaux d’éthérium se
          mettent à vibrer quand ils sont proches l’un de l’autre.
        </p>

        <BookHeading>La dernière soirée</BookHeading>
        <p>
          Jouez la veille de l’attaque, au soir, à l’auberge où loge le groupe, à deux rues du quai. L’un des
          personnages aide les miliciens à empiler des sacs de sable, un autre perd aux dés contre eux.
          Faites-leur surtout rencontrer Odalie, une vieille femme qui répare les filets de tout le quartier et
          qui élève seule son petit-fils Nilo. Ce sont eux qui seront enfermés dans le bâtiment en feu le
          lendemain. Le garçon a sept ans, il vient d’apprendre à compter et il compte tout ce qu’il voit. Il
          s’est attaché au plus grand des personnages et ne le quitte plus.
        </p>
        <p>« Tu es déjà monté sur un bateau de guerre ? » demande Nilo.</p>
        <p>« Laisse-les manger », dit Odalie.</p>
        <p>« Mais il a dit qu’il me raconterait comment il s’est échappé de la prison. Hier, il l’a dit. »</p>
        <p>
          « Eh bien, il te racontera demain. Demain, tu te lèves tôt avec moi pour réparer les filets, alors tu
          montes te coucher. »
        </p>
        <p>
          Le personnage n’a peut-être jamais rien promis à Nilo. Demandez au joueur s’il lui raconte l’évasion
          maintenant ou s’il laisse Odalie remettre cela au lendemain.
        </p>
        <p>
          Plus tard, le capitaine Olvar étale une carte sur un tonneau et demande sincèrement au groupe ce qu’il
          pense de ses défenses. Il y a deux points faibles. La porte du port a deux battants, et l’un d’eux ne
          se ferme plus, parce qu’une charrette de sel est coincée devant et que personne n’arrive à la
          déplacer. Quant à la digue, elle est presque sans surveillance. Si un joueur lui donne un bon conseil
          sur l’un de ces points, Olvar le suit et l’escouade gagnera 1 point de Moral pour la bataille.
        </p>
        <p>
          Si les joueurs n’ont pas envie d’attendre l’autorisation, ils peuvent entrer dans l’entrepôt cette
          nuit-là, avec un test de Crochetage DD 14. Ils reconnaissent la bonne caisse sans difficulté, parce
          que les clous du bâtiment vibrent quand on approche d’elle. Ils ont alors la pierre avant tout le
          monde. Le lendemain, le Thalmor trouvera l’entrepôt vide et prendra les habitants en otage pour la
          récupérer. Cette variante est expliquée plus loin, dans « La halle aux filets ».
        </p>
      </BookSection>

      <BookSection title="La brume se lève">
        <ALire>
          <p>
            Vous avez pris vos habitudes ici. Le pain arrive avant l’aube, on descend le manger sur les marches, et
            la vieille Odalie travaille déjà à ses filets, une couverture sur les genoux. La mer est plate ce matin.
            Il y a une brume épaisse à la sortie du port, d’un blanc presque rose, et Nilo compte les bateaux de
            pêche à mesure qu’ils en sortent. Onze. Douze. Il attend un peu, puis il reprend.
          </p>
          <p>
            À vingt, vous vous dites qu’il y a beaucoup de pêcheurs aujourd’hui. À vingt-cinq, vous levez la tête.
            Les voiles sont trop hautes, et elles avancent toutes à la même allure. Odalie s’est arrêtée de coudre.
            Elle regarde la mer un long moment, puis elle pose son aiguille et dit à l’enfant de rentrer. Il répond
            qu’il n’a pas fini. Derrière vous, dans la ville, une cloche se met à sonner.
          </p>
        </ALire>
        <p>
          Personne ne vient négocier. Pendant que les miliciens courent prendre leur poste, une voix d’homme se
          fait entendre partout à la fois. Elle sort de l’eau, celle des seaux, des casseroles et même du
          bénitier de la chapelle de Dibella, la déesse de la beauté, si bien que toute la ville l’entend. C’est
          un sort, lancé depuis l’un des navires. La voix est calme, à peine plus forte qu’une conversation.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. Mes soldats
          auront pris votre port avant midi. Je vous demande de rester chez vous et de ne pas vous battre. Ceux
          qui le feront seront encore en vie ce soir, je vous en donne ma parole. Le ciel n’attend pas les
          empires. »
        </p>
        <p>
          Vaelion Sul est un archimage du Thalmor, et c’est le grand adversaire de la campagne. Les personnages
          ont pu lire son nom au bas d’un ordre, dans le dossier secret du scénario 1. Sa dernière phrase, « Le
          ciel n’attend pas les empires », figurait aussi au scénario 7, dans l’ordre écrit que le mercenaire Cassian avait reçu et qui commandait de tuer les témoins. Si
          les joueurs ne font pas le lien, dites-le-leur.
        </p>
        <p>
          Autour d’eux, une centaine de miliciens baissent les yeux. Ce sont des boulangers et des marins. On
          vient de leur promettre la vie sauve s’ils rentrent chez eux, et plusieurs en ont très envie. Un
          personnage peut prendre la parole pour les retenir, avec un test de Discours DD 13. S’il réussit,
          l’escouade gagne 1 point de Moral. S’il échoue, une dizaine d’hommes s’en vont et elle en perd 1.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, l’assistant de la légate Serena, est arrivé dans la
          nuit avec des messages de la capitale. Il confirme que les ports de Hauteroche sont attaqués eux
          aussi, et qu’aucun renfort n’arrivera avant le soir.
        </p>
      </BookSection>

      <BookSection title="Tenir deux heures">
        <p>
          La flotte débarque ses soldats sur la plage, au sud. Pour entrer dans le port, ils doivent passer par
          la porte du port. Olvar a besoin de deux heures pour faire sortir les familles du quartier et les
          mettre à l’abri derrière les remparts de la ville. Il faut donc tenir cette porte pendant deux heures.
          Il l’explique en marchant, avec Dalia ou Tarn à côté de lui.
        </p>
        <p>« Il me faut quelqu’un à la porte avec l’escouade, dit-il. Et il faut que ces balistes s’arrêtent. »</p>
        <p>« Quelles balistes, mon capitaine ? »</p>
        <p>
          « Celles que les elfes viennent d’installer sur notre digue. Trois machines, qui lancent des traits
          gros comme des troncs. Elles visent la porte. Quand elles seront réglées, on ne tiendra plus rien ici.
          »
        </p>
        <p>« On n’a personne à envoyer là-bas. »</p>
        <p>
          « Je sais bien que je n’ai personne. » Il se tourne vers les personnages. « Vous n’êtes pas à moi, je ne
          peux pas vous donner d’ordre. Vous voulez faire quoi ? »
        </p>
        <p>
          Le groupe a donc le choix entre deux missions, défendre la porte avec l’escouade ou aller saboter les
          balistes sur la digue. S’il est nombreux, il peut se séparer et tenter les deux, avec moins de monde à
          chaque endroit. Dans ce cas, passez d’une équipe à l’autre après chaque vague d’assaut, cela donne un
          très bon rythme.
        </p>

        <BookHeading>À la porte du port</BookHeading>
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral mesure combien de temps les miliciens tiendront avant de s’enfuir. L’escouade commence avec
            5 points. Ajoutez 1 si Cassian se bat avec elle, 1 si Olvar a reçu un bon conseil la veille et 1 si
            un personnage a bien répondu à la voix de Vaelion. Retirez 1 si cette réponse a échoué.
          </p>
          <p>
            L’ennemi attaque trois fois. Chaque attaque, qu’on appelle une vague, pose deux problèmes en même
            temps, décrits plus bas. Pour chaque problème, un personnage agit et un autre peut l’Aider (+2).
            C’est un test DD 14, avec la compétence qui correspond à ce que le joueur décrit. Après ces trois
            vagues vient un vrai combat.
          </p>
          <p>
            Si le test est raté de 1 à 4 points, le problème est réglé, mais le joueur choisit entre encaisser
            1d6 dégâts et faire perdre 1 point de Moral à l’escouade. S’il est raté de plus, l’escouade perd 1
            point de Moral. Si personne ne s’occupe d’un problème, elle en perd 2. À 0, les miliciens
            abandonnent la porte et se replient vers la chapelle, derrière les remparts.
          </p>
        </RuleBox>
        <p>
          À la première vague, des soldats avancent avec un bélier pour enfoncer la porte, protégés par des
          boucliers alignés. C’est le premier problème. Le second est un milicien de seize ans qui jette sa
          pique et s’enfuit. Si personne ne le retient ou ne le rassure, ses voisins vont le suivre. Les joueurs
          s’occuperont sans doute du bélier et oublieront le garçon, alors rappelez-leur qu’il est là.
        </p>
        <p>
          La deuxième vague arrive un quart d’heure plus tard. Un mage lance des éclairs qui sautent d’un
          bouclier à l’autre et blessent toute la rangée. Au même moment, la charrette de sel coincée dans la
          porte prend feu, et la fumée aveugle les défenseurs, qui ne distinguent plus leurs amis de leurs
          ennemis.
        </p>
        <p>
          À la troisième vague, des soldats grimpent sur les toits pour contourner la porte. Pendant ce temps,
          une milicienne blessée est restée du côté de la plage, au milieu des ennemis, et elle appelle ses
          camarades par leur prénom pour qu’ils viennent la chercher.
        </p>
        <p>
          Enfin, un officier attaque en personne avec deux soldats. Jouez cette fois un combat complet, avec les
          profils donnés plus bas. S’ils sont repoussés, l’ennemi recule et la porte a tenu.
        </p>

        <BookHeading>Sur la digue</BookHeading>
        <p>
          La digue est une longue bande de pierre glissante, entourée d’eau. Les trois balistes sont alignées
          dessus, à une trentaine de pas l’une de l’autre, chacune servie par quelques soldats. On
          peut s’en approcher de deux façons sans être vu. À pied, on longe la digue par le côté du large, sur
          un banc d’algues que la marée basse vient de découvrir. En bateau, on traverse le bassin depuis le
          quai, couché au fond d’une barque de pêche, sous une bâche. C’est dans les deux cas un test de groupe
          de Furtivité DD 13.
        </p>
        <p>
          Il faut ensuite mettre les balistes hors d’état une par une, avec un test DD 14 pour chacune. On peut
          retirer discrètement la goupille qui tient le mécanisme (Crochetage) ou trancher le gros câble tendu
          (Athlétisme). On peut aussi mettre le feu aux réserves d’huile et de munitions avec la Destruction.
          Cela détruit deux balistes d’un seul coup, mais tout le monde le voit et l’alerte est donnée aussitôt.
        </p>
        <p>
          L’alerte est donnée de toute façon au deuxième test raté. Trois soldats et un mage de bataille
          accourent alors depuis la plage. Les personnages doivent choisir entre plonger dans l’eau pour
          s’enfuir et se battre afin d’atteindre la dernière machine.
        </p>
        <p>
          Voyez ensuite ce que cela change à la porte. Si tout le groupe est parti sur la digue, c’est Dalia ou Tarn qui défend la porte, et vous ne jouez pas les vagues d’assaut. La porte tient dès qu’une baliste au moins est détruite. Si les trois fonctionnent encore, la porte et les quais sont perdus. </p>
        <p>
          Si le groupe s’est séparé, l’équipe de la porte joue les trois vagues, puis l’escouade perd 1 point de
          Moral pour chaque baliste encore en état. Si personne n’est allé sur la digue, ne retirez rien. Les
          balistes tirent, mais la difficulté des vagues en tient déjà compte.
        </p>
      </BookSection>

      <BookSection title="La halle aux filets">
        <p>
          Voici la scène que tout le reste prépare. Lancez-la à la porte juste après la troisième vague, avant que l’officier n’attaque, ou sur la digue quand le sort des balistes est réglé. On voit tout le port des deux endroits, et de la digue on revient au quai en barque. L’officier attaquera ensuite ceux qui sont restés à la porte. S’il n’y a plus personne, Dalia ou Tarn le repousse, et vous passez ce combat. Cinq hommes du Thalmor
          débarquent d’une chaloupe à l’extrémité nord du quai. Ils ne s’occupent pas du tout de la bataille.
          Ils marchent tranquillement jusqu’à l’entrepôt numéro 7 et en forcent la porte. Ils viennent prendre
          la pierre d’éthérium.
        </p>
        <p>
          Leur chef est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, l’officier du Thalmor
          qui recherchait déjà les personnages en ville à l’acte II. Si Cassian en veut au groupe, c’est lui qui
          commande à la place de Syllandil. Si l’inquisiteur est mort, prenez un simple officier. Au même
          moment, la halle aux filets, à l’autre extrémité du quai, prend feu. Si vos joueurs sont sur la digue,
          dites que la chaleur leur vient avec le vent, par-dessus l’eau du bassin.
        </p>
        <ALire>
          <p>
            Vous les suivez des yeux quand une chaleur vous arrive dans le dos. La halle aux filets brûle. C’est un
            grand bâtiment de bois, plein de corde et de goudron jusqu’au plafond, et les flammes montent déjà le
            long du pignon. Les familles qui n’ont pas eu le temps d’atteindre les remparts s’y sont réfugiées tout
            à l’heure. Vous avez vu Odalie y entrer en tenant Nilo par la manche.
          </p>
          <p>
            La porte bouge un peu, puis plus du tout. Quelque chose est tombé derrière. On entend frapper contre le
            bois avec les poings, à beaucoup d’endroits en même temps. À l’autre bout du quai, les hommes du Thalmor
            sortent une caisse de l’entrepôt. Ils la portent à quatre, avec précaution, vers une chaloupe.
          </p>
        </ALire>
        <p>
          Les joueurs comprennent qu’ils n’auront pas le temps d’aller aux deux endroits. La caisse part vers le
          nord, les gens brûlent au sud, et il y a tout le quai entre les deux. Laissez-les discuter une minute,
          puis demandez-leur ce qu’ils font.
        </p>
        <p>
          S’ils courent à l’entrepôt, ils affrontent quatre soldats et leur chef dans un combat court, et
          récupèrent la caisse intacte. Pendant ce temps, Olvar envoie ses derniers hommes à la halle. Ils ne
          peuvent en sortir qu’une vingtaine de personnes sur quarante. Nilo est sauvé, mais sa grand-mère
          Odalie meurt dans l’incendie. Ne reprochez rien aux joueurs, ils avaient de bonnes raisons. Montrez
          seulement l’enfant, qui demande à tous ceux qui passent s’ils ont vu sa grand-mère, et qui finit par
          le demander au personnage qu’il aime bien.
        </p>
        <p>
          S’ils vont ouvrir la halle, il faut dégager la poutre tombée derrière la porte, avec un test
          d’Athlétisme ou d’Altération DD 15. En cas de réussite, les quarante personnes sortent vivantes. En
          cas d’échec, presque toutes sortent.
        </p>
        <p>
          Pendant ce temps, les hommes du Thalmor ont chargé la caisse sur leur chaloupe et rament vers la
          passe, la sortie du port. Les personnages ont tout juste le temps de couler la chaloupe, avec une
          flèche, un sort ou en plongeant sous la coque (DD 14). La caisse tombe au fond et on la repêche dans
          la soirée. Mais le choc a fêlé la pierre d’éthérium, et le vaisseau partira avec une avarie. C’est un
          défaut qui le rend moins solide, et que vous compterez au scénario 11.
        </p>
        <p>
          Ils peuvent aussi se séparer en deux équipes, une pour la caisse et une pour la halle. Personne ne
          pourra Aider quelqu’un de l’autre équipe, et chacune affronte seule sa part du danger. C’est risqué,
          et c’est souvent ce que les joueurs choisissent.
        </p>
        <p>
          La scène est différente si le groupe a déjà volé la pierre pendant la nuit. Le chef des hommes du
          Thalmor trouve l’entrepôt vide. Il devine qui l’a prise, fait bloquer de l’extérieur la porte de la
          halle en feu et propose un échange aux personnages : la pierre contre la vie des quarante habitants. «
          Je n’ai aucun intérêt à les tuer, dit-il. Au contraire. Vivants, ils raconteront que l’Empire nous a
          cédé. Donnez-moi la pierre et mes hommes ouvrent cette porte. Mais décidez-vous, s’il vous plaît, le
          toit ne tiendra plus longtemps. »
        </p>
        <p>
          Il dit la vérité. Si les personnages acceptent, il fait sortir tout le monde et repart en chaloupe
          avec la pierre. Ils peuvent encore essayer de couler l’embarcation, comme plus haut. S’ils refusent,
          ils doivent se battre contre ses hommes devant la halle, puis ouvrir la porte eux-mêmes, avec le même
          test que plus haut.
        </p>
        <p>
          Pensez enfin au fragment de l’Airain creux, le petit cristal qui sert de clé. Si le groupe l’avait
          perdu au scénario 7, il doit absolument le récupérer aujourd’hui, sinon il ne pourra rien faire sur la
          lune. S’il se bat à l’entrepôt, il le prend au chef de la troupe, ou bien celui-ci le laisse tomber en
          s’enfuyant. S’il a choisi la halle, le fragment coule avec la chaloupe et on le repêche avec la
          caisse.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Retenir les miliciens après le discours de Vaelion',
            competence: 'Discours',
            dd: 13,
            reussite: 'Les hommes restent. L’escouade gagne 1 point de Moral, et on répétera longtemps cette réponse dans les tavernes du port.',
            echec: 'Un milicien rit nerveusement, puis une dizaine d’hommes rentrent chez eux. L’escouade perd 1 point de Moral.'
          },
          {
            situation: 'Gagner la digue sans être vus',
            competence: 'Furtivité, test de groupe',
            dd: 13,
            reussite: 'Les soldats qui manœuvrent les balistes regardent la bataille et tournent le dos au groupe. Le premier test sur une baliste gagne +2.',
            echec: 'Un guetteur approche. Il faut le neutraliser tout de suite, sans bruit, sinon il donne l’alerte.'
          },
          {
            situation: 'Neutraliser une baliste',
            competence: 'Crochetage ou Athlétisme',
            dd: 14,
            reussite: 'La machine ne tire plus, et les soldats croient à une panne.',
            echec: 'La machine tient bon et claque avec un bruit de tonnerre. Au deuxième échec, l’alerte est donnée.'
          },
          {
            situation: 'Ouvrir la halle en feu',
            competence: 'Athlétisme ou Altération',
            dd: 15,
            reussite: 'Les quarante civils sortent. Odalie porte Nilo dans ses bras et ne veut le confier à personne.',
            echec: 'Le toit commence à s’effondrer. Presque tous sortent, mais quelques-uns restent à l’intérieur, et le personnage subit 1d8 dégâts en tenant la porte ouverte.'
          },
          {
            situation: 'Couler la chaloupe avant qu’elle quitte le port',
            competence: 'Archerie, Destruction ou Athlétisme',
            dd: 14,
            reussite: 'La caisse sombre près du quai, facile à repêcher.',
            echec: 'Elle coule au large. Il faut toute la nuit pour la retrouver, et une patrouille ennemie voit les personnages de près.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et se cache derrière la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Se retire à la moitié de sa Santé. Syllandil et Cassian ont ce profil quand ils dirigent la troupe.' }
        ]}
      />

      <BookSection title="La pluie, vers midi">
        <p>
          Vers midi, l’orage qui menaçait depuis l’aube éclate et la flotte ennemie s’éloigne. La porte du port
          a tenu si le Moral de l’escouade est resté au-dessus de 0. Elle a tenu également si tout le groupe est
          parti sur la digue et y a détruit au moins une baliste. Sinon, l’ennemi occupe les quais et la ville
          se bat derrière ses remparts. Dans les deux cas, la route de l’est reste ouverte et les personnages
          peuvent rentrer au bastion, la forteresse où l’on construit leur vaisseau.
        </p>
        <p>
          Dans la sacoche d’un officier mort, ils trouvent les ordres du Thalmor, une « liste de récupération ».
          On demande à cet officier de rapporter de l’éthérium, des tablettes dwemers et des savants, vivants de
          préférence. La prise d’Anvil est indiquée comme un simple moyen de détourner l’attention. Une ligne
          explique même à quoi sert toute la guerre : « Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor. »
          Autrement dit, le Thalmor veut que l’Empire soit trop occupé à se battre pour remarquer la machine
          géante qu’il finit d’assembler chez lui. Les joueurs découvriront cette machine au scénario suivant.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande les troupes
          impériales de la région, arrive le soir, trempée, avec les renforts qu’on n’attendait plus. Si le
          groupe a refusé de s’allier avec elle au scénario 8, elle a dans sa poche un ordre d’arrestation
          contre lui. Mais elle demande d’abord à lire la liste trouvée sur l’officier. Elle s’assoit sur une
          caisse et la lit jusqu’au bout.
        </p>
        <p>« Combien d’hommes avez-vous perdus, capitaine ? »</p>
        <p>« Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini. »</p>
        <p>
          « Ils ont envoyé trois mille soldats, et ils venaient pour une seule caisse. » Elle replie la feuille
          et la rend au groupe. « Partez ce soir avec votre pierre. Demain matin, on m’ordonnera sans doute de
          vous la reprendre, et je préférerais ne pas avoir à le faire. »
        </p>
        <p>
          Si Olvar est mort, c’est Dalia ou Tarn qui répond à Serena, sans arriver à dire le chiffre. S’il est
          vivant, il signe aux personnages, avant leur départ, un ordre de mission de la Légion. Ce papier leur
          ouvrira les bâtiments militaires et leur évitera beaucoup de questions sur la route.
        </p>
        <p>
          Notez ce que le groupe emporte. Il a la pierre qui servira de cœur au vaisseau. Si elle est fêlée,
          comptez une avarie. Il a aussi récupéré le fragment de l’Airain creux, s’il l’avait perdu.
        </p>
        <p>
          Notez également ce qu’il laisse derrière lui. S’il a sauvé les gens de la halle, le quartier lui est
          reconnaissant. S’il a choisi la caisse, beaucoup lui en veulent. Enfin, des soldats du Thalmor ont vu
          les visages des personnages, et leurs portraits circulent désormais dans toute l’armée ennemie.
        </p>
        <p>
          Il peut arriver que tout le groupe tombe au combat. La partie n’est pas finie pour autant. Les
          personnages se réveillent prisonniers dans la cale d’un navire ennemi, que l’orage a jeté sur la côte.
          La pierre et le fragment se trouvent à bord, et ils peuvent encore s’enfuir avec. Il leur en coûte une
          avarie pour le vaisseau, parce que la pierre s’est fêlée dans le naufrage, et une partie de leur
          équipement.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
