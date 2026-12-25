import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Embuscade sous la falaise' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="Introduction">
        <p>
          Ce scénario commence à l’endroit où s’achève le précédent. Les personnages ont exploré l’Airain creux, une ruine souterraine des Dwemers, un peuple d’ingénieurs disparu depuis des millénaires. Ils y ont découvert les plans d’un navire volant conçu pour atteindre la lune, et doivent maintenant les rapporter à leur contact en ville.
        </p>
        <p>
          Une troupe de mercenaires à la solde du Thalmor, la faction qui gouverne les Hauts-Elfes, tient l’unique sentier de la vallée. Son capitaine doit remettre les découvertes du groupe à un courrier avant l’aube, mais il préfère un accord à un combat. Les personnages peuvent négocier avec lui, le tromper, retourner ses compagnons contre lui, l’affronter ou prendre la fuite. S’il leur prend quelque chose, ils ont une nuit pour le récupérer dans une auberge de montagne. Le scénario se termine le lendemain soir auprès de leur contact et conclut l’acte II.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est un vétéran de la Légion, l’armée impériale, qu’il a quittée lorsqu’elle a cessé de payer ses soldats. Les personnages ont pu l’apercevoir au scénario 4, pendant la réunion secrète du Thalmor, où on lui promettait le commandement d’une grande expédition vers la ruine. Puis l’espion Vaelor a découvert que le groupe était parti le premier. Cassian a pris la route le jour même, avec quelques compagnons seulement.
        </p>
        <p>
          Il est chargé de rapporter deux objets. Le premier est <strong>la tablette</strong>, une plaque de métal où sont gravés les plans du navire et la route de Masser, la grande lune rouge. Le second est <strong>le fragment</strong>, un cristal bleu de la taille d’un pouce. Il est fait d’éthérium, une pierre rarissime que les cités dwemers se disputaient par les armes, et sert de clé à une machine endormie sur Masser. Le courrier du Thalmor attend ces objets au relais du col, une auberge située à deux heures de marche, et doit y payer Cassian.
        </p>
        <p>
          Le groupe possède également le journal des ingénieurs, un livre aux pages de métal. Le Thalmor ne connaît pas son existence, et personne ne cherche à le prendre aux personnages. Ils le conservent quelle que soit l’issue du scénario.
        </p>
        <p>
          Les ordres écrits de Cassian exigent aussi la mort des témoins. Il a décidé de désobéir, mais il n’a pas eu le courage d’en parler à ses compagnons, qui ignorent tout de cette consigne. Il garde la lettre dans la poche de sa veste, car le courrier demandera à la voir. Elle porte les initiales de l’archimage Vaelion Sul, l’adversaire principal de la campagne. Celui-ci dispose déjà d’un navire, auquel ne manquent que la route et la clé. Ne révélez pas l’existence de ce navire aux joueurs.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Munissez-vous de vos notes des scénarios 5 et 6, car elles déterminent qui attend les personnages à la sortie. Vous aurez besoin de l’Avance, qui mesure le temps gagné sur le Thalmor, et de l’Attention, qui indique à quel point il recherche le groupe.
        </p>
        <p>
          Les personnages qui ne se sont pas reposés depuis leur dernier combat peuvent s’abriter dix minutes avant le début du scénario. Ils récupèrent chacun 1d6 points de Santé et 2 points de Magie.
        </p>

        <BookHeading>Les mercenaires</BookHeading>
        <p>
          Cassian est accompagné de <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, un chasseur nordique qui le sert depuis six ans et se plaint de tout, et de <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, une jeune mage bretonne qui a interrompu ses études faute d’argent et répugne à blesser. Le nombre d’hommes de main qui complètent la troupe dépend de l’Avance dont dispose le groupe à la sortie de la ruine.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Avance 2 ou plus.</strong> Aucun homme de main.</li>
          <li><strong>Avance 1.</strong> Un homme de main.</li>
          <li><strong>Avance 0.</strong> Deux hommes de main.</li>
        </ul>
        <p>
          Pour deux ou trois joueurs, retirez un homme de main. Si la troupe n’en compte aucun, retirez Linneve, ainsi que sa fumée et sa sensibilité à l’éthérium, et attribuez ses interventions à Tomas. Si l’Attention a atteint 3 ou plus en ville, Vaelor a fourni une description des personnages, et Cassian les reconnaît au premier regard.
        </p>

        <BookHeading>Yara et le berger</BookHeading>
        <p>
          La guide <Pnj slug="guide-yara-stonepath">Yara</Pnj> n’est présente que si le groupe l’a payée pour monter la garde au scénario 6. Elle a alors coupé sa corde bleue pour avertir les personnages, qui l’ont retrouvée au fond du puits. Si l’Avance était d’au moins 1 à l’arrivée au puits, Yara se cache en haut de l’éboulis et rejoint le groupe une fois le danger passé. Si l’Avance était de 0, les mercenaires l’ont capturée et la gardent près de leurs mules. Si elle n’a pas été payée, elle est rentrée chez elle et sa corde pend toujours dans le puits. Laissez les joueurs interpréter cet indice.
        </p>
        <p>
          À la fin du scénario 6, les personnages ont pu rencontrer un berger au bonnet de laine, venu chercher son frère mort dans la ruine. S’ils lui ont dit la vérité, il les suit depuis les hauteurs et leur accorde une aide lorsqu’ils l’appellent. Il leur en accorde deux s’ils ont sauvé le troisième berger, désigné ici comme le survivant. Si le groupe lui a menti, ou si un berger est mort au col par sa faute, un berger hostile guette au-dessus de l’éboulis avec une provision de pierres.
        </p>

        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Dans ce scénario, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, mais entraîne une complication mineure. Choisissez-la vous-même lorsque le texte n’en précise aucune. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Le plateau">
        <p>
          Entre le puits de la ruine et le sentier s’étend un plateau de pierre nue, au pied d’une falaise. Près de Haltevoie, des bancs de brouillard masquent par moments le chemin. Près de Sentinelle, le soleil couchant éblouit les voyageurs. À l’ouest, le sentier s’engage dans le goulet (zone 2), seul passage vers la vallée.
        </p>
        <Plan id="act-ii/courtesy-of-steel" cle="dehors" />
        <p>
          Si les personnages sont sortis par le puits, ils traversent ce plateau en direction du goulet. S’ils ont choisi une autre issue ou sont restés dans la ruine, reportez-vous aux sections correspondantes ci-dessous.
        </p>

        <BookHeading>Repérer l’embuscade</BookHeading>
        <p>
          Les personnages peuvent examiner les environs avant d’avancer. Un seul d’entre eux effectue chacun des jets suivants. S’ils ne prennent aucune précaution, passez directement à la zone 2.
        </p>
        <p>
          Un personnage peut étudier les traces autour du puits avec un jet de Perception DD 12. En cas de réussite, des empreintes récentes dans le lichen écrasé révèlent le nombre exact de mercenaires. En cas d’échec, elles se confondent avec celles des bergers, des mules et du groupe.
        </p>
        <p>
          Un personnage qui observe le goulet à distance et réussit un jet de Perception DD 15 distingue une plume rousse au bord de la corniche, puis l’archer allongé derrière elle. Le DD passe à 12 si la corde, le berger ou les traces ont déjà éveillé la méfiance du groupe. Si un combat éclate dans le goulet, les personnages agissent alors en premier, sans jet. En cas d’échec, ils ne remarquent rien, et ce sont les mercenaires qui agissent en premier.
        </p>
        <p>
          À l’entrée du goulet, un personnage qui examine le sol trouve sans jet un jeton de laiton gravé de trois plumes, coincé sous une pierre. Tomas l’a placé là comme repère pour régler son tir. Si le jeton est déplacé, sa première flèche manque automatiquement sa cible.
        </p>

        <BookHeading>Sortir par la porte de la falaise</BookHeading>
        <p>
          Un escalier caché relie la ruine à une grande porte percée dans la falaise, au-dessus de la corniche du goulet. Le survivant connaît cet accès. En son absence, il faut une heure pour le découvrir. Cassian croit la porte condamnée et n’y a posté personne. Si le berger au bonnet n’a pas encore parlé aux personnages, il les voit ouvrir la porte et les rejoint discrètement sur la rampe qui descend derrière Tomas.
        </p>
        <p>
          Le groupe peut s’approcher de l’archer en réussissant un jet collectif de Furtivité DD 12. Il a alors le choix entre l’attaquer par surprise, ce qui ajoute 1d6 aux dégâts, et le prendre en otage. Tant que Tomas est retenu, les personnages bénéficient d’un bonus de +2 à tous leurs jets de Discours contre Cassian. En cas d’échec, Tomas donne l’alerte et les mercenaires dégainent. Cassian doit d’abord calmer ses propres hommes avant de pouvoir parler.
        </p>
        <p>
          Si les personnages se contentent d’appeler Tomas, il lève les mains en jurant, et Cassian ordonne à tous de rester immobiles. Le groupe n’en retire ni avantage ni hostilité. Dans tous les cas où le dialogue s’engage, jouez la zone 2 avec le capitaine au fond du goulet et les personnages au-dessus de lui.
        </p>

        <BookHeading>Attendre dans la ruine</BookHeading>
        <p>
          Cassian se méfie des pièges, mais l’heure de son rendez-vous approche. Après une heure d’attente, il se résigne à descendre par le puits avec toute sa troupe. Les couloirs sont si étroits qu’un seul mercenaire peut attaquer à la fois.
        </p>
        <p>
          Si les machines de la ruine n’ont pas été éteintes au scénario 6, les personnages peuvent retourner ses pièges contre la troupe. Chacun met hors de combat un homme de main ou inflige 1d8 dégâts à Cassian, à Linneve ou à Tomas. Dès le premier piège, Cassian demande à négocier. Jouez alors la discussion de la zone 2 dans l’obscurité des couloirs.
        </p>
        <p>
          Les personnages peuvent aussi laisser passer la troupe et ressortir derrière elle en réussissant un jet de Furtivité DD 12. Ils traversent le goulet désert, délivrent Yara si elle est prisonnière et rejoignent la vallée avec toutes leurs découvertes. Ils ne rencontrent pas Cassian et n’apprennent rien de sa lettre. Passez à la zone 5. En cas d’échec, l’un d’eux heurte Cassian au détour d’un couloir, et le capitaine comprend aussitôt à qui il a affaire. La discussion de la zone 2 a lieu sur place.
        </p>

        <BookHeading>Passer la nuit dans la ruine</BookHeading>
        <p>
          Si le groupe a dormi dans la ruine, les mercenaires sont arrivés à la tombée du jour et ont campé sur le sentier. Leur rendez-vous n’a lieu que la nuit suivante, et rien ne les obligeait à affronter les pièges. La rencontre se déroule de la même manière, mais au matin et sans soleil couchant.
        </p>
      </BookSection>

      <BookSection title="2. Le goulet">
        <p>
          Ce couloir rocheux mesure vingt pas de long et deux de large. À mi-chemin, la paroi de gauche s’est effondrée et forme un éboulis qui descend jusqu’à la vallée. En face, une corniche surplombe le passage de six mètres. Tomas y est embusqué avec son arc. Cassian et Linneve attendent à l’autre extrémité avec les mules, les éventuels hommes de main et Yara si elle est prisonnière. Lorsque les personnages s’engagent dans le goulet, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Les parois se resserrent et ne laissent passer que deux personnes de front. Le sol est couvert de crottin frais, et l’on entend souffler une mule un peu plus loin.
          </p>
          <p>
            Un homme d’une quarantaine d’années s’avance au milieu du passage, les bras écartés et les mains vides. Il porte une barbe courte et un foulard gris de poussière. Une jeune femme en tenue de mage se tient derrière lui, le regard fixé sur l’un de vos sacs. L’homme vous compte des yeux, puis adresse un signe de tête à quelqu’un, en haut de la falaise.
          </p>
          <p>
            « Tout le monde va bien ? Pas de blessé ? »
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="goulet" />

        <BookHeading>Cassian Vel</BookHeading>
        <p>
          La question de Cassian est sincère, et il offre un bandage propre si un personnage est blessé. Il se présente ensuite, réclame la tablette et le fragment, promet de laisser partir le groupe et signale honnêtement qu’un archer le couvre. Il répond sans impatience à toutes les questions, car une longue discussion lui convient mieux qu’un combat.
        </p>
        <p>
          Si on lui demande pourquoi il n’est pas entré dans la ruine, il explique que trois bergers y sont descendus avant lui et que ses employeurs ont esquivé la question lorsqu’il a voulu savoir ce qu’ils étaient devenus. Si les personnages refusent de céder, il répond qu’il est attendu au relais du col avant l’aube et qu’il devra rendre des comptes s’il s’y présente les mains vides. Veillez à ce qu’il mentionne ce relais au cours de l’échange, car le groupe pourrait avoir à s’y rendre (zone 4).
        </p>
        <p>
          Interrogé sur ses ordres ou sur le sort réservé au groupe, il affirme que personne ne sera tué, puis demande avec inquiétude si les personnages ont entendu dire le contraire. En parlant, il porte la main à la poche de sa veste. Décrivez ce geste sans demander de jet, et répétez-le chaque fois qu’il est question de ses ordres ou de témoins.
        </p>
        <p>
          Cassian porte également une lourde bague ornée de trois plumes d’aigle. Le même emblème figure sur le cachet du dossier, les documents volés au Thalmor par Ammar, le comptable du scénario 1. Le Thalmor a prêté cette bague à Cassian pour asseoir son autorité. Si un personnage nomme le Thalmor devant lui, il rougit et dissimule sa main. Le groupe bénéficie d’un bonus de +2 à son premier jet de Discours contre lui.
        </p>
        <p>
          Si Yara est prisonnière, Cassian annonce qu’elle a mangé et qu’elle repartira avec les personnages. Ils peuvent y entendre une menace, mais Cassian est de bonne foi et la libère même après un combat.
        </p>

        <BookHeading>Négocier</BookHeading>
        <p>
          Cassian demande d’abord les deux objets, puis se contente de moins si on le lui propose. Les accords suivants ne nécessitent aucun jet. Avant que les joueurs ne se décident, rappelez-leur que tout ce qu’ils cèdent sera remis au Thalmor.
        </p>
        <p>
          <strong>La tablette et le fragment.</strong> Cassian les range dans une sacoche et libère le passage. Le relais du col (zone 4) est la seule occasion de reprendre les deux objets.
        </p>
        <p>
          <strong>Le fragment seul.</strong> Cassian prétendra que la tablette était en miettes. Le Thalmor obtient la clé de la machine, mais les personnages peuvent la reprendre la nuit même au relais, ou plus tard dans le port d’Anvil, au scénario 9.
        </p>
        <p>
          <strong>Une copie de la tablette.</strong> Cassian accepte cette solution si les joueurs y pensent d’eux-mêmes. Une feuille, un fusain et une demi-heure suffisent pour relever la gravure par frottement, et le groupe conserve ses deux objets. Prévenez les joueurs que cette copie indiquera au Thalmor où se poser sur Masser. Si la tablette a perdu un coin au scénario 6, la route est incomplète et la copie ne vaut rien, mais Cassian ne le remarque pas.
        </p>
        <p>
          Si le groupe a laissé le fragment dans la ruine, il lui suffit de le dire. Linneve, qui perçoit la présence de l’éthérium, confirme que les sacs n’en contiennent pas. Le fragment suffira à Cassian pour toucher sa paie. Il se fait décrire les pièges, laisse partir les personnages et descend avec Linneve, tandis que Tomas garde les mules à l’autre bout du goulet, d’où il ne voit pas le puits. Cassian remonte deux heures plus tard. Si les personnages sont restés l’attendre au bord du puits, ils le surprennent sur les échelons et bénéficient d’un bonus de +2 à leurs jets de Discours contre lui. Dans le cas contraire, il emporte le fragment au relais du col.
        </p>

        <BookHeading>Tromper les mercenaires</BookHeading>
        <p>
          Cassian ignore tout des Dwemers, mais Linneve entend l’éthérium émettre une note très grave à moins de dix pas. Dans son enfance, on la croyait folle à cause de cela. Si un personnage transporte le fragment, elle observe son sac depuis le début de la rencontre et finit par lui parler de ce bruit à voix basse, pendant que Cassian discute avec les autres. Si le personnage la croit et lui glisse le cristal un instant, elle l’écoute, le rend et devient sa complice. Elle ne dit rien à Cassian.
        </p>
        <p>
          Les personnages peuvent remettre au capitaine de faux objets, par exemple un caillou bleu et une chute de laiton, en réussissant un jet de Discours DD 14. Cassian s’en va satisfait et le groupe garde tout. S’il manque de 1 à 4 points, il accepte le caillou, mais doute du morceau de laiton et exige une copie de la véritable tablette. En cas d’échec, il leur rend le caillou tandis que Linneve commence à répandre sa fumée, et le combat s’engage (zone 3). Cette ruse échoue automatiquement si le véritable fragment se trouve à moins de dix pas de Linneve, sauf si elle est complice.
        </p>
        <p>
          Ils peuvent aussi prétendre n’avoir rien trouvé, à condition d’avoir caché les objets au préalable, par exemple au fond de la ruine. Ce mensonge demande un jet de Discours DD 14. Cassian fouille les sacs, examine le journal de métal et le rend, puisqu’on ne lui a jamais parlé d’un livre. Il jurera au relais que la ruine était vide. S’il manque de 1 à 4 points, il poste Tomas près du puits jusqu’au matin, et le groupe doit attendre son départ pour récupérer les objets.
        </p>
        <p>
          En cas d’échec, Cassian devine que les objets sont restés en bas. Il laisse partir les personnages, puis descend dans la ruine avec Linneve, que le chant du cristal mène à la cachette en deux heures. Le groupe peut encore l’intercepter à la sortie du puits, avec un bonus de +2 aux jets de Discours contre lui.
        </p>

        <BookHeading>Révéler le sort des bergers</BookHeading>
        <p>
          Le Thalmor avait engagé les trois bergers pour qu’ils déclenchent les pièges de la ruine, sans les avertir du danger. Les personnages ont suivi leur trace au scénario 6. Si l’un d’eux raconte cette histoire, Cassian l’interrompt. « On leur a payé la moitié d’avance, et le reste devait venir après ? » Il regarde ses deux compagnons. « C’est ce qu’on nous a promis aussi. »
        </p>
        <p>
          Un jet de Discours DD 14 le convainc que sa troupe subira le même sort. Il rompt son contrat, libère le passage sans rien prendre et montre sa lettre au groupe. Il la conserve ensuite comme preuve contre le Thalmor. S’il manque de 1 à 4 points, il laisse passer les personnages, mais demande malgré tout une copie de la tablette. En cas d’échec, il croit à un mensonge et réclame les objets une dernière fois.
        </p>
        <p>
          Le survivant a vu mourir son ami à la veste verte dans le couloir aux lames, et son témoignage donne un bonus de +2 à ce jet. Les personnages qui ignorent le sort des bergers peuvent tenter le même jet s’ils montrent à Cassian l’ordre de Vaelion Sul contenu dans le dossier d’Ammar, qui condamne tous ceux qui ont lu ses comptes.
        </p>

        <BookHeading>La lettre</BookHeading>
        <p>
          Un joueur intrigué par le geste de Cassian peut effectuer un jet de Perception DD 13. En cas de réussite, son personnage remarque un papier plié qui dépasse de la poche et un cachet aux trois plumes.
        </p>
        <RuleBox title="La lettre de Cassian" label="Document">
          <p>
            « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les empires. V. S. »
          </p>
          <p>
            La phrase qui précède les initiales est la devise de Vaelion Sul, qu’il prononcera au scénario 9. Lisez-la distinctement afin que les joueurs puissent la reconnaître. Si on l’interroge sur les initiales, Cassian donne sans hésiter le nom de l’archimage, qu’il n’a jamais rencontré.
          </p>
        </RuleBox>
        <p>
          Voler la lettre demande un jet de Vol à la tire DD 14 et n’est possible que si Cassian se trouve à portée de main, par exemple lorsqu’il se penche sur un sac. S’il manque de 1 à 4 points, le papier se déchire et le voleur n’obtient que la dernière phrase, les initiales et le cachet. En cas d’échec, Cassian lui saisit le poignet et lui demande de ne pas lire ce document. Il parle à voix basse, pour que ses compagnons ne l’entendent pas.
        </p>
        <p>
          Les personnages peuvent retourner Tomas ou Linneve contre leur capitaine en réussissant un jet de Discours DD 13, y compris pendant un combat. Le mercenaire dépose son arme et s’en va. Aucun jet n’est nécessaire si on lui montre la lettre entière. En cas d’échec, il hésite pendant un tour, puis se range aux côtés de Cassian, qui a tout entendu.
        </p>
        <p>
          Si un personnage lit à voix haute la lettre entière, Tomas abaisse son arc et demande des explications à son capitaine. Cassian avoue qu’il n’avait pas l’intention d’obéir et qu’il comptait en parler après la paie. Tomas comprend alors pourquoi il avait reçu la consigne de viser les jambes. Linneve fait remarquer que les mercenaires ont vu la ruine, eux aussi, et que l’auteur de la lettre les considérera comme des témoins. Cassian ne sait que répondre et se tourne vers les personnages. Laissez les joueurs intervenir. Plus aucun mercenaire n’accepte ensuite de se battre, et le capitaine libère le passage sans rien réclamer.
        </p>
      </BookSection>

      <BookSection title="3. Le combat dans le goulet">
        <p>
          Le combat éclate si un personnage tire une arme, si une tromperie est découverte ou si le groupe oppose un refus définitif à Cassian. Demandez immédiatement aux joueurs quel personnage transporte la tablette et lequel transporte le fragment. Les deux objets doivent avoir des porteurs différents.
        </p>
        <p>
          Les mercenaires veulent s’emparer des sacs et évitent de tuer. Au premier tour, Linneve emplit le goulet de fumée. Tomas tire dans les jambes du porteur de la tablette, puis Cassian traverse la fumée et charge ce même personnage. Si un porteur tente de s’enfuir, Tomas cesse de le ménager.
        </p>
        <RuleBox title="Se battre dans le goulet" label="Règle">
          <p>
            <strong>Fumée.</strong> Toutes les attaques à distance subissent un malus de -2, dans les deux camps. Le DD pour esquiver les flèches de Tomas passe ainsi de 13 à 11, et celui des éclairs de Linneve de 14 à 12.
          </p>
          <p>
            <strong>Passage étroit.</strong> Deux combattants au plus peuvent se tenir de front.
          </p>
          <p>
            <strong>Arracher un sac.</strong> Lorsque Cassian touche un porteur, il ne lui inflige pas de dégâts. Le personnage doit réussir un jet d’Athlétisme DD 14 pour conserver son sac. S’il manque de 1 à 4 points, il le conserve mais subit les dégâts de l’attaque.
          </p>
          <p>
            <strong>Repli.</strong> Dès que Cassian s’est emparé d’un sac, il siffle, et sa troupe court vers les mules. Le groupe dispose d’un tour pour l’arrêter.
          </p>
        </RuleBox>

        <BookHeading>La corniche</BookHeading>
        <p>
          En face de l’éboulis, des rochers tombés de la paroi permettent de grimper jusqu’à Tomas. L’ascension prend 1 tour et demande un jet d’Athlétisme DD 12. En cas d’échec, une pierre bascule et le personnage glisse jusqu’en bas, mais il peut recommencer au tour suivant. Tomas ne sait pas combattre au corps à corps et se rend dès qu’un adversaire l’atteint.
        </p>
        <p>
          Un personnage parvenu sur la corniche peut faire basculer un gros rocher dans le goulet. Cette action n’est possible qu’une fois et inflige 1d8 dégâts à deux mercenaires. Si le berger au bonnet est un allié du groupe, les personnages peuvent aussi dépenser l’une de ses aides pour qu’il fasse tomber des pierres depuis la paroi opposée, avec le même effet.
        </p>

        <BookHeading>La reddition de Cassian</BookHeading>
        <p>
          Cassian dépose son épée lorsque sa Santé descend à 11 ou que ses deux compagnons sont hors de combat. Il demande la permission d’emmener ses blessés. Sa veste, arrachée pendant l’affrontement, est tombée au sol avec la lettre dans la poche, et les personnages peuvent la ramasser. Le sort qu’ils réservent à Cassian déterminera son camp au scénario 9.
        </p>
        <p>
          S’ils le laissent partir avec ses blessés, il les remercie et évite le relais, où il n’a plus rien à livrer. Le Thalmor le recherchera pour avoir épargné des témoins, et il se souviendra de leur clémence. Les personnages peuvent aussi garder ses armes et ses mules. Cassian repart alors à pied, un blessé sur le dos. Aucun employeur ne voudra d’un mercenaire désarmé, et il finira par retourner au service du Thalmor. Notez que le groupe l’a humilié.
        </p>
        <p>
          S’il est capturé ou tué, les personnages prennent aussi à son doigt la bague aux trois plumes. Elle permet de se faire passer pour un envoyé du Thalmor auprès d’un de ses espions, le temps d’une conversation. Prisonnier, Cassian supplie le groupe de libérer ses compagnons. Prévenez les joueurs que le Thalmor surveille les portes de la ville et qu’un tel captif les fera repérer. S’ils le relâchent en chemin, considérez qu’ils l’ont épargné.
        </p>
        <p>
          Cassian et ses compagnons peuvent jouer un rôle important au scénario 9. Si le combat tourne au massacre, faites-les battre en retraite plus tôt.
        </p>

        <BookHeading>Fuir par l’éboulis</BookHeading>
        <p>
          Les personnages peuvent à tout moment s’enfuir par l’éboulis, avant ou pendant le combat. Annoncez-leur les risques au préalable. Si Tomas occupe encore la corniche, il tire une flèche sur chaque porteur, sans chercher cette fois à épargner sa cible.
        </p>
        <p>
          Chaque personnage effectue un jet d’Athlétisme ou de Survie DD 12. Le DD passe à 14 si un berger hostile leur jette des pierres. Si Yara est cachée en haut de la pente, elle leur indique les rochers stables et donne à tout le groupe un bonus de +2. En cas d’échec, le joueur choisit entre subir 1d6 dégâts et perdre son sac, qui s’accroche à un rocher où les mercenaires le récupèrent.
        </p>
        <p>
          Tous les personnages atteignent la vallée, y compris le survivant, que l’un d’eux porte sur son dos, et les mercenaires renoncent à la poursuite. Les objets perdus partent avec Cassian pour le relais du col (zone 4). Si Yara était prisonnière, Cassian la relâche, et elle rejoint le groupe une heure plus tard, indemne.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Cassian prend la tablette et le fragment, fait soigner les blessés et ordonne de ligoter le groupe. Avant de partir, il plante un couteau dans le sol à quelques mètres d’eux, car la nuit sera glaciale. Tomas proteste que les prisonniers savent où va la troupe et la suivront. Cassian admet que c’est possible et se met en route. Les personnages atteignent la lame et se libèrent en dix minutes. Ils peuvent alors gagner le relais du col. Si Yara était prisonnière, Cassian la relâche plus loin sur le sentier, et elle les retrouve une heure plus tard.
        </p>
      </BookSection>

      <BookSection title="4. Le relais du col">
        <p>
          Jouez cette partie si Cassian a emporté la tablette, le fragment ou une copie, et si les personnages décident de les reprendre. Ses mules lui donnent trop d’avance pour qu’on le rattrape avant le relais.
        </p>
        <p>
          Cette vaste auberge isolée se trouve à deux heures de marche. Un vieux veilleur sourd y entretient le feu toute la nuit pour les voyageurs égarés. L’entrée principale, au sud, donne sur la salle commune, dont une fenêtre s’ouvre à l’est sur la cour. L’écurie attenante possède une porte extérieure au nord et une petite porte qui communique avec la salle.
        </p>
        <p>
          Le berger au bonnet connaît un raccourci qui mène à l’arrière de l’écurie. Y conduire le groupe dépense une de ses aides et donne un bonus de +2 au jet pour passer par l’écurie. À l’arrivée des personnages dans la cour, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le froid engourdit les doigts. L’auberge est plongée dans l’obscurité, à l’exception d’une fenêtre dont la lumière tombe sur la boue gelée. Une mule frappe du sabot dans l’écurie.
          </p>
          <p>
            Au fond de la salle, Cassian est assis en face d’un tout jeune Haut-Elfe aux bottes crottées, qui rédige un document avec application. Une sacoche est posée sur la table. Près de l’entrée, deux voyageurs au dos raide n’ont pas touché à leur bière. Leurs bottes sont identiques.
          </p>
        </ALire>
        <Plan id="act-ii/courtesy-of-steel" cle="relais" />
        <p>
          Le jeune elfe est le courrier du Thalmor. Il s’est perdu dans la montagne et vient d’arriver. C’est sa première mission importante, et la crainte de commettre une erreur le rend extrêmement pointilleux. Les deux voyageurs sont des soldats chargés de sa protection. La sacoche contient ce que Cassian a pris au groupe. Si les personnages ne possèdent pas la lettre de Cassian, elle est dépliée à côté.
        </p>
        <p>
          La conversation s’entend depuis la fenêtre. Le courrier doit consigner dans son rapport la mort des témoins et demande à Cassian de la confirmer. Cassian élude la question et exige d’abord son argent. Laissez aux joueurs le temps de comprendre que ces témoins sont leurs personnages et que Cassian les protège.
        </p>

        <BookHeading>Voler la sacoche</BookHeading>
        <p>
          Un personnage peut traverser l’écurie sans réveiller les mules, puis atteindre la table par la petite porte, en réussissant un jet de Furtivité DD 13. En cas d’échec, une mule se met à braire, et les soldats sont debout avant qu’il n’ait atteint la sacoche.
        </p>
        <p>
          Il peut également entrer par la porte principale en se présentant comme un voyageur. Le veilleur l’invite à se réchauffer près du feu. Cassian le reconnaît et ne dit rien. Un jet de Vol à la tire DD 14 permet au personnage de saisir la sacoche en passant près de la table. En cas d’échec, un soldat l’arrête d’une main sur l’épaule.
        </p>
        <p>
          Enfin, le berger au bonnet peut dépenser une aide pour lâcher les mules dans la cour. Tous les occupants se précipitent à la fenêtre, et le groupe s’empare de la sacoche sans jet. Dans les trois cas, le voleur emporte aussi la lettre si elle se trouve sur la table.
        </p>
        <p>
          S’il manque de 1 à 4 points à l’un de ces jets, le personnage prend la sacoche, mais sous les yeux des soldats. En cas de combat, seuls ces deux hommes affrontent le groupe. Le courrier se cache sous la table. Cassian a livré sa marchandise et n’intervient pas. Tomas et Linneve, logés à l’étage, entrouvrent leur porte, puis la referment en voyant que leur capitaine reste assis.
        </p>

        <BookHeading>Parler à Cassian</BookHeading>
        <p>
          Si un personnage attire discrètement l’attention de Cassian par la fenêtre, celui-ci prétend aller voir ses mules et sort seul dans la cour. S’il avait fait ligoter le groupe, il se réjouit que les prisonniers aient trouvé le couteau. Il ne veut plus servir le Thalmor, mais il doit nourrir ses deux compagnons et demande une contrepartie pour s’en aller.
        </p>
        <p>
          Il accepte 100 septims ou la promesse d’un service. Dans le second cas, notez que le groupe a une dette envers lui, qu’il réclamera au scénario 9. Une fois l’accord conclu, il réveille Tomas et Linneve, invoque un prétexte auprès du courrier et disparaît avec eux. Son départ affole le jeune elfe, et le groupe bénéficie d’un bonus de +2 à son prochain jet pour prendre la sacoche.
        </p>

        <BookHeading>Si le courrier garde la sacoche</BookHeading>
        <p>
          Au matin, le courrier rejoint sur la route quatre soldats et un convoi de caisses, trop bien protégé pour être attaqué. Si les personnages le suivent quelque temps, un charretier leur apprend qu’il se rend à Anvil, un port de l’Empire situé loin au sud.
        </p>
        <p>
          À Anvil, la douane a saisi une énorme pierre d’éthérium qui appartient au Thalmor. La pierre est désormais perdue parmi des centaines de caisses. Deux morceaux d’éthérium vibrent lorsqu’on les rapproche, et le Thalmor compte utiliser le fragment pour la retrouver. Ne révélez pas cette raison aux joueurs. Le groupe pourra reprendre le fragment à Anvil, au scénario 9. La tablette est embarquée pour Alinor, la capitale des Hauts-Elfes, et devient définitivement inaccessible.
        </p>
      </BookSection>

      <BookSection title="5. La borne sept">
        <p>
          Cette scène a lieu quelle que soit l’issue des précédentes. Si le survivant accompagne le groupe, commencez par son départ. Les siens l’attendent devant une bergerie, au bas du col. Avant de les rejoindre, il se tourne vers le personnage qui l’a porté et promet au groupe une place à leur table.
        </p>
        <p>
          Le lendemain soir, les personnages atteignent la borne sept, la vieille pierre qui marque le début du chemin de la ruine. Leur contact du scénario 4 les y attend. Près de Haltevoie, c’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. Près de Sentinelle, c’est le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Si ce contact a été arrêté, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> le remplace.
        </p>
        <ALire>
          <p>
            Une odeur de soupe flotte sur la route. Près de la vieille borne, un feu brûle à côté d’une carriole arrêtée. Une silhouette se lève, approche une lanterne de chacun de vos visages et pousse un long soupir. Du pain et des couvertures sont préparés pour tout le monde.
          </p>
          <p>
            Dans le ciel dégagé, Masser se lève derrière la montagne. La lune est si grande que l’on distingue des taches sombres à sa surface, et sa lumière rouge éclaire la borne et la vallée.
          </p>
        </ALire>
        <p>
          Le texte ci-dessous prend Celinne pour exemple. Les trois contacts fournissent les mêmes informations, mais Celinne parle avec lenteur et précision, Salim sert la soupe en marchant autour du feu et Nahla s’exprime très vite. Le contact explique qu’il a calculé la durée du voyage pour retrouver le groupe ici, car le Thalmor surveille les portes de la ville.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          Demandez aux joueurs de raconter leur expédition et de montrer leurs découvertes. Celinne examine le journal et en traduit trois phrases. Le départ doit avoir lieu lorsque les deux lunes n’en forment qu’une. Le petit cristal est la clé d’une vieille machine située « là-haut », c’est-à-dire sur Masser. Enfin, un cristal beaucoup plus gros, appelé le cœur, est nécessaire pour soulever la coque du navire.
        </p>
        <p>
          Laissez les joueurs en tirer leurs conclusions, puis assurez-vous qu’ils ont compris les points suivants.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Les Dwemers voulaient atteindre Masser, et le Thalmor poursuit le même but.</li>
          <li>Le fragment met en marche, sur cette lune, une machine dont le journal ne dit rien de plus.</li>
          <li>Aucun navire ne peut décoller sans une énorme pierre d’éthérium. Celinne ignore où en trouver une.</li>
          <li>La machine que le Thalmor assemble près d’Alinor est une affaire distincte.</li>
        </ul>

        <BookHeading>La proposition de Celinne</BookHeading>
        <p>
          Celinne souhaite que les personnages atteignent la lune avant le Thalmor, mais elle a honte de leur demander un tel voyage. Elle dit seulement qu’elle peut encore écrire aux autorités pour dénoncer la machine d’Alinor, et qu’aucune lettre n’empêchera le Thalmor de se poser sur Masser. Laissez un joueur formuler lui-même l’idée du voyage.
        </p>
        <p>
          Pour construire un navire, elle recommande de se rendre à la Cité impériale, où se trouvent deux écoles de mages, le Synode et le Collège des Murmures, ainsi que les représentants de l’Empire. Un joueur peut rappeler que l’Empire a emprisonné Ammar al-Rihad. Celinne répond qu’Ammar était seul et n’avait que trois feuilles, alors que les personnages possèdent un livre que tous les savants voudront étudier. Elle leur conseille d’écouter les offres, de se sentir libres de les refuser et de ne rien signer le premier jour.
        </p>
        <p>
          Si le groupe détient la lettre trouvée au scénario 1, qui ordonnait de cacher Ammar, rappelez aux joueurs que son signataire, le puissant conseiller Daro, vit à la capitale. Demandez-leur ensuite si leurs personnages acceptent de partir et lequel d’entre eux portera les plans.
        </p>
        <p>
          Si les personnages se sont rendus à la ruine sans repasser par la ville et avaient caché le dossier d’Ammar chez Salim, le marchand ou Nahla le leur rapporte. Le contact leur apprend aussi que Riven Sloane, le faussaire de Puits-Maigre, est venu réclamer son dû. Riven voulait un nom, l’a obtenu ailleurs et considère leur dette comme effacée.
        </p>

        <BookHeading>Objets perdus et informations manquantes</BookHeading>
        <p>
          Celinne aide le groupe à surmonter ses pertes. Si la tablette a disparu, elle précise que le journal décrit le même navire et suffira à obtenir une audience. La route, elle, pourra être recherchée dans les archives impériales. Si le Thalmor possède une copie de la route, elle avertit les personnages que le temps presse. Si le fragment a été perdu, elle leur suggère d’interroger les douaniers de la Cité impériale, car une pierre qui chante ne passe pas inaperçue dans un port.
        </p>
        <p>
          Si personne n’a lu la lettre de Cassian, le contact montre un ordre similaire que le Thalmor lui a adressé, fermé par le cachet aux trois plumes. Lisez-en la conclusion, « Le ciel n’attend pas les empires. V. S. », et donnez le nom de l’archimage Vaelion Sul. Les joueurs doivent connaître cette phrase avant l’acte III.
        </p>

        <BookHeading>La légende de Lorkhan</BookHeading>
        <p>
          Plus tard dans la soirée, Celinne contemple Masser et rapporte une légende que lui racontait sa grand-mère. Le dieu Lorkhan eut l’idée du monde et persuada les autres dieux de l’aider à le créer. Ils y perdirent presque toute leur puissance. Lorsqu’ils comprirent qu’elle ne leur reviendrait jamais, ils tuèrent Lorkhan, et son corps se brisa en deux dans le ciel. Les deux moitiés sont Masser et Secunda, la petite lune blanche. Les hommes remercient Lorkhan de leur avoir donné le monde, mais les Hauts-Elfes ne lui ont jamais pardonné.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Vise le sac du porteur et se rend à 11 de Santé.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Crée de la fumée au premier tour, puis lance des éclairs. Se rend au corps à corps.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Bénéficie de +2 en Garde contre les tirs sur la corniche. Se rend au corps à corps.' },
          { nom: 'Homme de main', nombre: '0 à 2, selon l’Avance', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2, au relais', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Refuse toute négociation.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Celinne rentrera en ville au matin avec des marchands. Elle laisse au groupe la carriole, les couvertures et des provisions, et promet d’écrire aux deux écoles de mages pour annoncer sa venue. Le palais impérial interceptera ces lettres, et toute la Cité attendra les personnages au scénario 8. Ne le révélez pas aux joueurs.
        </p>
        <p>
          Yara indique la route de l’est, qui contourne la ville, et estime le voyage à trois semaines, ou un peu moins en l’absence de neige. Si elle n’est pas là, Celinne donne ces renseignements. Demandez enfin à chaque joueur quelle est la dernière chose que regarde son personnage avant de s’endormir. Le scénario 8 commence sur le pont de la Cité impériale.
        </p>

        <BookHeading>Terminer la campagne ici</BookHeading>
        <p>
          La fin de l’acte II peut également servir de conclusion à la campagne. Dans ce cas, les personnages confient les plans à leur contact, qui se charge de les cacher. Le Thalmor n’est plus le seul à connaître le secret des Dwemers, et l’histoire s’achève autour du feu.
        </p>
        <p>
          Jouez la zone 5 jusqu’à la légende de Lorkhan, en omettant la proposition de Celinne et les préparatifs du départ. Remplacez ensuite la dernière question par la suivante : où se trouvera chaque personnage la prochaine fois que Masser sera pleine ? Les réponses des joueurs tiennent lieu d’épilogue, et le tableau des conséquences devient inutile.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario, et +1 supplémentaire pour avoir terminé l’acte II.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a conservé la tablette et le fragment.', change: 'Il possède la route de Masser et la clé de la machine. Ces objets donnent un bonus de +2 pour convaincre ceux qui les convoitent à la Cité impériale.', quand: 'Scénario 8' },
            { fait: 'Le Thalmor détient la tablette, ou une copie comportant la route.', change: 'Vaelion Sul connaît le point d’arrivée sur Masser et y agira en premier. Ignorez cette ligne si le groupe a repris la sacoche au relais.', quand: 'Scénario 14' },
            { fait: 'La tablette est perdue.', change: 'Le journal procure les mêmes appuis à la Cité impériale, mais le DD du jet pour vérifier la route de Masser passe de 14 à 16.', quand: 'Scénarios 8 et 10' },
            { fait: 'Le fragment est parti avec le convoi.', change: 'Le groupe peut le reprendre à Anvil, où se trouve aussi la grosse pierre capable de soulever un navire.', quand: 'Scénario 9' },
            { fait: 'Le groupe détient la lettre signée V. S., entière ou déchirée.', change: 'Elle prouve que le Thalmor fait assassiner les témoins. Elle donne un bonus de +2 auprès de Serena, une légate de l’armée impériale, et de Silene, une espionne du Collège des Murmures.', quand: 'Scénario 8' },
            { fait: 'Cassian et le groupe se sont quittés en bons termes, après un accord, une discussion ou une défaite sans humiliation, et au moins un de ses compagnons est vivant.', change: 'Le Thalmor apprend qu’il a épargné des témoins et le recherche. À Anvil, il demande un abri pour ses compagnons survivants et combat aux côtés du groupe s’il l’obtient. Cette aide règle aussi une éventuelle dette.', quand: 'Scénario 9' },
            { fait: 'Le groupe a pris les armes et les mules de Cassian vaincu, ou tué l’un de ses compagnons qui se rendait. L’autre est vivant.', change: 'Cassian retourne au service du Thalmor, qui le menace de la corde. À Anvil, il commande les voleurs de la grosse pierre.', quand: 'Scénario 9' },
            { fait: 'Cassian est mort, a perdu ses deux compagnons, n’a jamais rencontré le groupe ou l’a quitté en ennemi sans avoir été humilié.', change: 'Il ne réapparaît pas. À Anvil, les voleurs obéissent à Syllandil, l’inquisiteur du Thalmor présent à la réunion du scénario 4, ou à un autre officier.', quand: 'Scénario 9' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Les habitants du col gardent le silence sur son passage. Si les personnages avaient fait une promesse à la meneuse des bergers, elle est tenue.' },
            { fait: 'Le survivant est rentré vivant.', change: 'Le passage du col reste définitivement ouvert et gratuit pour le groupe. Ce récit touche aussi le conseiller Daro et donne un bonus de +2 pour conclure un accord avec lui.', quand: 'Scénario 8' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col par sa faute.', change: 'Les bergers vont eux-mêmes chercher leurs morts et interdisent désormais le col au groupe.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
