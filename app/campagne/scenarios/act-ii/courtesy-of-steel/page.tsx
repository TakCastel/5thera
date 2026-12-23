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
          Les personnages sortent de l’Airain creux, une ruine creusée sous la montagne par les Dwemers, des ingénieurs disparus depuis des millénaires. Ils rapportent les plans d’un navire volant, construit pour aller sur la lune.
        </p>
        <p>
          Des mercenaires bloquent le seul sentier. Le Thalmor, le parti au pouvoir chez les Hauts-Elfes, les paie pour lui livrer ces plans avant l’aube. Leur capitaine, Cassian Vel, est un vieux soldat fatigué, et sa première question sera de savoir s’il y a des blessés. On peut marchander avec lui, lui mentir, dresser ses compagnons contre lui ou s’enfuir. Il est prêt à presque tout accepter pour éviter un combat, et vos joueurs vont mettre un moment à le croire.
        </p>
        <p>
          S’il emporte quelque chose, le groupe a la nuit pour le lui voler dans une auberge de montagne. Le lendemain soir, leur contact en ville les attend au bord de la route avec une marmite de soupe, et l’acte II se termine autour de son feu.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> a quitté la Légion, l’armée de l’Empire, quand la solde n’est plus arrivée. Le groupe l’a peut-être vu au scénario 4, à la réunion secrète du Thalmor. Il devait y prendre la tête d’une grande expédition. Mais Vaelor, un espion du Thalmor, a appris que les personnages étaient partis les premiers, et Cassian s’est mis en route le jour même avec sa petite troupe.
        </p>
        <p>
          Il doit prendre au groupe la tablette, une plaque de métal gravée avec les plans du navire et la route de Masser, la grande lune rouge. Il lui faut aussi le fragment, un cristal bleu gros comme un pouce. C’est de l’éthérium, une pierre si rare que des cités dwemers se sont fait la guerre pour elle, et c’est la clé d’une machine endormie sur cette lune. Un courrier du Thalmor doit recevoir le tout cette nuit au relais du col, une auberge à deux heures de marche, et payer Cassian.
        </p>
        <p>
          Les personnages ont aussi un livre aux pages de métal, le journal des ingénieurs. Le Thalmor ignore son existence, et le groupe le garde quoi qu’il arrive.
        </p>
        <p>
          Cassian a un secret. Ses ordres écrits lui commandent de tuer les témoins. Il a décidé de désobéir, sans oser l’avouer à ses compagnons, et la lettre est dans la poche de sa veste. Il ne peut pas la brûler, car le courrier la réclamera. Elle est signée des initiales de l’archimage Vaelion Sul, le grand ennemi de la campagne, qui a déjà un navire et à qui il ne manque que la route et la clé. Ne révélez pas aux joueurs ce navire-là.
        </p>
      </BookSection>

      <BookSection title="La sortie de la ruine">
        <p>
          Reprenez là où le scénario 6 s’est arrêté. Si les personnages sont dehors, ils ont laissé derrière eux le puits d’entrée de la ruine, et ils traversent un plateau de pierre nue, au pied d’une falaise, en direction du sentier. S’ils sont restés sous terre, leurs lampes sont éteintes et ils attendent les mercenaires. Ceux qui ne se sont pas reposés depuis le dernier combat ont droit à dix minutes à l’abri, et récupèrent 1d6 de Santé et 2 de Magie.
        </p>
        <p>
          Le sentier s’engage tout de suite dans le goulet, un couloir de roche de vingt pas sur deux. À mi-chemin, sa paroi gauche s’est écroulée et a laissé un éboulis, une grande pente de cailloux jusqu’à la vallée. En face, une corniche domine le passage de six mètres. Partout ailleurs, c’est le vide.
        </p>
        <Plan id="act-ii/courtesy-of-steel" cle="dehors" />
        <p>
          <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, un chasseur nordique au nez qui pèle, est couché sur la corniche avec son arc. Il se plaint de tout, mais il suit Cassian depuis six ans. Le capitaine attend au bout du goulet, près des mules, avec <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, une jeune mage bretonne trop pauvre pour finir ses études. Elle préfère la fumée et les illusions aux sorts qui blessent.
        </p>
        <p>
          Vos notes des scénarios 5 et 6 vous diront qui d’autre est dans la montagne ce soir. L’Avance est le compteur des jours gagnés sur le Thalmor, et l’Attention mesure à quel point il recherche le groupe.
        </p>
        <RuleBox title="Qui est là ce soir" label="À vérifier dans vos notes">
          <p>
            <strong>Avance à la sortie de la ruine.</strong> À 2 ou plus, Cassian n’a que Tomas et Linneve. À 1, ajoutez un homme de main. À 0, ajoutez-en deux.
          </p>
          <p>
            <strong>Deux ou trois joueurs seulement.</strong> Retirez un homme de main. S’il n’y en a aucun, retirez Linneve avec sa fumée et son don, et donnez ses répliques à Tomas.
          </p>
          <p>
            <strong>Attention à 3 ou plus en ville.</strong> Vaelor a décrit les personnages, et Cassian les reconnaît au premier coup d’œil.
          </p>
          <p>
            <strong>Yara a été payée pour faire le guet.</strong> La guide a coupé sa corde bleue, et le groupe l’a trouvée au fond du puits. Si l’Avance à l’arrivée était d’au moins 1, <Pnj slug="guide-yara-stonepath">Yara</Pnj> est cachée en haut de l’éboulis. À 0, elle est prisonnière, assise près des mules sous une couverture.
          </p>
          <p>
            <strong>Yara n’a pas été payée.</strong> Elle est rentrée chez elle. Sa corde pend toujours dans le puits, et vous laisserez les joueurs en tirer leurs conclusions.
          </p>
          <p>
            <strong>Le berger au bonnet connaît la vérité sur son frère.</strong> Il les suit par les hauteurs et les aidera une fois, à leur appel, ou deux fois s’ils ont sauvé le troisième berger, qu’on appelle ici le survivant.
          </p>
          <p>
            <strong>On lui a menti, ou un berger est mort au col par leur faute.</strong> Il les guette au-dessus de l’éboulis, avec des pierres.
          </p>
        </RuleBox>

        <BookHeading>Traverser le plateau</BookHeading>
        <p>
          Du côté de Haltevoie, des nappes de brouillard cachent et découvrent le sentier. Du côté de Sentinelle, le soleil couchant éblouit tout le monde. Des joueurs méfiants peuvent examiner les lieux, et un seul personnage suffit pour chaque jet. S’ils avancent sans précaution, passez à « Cassian barre le chemin ».
        </p>
        <Choix
          options={[
            {
              quoi: 'Regarder les traces autour du puits',
              test: 'Perception DD 12',
              suite: 'Les bottes ont écrasé le lichen, et les empreintes sont fraîches. Donnez aux joueurs le nombre exact de mercenaires.',
              rate: 'les bergers, les mules et le groupe ont tout piétiné, et les empreintes sont illisibles.'
            },
            {
              quoi: 'Observer le goulet de loin',
              test: 'Perception DD 15',
              suite: 'Une plume rousse dépasse de la corniche, et derrière elle, un archer couché. En cas de combat, le groupe agira en premier, sans jet. Le DD tombe à 12 si la corde, le berger ou les traces ont déjà donné l’alerte.',
              rate: 'le goulet paraît désert. En cas de combat, les mercenaires agiront en premier.'
            },
            {
              quoi: 'Regarder par terre à l’entrée du goulet',
              suite: 'Un jeton de laiton gravé de trois plumes brille sous une pierre. C’est le repère de tir de Tomas. Si on le déplace, sa première flèche manquera sa cible.'
            }
          ]}
        />
        <Autrement titre="Si le groupe sort par la porte de la falaise">
          <p>
            Un escalier caché relie la ruine à une grande porte, dans la falaise, juste au-dessus de la corniche. Le survivant le connaît. Sans lui, le groupe met une heure à le découvrir. Cassian croit cette porte condamnée et ne la surveille pas. Si le berger au bonnet n’a pas encore parlé aux personnages, il les a vus ouvrir et les rejoint sur la rampe, à voix basse.
          </p>
          <p>
            La rampe descend dans le dos de Tomas.
          </p>
          <Choix
            options={[
              {
                quoi: 'S’approcher de Tomas sans bruit',
                test: 'Furtivité DD 12, tout le groupe ensemble',
                suite: 'Il n’entend rien. Le groupe peut le frapper par surprise, avec 1d6 dégâts de plus, ou poser une lame sur son épaule et appeler Cassian. Avec un otage, on a +2 à tous les jets de Discours contre le capitaine.',
                rate: 'Tomas se retourne et hurle. En bas, on dégaine, et Cassian doit d’abord calmer ses propres hommes avant de discuter.'
              },
              {
                quoi: 'L’appeler tranquillement',
                suite: 'Il lâche un juron et lève les deux mains. « Personne ne bouge », ordonne Cassian d’en bas. Il n’y a pas de bonus, mais pas de rancune non plus.'
              }
            ]}
          />
          <p>
            Enchaînez avec la discussion, le capitaine en bas et le groupe en haut.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe attend les mercenaires sous terre">
          <p>
            Cassian craint les pièges, mais l’heure du courrier approche. Au bout d’une heure, il se résigne et toute la troupe descend par le puits. Dans ces couloirs, un seul mercenaire peut attaquer à la fois.
          </p>
          <Choix
            options={[
              {
                quoi: 'Remettre en marche les pièges de la ruine',
                suite: 'Il faut que les machines n’aient pas été éteintes au scénario 6. Chaque piège élimine un homme de main, ou inflige 1d8 dégâts à Cassian, Linneve ou Tomas. Après le premier, une voix s’élève dans le noir. « Arrêtez ! On discute. » Jouez la négociation à tâtons, dans les couloirs.'
              },
              {
                quoi: 'Les laisser passer et sortir derrière eux',
                test: 'Furtivité DD 12',
                suite: 'Le goulet est désert. Le groupe délivre Yara si elle est prisonnière, garde toutes ses trouvailles et file vers la vallée sans avoir vu le capitaine ni sa lettre. Allez à « Une soirée autour du feu ».',
                rate: 'quelqu’un heurte Cassian de plein fouet dans un tournant. Il s’excuse par réflexe, puis il comprend à qui il parle.'
              }
            ]}
          />
        </Autrement>
        <Autrement titre="Si le groupe a dormi dans la ruine">
          <p>
            Les mercenaires sont arrivés à la nuit tombée. Leur rendez-vous est pour la nuit suivante, donc rien ne les obligeait à descendre parmi les pièges, et ils ont campé sur le chemin. La rencontre a lieu au matin, sans soleil couchant, et se joue de la même façon.
          </p>
        </Autrement>
        <RuleBox title="Quand un jet est raté de peu" label="Rappel">
          <p>
            Ici, « Raté » s’applique à un échec de 5 points ou plus. De 1 à 4 points, l’action réussit avec un petit ennui, à inventer si le choix n’en donne pas.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Cassian barre le chemin">
        <p>
          C’est la grande scène de la soirée. Lisez ce texte à l’entrée du goulet.
        </p>
        <ALire>
          <p>
            Le sentier s’enfonce entre deux murs de roche, si serrés que vous marchez deux par deux. Il y a du crottin frais sous vos pieds. Quelque part devant vous, une mule souffle.
          </p>
          <p>
            Un homme sort de l’ombre et s’arrête au milieu du passage, les bras écartés, les mains vides. Il a la quarantaine, une barbe courte et un foulard couleur de poussière. Derrière lui, une jeune mage fixe l’un de vos sacs. L’homme vous compte. Puis il lève les yeux vers la falaise, juste au-dessus de vous, et fait un petit signe de tête à quelqu’un.
          </p>
          <p>
            « Tout le monde va bien ? Pas de blessé ? »
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="goulet" />
        <p>
          Cassian attend vraiment la réponse. S’il y a un blessé, il lance un bandage propre avant de parler affaires. La jeune mage est Linneve.
        </p>
        <p>
          « Cassian Vel. On me paie pour une tablette en métal et un cristal bleu. Posez-les par terre et rentrez chez vous. J’ai un archer là-haut, autant que vous le sachiez. »
        </p>
        <p>
          Laissez les joueurs répondre. Il ne s’impatiente pas, car tant qu’on parle, personne ne saigne. Voici ses réponses aux questions les plus probables.
        </p>
        <p>
          <strong>Pourquoi n’est-il pas descendu lui-même ?</strong> « Trois bergers sont descendus avant nous. J’ai demandé de leurs nouvelles, et on m’a parlé de la pluie. J’ai laissé mes gens dehors. »
        </p>
        <p>
          <strong>Et si on refuse ?</strong> « On m’attend au relais du col avant l’aube. Si j’arrive les mains vides, c’est à moi qu’on posera la question. » Faites-lui citer ce relais d’une façon ou d’une autre, car le groupe devra peut-être y aller cette nuit.
        </p>
        <p>
          <strong>Va-t-il les tuer ensuite ? Que disent ses ordres ?</strong> « Personne ne va tuer personne. » Il laisse passer un temps. « Pourquoi, on vous a dit quelque chose ? » Pendant qu’il parle, sa main monte vers la poche de sa veste. Décrivez ce geste sans demander de jet, et refaites-le à chaque question sur ses ordres ou au mot « témoin ».
        </p>
        <p>
          Il porte aussi une grosse bague, un œil entouré de trois plumes. Les joueurs ont déjà vu ce dessin sur le cachet du dossier d’Ammar, les papiers volés au Thalmor au tout début de la campagne. C’est une bague prêtée, pour se faire obéir. Si un personnage nomme le Thalmor en face de lui, Cassian rougit et cache sa main, et le groupe a +2 à son premier jet de Discours contre lui.
        </p>
        <p>
          S’il tient Yara, il pense rassurer tout le monde. « J’ai votre guide. Elle a mangé. Elle repart avec vous. » Les joueurs y entendront une menace, mais il est sincère et la libérera même après un combat.
        </p>

        <BookHeading>Passer un marché avec lui</BookHeading>
        <p>
          Il réclame d’abord les deux objets, puis se contente d’un seul. L’idée de la copie doit venir des joueurs. Tous ces marchés se concluent sans jet, mais annoncez leur prix, car Cassian livrera au Thalmor tout ce qu’il emporte.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui donner la tablette et le fragment',
              prix: 'Le Thalmor aura les deux',
              suite: 'Cassian range tout dans une sacoche et s’efface contre la paroi. Le relais du col est la seule chance de tout récupérer.'
            },
            {
              quoi: 'Lui donner le fragment',
              prix: 'Le Thalmor aura la clé',
              suite: '« La tablette était en miettes. C’est ce que je dirai. » Le cristal pourra être repris dès cette nuit au relais, ou bien à Anvil, au scénario 9.'
            },
            {
              quoi: 'Lui proposer une copie de la tablette',
              prix: 'Le Thalmor aura la route de Masser',
              suite: 'Avec une feuille et un fusain, il faut une demi-heure pour frotter tout le dessin, et le groupe garde ses deux trésors. Prévenez les joueurs : grâce à ce papier, le Thalmor saura où se poser sur la lune. Si la tablette a perdu un coin dans la ruine, la route manque, la copie est inutile et Cassian ne remarque rien.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a laissé le fragment dans la ruine">
          <p>
            Il suffit de l’avouer. Linneve, sensible à l’éthérium, confirme que leurs sacs sont muets. Les personnages viennent de franchir les pièges, alors Cassian se les fait décrire un par un, laisse tout le monde partir et descend avec elle. Le fragment suffira pour sa paie.
          </p>
          <p>
            Il remonte deux heures plus tard. Un groupe resté au bord du puits le trouve suspendu aux échelons, avec +2 pour lui parler. Sinon, le cristal part au relais du col.
          </p>
        </Autrement>

        <BookHeading>Tromper Cassian sans tromper Linneve</BookHeading>
        <p>
          Le capitaine ne connaît rien aux Dwemers. Linneve, elle, entend l’éthérium chanter à moins de dix pas, une seule note très grave. Si le fragment est dans un sac, elle regarde ce sac depuis le début, la tête penchée.
        </p>
        <p>
          « Il y a un bruit, là, dans votre sac. Non, rien. Enfin, si. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Mettre Linneve dans la confidence',
              suite: 'Petite, elle passait pour folle à cause de cette note. Si quelqu’un la croit et lui prête le cristal un instant, elle le garde contre son oreille, le rend et se tait.'
            },
            {
              quoi: 'Donner de faux objets',
              test: 'Discours DD 14',
              suite: 'Avec un caillou bleu, une chute de laiton et une bonne histoire, Cassian repart content et le groupe garde tout. De 1 à 4 points manqués, il exige aussi une copie de la tablette. Tant que le vrai cristal est à portée d’oreille, Linneve fait échouer la ruse, sauf si elle est complice.',
              rate: 'Cassian soupèse le caillou et le leur rend. Derrière lui, de la fumée coule déjà des doigts de Linneve.'
            },
            {
              quoi: 'Dire qu’ils n’ont rien trouvé',
              test: 'Discours DD 14',
              suite: 'Les objets doivent déjà être cachés, au fond de la ruine par exemple. Cassian fouille, ouvre le journal de métal, le regarde longtemps et le referme. « On ne m’a pas parlé d’un livre. » Au relais, il jurera que la ruine était vide. De 1 à 4 points manqués, Tomas monte la garde au puits jusqu’au matin, et la cachette devra attendre.',
              rate: 'il laisse filer le groupe, puis descend avec Linneve, guidée par le chant du cristal. En deux heures, elle a trouvé la cachette. Au bord du puits, le groupe peut encore lui barrer la route, avec +2 pour lui parler.'
            }
          ]}
        />

        <BookHeading>Lui raconter la mort des bergers</BookHeading>
        <p>
          Le groupe a trouvé leurs corps dans la ruine. Le Thalmor avait engagé ces trois hommes du col pour déclencher les pièges à la place des autres, sans les prévenir. Si un personnage le raconte, Cassian lève la main pour l’interrompre.
        </p>
        <p>
          « Attendez. » Il cherche Tomas des yeux sur la corniche, puis Linneve. « Eux aussi, on leur avait payé la moitié d’avance ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre que ses compagnons seront les suivants',
              test: 'Discours DD 14',
              suite: 'Il rompt son contrat et libère le passage sans rien prendre. Il montre même sa lettre au groupe, puis la remet dans sa poche. Ce sera sa preuve, le jour où le Thalmor viendra le chercher. De 1 à 4 points manqués, il demande quand même une copie de la tablette.',
              rate: 'il croit à une histoire inventée pour l’attendrir, et exige les objets une dernière fois.'
            },
            {
              quoi: 'Faire parler le survivant',
              suite: 'Il décrit la mort de son ami à la veste verte, dans le couloir aux lames. Personne ne l’interrompt, et le groupe a +2 pour convaincre Cassian.'
            },
            {
              quoi: 'Lui montrer un ordre de Vaelion Sul',
              suite: 'Une feuille du dossier d’Ammar, signée de l’archimage, condamne tous les lecteurs de ses comptes. Elle permet de tenter le même jet, même sans connaître le sort des bergers.'
            }
          ]}
        />

        <BookHeading>La lettre dans sa poche</BookHeading>
        <p>
          Un joueur intrigué par la main de Cassian peut demander un jet de Perception DD 13. S’il réussit, son personnage aperçoit un coin de papier et un cachet aux trois plumes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la lettre',
              test: 'Vol à la tire DD 14',
              suite: 'Le capitaine doit être à portée de main, penché sur un sac par exemple. De 1 à 4 points manqués, le papier se déchire, et le voleur n’emporte que la dernière phrase, les initiales et le cachet.',
              rate: 'Cassian lui saisit le poignet. « Ne lisez pas ça », dit-il tout bas, pour que Tomas n’entende pas.'
            },
            {
              quoi: 'Retourner Tomas ou Linneve contre lui',
              test: 'Discours DD 13',
              suite: 'Le compagnon choisi abandonne son arme et s’en va, même au milieu d’un combat. La lettre entière, mise sous ses yeux, dispense du jet.',
              rate: 'il hésite pendant un tour, puis se range du côté de son capitaine, qui a tout entendu.'
            },
            {
              quoi: 'Lire la lettre à voix haute',
              suite: 'Il faut l’avoir entière. Lisez l’encadré, puis jouez « Tomas apprend la vérité ». Ensuite, plus aucun mercenaire n’accepte de se battre, et Cassian libère le passage sans rien réclamer.'
            }
          ]}
        />
        <RuleBox title="La lettre de Cassian" label="À lire aux joueurs">
          <p>
            « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les empires. V. S. »
          </p>
        </RuleBox>
        <p>
          Ralentissez sur la phrase du ciel. C’est la signature de Vaelion Sul, et les joueurs doivent la reconnaître quand il la prononcera au scénario 9. Interrogé sur ces initiales, Cassian donne aussitôt le nom de l’archimage. Il ne l’a jamais rencontré.
        </p>

        <BookHeading>Tomas apprend la vérité</BookHeading>
        <p>
          Après la lecture de la lettre, l’arc de Tomas s’abaisse lentement sur la corniche.
        </p>
        <p>
          « Capitaine. C’est quoi, cette histoire de témoins ? »
        </p>
        <p>« J’allais t’en parler. Après la paie. Je ne comptais pas le faire, Tomas. »</p>
        <p>« Vous m’avez dit de viser les jambes. J’ai trouvé ça bizarre, et je n’ai rien demandé. Six ans que je ne demande rien. »</p>
        <p>
          « Et nous ? dit Linneve. On l’a vue aussi, la ruine. On est assis devant depuis des heures. Il fait quoi de nous, celui qui a signé ça ? »
        </p>
        <p>Cassian ne trouve pas de réponse et se tourne vers les personnages. Demandez aux joueurs ce qu’ils disent.</p>
      </BookSection>

      <BookSection title="Si on se bat dans le goulet">
        <p>
          Une arme tirée, un mensonge découvert ou un dernier refus déclenchent le combat. « Dommage », dit Cassian, et il dégaine.
        </p>
        <p>
          Demandez tout de suite le nom des deux porteurs, un pour la tablette et un autre pour le fragment. Les mercenaires visent les sacs et cherchent à ne tuer personne. Linneve noie le goulet dans la fumée, Tomas peste contre elle et tire dans les jambes du porteur de la tablette, et Cassian fonce sur lui à travers la fumée. Si un porteur s’enfuit, Tomas tire pour de bon.
        </p>
        <RuleBox title="Se battre dans le goulet" label="Règle">
          <p>
            <strong>La fumée.</strong> Les attaques à distance ont -2 dans les deux camps. On esquive donc les flèches de Tomas à 11 au lieu de 13, et les éclairs de Linneve à 12 au lieu de 14.
          </p>
          <p>
            <strong>Le passage étroit.</strong> On ne tient qu’à deux de front.
          </p>
          <p>
            <strong>Le sac.</strong> Un porteur touché par Cassian ne perd pas de Santé, mais il doit réussir un jet d’Athlétisme DD 14 pour garder son sac. De 1 à 4 points manqués, il le garde et reçoit les dégâts.
          </p>
          <p>
            <strong>La retraite.</strong> Avec un seul sac en main, Cassian siffle et toute sa troupe court vers les mules. Il reste un tour au groupe pour l’arrêter.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Grimper jusqu’à Tomas',
              test: 'Athlétisme DD 12',
              prix: '1 tour',
              suite: 'Des rochers écroulés servent d’escalier, en face de l’éboulis. Tomas ne sait pas se battre de près. Il jette son arc et se rend.',
              rate: 'une pierre bascule et le personnage glisse jusqu’en bas. Il pourra recommencer au tour suivant.'
            },
            {
              quoi: 'Pousser le rocher de la corniche',
              suite: 'Une fois là-haut, on peut faire basculer un gros bloc dans le goulet, une seule fois. Deux mercenaires reçoivent 1d8 dégâts chacun.'
            },
            {
              quoi: 'Appeler le berger au bonnet',
              suite: 'S’il est leur ami, des pierres dévalent de la paroi d’en face et infligent 1d8 dégâts à deux mercenaires. Cochez une de ses aides.'
            }
          ]}
        />

        <BookHeading>Cassian pose son épée</BookHeading>
        <p>
          Il s’arrête à 11 de Santé, ou dès que ses deux compagnons sont hors de combat. « Bon. C’est fini. Laissez-moi emmener mes blessés, s’il vous plaît. » Sa veste, arrachée dans la mêlée, traîne sur les cailloux, avec la lettre dans la poche.
        </p>
        <p>
          La réponse des joueurs décidera de son camp au scénario 9.
        </p>
        <Choix
          titre="Que faire de Cassian battu"
          options={[
            {
              quoi: 'Le laisser partir avec ses blessés',
              suite: 'Il remercie d’un signe de tête et charge Tomas ou Linneve sur une mule. Il évitera le relais, où il n’a plus rien à livrer. Le Thalmor va le traquer pour avoir épargné des témoins, et il se souviendra de ce geste.'
            },
            {
              quoi: 'Lui prendre ses armes et ses mules',
              suite: 'Le groupe repart avec des épées et des bêtes. Cassian descend à pied, un blessé sur le dos. Un mercenaire désarmé ne trouve plus d’employeur, et il finira par retourner au Thalmor. Notez que le groupe l’a humilié.'
            }
          ]}
        />
        <Autrement titre="Si Cassian est capturé ou tué">
          <p>
            Il porte la lettre et la bague aux trois plumes. Avec elle, on peut se faire passer pour un envoyé du Thalmor devant un de ses espions, le temps d’une conversation. Prisonnier, il supplie qu’on libère ses compagnons. Prévenez les joueurs que le Thalmor surveille les portes de la ville, et qu’un prisonnier recherché les fera repérer. S’ils le relâchent en route, comptez-le comme épargné.
          </p>
        </Autrement>

        <BookHeading>S’enfuir par l’éboulis</BookHeading>
        <p>
          La pente est ouverte à tout moment, mais annoncez le danger avant que quelqu’un s’élance. Si Tomas est encore sur sa corniche, il a le temps de tirer une flèche sur chaque porteur, et cette fois il ne vise pas les jambes. Ensuite, tout le monde arrive en bas, même le survivant, porté sur un dos, et les mercenaires renoncent à les suivre.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dévaler la pente',
              test: 'Athlétisme ou Survie DD 12',
              suite: 'Chacun fait son jet, à DD 14 si le berger en colère les bombarde de pierres.',
              rate: 'au joueur de choisir entre 1d6 dégâts et la perte de son sac, accroché à un rocher où les mercenaires iront le ramasser.'
            },
            {
              quoi: 'Suivre les signes de Yara',
              suite: 'Cachée en haut de la pente, elle montre du doigt les pierres solides. Tout le groupe a +2.'
            }
          ]}
        />
        <p>
          Les objets perdus dans la pente partent au relais du col avec Cassian. Si Yara était prisonnière, elle rattrape le groupe une heure plus tard, en se frottant les poignets.
        </p>

        <BookHeading>Si le groupe perd le combat</BookHeading>
        <p>
          Cassian prend la tablette et le fragment, fait panser les blessés, puis attacher tout le monde. Avant de partir, il plante un couteau dans la terre, à quelques mètres des prisonniers, et Tomas n’en croit pas ses yeux.
        </p>
        <p>« Vous leur laissez un couteau ? »</p>
        <p>« Il va geler, cette nuit. »</p>
        <p>« Ils savent où on va, capitaine. Deux heures de marche. Ils vont nous courir après. »</p>
        <p>« C’est possible. Prends les mules, Tomas. »</p>
        <p>
          En dix minutes, les personnages rampent jusqu’à la lame et coupent leurs cordes. Le chemin du relais est ouvert.
        </p>
      </BookSection>

      <BookSection title="Une nuit au relais du col">
        <p>
          Cette partie se joue si Cassian a emporté la tablette, le fragment ou une copie, et si les joueurs veulent les récupérer. Ses mules sont trop rapides pour qu’on le rejoigne en chemin.
        </p>
        <p>
          Le relais est une grosse auberge isolée. Un vieux veilleur sourd y entretient le feu toute la nuit pour les voyageurs perdus. On entre au sud, dans la salle commune, éclairée par une fenêtre sur la cour, à l’est. Une écurie est accolée à la salle, avec une porte extérieure au nord et une petite porte intérieure. Le berger au bonnet connaît un raccourci qui y mène par derrière. S’il guide le groupe, cela compte comme une aide et donne +2 au jet pour passer par l’écurie.
        </p>
        <ALire>
          <p>
            Il est tard, et vous ne sentez plus vos doigts. Le relais est noir, sauf une fenêtre qui éclaire un carré de boue gelée dans la cour. Dans l’écurie, une mule tape du pied.
          </p>
          <p>
            Derrière le carreau, au fond de la salle, Cassian est assis devant un très jeune Haut-Elfe crotté jusqu’aux genoux. Une sacoche est posée entre eux. Le jeune elfe écrit, s’arrête, souffle sur son encre et recommence. Près de l’entrée, deux voyageurs se tiennent très droits devant des bières pleines. Ils portent exactement les mêmes bottes.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="relais" />
        <p>
          Le jeune elfe est le courrier. Il s’est perdu dans la montagne et vient seulement d’arriver. C’est sa première affaire sérieuse, et il a si peur de mal faire qu’il soigne chaque ligne de son rapport. Les deux voyageurs sont ses soldats, et la sacoche contient les objets pris au groupe. Par la fenêtre, on entend tout.
        </p>
        <p>« Et les témoins ? Il est écrit qu’il ne doit pas en rester. Je dois noter que c’est fait. »</p>
        <p>« Notez que je voudrais être payé », dit Cassian.</p>
        <p>
          « Oui, bien sûr. Mais si je laisse un blanc, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »
        </p>
        <p>« Très bien. L’argent d’abord. »</p>
        <p>
          Les témoins, ce sont les personnages, et Cassian les couvre. Laissez aux joueurs le temps de le comprendre. Sa lettre est dépliée à côté de la sacoche, si le groupe ne l’a pas déjà.
        </p>

        <BookHeading>Voler la sacoche</BookHeading>
        <Choix
          options={[
            {
              quoi: 'Passer par l’écurie',
              test: 'Furtivité DD 13',
              suite: 'Entre les mules endormies, le voleur gagne la petite porte. Il attend que les soldats regardent ailleurs, tend le bras et rafle la sacoche avec la lettre.',
              rate: 'une mule se met à braire, et les soldats se lèvent avant que le voleur ait atteint la table.'
            },
            {
              quoi: 'Entrer comme un simple voyageur',
              test: 'Vol à la tire DD 14',
              suite: 'Le veilleur montre le feu du menton. Le personnage va s’y réchauffer, frôle la table au passage et ressort avec la sacoche et la lettre sous son manteau.',
              rate: 'un des soldats lui pose la main sur l’épaule.'
            },
            {
              quoi: 'Demander son aide au berger au bonnet',
              suite: 'S’il lui reste une aide à donner, il lâche toutes les mules dans la cour. La salle entière se précipite à la fenêtre, et la sacoche disparaît sans aucun jet.'
            }
          ]}
        />
        <p>
          De 1 à 4 points manqués, le vol réussit sous les yeux des soldats. En cas de combat, le groupe n’affronte que ces deux-là. Le courrier plonge sous la table. Cassian garde les mains à plat, car il a livré sa marchandise et ne doit plus rien à personne. À l’étage, Tomas et Linneve entrouvrent leur porte, regardent leur capitaine immobile et la referment.
        </p>

        <BookHeading>Parler à Cassian dans la cour</BookHeading>
        <p>
          On peut aussi frapper doucement au carreau. Cassian sort seul. « Vous avez trouvé le couteau. Bien », dit-il s’il les avait attachés. Il en a assez du Thalmor, mais il a deux compagnons à nourrir et ne partira pas pour rien.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le payer pour qu’il s’en aille',
              prix: '100 septims',
              suite: 'Il réveille Tomas et Linneve, annonce au courrier qu’ils vont prendre l’air et disparaît dans la nuit. Le jeune elfe panique, et le groupe a +2 à son prochain jet pour prendre la sacoche.'
            },
            {
              quoi: 'Lui promettre un service',
              prix: 'Une dette envers Cassian',
              suite: 'Il part de la même façon, avec le même +2 pour le groupe, mais sans toucher une pièce. Notez cette dette. Il la réclamera au scénario 9.'
            }
          ]}
        />

        <BookHeading>Si la sacoche repart avec le courrier</BookHeading>
        <p>
          Au matin, le courrier rejoint sur la route quatre soldats et un convoi de caisses, trop bien gardé pour une attaque. Si les personnages le suivent un moment, un charretier leur apprend sa destination, Anvil, un port de l’Empire, très loin au sud.
        </p>
        <p>
          La raison reste entre nous. La douane d’Anvil a saisi une énorme pierre d’éthérium du Thalmor, perdue parmi des centaines de caisses. Or deux morceaux d’éthérium vibrent quand on les rapproche, et le fragment servira à la retrouver. Le groupe pourra donc le reprendre là-bas, au scénario 9. La tablette, elle, s’embarque pour Alinor, la capitale des Hauts-Elfes, et elle est perdue pour toujours.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Il vise le sac du porteur et se retire à 11 de Santé.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'De la fumée au premier tour, puis des éclairs. Elle se rend au corps à corps.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Sur la corniche, il a +2 en Garde contre les tirs.' },
          { nom: 'Homme de main', nombre: '0 à 2, selon l’Avance', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2, au relais', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il refuse toute négociation.' }
        ]}
      />

      <BookSection title="Une soirée autour du feu">
        <p>
          Jouez cette dernière scène quoi qu’il soit arrivé. Si le survivant est avec le groupe, commencez par ses adieux, au bas du col. Les siens l’attendent devant une bergerie. Il s’arrête, et il se tourne vers le personnage qui l’a porté.
        </p>
        <p>
          « Chez nous, on garde une place à table pour ceux qui reviennent de loin. Vous êtes nombreux. On se serrera. »
        </p>
        <p>
          Le lendemain soir, le groupe retrouve la borne sept, la vieille pierre où commençait le chemin de la ruine. Son contact du scénario 4 y a installé un feu. Du côté de Haltevoie, c’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, et du côté de Sentinelle, le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Si ce contact a été arrêté, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> a pris sa place.
        </p>
        <ALire>
          <p>
            Vous sentez la soupe avant de voir le feu. Une carriole est arrêtée au bord du chemin, à côté de la vieille borne. Quelqu’un se lève, approche une lanterne de vos visages, l’un après l’autre, et pousse un long soupir. Il y a du pain dans un linge, et des couvertures pour tout le monde.
          </p>
          <p>
            La nuit est claire. Masser monte au-dessus de la montagne, si grande et si rouge qu’on distingue des taches sombres à sa surface. Sa lumière tombe sur la borne et sur la route de la vallée.
          </p>
        </ALire>
        <p>
          Les répliques sont celles de Celinne, lente et précise. Salim les dira en remplissant les bols et en marchant autour du feu, Nahla deux fois plus vite.
        </p>
        <p>
          « Le Thalmor surveille les portes de la ville. J’ai compté vos jours de marche, et j’ai préféré vous arrêter ici. Mangez, d’abord. »
        </p>

        <BookHeading>Les trois phrases du journal</BookHeading>
        <p>
          Demandez aux joueurs de vider leurs sacs devant elle et de tout raconter. Pendant ce temps, Celinne suit du doigt les lignes du journal, puis elle en traduit trois.
        </p>
        <p>
          « Départ quand les deux lunes n’en font qu’une. Le petit cristal est la clé de la vieille machine, là-haut. Pour soulever la coque, il faut une pierre beaucoup plus grosse, le cœur. » Elle relève la tête. « Là-haut, c’est Masser. J’ai relu trois fois. »
        </p>
        <p>
          Laissez les joueurs en tirer les conclusions, et complétez au besoin. Les Dwemers voulaient aller sur la lune, et le Thalmor aussi. Le fragment y ouvre une machine dont le journal ne dit rien de plus. Aucun navire ne décollera sans une énorme pierre d’éthérium, et Celinne ne sait pas où en trouver une. Enfin, le Thalmor assemble une autre machine près d’Alinor, et c’est une affaire différente.
        </p>

        <BookHeading>Celinne n’ose pas leur demander</BookHeading>
        <p>
          Elle voudrait qu’ils aillent sur la lune avant le Thalmor, et elle a honte d’y avoir pensé. Elle tourne autour du sujet jusqu’à ce qu’un joueur le dise à sa place.
        </p>
        <p>
          « La machine d’Alinor, je peux encore écrire des lettres pour la dénoncer. Mais là-haut, à qui voulez-vous que j’écrive ? »
        </p>
        <p>
          S’ils demandent comment construire un navire, elle a déjà réfléchi. « À la Cité impériale. Il y a deux écoles de mages, le Synode et le Collège des Murmures. Et il y a l’Empire. »
        </p>
        <p>
          L’Empire fera sûrement râler quelqu’un. C’est lui qui a emprisonné Ammar al-Rihad, le comptable du scénario 1, venu le prévenir des achats secrets du Thalmor. Attendez qu’un joueur proteste avant de lui répondre.
        </p>
        <p>
          « Je sais ce qu’ils ont fait à Ammar. Il est arrivé tout seul, avec trois feuilles. Vous, vous avez un livre en métal que tous les savants voudront toucher. Écoutez ce qu’on vous propose. Vous aurez le droit de refuser. Et ne signez rien le premier jour. »
        </p>
        <p>
          Si le groupe a pris au scénario 1 l’ordre d’enfermer Ammar, signé du conseiller Daro, c’est le moment de le ressortir. Cet homme puissant vit à la capitale. Demandez ensuite aux joueurs s’ils partent, et qui portera les plans.
        </p>
        <Autrement titre="Si le groupe est allé à la ruine sans repasser par la ville">
          <p>
            Le dossier d’Ammar, s’il était caché chez Salim, revient ici sous la veste du marchand ou dans le panier de Nahla. Le faussaire Riven Sloane est aussi passé en ville réclamer son dû. Il lui fallait un nom, il l’a obtenu ailleurs, et la dette des personnages est effacée.
          </p>
        </Autrement>

        <BookHeading>Si le groupe a perdu quelque chose</BookHeading>
        <p>
          <strong>La tablette.</strong> « Vous avez le journal, et c’est le même navire. On vous écoutera. Pour la route, vous fouillerez les archives de l’Empire. »
        </p>
        <p>
          <strong>La route, copiée par le Thalmor.</strong> « Alors vous n’avez plus le temps de reprendre de la soupe. » Elle remplit quand même les bols.
        </p>
        <p>
          <strong>Le fragment.</strong> « Demandez aux douaniers de la Cité. Une pierre qui chante, ça se remarque dans un port. »
        </p>
        <p>
          <strong>Personne n’a lu la lettre de Cassian.</strong> Celinne tire de sa manche un ordre reçu du Thalmor, cacheté aux trois plumes. Salim et Nahla en ont un semblable. Lisez-en la fin à voix haute, « Le ciel n’attend pas les empires. V. S. », et donnez le nom de l’archimage Vaelion Sul. Cette phrase doit être connue avant l’acte III.
        </p>

        <BookHeading>Le dieu tombé du ciel</BookHeading>
        <p>
          Quand la conversation retombe, Celinne regarde Masser et raconte l’histoire que sa grand-mère lui disait le soir.
        </p>
        <p>
          « Au commencement, un dieu a eu l’idée du monde. Il s’appelait Lorkhan, et il a convaincu les autres dieux de l’aider. Ils y ont laissé presque toute leur force. Quand ils ont compris qu’ils ne la retrouveraient jamais, ils l’ont tué, et son corps s’est cassé en deux dans le ciel. » Elle montre Masser, puis Secunda, la petite lune blanche. « Le voilà. Les hommes le remercient pour le monde. Les Hauts-Elfes ne lui ont toujours pas pardonné. »
        </p>
        <p>
          Elle remet une branche dans le feu. « Ma grand-mère me disait bonne nuit après ça. Je n’ai jamais bien dormi. »
        </p>

        <BookHeading>Le départ pour la capitale</BookHeading>
        <p>
          Celinne rentrera au matin avec des marchands, et elle offre au groupe la carriole, les couvertures et des provisions. Elle écrira aussi aux deux écoles de mages pour annoncer sa visite. Ne dites pas aux joueurs que le palais ouvrira ces lettres, et que toute la Cité les attendra au scénario 8.
        </p>
        <p>
          Yara resserre une sangle et indique la route de l’est, qui contourne la ville. « Trois semaines. Un peu moins s’il ne neige pas. » En son absence, c’est Celinne qui le dit.
        </p>
        <p>
          Terminez en demandant à chaque joueur la dernière chose que son personnage regarde avant de s’endormir. Le scénario 8 commencera sur le pont de la Cité impériale.
        </p>
        <p>
          Votre campagne peut aussi s’arrêter ici : les personnages confient les plans à leur contact, qui les cache, et le Thalmor n’est plus le seul à savoir. Dans ce cas, demandez plutôt à chacun où sera son personnage la prochaine fois que Masser sera pleine.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir, et encore +1 pour la fin de l’acte II. Cochez ensuite les lignes vraies à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a gardé la tablette et le fragment.', change: 'Il possède la route de la lune et la clé de la machine. À la Cité impériale, il aura +2 pour convaincre les amateurs de ces objets.', quand: 'Scénario 8' },
            { fait: 'Le Thalmor a la tablette, ou une copie avec la route.', change: 'Vaelion Sul connaît le point d’arrivée sur Masser, et là-haut, il agira en premier. Ne comptez pas cette ligne si le groupe a repris la sacoche au relais.', quand: 'Scénario 14' },
            { fait: 'La tablette est perdue.', change: 'Le journal ouvrira les mêmes portes à la Cité impériale. En revanche, le jet pour vérifier la route de Masser passe de DD 14 à DD 16.', quand: 'Scénarios 8 et 10' },
            { fait: 'Le fragment est parti avec le convoi.', change: 'Le groupe pourra le reprendre à Anvil, où se trouve aussi la grosse pierre capable de soulever un navire.', quand: 'Scénario 9' },
            { fait: 'Le groupe a la lettre signée V. S., entière ou déchirée.', change: 'C’est la preuve que le Thalmor fait tuer les témoins. Elle donne +2 auprès de Serena, une légate de l’armée impériale, et de Silene, une espionne du Collège des Murmures.', quand: 'Scénario 8' },
            { fait: 'Cassian et le groupe se sont quittés en bons termes, après un marché, une discussion ou une défaite sans humiliation.', change: 'Le courrier l’a dénoncé, ou le Thalmor a deviné, et on le recherche pour avoir épargné des témoins. À Anvil, il demandera un abri pour ses compagnons survivants. S’il l’obtient, il se battra avec le groupe. Une dette éventuelle se règle de cette façon.', quand: 'Scénario 9' },
            { fait: 'Le groupe a pris à Cassian battu ses armes et ses mules, ou tué un de ses compagnons qui se rendait.', change: 'Cassian est retourné au Thalmor, sous la menace de la corde. À Anvil, il commandera les voleurs de la grosse pierre.', quand: 'Scénario 9' },
            { fait: 'Cassian est mort, il a perdu ses deux compagnons, le groupe ne l’a jamais rencontré, ou ils se sont quittés ennemis sans l’avoir humilié.', change: 'On ne le revoit plus. À Anvil, les voleurs obéiront à Syllandil, l’inquisiteur du Thalmor de la réunion du scénario 4, ou à un autre officier.', quand: 'Scénario 9' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Au col, personne ne parlera de son passage. La promesse faite à la meneuse des bergers, s’il y en a eu une, est tenue.' },
            { fait: 'Le survivant est rentré vivant.', change: 'Le col reste ouvert au groupe, gratuitement et pour toujours. L’histoire touchera aussi le conseiller Daro, avec +2 pour conclure un accord avec lui.', quand: 'Scénario 8' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col par sa faute.', change: 'Les bergers descendront eux-mêmes chercher leurs morts, et le col est désormais fermé au groupe.' }
          ]}
        />
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Ami ou ennemi, il revient à Anvil, et les joueurs seront heureux de le retrouver. Si le combat tourne au massacre, faites-le battre en retraite plus tôt.
          </p>
        </RuleBox>
      </BookSection>
    </ScenarioPage>
  )
}
