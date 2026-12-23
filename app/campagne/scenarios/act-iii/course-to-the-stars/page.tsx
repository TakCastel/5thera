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

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="L’essentiel">
        <p>
          Ce soir, les personnages quittent leur monde. Leur vieux navire volant, l’Espoir de Cyrodiil, décolle pour
          Masser, la grande lune rouge. Là-haut dort une machine qui commande les lunes. Elle seule peut arrêter le
          Numidium, le géant de métal que le Thalmor a lancé sur l’Empire.
        </p>
        <p>
          La traversée dure une nuit. Le groupe décolle en pleine tempête. Plus tard, des démons montent à bord, puis quelqu’un doit sortir réparer la coque au bout d’une corde. Entre deux frayeurs, on mange ensemble et on regarde
          dehors.
        </p>
        <p>
          Le navire atteindra la lune de toute façon, mais dans quel état ? À chaque danger, les joueurs choisissent entre abîmer le navire et risquer leur peau. S’il prend trop de coups, il s’écrasera à l’arrivée. S’ils le protègent à tout prix, un ami peut y rester.
        </p>
      </BookSection>

      <BookSection title="Le soir où les deux lunes s’alignent">
        <p>
          Deux lunes tournent autour de Nirn, la grande Masser et la petite Secunda, qui est blanche. Ce soir, Secunda
          passe juste devant Masser. Elle attirera le navire pendant la première moitié du voyage, puis Masser prendra le relais. Un autre soir, on se perdrait entre les deux.
        </p>
        <p>
          Et on ne peut pas attendre le mois prochain. Le Numidium s’arrête quand on voit Masser dans le ciel, mais elle n’est déjà plus qu’un mince croissant. Dans deux jours, à la nouvelle lune, on ne la verra plus du tout. Le géant pourra alors marcher d’une traite jusqu’à la Cité impériale.
        </p>
        <p>
          Entre Nirn et Masser, il y a le Vide, noir et glacé. Personne ne l’a traversé depuis les Mananautes, des
          explorateurs de l’Empire morts il y a des siècles. L’Oblivion est tout près. C’est le monde des démons, qu’on appelle ici les Daedra.
        </p>
        <p>
          Gardez une chose pour vous. L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, le maître du
          Numidium, part lui aussi cette nuit, quelques heures après le groupe. Il veut lui voler le fragment, la petite clé de cristal qui réveille la machine, et s’en servir lui-même. Les joueurs ne le verront pas ce soir.
        </p>

        <BookHeading>Les visages de l’équipage</BookHeading>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> a remonté le navire pièce par pièce. C’est un homme massif et bougon de cinquante-cinq ans. Un jour, il a signé pour une machine sans la vérifier, et deux hommes en sont morts. Depuis, il vérifie tout trois fois.
        </p>
        <p>
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> dirige les mages du bord et adore les règlements. Elle en afficherait un sur chaque porte. Elle emmène trois élèves. Aude a de bons yeux et ne tient pas en place, alors que Tibère reste dans son coin et ne se plaint jamais. Corvus, le plus jeune, est mort de peur.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne du Collège des Murmures, l’école rivale
          de celle de Calara. Les deux femmes ont conclu une trêve au scénario 10, mais elles ne se parlent toujours pas. Quand l’une a quelque chose à dire à l’autre, elle le dit à Helvion.
        </p>
        <p>
          Deux autres voyageurs sont peut-être à bord. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le savant qui a eu
          l’idée du voyage, est là s’il a survécu au dernier essai du scénario 11. L’Elfe noir{' '}
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est là aussi, s’il est encore l’allié du groupe.
        </p>

        <BookHeading>Visite du navire</BookHeading>
        <p>
          Montrez le plan aux joueurs, ils vont courir d’un bout à l’autre de ce navire. En haut, le pont est à ciel ouvert, avec une rambarde tout autour. La barre est à l’avant, dans une petite cabine vitrée. On descend à l’étage du bas par deux écoutilles, une à chaque bout.
        </p>
        <p>
          En bas, les hamacs sont à l’avant et la réserve à l’arrière. Entre les deux, il y a la coursive, un couloir si étroit qu’on ne peut pas s’y croiser. À mi-chemin, une porte donne sur la chambre du cœur. Il n’y a pas d’autre entrée.
        </p>
        <p>
          Le navire transporte deux cristaux d’éthérium, et tous les deux chantent. La grosse pierre, celle d’Anvil, est installée dans la chambre du cœur et fait voler le navire.
        </p>
        <p>
          La petite, c’est le fragment de l’Airain creux, la clé de la machine. Calara la rend au groupe ce soir, dans
          un coffret de plomb qui étouffe son chant. Demandez qui la porte. Si personne n’en veut, le coffret va dans la réserve.
        </p>
      </BookSection>

      <BookSection title="Adieu à la terre ferme">
        <p>
          Tout le monde est à bord. Le navire est encore dans la grande cave creusée sous la cour du bastion. Des ouvriers tirent les panneaux du toit et prennent toute la pluie sur la tête. Helvion descend allumer le cœur.
        </p>
        <p>
          Annoncez la Coque, le chiffre qui dit si le navire est solide. Elle valait 6 au début du chantier, et chaque
          avarie lui a retiré 1 point. Révélez maintenant celles que vous aviez comptées en secret : une pince se met à vibrer, une aiguille reste de travers, un signe magique s’éteint tout seul. La Coque reste quand même à 2 au minimum.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Calara s’assoit près de la barre avec les carnets d’Irius. Elle bute sur son écriture, revient en arrière, et
            finit par dire qu’il aurait dû être là. Puis elle reprend un peu plus fort. Pour le reste du voyage, donnez-lui les répliques d’Irius.
          </p>
        </Autrement>

        <BookHeading>Le traître resté à quai</BookHeading>
        <p>
          Jouez cette scène seulement si le groupe n’a jamais trouvé le saboteur du chantier. Helvion passe le pouce sur
          une pièce cassée. La cassure est droite comme un trait de scie. Sur le chantier, chacun signait un papier pour les pièces qu’il avait vérifiées. Helvion sort toute la liasse de sa poche et compare les signatures.
        </p>
        <p>
          « Celle-ci, c’est Lucan Meroval qui l’a contrôlée. Celle-là aussi. Et l’autre aussi. » Il relève la tête. « Tous
          les matins, il me demandait des nouvelles de mon dos. »
        </p>
        <p>
          Il est trop tard pour s’arrêter. Si on éteint le cœur, il ne se rallumera pas ce soir. Lucan, lui, est resté à terre, et il aura filé avant le matin.
        </p>

        <RuleBox title="Trois postes à tenir" label="Règle">
          <p>
            Deux fois cette nuit, il faut tenir trois postes en même temps, avec une personne à chacun.
          </p>
          <p>
            <strong>La barre.</strong> Savoir (ciel et étoiles) ou Perception.
          </p>
          <p>
            <strong>Le tissage.</strong> Dans la chambre du cœur, on aide les mages à garder le navire en l’air. Altération ou Sang-froid.
          </p>
          <p>
            <strong>Le pont.</strong> On s’occupe des cordes et des écoutilles. Athlétisme.
          </p>
          <p>
            <strong>Un poste vide.</strong> Un allié s’en charge. Lancez 1d20, il réussit sur 11 ou plus. S’il rate, le navire perd 1 point de Coque. Un personnage qui n’a pas de poste peut aider quelqu’un et lui donner +2.
          </p>
          <p>
            <strong>Un poste raté, même de peu.</strong> Le joueur choisit : la Coque perd 1 point, ou bien son personnage prend le choc à la place du navire et perd 1d6 de Santé.
          </p>
          <p>
            <strong>Coque à 0.</strong> Le navire vole encore, mais il s’écrasera. À partir de là, chaque nouveau choc
            coûte 1d6 de Santé au personnage le plus proche.
          </p>
        </RuleBox>

        <BookHeading>Envol au cœur de l’orage</BookHeading>
        <p>
          Le navire monte, et tout va mal en même temps. Demandez qui court où.
        </p>
        <Autrement titre="Si l’armée ennemie est arrivée">
          <p>
            C’est le cas si l’horloge du scénario 11 est pleine et que la flotte impériale n’est pas partie attaquer Alinor. Les Hauts-Elfes entourent le bastion. Leurs archers tirent dès que le navire sort de terre, et le jet du pont passe à DD 15.
          </p>
        </Autrement>
        <Choix
          titre="Les trois postes du décollage"
          options={[
            {
              quoi: 'Prendre la barre',
              test: 'Savoir (ciel et étoiles) ou Perception DD 13',
              suite: 'Le vent pousse le navire contre le bord de la cale, et il faut passer sans toucher. +2 si le groupe a vérifié les calculs d’Irius au scénario 10 et qu’ils sont bons.'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 13',
              suite: 'Un signe magique vacille autour du cœur et les mages perdent le rythme. Quelqu’un doit battre la mesure avec eux.'
            },
            {
              quoi: 'Rester sur le pont',
              test: 'Athlétisme DD 13',
              suite: 'Une amarre casse et fouette l’air. En plus, l’écoutille arrière refuse de se fermer et la réserve prend l’eau.'
            }
          ]}
        />
        <p>
          Derrière eux, les ouvriers agitent leurs bonnets sous la pluie. On les voit rapetisser, puis il n’y a plus que
          des nuages.
        </p>
      </BookSection>

      <BookSection title="Tout un pays par-dessus la rambarde">
        <p>Pour la première fois de la soirée, personne n’a rien à faire. Faites monter tout le monde sur le pont.</p>
        <ALire>
          <p>
            Le bruit de la pluie s’arrête d’un coup. Le navire vient de sortir des nuages. Ici, il fait beau et le
            soleil se couche. Droit devant, la grande lune rouge n’est plus qu’un croissant. La petite lune blanche
            s’est posée au milieu, comme la pupille d’un œil.
          </p>
          <p>
            Vous vous penchez. La Cité impériale est là, sur son lac, pas plus grande qu’une pièce de monnaie. Dans la
            plaine, une tache de laiton brille sans bouger. Un nuage passe dessus. Quand il s’en va, la tache s’est
            rapprochée de la ville.
          </p>
        </ALire>
        <p>
          La tache, c’est le Numidium. Il s’arrête quand la lune éclaire la plaine, et il marche dès qu’un nuage la
          cache. Laissez les joueurs le comprendre tout seuls. Au nuage suivant, Calara compte les secondes à voix basse. « Dans deux jours, il n’y aura plus de lune du tout. »
        </p>

        <BookHeading>Un dernier regard vers la maison</BookHeading>
        <p>
          Corvus montre une vallée du doigt. « Ma mère a une auberge par là. Je lui ai écrit que je recopiais des livres. » Il se
          penche encore un peu. « Vous croyez qu’elle nous a vus passer ? »
        </p>
        <p>
          Demandez à chaque joueur ce que son personnage cherche des yeux, en bas. Sa vieille maison, peut-être, ou
          l’auberge de Puits-Maigre. Le joueur l’écrit sur sa feuille. Ce lieu ou cette personne devient l’ancre de son personnage.
        </p>
        <RuleBox title="L’ancre" label="Règle">
          <p>
            Quand vous ratez un jet de Sang-froid, vous avez -2 à tous vos jets, et d’habitude un allié doit dépenser une action pour vous calmer. À partir de ce soir, il lui suffit de dire votre ancre à voix haute. Le -2 disparaît et l’allié garde son action.
          </p>
          <p>
            L’ancre sert jusqu’à la fin de la campagne. Au scénario 15, un personnage devra peut-être oublier la sienne, mais n’en parlez pas encore aux joueurs.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Veillée dans le Vide">
        <p>
          Il ne va rien se passer pendant plusieurs heures. Prenez votre temps, pour que les joueurs s’attachent à l’équipage avant le combat. Chacun regagne 1d6 de Santé et 2 de Magie.
        </p>
        <ALire>
          <p>
            Le vent est tombé et il ne revient pas. Le long de la rambarde, des plaques de verre s’allument l’une après
            l’autre. Elles gardent un peu d’air autour du navire. Vous regardez par-dessus bord et vous voyez des
            étoiles sous vos pieds.
          </p>
          <p>
            Vous ne pesez presque plus rien. Tibère a mal rebouché sa gourde, et une goutte grosse comme une noix flotte
            devant son nez. Il louche dessus et n’ose plus bouger. Derrière lui, Nirn est devenue une boule bleue.
          </p>
        </ALire>
        <p>
          Tout le monde a le vertige. Chacun fait un jet de Sang-froid DD 12. Ceux qui ratent s’agrippent à ce qu’ils trouvent et ont -2, jusqu’à ce qu’un compagnon prononce leur ancre. Ceux qui réussissent apprennent à se repérer dans ce ciel. Ils auront +2 à la barre plus tard dans la nuit.
        </p>
        <p>
          Puis on dîne dans la coursive, assis par terre, les genoux contre le mur d’en face. Quand quelqu’un veut
          passer, tout le monde se lève et recule jusqu’à la réserve. Insistez sur ce couloir trop étroit, on s’y battra tout à l’heure.
        </p>

        <BookHeading>Le dernier navire des Mananautes</BookHeading>
        <p>
          Quelqu’un finira par demander ce que sont devenus les Mananautes. Irius a lu toutes leurs archives.
        </p>
        <p>
          « Au début, ils faisaient l’aller-retour deux fois par an. On a leurs carnets. Ils se plaignent surtout de la
          nourriture. » Il tourne son pain entre ses doigts. « Et un jour, plus aucun navire n’est rentré de Masser. Pas
          une lettre. J’ai cherché pendant vingt ans et je n’ai rien trouvé. »
        </p>
        <p>
          Corvus repose sa cuillère et ne mange plus. Retenez cette conversation. Au scénario 13, une femme demandera ce qu’est devenu le dernier navire parti de Masser.
        </p>

        <BookHeading>Querelle dans la coursive</BookHeading>
        <p>Helvion est assis entre Calara et Silene. Il voudrait manger.</p>
        <p>
          « Dites à la magistère que son petit dernier pique du nez dans sa soupe », fait Silene. « Dites à cette dame que mes élèves dormiront quand ce sera leur tour », répond Calara. Helvion pose son bol. « Le couloir fait un pas de large. Vous
          vous entendez très bien toutes les deux. »
        </p>
        <p>
          Puis elles se disputent pour de bon. Que faire de la machine, une fois le colosse arrêté ? Calara veut la
          garder et l’étudier. Silene veut que personne n’en rapporte les plans. Toutes les deux se tournent vers le
          groupe.
        </p>
        <p>
          Notez ce que les joueurs répondent, mot pour mot. Au scénario 15, ils devront choisir pour de vrai, et les deux femmes se souviendront de leur réponse.
        </p>

        <Autrement titre="Si Vedran est à bord">
          <p>
            Vedran attend que les autres se taisent. « Chez moi, les anciens font écrire l’histoire. Ils diront que tout était prévu. J’ai une fille, et c’est ça qu’elle lira. J’aimerais bien qu’elle puisse lire aussi la vraie version. »
          </p>
          <p>
            Il cherche quelqu’un pour raconter ce voyage, avec les erreurs et les morts. Notez le nom du volontaire pour
            l’épilogue.
          </p>
        </Autrement>

        <BookHeading>L’aveu d’Helvion</BookHeading>
        <p>
          Finissez le repas par cette scène. Depuis une heure, le cœur du navire chante de plus en plus fort. Helvion
          l’écoute, puis il s’éclaircit la voix.
        </p>
        <p>
          « Vous savez, le journal des Dwemers, celui qui nous a donné la date ? Il y a des notes dans les marges. Onze avertissements. J’ai dit aux traducteurs de ne pas s’en occuper. »
        </p>
        <p>« Des avertissements sur quoi ? » demande Calara.</p>
        <p>
          « Sur la grosse pierre. Dans le Vide, on l’entend chanter de loin, et il y a des choses qui viennent voir. Je
          me suis dit qu’on était trop petits. Je n’ai pas vérifié. » Il regarde ses mains. « Si je vous l’avais dit, on
          ne serait pas partis. »
        </p>
        <p>
          Laissez les joueurs lui répondre. Il ne cherchera pas d’excuse. Si quelqu’un veut faire taire la pierre, c’est impossible : sans elle, le navire s’arrête.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se préparer à recevoir de la visite',
              suite: 'Le groupe organise des tours de garde et s’attache à la rambarde. Au début du combat, le jet de Perception sera à DD 12.'
            },
            {
              quoi: 'Espérer que rien ne viendra',
              suite: 'Le groupe remonte prendre l’air sans rien préparer. Ce sera une embuscade, et le jet de Perception au début du combat sera à DD 15.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="L’étoile qui s’ouvrit en deux">
        <ALire>
          <p>
            « Il y a une étoile qui grossit », dit Aude. Elle est accoudée à l’arrière du pont, le menton dans les mains. Vous cherchez laquelle, puis vous la voyez aussi.
          </p>
          <p>
            L’étoile se fend en deux. Le navire fait un bond et vous tombez tous contre la rambarde. Il y a maintenant
            une déchirure dans le ciel, avec une lumière rouge derrière. Des centaines de petites bêtes ailées en
            sortent. Elles piaillent, elles se bousculent, et elles viennent vers vous.
          </p>
        </ALire>
        <p>
          Mehrunes Dagon, le prince daedra de la destruction, a entendu la pierre et il a ouvert ce trou dans le ciel. Il envoie un officier marquer le navire, pour le retrouver plus tard. Le Thalmor n’y est pour rien. La secousse a aussi tordu une plaque de la
          coque, mais personne ne s’en aperçoit pour le moment.
        </p>
        <RuleBox title="L’attaque tour après tour" label="Règle">
          <p>
            Les diablotins se battent par nuées, et chaque nuée compte pour un seul adversaire. À la fin de chaque tour,
            la Coque perd 1 point s’il reste au moins une nuée à bord.
          </p>
          <p>
            <strong>Tour 1.</strong> Les diablotins attaquent. Comptez une nuée pour deux personnages, en arrondissant au-dessus.
          </p>
          <p>
            <strong>Tour 2.</strong> L’officier se pose à l’arrière du pont. À la fin du tour, Tibère s’écroule si
            personne n’est venu défendre la chambre du cœur.
          </p>
          <p>
            <strong>Tour 3.</strong> Une nuée de plus sort du trou, sauf s’il s’est refermé. L’officier arrive à la
            porte du cœur.
          </p>
          <p>
            <strong>Tour 4.</strong> L’officier grave sa marque sur la porte et s’en va.
          </p>
        </RuleBox>

        <BookHeading>Bataille sur le pont</BookHeading>
        <p>
          Les bêtes attaquent à deux endroits. Dehors, elles arrachent les signes magiques de la coque avec les dents.
          En bas, elles remontent la coursive vers Calara et ses élèves, assis en cercle autour de la pierre. Les mages
          portent le navire et ne peuvent pas se lever. Demandez qui va où.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se battre sur le pont',
              suite: 'On a de la place, et du vide tout autour. Si un personnage rate un jet d’Athlétisme de 5 points ou plus, il passe par-dessus bord. S’il est attaché, il remonte seul et perd son action suivante. Sinon, il perd 1d6 de Santé par tour, jusqu’à ce qu’un compagnon dépense une action pour lui lancer une corde.'
            },
            {
              quoi: 'Barrer la coursive',
              suite: 'Le couloir est si étroit qu’une seule personne suffit à protéger les mages. Sans défenseur, Tibère tombe à la fin du deuxième tour. Il survivra, mais il ne tissera plus cette nuit.'
            },
            {
              quoi: 'Sortir le fragment de son coffret',
              suite: 'Le petit cristal chante plus clair que la grosse pierre. Toutes les nuées lâchent le navire et se jettent sur le personnage qui le tient. Tant qu’il le garde en main, la Coque ne perd plus rien. Mais l’officier l’a remarqué et le frappera en premier.'
            }
          ]}
        />
        <p>
          Les alliés se défendent dans leur coin. Une fois chacun, Silene et Vedran peuvent aider un personnage à côté d’eux et lui donner +2.
        </p>

        <BookHeading>L’officier en armure noire</BookHeading>
        <p>
          Au deuxième tour, un Drémora descend du trou. C’est un soldat de l’Oblivion, très grand, en armure noire, qui marche dans le Vide comme on descend un escalier. Il a le grade de kynreeve, une sorte de capitaine. Il se pose sur le pont et
          cherche le chef des yeux.
        </p>
        <p>
          « Vous traversez le domaine de mon maître, Mehrunes Dagon. Il a entendu votre pierre. Je viens marquer la
          porte derrière laquelle elle brûle. Écartez-vous, et je ne vous toucherai pas. »
        </p>
        <p>
          Il dit vrai. Il descend par l’écoutille arrière et prend la coursive, sans un regard pour les gens qui s’écartent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui barrer la route',
              suite: 'Seul contre lui, n’importe quel personnage perdra. Mieux vaut le coincer dans la coursive, à deux, un devant et un derrière. À 0 de Santé, il part en fumée et le trou se referme.'
            },
            {
              quoi: 'Le provoquer en duel',
              suite: 'Son honneur lui interdit de refuser. Il s’arrête, se bat contre ce seul personnage et oublie la porte. Il reprend sa route si son adversaire tombe ou abandonne, ou si un compagnon s’en mêle.'
            },
            {
              quoi: 'Le rejeter dans le trou',
              test: 'Athlétisme DD 16',
              suite: 'Il faut le faire tant qu’il est sur le pont. Un personnage lui passe une corde autour du corps et un autre pousse. L’officier bascule et le trou se referme derrière lui.',
              rate: 'l’officier attrape le poignet du personnage et le tord, 1d10 dégâts. Puis il descend en courant et arrive à la porte un tour plus tôt.'
            }
          ]}
        />

        <BookHeading>Le marché du Drémora</BookHeading>
        <p>
          On peut aussi lui parler, et il propose alors un échange. « Que l’un de vous me donne son nom entier, de son plein gré. Avec un nom, mon maître saura le retrouver. Je n’aurai plus besoin de la porte. »
        </p>
        <p>
          Prévenez le joueur avant qu’il réponde : donner son nom à un Daedra, c’est lui devoir un service. S’il
          accepte, le kynreeve répète le nom une fois, siffle ses bêtes et remonte dans le trou. Le combat est fini. Dans l’épilogue du scénario 15, il viendra un soir frapper à la porte de ce personnage.
        </p>

        <BookHeading>La marque sur la porte</BookHeading>
        <p>
          Si personne ne l’arrête, le kynreeve grave sur la porte du cœur un signe qui rougeoie comme une braise. Il
          salue, rappelle les diablotins et s’en va. Cette lueur traverse la coque et se voit de très loin. L’archimage
          Vaelion n’aura qu’à la suivre, et il arrivera un tour plus tôt au scénario 14.
        </p>
        <Choix
          titre="Après la bataille"
          options={[
            {
              quoi: 'Effacer la marque',
              test: 'Altération ou Savoir (Daedra) DD 15',
              prix: '3 de Magie ou 1d6 de Santé',
              suite: 'La marque s’éteint et la porte redevient froide.',
              rate: 'la marque brûle toujours, et on paie le prix quand même. Chaque personnage peut essayer une fois.'
            }
          ]}
        />
        <Autrement titre="Si tout le groupe tombe">
          <p>
            Le kynreeve grave sa marque et s’en va avec ses bêtes. Les mages relèvent les blessés. Comptez les Blessures
            comme d’habitude.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au tour 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Un sort de zone lui fait toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', nombre: '1, au tour 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour, armure 1. Accepte toujours un duel.' }
        ]}
      />

      <BookSection title="Helvion au bout de la corde">
        <p>
          Le trou s’est refermé. On ramasse des bouts d’ailes dans les coins et on bande les plaies. Chacun regagne 1d6
          de Santé et 2 de Magie. Si Tibère est blessé, Silene le porte jusqu’à son hamac, et Calara la remercie sans
          passer par Helvion.
        </p>
        <p>
          Puis Calara regarde par la vitre. Masser n’est plus en face. Pendant l’attaque, la secousse a tordu une plaque de la coque, et le navire part de travers, un peu plus à chaque instant. Dans moins d’une heure, on dépassera Secunda, et il faudra pointer droit sur Masser.
        </p>
        <p>
          Quelqu’un doit sortir redresser la plaque à la main. Sur le pont, Helvion a déjà une corde autour de la
          taille. Il essaie de faire un nœud et ses doigts tremblent.
        </p>
        <p>
          « Septième plaque en partant de l’arrière. Je le sais, je l’ai posée. Trois tours de clé, surtout pas quatre.
          Si je tire deux coups sur la corde, vous me remontez. Si j’en tire trois, vous coupez. Ça voudra dire que je vous entraîne avec moi. »
        </p>
        <p>
          « Personne ne coupera rien, dit Calara. Donnez-moi ce nœud, il est mal fait. » Elle le refait et tire deux fois
          dessus. Helvion enjambe la rambarde.
        </p>

        <BookHeading>Réparation au-dessus du Vide</BookHeading>
        <p>
          On reprend les trois postes, mais cette fois la corde d’Helvion remplace le pont. Commencez par la corde. Si le jet est raté, même de peu, il ne coûte ni Coque ni Santé : passez à la scène suivante.
        </p>
        <Choix
          titre="Les trois postes de la réparation"
          options={[
            {
              quoi: 'Tenir la corde d’Helvion',
              test: 'Athlétisme ou Survie DD 14',
              suite: 'Trois tours de clé, et la plaque reprend sa place. Helvion tire deux coups et on le remonte, tout pâle. Il demande quand même que quelqu’un aille vérifier derrière lui.',
              rate: 'la botte d’Helvion glisse et la corde file. Voir « La corde qui s’use ».'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Le navire tourne et le sort tient bon. Le jet passe à DD 16 si Tibère est blessé.'
            },
            {
              quoi: 'Remettre le cap sur Masser',
              test: 'Savoir (ciel et étoiles) ou Perception DD 14',
              suite: 'La lune rouge revient au milieu de la vitre. Le jet passe à DD 16 si la carte du ciel a été déchirée au scénario 11. +2 si le personnage a réussi son Sang-froid devant le Vide, avant le dîner.',
              rate: 'en plus du prix habituel, le navire se posera loin du cratère.'
            }
          ]}
        />

        <BookHeading>La corde qui s’use</BookHeading>
        <p>
          Le personnage rattrape la corde de justesse, mais elle frotte maintenant contre le bord de la coque, et des fils sautent l’un après l’autre. En bas, Helvion lève la main pour dire qu’il a presque fini. Le joueur doit décider tout de
          suite.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le remonter maintenant',
              prix: '1 point de Coque',
              suite: 'Helvion est sauvé et il râle pendant toute la remontée. La plaque reste tordue.'
            },
            {
              quoi: 'Le laisser finir',
              suite: 'La plaque est redressée et la Coque ne perd rien, mais la corde casse au dernier tour de clé. Pour rattraper Helvion, il ne reste plus qu’à sauter.'
            },
            {
              quoi: 'Sauter pour le rattraper',
              test: 'Athlétisme DD 15, attaché',
              suite: 'On les ramène tous les deux. Si le jet est raté de 1 à 4, Helvion est sauvé quand même, mais le sauteur cogne la coque et perd 1d6 de Santé.',
              rate: 'le sauteur revient seul, avec une Blessure. Helvion est perdu.'
            }
          ]}
        />
        <p>
          Helvion est perdu aussi si personne ne saute, ou si un personnage coupe la corde.
        </p>

        <BookHeading>Perdu parmi les étoiles</BookHeading>
        <p>
          Posez les dés et racontez. Helvion s’éloigne lentement, et on voit encore bien son visage. Il tend la main vers la rambarde, puis il comprend qu’elle est trop loin. Alors il montre la plaque du doigt. Il veut que quelqu’un aille vérifier.
        </p>
        <p>
          La plaque a tenu. Le compas d’Helvion est resté accroché à la rambarde, et un personnage peut le garder.
        </p>
        <Autrement titre="Si un personnage descend à sa place">
          <p>
            Helvion refuse, regarde ses mains, puis accepte. Prévenez le joueur que son personnage risque sa vie. Un compagnon tient la corde, et tout se joue avec les mêmes jets.
          </p>
          <p>
            Si la corde casse et que personne ne le rattrape, Helvion plonge avec la dernière corde du bord. Elle ne peut remonter qu’une seule personne. Il la noue autour du personnage, qui revient avec une Blessure. Helvion se perd dans
            le Vide.
          </p>
        </Autrement>
        <Autrement titre="Si personne ne sort">
          <p>
            La plaque reste tordue et la Coque perd 1 point. On joue quand même la barre et le tissage. Helvion range la corde. On ne l’a
            jamais vu aussi soulagé.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La lune rouge à portée de main">
        <p>
          Secunda est derrière eux, et c’est Masser qui attire le navire maintenant. Offrez aux joueurs une dernière scène entre eux, dans la
          cabine de barre ou autour du hamac d’un blessé. Helvion dort enfin, assis contre la porte du cœur. S’il est
          mort, sa couverture est pliée dans un coin et personne n’ose la prendre.
        </p>
        <ALire>
          <p>
            La lune grandit pendant des heures. D’abord, vous voyez un croissant, puis un disque entier qui remplit la vitre. Bientôt, vous distinguez des collines, des cratères et une longue plaine de cendre rouge. Une petite tache noire court sur cette
            plaine et vient à votre rencontre. C’est l’ombre du navire.
          </p>
          <p>
            Votre poids revient d’un coup dans les genoux. Une gourde qui flottait depuis la veille tombe et roule
            jusqu’au mur. « Attachez-vous ! » crie quelqu’un. Vous cherchez une courroie à deux mains. Le sol monte.
          </p>
        </ALire>
        <p>Demandez à un joueur de lire la Coque à voix haute.</p>

        <BookHeading>Un lit de cendre</BookHeading>
        <p>
          <strong>Coque à 2 ou plus.</strong> Le navire touche le sol, rebondit deux fois au ralenti et glisse sur le
          ventre dans un grand nuage de cendre. Il s’arrête presque droit. Personne n’est blessé, et il pourra repartir
          s’il garde ces 2 points.
        </p>

        <BookHeading>Naufrage dans la plaine rouge</BookHeading>
        <p>
          <strong>Coque à 0 ou 1.</strong> Une plaque s’arrache, puis dix. Le navire laboure la plaine et se couche sur
          le flanc. Chacun perd 1d6 de Santé. Les cristaux sont intacts et l’air tient, mais il faudra réparer avant de
          rentrer.
        </p>
        <Autrement titre="Si le navire se pose loin du cratère">
          <p>
            C’est le cas si la barre a été ratée pendant la réparation, ou si les calculs d’Irius, au scénario 10, étaient faux ou n’ont pas été vérifiés. Si les deux sont arrivés, ne comptez l’erreur qu’une fois. Le groupe marchera plus longtemps et commencera
            le scénario 13 avec 5 crans d’air au lieu de 6.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier matin sur Masser">
        <p>
          Gardez un quart d’heure pour cette dernière scène, à l’intérieur du navire.
        </p>
        <ALire>
          <p>
            Le navire ne bouge plus. Le métal craque en refroidissant. Derrière la vitre, la cendre retombe si lentement
            qu’on dirait de la neige. Vous attendez encore une secousse, et elle ne vient pas.
          </p>
          <p>
            Quelqu’un détache sa courroie, et vous faites tous pareil. Vous vous comptez du regard. Dehors, la poussière
            s’éclaircit et laisse passer une lumière rousse. Vous voyez une plaine et, tout au bout, une grande crête de roche. Rien ne bouge.
          </p>
        </ALire>
        <p>
          Irius a posé la main à plat sur la vitre. Il attend ce moment depuis vingt ans. « On y est, dit-il. Pardon, je
          le dis surtout pour moi. »
        </p>
        <p>
          Il montre la crête. « C’est le bord du cratère. La machine est dessous, et l’entrée doit être de notre côté, au pied de la roche. Il faut la trouver, descendre, et réveiller la machine avec votre petit cristal. »
        </p>
        <p>
          « On a combien de temps ? » demande Aude. Irius compte sur ses doigts. « Chez nous, on verra encore un peu
          Masser cette nuit. Après, le colosse ne s’arrêtera plus. Ça nous laisse aujourd’hui et cette nuit. » Il
          referme son carnet. « Et là-dehors, je ne sais pas ce qu’il y a. Mes livres s’arrêtent ici. »
        </p>
        <Autrement titre="Si Lucan a été pris ou tué au scénario 11">
          <p>
            Le groupe a lu les papiers du saboteur et sait que l’archimage Vaelion a un navire, lui aussi. Silene le rappelle à tout le monde. « Il peut arriver ce soir
            ou dans une heure. Moi, je ne traînerais pas. » Les autres groupes découvriront ce navire au scénario 13.
          </p>
        </Autrement>
        <p>
          Laissez les personnages parler, puis Corvus tire la manche du plus proche. « Est-ce qu’on voit Nirn, d’ici ? »
          Aude a déjà le nez contre la vitre. « Elle est juste derrière nous. Il suffit de sortir. »
        </p>
        <p>
          Dans son coffret de plomb, le fragment s’est mis à vibrer tout seul. Demandez aux joueurs qui pose la main sur
          le levier de la passerelle, et arrêtez la séance là. Le scénario 13 commence quand la passerelle touche le
          sol. Vaelion a encore une dizaine d’heures de retard.
        </p>
      </BookSection>

      <BookSection title="Ce que la traversée a coûté">
        <p>
          Notez la Coque et cochez ce qui s’est passé à votre table. Chaque personnage gagne +1 dans une compétence
          qu’il a utilisée cette nuit, et encore +1 pour la fin de l’acte III.
        </p>
        <Bilan
          lignes={[
            { fait: 'Chaque personnage a une ancre.', change: 'Quand un allié la prononce, le -2 d’un Sang-froid raté disparaît. À la fin, un personnage devra peut-être oublier la sienne.', quand: 'Scénarios 13 à 15' },
            { fait: 'Le navire s’est posé avec 2 de Coque ou plus.', change: 'Il peut ramener tout le monde sur Nirn, tant qu’il garde ces 2 points.', quand: 'Scénario 15' },
            { fait: 'Le navire s’est écrasé.', change: 'Il ne repartira pas sans réparations, et elles prennent du temps.', quand: 'Scénarios 13 et 15' },
            { fait: 'Le navire s’est posé loin du cratère.', change: 'La réserve d’air commence à 5 crans au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La marque du kynreeve brûle toujours sur la porte.', change: 'Vaelion suit sa lueur. Le groupe a un tour de moins avant son arrivée.', quand: 'Scénario 14' },
            { fait: 'Un personnage a donné son nom au kynreeve.', change: 'Il doit un service à un Daedra, et l’officier viendra le réclamer chez lui.', quand: 'Épilogue du scénario 15' },
            { fait: 'Helvion est vivant.', change: 'Il répare le navire sans jet et aide à tourner les anneaux de la machine.', quand: 'Scénarios 13 à 15' },
            { fait: 'Helvion s’est perdu dans le Vide.', change: 'Le groupe garde son compas et tournera les anneaux sans lui. Réparer le navire demande un jet de Savoir (Dwemers) DD 14.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a répondu à Calara et à Silene.', change: 'Elles s’en souviendront quand il faudra garder ou détruire la machine.', quand: 'Scénario 15' },
            { fait: 'Le groupe sait que le dernier navire des Mananautes n’est jamais rentré.', change: 'Une femme attend ce navire depuis des siècles. Elle demandera de ses nouvelles.', quand: 'Scénario 13' },
            { fait: 'Un personnage a promis à Vedran de raconter le voyage.', change: 'La fille de Vedran lira son récit à côté de la version officielle.', quand: 'Épilogue du scénario 15' },
            { fait: 'Lucan n’a été démasqué qu’au décollage.', change: 'Il a disparu. On entendra parler de lui.', quand: 'Épilogue du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
