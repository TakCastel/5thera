import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Embuscade sous la falaise' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="L’essentiel">
        <p>
          Les personnages ressortent de l’Airain creux, une vieille ruine dwemer, avec les plans d’un vaisseau qui devait aller sur la lune. Dehors, un capitaine de mercenaires bloque le seul sentier. Le Thalmor, le parti des Hauts-Elfes, le paie pour rapporter ces trouvailles.
        </p>
        <p>
          L’homme est poli, fatigué, et il n’a aucune envie de se battre. On peut discuter avec lui, le tromper, le voler ou
          retourner ses amis contre lui. Les joueurs doivent décider ce qu’ils acceptent de perdre pour rentrer vivants.
        </p>
        <p>
          Si le capitaine leur prend quelque chose, ils auront encore la nuit pour le lui voler. L’acte II se termine ensuite autour d’un feu, où
          tout le monde comprend enfin ce que le groupe a trouvé.
        </p>
      </BookSection>

      <BookSection title="Le mercenaire qui ne voulait pas tuer">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> dirige une petite compagnie. Au scénario 4, il était à
          la réunion secrète où le Thalmor préparait son expédition vers la ruine. Il devait partir plus tard, avec beaucoup de monde. Mais l’espion Vaelor a appris le départ du groupe, et Cassian a dû partir le jour même, avec les gens qu’il avait sous la main.
        </p>
        <p>
          Il est arrivé trop tard pour entrer le premier. Il n’allait pas risquer ses compagnons au milieu des pièges, alors il
          attend à la sortie. Avant l’aube, il doit livrer sa prise à un courrier du Thalmor, au relais du col, à deux heures de
          marche. On lui versera là-bas le reste de sa paie.
        </p>
        <p>
          Il cherche deux choses. La tablette de métal porte les plans du vaisseau et la route de Masser, la grande lune rouge.
          Le fragment d’éthérium, un cristal bleu gros comme un pouce, sert de clé à une machine qui dort sur cette lune. Personne ne
          lui a parlé du journal des ingénieurs, et le groupe le gardera quoi qu’il arrive.
        </p>
        <p>
          Cassian cache quelque chose à ses propres compagnons. Son ordre écrit lui demande aussi de tuer les témoins. Il a décidé de désobéir, mais il n’a pas osé le leur dire. La lettre est dans la poche de sa veste. Il ne peut pas la brûler, le courrier la lui réclamera avant de le payer.
        </p>
        <p>
          Jouez-le embarrassé. Il répète un peu trop souvent que tout le monde va rentrer chez soi.
        </p>
        <p>
          Gardez le reste pour vous. L’archimage Vaelion Sul, qui paie tout cela, possède déjà un navire. Il lui manque la route
          et la clé. Les joueurs l’apprendront bien plus tard.
        </p>
      </BookSection>

      <BookSection title="Les guetteurs de la montagne">
        <p>
          Avant de jouer, ressortez vos notes des scénarios 5 et 6. Elles vous disent qui attend dehors et qui peut aider le
          groupe.
        </p>

        <BookHeading>La petite troupe de Cassian</BookHeading>
        <p>
          Deux personnes ne quittent jamais le capitaine. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj> est une jeune mage
          bretonne qui préfère la fumée et les illusions aux blessures. <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>,
          un archer nordique, suit Cassian depuis six ans et se plaint de tout.
        </p>
        <RuleBox title="Combien de mercenaires attendent dehors" label="Règle">
          <p>Regardez l’Avance qui reste au groupe quand il sort de la ruine.</p>
          <p>
            <strong>2 ou plus.</strong> Cassian, Linneve et Tomas sont seuls.
          </p>
          <p>
            <strong>1.</strong> Ajoutez un homme de main.
          </p>
          <p>
            <strong>0 ou moins.</strong> Ajoutez-en deux.
          </p>
          <p>
            <strong>Deux ou trois joueurs.</strong> Enlevez un homme de main. S’il n’y en a pas, enlevez Linneve et donnez ses répliques à Tomas. Il n’y aura pas de fumée, et personne n’entendra chanter le cristal.
          </p>
        </RuleBox>
        <p>
          Si l’Attention a atteint 3 en ville, Vaelor a décrit les personnages à Cassian. Le capitaine les reconnaît, et les joueurs comprennent qu’on les surveillait déjà avant leur départ.
        </p>

        <BookHeading>La corde bleue de Yara</BookHeading>
        <p>
          La guide <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> avait proposé de faire le guet près du puits. Si le groupe l’a payée, elle a tenu parole. Quand elle a vu arriver les mercenaires, elle a coupé sa corde bleue. La corde est tombée au fond du puits, c’était le signal convenu.
        </p>
        <p>
          Si l’Avance était encore de 1 ou plus quand le groupe est arrivé au puits, Yara a eu le temps de se cacher en haut de l’éboulis, une grande pente de cailloux. Sinon, les mercenaires l’ont attrapée et elle est assise près de leurs mules, une couverture sur les épaules.
        </p>
        <p>
          Si personne ne l’a payée, elle est redescendue dans la vallée. La corde pend toujours à sa place. Les joueurs en déduiront peut-être que la voie
          est libre. Laissez-les croire.
        </p>

        <BookHeading>Le berger sur les hauteurs</BookHeading>
        <p>
          À la fin du scénario 6, un berger est venu demander des nouvelles de son frère, que le Thalmor avait envoyé mourir dans
          les pièges. Jouez cette rencontre maintenant si elle n’a pas encore eu lieu.
        </p>
        <p>
          Si le groupe lui a dit la vérité, il l’a prévenu de l’embuscade, puis il est remonté dans les rochers. Il aidera une fois, quand les joueurs voudront. Il peut faire rouler des pierres sur deux
          mercenaires (1d8 dégâts chacun), ou guider le groupe jusqu’au relais par un chemin que personne ne surveille.
        </p>
        <p>
          Si le groupe a menti ou refusé de répondre, le berger est là-haut aussi, mais il est furieux. Il fera rouler ses pierres sur les personnages s’ils s’enfuient par l’éboulis.
        </p>
        <Autrement titre="Si un berger est mort au col par leur faute, au scénario 5">
          <p>Aucun berger ne vient leur parler, mais il y en a un là-haut, avec ses pierres. Faites comme si le groupe avait menti.</p>
        </Autrement>

        <BookHeading>Le rescapé de l’Airain creux</BookHeading>
        <p>
          Le groupe a peut-être sorti de la ruine le seul survivant des trois bergers. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, Iddar du côté de Sentinelle. Il tient à peine debout et reste avec le groupe jusqu’à la vallée. Le berger des hauteurs en est si heureux
          qu’il aidera deux fois au lieu d’une.
        </p>
      </BookSection>

      <BookSection title="Trois chemins vers la lumière">
        <p>
          La journée se termine et le groupe est encore sous terre. Laissez-lui dix minutes pour souffler avant de sortir.
          Chacun récupère 1d6 de Santé et 2 de Magie, à condition de ne pas s’être déjà reposé depuis le dernier combat.
        </p>
        <p>
          Dehors, le puits s’ouvre au milieu d’un plateau de pierre nue. Un seul sentier en descend, vers l’ouest. Il passe
          par le goulet, un couloir de roche long de vingt pas et large de deux. À mi-chemin, la paroi de gauche s’est effondrée. C’est l’éboulis, une pente de cailloux qui file jusqu’à la vallée.
        </p>
        <p>
          Tomas est couché sur une corniche, à six mètres au-dessus du goulet. Cassian et Linneve attendent en bas, près des
          mules, avec les hommes de main.
        </p>
        <Autrement titre="Si le groupe a dormi dans la ruine">
          <p>
            Il sort au matin, et Cassian l’attend depuis la veille au soir. Son rendez-vous au relais est repoussé à la nuit
            suivante. Le reste ne change pas.
          </p>
        </Autrement>

        <BookHeading>Remonter par le puits</BookHeading>
        <p>
          On sort un par un, les deux mains sur les échelons. Du côté de Haltevoie, il y a du brouillard et on ne voit pas à dix
          pas. Du côté de Sentinelle, le soleil se couche juste en face et tout le monde plisse les yeux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Examiner le bord du puits',
              test: 'Perception DD 12',
              suite: 'Des bottes sont passées par ici tout à l’heure. Le groupe peut compter les mercenaires et il sait qu’on l’attend.',
              rate: 'il y a tellement de traces qu’on n’en tire rien.'
            },
            {
              quoi: 'Observer le goulet avant d’entrer',
              test: 'Perception DD 15 (12 si le groupe est prévenu)',
              suite: 'Quelqu’un voit l’archer et avertit les autres. En cas de bagarre, le groupe agira le premier. Il est prévenu s’il a trouvé la corde par terre, parlé au berger ou compté les traces de bottes.',
              rate: 'personne ne voit Tomas. En cas de bagarre, les mercenaires agiront les premiers.'
            },
            {
              quoi: 'Regarder par terre à l’entrée',
              suite: 'Un jeton de laiton gravé de trois plumes est coincé sous une pierre. Tomas s’en sert pour mesurer ses tirs. Si quelqu’un déplace le jeton, la première flèche de Tomas manquera sa cible.'
            }
          ]}
        />
        <p>Pour ces jets, il suffit qu’un seul personnage réussisse. Cassian se montre dès qu’ils entrent dans le goulet.</p>

        <BookHeading>Surgir au-dessus de l’archer</BookHeading>
        <p>
          Si le rescapé est là, il montre au groupe un escalier caché. Sans lui, on le trouve en cherchant pendant une heure. L’escalier monte à la grande porte de la falaise, que Cassian croit condamnée. De là, une rampe descend sur la corniche, dans le dos de
          Tomas.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’approcher de Tomas sans bruit',
              test: 'Furtivité DD 12, tout le groupe ensemble',
              suite: 'Le groupe peut attaquer le premier, avec 1d6 dégâts de plus. Il peut aussi tenir l’archer en respect et appeler Cassian de là-haut, avec +2 aux jets de Discours.',
              rate: 'Tomas se retourne et crie. Cassian lève la tête et la discussion commence, mais tout le monde est sur les nerfs.'
            },
            {
              quoi: 'L’appeler tranquillement',
              suite: 'Tomas sursaute, jure et lève les mains. D’en bas, Cassian demande que personne ne fasse de bêtise. Le groupe n’a pas de bonus, mais personne n’est fâché.'
            }
          ]}
        />

        <BookHeading>Attendre les mercenaires dans le noir</BookHeading>
        <p>
          Le groupe peut aussi rester en bas. Cassian a un rendez-vous et finit par perdre patience. Au bout d’une heure, il
          descend par le puits avec toute sa troupe.
        </p>
        <Choix
          options={[
            {
              quoi: 'Réarmer les pièges de la ruine',
              suite: 'C’est possible si les machines tournent encore. Chaque piège met un homme de main hors de combat, ou inflige 1d8 dégâts à Cassian, Linneve ou Tomas. Dès le premier piège, Cassian crie dans le noir qu’il voudrait parler. Jouez alors la scène suivante dans les couloirs.'
            },
            {
              quoi: 'Les laisser passer et filer',
              test: 'Furtivité DD 12',
              suite: 'Le goulet est désert. Le groupe détache Yara si elle est prisonnière et rentre avec toutes ses trouvailles, sans avoir vu Cassian ni sa lettre. Passez au feu de la borne sept.',
              rate: 'les deux groupes se cognent au détour d’un couloir. Cassian s’excuse, puis il commence à parler.'
            }
          ]}
        />
        <p>
          En cas de combat sous terre, les couloirs sont si étroits qu’un seul mercenaire attaque à la fois.
        </p>
      </BookSection>

      <BookSection title="Face à Cassian dans le goulet">
        <p>
          Voici la grande scène de la soirée. Prenez votre temps. Tant que personne ne tire son arme, tout peut se négocier.
        </p>
        <ALire>
          <p>
            Le sentier descend entre deux murs de roche et vous marchez deux par deux. Après la chaleur de la ruine, l’air vous
            gèle les oreilles. Plus bas, un homme sort de l’ombre et s’arrête au milieu du passage. Il écarte les bras pour
            montrer ses mains vides.
          </p>
          <p>
            Il a la quarantaine, une barbe courte et un foulard couleur de poussière. Il vous compte et il regarde vos sacs. Puis il lève les yeux vers la falaise, juste au-dessus de vous, et fait un petit signe de tête à quelqu’un.
          </p>
        </ALire>
        <p>
          « Bonjour. Tout le monde va bien ? Pas de blessé ? » Il attend vraiment la réponse.
        </p>
        <p>
          « Tant mieux. Je m’appelle Cassian
          Vel. On me paie pour rapporter une tablette en métal et un cristal bleu, et je crois que vous les avez. Vous les posez
          par terre et vous rentrez chez vous. J’ai un archer là-haut, je préfère vous le dire tout de suite. »
        </p>
        <p>
          Glissez dans la conversation qu’on l’attend au relais du col avant l’aube. Les joueurs sauront où le chercher plus
          tard.
        </p>
        <p>
          Il porte une chevalière gravée de trois plumes autour d’un œil, le même dessin que sur le cachet du dossier d’Ammar. Le Thalmor la lui a prêtée pour qu’on lui obéisse.
        </p>
        <p>
          Si un personnage la reconnaît et lui dit en face pour qui il travaille, il rougit et cache sa main dans son dos. Le groupe a +2 à son premier jet de Discours contre lui.
        </p>
        <p>
          Si Yara est sa prisonnière, il l’annonce tout de suite, comme une bonne nouvelle. « Votre guide est avec nous.
          Elle a mangé. Elle repartira avec vous, évidemment. » Les joueurs entendront une menace. Pourtant Cassian est sincère, et il libérera Yara même après un combat.
        </p>

        <BookHeading>La tablette recopiée au fusain</BookHeading>
        <p>
          Cassian doit rapporter quelque chose, n’importe quoi, pour être payé. Il accepte ces trois marchés sans jet de dés.
          Prévenez les joueurs de ce qu’ils donnent à l’ennemi avant qu’ils se décident.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui laisser une copie de la tablette',
              prix: 'Le Thalmor aura la route de Masser',
              suite: 'On pose une feuille sur le métal, on frotte au fusain, et une demi-heure plus tard le groupe repart avec tout. Si le coin où la route était gravée est resté dans la ruine, la copie ne vaut rien et Cassian n’y voit que du feu.'
            },
            {
              quoi: 'Lui céder le fragment',
              prix: 'Le Thalmor aura la clé',
              suite: 'Le groupe garde la tablette, et Cassian dira qu’il l’a trouvée en miettes. On peut reprendre le cristal cette nuit au relais, ou au scénario 9 dans le port d’Anvil.'
            },
            {
              quoi: 'Tout poser par terre',
              prix: 'Le Thalmor aura les deux',
              suite: 'Cassian remercie, ramasse et s’écarte pour les laisser passer. Le groupe pourra encore tout reprendre cette nuit, au relais.'
            }
          ]}
        />
        <Autrement titre="Si le fragment est resté dans la ruine">
          <p>
            Le groupe peut le dire à Cassian. Linneve, sa mage, sait entendre l’éthérium. Elle tend l’oreille vers leurs sacs et confirme. Avec le cristal, Cassian aura de quoi se faire payer, alors il les laisse passer et descend le chercher.
          </p>
          <p>
            Deux heures plus tard, il remonte par les échelons, les deux mains prises. Si le groupe l’attend au bord du puits, il a +2 pour lui parler. Sinon, Cassian emporte le cristal au relais.
          </p>
        </Autrement>

        <BookHeading>Un faux cristal pour un homme pressé</BookHeading>
        <p>
          Cassian ne connaît rien aux Dwemers. Linneve, elle, a un drôle de don. À moins de dix pas, elle entend l’éthérium
          chanter, une seule note, très basse. Elle fixe déjà l’un de leurs sacs en penchant la tête.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner de faux objets',
              test: 'Discours DD 14',
              suite: 'Un caillou bleu, un bout de laiton et une bonne histoire font l’affaire. Cassian repart avec, et le groupe garde tout. En cas de réussite avec un ennui, il a un doute et veut aussi une copie de la tablette. Mais si Linneve entend le vrai cristal, elle prévient son capitaine.',
              rate: 'il soupire et leur rend le caillou. Linneve prépare un sort.'
            },
            {
              quoi: 'Mettre Linneve dans la confidence',
              suite: 'Elle entend cette note depuis qu’elle est petite et personne ne l’a jamais crue. Si on lui laisse tenir le cristal un moment, elle ne dira rien à Cassian.'
            }
          ]}
        />

        <BookHeading>Ce qui est arrivé aux trois bergers</BookHeading>
        <p>
          Le groupe peut aussi ouvrir les yeux du capitaine. Le Thalmor a payé trois bergers, puis il les a envoyés mourir dans
          les pièges. Si les joueurs lui racontent cette histoire, il s’arrête net.
        </p>
        <p>
          « Attendez. Une minute, s’il vous plaît. » Il regarde Tomas sur sa corniche, puis Linneve. « Ces bergers, on les avait
          payés. Comme nous. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre que ses amis seront les suivants',
              test: 'Discours DD 14',
              suite: 'Il renonce à son contrat et les laisse passer avec tout. Il leur fait même lire l’ordre de tuer les témoins, puis il range la lettre. Si le Thalmor s’en prend à lui un jour, il aura au moins cette preuve. En cas de réussite avec un ennui, il lui faut quand même une copie de la tablette.',
              rate: 'il croit à une histoire inventée pour l’attendrir. Il réclame les objets une dernière fois.'
            },
            {
              quoi: 'Faire parler le rescapé',
              suite: 'Le berger raconte la veste verte de son ami et le couloir aux lames. +2 au jet pour convaincre Cassian.'
            },
            {
              quoi: 'Montrer la troisième feuille du dossier',
              suite: 'Vaelion Sul y ordonne de faire taire tous ceux qui ont lu ses comptes. Avec cette feuille, on peut tenter de convaincre Cassian même si on ne sait rien des bergers.'
            }
          ]}
        />

        <BookHeading>La lettre aux trois plumes</BookHeading>
        <p>
          Chaque fois que quelqu’un prononce le mot « témoin », la main de Cassian va toute seule à la poche de sa veste. On le remarque avec un jet de Perception DD 13.
        </p>
        <Choix
          options={[
            {
              quoi: 'Voler la lettre',
              test: 'Vol à la tire DD 14',
              suite: 'Il faut que Cassian soit tout près, par exemple parce qu’on l’a laissé fouiller les sacs. La lettre change de poche. En cas de réussite avec un ennui, elle se déchire et le voleur n’a que le bas, avec la dernière phrase, la signature et le cachet.',
              rate: 'Cassian attrape le poignet du voleur. Il a l’air plus triste que fâché.'
            },
            {
              quoi: 'Retourner Tomas ou Linneve contre lui',
              test: 'Discours DD 13',
              suite: 'L’un des deux pose son arme et quitte le goulet. Cela marche aussi au milieu du combat. Si on leur montre la lettre entière, il n’y a pas besoin de jet.',
              rate: 'l’autre hésite un tour, puis il reste. Cassian a tout vu.'
            },
            {
              quoi: 'Lire la lettre à voix haute',
              suite: 'Jouez jusqu’au bout la dispute écrite plus bas. Les mercenaires refusent de se battre, et Cassian laisse passer le groupe sans rien demander.'
            }
          ]}
        />
        <RuleBox title="L’ordre signé V. S." label="À lire aux joueurs">
          <p>
            « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les
            empires. V. S. »
          </p>
          <p>
            Si on demande à Cassian qui est V. S., il répond sans se faire prier : l’archimage Vaelion Sul. Lisez lentement la phrase sur le
            ciel. Les joueurs la réentendront au scénario 9 et ils doivent la reconnaître.
          </p>
        </RuleBox>
        <p>
          « C’est quoi, ça ? » Là-haut, Tomas a baissé son arc. « Capitaine, c’est quoi, cette histoire de témoins ? On devait les
          tuer ? »
        </p>
        <p>« C’est écrit dans le contrat. J’allais vous en parler. »</p>
        <p>« Quand ? »</p>
        <p>« Après. Quand on aurait été payés. » Cassian regarde ses bottes. « Je ne comptais pas le faire, Tomas. »</p>
        <p>
          « Et nous ? demande Linneve. On l’a vue, la ruine. On est assis devant depuis des heures. Ce V. S., il comptait faire quoi de nous, après ? »
        </p>
        <p>Cassian ouvre la bouche et ne trouve rien à répondre.</p>
      </BookSection>

      <BookSection title="Bataille dans la fumée">
        <p>
          On se bat si un personnage dégaine, si Cassian découvre un mensonge ou si le groupe refuse tout. « Dommage », dit-il, et il tire son épée. Demandez aussitôt qui porte la tablette et qui porte le fragment. Il faut deux porteurs différents, et les mercenaires se battent pour leurs sacs.
        </p>
        <p>
          Linneve remplit le goulet de fumée. Tomas râle, il déteste tirer là-dedans, et il vise les jambes du porteur de la
          tablette. Cassian traverse la fumée et marche droit sur ce même porteur. Ils ne veulent tuer personne, mais Tomas
          tirera pour de bon sur un porteur qui s’enfuit.
        </p>
        <RuleBox title="Se battre dans le goulet" label="Règle">
          <p>
            <strong>La fumée.</strong> -2 à toutes les attaques à distance, dans les deux camps. On esquive une flèche de Tomas
            avec 11 au lieu de 13.
          </p>
          <p>
            <strong>Le passage.</strong> Deux personnes seulement tiennent de front.
          </p>
          <p>
            <strong>Le sac.</strong> Quand le porteur rate sa défense contre Cassian, il ne reçoit pas de dégâts, mais il doit réussir un jet d’Athlétisme DD 14 pour garder son sac. Dès que Cassian tient le sac, il siffle la retraite.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Grimper jusqu’à Tomas',
              test: 'Athlétisme DD 12',
              prix: '1 tour',
              suite: 'On monte par les cailloux du bout ouest. Tomas jette son arc dès qu’on arrive près de lui et lève les mains.',
              rate: 'les cailloux roulent et le personnage redescend avec eux. Il pourra réessayer au tour suivant.'
            },
            {
              quoi: 'Pousser le rocher de la corniche',
              suite: 'Il faut être monté sur la corniche. Le rocher inflige 1d8 dégâts à deux mercenaires, et il n’y en a qu’un.'
            },
            {
              quoi: 'Appeler le berger',
              suite: 'Ses pierres tombent de l’autre paroi et infligent 1d8 dégâts à deux mercenaires. Il ne vient que si le groupe lui a dit la vérité sur son frère.'
            }
          ]}
        />
        <p>
          Cassian abandonne à 11 de Santé ou moins, ou dès que Tomas et Linneve ne peuvent plus se battre. Il ramasse ses blessés
          et s’en va sans rien prendre. Sa veste déchirée reste sur les cailloux, avec la lettre dans la poche.
        </p>
        <Autrement titre="Si Cassian est capturé ou tué">
          <p>
            Le groupe trouve sur lui la lettre et la chevalière. Avec cette bague au doigt, on passe pour un collègue auprès d’un espion du Thalmor, le temps d’une conversation.
          </p>
        </Autrement>

        <BookHeading>La fuite par l’éboulis</BookHeading>
        <p>
          Le groupe peut s’enfuir à tout moment. L’éboulis commence au milieu du goulet et tombe tout droit vers la vallée. Tout le monde arrivera en bas, même le rescapé, qu’on porte sur le dos. Reste à voir dans quel état, et avec quels sacs.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dévaler la pente',
              test: 'Athlétisme ou Survie DD 12 (14 avec un berger en colère)',
              suite: 'Chacun fait son jet. Les mercenaires renoncent à les suivre. Si le groupe a menti au berger, il descend sous une pluie de pierres.',
              rate: 'le personnage reçoit 1d6 dégâts ou perd son sac, au choix du joueur. Le sac reste accroché dans la pente et les mercenaires le ramassent.'
            },
            {
              quoi: 'Suivre les signes de Yara',
              suite: 'Si Yara s’est cachée en haut de l’éboulis, elle montre où poser les pieds et tout le monde a +2.'
            }
          ]}
        />
        <p>
          Si la tablette ou le fragment étaient dans un sac perdu, Cassian les emporte au relais. S’il retenait Yara, il la libère comme promis, et elle rejoint le groupe une heure plus tard en se frottant les poignets.
        </p>

        <BookHeading>Un couteau laissé aux vaincus</BookHeading>
        <p>
          Si le groupe se rend ou perd le combat, Cassian prend la tablette et le fragment. Il fait soigner les blessés, puis ligoter tout le monde. Avant de partir, il plante un couteau dans le sol, un peu plus loin. En rampant, on l’atteint en dix minutes.
        </p>
        <p>« Vous leur laissez un couteau ? » demande Tomas.</p>
        <p>« Il va geler, cette nuit. »</p>
        <p>« Ils vont nous courir après, capitaine. Ils savent qu’on va au relais. »</p>
        <p>« Oui, c’est possible. Prends les mules, s’il te plaît. »</p>
      </BookSection>

      <BookSection title="Avant l’aube au relais du col">
        <p>
          Jouez cette partie si Cassian a emporté la tablette, le fragment ou une copie et que le groupe veut les reprendre. Sinon, allez directement au feu de la borne sept.
        </p>
        <p>
          Le relais est une grosse maison au bord de la route, tenue par un vieux veilleur sourd. On entre par le sud dans la
          salle commune. Une petite porte la relie à l’écurie, qui a sa propre porte de derrière, au nord. Les compagnons de
          Cassian dorment à l’étage.
        </p>
        <ALire>
          <p>
            Vous arrivez une heure avant le jour, les doigts gelés. Une seule fenêtre est éclairée. Au fond de la salle, Cassian
            est assis devant un très jeune Haut-Elfe qui a encore de la boue jusqu’aux genoux. Une sacoche est posée entre eux.
          </p>
          <p>
            Près de l’entrée, deux voyageurs ne boivent pas leur bière. Ils se tiennent très droits et leurs bottes sont
            exactement les mêmes.
          </p>
        </ALire>
        <p>
          Le courrier du Thalmor s’est perdu en route et vient d’arriver. C’est la première fois qu’on lui confie une affaire sérieuse, et il écrit son rapport avec beaucoup de soin. Les deux voyageurs sont ses soldats. De dehors, par la fenêtre, on entend tout.
        </p>
        <p>« Et les témoins ? Il est écrit qu’il ne doit pas en rester. Je dois noter que c’est fait. »</p>
        <p>« Notez que je voudrais être payé », répond Cassian.</p>
        <p>
          « Oui, bien sûr. Mais la case vide, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »
        </p>
        <p>« Je comprends très bien. L’argent d’abord. »</p>
        <p>
          S’ils ne le savaient pas encore, les joueurs découvrent que Cassian avait l’ordre de les tuer. Il n’a pas obéi, et il essaie de le cacher. Sa lettre est dépliée sur la table, à côté de la sacoche, sauf si le groupe la lui a déjà prise.
        </p>

        <BookHeading>Voleurs dans l’écurie</BookHeading>
        <Choix
          options={[
            {
              quoi: 'Passer par l’écurie',
              test: 'Furtivité DD 13',
              suite: 'On attend derrière la petite porte que les deux hommes tournent la tête, et on attrape la sacoche et la lettre sur la table.',
              rate: 'les soldats surprennent le voleur avant qu’il ait touché la table.'
            },
            {
              quoi: 'Entrer comme un simple voyageur',
              test: 'Vol à la tire DD 14',
              suite: 'Un salut au veilleur, un détour par la table du fond, et la sacoche s’en va sous leur nez avec la lettre.',
              rate: 'une main se pose sur l’épaule du voleur.'
            },
            {
              quoi: 'Demander son aide au berger',
              suite: 'Il ouvre la porte de derrière et lâche les mules sur la route. Tout le monde court à la fenêtre, et le vol réussit sans jet. C’est possible si le groupe n’a pas encore utilisé l’aide du berger.'
            }
          ]}
        />
        <p>
          En cas de réussite avec un ennui, le voleur tient la sacoche, mais les soldats l’ont vu. S’il y a bagarre, le groupe n’affronte que ces deux-là et repart avec la sacoche s’il gagne.
        </p>
        <p>
          Le courrier se cache sous la table. Cassian pose les mains bien à plat et ne bouge pas. Il a livré, le reste ne le regarde plus.
        </p>

        <BookHeading>Un marché dans la cour gelée</BookHeading>
        <p>
          On peut aussi frapper doucement au carreau. Cassian sort seul, referme la porte derrière lui et souffle dans ses mains.
          Il en a assez du Thalmor.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le payer pour qu’il s’en aille',
              prix: '100 septims',
              suite: 'Il réveille ses compagnons, dit au courrier qu’ils vont prendre l’air et ne revient pas. Le gamin reste avec ses deux soldats et perd ses moyens. Le groupe a +2 au prochain jet pour lui prendre la sacoche.'
            },
            {
              quoi: 'Lui promettre un service',
              prix: 'Une dette envers Cassian',
              suite: 'Il s’en va avec ses compagnons sans demander une pièce, et le groupe a le même +2 pour prendre la sacoche. Notez bien cette dette, il viendra la réclamer au scénario 9.'
            }
          ]}
        />

        <BookHeading>La piste du convoi d’Anvil</BookHeading>
        <p>
          Si le vol a raté ou si personne n’est venu au relais, le courrier repart au matin. Il rejoint quatre soldats et un convoi de caisses, bien trop gardé pour qu’on l’attaque. En le suivant un peu, on apprend que tout part pour Anvil, un port de l’Empire,
          loin au sud.
        </p>
        <p>
          Pour vous seul : la douane d’Anvil a saisi au Thalmor une énorme pierre d’éthérium. Deux morceaux d’éthérium vibrent quand on les rapproche, et le Thalmor compte sur le fragment pour retrouver la pierre. Le groupe pourra reprendre ce fragment là-bas, au scénario 9. La tablette, elle, embarque pour Alinor et personne ne la reverra.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Cassian Vel', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Arrache le sac du porteur. Se retire à 11 de Santé.' },
          { nom: 'Linneve', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Fumée au premier tour, puis éclairs. Se rend si on arrive au contact.' },
          { nom: 'Tomas Rell', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Sur la corniche, +2 en Garde contre les tirs.' },
          { nom: 'Homme de main', nombre: '0 à 2, selon l’Avance', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2, au relais', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Ne négocie pas.' }
        ]}
      />

      <BookSection title="Un feu près de la borne sept">
        <p>
          Cette scène termine l’acte II et se joue dans tous les cas. Le lendemain soir, sur le chemin du retour, le groupe
          repasse devant la borne sept, la vieille pierre qui lui avait donné la position de la ruine. S’il y avait un rescapé, il est déjà rentré chez lui.
        </p>
        <p>
          Leur contact en ville les attend. C’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> du
          côté de Haltevoie, ou le courtier <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> du côté de Sentinelle. Si ce contact a été arrêté au scénario 4, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> a fait le voyage à sa place.
        </p>
        <ALire>
          <p>
            Il y a un feu à côté de la borne, et une carriole au bord du chemin. Quelqu’un se lève et tend une lanterne vers
            vos visages, l’un après l’autre. Vous entendez un long soupir. Il y a de la soupe, du pain dans un linge et des
            couvertures pour tout le monde.
          </p>
          <p>
            La nuit est claire. Masser est montée au-dessus de la montagne, énorme et rouge. Vous l’avez vue toute votre vie. Un
            jour, des gens ont commencé à construire un bateau pour y aller.
          </p>
        </ALire>
        <p>
          « Des hommes du Thalmor surveillent les portes de la ville. J’ai préféré vous arrêter ici. Mangez, d’abord. »
        </p>
        <p>
          Laissez les joueurs vider leurs sacs devant le feu et raconter leur journée. Le contact lit le journal, longtemps, en
          suivant les lignes du doigt. À la fin de la scène, toute la table doit avoir compris la même histoire. Les répliques sont écrites pour Celinne. Salim les dirait en marchant autour du feu, et Nahla deux fois plus vite.
        </p>
        <p>
          « Je récapitule, vous me dites si je me trompe. Les Dwemers construisaient un navire pour aller sur Masser. Sur la
          lune, oui. J’ai relu trois fois. »
        </p>
        <p>
          « Il leur fallait deux morceaux d’éthérium. Le petit, c’est votre cristal bleu, et il ouvre une machine qui est
          là-haut. Laquelle, le journal ne le dit pas. Le gros devait faire voler le navire. Celui-là, je ne sais pas où on peut en trouver un. »
        </p>
        <p>
          Elle ferme le journal. « Le Thalmor veut y aller aussi. Il a brûlé un fort et envoyé trois bergers à la mort pour ça.
          Et en même temps, il assemble sa machine à Alinor, celle dont je vous ai parlé en ville. Ce sont deux affaires différentes. »
        </p>
        <p>
          « Je ne sais pas ce qu’il cherche sur cette lune. J’aimerais bien que quelqu’un y arrive avant lui. »
        </p>
        <p>
          Un joueur demandera sûrement si elle pense à eux. « Vous avez une autre idée ? Chez nous, personne ne sait lire
          la moitié de ces pages, et personne n’a de quoi payer un navire. À la Cité impériale, il y a deux écoles de mages, le
          Synode et le Collège des Murmures. Et il y a l’Empire. »
        </p>

        <BookHeading>Frapper à la porte de ceux qui ont menti</BookHeading>
        <p>
          Les joueurs vont râler, et ils auront raison. Ils se souviennent d’Ammar al-Rihad, le prisonnier du scénario 1. Il était venu prévenir l’Empire, et l’Empire l’a enfermé. Laissez-les discuter. Le contact ne défend personne.
        </p>
        <p>
          « Je sais ce qu’ils ont fait à Ammar. Il est arrivé tout seul, avec trois feuilles de papier. Vous, vous avez un
          journal en métal que tous les savants de la ville voudront toucher. Allez voir plusieurs personnes. Et ne signez rien le
          premier jour. »
        </p>
        <p>
          Si le groupe a la lettre du capitaine Varo, signée du conseiller Daro, il sait déjà de qui se méfier. Si certains refusent encore d’y aller, dites-leur qu’écouter une offre n’engage à rien. Au scénario 8, ils pourront dire non à tout le monde.
        </p>

        <BookHeading>Consolations au coin du feu</BookHeading>
        <p>Le contact a un mot pour chaque perte. Ne jouez que celles de votre groupe.</p>
        <p>
          <strong>La tablette est perdue.</strong> « Le journal décrit le même navire. On vous écoutera. Pour la route, il
          faudra fouiller les archives de l’Empire. »
        </p>
        <p>
          <strong>Le Thalmor a la route.</strong> « Alors il faudra aller plus vite que lui. »
        </p>
        <p>
          <strong>Le fragment est perdu.</strong> « À la Cité, demandez aux douaniers. Ils notent tout ce qui passe dans les
          ports. »
        </p>
        <p>
          <strong>Personne n’a lu la lettre de Cassian.</strong> Le contact sort un billet froissé, perdu en ville par un espion du Thalmor. Le papier porte les trois plumes et finit par ces mots : « Le ciel n’attend pas les empires. V. S. » Le contact connaît ces initiales, celles de l’archimage Vaelion Sul.
        </p>
        <p>
          Les joueurs doivent avoir entendu cette phrase avant l’acte
          III.
        </p>

        <BookHeading>En route pour la capitale</BookHeading>
        <p>
          Le contact leur laisse la carriole, les couvertures et des vivres. Il rentrera au matin avec des marchands, et il
          promet d’écrire tout de suite aux deux écoles pour annoncer leur visite. Il croit bien faire. Ses lettres seront
          ouvertes au palais, et vous en verrez l’effet au scénario 8.
        </p>
        <p>
          Yara resserre une sangle et montre la route de l’est, qui évite la ville. « Trois semaines. Un peu moins s’il ne neige
          pas. » Si elle n’est pas là, le contact le dit à sa place.
        </p>
        <p>
          Demandez à chaque joueur ce que son personnage regarde avant de s’endormir : la borne, la lune ou le chemin. Arrêtez la
          séance sur la dernière réponse. Le scénario 8 reprend trois semaines plus tard, sur le pont de la Cité impériale, où
          quelqu’un les attend déjà.
        </p>
      </BookSection>

      <BookSection title="Les comptes de la montagne">
        <p>
          Cochez ce qui s’est passé à votre table, et notez surtout qui a la tablette, le fragment et la lettre. Chaque
          personnage gagne +1 dans une compétence qu’il a utilisée ce soir, puis encore +1 pour la fin de l’acte II.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a gardé la tablette et le fragment.', change: 'Il a la route et la clé. +2 pour convaincre les gens que ces objets intéressent à la Cité impériale.', quand: 'Scénario 8' },
            { fait: 'Le Thalmor a la tablette, ou une copie avec la route.', change: 'Vaelion Sul sait où se poser sur Masser. Sur la lune, il agira le premier. Ne comptez pas cette ligne si la sacoche a été reprise au relais.', quand: 'Scénario 14' },
            { fait: 'La tablette est perdue.', change: 'Le journal suffit pour être reçu à la Cité. Vérifier la route de Masser se fera à DD 16 au lieu de 14.', quand: 'Scénarios 8 et 10' },
            { fait: 'Le fragment est parti avec le convoi.', change: 'Le groupe pourra le reprendre à Anvil, en même temps que la grosse pierre qui fera voler le navire.', quand: 'Scénario 9' },
            { fait: 'Le groupe a la lettre signée V. S., entière ou déchirée.', change: '+2 pour parler à la légate Serena ou à l’espionne Silene.', quand: 'Scénario 8' },
            { fait: 'Cassian a été convaincu, lâché par ses compagnons, épargné après sa défaite ou engagé au relais.', change: 'Le Thalmor le recherche. À Anvil, il demandera un abri pour Tomas et Linneve, et il se battra avec le groupe s’il l’obtient. Si le groupe lui doit un service, c’est celui-là qu’il réclamera.', quand: 'Scénario 9' },
            { fait: 'Cassian a été humilié après sa défaite, ou un de ses compagnons a été tué en se rendant.', change: 'Le Thalmor le tient par la menace. Il mènera les voleurs de la grosse pierre.', quand: 'Scénario 9' },
            { fait: 'Cassian est mort, n’a jamais croisé le groupe, ou est reparti avec un objet, un faux ou une copie sans autre promesse.', change: 'On ne le revoit plus. L’inquisiteur Syllandil ou un autre officier mènera les voleurs.', quand: 'Scénario 9' },
            { fait: 'Le groupe a dit la vérité au berger.', change: 'Les gens du col ne diront à personne que les personnages sont passés par là. Si le groupe avait promis à leur meneuse, au scénario 5, de chercher les trois bergers, la promesse est tenue.' },
            { fait: 'Le troisième berger est rentré vivant.', change: 'Le col leur est ouvert, gratuitement et pour toujours. L’histoire touchera le conseiller Daro. +2 pour conclure un accord avec lui.', quand: 'Scénario 8' },
            { fait: 'Le groupe a menti au berger, ou un berger est mort au col par sa faute.', change: 'Les bergers retrouveront leurs morts eux-mêmes. Le groupe ne passera plus leur col.' }
          ]}
        />
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Les joueurs s’attachent souvent à lui, et son retour à Anvil les touchera. Si le combat tourne mal pour lui, faites-lui siffler la retraite un peu plus tôt.
          </p>
        </RuleBox>
      </BookSection>
    </ScenarioPage>
  )
}
