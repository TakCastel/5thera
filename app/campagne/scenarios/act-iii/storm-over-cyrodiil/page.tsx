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

export const metadata: Metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à Anvil, un port de la côte ouest de l’Empire. Ils viennent y chercher une grosse
          pierre d’éthérium, un cristal bleu chargé d’énergie, parce que leurs alliés construisent un vaisseau volant et
          que ce vaisseau ne peut pas décoller sans elle. La pierre est enfermée dans l’entrepôt numéro 7, et on leur
          demande d’attendre trois jours avant de leur ouvrir la porte.
        </p>
        <p>
          Le matin du quatrième jour, la flotte du Domaine aldmeri, le pays des Hauts-Elfes, attaque la ville. Les
          personnages peuvent aider les miliciens à tenir le port pendant que les familles se mettent à l’abri. Mais le
          Thalmor, qui gouverne le Domaine, profite aussi de la bataille pour envoyer quelques hommes voler la pierre.
        </p>
        <p>
          Au plus fort des combats, quarante habitants se retrouvent coincés dans un bâtiment en feu au moment même où
          la pierre s’en va vers la mer. Tout le scénario mène à ce choix : sauver les gens ou sauver la pierre. Quoi
          que le groupe décide, il repartira avec elle. En revanche, elle sera peut-être abîmée, et il y aura peut-être
          des morts qu’il connaissait par leur nom.
        </p>
      </BookSection>

      <BookSection title="Un port au bord de la guerre">
        <p>
          Commençons par la pierre, car c’est elle qui attire tout le monde ici. Elle appartenait au Thalmor, qui
          l’envoyait à Alinor, sa capitale, avec de faux papiers. Le mois dernier, la douane d’Anvil a saisi la caisse
          sans savoir ce qu’elle contenait. Au scénario 8, les personnages en ont retrouvé la trace dans les registres
          impériaux. Un greffier du palais avait vendu la même page au Thalmor, qui sait donc maintenant dans quel
          entrepôt elle se trouve.
        </p>
        <p>
          Voici ce que vous êtes seul à savoir. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, le grand
          adversaire de la campagne, possède lui aussi un navire capable d’aller jusqu’à Masser, la grande lune rouge. Il
          voulait cette pierre pour le faire voler. S’il ne l’a pas, il devra porter son navire avec sa propre magie, ce qui
          l’épuisera. Les joueurs le découvriront au scénario 11 ou au scénario 13.
        </p>
        <p>
          Il a une seconde raison d’attaquer. Sur la côte d’Alinor, ses ouvriers finissent d’assembler une machine de
          guerre géante, et il veut que l’Empire regarde ailleurs pendant ce temps. Trois jours avant l’attaque d’Anvil,
          sa flotte frappe donc les ports de Hauteroche, une province du nord-ouest. La moitié de la Légion, l’armée de
          l’Empire, part les secourir, si bien qu’Anvil devra se défendre presque seule.
        </p>
        <p>
          Prenez maintenant une minute pour repérer les lieux, parce que vos joueurs vont beaucoup courir de l’un à
          l’autre. La mer est à l’ouest. Un quai de deux cents pas suit le rivage du nord au sud. L’entrepôt numéro 7
          est tout au nord du quai. La halle aux filets, un grand hangar en bois, est tout au sud, et juste après elle
          se dresse la porte du port, qui sépare le quai de la plage.
        </p>
        <p>
          En face du quai, une digue de pierre part de la plage, remonte vers le nord et ferme le bassin où sont amarrés
          les bateaux de pêche. Pour gagner la mer, un bateau doit passer entre le bout de la digue et le rivage, tout
          près de l’entrepôt. On appelle ce passage la passe. De l’autre côté du quai, vers l’est, s’étendent les
          ruelles du quartier du port, puis les remparts de la ville. Des familles entières vivent dans ce quartier, du
          mauvais côté des remparts.
        </p>
        <p>
          Pour défendre tout cela, le port dispose de cinquante légionnaires et d’une centaine de miliciens,
          c’est-à-dire des boulangers et des marins à qui l’on a donné une pique. Vingt de ces miliciens forment
          l’escouade de la porte. Ce sont eux que les personnages auront à leurs côtés.
        </p>
      </BookSection>

      <BookSection title="Trois jours devant l’entrepôt numéro 7">
        <p>
          Le groupe arrive à Anvil après huit jours de route depuis la Cité impériale. Racontez rapidement ses trois
          journées d’attente, puis jouez pour de bon la dernière soirée. Il ne s’y passe presque rien de grave, et vous
          serez tenté d’aller plus vite. Gardez pourtant ce moment, car le choix du lendemain n’aura de poids que si les
          joueurs connaissent les gens du quartier.
        </p>

        <BookHeading>Le refus du capitaine Olvar</BookHeading>
        <p>
          Pour voir la caisse, il faut s’adresser au <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, le
          commandant du port. C’est un homme épais d’une cinquantaine d’années, à la barbe grise, qui porte un manteau de
          pêcheur par-dessus sa cuirasse. Il a les yeux rouges parce qu’il dort trois heures par nuit. La semaine dernière,
          la légate Serena Aquilios, la générale dont il reçoit ses ordres, lui a commandé de protéger l’entrepôt numéro 7 avant tout le reste. Elle n’a pas osé
          écrire pourquoi. Or il manque déjà d’hommes pour protéger les habitants, alors la moindre question sur cette
          caisse le met en colère.
        </p>
        <p>
          « J’ai trois cents familles dans ce quartier et on me fait garder une boîte, dit-il. Je ne sais pas ce qu’il y
          a dedans. Si vous le savez, ne me le dites pas, je serais capable de la jeter à l’eau. L’assistant de la
          légate arrive dans trois jours avec l’ordre de l’ouvrir. Vous verrez ça avec lui. »
        </p>
        <p>
          Demandez aux joueurs quel papier ils lui montrent, car il dépend de l’allié qu’ils ont choisi au scénario 8.
          La légate Serena leur a signé un laissez-passer de la Légion. Le conseiller Daro leur a remis un ordre scellé,
          et la magistère Calara une réquisition du Synode, la grande assemblée de mages. L’envoyé Vedran a rédigé une
          réclamation au nom de Morrowind, le pays des Elfes noirs, et Olvar est très embarrassé de recevoir la plainte
          d’un pays étranger. L’espionne Silene leur a fabriqué un faux ordre très bien imité. Dans tous ces cas, le capitaine range le papier et leur promet la caisse pour le quatrième matin. Depuis la saisie, il n’a le droit d’accepter aucun papier officiel, vrai ou faux, avant que l’assistant de Serena soit venu le confirmer.
        </p>
        <p>
          Si les personnages ont refusé tous les alliés, ils sont ici sous un faux nom et sans papiers. Olvar leur
          répond que la caisse partira vers la capitale le quatrième matin et que cela ne les regarde pas. Ils devront
          donc la voler avant, comme l’explique « Cambriolage par une nuit sans lune », ou profiter du désordre de l’attaque
          pour vider l’entrepôt.
        </p>
        <p>
          Le Thalmor a des yeux sur le port, et il apprend lui aussi que l’entrepôt s’ouvrira ce jour-là. Sa flotte
          était prête depuis des semaines et n’attendait qu’une date. Il choisit le quatrième matin, parce qu’après
          l’ouverture la caisse aura quitté l’entrepôt et qu’il ne saura plus où la chercher.
        </p>

        <BookHeading>Vieilles connaissances sur les quais</BookHeading>
        <p>
          Dès le premier soir, la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> vient s’asseoir à la table
          du groupe. Les personnages l’ont peut-être croisée au scénario 1 : elle gardait la salle des casiers du fort
          Brisegrès, la prison dont ils se sont évadés, et elle cherchait de l’aide pour porter deux soldats blessés. Après
          la chute du fort, la Légion l’a envoyée ici avec les autres survivants. C’est elle qui commande l’escouade de la
          porte.
        </p>
        <p>
          Elle leur donne des nouvelles de ses deux blessés. S’ils l’avaient aidée, les deux garçons sont vivants, et
          l’un d’eux vient d’avoir une fille. S’ils avaient refusé, l’un des deux est mort sur la route. Elle l’a
          enterré elle-même et elle ne fera pas semblant de l’avoir oublié. S’ils n’étaient jamais passés par les
          casiers, elle les reconnaît quand même, parce qu’elle tenait le registre des prisonniers. Dans ce cas aussi,
          elle a perdu l’un de ses hommes, et elle leur demande simplement comment ils ont réussi à sortir.
        </p>
        <p>
          Si Dalia est morte pendant l’acte I, confiez son rôle au caporal Tarn dans tout le scénario. C’est un pêcheur
          engagé dans la milice depuis un mois, qui n’a jamais tiré l’épée ailleurs que dans la cour de la caserne.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> peut lui aussi reparaître. Au scénario 7, ce capitaine
          mercenaire les attendait à la sortie de la ruine de l’Airain creux, payé par le Thalmor pour leur prendre leurs
          trouvailles. Il avait aussi l’ordre de tuer tous les témoins, et il a désobéi. Le Thalmor l’a appris et le
          recherche. Son camp dépend de la façon dont le groupe l’a traité.
        </p>
        <p>
          Si le groupe l’a convaincu d’abandonner son contrat, l’a épargné après l’avoir battu ou l’a engagé au relais, il est à l’auberge. Il y est aussi si ses compagnons avaient refusé de se battre en découvrant son ordre, car ils lui ont pardonné depuis. Il cherche un bateau pour mettre à l’abri Tomas et Linneve, l’archer et la mage de sa compagnie. Si l’un des deux est mort au scénario 7, il ne parle que de l’autre. Il demande aux personnages de leur trouver plutôt une place au bastion, la forteresse où se
          construit leur vaisseau. S’ils lui devaient un service depuis le scénario 7, c’est celui-là qu’il réclame.
          S’ils acceptent, il se battra avec l’escouade de la porte le jour de l’attaque, et la présence d’un vrai
          soldat donnera du courage aux miliciens. S’ils refusent, il embarque ses gens dans la nuit et on ne le revoit
          plus.
        </p>
        <p>
          Si le groupe l’a humilié au scénario 7, il est retourné auprès du Thalmor et vous ne le montrez pas encore.
          L’inquisiteur Syllandil, son ancien employeur au Thalmor, lui a promis d’oublier sa désobéissance s’il
          rapporte la caisse. S’il échoue, on le pendra avec Tomas et Linneve. Il commandera donc les voleurs de la
          pierre. Enfin, Cassian n’est pas à Anvil s’il est mort, si les personnages ne l’ont jamais rencontré, ou s’il est reparti avec ce qu’il voulait sans dette ni rancune.
        </p>

        <BookHeading>L’histoire promise à Nilo</BookHeading>
        <p>
          Jouez maintenant la dernière soirée, la veille de l’attaque. Le groupe loge dans une auberge du quartier, à
          deux rues du quai, et la moitié du port y dîne. Demandez à chaque joueur ce que fait son personnage. L’un peut
          aider les miliciens à empiler des sacs de sable devant la porte du port, un autre peut perdre aux dés contre
          eux.
        </p>
        <p>
          Présentez-leur alors Odalie, une vieille femme qui répare les filets de tout le quartier, et son petit-fils
          Nilo, qu’elle élève seule. Ce sont eux qui seront enfermés dans la halle en feu le lendemain. Le garçon a sept
          ans. Il vient d’apprendre à compter et il compte tout ce qu’il voit. Depuis trois jours, il suit partout le
          plus grand des personnages, et ce soir il s’est installé sur le banc à côté de lui pour lui réclamer une
          histoire.
        </p>
        <p>
          « Hier, tu as dit que tu me raconterais comment tu t’es échappé de la prison », dit Nilo.
        </p>
        <p>« Laisse-le manger », dit Odalie.</p>
        <p>« Mais il l’a dit. Il y avait combien de gardes ? »</p>
        <p>
          « Il te le racontera demain. Demain, tu te lèves tôt pour m’aider avec les filets, alors tu montes te coucher.
          »
        </p>
        <p>
          Demandez au joueur ce que fait son personnage. S’il commence l’histoire, laissez-le raconter quelques minutes
          l’évasion du scénario 1 à sa façon. Nilo s’endort avant la fin et il en réclamera la suite. S’il la remet au
          lendemain, l’enfant lui fait promettre.
        </p>

        <BookHeading>Une carte sur un tonneau</BookHeading>
        <p>
          Plus tard dans la soirée, le capitaine Olvar étale un plan du port sur un tonneau. Il ne croit pas aux
          promesses de paix des Hauts-Elfes, et des pêcheurs ont aperçu des voiles au large. Comme les personnages se
          sont déjà battus contre le Thalmor, il leur demande sincèrement ce qu’ils pensent de ses défenses.
        </p>
        <p>
          Il y a deux points faibles à trouver. D’abord, l’un des deux battants de la porte du port ne se ferme plus,
          parce qu’une charrette de sel s’est coincée devant et que personne n’arrive à la déplacer. Ensuite, la digue
          est presque sans surveillance, alors qu’un ennemi installé là-bas pourrait tirer sur tout le quai.
        </p>
        <p>
          Si un joueur propose quelque chose d’utile sur l’un de ces points, Olvar le fait dans la nuit. Il utilise les
          sacs de sel de la charrette pour monter une vraie barricade, ou il envoie quelques guetteurs sur la digue. Ces
          hommes ne pourront pas arrêter l’ennemi, mais ils allumeront un feu à temps pour que chacun soit à son poste.
          Dans les deux cas, l’escouade commencera la bataille mieux préparée et gagnera 1 point de Moral. Le Moral est
          le compteur qui mesure son courage, et vous le découvrirez au moment de l’assaut.
        </p>

        <BookHeading>Cambriolage par une nuit sans lune</BookHeading>
        <p>
          Certains groupes n’auront pas envie d’attendre l’autorisation, et ceux qui n’ont pas de papiers n’ont guère
          d’autre solution. Ils peuvent entrer dans l’entrepôt cette nuit-là. Deux légionnaires en font le tour, et il
          suffit de crocheter la serrure pendant qu’ils passent derrière (Crochetage DD 14). À l’intérieur, on trouve la
          bonne caisse sans la chercher, parce que les clous des planches se mettent à vibrer quand on s’approche
          d’elle. La pierre est grosse comme un tonnelet et il faut être deux pour la porter.
        </p>
        <p>
          Si le test est raté de 1 à 4 points, ils ont la pierre, mais la serrure est forcée et Olvar saura au matin
          qu’on l’a volé. L’attaque ne lui laissera pas le temps de chercher les coupables. S’il est raté de plus, les gardes donnent l’alerte et la caisse reste où elle est. Les personnages ont le temps de s’enfuir sans être reconnus, et Olvar double la garde pour le reste de la nuit.
        </p>
        <p>
          Réussir ce vol change beaucoup la journée du lendemain, car les hommes que le Thalmor envoie prendre la pierre
          trouveront l’entrepôt vide. Vous verrez comment ils réagissent dans « Marché devant les flammes ». Si le groupe
          quitte aussitôt la ville avec elle, la suite se trouve à la fin de « Course à l’entrepôt avant la bataille ».
        </p>
      </BookSection>

      <BookSection title="Des voiles dans la brume">
        <p>
          C’est l’aube du quatrième jour, celui où l’entrepôt doit s’ouvrir. Lisez ce texte pendant que les personnages
          prennent leur petit déjeuner sur le quai, avec Odalie et Nilo qu’ils ont quittés la veille au soir.
        </p>
        <ALire>
          <p>
            Vous avez pris vos habitudes à Anvil. Le pain sort du four avant le lever du jour et vous descendez le
            manger sur les marches du quai. La vieille Odalie est déjà installée, un filet étalé sur les genoux. La mer
            est plate ce matin, et une brume épaisse et presque rose cache la sortie du port. Nilo est assis à côté de
            vous et compte les bateaux de pêche qu’il devine au large. Il en est à douze.
          </p>
          <p>
            Quand il arrive à vingt, vous vous dites qu’il y a beaucoup de pêcheurs aujourd’hui. À vingt-cinq, vous
            levez la tête. Les voiles qui sortent de la brume sont bien trop hautes pour des barques, et elles avancent
            toutes à la même vitesse. Odalie s’est arrêtée de coudre. Elle regarde la mer un long moment, puis elle
            prend le petit par la main et lui dit de se lever. Il répond qu’il n’a pas fini de compter. Derrière vous,
            dans la ville, une cloche se met à sonner.
          </p>
        </ALire>
        <p>
          La flotte ne demande pas à négocier. Pendant que les miliciens courent prendre leur poste, une voix d’homme se
          fait entendre partout à la fois. Elle sort de l’eau des seaux et des marmites, et même du bénitier de la
          chapelle, si bien que toute la ville l’entend. C’est un sort lancé depuis le plus grand des navires. La voix
          est calme et ne parle pas plus fort que dans une conversation.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle Vaelion Sul. Mes soldats auront pris votre port avant midi. Restez chez vous
          et ne vous battez pas. Tous ceux qui déposeront leurs armes seront encore en vie ce soir, je vous en donne ma
          parole. Le ciel n’attend pas les empires. »
        </p>
        <p>
          C’est la première fois que les joueurs entendent leur grand adversaire. Aidez-les à faire le lien. Vaelion Sul
          est l’archimage du Thalmor qui a signé l’ordre de faire taire tous les lecteurs du dossier volé, au scénario
          1. Sa dernière phrase terminait aussi l’ordre remis à Cassian au scénario 7, celui qui commandait de tuer les
          témoins. Vous savez, vous, que l’archimage pense à son voyage vers Masser quand il parle du ciel, mais les
          joueurs ne peuvent pas encore le deviner. Il restera à bord toute la journée, parce qu’un sort entendu par une
          ville entière l’a vidé de ses forces.
        </p>
        <p>
          Sur le quai, la centaine de miliciens a cessé de courir. On vient de leur promettre la vie s’ils rentrent chez
          eux, et beaucoup en ont très envie. Un personnage peut prendre la parole pour les retenir, avec un test de
          Discours DD 13. S’il réussit, ils restent, et l’escouade de la porte gagne 1 point de Moral. S’il échoue, une
          dizaine d’hommes posent leur pique et s’en vont, dont trois de l’escouade, qui perd 1 point de Moral. Si
          personne ne parle, Dalia les renvoie à leur poste en criant, et rien ne change.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> arrive au même instant, les bottes couvertes de boue. L’assistant de la légate Serena, que le groupe a rencontré au palais au scénario 8, a chevauché toute la nuit avec l’ordre
          d’ouvrir l’entrepôt. Il apporte aussi de mauvaises nouvelles qu’un courrier lui a données en route.
        </p>
        <p>
          « Ils ont attaqué Hauteroche il y a trois jours, dit-il à Olvar. La moitié de la Légion est partie là-bas. La
          légate est à Kvatch avec un régiment. Si elle voit votre feu d’alarme, elle viendra, mais il lui faut la
          journée. Vous n’aurez personne avant ce soir, capitaine. Je suis désolé. »
        </p>
      </BookSection>

      <BookSection title="Deux heures pour sauver le quartier">
        <p>
          La flotte reste au large, et ses premières chaloupes déposent des soldats sur la plage, au sud du quai. Pour
          entrer dans le port, ils doivent franchir la porte du port. L’ouverture est étroite et ils ne peuvent s’y
          présenter que quelques-uns à la fois, ce qui laisse une chance à une petite escouade. Olvar ne cherche pas à
          gagner la bataille. Il lui faut deux heures pour faire monter les trois cents familles du quartier derrière
          les remparts. Il l’explique aux personnages en marchant vers la porte avec Dalia, et il s’arrête en voyant ce
          qui se passe de l’autre côté du bassin.
        </p>
        <p>
          « Ils ont débarqué des balistes sur notre digue, dit-il. Il y en a trois. Ces machines lancent des traits gros
          comme des troncs, et elles visent la porte. »
        </p>
        <p>« On n’a personne à envoyer là-bas, mon capitaine », dit Dalia.</p>
        <p>
          « Je sais bien. » Il se tourne vers les personnages. « Vous n’êtes pas à moi et je ne peux pas vous donner
          d’ordre. Mais il me faut des gens solides à la porte avec l’escouade, et il m’en faudrait d’autres pour faire
          taire ces machines. Qu’est-ce que vous voulez faire ? »
        </p>
        <p>
          Les joueurs peuvent aller tous à la porte, aller tous sur la digue ou former deux équipes. Dites-leur ce que
          chaque mission rapporte. À la porte, ils empêchent directement l’escouade de céder. Sur la digue, chaque
          machine détruite rend courage aux miliciens, qui voient tomber les traits autour d’eux. S’ils se séparent, ils
          font les deux, mais avec moins de monde pour s’entraider.
        </p>
        <p>
          Le tableau suivant vous dit où en est chacun à tout moment. Si le groupe est séparé, jouez une ligne entière
          avant de passer à la suivante, d’abord à la porte, puis sur la digue.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Moment</th>
                <th>À la porte du port</th>
                <th>Sur la digue</th>
                <th>Dans le reste du port</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Première vague, au début</td>
                <td>Un bélier avance et un jeune milicien s’enfuit</td>
                <td>L’équipe s’approche, puis s’attaque à la première baliste</td>
                <td>Olvar fait partir les familles par la rue centrale</td>
              </tr>
              <tr>
                <td>Deuxième vague, une demi-heure après</td>
                <td>Un mage lance la foudre et la charrette brûle</td>
                <td>L’équipe s’attaque à la deuxième baliste</td>
                <td>Une façade s’écroule et bloque la rue du sud</td>
              </tr>
              <tr>
                <td>Troisième vague, au bout d’une heure</td>
                <td>Des soldats passent par les toits et une blessée appelle</td>
                <td>L’équipe s’attaque à la troisième baliste</td>
                <td>Les dernières familles se réfugient dans la halle aux filets</td>
              </tr>
              <tr>
                <td>Le choix, un quart d’heure plus tard</td>
                <td>L’ennemi recule pour préparer son dernier assaut</td>
                <td>L’équipe revient en barque</td>
                <td>La halle brûle au sud et la pierre est volée au nord</td>
              </tr>
              <tr>
                <td>Dernier assaut, à la fin des deux heures</td>
                <td>Un officier attaque avec deux soldats</td>
                <td>Plus personne ne s’y bat</td>
                <td>La chaloupe des voleurs gagne la passe, si elle est partie</td>
              </tr>
            </tbody>
          </table>
        </div>
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            Le Moral mesure combien de temps les vingt miliciens de la porte tiendront avant de s’enfuir. Notez-le
            devant les joueurs. Il commence à 5. Ajoutez 1 si Cassian se bat avec l’escouade, 1 si Olvar a reçu un bon
            conseil la veille et 1 si un personnage a bien répondu à la voix de Vaelion. Retirez 1 si cette réponse a
            échoué.
          </p>
          <p>
            Chaque vague pose deux problèmes en même temps. Un personnage s’occupe d’un problème, et un autre peut
            l’Aider, ce qui lui donne +2. C’est un test DD 14, avec la compétence qui correspond à ce que le joueur
            décrit. S’il est réussi, le problème est réglé et le Moral ne bouge pas.
          </p>
          <p>
            Si le test est raté de 1 à 4 points, le problème est réglé aussi, mais le joueur choisit entre encaisser 1d6
            dégâts et faire perdre 1 point de Moral à l’escouade. S’il est raté de plus, elle perd 1 point de Moral. Si
            personne ne s’occupe d’un problème, elle en perd 2.
          </p>
          <p>
            Sur la digue, chaque baliste mise hors d’état fait gagner 1 point de Moral à l’escouade. Celles qui
            fonctionnent encore n’en font pas perdre, car la difficulté des vagues en tient déjà compte.
          </p>
          <p>
            Si le Moral tombe à 0, les miliciens s’enfuient et la porte est perdue. Olvar reste en arrière pour couvrir
            la fuite de ses hommes et il y laisse la vie. Les survivants se replient avec Dalia vers la chapelle de
            Dibella, la déesse de la beauté, juste derrière les remparts. N’attendez pas les vagues suivantes et passez
            tout de suite à la scène « Le feu à la halle aux filets ».
          </p>
        </RuleBox>

        <BookHeading>Un bélier sur la plage</BookHeading>
        <p>
          La première vague arrive quelques minutes après la voix. Une dizaine de soldats elfes remontent la plage avec
          un bélier, à l’abri sous leurs boucliers. Ils veulent dégager la charrette de sel et ouvrir la porte en grand.
          Il faut les arrêter avant, et c’est le premier problème. On peut tirer sur les porteurs, renverser des sacs
          sur eux ou bloquer le battant avec une poutre.
        </p>
        <p>
          Le second problème est derrière les personnages. Josse, un milicien de seize ans, a jeté sa pique et court
          vers la ville. Si personne ne le retient ou ne le rassure, ses voisins vont le suivre. Les joueurs penseront
          au bélier et oublieront sans doute le garçon, alors rappelez-leur avant les jets qu’un problème dont personne
          ne s’occupe coûte 2 points de Moral.
        </p>

        <BookHeading>La foudre sur les boucliers</BookHeading>
        <p>
          La deuxième vague arrive une demi-heure plus tard. Comme le bélier n’a pas suffi, l’ennemi envoie un mage. Il
          se tient à l’abri d’une barque retournée sur la plage, et ses éclairs sautent d’un bouclier à l’autre le long
          de toute la rangée des défenseurs. On peut l’obliger à se cacher en lui tirant dessus, faire lâcher aux
          miliciens leurs boucliers cerclés de fer ou détourner la foudre par la magie.
        </p>
        <p>
          L’un des éclairs a mis le feu à la charrette de sel coincée dans la porte, et c’est le second problème. La
          fumée est si épaisse que les miliciens ne distinguent plus leurs amis de leurs ennemis, et l’un d’eux vient de
          frapper son propre voisin. Il faut éteindre les flammes ou prendre les choses en main à la voix, pour que
          chacun sache où se trouve sa ligne.
        </p>

        <BookHeading>Des silhouettes sur les toits</BookHeading>
        <p>
          La troisième vague commence au bout d’une heure. L’ennemi a compris qu’il ne passerait pas de face. Des
          soldats grimpent donc sur les toits des maisons qui touchent le mur, pour redescendre derrière l’escouade. Un
          personnage peut les attendre là-haut ou faire tomber leurs échelles.
        </p>
        <p>
          Pendant ce temps, une milicienne nommée Berthe est restée blessée de l’autre côté de la porte, sur le sable.
          Elle appelle ses camarades par leur prénom pour qu’ils viennent la chercher, et plusieurs sont prêts à sortir.
          Un personnage peut courir la ramener ou convaincre l’escouade de ne pas quitter la barricade. Dans ce dernier
          cas, les miliciens obéissent, mais Berthe meurt.
        </p>
        <p>
          Quand cette vague est repoussée, l’ennemi recule sur la plage pour préparer un dernier assaut. L’escouade a
          quelques minutes de calme. C’est à ce moment que commence l’incendie de la halle, juste derrière elle.
        </p>

        <BookHeading>Expédition sur la digue</BookHeading>
        <p>
          La digue est une longue bande de pierre glissante, large de quelques pas et entourée d’eau. Les trois balistes
          y sont alignées à trente pas l’une de l’autre, chacune servie par deux ou trois soldats occupés à tirer. Le
          jeu consiste à en détruire le plus possible avant que l’alerte soit donnée.
        </p>
        <p>
          On peut s’en approcher de deux façons. À pied, on descend sur les rochers au bout de la plage et on longe la
          digue par le côté du large, sur un banc d’algues que la marée basse vient de découvrir. En bateau, on traverse
          le bassin depuis le quai, couché au fond d’une barque de pêche, sous une bâche. Dans les deux cas, c’est un
          test de groupe de Furtivité DD 13. S’il réussit, les soldats leur tournent le dos et le premier test sur une
          baliste gagne +2. S’il échoue, un guetteur vient voir ce qui bouge, et il faut le neutraliser sans bruit avant
          qu’il donne l’alerte.
        </p>
        <p>
          Il faut ensuite un test DD 14 pour chaque baliste. On peut retirer discrètement la goupille qui tient le
          mécanisme (Crochetage) ou trancher le gros câble tendu (Athlétisme). Si le test est raté de 1 à 4 points, la
          machine est hors d’état, mais elle a fait du bruit. S’il est raté de plus, elle fonctionne toujours. Comptez
          un test raté dans les deux cas, car l’alerte est donnée au deuxième.
        </p>
        <p>
          Les réserves d’huile et de munitions sont entre les deux premières balistes. Un personnage peut y mettre le
          feu avec un sort de Destruction, toujours avec un DD de 14. Si le test réussit, l’explosion détruit ces deux
          machines d’un coup, ce qui fait gagner 2 points de Moral, mais tout le port la voit et l’alerte est donnée
          aussitôt.
        </p>
        <p>
          Une fois l’alerte donnée, trois soldats et un mage de bataille accourent depuis la plage. Les personnages
          peuvent plonger dans le bassin et rejoindre le quai à la nage, sans autre test, en abandonnant les machines
          qui restent. Ils peuvent aussi se battre contre ces quatre adversaires pour atteindre les machines qui tirent
          encore, puis tenter de les détruire comme les autres.
        </p>
        <p>
          Si tout le groupe est parti sur la digue, ne jouez pas les vagues de la porte et ne comptez pas le Moral.
          Dalia y mène l’escouade seule. Elle tient jusqu’au bout si au moins une baliste a été détruite. Si les trois
          fonctionnent encore quand le groupe s’en va, les traits brisent la barricade, la porte est perdue et Olvar
          meurt en couvrant la retraite.
        </p>

        <BookHeading>Course à l’entrepôt avant la bataille</BookHeading>
        <p>
          Beaucoup de joueurs voudront vider l’entrepôt avant de se battre, et c’est une bonne idée qui a son prix. Si
          le groupe a des papiers, Caeso est justement venu avec l’ordre d’ouvrir, et Olvar lui lance la clé en jurant.
          Sinon, il faut forcer la serrure, avec un test de Crochetage DD 14. Porter la pierre jusqu’à l’auberge ou
          derrière les remparts, au milieu des familles qui fuient, prend tout le temps de la première vague. Ceux qui
          s’en chargent ne peuvent donc régler aucun problème à la porte pendant cette vague. Le Thalmor trouvera
          ensuite l’entrepôt vide, comme si on l’avait cambriolé la veille.
        </p>
        <p>
          Un groupe peut aussi refuser de se mêler de cette bataille. Olvar ne discute pas et repart en courant vers la
          porte. Comme personne ne s’occupe des problèmes de la porte, l’escouade perd 4 points de Moral à chaque vague,
          et elle cède au plus tard à la deuxième. Les personnages sont alors sur le quai quand la halle prend feu, et
          la scène suivante leur pose la même question qu’aux autres.
        </p>
        <p>
          Il se peut enfin que les personnages aient quitté la ville avec la pierre, par la route de l’est, sans
          attendre la fin des combats. Privée de leur aide, la porte est tombée, Olvar est mort et l’on ne sort de la
          halle qu’une vingtaine de personnes sur quarante. Les cinq hommes que le Thalmor avait envoyés voler la
          pierre, un chef et quatre soldats, ont trouvé l’entrepôt vide et rattrapent le groupe au soir sur la route. Si les personnages sont vaincus, les voleurs les ramènent avec la pierre jusqu’à leur navire, et vous passez à « Prisonniers dans la cale ». S’ils gagnent, ils croisent la légate Serena et son régiment qui marchent vers Anvil, et elle les ramène avec elle. Passez alors à la dernière scène, « Veillée à la chapelle de Dibella ».
        </p>
      </BookSection>

      <BookSection title="Le feu à la halle aux filets">
        <p>
          Lancez cette scène après la troisième vague, ou dès que la porte tombe. Si tout le groupe est sur la digue,
          lancez-la quand le sort des balistes est réglé. On voit tout le port depuis là-bas, et une barque ramène les
          personnages au quai en quelques minutes, au nord ou au sud, à leur choix.
        </p>
        <p>
          Si la porte est déjà tombée, les soldats ennemis tiennent le bout sud du quai. Ils ont l’ordre de le garder,
          et ils laissent passer les habitants sans armes, comme Vaelion l’a promis. Ils n’empêchent donc personne
          d’approcher de la halle.
        </p>
        <p>
          Voici ce qui se passe dans le port, et pourquoi tout arrive en même temps. La plupart des familles sont déjà
          derrière les remparts. Mais tout à l’heure, un trait de baliste a fait tomber une façade en travers de la rue
          du sud, et les quarante derniers habitants n’ont plus pu passer. Ils se sont réfugiés dans la halle aux
          filets, à trente pas de la porte du port. Odalie et Nilo sont parmi eux. Un trait enflammé tiré d’un navire
          vient de tomber sur le toit. Personne ne visait ce bâtiment, mais il est plein de corde et de goudron, et le
          feu prend aussitôt.
        </p>
        <p>
          À l’autre bout du quai, cinq hommes du Thalmor débarquent d’une chaloupe devant l’entrepôt numéro 7. Ils ont
          attendu que tous les défenseurs soient occupés au sud. Olvar n’a laissé que deux gardes ce matin, parce qu’il a préféré envoyer les autres aider les familles, et les voleurs les ont assommés.
        </p>
        <p>
          Leur chef est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, un vieux Haut-Elfe aux manières de
          professeur. C’est lui qui présidait la réunion secrète du scénario 4, et il est là parce qu’il sait reconnaître
          l’éthérium. Si le groupe a humilié Cassian au scénario 7, c’est le mercenaire qui commande à la place de Syllandil, parce
          qu’il doit rapporter la caisse pour sauver sa vie et celle de ses compagnons, Tomas et Linneve. Si Syllandil est mort et que Cassian n’est pas avec les voleurs, prenez un simple officier. Dans la suite, « le
          chef des voleurs » désigne celui des trois que vous avez retenu.
        </p>
        <p>
          Lisez le texte suivant si la pierre est encore dans l’entrepôt. Si le groupe l’a déjà prise, passez
          directement à « Marché devant les flammes ».
        </p>
        <ALire>
          <p>
            Vous sentez la chaleur avant de voir le feu. La halle aux filets brûle. C’est un grand bâtiment de bois, et
            les flammes courent déjà sur toute la longueur du toit. Les dernières familles du quartier s’y sont mises à
            l’abri il y a un moment. Vous avez vu Odalie y entrer en tenant Nilo par la manche.
          </p>
          <p>
            La grande porte de la halle bouge un peu, puis elle se bloque, parce que quelque chose de lourd est tombé
            derrière. On entend des poings qui frappent contre le bois et quelqu’un qui appelle à l’aide. Au même
            moment, à l’autre bout du quai, des hommes en armure dorée sortent de l’entrepôt numéro 7. Ils sont quatre à
            porter une caisse, et ils se dirigent sans courir vers une chaloupe amarrée devant eux.
          </p>
        </ALire>
        <p>
          Dites clairement aux joueurs ce qu’ils ont compris. La caisse part au nord, les gens brûlent au sud, et il y a
          deux cents pas entre les deux. Personne ne pourra être aux deux endroits. Laissez-les discuter une minute,
          puis demandez à chacun où court son personnage. Si personne ne bouge, les deux malheurs arrivent ensemble. Les
          hommes d’Olvar ne sauvent que vingt habitants, Odalie meurt, et la pierre s’en va en chaloupe comme on le
          verra plus bas.
        </p>

        <BookHeading>Sauvetage dans la halle en feu</BookHeading>
        <p>
          Une poutre est tombée en travers de la porte de la halle, à l’intérieur. Pour ouvrir, il faut la repousser ou
          la soulever par la magie, avec un test d’Athlétisme ou d’Altération DD 15. Si le test réussit, les quarante
          habitants sortent. Nilo se retourne sur le quai et les compte à mesure qu’ils passent, parce qu’il veut être
          sûr qu’il ne manque personne.
        </p>
        <p>
          Si le test est raté de 1 à 4 points, tout le monde sort aussi, mais celui qui tenait la porte reçoit une
          partie du toit et subit 1d8 dégâts. S’il est raté de plus, il subit les mêmes dégâts et la porte s’ouvre trop
          tard. Quatre personnes restent à l’intérieur. Odalie et Nilo sont sortis à temps, mais le garçon s’arrête de
          compter à trente-six.
        </p>
        <p>
          Pendant ce temps, les voleurs ont chargé la caisse et rament vers la passe, la sortie du port. Un personnage
          qui a fini à la halle peut encore remonter le quai et couler leur chaloupe, avec une flèche, un sort ou en
          plongeant sous la coque (DD 14). Il renonce alors à revenir à la porte du port, où l’ennemi donnera son
          dernier assaut dans la scène suivante. S’il réussit, la caisse tombe près du quai et on la repêche dans la
          journée. S’il échoue, la chaloupe chavire plus loin et une patrouille ennemie le repère. Elle lui tire dessus,
          et il subit 1d6 dégâts.
        </p>
        <p>
          Si personne n’essaie de la couler, l’orage s’en charge. Il menace depuis l’aube et il éclate juste après le
          dernier assaut, au moment où la chaloupe s’engage dans la passe. Une vague la retourne. Des pêcheurs
          retrouvent la caisse à la nuit tombée, contre les rochers du nord. Que la chaloupe ait été coulée ou renversée
          par la vague, le choc a fêlé la pierre, et le vaisseau aura une avarie. C’est un défaut qui le rend moins
          solide et que vous compterez au scénario 11.
        </p>

        <BookHeading>Mêlée autour de la caisse volée</BookHeading>
        <p>
          Ceux qui courent vers le nord arrivent avant que la caisse soit à bord. Ils affrontent quatre soldats et leur
          chef. Le combat est court, car les voleurs veulent repartir avec la caisse et ne cherchent pas à tuer. Dès que
          deux des quatre porteurs sont hors de combat, les autres ne peuvent plus à la fois emporter la caisse et se
          défendre. Le chef ordonne alors le repli vers la chaloupe et abandonne la pierre, qui est intacte. Il se
          retire aussi quand il a perdu la moitié de sa Santé. L’entrepôt est trop loin de la porte du port pour que les
          vainqueurs y reviennent à temps pour le dernier assaut.
        </p>
        <p>
          Si ce chef est Cassian, un personnage peut lui parler au lieu de se battre. Il est venu parce qu’on menace
          Tomas et Linneve. Si le groupe lui promet de les mettre à l’abri, un test de Discours DD 14 suffit pour qu’il
          baisse son épée. Il se retourne alors contre les quatre soldats. Si le test échoue, Cassian ne croit pas que
          le groupe puisse protéger ses compagnons. Il s’excuse et le combat commence.
        </p>
        <p>
          Pendant cette mêlée, la halle brûle. Olvar y envoie les derniers hommes qu’il trouve, ou Dalia si le capitaine
          est mort. Ils n’arrivent à sortir qu’une vingtaine de personnes sur quarante. Nilo est sauvé, mais sa
          grand-mère Odalie meurt dans l’incendie. Ne reprochez rien aux joueurs, car ils avaient de bonnes raisons de
          courir après une pierre sans laquelle leur vaisseau ne volera pas. Montrez seulement l’enfant sur le quai. Il
          demande à tous ceux qui passent s’ils ont vu sa grand-mère, et il finit par le demander au personnage à qui il
          réclamait une histoire la veille.
        </p>
        <p>
          Si les personnages perdent ce combat ou laissent partir la chaloupe, la caisse chavire dans la passe comme on
          vient de le voir. La pierre est fêlée. Si personne n’était allé
          à la halle, les vingt victimes de l’incendie sont mortes tout de même.
        </p>

        <BookHeading>D’un bout à l’autre du quai</BookHeading>
        <p>
          Les joueurs choisissent souvent de former deux équipes. C’est la seule façon de tout sauver, et c’est aussi la
          plus risquée. Jouez alors un tour de combat à l’entrepôt, puis le test de la porte à la halle, puis la suite
          du combat. On ne peut Aider que quelqu’un de sa propre équipe. Le sort des habitants dépend du test de la
          halle et celui de la pierre dépend du combat, exactement comme dans les deux parties précédentes.
        </p>

        <BookHeading>Marché devant les flammes</BookHeading>
        <p>
          La scène est différente si le groupe a pris la pierre pendant la nuit ou au début de l’attaque. Le chef des
          voleurs trouve l’entrepôt vide. Il savait que les personnages étaient à Anvil pour cette caisse, et il devine
          qui l’a emportée. Il voit aussi la halle qui brûle, et il entend les quarante habitants enfermés derrière la
          porte. Il descend donc le quai avec ses quatre soldats, les place devant la porte de la halle et fait appeler
          les personnages.
        </p>
        <p>
          « Je n’ai aucune envie que ces gens meurent, dit-il. Je préfère qu’ils racontent partout que nous les avons
          épargnés. Donnez-moi la pierre et mes soldats ouvriront cette porte avec vous. Mais décidez-vous, s’il vous
          plaît. Le toit ne tiendra plus très longtemps. »
        </p>
        <p>
          Si c’est Cassian qui commande, il n’a pas ce calme. Il parle d’une voix lasse et il s’excuse. « Bonjour. Je suis désolé qu’on se retrouve comme ça. Ces quatre soldats n’ouvriront pas la porte tant que je n’aurai pas la pierre, et si je rentre sans elle, on pendra Tomas et Linneve avec moi. Donnez-la-moi, s’il vous plaît, et on ira tous ensemble dégager cette poutre. »
        </p>
        <p>
          Dans les deux cas, le chef dit la vérité. Si le groupe accepte, on va chercher la pierre, les soldats dégagent la poutre avec les
          personnages et les quarante habitants sortent vivants. Le chef remonte ensuite le quai et repart en chaloupe.
          On peut essayer de la couler comme plus haut. Dans tous les cas, l’orage empêche les voleurs de s’éloigner, on
          repêche la pierre et elle est fêlée.
        </p>
        <p>
          Si le groupe refuse, il doit battre le chef et ses quatre soldats devant la halle, puis ouvrir la porte
          lui-même avec le test DD 15. Les conséquences de ce test sont les mêmes que plus haut. La pierre, elle, reste
          intacte. Si c’est Cassian qui commande les voleurs, on peut là aussi le faire changer de camp en promettant de
          protéger Tomas et Linneve, avec le même test de Discours DD 14.
        </p>
        <p>
          Si les personnages s’en vont sans négocier ni se battre, le chef attend, puis il comprend qu’ils ne céderont
          pas. Il fait ouvrir la porte, parce qu’il ne gagne plus rien à laisser brûler ces gens. Il est tard, et vingt
          personnes seulement en sortent, sans Odalie.
        </p>

        <BookHeading>Le cristal au cou du voleur</BookHeading>
        <p>
          Cette partie concerne seulement les groupes qui ont perdu au scénario 7 leur fragment d’éthérium. C’est le
          petit cristal, gros comme un pouce, trouvé dans la ruine de l’Airain creux. Il servira de clé à la machine qui
          les attend sur la lune, et ils doivent donc le récupérer aujourd’hui. Le chef des voleurs le porte autour du
          cou, dans un étui de plomb. Il s’en est servi pour trouver la bonne caisse, parce que deux morceaux d’éthérium
          vibrent quand on les rapproche.
        </p>
        <p>
          Si le groupe s’est battu contre lui, le chef perd l’étui dans la mêlée, ou Cassian le leur rend s’il a changé
          de camp. Si la chaloupe a coulé ou chaviré avec lui, on repêche l’étui avec la caisse. Si le groupe a accepté
          l’échange, la chaîne casse dans la bousculade quand la halle s’ouvre. C’est Nilo qui ramasse l’étui et qui
          l’apporte au personnage qu’il aime bien. Si personne ne l’a affronté et que sa chaloupe n’a pas chaviré, on
          retrouve l’étui sur les planches du quai après son départ.
        </p>

        <BookHeading>Ce que chacun peut sauver</BookHeading>
        <p>
          Ce tableau résume les issues de la scène. La dernière colonne dit qui peut encore se trouver à la porte du port
          quand l’ennemi donnera son dernier assaut, qui commence juste après.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Choix du groupe</th>
                <th>Les habitants</th>
                <th>La pierre</th>
                <th>Le retour à la porte</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aller à la halle</td>
                <td>Quarante sauvés, ou trente-six si le test est raté de 5 points ou plus</td>
                <td>Fêlée, donc une avarie</td>
                <td>Possible, sauf pour celui qui poursuit la chaloupe</td>
              </tr>
              <tr>
                <td>Aller à l’entrepôt</td>
                <td>Vingt sauvés, et Odalie meurt</td>
                <td>Intacte si le combat est gagné</td>
                <td>Impossible, l’entrepôt est trop loin</td>
              </tr>
              <tr>
                <td>Former deux équipes</td>
                <td>Selon le test de la halle</td>
                <td>Selon le combat de l’entrepôt</td>
                <td>Possible pour l’équipe de la halle</td>
              </tr>
              <tr>
                <td>Échanger la pierre déjà prise</td>
                <td>Quarante sauvés</td>
                <td>Fêlée, donc une avarie</td>
                <td>Possible, sauf pour celui qui poursuit la chaloupe</td>
              </tr>
              <tr>
                <td>Refuser l’échange et se battre</td>
                <td>Selon le test de la halle</td>
                <td>Intacte</td>
                <td>Possible après le combat</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Dernier assaut avant l’orage">
        <p>
          Les deux heures qu’Olvar voulait gagner sont presque écoulées, et presque toutes les familles sont derrière
          les remparts. L’ennemi tente une dernière fois de prendre la porte du port. Cette fois, un officier du Thalmor
          mène l’attaque lui-même avec deux soldats, au milieu de la charrette calcinée. S’il passe, le quai est à lui.
          Sautez cette scène si la porte est déjà tombée, ou si tout le groupe était sur la digue pendant les vagues,
          puisque le sort de la porte est alors réglé.
        </p>
        <p>
          Les personnages qui sont à la porte jouent un vrai combat, avec les profils donnés plus bas. L’officier se
          retire quand il a perdu la moitié de sa Santé, et ses soldats le suivent. La porte a tenu. Si les personnages
          sont vaincus ou s’enfuient, elle est perdue, même s’il restait du Moral à l’escouade.
        </p>
        <p>
          S’il n’y a aucun personnage à la porte, Dalia et l’escouade se battent seules. C’est un problème dont personne
          ne s’occupe, et l’escouade perd donc 2 points de Moral. S’il lui en reste au moins 1, elle repousse
          l’officier. Les points gagnés sur la digue et pendant la soirée de la veille peuvent donc sauver la porte à ce
          moment-là. Si le Moral tombe à 0, la porte cède, et Olvar meurt en couvrant la retraite de ses hommes.
        </p>
        <p>
          Une porte perdue ne condamne pas la ville. Les soldats ennemis s’arrêtent sur le quai, car leurs ordres sont
          de le tenir et les remparts sont fermés. Ils laissent même passer les habitants sans armes, comme Vaelion
          l’avait promis. Le groupe peut donc rejoindre la chapelle par les ruelles.
        </p>
        <p>
          Peu après, l’orage qui montait depuis l’aube éclate. La flotte s’éloigne, parce que le vent la jetterait
          contre la côte et qu’elle n’a plus de raison de rester, maintenant que la pierre lui a échappé. Si la porte a
          tenu, il n’y a bientôt plus un seul ennemi dans le port. Si elle a cédé, les soldats déjà débarqués restent
          maîtres du quai.
        </p>

        <BookHeading>Prisonniers dans la cale</BookHeading>
        <p>
          Il peut arriver que tout le groupe tombe au combat. Le Thalmor recherche les personnages depuis le scénario 1,
          parce qu’ils ont lu le dossier volé, et il veut savoir à qui ils en ont parlé. Ses soldats les emmènent donc
          vivants. Ils se réveillent ligotés dans la cale d’un navire pendant que l’orage le pousse vers la côte.
          Laissez-les se libérer au moment où la coque heurte les rochers, au nord du port. La pierre et le fragment sont à bord, et ils peuvent s’enfuir avec eux dans la confusion. Si le groupe avait caché la pierre avant d’être pris, les voleurs l’ont trouvée en fouillant sa chambre à l’auberge.
        </p>
        <p>
          Ils le paient tout de même. La pierre s’est fêlée dans le naufrage, ce qui compte pour une avarie, et chacun a
          perdu une partie de son équipement. À terre, si personne n’avait ouvert la halle, vingt habitants sont morts,
          dont Odalie. Si la porte tenait encore quand ils ont été pris, réglez le dernier assaut comme si aucun
          personnage n’y était, avec 2 points de Moral en moins pour l’escouade. Le groupe rejoint ensuite la ville à
          pied, sous la pluie, pour la scène de fin.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Retenir les miliciens après le discours de Vaelion',
            competence: 'Discours',
            dd: 13,
            reussite: 'Les hommes restent. L’escouade gagne 1 point de Moral, et on répétera longtemps cette réponse dans les tavernes du port.',
            echec: 'Une dizaine d’hommes rentrent chez eux, dont trois de l’escouade. Elle perd 1 point de Moral.'
          },
          {
            situation: 'Gagner la digue sans être vus',
            competence: 'Furtivité, test de groupe',
            dd: 13,
            reussite: 'Les soldats des balistes regardent la bataille et tournent le dos au groupe. Le premier test sur une baliste gagne +2.',
            echec: 'Un guetteur approche. Il faut le neutraliser tout de suite et sans bruit, sinon il donne l’alerte.'
          },
          {
            situation: 'Mettre une baliste hors d’état',
            competence: 'Crochetage, Athlétisme ou Destruction',
            dd: 14,
            reussite: 'La machine ne tire plus et l’escouade gagne 1 point de Moral. Les soldats croient à une panne, sauf si l’on a utilisé le feu.',
            echec: 'Si le test est raté de 1 à 4 points, la machine est hors d’état, mais elle a claqué avec un bruit de tonnerre. S’il est raté de plus, elle tire toujours. Au deuxième test raté, l’alerte est donnée.'
          },
          {
            situation: 'Ouvrir la halle en feu',
            competence: 'Athlétisme ou Altération',
            dd: 15,
            reussite: 'Les quarante habitants sortent. Odalie porte Nilo dans ses bras et ne veut le confier à personne.',
            echec: 'Le personnage qui tient la porte subit 1d8 dégâts. Si le test est raté de 5 points ou plus, quatre personnes restent à l’intérieur.'
          },
          {
            situation: 'Couler la chaloupe avant qu’elle quitte le port',
            competence: 'Archerie, Destruction ou Athlétisme',
            dd: 14,
            reussite: 'La caisse sombre près du quai et on la repêche facilement. La pierre est fêlée.',
            echec: 'La chaloupe chavire plus loin et on ne retrouve la caisse qu’à la nuit. La pierre est fêlée, et une patrouille ennemie tire sur le personnage, qui subit 1d6 dégâts.'
          },
          {
            situation: 'Faire changer de camp Cassian, s’il commande les voleurs',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il se retourne contre les soldats du Thalmor, à condition qu’on mette Tomas et Linneve à l’abri.',
            echec: 'Il ne croit pas que le groupe puisse protéger ses deux compagnons et il se bat.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui donne les ordres. Ils sont trois sur la digue, quatre à l’entrepôt et deux au dernier assaut.' },
          { nom: 'Mage de bataille', nombre: '1, sur la digue', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et se cache derrière la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Se retire à la moitié de sa Santé. Syllandil et Cassian ont ce profil quand ils dirigent les voleurs.' }
        ]}
      />

      <BookSection title="Veillée à la chapelle de Dibella">
        <p>
          Gardez une demi-heure pour cette scène. Le soir est tombé et tout le monde s’est rassemblé dans la chapelle de
          Dibella, juste derrière les remparts, où l’on soigne les blessés. La pierre est là aussi. Les personnages
          l’ont apportée eux-mêmes, ou bien des pêcheurs viennent de la rapporter dans sa caisse ruisselante. Le groupe
          a donc trouvé ce qu’il était venu chercher. Il lui reste à apprendre pourquoi une flotte entière a attaqué ce
          port, et c’est ce que la scène va révéler.
        </p>
        <ALire>
          <p>
            La pluie tombe si fort sur le toit de la chapelle qu’il faut hausser la voix pour se parler. On a poussé les
            bancs contre les murs et couché les blessés au milieu. Près de l’autel, des femmes du quartier découpent des
            draps en bandes. Un vieux pêcheur dort assis, la tête contre une colonne, avec sa pique encore dans la main.
          </p>
          <p>
            La caisse est posée dans un coin. Quand on passe à côté, les bougeoirs de l’autel se mettent à trembler.
            Vers la fin de la soirée, des chevaux s’arrêtent devant la porte. Une femme aux cheveux gris entre, trempée
            de la tête aux pieds. Elle regarde d’abord les blessés, un par un, puis elle vient vers vous.
          </p>
        </ALire>
        <p>
          Montrez d’abord Nilo, avant que cette femme prenne la parole. Si Odalie est vivante, il dort contre elle, et
          il se réveille le temps de réclamer au personnage la fin de l’histoire promise la veille à l’auberge, celle de
          son évasion. Si elle est morte, il est assis tout seul à côté de la caisse. Laissez les joueurs faire ce
          qu’ils veulent de ce moment, et n’ajoutez rien.
        </p>
        <p>
          La femme aux cheveux gris est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, la générale que
          le groupe a rencontrée au palais au scénario 8. Elle a vu le feu d’alarme depuis Kvatch et elle a marché toute la
          journée avec son régiment. Caeso, son assistant, lui tend un papier trouvé dans la sacoche d’un officier ennemi mort
          sur la plage. C’est une « liste de récupération ». Le Thalmor y demande à ses officiers de rapporter de l’éthérium,
          des savants vivants et des tablettes écrites par les Dwemers, un peuple d’ingénieurs disparu depuis longtemps. Serena s’assoit sur la caisse et la lit jusqu’au bout.
        </p>
        <p>« Combien d’hommes avez-vous perdus aujourd’hui, capitaine ? » demande-t-elle à Olvar.</p>
        <p>« Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini de chercher. »</p>
        <p>
          Si Olvar est mort, c’est Dalia qui répond, ou Tarn, et il lui faut s’y reprendre à deux fois pour dire le
          chiffre. Serena se tourne ensuite vers les personnages et leur montre la dernière ligne du papier. Elle veut
          qu’ils comprennent à quoi a servi cette journée.
        </p>
        <p>
          « Lisez ça. “Occuper l’Empire jusqu’à l’assemblage, côte d’Alinor.” Ils assemblent quelque chose chez eux, et
          toute cette flotte est venue pour que nous ne regardions pas de ce côté. C’est sûrement cette machine énorme dont mes espions me parlent, et je ne sais toujours pas à quoi elle ressemble. Et pendant que nous nous battions, cinq hommes sont allés droit à cette caisse. »
        </p>
        <p>
          Rappelez ici aux joueurs le dossier volé au Thalmor, au scénario 1. Sa première feuille, la liste des pièces achetées pour Alinor, prouvait déjà que cette machine existait.
        </p>
        <p>
          Serena pose ensuite la main sur le bois de la caisse, qui vibre un peu. « Ils la voulaient pour la même raison que vous. Je crois
          qu’ils veulent aller sur Masser. J’ignore ce qu’ils y cherchent, mais je veux que vous y soyez avant eux.
          Alors rentrez à votre bastion et finissez ce navire. Partez dès l’aube. Le Conseil m’ordonnera bientôt de vous
          reprendre cette pierre, et j’aimerais mieux que vous soyez déjà loin. »
        </p>
        <p>
          Si le groupe avait refusé tous les alliés, il peut s’étonner qu’elle soit au courant du chantier. Elle avait vu les plans du navire dans la salle des Sceaux, au scénario 8, et elle a compris à quoi servait la pierre.
        </p>
        <p>
          Elle pose une condition à tous les groupes, même à ceux qui avaient refusé son aide au scénario 8. Caeso
          partira devant et vivra au bastion. Il fera venir des ouvriers et des vivres pour le chantier du vaisseau, et
          il écrira à la légate ce qui manque. Caeso n’était pas au courant, et il demande d’une petite voix s’il y aura
          une chambre avec une fenêtre. S’il ne connaît pas encore l’adresse du bastion, le groupe doit la lui donner.
        </p>

        <BookHeading>L’ordre dans la poche de Serena</BookHeading>
        <p>
          Dans deux cas, Serena était venue avec un ordre d’arrestation contre les personnages. Le premier est celui
          d’un groupe qui a refusé tous les alliés au scénario 8, car le Conseil a voté la saisie de ses trouvailles. Le
          second est celui d’un groupe qui a donné une copie du journal dwemer à Vedran, l’envoyé de Morrowind, sans
          l’accord de la légate. Elle avait prévenu le groupe qu’elle l’arrêterait dans ce cas, et ses douaniers ont
          trouvé la copie dans les bagages d’un courrier de Morrowind.
        </p>
        <p>
          « J’avais ceci pour vous », dit-elle en sortant une feuille de sa cuirasse. Elle la regarde, puis elle la
          replie. « La guerre est arrivée jusqu’ici ce matin. J’ai plus besoin d’un navire que d’un procès. Mais je n’ai
          pas oublié. » Elle ne se servira pas de cet ordre. Si elle était l’alliée du groupe, cet accord est rompu et
          elle ne lui donnera plus de bonus.
        </p>

        <BookHeading>Départ sous la pluie</BookHeading>
        <p>
          Si Olvar est vivant, il vient demander aux personnages ce que contenait cette caisse, lui qui refusait de le
          savoir quand ils sont arrivés à Anvil. Quand ils le lui ont dit, il réfléchit un moment, puis il leur signe un
          ordre de mission de la Légion. Ce papier leur ouvrira les bâtiments militaires. Il leur donnera +2 au scénario
          11, quand il faudra convaincre Hestor Valens, le gardien de la réserve impériale de Vilverin, de leur confier
          une pièce du navire.
        </p>
        <p>
          Si le groupe a promis une place à Tomas et à Linneve, les compagnons de Cassian, ils partent pour le bastion
          dans le chariot de Caeso. Cassian les regarde monter et remercie les personnages. Il reste à Anvil, parce que
          Dalia manque de monde et que, pour une fois, personne ne lui demande de se taire.
        </p>
        <p>
          Laissez les joueurs dire au revoir à qui ils veulent, puis terminez la séance à l’aube, quand le chariot qui
          porte la pierre franchit la porte de l’est sous la pluie. Sachez, sans le dire aux joueurs, que l’assemblage
          dont parle la liste vient de s’achever sur la côte d’Alinor. C’est celui de la machine de guerre géante de
          Vaelion. Le scénario 10 commence trois jours plus tard, dans une auberge au bord d’un fleuve, quand le sol se
          met à trembler.
        </p>
      </BookSection>

      <BookSection title="Les cicatrices d’Anvil">
        <p>
          Relisez cette liste et gardez les lignes qui correspondent à votre partie. Chaque personnage gagne aussi +1
          dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe repart avec la pierre d’éthérium intacte.',
              change: 'Elle servira de cœur au vaisseau, et ce vaisseau n’aura aucune avarie à cause d’elle.',
              quand: 'Scénario 11'
            },
            {
              fait: 'La pierre est tombée à l’eau ou a subi un naufrage.',
              change: 'Elle fera voler le vaisseau, mais elle est fêlée. Comptez une avarie, qui rend le navire moins solide.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a repris son fragment de l’Airain creux.',
              change: 'Il a de nouveau la clé de la machine qui se trouve sur Masser. Il devra la garder jusqu’au bout du voyage.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a fait sortir les habitants de la halle.',
              change: 'Odalie et Nilo sont vivants. Si la porte s’est ouverte trop tard, quatre de leurs voisins sont morts à l’intérieur. Le quartier du port raconte partout ce que les personnages ont fait, et le petit garçon attend toujours la fin de son histoire.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Vingt habitants sont morts dans la halle.',
              change: 'Odalie est parmi eux et Dalia s’occupe de Nilo, ou une voisine si Dalia est morte. Beaucoup d’habitants en veulent au groupe d’avoir pensé d’abord à une caisse.',
              quand: 'Scénario 15'
            },
            {
              fait: 'La porte du port a tenu.',
              change: 'Anvil est libre et Olvar est vivant. Il a signé un ordre de mission, qui donnera +2 pour convaincre Hestor Valens de céder une pièce du navire.',
              quand: 'Scénario 11'
            },
            {
              fait: 'La porte du port est tombée.',
              change: 'Olvar est mort en couvrant la retraite, donc le groupe n’a pas d’ordre de mission. L’ennemi tient le quai, et il faudra plusieurs jours au régiment de Serena pour le reprendre.',
              quand: 'Scénario 11'
            },
            {
              fait: 'Le groupe a promis une place aux gens de Cassian.',
              change: 'Ses deux compagnons, Tomas et Linneve, vivent au bastion. Si le groupe lui devait un service depuis le scénario 7, la dette est payée. Cassian reste un ami, et les personnages le reverront après la fin de l’aventure.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Cassian a commandé les voleurs jusqu’au bout.',
              change: 'S’il a survécu, il s’enfuit avec ses compagnons avant que le Thalmor les punisse d’avoir échoué. Le groupe ne le reverra pas.'
            },
            {
              fait: 'Serena a laissé repartir le groupe avec la pierre.',
              change: 'En échange, son assistant Caeso vit désormais au bastion. Il recrute les ouvriers et parle en son nom quand elle est absente.',
              quand: 'Scénarios 10 et 11'
            },
            {
              fait: 'Le groupe a lu la liste de récupération.',
              change: 'Il sait que le Thalmor assemble quelque chose sur la côte d’Alinor et que la guerre sert à le cacher. Il découvrira bientôt de quoi il s’agit.',
              quand: 'Scénario 10'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
