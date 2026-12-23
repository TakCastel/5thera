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

export const metadata: Metadata = { title: 'Embuscade sous la falaise' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent d’explorer l’Airain creux, une ruine bâtie sous la montagne par les Dwemers, un peuple
          d’ingénieurs disparu depuis des milliers d’années. Ils en rapportent en principe trois objets. La tablette de métal
          porte les plans d’un vaisseau et la route qui mène à Masser, la grande lune rouge. Le journal, dont les pages sont en métal, raconte comment on construisait ce vaisseau. Le fragment d’éthérium, un cristal bleu gros comme un pouce, est la clé d’une machine très ancienne qui dort sur cette lune.
        </p>
        <p>
          Dehors, un capitaine de mercenaires nommé Cassian Vel les attend pour leur prendre la tablette et le cristal. Il
          travaille pour le Thalmor, les Hauts-Elfes qui poursuivent le groupe depuis le premier scénario. Il préfère discuter
          que se battre, et il cache à ses propres compagnons qu’on lui a ordonné de tuer tous les témoins.
        </p>
        <p>
          Tout le scénario tient dans une question : qu’est-ce que le groupe accepte de céder pour rentrer vivant ? S’il laisse
          une copie de la tablette, il évite le combat, mais le Thalmor connaîtra lui aussi la route de Masser. S’il laisse le
          cristal, il passe également, mais il faudra le reprendre plus tard. S’il se bat, il peut tout garder ou tout perdre.
          Ce qu’on lui aura pris, il pourra essayer de le voler pendant la nuit dans un relais de montagne. L’acte II se termine
          ensuite autour d’un feu, où le groupe comprend ce qu’il a trouvé et décide de demander l’aide de l’Empire.
        </p>
      </BookSection>

      <BookSection title="Le mercenaire qui ne voulait pas tuer">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> dirige une petite compagnie de mercenaires. Au scénario 4,
          il était en ville à la réunion secrète où le Thalmor préparait son expédition vers la ruine, parce qu’on venait de l’engager pour la mener. Il ne devait partir que plus tard, avec beaucoup de monde. Mais Vaelor, l’agent du Thalmor qui surveillait les
          personnages, s’est aperçu qu’ils avaient quitté la ville et il a deviné où ils allaient. Il a donc fait partir Cassian
          le jour même, avec ceux qui étaient prêts.
        </p>
        <p>
          En arrivant à l’Airain creux, Cassian a compris que d’autres étaient déjà descendus. Il aurait pu les suivre, mais il
          ne voulait pas risquer ses gens dans une ruine pleine de pièges. Il a décidé d’attendre à la sortie et de prendre les
          objets à ceux qui remonteraient. Il doit les remettre à un courrier du Thalmor avant l’aube, au relais du col, à deux
          heures de marche en contrebas. C’est là seulement qu’on lui versera le reste de sa paie.
        </p>
        <p>
          Il ne sait pas à quoi servent la tablette et le cristal. Vous, vous devez le savoir. L’archimage Vaelion Sul, le grand
          adversaire de la campagne, veut aller sur Masser. Il possède déjà un navire, mais il lui manque la route, qui est gravée sur la tablette, et le fragment, qui est la clé de la machine dont il veut se servir là-haut. Les joueurs savent seulement que le Thalmor veut faire ce voyage. Ils découvriront bien plus tard le navire de l’archimage et ce qu’il compte faire.
        </p>
        <p>
          Cassian porte aussi un secret qui lui pèse. Une ligne de l’ordre écrit que le Thalmor lui a remis lui demande de ne laisser aucun témoin. Il devrait donc tuer les personnages, puisqu’ils ont vu la ruine. Il a déjà tué au combat, mais il refuse d’abattre des gens qui se
          rendent, et il a décidé de désobéir. Il n’a pas osé l’avouer à son équipe, qui lui fait confiance. Il garde pourtant
          l’ordre dans la poche de sa veste, parce qu’il doit le rendre au courrier pour être payé. Il espère repartir avec les
          objets, toucher son argent et que personne ne lise jamais cette lettre.
        </p>
        <p>
          Jouez-le comme un homme poli et embarrassé, qui répète un peu trop souvent que tout le monde va rentrer chez soi. Les
          joueurs sentiront qu’il leur cache quelque chose, et ce secret est leur meilleure arme contre lui.
        </p>
      </BookSection>

      <BookSection title="Les guetteurs de la montagne">
        <p>
          Avant de commencer, réglez avec vos notes quatre détails qui viennent des scénarios précédents. Ils disent combien de mercenaires attendent dehors, et qui peut aider les personnages. La campagne peut se jouer autour de deux villes, Haltevoie ou Sentinelle. Quand un nom ou un paysage change de l’une à l’autre, gardez seulement celui de votre ville.
        </p>

        <BookHeading>La petite troupe de Cassian</BookHeading>
        <p>
          Regardez d’abord l’Avance, le nombre de jours que le groupe a gagnés sur le Thalmor au scénario 5. Plus il est parti vite, moins Cassian a eu le temps de réunir du monde. Prenez la valeur qui reste au moment où le groupe sort de la ruine. À 2 ou plus, le capitaine n’a que deux personnes avec lui. La
          première est <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, une jeune mage bretonne qui préfère la fumée et les
          illusions aux blessures. Le second est <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, un archer nordique qui
          le suit depuis six ans. Si l’Avance est à 1, ajoutez un homme de main. Si elle est à 0 ou moins, ajoutez-en deux.
        </p>
        <p>
          Si vous n’avez que deux ou trois joueurs, retirez un homme de main. S’il n’y en a aucun, retirez Linneve et donnez ses répliques à Tomas. Dans ce cas, il n’y a pas de fumée pendant le combat, et personne ne remarquera si les joueurs mentent sur le cristal, que Linneve est la seule à pouvoir repérer. Le reste de l’expédition, lui, ne viendra jamais : il fera demi-tour en apprenant que la ruine est
          vide.
        </p>
        <p>
          Cassian n’a encore jamais parlé aux personnages. Si l’Attention, le compteur qui mesurait en ville ce que le
          Thalmor savait d’eux, a atteint 3 au cours de l’acte, l’agent Vaelor lui a donné leur description et il les reconnaît. Aucun test ne change pour autant. Cela montre simplement aux joueurs que le Thalmor savait qui ils étaient avant même leur départ.
        </p>

        <BookHeading>La corde bleue de Yara</BookHeading>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> est la guide de montagne qui a conduit le groupe jusqu’au puits de
          la ruine. Elle proposait de monter la garde contre trente septims ou une bonne arme. En voyant arriver du monde, elle
          devait couper sa corde bleue et la laisser tomber au fond, pour prévenir ceux d’en bas.
        </p>
        <p>
          Si les personnages l’ont payée, elle a tenu parole et la corde est tombée. Son sort dépend de l’Avance que le groupe avait en arrivant au puits. Avec 1 ou plus, elle a eu le
          temps de se cacher en haut de l’éboulis, une pente de cailloux par laquelle on peut s’enfuir. Avec 0 ou moins, les mercenaires étaient déjà tout près et l’ont attrapée juste après. Elle est alors leur prisonnière, assise à côté de leurs mules avec une couverture sur les épaules.
        </p>
        <p>
          Si le groupe ne l’a pas payée, elle est redescendue se mettre à l’abri dans la vallée. Personne n’a donc coupé la corde, qui pend toujours à sa place dans le puits. Si les joueurs en concluent que la voie est libre, ils se trompent, puisqu’il n’y avait plus personne pour les prévenir.
        </p>

        <BookHeading>Le berger sur les hauteurs</BookHeading>
        <p>
          Avant l’arrivée du groupe, le Thalmor avait envoyé trois bergers de la région dans la ruine pour essuyer les pièges.
          Deux y sont morts. À la fin du scénario 6, le frère de l’un d’eux attendait au bord du plateau pour demander ce qu’ils
          étaient devenus. Ce que les personnages lui répondent compte maintenant. S’ils ne l’ont pas encore vu, parce qu’ils sortent par un autre chemin que le puits, faites-le apparaître avant qu’ils n’arrivent devant Cassian ou son archer, et jouez cette rencontre d’abord.
        </p>
        <p>
          Si on lui dit la vérité, il pleure son frère, puis il rend service à ceux qui ont eu ce courage. Il a vu des gens armés plus bas sur le sentier, dans le passage étroit par lequel on quitte le plateau, et il prévient le groupe. Son propre sentier ne peut pas servir à les contourner : c’est
          une paroi où il grimpe à mains nues, et personne n’y passerait avec des sacs. Il remonte donc sur les hauteurs, prêt à aider une fois, quand les joueurs le demanderont. Cassian l’aperçoit de loin, le prend pour un simple curieux et ne s’en inquiète pas. Il peut faire rouler des pierres sur les mercenaires (1d8 dégâts à
          deux cibles). Il peut aussi garder son aide pour plus tard et guider le groupe jusqu’au relais par un chemin que
          personne ne surveille.
        </p>
        <p>
          Si on lui ment ou qu’on refuse de lui répondre, il le comprend et s’en va sur les hauteurs, furieux. Si le groupe
          s’enfuit ensuite par l’éboulis, il fera rouler des pierres sur la pente, et la descente sera plus difficile (DD 14 au
          lieu de 12).
        </p>
        <p>
          Pensez aussi à ce qui s’est passé au scénario 5, si le groupe est allé jusqu’au col que les gens de ce berger avaient bloqué. Si l’un d’eux y est mort par sa faute, aucun montagnard ne vient à sa rencontre. Sautez cette scène et faites comme si le groupe avait menti, donc avec le même DD de 14 dans l’éboulis. S’il n’y a eu là-bas ni mort ni promesse, ou si le groupe n’y est jamais allé, seule compte la réponse qu’il donne aujourd’hui.
        </p>

        <BookHeading>Le rescapé de l’Airain creux</BookHeading>
        <p>
          Le troisième berger s’appelle Tamsin du côté de Haltevoie et Iddar du côté de Sentinelle. Il était encore vivant dans
          la ruine, caché sous un établi. Si le groupe l’a sorti de là, il est trop faible pour grimper avec l’autre berger et il
          reste avec les personnages jusqu’à la vallée. Sa présence change deux choses. Le berger des hauteurs est si reconnaissant qu’on ait sauvé l’un des siens qu’il aidera deux fois au lieu d’une. Et le rescapé peut raconter à Cassian comment le Thalmor
          traite les gens qu’il engage, ce qui donnera +2 pour convaincre le capitaine.
        </p>
      </BookSection>

      <BookSection title="Trois chemins vers la lumière">
        <p>
          La séance commence dans la ruine, en fin de journée, au moment où le groupe se demande par où sortir. Si les
          personnages ne se sont pas reposés depuis leur dernier combat, proposez-leur de souffler dix minutes. Chacun récupère
          1d6 de Santé et 2 de Magie.
        </p>
        <p>
          Il se peut aussi qu’ils aient arrêté les machines de la ruine et dormi sur place, comme le scénario 6 le permet. Ils sortent alors au matin, et Cassian les attend depuis la veille au soir. Dans ce cas, son rendez-vous avec le courrier est fixé à la nuit suivante, et le soleil couchant dont il est question plus bas ne gêne personne. Tout le reste se joue de la même façon.
        </p>
        <p>
          Voici ce qu’il y a dehors. Le puits s’ouvre au milieu d’un plateau de pierre nue, fermé au nord par une falaise. Le seul
          sentier part vers l’ouest et descend dans le goulet, un passage long de vingt pas et large de deux, avec la falaise à
          droite et une paroi de roche à gauche. Au milieu du goulet, cette paroi s’est effondrée, et l’éboulis descend de là
          jusqu’au fond de la vallée.
        </p>
        <p>
          Tomas, l’archer, s’est installé sur une corniche de la falaise, à six mètres au-dessus du goulet. On ne peut y monter
          d’en bas que par son bout ouest, sur des cailloux qui roulent. Cassian et Linneve se tiennent en bas du goulet, près des
          mules, avec les hommes de main s’il y en a. Juste au-dessus de la corniche se trouve la grande porte de la ruine, que
          l’on atteint de l’intérieur par un escalier caché.
        </p>

        <RuleBox title="Les signes de l’embuscade" label="Règle">
          <p>
            Donnez aux joueurs une chance de deviner qu’on les attend. Si la corde bleue est tombée au fond du puits, ou si le
            berger les a prévenus, ils savent qu’il y a du monde dehors. À l’entrée du goulet, les personnages font un test de Perception pour repérer l’archer sur sa corniche. Le DD est de 15, ou de 12 s’ils sont prévenus. Il suffit qu’un personnage réussisse, puisqu’il avertit les autres. Si un combat éclate ensuite, ce résultat remplace le test de Perception habituel : le groupe agit avant les mercenaires s’il a vu l’archer, et après eux sinon.
          </p>
          <p>
            Autour du puits, un test de Perception DD 12 révèle des empreintes de bottes toutes fraîches, assez nettes pour
            compter les mercenaires. Ceux qui les trouvent sont prévenus eux aussi, et leur test à l’entrée du goulet passe à DD 12.
          </p>
          <p>
            À l’entrée du goulet, un personnage qui examine le sol remarque un jeton de laiton coincé sous une pierre. Il est gravé de trois plumes, la marque du projet secret que dirige le Thalmor. Tomas l’a posé là comme repère, parce qu’il a mesuré la distance entre ce point et sa corniche. Si
            quelqu’un déplace le jeton, l’archer se trompe de distance et sa première flèche est forcément ratée.
          </p>
        </RuleBox>

        <BookHeading>Remonter par le puits</BookHeading>
        <p>
          C’est la sortie que Cassian surveille. On en émerge un par un, les deux mains sur les échelons, puis on traverse le
          plateau et on s’engage dans le goulet. Du côté de Haltevoie, il y a de la boue et du brouillard, et l’on ne voit rien
          au-delà de dix pas. Du côté de Sentinelle, la pierre est sèche et le soleil se couche derrière les mercenaires, droit dans les yeux des personnages qui descendent. Si le groupe passe par là, enchaînez avec la partie suivante, où Cassian vient à
          sa rencontre.
        </p>

        <BookHeading>Surgir au-dessus de l’archer</BookHeading>
        <p>
          Le groupe connaît la grande porte de la falaise si le rescapé lui a montré l’escalier caché, ou s’il a passé une heure à
          le chercher. Cassian a vu cette porte de l’extérieur, il la croit condamnée et n’a posté personne devant. Une rampe
          taillée dans la roche descend de la porte jusqu’à la corniche, si bien que les personnages arrivent dans le dos de
          Tomas.
        </p>
        <p>
          Avec un test de Furtivité DD 12, que tout le groupe passe ensemble, ils l’approchent sans qu’il se retourne. Ils peuvent attaquer les premiers, avec 1d6
          dégâts de plus, ou appeler Cassian depuis là-haut. Comme son archer est à leur merci, ils ont alors +2 à leurs tests de
          Discours avec lui. Si le test échoue, Tomas les entend et crie, et la discussion commence avec tout le monde sur ses
          gardes.
        </p>

        <BookHeading>Attendre les mercenaires dans le noir</BookHeading>
        <p>
          Le groupe peut aussi rester à l’intérieur. Cassian doit être au relais avant l’aube, donc il finit par perdre patience.
          Au bout d’une heure, il descend les chercher par le puits avec toute son équipe. Yara, si elle est prisonnière, reste attachée près
          des mules.
        </p>
        <p>
          Si la ruine fonctionne encore, les personnages peuvent retourner ses pièges contre les nouveaux venus. Il suffit par
          exemple de réarmer les lames du couloir avec le levier trouvé au scénario 6. Chaque piège réarmé met un homme de main
          hors de combat, ou inflige 1d8 dégâts à Cassian, Linneve ou Tomas. Après le premier piège, le capitaine appelle dans
          l’obscurité et propose de parler. Vous pouvez alors jouer ici, dans les couloirs, la discussion décrite dans la partie suivante. Si elle finit mal, le combat a lieu sous terre. Les couloirs sont si étroits qu’un seul mercenaire à la fois peut attaquer, et ni la corniche ni le rocher de la bataille du goulet n’existent ici.
        </p>
        <p>
          Si le groupe a éteint la ruine, les pièges ne marchent plus et il ne lui reste que l’obscurité pour se cacher. Avec un
          test de Furtivité DD 12, il peut laisser passer les mercenaires, puis sortir derrière eux par le puits, ou par la grande porte s’il la connaît. Il trouve le goulet désert et peut détacher Yara en passant près des mules. Il gagne ainsi la vallée avec tout ce qu’il porte, sans avoir parlé à Cassian et sans avoir vu la lettre qui ordonne de tuer les témoins. Passez alors directement au feu de la borne sept. S’il échoue, les deux groupes se retrouvent nez à nez dans le noir, et Cassian commence par parler, comme il l’aurait fait dehors.
        </p>
      </BookSection>

      <BookSection title="Face à Cassian dans le goulet">
        <p>
          C’est la grande scène de la séance. Cassian veut les deux objets qu’on lui a commandés et il est prêt à beaucoup de
          concessions pour éviter le sang. Les personnages veulent rentrer avec leurs trouvailles. Tant que personne ne fait de
          geste brusque, les deux camps peuvent s’entendre. Le texte à lire suppose que le groupe est sorti par le puits. S’il arrive par la corniche, gardez seulement la description de Cassian, qui lève les mains en découvrant du monde au-dessus de lui.
        </p>
        <ALire>
          <p>
            Après la chaleur de la ruine, l’air vous paraît glacé et vos yeux pleurent un peu. Le sentier descend devant vous entre
            deux parois de roche. Vous avez fait une dizaine de pas quand un homme sort de l’ombre, plus bas, et s’arrête au milieu
            du passage. Il écarte les bras pour que vous voyiez bien ses mains.
          </p>
          <p>
            C’est un Impérial d’une quarantaine d’années, solide, avec une barbe courte et les tempes grises. Son armure a
            beaucoup servi et elle est bien entretenue. Il porte une épée au côté et un foulard couleur de poussière autour du
            cou. Il vous compte du regard et il s’attarde sur vos sacs. Puis il lève les yeux vers la falaise, au-dessus de vous,
            et fait un petit signe de tête à quelqu’un que vous n’aviez pas remarqué.
          </p>
        </ALire>
        <p>
          « Bonjour, dit-il. Tout le monde va bien ? Il n’y a pas de blessé ? » Il attend vraiment la réponse. « Tant mieux. Je
          m’appelle Cassian Vel. On m’a payé pour rapporter deux choses qui étaient dans cette ruine, une tablette en métal et un
          cristal bleu. Je crois que c’est vous qui les avez. Je suis désolé, mais je vais devoir vous les demander. Vous les
          posez par terre et vous rentrez chez vous. J’ai un archer là-haut, je préfère vous le dire tout de suite. »
        </p>
        <p>
          Si on discute, il ajoute qu’il est attendu au relais du col avant l’aube et qu’il n’a pas toute la nuit. Retenez cette
          phrase, car elle permettra au groupe de savoir où le chercher plus tard.
        </p>
        <p>
          Cassian ne parle pas du journal, parce que personne ne lui a dit qu’il existait. Pour aller plus vite, il propose de fouiller les sacs lui-même. Rien n’oblige les personnages à accepter, mais ceux qui le laissent s’approcher auront une occasion de lui faire les poches. S’il tombe sur le journal, il le repose, puisqu’on ne lui a commandé qu’une tablette et un
          cristal et qu’il ne veut rien prendre de plus. Le groupe garde donc le journal quoi qu’il arrive.
        </p>
        <p>
          Les personnages qui ont espionné la réunion du scénario 4 le reconnaissent. Tous peuvent voir qu’il porte à la main droite une chevalière
          gravée de trois plumes autour d’un œil, la marque de ceux qui dirigent le projet secret du Thalmor. Ces gens la lui ont prêtée pour qu’il puisse prouver qu’il agit en leur nom. Si on lui dit en face pour qui il travaille, il perd son assurance, parce
          qu’il en a honte, et le premier test de Discours avec lui se fait à +2.
        </p>
        <p>
          S’il tient Yara, il le dit d’emblée, parce qu’il trouve cela normal. « Votre guide est avec nous. Elle a mangé. Je la
          laisserai partir avec vous, évidemment, quand on aura terminé. » Les joueurs y verront sans doute une menace. En
          réalité il ne lui fera aucun mal, et il la libérera même si la rencontre tourne au combat.
        </p>
        <p>
          Si les personnages posent la tablette et le cristal par terre, Cassian les remercie et les laisse partir, comme il l’a promis. Ils pourront essayer de tout reprendre au relais. S’ils préfèrent se battre ou s’enfuir, passez à la partie suivante, « Bataille dans la fumée ». Entre les deux, ils peuvent tenter de négocier ou de ruser. Voici cinq façons de le faire, avec ce que chacune leur coûte.
        </p>

        <BookHeading>Un faux cristal pour un homme pressé</BookHeading>
        <p>
          Cassian ne connaît rien aux Dwemers. Un cristal quelconque, un morceau de laiton gravé et une bonne histoire peuvent
          suffire, avec un test de Discours DD 14. S’il y croit, il repart avec les faux et le groupe garde tout. S’il manque de 1 à 4 points, il a un doute et réclame en plus une copie de la tablette.
        </p>
        <p>
          La difficulté vient de Linneve. Cette mage a un don qu’elle ne s’explique pas : à moins de dix pas, elle entend
          l’éthérium, qui émet pour elle une sorte de note. Si le vrai fragment est dans un sac tout près, elle saura qu’on ment et elle préviendra son capitaine. Il faut donc tenir le cristal loin d’elle ou la mettre dans la confidence. Elle est curieuse de cette note depuis
          toujours, et si on lui propose de tenir le cristal un moment, elle peut accepter de se taire.
        </p>

        <BookHeading>La tablette recopiée au fusain</BookHeading>
        <p>
          Cassian doit rapporter au moins quelque chose pour être payé. Il accepte sans test une copie de la tablette, que l’on
          fait en une demi-heure en frottant du fusain sur une feuille posée contre le métal. Il dira au courrier du Thalmor que l’original était brisé et que le cristal avait disparu. Il touchera moins d’argent, mais personne n’aura été blessé.
        </p>
        <p>
          Les personnages repartent alors avec la tablette et le fragment. En échange, l’archimage Vaelion Sul connaîtra la route
          de Masser et l’endroit exact où se poser. Prévenez les joueurs qu’ils donnent à l’ennemi ce qu’ils viennent de
          découvrir. Si le coin où la route était gravée est resté dans la ruine, parce que le groupe a forcé le cadre où elle était fixée au scénario 6, la copie n’apprend rien d’utile au Thalmor et Cassian ne s’en rend pas compte.
        </p>

        <BookHeading>Le cristal contre un passage</BookHeading>
        <p>
          Le groupe peut aussi lui céder le fragment et garder la tablette. Cassian accepte encore sans test, et il dira au courrier que la tablette était détruite. Ce cristal est la clé du voyage vers la lune, donc les personnages devront le récupérer. Ils
          peuvent essayer cette nuit même, au relais. Sinon ils le retrouveront au scénario 9, dans le port d’Anvil.
        </p>
        <p>
          S’ils ont laissé le fragment dans la ruine, ils peuvent le dire. Linneve, qui entend l’éthérium de près, n’entend aucune note dans leurs sacs et confirme qu’ils ne mentent pas. Cassian les laisse passer et descend chercher le cristal lui-même, par le chemin que le
          groupe a ouvert. Les rôles s’inversent alors, si les joueurs le veulent. Ils peuvent l’attendre au bord du puits, d’où il
          remontera deux heures plus tard, les deux mains sur les échelons et le cristal dans son sac. Dans cette position, il
          écoute mieux, et le groupe a +2 pour lui parler. S’ils ne l’attendent pas, il emporte le cristal au relais.
        </p>

        <BookHeading>Ce qui est arrivé aux trois bergers</BookHeading>
        <p>
          La meilleure façon de garder tous les objets est de faire comprendre à Cassian que son client le tuera lui aussi. Le
          groupe a pour cela deux arguments. Il peut raconter comment le Thalmor a payé trois bergers pour les envoyer mourir dans
          les pièges, et le rescapé peut en témoigner (+2). S’il a encore la troisième feuille du dossier volé au scénario 1, il peut aussi la montrer à Cassian. C’est un ordre de Vaelion Sul qui demande de faire taire tous ceux qui ont lu ses comptes. Un
          seul de ces arguments suffit pour tenter un test de Discours DD 14.
        </p>
        <p>
          Cassian savait que son client était dur. Il n’avait pas pensé que ses compagnons, qui ont vu la ruine, étaient devenus
          aussi gênants que ces bergers. Quand on lui raconte leur histoire, il comprend. « Attendez, dit-il. Une minute, s’il vous plaît. » Il regarde Tomas sur sa corniche, puis
          Linneve. « Ces bergers, on les avait payés, comme nous. Vous pensez que le Thalmor ferait la même chose aux miens ? » Faites alors lancer le dé.
        </p>
        <p>
          Si le test réussit, il renonce à son contrat et laisse passer le groupe avec tout ce qu’il porte. Il sort même de sa veste l’ordre écrit du Thalmor, celui qui demande de ne laisser aucun témoin, et il le fait lire aux personnages pour qu’ils sachent à qui ils ont affaire. Il refuse en revanche de donner cette lettre. Si le Thalmor vient un jour le chercher, c’est la seule preuve qu’il aura contre lui.
        </p>
        <p>
          S’il est raté de 1 à 4 points, Cassian est ébranlé mais il a besoin d’argent, et il accepte de partir contre une simple
          copie de la tablette. S’il est raté de plus loin, il pense qu’on invente cette histoire pour l’amadouer. Il réclame de
          nouveau les objets, et c’est sa dernière demande avant de se battre.
        </p>

        <BookHeading>La lettre aux trois plumes</BookHeading>
        <p>
          L’ordre écrit qui condamne les témoins est dans la poche de la veste de Cassian, et il fait tout pour que personne ne le lise. Quand quelqu’un prononce le mot « témoin », Cassian y porte la main sans
          s’en rendre compte, ce qu’on remarque avec un test de Perception DD 13. On peut lui voler la lettre pendant qu’il
          fouille les sacs, avec un test de Vol à la tire DD 14. Elle porte le cachet aux trois plumes, et voici ce qu’on y lit.
        </p>
        <p>
          « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de parler. Le ciel n’attend pas les
          empires. V. S. »
        </p>
        <p>
          Ces initiales sont celles de Vaelion Sul. Si les personnages n’ont jamais vu ce nom, Cassian le leur donne quand on
          l’interroge, car c’est cet archimage qui paie. Lisez bien aux joueurs la phrase « Le ciel n’attend pas les empires ». Ils la réentendront au
          scénario 9, de la bouche même de Vaelion, et ils doivent pouvoir la reconnaître.
        </p>
        <p>
          Si quelqu’un lit la lettre à voix haute, Tomas et Linneve découvrent ce que leur capitaine leur a caché. Jouez leur
          échange jusqu’au bout avant de rendre la parole aux joueurs.
        </p>
        <p>
          « C’est quoi, ça ? » lance Tomas depuis sa corniche. Il a baissé son arc. « Capitaine, c’est quoi, cette histoire de
          témoins ? On devait les tuer ? »
        </p>
        <p>« C’est écrit dans le contrat, répond Cassian. J’allais vous en parler. »</p>
        <p>« Quand ? »</p>
        <p>
          « Après. Quand on aurait été payés. » Il n’ose pas lever les yeux vers la corniche. « Je ne comptais pas le faire,
          Tomas. »
        </p>
        <p>
          « Et nous ? demande Linneve d’une petite voix. On a vu la ruine, nous aussi. On est là depuis des heures. Alors on est
          des témoins, non ? Celui qui a signé ça, il comptait faire quoi de nous, après ? »
        </p>
        <p>
          Cassian ne trouve rien à répondre. Ses compagnons refusent de se battre, et le capitaine se retrouve seul. Il laisse alors passer le groupe sans rien réclamer, sauf si on l’attaque.
        </p>
        <p>
          Même sans la lettre, un joueur peut chercher à détacher Tomas ou Linneve de leur capitaine, pendant la discussion ou
          au milieu du combat. C’est un test de Discours DD 13. S’il réussit, celui des deux à qui il s’adressait quitte le
          goulet.
        </p>
      </BookSection>

      <BookSection title="Bataille dans la fumée">
        <p>
          La discussion peut mal finir. Il suffit qu’un personnage dégaine, ou que Linneve entende le fragment alors que le groupe jurait ne pas l’avoir. Il se peut aussi que le groupe refuse tout et que Cassian, attendu au relais, n’ait plus le temps de discuter. Le capitaine a l’honnêteté de prévenir. « Dommage »,
          dit-il, et il tire son épée. Si le groupe avait repéré l’archer, il agit avant les mercenaires. Sinon, il agit après eux.
        </p>
        <p>
          Demandez tout de suite qui porte la tablette et qui porte le fragment, car ils sont dans deux sacs différents. Les mercenaires se battent pour prendre ces deux sacs, et ils ont l’habitude de travailler ensemble. Linneve lance d’abord un
          rideau de fumée, qui donne -2 à toutes les attaques à distance, dans les deux camps. Un joueur qui esquive une flèche de Tomas doit donc atteindre 11 au lieu de 13, et l’archer s’en plaint à chaque contrat. Il tire dans les jambes du personnage qui porte la tablette. Cassian lui a demandé de ne tuer personne,
          sauf si ce porteur s’enfuit avec elle.
        </p>
        <p>
          Cassian traverse la fumée et va droit vers ce porteur. Quand le porteur rate sa défense contre lui, Cassian essaie de lui arracher son sac au lieu de le blesser. Le personnage le retient avec un test d’Athlétisme DD 14. Si le capitaine obtient le sac, il siffle aussitôt
          la retraite, et le groupe devra le rattraper dans le goulet ou aller reprendre le sac au relais.
        </p>
        <p>
          Montrez aux joueurs que le terrain peut les aider. Deux personnes seulement tiennent de front dans le goulet, donc un
          petit groupe peut y résister longtemps. On rejoint Tomas en un tour, par les cailloux du bout ouest, avec un test
          d’Athlétisme DD 12. Dès qu’on arrive près de lui, il jette son arc et lève les mains. Celui qui tient la corniche peut
          à son tour pousser un rocher sur les mercenaires (1d8 dégâts à deux cibles). Il n’y a qu’un seul rocher, et il s’ajoute à l’aide du berger à qui l’on a dit la vérité, qui fait rouler ses pierres depuis l’autre paroi.
        </p>
        <p>
          Cassian abandonne quand il lui reste 11 de Santé ou moins, ou quand Tomas et Linneve sont hors de combat. Il part alors sans les objets, avec ses blessés, et son équipe ne laisse personne derrière elle. Dans la bousculade, sa veste se déchire et reste sur les cailloux avec, dans la poche, la lettre qui ordonne de tuer les témoins. Si le groupe le capture ou le tue, il trouve sur lui la lettre et la chevalière.
          Cette bague fait passer celui qui la porte pour un collègue auprès d’un agent du Thalmor, le temps d’une conversation.
        </p>

        <BookHeading>La fuite par l’éboulis</BookHeading>
        <p>
          Le groupe peut décider de courir, avant le combat ou au milieu. L’éboulis commence au milieu du goulet et descend tout
          droit vers la vallée. Chaque personnage fait un seul test d’Athlétisme ou de Survie, DD 12. Le DD est de 14 si le groupe a menti au berger, qui fait alors rouler des pierres d’en haut. Si Yara s’est cachée là après avoir coupé sa corde, elle leur fait signe et
          leur montre où poser les pieds, ce qui donne +2 à tous.
        </p>
        <p>
          Tout le monde arrive en bas, y compris le rescapé, qu’on porte sur le dos. Mais chaque personnage qui a raté son test
          choisit entre recevoir 1d6 dégâts et lâcher son sac, qui reste accroché dans la pente. Avant les jets, assurez-vous de savoir qui porte la tablette et qui porte le fragment, qui sont dans deux sacs différents. Le journal, lui, n’est jamais dans un sac
          perdu.
        </p>
        <p>
          Les mercenaires ramassent les sacs abandonnés et ne descendent pas plus loin. Si l’un d’eux contenait la tablette ou le
          fragment, Cassian l’emporte au relais. Il garde aussi sa lettre, sauf si on la lui avait déjà volée. Si Yara était sa
          prisonnière, il la libère comme promis et elle retrouve le groupe dans la vallée une heure plus tard.
        </p>

        <BookHeading>Un couteau laissé aux vaincus</BookHeading>
        <p>
          Si les personnages se rendent, ou s’ils sont tous à terre, Cassian prend la tablette et le fragment et ne tue personne.
          Il fait panser les blessés, puis il fait ligoter tout le monde pour avoir le temps de s’éloigner. Avant de partir, il
          plante un couteau dans le sol, assez loin pour qu’il leur faille une dizaine de minutes avant de l’atteindre et de couper
          leurs liens. Tomas ne comprend pas, et les prisonniers entendent toute la conversation.
        </p>
        <p>« Vous leur laissez un couteau ? » demande l’archer.</p>
        <p>« Il va geler, cette nuit. S’ils restent attachés, ils vont mourir », répond Cassian.</p>
        <p>« Ils vont nous courir après, capitaine. Ils savent qu’on va au relais. »</p>
        <p>« Oui, c’est possible. Prends les mules, s’il te plaît. »</p>
        <p>
          Les joueurs viennent de perdre et cette conversation leur donne deux raisons de ne pas se décourager. Ils savent que leurs trouvailles partent pour le relais, où ils pourront essayer de les reprendre, et ils savent que le capitaine tient à les laisser en vie.
        </p>
      </BookSection>

      <BookSection title="Avant l’aube au relais du col">
        <p>
          Jouez cette partie seulement si Cassian a emporté quelque chose et que le groupe veut le reprendre. Il peut s’agir de la
          tablette, du fragment ou de la copie au fusain. Si le groupe a tout gardé, ou s’il préfère laisser partir ce qu’il a
          perdu, passez directement à la fin, autour du feu de la borne sept.
        </p>
        <p>
          Le relais du col, où Cassian doit livrer sa prise, est un bâtiment isolé au bord de la route, où les voyageurs changent de chevaux. Un vieux veilleur sourd s’en
          occupe. La salle commune est au centre, avec la porte d’entrée au sud. Une écurie est collée à sa gauche et communique
          avec elle par une petite porte. L’écurie a aussi une porte de derrière, au nord. À l’étage, il y a trois chambres, où
          les compagnons de Cassian se sont endormis.
        </p>
        <p>
          Le temps de panser les plaies et de descendre dans le noir, les personnages arrivent une heure avant le lever du jour.
          La livraison n’est pas encore faite. Le courrier du Thalmor s’est perdu en route et il vient à peine de s’asseoir en
          face de Cassian, au fond de la salle. C’est un très jeune Haut-Elfe, dont c’est la première mission importante. Il a
          amené deux soldats déguisés en voyageurs, assis près de la porte d’entrée.
        </p>
        <p>
          La sacoche qui contient les objets est posée sur la table, entre les deux hommes. La lettre qui ordonne à Cassian de tuer les témoins, s’il l’a encore, est dépliée à côté, puisqu’il doit la rendre pour être payé. Par la fenêtre, on entend le courrier remplir son
          rapport.
        </p>
        <p>
          « Et les témoins ? demande le jeune homme en consultant sa feuille. Il est écrit qu’il ne doit pas en rester. Je dois
          noter que c’est fait. »
        </p>
        <p>« Notez que je voudrais être payé », répond Cassian.</p>
        <p>
          « Oui, bien sûr. Mais si je laisse la case vide, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »
        </p>
        <p>« Je comprends très bien. L’argent d’abord. »</p>
        <p>
          Si les joueurs n’avaient pas lu la lettre, ils découvrent ici que Cassian avait l’ordre de les tuer et qu’il essaie de le
          cacher. Cela peut leur donner envie de lui parler.
        </p>

        <BookHeading>Voleurs dans l’écurie</BookHeading>
        <p>
          Le plus discret est de passer par l’écurie, d’attendre derrière la petite porte que les deux hommes tournent la tête et
          d’attraper la sacoche. C’est un test de Furtivité DD 13. Si le berger des hauteurs n’a pas encore donné son aide, il conduit le
          groupe jusqu’à la porte de derrière et fait sortir les mules sur la route au bon moment. Tout le monde regarde dehors, et
          le vol réussit sans test.
        </p>
        <p>
          Quelqu’un peut aussi entrer dans la salle comme un client ordinaire et prendre la sacoche sous leur nez, avec un test de
          Vol à la tire DD 14. Dans les deux cas, le voleur emporte la lettre avec la sacoche si elle est sur la table.
        </p>
        <p>
          Un échec de 1 à 4 points veut dire que le voleur tient la sacoche mais que les soldats l’ont vu, et ils se jettent sur
          lui. Au-delà, il est surpris avant de l’avoir touchée. S’il faut se battre, le groupe n’affronte que les deux soldats, et il reprend la sacoche s’il les bat.
          Le courrier se cache sous la table. Cassian garde les mains bien à plat et ne bouge pas, car il estime que son travail
          s’arrête à la livraison. Il ne se défendra que si on l’attaque.
        </p>

        <BookHeading>Un marché dans la cour gelée</BookHeading>
        <p>
          Cassian n’a plus envie de servir le Thalmor, et le groupe peut en profiter. On peut l’attirer dehors, par exemple en frappant doucement au carreau. Il sort seul et n’appelle personne. Il
          accepte d’abandonner son contrat contre cent septims, ou contre un service qu’il réclamera plus tard. Notez ce service,
          car il le demandera au scénario 9.
        </p>
        <p>
          Il réveille alors ses compagnons, annonce au courrier qu’ils vont prendre l’air et ne revient pas. Le jeune homme reste
          seul avec ses deux soldats, la sacoche et la lettre. Il perd ses moyens, et le groupe a +2 à son prochain test pour lui
          prendre ce qu’il garde.
        </p>

        <BookHeading>La piste du convoi d’Anvil</BookHeading>
        <p>
          Si le vol échoue, ou si les personnages arrivent trop tard, ils peuvent suivre le courrier au matin. Il rejoint une
          escorte de quatre soldats et un convoi de caisses, trop bien gardé pour qu’on l’attaque. Les conversations des soldats
          leur apprennent que tout part pour Anvil, un port impérial au bord de la mer, loin au sud.
        </p>
        <p>
          Vous devez savoir pourquoi, même si les joueurs l’ignorent encore. Le Thalmor possédait une autre pierre d’éthérium, beaucoup plus grosse, et la douane
          impériale la lui a saisie dans ce port. Il compte sur le fragment pour la retrouver, parce que deux morceaux d’éthérium
          vibrent quand on les rapproche. Le fragment est donc retrouvable au scénario 9. La tablette, elle, prend un bateau pour Alinor, la capitale des Hauts-Elfes, et le groupe ne la reverra pas.
        </p>
        <p>
          Que le vol ait réussi ou non, le groupe reprend ensuite le chemin de la ville, et vous passez à la scène du feu, près
          de la borne sept.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Flairer l’embuscade à la sortie',
            competence: 'Perception',
            dd: '15 (12 si prévenus)',
            reussite: 'Le personnage voit l’archer sur sa corniche et prévient les autres. Si un combat éclate, le groupe agit avant l’ennemi.',
            echec: 'Si personne ne réussit, le groupe découvre l’archer en même temps que Cassian. Si un combat éclate, il agit après l’ennemi, en terrain découvert.'
          },
          {
            situation: 'Vendre de faux objets à Cassian',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il est trop pressé pour vérifier et repart avec les faux. Il ne comprendra que le lendemain.',
            echec: 'De 1 à 4 points, il prend les faux mais exige en plus une copie de la tablette. Au-delà, il n’y croit pas et Linneve se prépare à lancer un sort.'
          },
          {
            situation: 'Convaincre Cassian que son client le tuera aussi',
            competence: 'Discours',
            dd: '14 (+2 avec le berger rescapé)',
            reussite: 'Il renonce à son contrat et laisse passer le groupe avec tous ses objets.',
            echec: 'De 1 à 4 points, il part contre une copie de la tablette. Au-delà, il croit à un mensonge et réclame les objets une dernière fois.'
          },
          {
            situation: 'Voler la lettre de Cassian pendant la fouille',
            competence: 'Vol à la tire',
            dd: 14,
            reussite: 'La lettre change de poche, et le personnage la lira quand il voudra.',
            echec: 'De 1 à 4 points, il n’en arrache que le bas, avec la phrase sur le ciel et les empires, la signature et le cachet. C’est encore une preuve, mais l’ordre de tuer n’y figure plus. Au-delà, Cassian lui attrape le poignet.'
          },
          {
            situation: 'Convaincre Tomas ou Linneve d’abandonner Cassian',
            competence: 'Discours',
            dd: '13 (sans test avec la lettre en main)',
            reussite: 'L’un des deux refuse de continuer à se battre et quitte le goulet.',
            echec: 'Il hésite pendant un tour, puis il continue à se battre. Cassian a vu qu’on essayait de le retourner.'
          },
          {
            situation: 'Dévaler l’éboulis',
            competence: 'Athlétisme ou Survie (un jet par personnage)',
            dd: '12 (14 si le berger est en colère)',
            reussite: 'Le personnage arrive en bas avec son sac, et les mercenaires renoncent à le suivre.',
            echec: 'Il arrive en bas lui aussi, mais il choisit entre 1d6 dégâts et la perte de son sac, que les mercenaires ramassent.'
          },
          {
            situation: 'Reprendre la sacoche au relais',
            competence: 'Furtivité ou Vol à la tire',
            dd: '13 par l’écurie, 14 par la salle',
            reussite: 'Le groupe récupère les objets, et la lettre si elle est sur la table.',
            echec: 'De 1 à 4 points, le voleur a la sacoche mais les deux soldats l’attaquent. Au-delà, ils le surprennent avant qu’il l’ait touchée.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Cassian Vel',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: 'Deux attaques. Il cherche à arracher le sac du porteur. Il se retire à 11 de Santé ou moins.'
          },
          {
            nom: 'Linneve',
            sante: 12,
            garde: 13,
            attaque: 14,
            degats: '1d10',
            note: 'Fumée au premier tour, puis éclairs à distance. Elle se rend si on l’atteint au contact.'
          },
          {
            nom: 'Tomas Rell',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Sur la corniche, il a +2 en Garde contre les tirs. Il vise les jambes du porteur.'
          },
          {
            nom: 'Homme de main',
            nombre: '0 à 2, selon l’Avance',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Fuit à la moitié de sa Santé.'
          },
          {
            nom: 'Soldat du Thalmor',
            nombre: '2, au relais',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Escorte du courrier. On ne négocie pas avec lui.'
          }
        ]}
      />

      <BookSection title="Un feu près de la borne sept">
        <p>
          L’acte II se termine ici, et cette scène se joue quelle que soit l’issue de l’embuscade. Les personnages redescendent
          vers la ville par le chemin de l’aller. Le lendemain soir, ils arrivent à la borne sept, la vieille borne de pierre qui leur avait permis de localiser la ruine et devant laquelle ils repassent au retour. Si le berger rescapé était avec eux, les siens sont venus le chercher en route.
        </p>
        <p>
          Quelqu’un les attend près de la borne. C’est leur contact en ville, celui qui leur avait expliqué le dossier au scénario
          4 : l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> du côté de Haltevoie, le
          courtier <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> du côté de Sentinelle. Des agents du Thalmor surveillent les portes de la ville, et il ne voulait pas que le groupe se jette dans leurs bras. Il a donc fait près d’une journée de route pour l’arrêter ici, et il était prêt à l’attendre trois soirs de suite.
          Si le contact a été arrêté pendant l’acte II, c’est la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> qui
          a fait le voyage à sa place.
        </p>
        <ALire>
          <p>
            Vous reconnaissez la borne de loin, parce que quelqu’un a allumé un feu juste à côté. Une carriole est arrêtée au bord
            du chemin. Une silhouette se met debout et tend une lanterne vers vos visages, l’un après l’autre. Puis elle pose la lanterne et vous l’entendez soupirer de soulagement. Il y a de la soupe sur le feu, du pain dans un linge et des couvertures
            pour tout le monde.
          </p>
          <p>
            La nuit est claire et il fait froid. Au-dessus de la montagne, on voit Masser, la grande lune rouge, et la petite lune pâle juste à côté. Vous avez vu cette lune rouge toute votre vie. C’est la première fois que vous la regardez en
            sachant que quelqu’un, un jour, a commencé à construire un bateau pour y aller.
          </p>
        </ALire>
        <p>
          Laissez les joueurs manger, puis demandez-leur de poser devant le feu tout ce qu’ils ont rapporté. Le contact examine
          les objets un par un et met de l’ordre dans l’histoire à voix haute. C’est le moment où toute la table doit comprendre la
          même chose. Les répliques qui suivent sont écrites pour Celinne. Salim dira la même chose en marchant autour du feu, et
          Nahla ira plus vite.
        </p>
        <p>
          « Alors je récapitule, vous me direz si je me trompe. » Elle a lu longtemps le journal à la lueur du feu, en s’aidant de la tablette si le groupe l’a encore.
          « Les Dwemers construisaient un navire pour aller sur Masser. Sur la lune, oui. J’ai relu trois fois. Il leur fallait deux morceaux d’éthérium. Le petit, c’est le cristal bleu de la ruine. Il sert de clé à une machine qui se trouve là-haut, et le journal ne dit pas laquelle. Le gros devait faire voler le navire. Celui-là, vous ne l’avez pas, et je ne sais pas où il y en a. »
        </p>
        <p>
          Elle reste un moment sans parler, puis elle regarde la lune. « Le Thalmor veut y aller, lui aussi. Il a attaqué un fort pour que personne ne lise ses papiers, et il a envoyé trois bergers mourir dans cette ruine. Mais ne confondez pas ce voyage avec la machine d’Alinor dont je vous ai parlé en ville. Celle-là, il l’assemble avec toutes les pièces qu’il achète. Il prépare donc deux choses à la fois. Je ne sais pas ce qu’il cherche sur cette lune, mais je voudrais que quelqu’un y arrive avant lui. »
        </p>
        <p>
          « Et c’est nous ? » demandera sans doute un joueur. « Vous avez ce qu’il faut pour commencer, répond-elle. Moi, je
          m’arrête là. Il y a dans ce journal des pages que personne ne sait lire chez nous, et notre ville n’a ni forge assez grande ni assez d’argent pour un navire. À la Cité impériale, il y a deux écoles de mages qui travaillent sur ces choses, le Synode et le Collège des
          Murmures. Et il y a l’Empire. Je ne vois que lui pour construire un navire pareil. »
        </p>

        <BookHeading>Frapper à la porte de ceux qui ont menti</BookHeading>
        <p>
          Les joueurs vont peut-être protester à l’idée de demander l’aide de l’Empire, et ils auront raison. C’est ce même Empire qui avait enfermé
          Ammar al-Rihad en secret à Fort Brisegrès, au scénario 1, parce qu’il était venu le prévenir de ce que préparait le
          Thalmor. Laissez-les en discuter. Le contact ne cherche pas à défendre l’Empire.
        </p>
        <p>
          « Je sais ce qu’ils ont fait à Ammar. Quelqu’un, là-bas, a eu peur d’une guerre et a caché son dossier. Mais Ammar est
          arrivé seul, avec du papier. Vous, vous arrivez avec un journal en métal que n’importe quel savant voudra toucher. N’allez
          pas voir une seule personne. Voyez-en plusieurs, et ne signez rien le premier jour. »
        </p>
        <p>
          Si le groupe possède la lettre du capitaine Varo, celle qui ordonnait de garder Ammar au secret, rappelez-lui qu’elle est
          signée du conseiller Daro. Il sait donc déjà de qui se méfier. S’il refuse malgré tout de travailler pour l’Empire, dites-lui qu’il pourra écouter les offres sans en accepter aucune. Le scénario 8 prévoit le cas où il refuse toutes les alliances.
        </p>

        <BookHeading>Consolations au coin du feu</BookHeading>
        <p>
          Le contact répond ensuite à ce qui manque au groupe. Ne jouez que ce qui correspond à votre partie.
        </p>
        <p>
          Si la tablette est perdue, le contact rassure le groupe. Le journal décrit le même navire et suffira pour qu’on les
          écoute. Il faudra seulement retrouver la route de Masser autrement, dans les archives de l’Empire.
        </p>
        <p>
          Si le Thalmor a emporté la tablette ou une copie, il connaît la route lui aussi. Le contact dit franchement qu’il faudra désormais arriver sur la lune avant lui. Si c’est le fragment qui est perdu, il conseille d’ouvrir l’œil à la Cité, où les douanes gardent
          la trace de tout ce qui passe dans les ports.
        </p>
        <p>
          Si les personnages n’ont jamais lu la lettre de Cassian, le contact sort enfin un billet de sa poche. Un agent du Thalmor
          l’a perdu en ville. Il porte le cachet aux trois plumes et se termine par ces mots : « Le ciel n’attend pas les empires.
          V. S. » Le contact explique que ce sont les initiales de Vaelion Sul, l’archimage qui commande tous ces gens.
          Assurez-vous que les joueurs ont entendu cette phrase avant l’acte III.
        </p>

        <BookHeading>En route pour la capitale</BookHeading>
        <p>
          Le contact laisse au groupe la carriole, les couvertures et des vivres. Lui rentrera au matin avec des marchands qui descendent vers la ville. Il promet d’écrire aussitôt au Synode et au Collège des Murmures pour annoncer leur visite. Il croit leur rendre service, mais ces lettres seront ouvertes au palais, et vous en verrez l’effet au scénario 8.
        </p>
        <p>
          Yara, si elle est là, resserre les sangles et indique la route de l’est, qui mène à la Cité impériale en évitant la ville et les agents qui en surveillent les portes. « Trois semaines, dit-elle. Un peu moins s’il ne neige pas. » Si elle n’est pas là, le contact donne les mêmes indications. Demandez
          à chaque joueur ce que son personnage regarde avant de s’endormir, la borne, la lune ou le chemin, et arrêtez la séance
          là-dessus.
        </p>
        <p>
          Voilà où ils en sont. Ils savent que le Thalmor veut aller sur Masser et ils possèdent au moins le journal, qui explique comment les Dwemers construisaient leur navire. Pour arriver là-haut avant lui, il leur faut maintenant quelqu’un qui les aide à le bâtir. Le scénario 8 commence trois semaines plus tard, quand ils passent le pont de la
          Cité impériale et découvrent qu’on les attendait.
        </p>
      </BookSection>

      <BookSection title="Les comptes de la montagne">
        <p>
          Relisez cette liste avec les joueurs et gardez les lignes qui correspondent à votre partie. Notez surtout qui possède
          la tablette, le fragment et la lettre, parce que tout l’acte III part de là. Chaque personnage gagne +1 dans une
          compétence qu’il a utilisée quand quelque chose était en jeu, puis un second +1 pour la fin de l’acte II.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a gardé la tablette et le fragment.',
              change: 'Il a la route de Masser et la clé du voyage. Ces deux objets lui donneront +2 pour convaincre les personnes qu’ils intéressent à la Cité impériale.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Le Thalmor a reçu la tablette ou une copie avec la route.',
              change: 'Vaelion Sul connaît la route de Masser et l’endroit exact où se poser. Quand le groupe l’affrontera sur la lune, c’est l’archimage qui agira le premier. Si la sacoche a été reprise au relais, il n’a rien appris et cette ligne ne compte pas.',
              quand: 'Scénario 14'
            },
            {
              fait: 'La tablette est perdue pour de bon.',
              change: 'Le journal suffit pour être reçu à la Cité impériale. La vérification de la route vers Masser sera plus difficile, avec un DD de 16 au lieu de 14.',
              quand: 'Scénarios 8 et 10'
            },
            {
              fait: 'Le fragment d’éthérium est parti avec le convoi du Thalmor.',
              change: 'Il voyage vers le port d’Anvil. Le groupe pourra l’y reprendre en même temps que la grosse pierre qui fera voler le navire.',
              quand: 'Scénario 9'
            },
            {
              fait: 'Le groupe a la lettre signée V. S., entière ou déchirée.',
              change: 'Elle prouve que l’archimage envoie des mercenaires contre lui. Elle donnera +2 avec la légate Serena ou avec l’espionne Silene, qui surveillent le Thalmor.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Cassian a été convaincu, abandonné par ses compagnons après la lecture de la lettre, épargné après sa défaite ou engagé au relais.',
              change: 'Le Thalmor le recherche parce qu’il a laissé vivre les témoins. Le groupe le retrouvera à Anvil, où il demandera un abri pour ses compagnons, Tomas et Linneve. S’il l’obtient, il se battra aux côtés des personnages. S’ils lui doivent un service depuis le relais, c’est celui-là qu’il réclamera.',
              quand: 'Scénario 9'
            },
            {
              fait: 'Le groupe a humilié Cassian en se moquant de lui après l’avoir battu, ou a tué un de ses compagnons qui se rendait.',
              change: 'Il lui en veut, et le Thalmor le tient par la menace. C’est lui qui mènera la troupe chargée de voler la grosse pierre d’éthérium.',
              quand: 'Scénario 9'
            },
            {
              fait: 'Cassian est mort, ou le groupe l’a évité sans jamais lui parler, ou il est reparti avec un faux, une copie ou un objet sans autre promesse.',
              change: 'Il ne reparaît pas dans la campagne. À Anvil, c’est l’inquisiteur Syllandil, ou un autre officier du Thalmor, qui dirigera les voleurs de la pierre.',
              quand: 'Scénario 9'
            },
            {
              fait: 'Le groupe a dit la vérité au berger du col.',
              change: 'Ses gens ne diront à personne que les personnages sont passés par là. Si le groupe avait promis à leur meneuse, au scénario 5, de lui dire ce qu’étaient devenus ses trois hommes, cette promesse est tenue.'
            },
            {
              fait: 'Le groupe a ramené vivant le troisième berger.',
              change: 'Il est rentré chez lui, et les gens du col laisseront désormais passer le groupe sans accepter son argent. L’histoire voyage jusqu’à la Cité impériale, où elle touchera le conseiller Daro et donnera +2 pour conclure un accord avec lui.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Le groupe a menti au berger du col, ou l’un des siens est mort par sa faute au scénario 5.',
              change: 'Si le groupe s’est enfui par l’éboulis, il l’a déjà payé en recevant des pierres. Les siens trouveront eux-mêmes leurs morts dans la ruine et ne laisseront plus le groupe passer leur col.'
            }
          ]}
        />
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Cassian tient ses promesses et ne garde pas rancune à ceux qui l’ont battu honnêtement. Les joueurs s’attachent souvent à
            lui, et son retour à Anvil les touchera davantage que celui d’un inconnu. Si le combat menace de le tuer, faites-lui
            siffler la retraite un peu plus tôt.
          </p>
        </RuleBox>
      </BookSection>
    </ScenarioPage>
  )
}
