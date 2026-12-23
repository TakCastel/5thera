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

export const metadata: Metadata = { title: 'Embuscade sous la falaise' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent d’explorer l’Airain creux, une vieille ruine enterrée dans la montagne. Ils y ont trouvé les plans d’un navire capable de voler jusqu’à la lune. Il ne leur reste plus qu’à sortir et à rentrer chez eux.
        </p>
        <p>
          Dehors, des mercenaires les attendent sur le seul sentier. Ils sont payés par le Thalmor, le parti qui gouverne les Hauts-Elfes, pour lui rapporter ces trouvailles. Leur capitaine est un homme poli et fatigué, et il n’a aucune envie de se battre. On peut donc discuter avec lui, le tromper, le voler, ou même retourner ses amis contre lui. Les joueurs vont devoir décider ce qu’ils acceptent de perdre pour rentrer vivants.
        </p>
        <p>
          Si le capitaine leur prend quelque chose, ils auront encore la nuit pour aller le lui voler. Ensuite, l’acte II se termine autour d’un feu. Quelqu’un les y attend, et tout le monde comprend enfin ce que le groupe a trouvé.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le capitaine s’appelle <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Les joueurs l’ont peut-être déjà vu : au scénario 4, ils ont espionné une réunion secrète où le Thalmor préparait une expédition vers la ruine, et il était assis à la table. L’expédition devait partir quelques jours plus tard, avec beaucoup de monde. Mais Vaelor, un espion du Thalmor, a appris que le groupe était déjà en route. Cassian a dû partir le jour même, avec les quelques personnes qu’il avait sous la main.
        </p>
        <p>
          Quand il est arrivé, le groupe était déjà dans la ruine. Elle est pleine de pièges et il ne voulait pas y risquer ses compagnons. Il a préféré attendre à la sortie.
        </p>
        <p>
          Il est pressé. Avant l’aube, il doit remettre ce qu’il aura pris à un courrier du Thalmor. Le rendez-vous est dans une auberge isolée, le relais du col, à deux heures de marche. C’est là qu’on lui versera le reste de sa paie.
        </p>
        <p>
          On lui a demandé de rapporter deux objets. Le premier est une tablette de métal. Les plans du navire y sont gravés, avec la route pour rejoindre Masser, la grande lune rouge. Le second est un cristal bleu gros comme un pouce, qu’on appelle le fragment. Il est en éthérium, une pierre magique très rare, et il sert de clé à une vieille machine qui dort sur cette lune.
        </p>
        <p>
          Les personnages ont aussi rapporté un journal aux pages de métal, écrit par les ingénieurs du navire. Personne n’en a parlé à Cassian et il ne le réclamera pas. Le groupe garde donc le journal quoi qu’il arrive.
        </p>

        <BookHeading>Le secret du capitaine</BookHeading>
        <p>
          Cassian a reçu ses ordres par lettre. Il doit rapporter les deux objets, et il doit aussi tuer tous les témoins. Il a décidé de désobéir et de laisser partir les personnages. Mais ses propres compagnons ne savent rien de cet ordre, et il n’a pas osé leur en parler.
        </p>
        <p>
          La lettre est dans la poche de sa veste. Il aimerait bien la brûler, mais le courrier va la lui réclamer avant de le payer. Les joueurs ont plusieurs moyens de la découvrir, et elle peut tout changer.
        </p>
        <p>
          Jouez-le embarrassé. Il répète un peu trop souvent que tout le monde va rentrer chez soi.
        </p>
        <p>
          Une dernière chose, à garder pour vous. Celui qui paie tout ça est l’archimage Vaelion Sul, un puissant mage haut-elfe. C’est le grand méchant de la campagne. Il a déjà un navire. Il lui manque la route et la clé, donc la tablette et le fragment. Les joueurs l’apprendront bien plus tard.
        </p>
      </BookSection>

      <BookSection title="Qui attend le groupe dehors">
        <p>
          Avant de jouer, ressortez vos notes des scénarios 5 et 6. Selon ce que les joueurs ont fait, il y aura plus ou moins de mercenaires dehors, et peut-être aussi des gens pour les aider.
        </p>

        <BookHeading>Les compagnons de Cassian</BookHeading>
        <p>
          Deux personnes accompagnent le capitaine partout. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj> est une jeune mage bretonne. Elle n’aime pas blesser les gens, alors elle se sert surtout de fumée et d’illusions. <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj> est un archer nordique. Il suit Cassian depuis six ans et il se plaint de tout.
        </p>
        <p>
          Cassian a parfois eu le temps d’engager un ou deux hommes de main en plus. Pour le savoir, regardez l’Avance. C’est le compteur du scénario 5, qui dit combien de jours le groupe a gagnés sur le Thalmor.
        </p>
        <RuleBox title="Combien de mercenaires attendent dehors" label="Règle">
          <p>Prenez l’Avance qui reste au groupe quand il sort de la ruine.</p>
          <p>
            <strong>2 ou plus.</strong> Cassian, Linneve et Tomas sont seuls.
          </p>
          <p>
            <strong>1.</strong> Ils ont un homme de main avec eux.
          </p>
          <p>
            <strong>0 ou moins.</strong> Ils ont deux hommes de main avec eux.
          </p>
          <p>
            <strong>Si vous n’avez que deux ou trois joueurs.</strong> Enlevez un homme de main. S’il n’y en a pas, enlevez Linneve et donnez ses répliques à Tomas. Dans ce cas, oubliez tout ce qui parle de sa fumée ou de son don pour repérer le cristal.
          </p>
        </RuleBox>
        <p>
          Regardez aussi l’Attention, le compteur qui dit à quel point le Thalmor cherche le groupe. Si elle est montée à 3 ou plus en ville, l’espion Vaelor a décrit les personnages à Cassian, et le capitaine les reconnaît tout de suite. Les joueurs comprendront qu’on les surveillait déjà avant leur départ.
        </p>

        <BookHeading>La guide Yara et sa corde bleue</BookHeading>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> est la guide de montagne qui a conduit le groupe jusqu’à la ruine. On y entre par un puits de trente mètres, et Yara avait attaché une corde bleue en haut pour les aider à descendre. Elle leur avait aussi proposé de rester faire le guet, si on la payait.
        </p>
        <p>
          Si le groupe l’a payée, elle est restée. Quand elle a vu arriver les mercenaires, elle a coupé sa corde, qui est tombée au fond du puits. C’était le signal convenu, et les personnages savent qu’on les attend en haut.
        </p>
        <p>
          Reste à savoir où est Yara. Si l’Avance était encore de 1 ou plus quand le groupe est arrivé au puits, elle a eu le temps de se cacher un peu plus bas, en haut d’une grande pente de cailloux. Sinon, les mercenaires l’ont attrapée. Elle est assise près de leurs mules, avec une couverture sur les épaules.
        </p>
        <p>
          Si personne ne l’a payée, elle est rentrée chez elle et la corde pend toujours à sa place. Les joueurs vont peut-être en conclure qu’il n’y a personne dehors. Laissez-les le croire.
        </p>

        <BookHeading>Le berger qui cherche son frère</BookHeading>
        <p>
          Avant l’arrivée du groupe, le Thalmor avait payé trois bergers du coin pour descendre les premiers dans la ruine. En réalité, il voulait voir où étaient les pièges. Deux d’entre eux y sont morts.
        </p>
        <p>
          L’un des morts avait un frère, berger lui aussi. C’est un homme en bonnet de laine, et on l’appelle le berger au bonnet. À la fin du scénario 6, il vient demander aux personnages s’ils ont vu son frère. Si vous n’avez pas encore joué cette rencontre, jouez-la maintenant.
        </p>
        <p>
          Si le groupe lui a dit la vérité, le berger au bonnet l’a prévenu que des gens armés l’attendaient, puis il est remonté dans les rochers. Il aidera les personnages une fois, quand les joueurs le voudront. Il peut faire rouler des pierres sur deux mercenaires (1d8 dégâts chacun), ou leur montrer un raccourci vers le relais du col. Ils y arrivent alors par derrière, et ils ont +2 à leur jet pour passer par l’écurie.
        </p>
        <p>
          Si le groupe lui a menti ou n’a pas voulu répondre, il est là-haut aussi, mais il est furieux. Si les personnages s’enfuient par la pente de cailloux, c’est sur eux qu’il fera rouler ses pierres.
        </p>
        <Autrement titre="Si un berger est mort par leur faute au scénario 5">
          <p>
            Au scénario 5, le groupe a pu se battre contre les bergers qui gardent le col. Si l’un d’eux y est mort, aucun berger ne vient parler aux personnages. Il y en a quand même un dans les rochers, avec ses pierres. Faites comme si le groupe lui avait menti.
          </p>
        </Autrement>

        <BookHeading>Le berger sauvé dans la ruine</BookHeading>
        <p>
          Le troisième berger était encore vivant, et le groupe l’a peut-être sorti de là. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, et Iddar si vous jouez du côté de Sentinelle. Dans ce chapitre, on l’appelle le survivant. Il tient à peine debout, donc il reste avec le groupe jusqu’à la vallée.
        </p>
        <p>
          Le berger au bonnet est tellement heureux de le revoir qu’il aidera le groupe deux fois au lieu d’une.
        </p>
      </BookSection>

      <BookSection title="Comment sortir de la ruine">
        <p>
          La journée se termine et le groupe est encore sous terre. Avant de sortir, laissez-le souffler dix minutes. Chaque personnage récupère 1d6 de Santé et 2 de Magie, sauf s’il s’est déjà reposé depuis le dernier combat.
        </p>
        <p>
          Voici à quoi ressemble l’extérieur. Le puits s’ouvre au milieu d’un plateau de pierre nue, au pied d’une falaise. Un seul sentier en part, vers l’ouest. Il entre tout de suite dans un couloir de roche, long de vingt pas et large de deux. On l’appelle le goulet.
        </p>
        <p>
          Au milieu du goulet, la paroi de gauche s’est effondrée. À sa place, il y a une grande pente de cailloux qui descend jusqu’à la vallée. C’est l’éboulis, et on peut s’enfuir par là. En face, à droite, une corniche longe la falaise, six mètres au-dessus du sentier. Partout ailleurs, le plateau tombe à pic. Les bergers grimpent par une paroi, mais avec un sac sur le dos, on s’y tuerait.
        </p>
        <Plan id="act-ii/courtesy-of-steel" cle="dehors" />
        <p>
          Tomas, l’archer, est couché sur cette corniche. Cassian et Linneve attendent au bout du goulet, près de leurs mules, avec les hommes de main s’il y en a.
        </p>
        <p>
          Les joueurs peuvent sortir par le puits, sortir par une porte cachée dans la falaise, ou rester en bas et attendre. Demandez-leur ce qu’ils font, puis ouvrez la partie qui correspond.
        </p>
        <Autrement titre="Si le groupe a dormi dans la ruine">
          <p>
            Il sort le matin, et Cassian l’attend depuis la veille au soir. Son rendez-vous au relais est repoussé à la nuit suivante. Le reste ne change pas.
          </p>
        </Autrement>
        <RuleBox title="Quand un jet est raté de peu" label="Rappel">
          <p>
            Dans les choix de ce chapitre, « Raté » veut dire qu’il manque 5 points ou plus. S’il manque de 1 à 4 points, le personnage y arrive quand même, mais vous ajoutez un petit ennui. Quand un choix a déjà son ennui, on vous le donne.
          </p>
        </RuleBox>

        <BookHeading>Remonter par le puits</BookHeading>
        <p>
          On remonte par des échelons, un par un, en s’accrochant des deux mains. Si vous jouez du côté de Haltevoie, il y a du brouillard en haut et on ne voit pas à dix pas. Du côté de Sentinelle, le soleil se couche juste en face et tout le monde plisse les yeux.
        </p>
        <p>
          Les joueurs ne savent pas forcément qu’on les attend. S’ils disent qu’ils sont prudents, voici ce qu’ils peuvent faire avant d’entrer dans le goulet. Pour chaque jet, il suffit qu’un seul personnage réussisse.
        </p>
        <Choix
          options={[
            {
              quoi: 'Regarder les traces autour du puits',
              test: 'Perception DD 12',
              suite: 'Des gens en bottes sont passés par ici tout à l’heure. Dites aux joueurs combien ils sont. Le groupe sait maintenant qu’on l’attend.',
              rate: 'il y a tellement de traces mélangées qu’on ne comprend rien.'
            },
            {
              quoi: 'Observer le goulet de loin',
              test: 'Perception DD 15',
              suite: 'Le personnage voit Tomas couché sur sa corniche et il avertit les autres. S’il y a une bagarre, le groupe agira en premier, sans faire le jet habituel. Le DD descend à 12 si le groupe se doute déjà de quelque chose, parce qu’il a trouvé la corde de Yara par terre, parlé au berger ou compté les traces de bottes.',
              rate: 'personne ne voit l’archer. S’il y a une bagarre, les mercenaires agiront en premier.'
            },
            {
              quoi: 'Regarder par terre à l’entrée du goulet',
              suite: 'Il y a un jeton de laiton coincé sous une pierre, avec trois plumes gravées dessus. Tomas l’a posé là comme repère, pour bien viser. Si un personnage déplace le jeton, la première flèche de Tomas ratera sa cible.'
            }
          ]}
        />
        <p>
          Dès que les personnages entrent dans le goulet, Cassian vient à leur rencontre. Passez à « Cassian barre le chemin ».
        </p>

        <BookHeading>Sortir par la porte de la falaise</BookHeading>
        <p>
          La ruine a une deuxième sortie. Un escalier caché monte jusqu’à une grande porte, dans la falaise, au-dessus du goulet. Cassian croit qu’elle est condamnée, donc personne ne la surveille. Le survivant connaît cet escalier et il le montre au groupe. Sans lui, il faut chercher pendant une heure pour le trouver.
        </p>
        <p>
          Derrière la porte, une rampe descend jusqu’à la corniche. Les personnages arrivent dans le dos de Tomas, qui regarde de l’autre côté.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’approcher de Tomas sans bruit',
              test: 'Furtivité DD 12, tout le groupe ensemble',
              suite: 'Tomas ne les a pas entendus. Ils peuvent l’attaquer en premier, avec 1d6 dégâts de plus. Ils peuvent aussi le menacer sans le blesser et appeler Cassian de là-haut. Dans ce cas, ils ont +2 à leurs jets de Discours contre le capitaine.',
              rate: 'Tomas se retourne et crie. Cassian lève la tête et la discussion commence, mais tout le monde est sur les nerfs.'
            },
            {
              quoi: 'L’appeler tranquillement',
              suite: 'Tomas sursaute, jure et lève les mains. D’en bas, Cassian demande que personne ne fasse de bêtise. Le groupe n’a pas de bonus, mais personne n’est fâché.'
            }
          ]}
        />
        <p>
          Jouez ensuite la discussion avec Cassian. Il est en bas dans le goulet et les personnages sont au-dessus de lui.
        </p>

        <BookHeading>Attendre les mercenaires dans la ruine</BookHeading>
        <p>
          Le groupe peut aussi rester en bas, dans le noir. Comme Cassian a un rendez-vous, il finit par perdre patience. Au bout d’une heure, il descend par le puits avec tous ses compagnons.
        </p>
        <Choix
          options={[
            {
              quoi: 'Remettre en marche les pièges de la ruine',
              suite: 'C’est possible si le groupe n’a pas éteint les machines au scénario 6. Chaque piège met un homme de main hors de combat, ou inflige 1d8 dégâts à Cassian, Linneve ou Tomas. Dès le premier piège, Cassian crie dans le noir qu’il voudrait parler. Jouez alors la discussion avec lui dans les couloirs.'
            },
            {
              quoi: 'Les laisser passer et sortir derrière eux',
              test: 'Furtivité DD 12',
              suite: 'Dehors, il n’y a plus personne dans le goulet. Si Yara est prisonnière, le groupe la détache en passant. Il rentre avec toutes ses trouvailles, sans avoir rencontré Cassian ni vu sa lettre. Passez directement à la soirée autour du feu.',
              rate: 'les deux groupes se cognent au détour d’un couloir. Cassian s’excuse, puis il commence à parler.'
            }
          ]}
        />
        <p>
          Si on se bat sous terre, les couloirs sont si étroits qu’un seul mercenaire peut attaquer à la fois.
        </p>
      </BookSection>

      <BookSection title="Cassian barre le chemin">
        <p>
          C’est la grande scène du chapitre, prenez votre temps. Cassian veut éviter le combat, donc tout peut se négocier tant que personne ne sort son arme.
        </p>
        <ALire>
          <p>
            Le sentier descend entre deux murs de roche et vous marchez deux par deux. Après la chaleur de la ruine, l’air vous gèle les oreilles. Plus bas, un homme sort de l’ombre et s’arrête au milieu du passage. Il écarte les bras pour montrer ses mains vides.
          </p>
          <p>
            Il a la quarantaine, une barbe courte et un foulard couleur de poussière. Une jeune femme en manteau de mage s’est arrêtée quelques pas derrière lui. L’homme vous compte et il regarde vos sacs. Puis il lève les yeux vers la falaise, juste au-dessus de vous, et il fait un petit signe de tête à quelqu’un.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="goulet" />
        <p>
          C’est Cassian. La jeune femme est Linneve, sa mage. Il commence par prendre des nouvelles, et il attend vraiment la réponse.
        </p>
        <p>
          « Bonjour. Tout le monde va bien ? Pas de blessé ? »
        </p>
        <p>
          « Tant mieux. Je m’appelle Cassian Vel. On me paie pour rapporter une tablette en métal et un cristal bleu, et je crois que vous les avez. Vous les posez par terre et vous rentrez chez vous. J’ai un archer là-haut, je préfère vous le dire tout de suite. »
        </p>
        <p>
          Pendant la conversation, faites-lui dire qu’on l’attend au relais du col avant l’aube. Si les joueurs perdent quelque chose ce soir, ils sauront où aller le chercher.
        </p>
        <p>
          Décrivez aussi sa grosse bague. On y voit trois plumes autour d’un œil. C’est le même dessin que sur le cachet du dossier d’Ammar, les papiers volés au Thalmor que le groupe a trouvés au tout début de la campagne. Le Thalmor a prêté cette bague à Cassian pour qu’on lui obéisse. Si un personnage la reconnaît et lui dit en face pour qui il travaille, le capitaine rougit et cache sa main dans son dos. Le groupe a +2 à son premier jet de Discours contre lui.
        </p>
        <p>
          Si Yara est sa prisonnière, il le dit tout de suite, comme si c’était une bonne nouvelle. « Votre guide est avec nous. Elle a mangé. Elle repartira avec vous, évidemment. » Les joueurs vont croire à une menace. Pourtant Cassian est sincère, et il libérera Yara même si on se bat.
        </p>
        <p>
          Laissez les joueurs répondre. Voici ce qu’ils peuvent essayer pour s’en sortir sans combat.
        </p>

        <BookHeading>Passer un marché avec lui</BookHeading>
        <p>
          Cassian doit rapporter quelque chose pour être payé, et il n’est pas difficile. Il accepte chacun de ces trois marchés sans jet de dés. Mais tout ce qu’on lui donne ira au Thalmor. Dites-le clairement aux joueurs avant qu’ils se décident.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui laisser une copie de la tablette',
              prix: 'Le Thalmor aura la route de Masser',
              suite: 'On pose une feuille de papier sur le métal, on frotte avec du fusain, et le dessin apparaît. Une demi-heure plus tard, le groupe repart avec la tablette et le fragment. La route était gravée sur un coin de la tablette. Si ce coin s’est cassé dans la ruine, la copie ne sert à rien au Thalmor, et Cassian ne s’en rend pas compte.'
            },
            {
              quoi: 'Lui donner le fragment',
              prix: 'Le Thalmor aura la clé',
              suite: 'Le groupe garde la tablette. Cassian racontera qu’il l’a trouvée en miettes. Les personnages pourront reprendre le cristal cette nuit au relais du col, ou au scénario 9, dans le port d’Anvil.'
            },
            {
              quoi: 'Lui donner la tablette et le fragment',
              prix: 'Le Thalmor aura les deux',
              suite: 'Cassian remercie, ramasse les deux objets et s’écarte pour les laisser passer. Le groupe pourra encore tout reprendre cette nuit, au relais du col.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a laissé le fragment dans la ruine">
          <p>
            Les personnages peuvent simplement le dire à Cassian. Linneve a un don, elle entend l’éthérium quand il est tout près. Elle tend l’oreille vers leurs sacs et confirme que le cristal n’y est pas. Le cristal suffit à Cassian pour se faire payer, donc il laisse passer le groupe et descend le chercher.
          </p>
          <p>
            Deux heures plus tard, il remonte le puits en s’accrochant aux échelons. Si les personnages l’attendent en haut, il est mal placé pour discuter et ils ont +2 pour lui parler. S’ils sont partis, il emporte le cristal au relais du col.
          </p>
        </Autrement>

        <BookHeading>Lui donner un faux cristal</BookHeading>
        <p>
          Cassian ne connaît rien aux vieilles machines ni aux cristaux, donc on peut essayer de le tromper. Le problème, c’est Linneve. À moins de dix pas, elle entend l’éthérium chanter, une seule note très basse. Si le groupe a le fragment sur lui, elle regarde déjà le bon sac en penchant la tête. Décrivez-le aux joueurs pour qu’ils se méfient.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner de faux objets',
              test: 'Discours DD 14',
              suite: 'Un caillou bleu, un bout de laiton et une bonne histoire suffisent. Cassian s’en va avec, et le groupe garde tout. S’il manque de 1 à 4 points, il a un doute et il demande aussi une copie de la tablette. Attention, si Linneve entend le vrai cristal, elle prévient son capitaine et la ruse échoue. Il faut donc la mettre de leur côté avant, ou avoir caché le fragment ailleurs.',
              rate: 'Cassian soupire et leur rend le caillou. Derrière lui, Linneve prépare un sort.'
            },
            {
              quoi: 'Dire qu’ils n’ont rien trouvé',
              test: 'Discours DD 14',
              suite: 'Il faut avoir caché les objets avant de sortir, au fond de la ruine par exemple. Cassian fait ouvrir les sacs et ne trouve qu’un livre dont il ne veut pas. Il va annoncer au relais que la ruine était vide, et le groupe n’a plus qu’à revenir chercher ses affaires. S’il manque de 1 à 4 points, il laisse Tomas près du puits, et il faut attendre le matin.',
              rate: 'il n’en croit pas un mot. Il laisse partir le groupe et descend fouiller avec Linneve, qui entend le cristal de loin. Deux heures plus tard, il remonte par les échelons avec tout ce qui était caché. Si les personnages l’attendent en haut, il est mal placé pour discuter et ils ont +2 pour lui parler.'
            },
            {
              quoi: 'Mettre Linneve dans la confidence',
              suite: 'Elle entend cette note depuis qu’elle est petite, et personne ne l’a jamais crue. Si on lui laisse tenir le cristal un moment, elle est si contente qu’elle ne dira rien à Cassian.'
            }
          ]}
        />

        <BookHeading>Lui raconter ce qui est arrivé aux bergers</BookHeading>
        <p>
          Cassian sait que trois bergers sont descendus avant lui. Quand il a demandé de leurs nouvelles, le Thalmor a changé de sujet. Les personnages, eux, savent la vérité : on les a payés, puis on les a envoyés mourir dans les pièges. S’ils racontent cette histoire à Cassian, il les arrête.
        </p>
        <p>
          « Attendez. Une minute, s’il vous plaît. » Il regarde Tomas sur sa corniche, puis Linneve. « Ces bergers, on les avait payés. Comme nous. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre que ses amis seront les suivants',
              test: 'Discours DD 14',
              suite: 'Cassian renonce à son contrat et laisse passer le groupe avec toutes ses trouvailles. Il leur fait même lire sa lettre, avec l’ordre de tuer les témoins. Ensuite il la range, parce qu’il veut garder une preuve si le Thalmor s’en prend à lui un jour. S’il manque de 1 à 4 points, il lui faut quand même une copie de la tablette.',
              rate: 'il pense qu’ils ont inventé cette histoire pour l’attendrir. Il réclame les objets une dernière fois.'
            },
            {
              quoi: 'Faire parler le survivant',
              suite: 'Le berger sauvé dans la ruine raconte comment son ami à la veste verte est mort dans le couloir aux lames. Le groupe a +2 au jet pour convaincre Cassian.'
            },
            {
              quoi: 'Lui montrer un ordre de Vaelion Sul',
              suite: 'Le dossier d’Ammar contient trois feuilles. Sur la troisième, Vaelion Sul ordonne de faire taire tous ceux qui ont lu ses comptes. Si le groupe l’a encore, il peut tenter le jet pour convaincre Cassian, même s’il ne sait rien des bergers.'
            }
          ]}
        />

        <BookHeading>Découvrir la lettre dans sa poche</BookHeading>
        <p>
          Chaque fois que quelqu’un dit le mot « témoin », Cassian touche la poche de sa veste sans s’en rendre compte. C’est là qu’il garde ses ordres. Un personnage le remarque s’il réussit un jet de Perception DD 13.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la lettre',
              test: 'Vol à la tire DD 14',
              suite: 'Il faut que Cassian soit tout près, par exemple parce que les personnages le laissent fouiller leurs sacs. S’ils réussissent, ils ont la lettre et il n’a rien senti. S’il manque de 1 à 4 points, elle se déchire. Le voleur n’a que le bas de la feuille, avec la dernière phrase, la signature et le cachet.',
              rate: 'Cassian attrape le poignet du voleur. Il a l’air plus triste que fâché.'
            },
            {
              quoi: 'Retourner Tomas ou Linneve contre lui',
              test: 'Discours DD 13',
              suite: 'Celui des deux à qui on a parlé pose son arme et quitte le goulet. On peut aussi essayer en plein combat. Si le groupe lui montre la lettre entière, il n’y a pas besoin de jet.',
              rate: 'il hésite un tour, puis il reste. Cassian a tout vu.'
            },
            {
              quoi: 'Lire la lettre à voix haute',
              suite: 'Il faut avoir la lettre entière. Lisez le texte ci-dessous aux joueurs, puis jouez la dispute qui suit. À la fin, les mercenaires refusent de se battre et Cassian laisse passer le groupe sans rien demander.'
            }
          ]}
        />
        <RuleBox title="Ce qui est écrit dans la lettre" label="À lire aux joueurs">
          <p>
            « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les empires. V. S. »
          </p>
        </RuleBox>
        <p>
          Lisez lentement la phrase sur le ciel. Vaelion Sul la met à la fin de toutes ses lettres. Au scénario 9, les joueurs l’entendront la prononcer lui-même, et ils doivent la reconnaître. Si on demande à Cassian qui est V. S., il répond sans se faire prier : l’archimage Vaelion Sul.
        </p>
        <p>
          Voici la dispute, si quelqu’un a lu la lettre à voix haute. C’est Tomas qui réagit le premier. Là-haut, il a baissé son arc.
        </p>
        <p>
          « C’est quoi, ça ? Capitaine, c’est quoi, cette histoire de témoins ? On devait les tuer ? »
        </p>
        <p>« C’est écrit dans le contrat, répond Cassian. J’allais vous en parler. »</p>
        <p>« Quand ? »</p>
        <p>« Après. Quand on aurait été payés. » Cassian regarde ses bottes. « Je ne comptais pas le faire, Tomas. »</p>
        <p>
          « Et nous ? demande Linneve. On l’a vue, la ruine. On est assis devant depuis des heures. Ce V. S., il comptait faire quoi de nous, après ? »
        </p>
        <p>Cassian ouvre la bouche et ne trouve rien à répondre.</p>
      </BookSection>

      <BookSection title="Si on se bat dans le goulet">
        <p>
          Le combat commence si un personnage sort son arme, si Cassian découvre un mensonge ou si le groupe refuse tout ce qu’il propose. « Dommage », dit-il, et il tire son épée.
        </p>
        <p>
          Demandez aussitôt aux joueurs qui porte la tablette et qui porte le fragment. Il faut deux personnages différents. C’est important, parce que les mercenaires ne cherchent à tuer personne. Ils veulent les sacs.
        </p>
        <p>
          Linneve commence par remplir le goulet de fumée. Tomas râle, parce qu’il déteste tirer là-dedans, et il vise les jambes de celui qui porte la tablette. Pendant ce temps, Cassian traverse la fumée et marche droit sur lui pour lui arracher son sac. Si un porteur s’enfuit, Tomas ne vise plus les jambes et il tire pour de bon.
        </p>
        <RuleBox title="Se battre dans le goulet" label="Règle">
          <p>
            <strong>La fumée.</strong> Tout le monde a -2 pour attaquer à distance, dans les deux camps. Pour esquiver une flèche de Tomas, il suffit donc de faire 11 au lieu de 13, et 12 au lieu de 14 pour les éclairs de Linneve.
          </p>
          <p>
            <strong>Le passage étroit.</strong> Deux personnes seulement peuvent se tenir côte à côte.
          </p>
          <p>
            <strong>Le sac.</strong> Quand le porteur rate sa défense contre Cassian, il ne reçoit pas de dégâts. Par contre, il doit réussir un jet d’Athlétisme DD 14 pour garder son sac. S’il manque de 1 à 4 points, il garde le sac et reçoit les dégâts.
          </p>
          <p>
            <strong>La retraite.</strong> Dès que Cassian a un des deux sacs, il siffle et tous les mercenaires courent vers les mules. Les joueurs ont un seul tour pour l’arrêter. Après, il est trop loin.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Grimper jusqu’à Tomas',
              test: 'Athlétisme DD 12',
              prix: '1 tour',
              suite: 'En face de l’éboulis, des rochers tombés forment comme un escalier jusqu’à la corniche. Dès qu’un personnage arrive près de lui, Tomas jette son arc et lève les mains.',
              rate: 'les cailloux roulent et le personnage redescend avec eux. Il pourra réessayer au tour suivant.'
            },
            {
              quoi: 'Pousser le rocher de la corniche',
              suite: 'Il faut d’abord être monté sur la corniche. Le rocher tombe dans le goulet et inflige 1d8 dégâts à deux mercenaires. Il n’y en a qu’un, donc on ne peut le faire qu’une fois.'
            },
            {
              quoi: 'Appeler le berger au bonnet',
              suite: 'Il est dans les rochers, de l’autre côté du goulet. Il ne vient que si le groupe lui a dit la vérité sur son frère. Ses pierres infligent 1d8 dégâts à deux mercenaires.'
            }
          ]}
        />
        <p>
          Cassian abandonne quand il lui reste 11 de Santé ou moins, ou dès que Tomas et Linneve ne peuvent plus se battre. Il pose son épée. « Bon. C’est fini. Laissez-moi emmener mes blessés, s’il vous plaît. » Sa veste s’est déchirée pendant la bagarre et elle est restée sur les cailloux. Les personnages trouvent la lettre dans la poche.
        </p>
        <p>
          Demandez aux joueurs ce qu’ils font de lui. Ils vont le recroiser, et il se souviendra de leur réponse.
        </p>
        <Choix
          titre="Que faire de Cassian battu"
          options={[
            {
              quoi: 'Le laisser partir avec ses blessés',
              suite: 'Il les remercie, un peu gêné. Il n’ira pas au relais, puisqu’il n’a rien à livrer. Le Thalmor va le chercher pour avoir laissé des témoins, et il n’oubliera pas que le groupe l’a épargné.'
            },
            {
              quoi: 'Lui prendre ses armes et ses mules',
              suite: 'Le groupe gagne de quoi s’équiper. Cassian redescend à pied, devant ses compagnons, en portant ceux qui ne peuvent pas marcher. Personne n’engage une troupe sans armes, alors il est obligé de retourner chez le Thalmor. Notez que le groupe a humilié Cassian.'
            }
          ]}
        />
        <Autrement titre="Si Cassian est capturé ou tué">
          <p>
            Le groupe trouve sur lui la lettre et la bague aux trois plumes. S’il est prisonnier, il supplie qu’on laisse partir Tomas et Linneve, et il faut bien le relâcher avant la ville. Ça compte comme si le groupe l’avait laissé partir. Un personnage qui porte la bague peut se faire passer pour un collègue auprès d’un espion du Thalmor, le temps d’une conversation.
          </p>
        </Autrement>

        <BookHeading>S’enfuir par la pente de cailloux</BookHeading>
        <p>
          Le groupe peut s’enfuir à tout moment par l’éboulis, la grande pente qui part du milieu du goulet et descend jusqu’à la vallée. Tout le monde arrivera en bas, même le survivant, qu’on porte sur le dos. Les dés servent à savoir qui se blesse et qui perd son sac en route.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dévaler la pente',
              test: 'Athlétisme ou Survie DD 12',
              suite: 'Chaque personnage fait son jet. Si le berger est en colère contre eux, il leur jette des pierres et le DD monte à 14. Les mercenaires ne les suivent pas dans la pente.',
              rate: 'le joueur choisit. Soit son personnage reçoit 1d6 dégâts, soit son sac reste accroché dans la pente et les mercenaires le ramassent.'
            },
            {
              quoi: 'Suivre les signes de Yara',
              suite: 'Si la guide a eu le temps de se cacher en haut de l’éboulis, elle leur montre où poser les pieds. Tout le monde a +2.'
            }
          ]}
        />
        <p>
          Si la tablette ou le fragment étaient dans un sac perdu, Cassian les emporte au relais du col. S’il avait capturé Yara, il la libère comme promis. Elle rejoint le groupe une heure plus tard, en se frottant les poignets.
        </p>

        <BookHeading>Si le groupe perd le combat</BookHeading>
        <p>
          Si les personnages se rendent ou sont battus, Cassian prend la tablette et le fragment. Il fait soigner les blessés, puis il fait attacher tout le monde. Avant de partir, il plante un couteau dans le sol, un peu plus loin. En rampant, les personnages l’atteignent en dix minutes et coupent leurs cordes.
        </p>
        <p>Les joueurs entendent la conversation. C’est encore Tomas qui râle.</p>
        <p>« Vous leur laissez un couteau ? »</p>
        <p>« Il va geler, cette nuit », répond Cassian.</p>
        <p>« Ils vont nous courir après, capitaine. Ils savent qu’on va au relais. »</p>
        <p>« Oui, c’est possible. Prends les mules, s’il te plaît. »</p>
      </BookSection>

      <BookSection title="Reprendre les objets au relais du col">
        <p>
          Jouez cette partie si Cassian est reparti avec la tablette, le fragment ou une copie, et si les joueurs veulent les reprendre. Sinon, passez directement à la soirée autour du feu. Sur la route, ils ne le rattrapent pas, parce qu’il a des mules et qu’il connaît le chemin.
        </p>
        <p>
          Le relais du col est une grosse auberge au bord de la route, tenue par un vieux veilleur sourd. La porte d’entrée, au sud, donne dans la salle commune. À côté de la salle, il y a une écurie. On peut y entrer de l’extérieur par une porte de derrière, au nord, et une petite porte la relie à la salle.
        </p>
        <p>
          La seule fenêtre donne à l’est, sur la cour. Les compagnons de Cassian dorment à l’étage et n’entendent rien.
        </p>
        <ALire>
          <p>
            Vous arrivez une heure avant le jour, les doigts gelés. Une seule fenêtre est éclairée. Au fond de la salle, Cassian est assis devant un très jeune Haut-Elfe qui a encore de la boue jusqu’aux genoux. Une sacoche est posée entre eux.
          </p>
          <p>
            Près de l’entrée, deux voyageurs ne boivent pas leur bière. Ils se tiennent très droits et leurs bottes sont exactement les mêmes.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="relais" />
        <p>
          Le jeune elfe est le courrier du Thalmor. Il s’est perdu en route et il vient d’arriver. C’est la première fois qu’on lui confie une affaire sérieuse, alors il écrit son rapport avec beaucoup de soin. Les deux voyageurs sont ses soldats. Ce que le groupe veut reprendre est dans la sacoche.
        </p>
        <p>
          Si les personnages s’approchent de la fenêtre, ils entendent toute la conversation. Le courrier est en train de remplir son papier.
        </p>
        <p>« Et les témoins ? Il est écrit qu’il ne doit pas en rester. Je dois noter que c’est fait. »</p>
        <p>« Notez que je voudrais être payé », répond Cassian.</p>
        <p>
          « Oui, bien sûr. Mais la case vide, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »
        </p>
        <p>« Je comprends très bien. L’argent d’abord. »</p>
        <p>
          Les témoins, ce sont les personnages. S’ils ne le savaient pas encore, ils découvrent que Cassian avait l’ordre de les tuer, qu’il n’a pas obéi et qu’il essaie de le cacher. Sa lettre est dépliée sur la table, à côté de la sacoche, sauf si le groupe la lui a déjà prise.
        </p>

        <BookHeading>Voler la sacoche</BookHeading>
        <Choix
          options={[
            {
              quoi: 'Passer par l’écurie',
              test: 'Furtivité DD 13',
              suite: 'On entre par la porte de derrière et on se glisse jusqu’à la petite porte de la salle. Dès que les deux soldats tournent la tête, on attrape la sacoche et la lettre sur la table.',
              rate: 'les soldats surprennent le voleur avant qu’il ait touché la table.'
            },
            {
              quoi: 'Entrer comme un simple voyageur',
              test: 'Vol à la tire DD 14',
              suite: 'Le personnage salue le veilleur, passe près de la table du fond et prend la sacoche et la lettre sans que personne le remarque.',
              rate: 'une main se pose sur l’épaule du voleur. C’est l’un des soldats.'
            },
            {
              quoi: 'Demander son aide au berger au bonnet',
              suite: 'C’est possible s’il est leur ami et s’il ne les a pas encore aidés ce soir. Il ouvre l’écurie et lâche les mules dans la cour. Tout le monde court à la fenêtre, et le groupe prend la sacoche sans faire de jet.'
            }
          ]}
        />
        <p>
          S’il manque de 1 à 4 points à un de ces jets, le voleur a la sacoche, mais les soldats l’ont vu.
        </p>
        <p>
          S’il y a une bagarre, les personnages n’affrontent que ces deux soldats. S’ils gagnent, ils repartent avec la sacoche. Le courrier se cache sous la table. Cassian garde les mains bien à plat et ne bouge pas. Il a livré ce qu’on lui demandait, et le reste ne le regarde plus.
        </p>

        <BookHeading>Parler à Cassian dans la cour</BookHeading>
        <p>
          Les personnages peuvent aussi frapper doucement au carreau. Cassian les reconnaît. Il sort seul, referme la porte derrière lui et souffle dans ses mains. Il en a assez du Thalmor et il est prêt à les écouter.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le payer pour qu’il s’en aille',
              prix: '100 septims',
              suite: 'Il réveille ses compagnons, dit au courrier qu’ils vont prendre l’air et ne revient pas. Le courrier reste seul avec ses deux soldats et il s’affole. Le groupe a +2 à son prochain jet pour prendre la sacoche.'
            },
            {
              quoi: 'Lui promettre un service',
              prix: 'Une dette envers Cassian',
              suite: 'Il s’en va avec ses compagnons sans demander une pièce, et le groupe a le même +2 pour prendre la sacoche. Notez bien cette dette, il viendra la réclamer au scénario 9.'
            }
          ]}
        />

        <BookHeading>Si le groupe ne reprend pas la sacoche</BookHeading>
        <p>
          Si le vol a raté, ou si personne n’est venu au relais, le courrier repart au matin avec la sacoche. Sur la route, il rejoint quatre soldats et un convoi de caisses. Il y a trop de gardes pour attaquer. Si les personnages le suivent un moment, ils apprennent que tout part pour Anvil, un port de l’Empire, loin au sud.
        </p>
        <p>
          Voici pourquoi le convoi va là-bas. À Anvil, la douane a saisi une énorme pierre d’éthérium qui appartenait au Thalmor. Quand on rapproche deux morceaux d’éthérium, ils se mettent à vibrer. Le Thalmor compte donc se servir du fragment pour reconnaître sa pierre parmi toutes les caisses de la douane. Les joueurs ne le savent pas encore, gardez-le pour vous.
        </p>
        <p>
          Le groupe pourra reprendre le fragment à Anvil, au scénario 9. La tablette, elle, prend le bateau pour Alinor, la capitale des Hauts-Elfes, et personne ne la reverra.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Il essaie d’arracher le sac du porteur. Il se retire quand il lui reste 11 de Santé.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'De la fumée au premier tour, puis des éclairs. Elle se rend si un personnage arrive jusqu’à elle.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Tant qu’il est sur la corniche, il a +2 en Garde contre les tirs.' },
          { nom: 'Homme de main', nombre: '0 à 2, selon l’Avance', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2, au relais', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'On ne peut pas négocier avec lui.' }
        ]}
      />

      <BookSection title="Une soirée autour du feu">
        <p>
          Cette scène termine l’acte II et elle se joue dans tous les cas. Le lendemain soir, sur le chemin du retour, le groupe repasse devant la borne sept. C’est une vieille pierre dressée au bord de la route des mines, celle qui lui avait permis de trouver la ruine. Si le survivant était avec eux, il est déjà rentré chez lui.
        </p>
        <p>
          Quelqu’un les attend à côté de la borne. C’est leur contact en ville, la personne qui les aide depuis le scénario 4 à comprendre ce que cherche le Thalmor. Si vous jouez du côté de Haltevoie, c’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Du côté de Sentinelle, c’est le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Et si ce contact a été arrêté au scénario 4, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> est venue à sa place.
        </p>
        <ALire>
          <p>
            Il y a un feu à côté de la borne, et une carriole au bord du chemin. Quelqu’un se lève et tend une lanterne vers vos visages, l’un après l’autre. Vous entendez un long soupir. Il y a de la soupe, du pain dans un linge et des couvertures pour tout le monde.
          </p>
          <p>
            La nuit est claire. Masser est montée au-dessus de la montagne, énorme et rouge. Vous l’avez vue toute votre vie. Un jour, des gens ont commencé à construire un bateau pour y aller.
          </p>
        </ALire>
        <p>
          Les répliques qui suivent sont écrites pour Celinne. Si vous jouez Salim, il dit la même chose en marchant autour du feu. Nahla la dit deux fois plus vite.
        </p>
        <p>
          « Des hommes du Thalmor surveillent les portes de la ville. J’ai compté vos jours de marche, et j’ai préféré vous arrêter ici. Mangez, d’abord. »
        </p>
        <p>
          Laissez les joueurs vider leurs sacs devant le feu et raconter leur journée. Pendant ce temps, Celinne lit longtemps le journal des ingénieurs, en suivant les lignes du doigt. Puis elle explique ce qu’elle a compris. C’est le moment de remettre l’histoire en ordre, alors vérifiez que toute la table suit.
        </p>
        <p>
          « Je récapitule, vous me dites si je me trompe. Les Dwemers, le peuple qui a construit votre ruine, fabriquaient un navire pour aller sur Masser. Sur la lune, oui. J’ai relu trois fois. »
        </p>
        <p>
          « Il leur fallait deux morceaux d’éthérium. Le petit, c’est votre cristal bleu, et il ouvre une machine qui est là-haut. Laquelle, le journal ne le dit pas. Le gros devait faire voler le navire. Celui-là, je ne sais pas où on peut en trouver un. »
        </p>
        <p>
          Elle ferme le journal. « Le Thalmor veut y aller aussi. Il a brûlé un fort et envoyé trois bergers à la mort pour ça. Et en même temps, il assemble sa machine à Alinor, celle dont je vous ai parlé en ville. Ce sont deux affaires différentes. »
        </p>
        <p>
          « Je ne sais pas ce qu’il cherche sur cette lune. J’aimerais bien que quelqu’un y arrive avant lui. »
        </p>
        <p>
          Un joueur va sûrement demander si elle pense à eux. Elle a déjà réfléchi à la suite.
        </p>
        <p>
          « Vous avez une autre idée ? Chez nous, personne ne sait lire la moitié de ces pages, et personne n’a de quoi payer un navire. À la Cité impériale, il y a deux écoles de mages, le Synode et le Collège des Murmures. Et il y a l’Empire. »
        </p>

        <BookHeading>Pourquoi aller demander de l’aide à l’Empire</BookHeading>
        <p>
          Les joueurs vont râler, et on les comprend. Au scénario 1, ils ont croisé Ammar al-Rihad, un comptable prisonnier dans le même fort qu’eux. Il était venu prévenir l’Empire de ce que préparait le Thalmor, et l’Empire l’avait enfermé pour le faire taire. Laissez-les discuter. Celinne ne défend personne.
        </p>
        <p>
          « Je sais ce qu’ils ont fait à Ammar. Il est arrivé tout seul, avec trois feuilles de papier. Vous, vous avez un journal en métal que tous les savants de la ville voudront toucher. Allez voir plusieurs personnes. Et ne signez rien le premier jour. »
        </p>
        <p>
          Au scénario 1, le groupe a peut-être pris une lettre dans le bureau du capitaine du fort. Elle est signée du conseiller Daro, un homme puissant de la capitale, qui donnait l’ordre de cacher Ammar. Si les joueurs l’ont, rappelez-la-leur. Ils savent déjà de qui se méfier.
        </p>
        <p>
          Si certains refusent encore d’y aller, dites-leur qu’écouter une offre n’engage à rien. Au scénario 8, ils pourront dire non à tout le monde.
        </p>

        <BookHeading>Si le groupe a perdu quelque chose</BookHeading>
        <p>
          Les joueurs qui ont perdu un objet vont croire que tout est fichu. Celinne les rassure. Ne jouez que les répliques qui concernent votre groupe.
        </p>
        <p>
          <strong>La tablette est perdue.</strong> « Le journal décrit le même navire. On vous écoutera. Pour la route, il faudra fouiller les archives de l’Empire. »
        </p>
        <p>
          <strong>Le Thalmor connaît la route de la lune.</strong> « Alors il faudra aller plus vite que lui. »
        </p>
        <p>
          <strong>Le fragment est perdu.</strong> « À la Cité, demandez aux douaniers. Ils notent tout ce qui passe dans les ports. »
        </p>
        <p>
          <strong>Personne n’a lu la lettre de Cassian.</strong> Celinne sort un billet froissé. C’est l’ordre que le Thalmor lui a envoyé pour qu’elle réserve ses livres. Salim, lui, a gardé celui qui accompagnait le contrat de son entrepôt, et Nahla a sauvé ce papier quand le contact a été arrêté. Il porte le cachet aux trois plumes et il finit par ces mots : « Le ciel n’attend pas les empires. V. S. » Elle connaît ces initiales, ce sont celles de l’archimage Vaelion Sul. Jouez bien ce passage, parce que les joueurs doivent avoir entendu cette phrase avant l’acte III.
        </p>

        <BookHeading>Le départ pour la capitale</BookHeading>
        <p>
          Celinne leur laisse la carriole, les couvertures et de quoi manger. Elle rentrera au matin avec des marchands. Elle promet d’écrire tout de suite aux deux écoles de mages pour annoncer leur visite, et elle croit bien faire. Malheureusement, ses lettres seront ouvertes au palais. Vous en verrez les conséquences au scénario 8.
        </p>
        <p>
          La guide Yara resserre une sangle de la carriole et montre la route de l’est, qui évite la ville. « Trois semaines. Un peu moins s’il ne neige pas. » Si Yara n’est pas là, Celinne le dit à sa place.
        </p>
        <p>
          Pour finir, demandez à chaque joueur ce que son personnage regarde avant de s’endormir. Ce peut être la borne, la lune ou le chemin. Arrêtez la séance sur la dernière réponse. Le scénario 8 reprend trois semaines plus tard, sur le pont de la Cité impériale, où quelqu’un les attend déjà.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense. Chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir, puis encore +1 parce que l’acte II est terminé.
        </p>
        <p>
          Ensuite, cochez ce qui s’est passé à votre table. Notez surtout qui a la tablette, qui a le fragment et qui a la lettre de Cassian.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a gardé la tablette et le fragment.', change: 'Il a la route de la lune et la clé de la machine. À la Cité impériale, il a +2 pour convaincre les gens que ces objets intéressent.', quand: 'Scénario 8' },
            { fait: 'Le Thalmor a la tablette, ou une copie avec la route.', change: 'L’archimage Vaelion Sul sait où se poser sur Masser. Sur la lune, il agira en premier. Si le groupe a repris la sacoche au relais, ne comptez pas cette ligne.', quand: 'Scénario 14' },
            { fait: 'La tablette est perdue.', change: 'Le journal suffit pour être reçu à la Cité impériale. Mais il sera plus difficile de vérifier la route de Masser, et ce jet se fera à DD 16 au lieu de 14.', quand: 'Scénarios 8 et 10' },
            { fait: 'Le fragment est parti avec le convoi.', change: 'Le groupe pourra le reprendre à Anvil. La grosse pierre qui doit faire voler le navire s’y trouve aussi.', quand: 'Scénario 9' },
            { fait: 'Le groupe a la lettre signée V. S., entière ou déchirée.', change: 'Elle prouve ce que fait le Thalmor. Elle donnera +2 pour parler à la légate Serena, qui commande des soldats de l’Empire, ou à Silene, une espionne du Collège des Murmures.', quand: 'Scénario 8' },
            { fait: 'Cassian s’est laissé convaincre, ses compagnons l’ont lâché, le groupe l’a épargné après sa défaite, ou il est parti du relais après leur marché.', change: 'Le Thalmor le recherche. À Anvil, il demandera un abri pour Tomas et Linneve. S’il l’obtient, il se battra aux côtés du groupe. Si les personnages lui doivent un service, c’est celui-là qu’il leur demandera.', quand: 'Scénario 9' },
            { fait: 'Le groupe a humilié Cassian en lui prenant ses armes et ses mules après sa défaite, ou il a tué un de ses compagnons qui se rendait.', change: 'Cassian retourne travailler pour le Thalmor, qui menace de le pendre s’il échoue. À Anvil, il commandera les hommes qui viennent voler la grosse pierre.', quand: 'Scénario 9' },
            { fait: 'Cassian est mort, il n’a jamais croisé le groupe, ou il est reparti les mains vides, ou avec un objet, un faux ou une copie, et ils ne se sont rien promis d’autre.', change: 'On ne le revoit plus. À Anvil, les voleurs seront commandés par Syllandil, l’inquisiteur du Thalmor qui dirigeait la réunion du scénario 4, ou par un autre officier.', quand: 'Scénario 9' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Les gens du col ne diront à personne que les personnages sont passés par là. Au scénario 5, le groupe avait peut-être promis à leur meneuse de chercher les trois bergers. Cette promesse est tenue.' },
            { fait: 'Le survivant est rentré vivant.', change: 'Les bergers laisseront toujours passer le groupe par leur col, sans rien demander. Cette histoire touchera aussi le conseiller Daro, et le groupe aura +2 pour conclure un accord avec lui.', quand: 'Scénario 8' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col par sa faute.', change: 'Les bergers iront chercher leurs morts eux-mêmes. Ils ne laisseront plus jamais passer le groupe par leur col.' }
          ]}
        />
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Les joueurs s’attachent souvent à lui, et ils seront contents de le revoir à Anvil. Si le combat tourne mal pour lui, faites-le partir avec ses compagnons un peu plus tôt que prévu.
          </p>
        </RuleBox>
      </BookSection>
    </ScenarioPage>
  )
}
