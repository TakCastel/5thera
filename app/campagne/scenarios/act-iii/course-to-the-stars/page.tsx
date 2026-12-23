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

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="L’essentiel">
        <p>
          Les personnages quittent Nirn, leur monde, à bord de l’Espoir de Cyrodiil, un vieux navire volant que leurs
          alliés ont remis en état au scénario 11. Ils vont sur Masser, la grande lune rouge, parce qu’une machine très
          ancienne y commande les lunes. Or le Numidium, le colosse de métal que les Hauts-Elfes du Thalmor ont lancé
          contre l’Empire, s’immobilise dès qu’on voit Masser dans le ciel. Commander cette lune est donc le seul moyen de
          l’arrêter pour de bon. La traversée dure une nuit, et toute la séance se passe pendant cette nuit-là.
        </p>
        <p>
          Trois dangers les attendent en route. Il faut d’abord décoller en pleine tempête. Des Daedra, les démons d’un
          monde voisin appelé l’Oblivion, montent ensuite à bord, parce que la pierre magique qui porte le navire chante
          et qu’ils l’ont entendue. Leur arrivée tord une plaque de la coque. Le navire dévie alors de sa route et
          quelqu’un doit sortir le réparer au bout d’une corde. Entre ces dangers, il y a de longues heures calmes où l’on
          parle, où l’on a peur et où l’on regarde dehors.
        </p>
        <p>
          Un rival suit la même route. L’archimage Vaelion Sul, qui a lancé le colosse,
          quitte Nirn la même nuit dans son propre navire, quelques heures après le groupe. Il va sur Masser pour prendre au
          groupe le fragment d’éthérium, la petite clé de cristal qui réveille la machine, et pour se servir de cette machine
          à sa place. On ne le verra pas pendant cette séance, mais certaines erreurs lui feront gagner du temps.
        </p>
        <p>
          Le navire atteindra la lune quoi qu’il arrive. Ce qui reste à décider, c’est dans quel état. Les joueurs devront
          choisir à chaque danger entre protéger le navire et protéger les gens qu’il transporte. S’ils laissent trop
          souffrir le navire, il s’écrasera à l’arrivée et il faudra le réparer avant de pouvoir rentrer. S’ils le
          protègent à tout prix, ils le paieront de leur sang, et peut-être de la vie d’un ami.
        </p>
      </BookSection>

      <BookSection title="Le soir où les deux lunes s’alignent">
        <p>
          On ne part pas pour Masser quand on veut. Le ciel de Nirn a deux lunes, la grande Masser, qui est rouge, et la
          petite Secunda, qui est blanche. Les personnages ont trouvé au scénario 6, dans la ruine de l’Airain creux, un
          journal écrit par les Dwemers, un peuple d’ingénieurs disparu depuis longtemps. Ce journal dit qu’il faut partir
          quand les deux lunes n’en font qu’une, et c’est ce qui arrive ce soir, car Secunda passe devant Masser. Elle
          attirera le navire pendant la première moitié du voyage, puis Masser prendra le relais. Les autres soirs, chaque
          lune tire de son côté et l’on se perd entre les deux.
        </p>
        <p>
          Il n’y aura pas de seconde chance. Le Numidium s’arrête chaque fois qu’on voit Masser dans le ciel, et ces
          arrêts sont tout ce qui protège encore l’Empire. Or la lune rouge n’est déjà plus qu’un mince croissant. Dans
          deux jours, ce sera la nouvelle lune et on ne la verra plus du tout. Le colosse marchera alors sans s’arrêter,
          bien avant que les deux lunes s’alignent de nouveau.
        </p>
        <p>
          Aucun vivant n’a jamais fait ce voyage. Les derniers à l’avoir réussi sont les Mananautes, les explorateurs que
          l’Empire envoyait autrefois vers les lunes, et ils sont morts depuis des siècles. Entre Nirn et Masser s’étend
          un espace noir et glacé que les savants appellent le Vide. L’Oblivion, le monde des Daedra, en est tout proche,
          et c’est pour cela que des Daedra pourront attaquer le navire en chemin.
        </p>

        <BookHeading>Les visages de l’équipage</BookHeading>
        <p>
          Six compagnons embarquent toujours avec les personnages. Le premier
          est <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier qui a construit le navire. C’est un
          homme massif et bougon de cinquante-cinq ans. Il a tué deux hommes autrefois en oubliant de vérifier une machine, et
          depuis il contrôle tout trois fois.
        </p>
        <p>
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> commande les mages du bord. Elle appartient au
          Synode, l’assemblée officielle des mages de l’Empire, et elle ajoute des règles de sécurité à tout ce qu’elle touche.
          Elle a emmené trois élèves. Aude a de bons yeux et ne tient pas en place. Tibère ne se plaint jamais, même quand il
          devrait. Corvus est le plus jeune, et c’est aussi celui qui a le plus peur.
        </p>
        <p>
          La sixième est <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures, l’assemblée
          de mages rivale du Synode. Calara et elle se détestaient. Elles ont conclu une trêve au scénario 10, quand Calara a compris ce qu’était le Numidium, et depuis elles ne se parlent que par l’intermédiaire d’Helvion.
        </p>
        <p>
          Deux autres personnes sont peut-être du voyage. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le savant
          qui a eu l’idée d’aller sur Masser, embarque s’il a survécu à l’accident du dernier essai, à la fin du scénario
          11. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, est là s’il s’est allié au
          groupe au scénario 8 et s’il l’est resté.
        </p>

        <BookHeading>Visite du navire</BookHeading>
        <p>
          Montrez le plan aux joueurs, car ils vont courir d’un bout à l’autre de ce navire. Il mesure une quarantaine de
          pas de long et il a deux niveaux. En haut se trouve le pont, à ciel ouvert et bordé d’une rambarde. À l’avant du
          pont, une petite cabine vitrée abrite la barre et la carte du ciel. Une écoutille à l’avant et une autre à
          l’arrière donnent chacune sur une échelle qui descend au niveau du bas.
        </p>
        <p>
          En bas, les couchettes sont à l’avant et la réserve à l’arrière. Entre les deux, un couloir appelé la coursive
          longe le flanc gauche. Il est si étroit que deux personnes ne peuvent pas s’y croiser. Au milieu de la coursive,
          une porte ouvre sur la chambre du cœur, et il n’y en a pas d’autre.
        </p>
        <p>
          Il y a deux pierres d’éthérium à bord, et il ne faut pas les confondre. L’éthérium est un cristal bleu et
          magique, qui émet un son que l’on appelle son chant. La grosse vient du port d’Anvil. Elle est installée dans la
          chambre du cœur et c’est elle qui fait voler le navire. Quand on parle d’allumer ou d’éteindre le cœur, il
          s’agit d’elle. La petite est le fragment de l’Airain creux, que le groupe a trouvé au scénario 6. C’est la clé qui mettra en marche la machine de la
          lune. Calara le gardait sur elle au bastion, et elle le rend ce soir au groupe. Il voyage dans un coffret de plomb, rangé dans la réserve ou porté par un personnage. Tant que le
          coffret est fermé, le plomb étouffe le son du cristal.
        </p>
      </BookSection>

      <BookSection title="Adieu à la terre ferme">
        <p>
          Commencez la séance dans la cale, l’immense cave creusée sous la cour du bastion, la forteresse que les joueurs ont choisie au scénario 8 et où leurs alliés ont remonté le navire. Les adieux du scénario 11 sont finis et tout le monde est monté à bord.
          Des ouvriers écartent les grands panneaux de bois qui servent de toit, et la pluie entre à flots. Helvion
          descend allumer le cœur.
        </p>
        <p>
          Annoncez alors la Coque, le chiffre qui mesure la solidité du navire. Elle était de 6 au début du chantier et
          chaque avarie, c’est-à-dire chaque défaut, lui a retiré 1 point. Certaines viennent d’un saboteur qui
          travaillait au chantier. Quand les joueurs n’avaient pas remarqué un de ses sabotages au scénario 11, vous aviez
          compté l’avarie en secret. Révélez maintenant ces avaries cachées. Chacune se découvre au moment où les machines
          s’allument. Une pince se met à vibrer autour de la pierre, l’aiguille de la carte du ciel reste de travers ou
          l’un des signes magiques de la coque s’éteint tout seul. Même avec tous ces défauts, la Coque vaut encore au
          moins 2.
        </p>
        <p>
          Si Irius est vivant, il s’installe près de la barre avec ses notes sur les genoux. S’il a été brûlé au dernier
          essai, ses mains se remettent à trembler avec le navire, et il les coince sous ses bras pour que cela ne se voie
          pas. S’il est mort, c’est Calara qui lit ses notes à voix haute pour le barreur. Elle bute sur son écriture et
          revient deux fois en arrière. Elle finit par dire qu’il aurait dû être là, puis elle reprend sa lecture un peu
          plus fort.
        </p>

        <BookHeading>Le traître resté à quai</BookHeading>
        <p>
          Au scénario 11, un employé du chantier abîmait des pièces du navire en secret pour le compte de l’ennemi. Jouez
          cette courte scène si le groupe ne l’a jamais démasqué. Chaque pièce arrivée au chantier avait son bon de
          contrôle, un papier signé par l’employé qui l’avait examinée. Helvion a gardé tous ces bons dans sa poche, parce
          qu’il garde tout. Il s’arrête devant une pièce qui a été abîmée, passe le pouce sur la cassure et comprend
          qu’elle est trop nette pour être un accident.
        </p>
        <p>
          « Cette pièce ne s’est pas cassée toute seule, dit-il. Quelqu’un l’a fait exprès. » Il sort les bons de sa poche
          et les compare. « Celle-ci, c’est Lucan Meroval qui l’a contrôlée. Celle-là aussi. Toutes celles qui ont cassé,
          c’est lui. Et dire qu’il me demandait des nouvelles de mon dos tous les matins. » Il regarde vers le haut, où
          l’on voit déjà le ciel. « On ne peut plus s’arrêter. Si on éteint le cœur maintenant, il ne se rallumera pas ce
          soir. »
        </p>
        <p>
          Lucan, l’employé si serviable du chantier, est resté à terre et il aura disparu avant qu’on puisse prévenir
          quelqu’un. Les joueurs le reverront dans l’épilogue du scénario 15. Pour l’instant, ils savent seulement que
          leur navire part abîmé et que l’ennemi l’a voulu.
        </p>

        <RuleBox title="Trois postes à tenir" label="Règle">
          <p>
            Deux fois dans la nuit, au décollage puis après l’attaque, il faut manœuvrer le navire dans un moment
            difficile. Trois postes doivent alors être tenus en même temps, chacun par une personne différente. À la
            barre, on dirige le navire avec Savoir (ciel et étoiles) ou Perception. Au tissage, dans la chambre du cœur,
            on aide les mages à maintenir le sort qui porte le navire, avec Altération ou Sang-froid. Sur le pont, on
            s’occupe des cordes et des écoutilles, avec Athlétisme.
          </p>
          <p>
            S’il n’y a pas assez de personnages, un allié tient le poste qui reste et réussit sur 11 ou plus au d20. S’il
            y en a trop, chaque personnage libre peut aider un poste et lui donner +2.
          </p>
          <p>
            La réussite avec un prix ne s’applique pas ici. Quand un poste est raté, de peu ou de beaucoup, la Coque perd
            1 point. Le joueur peut éviter cette perte en décidant que son personnage se met en danger pour protéger le
            navire. Il perd alors 1d6 de Santé et la Coque reste intacte. Donnez-lui ce choix à chaque fois, car tout le
            scénario repose sur lui.
          </p>
          <p>
            La Coque ne descend jamais sous 0. À 0, le navire continue sa route, mais il s’écrasera sur la lune. Tout ce qui devrait encore l’abîmer blesse alors quelqu’un. Celui qui a raté son poste, ou celui qui se trouve le plus près du choc, perd 1d6 de Santé. Il faut au moins 2 de Coque pour se
            poser sans casse.
          </p>
        </RuleBox>

        <BookHeading>Envol au cœur de l’orage</BookHeading>
        <p>
          La première manœuvre est le décollage, et les trois postes ont un problème en même temps. À la barre, il faut
          faire monter le navire hors de la cale sans heurter les bords, alors que le vent le pousse. Au tissage, l’un des
          signes magiques qui protègent le cœur se met à clignoter et les mages perdent le rythme. Sur le pont, une amarre
          casse et fouette l’air, pendant que l’écoutille arrière refuse de se fermer et que l’eau coule dans la réserve.
        </p>
        <p>
          Les trois tests sont à DD 13. Au scénario 10, un personnage a peut-être vérifié les calculs d’Irius. S’il avait
          réussi, le cap est plus facile à trouver et la personne qui tient la barre pour ce décollage gagne +2.
        </p>

        <BookHeading>Les archers dans la tempête</BookHeading>
        <p>
          Regardez l’horloge du scénario 11, celle qui mesurait l’approche de l’armée des Hauts-Elfes. Si elle est pleine,
          cette armée est arrivée au bastion avant le départ et ses archers tirent sur le navire dès qu’il sort de la
          cale. Selon le bastion que les joueurs ont choisi, ils sont postés sur une hauteur, sur la rive ou dans des
          barques. Le test du pont passe à DD 15, en plus de l’avarie que l’horloge pleine a déjà coûtée.
        </p>
        <p>
          Il n’y a aucun archer si l’horloge n’est pas pleine. Il n’y en a pas non plus si le groupe a fait attaquer
          Alinor, la capitale ennemie, au scénario 10, parce que cette armée est restée là-bas pour la défendre. Dans les
          deux cas, le navire part seulement sous la pluie, et les ouvriers du chantier agitent leurs bonnets jusqu’à ce
          qu’on ne les voie plus.
        </p>
      </BookSection>

      <BookSection title="Tout un pays par-dessus la rambarde">
        <p>
          Le navire traverse les nuages et sort de la tempête. C’est la première fois de la soirée que personne n’a rien à
          faire. Faites monter tout le monde sur le pont et prenez votre temps, parce que les personnages sont en train de
          voir leur monde entier d’un seul regard, peut-être pour la dernière fois.
        </p>
        <ALire>
          <p>
            Pendant un long moment, vous n’entendez que la pluie et la coque qui tremble sous vos pieds. Puis les
            secousses s’espacent, le bruit de la tempête s’éloigne sous le plancher, et le navire sort des nuages. Il fait
            beau, là-haut, et le soleil se couche. Droit devant vous, la grande lune rouge n’est plus qu’un mince croissant, mais vous devinez le reste de son disque, d’un rouge très sombre. La petite lune blanche est posée au milieu, et l’on dirait un œil qui vous regarde venir.
          </p>
          <p>
            Vous vous penchez par-dessus la rambarde. L’orage ne couvrait qu’un coin du pays, et vous découvrez tout le
            reste en dessous de vous. Vous voyez la Cité impériale au milieu de son lac, grande comme une pièce de
            monnaie, et les fumées de la guerre qui penchent toutes du même côté. Dans la plaine, une tache couleur de
            laiton brille au soleil sans bouger. Un nuage passe au-dessus d’elle et vous la cache un moment. Quand il
            s’éloigne, la tache est de nouveau immobile, mais elle se trouve plus près de la ville qu’avant.
          </p>
        </ALire>
        <p>
          Cette tache est le Numidium, et les joueurs viennent de voir toute la guerre en une minute. Quand le ciel est
          dégagé, on voit Masser depuis la plaine et le colosse s’arrête. Dès qu’un nuage la cache, il recommence à
          marcher vers la Cité impériale. Laissez-les le comprendre. S’ils ne disent rien, Calara compte à voix basse le
          temps que dure le nuage, puis elle fait remarquer que dans deux jours il n’y aura plus de lune du tout.
        </p>
        <p>
          Si le groupe a démasqué Lucan Meroval, le saboteur du chantier, et l’a fait parler au scénario 11, rappelez
          aussi ce qu’il croyait. Il était persuadé que le colosse suivrait le navire dans le ciel et laisserait les
          villes tranquilles. Les joueurs voient maintenant qu’il s’était trompé, puisque le géant continue vers la ville
          sans même lever la tête.
        </p>

        <BookHeading>Un dernier regard vers la maison</BookHeading>
        <p>
          Corvus, le plus jeune des mages, montre une vallée du doigt. « Ma mère a une auberge par là, dit-il. Je lui ai
          écrit que j’étais en stage. » Il se penche encore un peu. « Vous croyez qu’elle a pu nous voir passer ? »
        </p>
        <p>
          Demandez alors à chaque joueur quel lieu ou quelle personne son personnage cherche des yeux en bas. Ce peut être
          sa maison, un ancien amour, le village de Puits-Maigre ou la sergente Dalia, qui garde la porte du bastion
          jusqu’à leur retour. Notez chaque réponse sur la feuille du personnage. C’est son ancre, c’est-à-dire ce qui le
          rattache à la maison.
        </p>
        <p>
          L’ancre sert à retrouver son calme. Quand un personnage rate un test de Sang-froid, il subit -2 à tous ses jets
          jusqu’à ce qu’un allié prenne une action pour le réconforter. À partir de ce soir, il suffit qu’un allié
          prononce son ancre à voix haute, et le malus disparaît sans dépenser d’action. Les joueurs s’en serviront
          jusqu’à la fin de la campagne. Au scénario 15, l’un des prix à payer pourrait être d’oublier cette ancre, mais
          n’en dites rien pour le moment.
        </p>
      </BookSection>

      <BookSection title="Veillée dans le Vide">
        <p>
          Après le coucher du soleil, l’air s’arrête. Le navire entre dans le Vide et rien ne se passera pendant plusieurs
          heures. N’abrégez pas ce calme. C’est ici que les joueurs vont s’attacher à l’équipage, et quand les Daedra
          attaqueront plus tard dans la nuit, ils auront peur pour des gens qu’ils connaissent. Chacun peut souffler et
          regagne 1d6 de Santé et 2 de Magie.
        </p>
        <ALire>
          <p>
            Le vent est tombé, et vous mettez un moment à comprendre qu’il ne reviendra pas. Les plaques de verre dressées
            le long de la rambarde se sont éclairées une à une. Elles retiennent l’air autour du navire, à un pas ou deux
            de la coque, et plus loin il n’y a rien à respirer. Vous regardez par-dessus la rambarde et vous voyez des
            étoiles plus bas que vos pieds.
          </p>
          <p>
            Vous ne pesez presque plus. Tibère, l’un des jeunes mages, a mal rebouché sa gourde, et une goutte d’eau
            grosse comme une noix flotte devant son nez. Il n’ose plus respirer. Derrière lui, Nirn est devenue ronde.
            Elle tient tout entière dans le ciel, bleue d’un côté et noire de l’autre, et dans la partie noire vous
            distinguez les lumières de quelques villes.
          </p>
        </ALire>
        <p>
          Les plaques dont parle ce texte sont le verre de garde rapporté du Marais noir au scénario 11. Si le groupe n’en a
          rapporté aucune, ce sont celles que Calara a coulées avec les vitres de sa serre. Elles sont troubles et pleines de
          bulles, mais l’air suffira pour la traversée.
        </p>
        <p>
          Voir son monde entier flotter dans le noir donne le vertige à n’importe qui. Tout le monde fait un test de
          Sang-froid DD 12. Celui qui échoue s’agrippe au premier objet venu, n’arrive plus à le lâcher et subit le malus
          de -2. C’est l’occasion pour un compagnon de prononcer son ancre et de découvrir comment cela marche. Celui qui
          réussit apprend à se repérer dans ce ciel nouveau, et il aura +2 s’il tient la barre plus tard dans la nuit.
        </p>
        <p>
          On mange ensuite dans la coursive, assis le long du mur, avec les genoux qui touchent la cloison d’en face. Il
          faut se lever et reculer jusqu’à la réserve chaque fois que quelqu’un veut passer. Insistez sur cette gêne,
          parce qu’on se battra bientôt au même endroit. Les conversations qui suivent peuvent se jouer dans l’ordre que
          vous voulez, à condition de finir par l’aveu d’Helvion. L’artificier y explique pourquoi des créatures risquent
          de venir, et l’attaque est la scène suivante.
        </p>

        <BookHeading>Le dernier navire des Mananautes</BookHeading>
        <p>
          Quelqu’un finira par demander ce qui est arrivé aux Mananautes, les explorateurs de l’Empire qui ont fait ce
          voyage avant eux. Irius connaît toutes leurs archives et ne sait pas mentir. S’il est mort, Calara lit la
          réponse dans ses notes.
        </p>
        <p>
          « Au début, les Mananautes allaient sur Masser et en revenaient sans histoire, dit-il. Ils faisaient deux
          voyages par an, parfois trois. On a gardé leurs carnets, et ils s’y plaignent surtout de la nourriture. » Il
          tourne son morceau de pain entre ses doigts. « Et puis un jour, plus aucun navire n’est arrivé de Masser.
          Personne n’a raconté de naufrage ni laissé la moindre lettre. J’ai cherché une explication pendant vingt ans et
          je n’ai rien trouvé. »
        </p>
        <p>
          Corvus demande si les derniers sont restés là-haut. Irius répond qu’il aimerait bien le savoir, et qu’il
          l’aurait dit avant de partir s’il avait su. Retenez cette conversation. Au scénario 13, une femme demandera aux
          personnages des nouvelles de ce navire disparu, et ils devront décider s’ils lui disent ce qu’Irius leur a
          appris cette nuit.
        </p>

        <BookHeading>Querelle dans la coursive</BookHeading>
        <p>
          Calara et Silene, la magistère et l’espionne, ont promis de ne pas se disputer pendant le voyage. Elles
          s’adressent donc à Helvion, qui est assis entre elles et qui voudrait manger.
        </p>
        <p>
          « Dites à la magistère que ses gamins devraient dormir, fait Silene. Le petit pique du nez dans sa soupe. »
        </p>
        <p>« Dites à cette dame que mes élèves ont un tableau de garde, répond Calara, et que je l’ai fait moi-même. »</p>
        <p>
          « Elle vous entend, grogne Helvion. Vous vous entendez très bien toutes les deux, le couloir fait un pas de
          large. »
        </p>
        <p>
          La vraie dispute arrive juste après, et elle concerne les personnages. La machine de Masser commande les lunes,
          et celui qui la possède peut changer le monde entier. Il faudra bien décider de son sort quand elle aura servi à
          arrêter le colosse. Calara veut la garder pour l’étudier, parce que personne ne saurait en reconstruire une
          pareille. C’est justement ce qui effraie Silene, et elle veut que personne ne rapporte les plans de la machine
          sur Nirn. Si elles l’ont déjà dit au conseil du scénario 10, elles demandent au groupe s’il a réfléchi. Sinon,
          il l’apprend maintenant.
        </p>
        <p>
          Les personnages peuvent donner raison à l’une, promettre quelque chose aux deux ou répondre qu’ils décideront
          sur place. Notez leurs mots exacts avec ceux du scénario 10. Ils devront vraiment choisir entre garder la
          machine et la détruire au scénario 15, et les deux femmes s’en souviendront.
        </p>

        <BookHeading>La promesse demandée par Vedran</BookHeading>
        <p>
          Si Vedran est à bord, il attend que les autres se taisent. L’envoyé des Elfes noirs a gardé son manteau et il se
          tient droit, même assis par terre. Il demande si l’un des personnages voudra bien écrire ce voyage un jour, avec
          les erreurs et les morts.
        </p>
        <p>
          « Chez moi, ce sont les anciens qui font écrire l’histoire, dit-il. Ils feront noter que tout était prévu depuis
          le début, comme ils l’ont toujours fait. J’ai une fille qui lira leur version, et j’aimerais qu’elle puisse lire
          aussi la vraie. » Si un personnage accepte, notez son nom. Vous tiendrez là une belle scène d’épilogue, surtout
          si Vedran ne revient pas de la lune.
        </p>

        <BookHeading>L’aveu d’Helvion</BookHeading>
        <p>
          Quand il ne reste plus que des miettes, Helvion s’éclaircit la voix. Il cache quelque chose depuis des semaines,
          et le bruit qui vient de la chambre du cœur ne lui permet plus de se taire. En quittant l’air de Nirn, il a
          fallu donner plus de force à la grosse pierre qui porte le navire. Depuis, elle chante de plus en plus fort.
        </p>
        <p>
          « Le journal des Dwemers, celui qui nous a donné la date du départ, a des notes dans les marges, dit-il. Ce sont
          des avertissements, et j’en ai compté onze. J’ai demandé aux traducteurs de ne traduire que le texte, et les
          notes, je les ai gardées pour moi. »
        </p>
        <p>« Des avertissements sur quoi ? » demande Calara, qui a posé son pain.</p>
        <p>
          « Sur la grosse pierre, celle qui nous porte. Quand elle chante, ça s’entend de loin dans le Vide, et il y a des
          choses qui viennent voir. Le journal parle de grands navires, et je me suis dit que le nôtre était trop petit
          pour qu’on l’entende. Mais je n’ai pas vérifié. Si j’avais vérifié, j’aurais dû vous le dire, et on ne serait
          pas partis. »
        </p>
        <p>« Vous auriez dû nous le dire avant le départ et nous laisser choisir », répond Calara.</p>
        <p>« Oui, magistère. »</p>
        <p>
          Laissez les joueurs lui répondre. Ils ont le droit de lui en vouloir, et il ne cherchera pas d’excuse. Ils
          demanderont peut-être qu’on fasse taire la pierre. C’est impossible, car le navire ralentirait et manquerait
          l’alignement des lunes.
        </p>
        <p>
          Ils peuvent en revanche se préparer à recevoir ces visiteurs. S’ils organisent un tour de garde sur le pont ou
          s’attachent à la rambarde avec des cordes, ils ne seront pas surpris tout à l’heure. Au début du combat, le test
          de Perception qui décide qui agit avant l’ennemi se fera à DD 12. S’ils retournent se coucher sans rien prévoir,
          ce sera une embuscade et le DD sera de 15.
        </p>
      </BookSection>

      <BookSection title="L’étoile qui s’ouvrit en deux">
        <p>
          Les notes des Dwemers disaient vrai. Le chant de la pierre a traversé le Vide, et il est arrivé aux oreilles de
          Mehrunes Dagon, le prince daedra de la destruction. Il envoie un officier marquer ce navire pour pouvoir le
          retrouver un jour. Ces Daedra ne travaillent pas pour le Thalmor. Ils viennent seulement parce que le navire a
          fait du bruit en passant devant chez eux.
        </p>
        <p>
          Peu de temps après l’aveu d’Helvion, Aude, la jeune mage aux bons yeux, est la première à voir une étoile
          grossir derrière le navire. Elle a le temps d’appeler les autres. L’étoile se fend alors en deux avec une
          secousse qui jette tout le monde contre la rambarde. C’est une déchirure, un trou ouvert sur l’Oblivion, et une
          lumière rouge en sort. Retenez cette secousse, car elle vient de tordre une plaque de la coque. On ne s’en
          apercevra qu’après la bataille.
        </p>
        <p>
          Des centaines de diablotins tombent de la déchirure. Ces petites créatures ailées piaillent et se bousculent, et
          l’on en rirait presque si elles ne se jetaient pas sur le navire pour le ronger. Elles se battent en groupes
          qu’on appelle des nuées, et chaque nuée se joue comme un seul adversaire.
        </p>
        <RuleBox title="L’attaque tour après tour" label="Règle">
          <p>
            Au premier tour, comptez une nuée pour deux personnages, en arrondissant au-dessus. Trois personnages en
            affrontent donc deux. À la fin de chaque tour, s’il reste au moins une nuée sur le navire, la Coque perd 1
            point.
          </p>
          <p>
            Au deuxième tour, un officier daedra, le kynreeve, se pose à l’arrière du pont. Si personne n’a défendu la
            chambre du cœur jusque-là, un mage tombe à la fin de ce tour.
          </p>
          <p>
            Au troisième tour, une nuée de plus arrive par la déchirure, sauf si le groupe a déjà vaincu ou repoussé
            l’officier et que le passage s’est refermé. Le kynreeve atteint la porte de la chambre du cœur si on ne l’a
            pas retenu. Il lui faut encore tout le quatrième tour pour y graver sa marque, puis il s’en va.
          </p>
        </RuleBox>
        <p>
          Les diablotins attaquent à deux endroits à la fois, dehors sur le pont et en bas dans la coursive. Annoncez-le
          tout de suite et demandez qui va où, car le groupe ne peut pas être partout. Les alliés font ce qu’ils peuvent
          autour des personnages. Quand Silene ou Vedran sont à côté de l’un d’eux, ils peuvent l’aider une fois et lui
          donner +2.
        </p>

        <BookHeading>Bataille sur le pont</BookHeading>
        <p>
          Dehors, les diablotins arrachent les signes magiques de la coque avec les dents. C’est l’endroit où l’on a le
          plus de place pour les combattre. Le danger vient du bord. Un personnage qui manque de 5 points ou plus un test
          d’Athlétisme, par exemple en esquivant une attaque, bascule par-dessus la rambarde et flotte hors de l’air. S’il
          s’est attaché, il revient seul en tirant sur sa corde et perd seulement son action suivante. Sinon, un compagnon
          doit dépenser une action pour lui lancer une corde. Tant que personne ne le fait, il perd 1d6 de Santé par tour.
        </p>

        <BookHeading>Les mages derrière la porte</BookHeading>
        <p>
          En bas, d’autres diablotins remontent la coursive vers la chambre du cœur. Dès l’alerte, Calara et ses élèves
          ont couru s’y asseoir en cercle autour de la grosse pierre, et ils maintiennent le sort qui porte le navire. Ils
          ne peuvent pas se lever pour se défendre. Comme le couloir est très étroit, un seul personnage suffit à barrer
          le passage.
        </p>
        <p>
          Si personne n’est descendu les défendre à la fin du deuxième tour, Tibère, l’un des trois élèves, s’écroule,
          couvert de morsures. Il survivra, mais il ne tissera plus cette nuit. Avec un mage en moins, le test de tissage
          de la prochaine manœuvre aura un DD augmenté de 2.
        </p>

        <BookHeading>Un cristal pour les attirer tous</BookHeading>
        <p>
          Il existe un moyen d’épargner le navire. Ces bêtes sont attirées par le son de l’éthérium, et le fragment de
          l’Airain creux, la petite pierre qui servira de clé sur la lune, chante plus clair que la grosse. Si un
          personnage le sort de son coffret de plomb, toutes les nuées abandonnent la coque et les mages pour se jeter sur
          lui. La Coque ne perd plus de points tant qu’il garde le cristal à la main.
        </p>
        <p>
          C’est très courageux et cela fait mal, puisqu’il doit éviter les attaques de toutes les nuées à la fois. De
          plus, le kynreeve, l’officier daedra qui arrive au deuxième tour, le remarque. S’il faut se battre, c’est lui
          que l’officier frappera en premier. Il ne cherchera pas à lui voler le fragment, car il a seulement reçu l’ordre
          de marquer le navire.
        </p>

        <BookHeading>L’officier en armure noire</BookHeading>
        <p>
          Au deuxième tour, la déchirure s’élargit et un Drémora en descend. Les Drémoras sont les soldats de l’Oblivion,
          et celui-ci a le grade de kynreeve, c’est-à-dire d’officier. Il est très grand, il porte une armure noire et il
          marche dans le Vide aussi tranquillement que dans un escalier. Il s’arrête sur le pont et cherche qui commande,
          parce qu’il veut que sa visite soit annoncée dans les règles.
        </p>
        <p>
          « Vous traversez le domaine de mon maître, Mehrunes Dagon, dit-il. Il a entendu votre pierre. Je viens marquer
          la porte de la pièce où elle brûle, pour qu’il sache où vous retrouver. Ceux qui ne me barrent pas la route ne
          seront pas touchés. »
        </p>
        <p>
          Il dit la vérité. Il passe par l’écoutille arrière, traverse la réserve et suit la coursive jusqu’à la porte de
          la chambre du cœur, sans regarder ceux qui s’écartent. Les joueurs ont plusieurs façons de lui répondre.
        </p>
        <p>
          Ils peuvent lui barrer la route à plusieurs. C’est le choix le plus dur, car il est plus fort que chacun d’eux.
          Le meilleur endroit est la coursive. Un personnage l’arrête de face, pendant qu’un autre descend derrière lui
          par la réserve et l’attaque dans le dos. S’il tombe à 0 de Santé, son corps se défait en fumée, la déchirure se
          referme et il ne reste plus que les diablotins à chasser.
        </p>
        <p>
          Un personnage peut aussi le défier seul, à voix haute. L’honneur des Drémoras lui interdit de refuser. Il se bat
          contre ce personnage là où il se trouve et ne s’occupe plus de rien d’autre. Le duel fait donc gagner du temps à
          tout le monde. Il s’arrête si le personnage tombe, s’il abandonne ou si un compagnon s’en mêle, et l’officier
          reprend alors son chemin.
        </p>
        <p>
          Deux personnages peuvent enfin essayer de le rejeter dans la déchirure, tant qu’il est encore sur le pont. L’un
          lui passe une corde autour du corps et l’autre pousse. C’est un test d’Athlétisme DD 16. S’il réussit, le
          passage se referme derrière l’officier et les diablotins restés à bord se battent sans chef.
        </p>

        <BookHeading>Le marché du Drémora</BookHeading>
        <p>
          On peut également négocier. Dagon veut seulement pouvoir retrouver ces voyageurs un jour. Son officier accepte
          donc de repartir sans rien graver si l’un d’eux lui donne quelque chose qui vaut autant. « Que l’un de vous me
          donne son nom entier, dit-il, et qu’il me le donne librement. Mon maître saura vous retrouver avec cela. »
        </p>
        <p>
          Prévenez le joueur avant qu’il réponde. Donner son nom à un Daedra, c’est lui devoir un service, et il viendra
          le réclamer un jour. Si le personnage accepte quand même, le kynreeve répète le nom une fois, rappelle ses
          diablotins et remonte dans la déchirure. Le combat est fini. Il tiendra parole, et dans l’épilogue du scénario
          15, il viendra frapper à la porte de celui qui a parlé.
        </p>

        <BookHeading>La marque sur la porte</BookHeading>
        <p>
          Si personne ne l’a arrêté, le kynreeve grave sur la porte de la chambre du cœur un glyphe, un signe magique qui
          rougeoie comme une braise. Il salue ensuite les personnages, rappelle ses diablotins et s’en va. C’est aussi ce
          qui se passe si tout le groupe est tombé pendant le combat. Les mages relèvent alors les blessés, et l’on compte
          les Blessures selon la règle habituelle.
        </p>
        <p>
          On peut effacer le glyphe après la bataille, avec un test d’Altération ou de Savoir (Daedra) DD 15. Chaque essai
          coûte au personnage 3 de Magie ou 1d6 de Santé, à son choix, et chacun ne peut essayer qu’une fois.
        </p>
        <p>
          Si le glyphe reste sur la porte, dites aux joueurs que sa lueur traverse la coque et qu’elle doit se voir de
          très loin. Les Daedra ne sont pas pressés et ne reviendront pas pendant la campagne. Mais Vaelion Sul,
          l’archimage du Thalmor qui a fait construire le colosse, part lui aussi pour Masser cette nuit, quelques heures
          après eux, dans son propre navire. Il verra la marque et n’aura plus qu’à la suivre. Il arrivera un tour plus
          tôt au combat du scénario 14.
        </p>
      </BookSection>

      <BookSection title="Helvion au bout de la corde">
        <p>
          La déchirure s’est refermée. On ramasse des bouts d’ailes dans les coins et l’on bande les plaies, ce qui permet
          à chacun de souffler et de regagner 1d6 de Santé et 2 de Magie. Si Tibère a été blessé, c’est Silene qui le
          porte jusqu’à son hamac, et Calara lui dit merci sans passer par Helvion.
        </p>
        <p>
          Puis Calara regarde la carte du ciel et s’aperçoit que Masser n’est plus en face du navire. Au début de
          l’attaque, quand la déchirure s’est ouverte, la secousse a tordu une plaque de métal sur le flanc droit de la
          coque. Chaque plaque porte un signe magique qui pousse le navire vers l’avant. Celle-ci pousse maintenant de
          travers, et l’Espoir s’écarte un peu plus de sa route à chaque minute.
        </p>
        <p>
          Il faut agir tout de suite. Dans moins d’une heure, le navire dépassera la petite lune, Secunda, qui l’attirait
          depuis le départ. Il doit alors pointer droit vers Masser pour qu’elle l’attire à son tour. Il faut donc
          redresser la plaque à la main, de l’extérieur, pendant que les autres corrigent la direction. C’est la seconde
          manœuvre de la nuit.
        </p>
        <p>
          Quand les personnages arrivent sur le pont, Helvion a déjà une corde autour de la taille et il essaie de faire
          un nœud. C’est lui qui a construit ce navire et il a peur que quelqu’un meure à cause de son travail, comme les
          deux hommes qu’il a tués autrefois en oubliant de vérifier une machine.
        </p>
        <p>
          « La plaque tordue, c’est la septième en partant de l’arrière, dit-il avant qu’on lui pose la question. C’est
          moi qui l’ai posée. Il faut la resserrer de trois tours de clé, et surtout ne pas en faire un quatrième. » Ses
          doigts tremblent et le nœud ne vient pas. « Si je tire deux coups sur la corde, vous me ramenez. Si je tire
          trois coups, vous coupez, parce que ça veut dire que je tombe et que je vais vous entraîner avec moi. »
        </p>
        <p>« Personne ne coupera rien, répond Calara. Montrez-moi ce nœud, il est mal fait. »</p>
        <p>
          Elle le refait elle-même et tire dessus deux fois. Il la remercie, il enjambe la rambarde et il descend le long
          de la coque, dans la mince couche d’air que retiennent les plaques de verre. S’il s’écarte de deux pas, il
          n’aura plus rien à respirer.
        </p>

        <BookHeading>Réparation au-dessus du Vide</BookHeading>
        <p>
          Les trois postes sont à tenir, comme au décollage, sauf que la personne de garde sur le pont tient cette fois la
          corde d’Helvion. Jouez d’abord la corde, avec un test d’Athlétisme ou de Survie DD 14. S’il est réussi, Helvion
          donne ses trois tours de clé et la plaque se remet en place. Il tire deux coups et on le remonte, tout pâle. Il
          demande aussitôt que quelqu’un aille vérifier derrière lui.
        </p>
        <p>
          Jouez ensuite les deux autres postes. Le tissage est à DD 14, ou à DD 16 si un mage a été blessé pendant
          l’attaque. La barre est à DD 14, ou à DD 16 si la carte du ciel s’est déchirée dans la bibliothèque du scénario
          11. Celui qui a réussi son Sang-froid devant le Vide a +2 s’il tient la barre. Si ce test de barre est raté, le
          navire se posera loin du cratère où se trouve la machine, en plus du prix habituel d’un poste raté.
        </p>

        <BookHeading>La corde qui s’use</BookHeading>
        <p>
          Si le test de la corde est raté, même de peu, la botte d’Helvion glisse et la corde file entre les mains du
          personnage. Il la rattrape de justesse, mais elle frotte maintenant contre le bord de la coque et elle commence
          à céder. En bas, Helvion fait signe qu’il a presque fini. Expliquez les deux possibilités au joueur et
          demandez-lui de décider tout de suite. Ce choix remplace le prix habituel d’un poste raté.
        </p>
        <p>
          Il peut remonter Helvion immédiatement. L’artificier est sauvé et il proteste pendant toute la remontée. La
          plaque reste tordue, les autres compenseront à la barre, et la Coque perd 1 point.
        </p>
        <p>
          Il peut aussi le laisser finir. La plaque est redressée et la Coque ne perd rien, mais la corde casse au
          troisième tour de clé. Un personnage peut alors sauter pour rattraper Helvion, à condition d’être lui-même
          attaché, avec un test d’Athlétisme DD 15. S’il réussit, on les ramène tous les deux. S’il rate de 1 à 4 points, il rattrape quand même Helvion, mais il heurte
          la coque et perd 1d6 de Santé. S’il rate de plus, on ramène seulement le sauteur, à bout de souffle et avec une
          Blessure.
        </p>
        <p>
          Helvion est perdu lui aussi si personne n’ose sauter. Il l’est encore si les joueurs coupent la corde, comme il le
          leur avait demandé. Personne ne peut alors le rattraper, et ils sauront que c’est leur main qui l’a lâché.
        </p>

        <BookHeading>Perdu parmi les étoiles</BookHeading>
        <p>
          Quand Helvion est perdu, prenez le temps de raconter ce moment, et que personne ne lance de dé pendant que vous
          parlez. Il s’éloigne lentement, assez pour qu’on voie son visage. Il tend d’abord la main vers la rambarde. Puis
          il comprend qu’on ne pourra plus l’atteindre, et sa main change de direction. Il montre la plaque qu’il vient de
          réparer, parce qu’il veut qu’on aille voir si elle tient.
        </p>
        <p>
          La réparation a tenu. Le compas de mesure d’Helvion est resté accroché à la rambarde, et celui qui le prend peut
          le garder. Helvion devait aider le groupe à tourner les anneaux de la machine au scénario 14, puis réparer le
          navire au scénario 15. Il faudra faire les deux sans lui.
        </p>

        <BookHeading>Un autre volontaire</BookHeading>
        <p>
          Un joueur proposera peut-être que son personnage descende à la place d’Helvion. L’artificier refuse, puis il
          regarde ses mains qui tremblent et il accepte. Il explique la réparation et tient lui-même la lanterne. Un autre
          personnage tient la corde et vous jouez la scène de la même façon, avec les mêmes tests.
        </p>
        <p>
          Dites franchement au volontaire qu’il risque sa vie. Si la corde casse, un compagnon attaché peut sauter pour le rattraper, avec le même test que plus haut. Si personne n’y arrive, Helvion plonge à son tour, attaché à la dernière corde du bord. Il rattrape le personnage, mais la
          corde est trop usée pour les ramener tous les deux. Il la défait de sa taille et la noue autour de lui. Le
          personnage revient avec une Blessure et l’artificier se perd dans le Vide.
        </p>
        <p>
          Si le groupe interdit au contraire à quiconque de sortir, la plaque reste tordue et la Coque perd 1 point, comme
          si l’on avait remonté Helvion trop tôt. Il faut quand même tenir la barre et le tissage. Helvion range la corde
          sans discuter, et c’est la seule fois du voyage où on le verra soulagé, puisque personne ne risquera sa vie pour
          son navire.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Faire décoller l’Espoir de Cyrodiil',
            competence: 'Barre : Savoir (ciel et étoiles) ou Perception. Tissage : Altération ou Sang-froid. Pont : Athlétisme',
            dd: '13 (pont à 15 sous les flèches)',
            reussite: 'Quand les trois postes sont tenus, le navire sort de la cale sans une égratignure.',
            echec: 'Pour chaque poste raté, la Coque perd 1 point ou celui qui le tenait perd 1d6 de Santé.'
          },
          {
            situation: 'Garder son calme devant le Vide',
            competence: 'Sang-froid',
            dd: 12,
            reussite: 'Le personnage regarde longtemps les étoiles et apprend à s’y repérer. Il gagne +2 s’il tient la barre pendant la seconde manœuvre.',
            echec: 'Il subit -2 à tous ses jets jusqu’à ce qu’un allié prononce son ancre.'
          },
          {
            situation: 'Rejeter le kynreeve dans la déchirure',
            competence: 'Athlétisme, avec l’aide d’un second personnage',
            dd: 16,
            reussite: 'Il bascule dans la déchirure, qui se referme derrière lui. Il n’a rien gravé.',
            echec: 'Il attrape le poignet de celui qui le poussait et lui inflige 1d10 dégâts, puis il reprend sa route au pas de course. Il atteindra la porte un tour plus tôt.'
          },
          {
            situation: 'Effacer le glyphe après la bataille',
            competence: 'Altération ou Savoir (Daedra)',
            dd: 15,
            reussite: 'La marque s’éteint et l’archimage Vaelion Sul ne pourra pas la suivre. L’essai coûte 3 de Magie ou 1d6 de Santé.',
            echec: 'La marque brûle toujours et l’essai coûte le même prix. Un autre personnage peut essayer à son tour.'
          },
          {
            situation: 'Tenir la corde d’Helvion',
            competence: 'Athlétisme ou Survie',
            dd: 14,
            reussite: 'La plaque est redressée et l’artificier remonte sain et sauf.',
            echec: 'La corde glisse et commence à s’user. Il faut choisir entre remonter Helvion et le laisser finir la réparation.'
          },
          {
            situation: 'Sauter pour rattraper Helvion quand la corde a cassé',
            competence: 'Athlétisme, en étant soi-même attaché',
            dd: 15,
            reussite: 'On les ramène tous les deux sur le pont.',
            echec: 'Raté de 1 à 4 points, on les ramène tous les deux, mais le sauteur perd 1d6 de Santé. Raté de plus, on ramène le sauteur avec une Blessure, et Helvion se perd dans le Vide.'
          },
          {
            situation: 'Aider les mages pendant la seconde manœuvre',
            competence: 'Altération ou Sang-froid',
            dd: '14 (16 si un mage est blessé)',
            reussite: 'Le sort tient bon pendant que le navire tourne.',
            echec: 'La Coque perd 1 point ou celui qui tenait le poste perd 1d6 de Santé.'
          },
          {
            situation: 'Remettre le navire en direction de Masser',
            competence: 'Savoir (ciel et étoiles) ou Perception',
            dd: '14 (16 si la carte du ciel est déchirée)',
            reussite: 'La lune rouge revient au milieu de la vitre, et l’on sent bientôt qu’elle attire le navire.',
            echec: 'La Coque perd 1 point ou le barreur perd 1d6 de Santé. De plus, le navire se posera loin du cratère, et le groupe commencera le scénario 13 avec une réserve d’air de 5 au lieu de 6.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au troisième tour', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Tant qu’il en reste une sur le navire, la Coque perd 1 point à la fin du tour. Un sort de zone lui inflige toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques, armure 1. Il ignore ceux qui ne lui barrent pas la route et accepte toujours un duel.' }
        ]}
      />

      <BookSection title="La lune rouge à portée de main">
        <p>
          Le navire a dépassé Secunda, la petite lune, et Masser l’attire maintenant sans qu’on ait besoin de le pousser.
          Il n’y a plus de manœuvre à faire avant l’arrivée. Accordez aux joueurs une dernière scène entre leurs
          personnages, dans la cabine de barre ou autour du hamac d’un blessé. Si Helvion est mort, quelqu’un a laissé sa
          couverture pliée et personne n’ose la prendre. S’il est vivant, il dort enfin, assis contre la porte de la
          chambre du cœur.
        </p>
        <ALire>
          <p>
            La lune rouge grandit pendant des heures. Au début, c’est encore le croissant que vous connaissez, celui des chansons et des mauvais présages. Puis vous êtes assez près pour voir le disque entier, qui remplit toute la vitre de la cabine, et vous comprenez que c’est un pays. Il y a
            des collines, des cratères et une longue plaine grise où aucun chemin ne passe. Une petite tache sombre court
            sur cette plaine et se rapproche de vous, et vous finissez par reconnaître l’ombre de votre navire.
          </p>
          <p>
            Votre poids revient, d’abord dans les genoux, puis dans l’estomac. Une gourde qui flottait depuis la veille
            tombe et roule jusqu’à la cloison. La coque se met à trembler. Quelqu’un crie dans la coursive que tout le
            monde doit s’attacher, et vous cherchez une courroie des deux mains pendant que le sol monte vers la vitre.
          </p>
        </ALire>
        <p>
          C’est maintenant que tout ce que le navire a subi se paie. Demandez à un joueur d’annoncer la Coque à voix
          haute, puis racontez l’arrivée qui correspond.
        </p>

        <BookHeading>Un lit de cendre</BookHeading>
        <p>
          Avec 2 de Coque ou plus, l’Espoir de Cyrodiil touche le sol, rebondit deux fois avec lenteur et glisse sur le
          ventre dans un immense nuage de cendre. Quand il s’arrête, il est à peu près droit. Personne n’est blessé et le
          navire pourra repartir un jour, à condition de garder ces 2 points jusqu’au retour.
        </p>

        <BookHeading>Naufrage dans la plaine grise</BookHeading>
        <p>
          Avec 0 ou 1 de Coque, une plaque s’arrache pendant la descente, puis plusieurs autres. Le navire tombe plus
          qu’il ne se pose. Il laboure la plaine, se couche sur le flanc et s’immobilise dans un grand bruit de métal.
          Chacun perd 1d6 de Santé. Les pierres sont intactes et l’air tient toujours autour de l’épave. Mais tout le
          monde à bord sait qu’il faudra réparer le navire si l’on veut rentrer un jour.
        </p>

        <BookHeading>Loin du cratère</BookHeading>
        <p>
          Regardez enfin où le navire s’est posé. En temps normal, il est dans la plaine, tout près du cratère sous lequel se trouve la machine. Il
          en est loin si la vérification des calculs d’Irius a échoué au scénario 10, ou si la barre a été ratée pendant
          la seconde manœuvre. Les deux erreurs ne s’ajoutent pas. Dans l’un ou l’autre cas, le groupe marchera plus
          longtemps, usera une partie de l’air qu’il emporte pour atteindre le cratère et commencera le scénario 13 avec 5
          crans de réserve d’air au lieu de 6.
        </p>
      </BookSection>

      <BookSection title="Premier matin sur Masser">
        <p>
          Gardez un bon quart d’heure pour cette dernière scène. Les personnages viennent de réussir quelque chose que
          personne n’avait fait depuis des siècles, et l’acte III se termine ici, à l’intérieur du navire, avant qu’on
          ouvre la porte.
        </p>
        <ALire>
          <p>
            Le navire ne bouge plus. Le métal craque en refroidissant et la cendre retombe derrière les vitres, si
            lentement qu’on dirait de la neige. Personne ne parle. Vous attendez encore une secousse, et elle ne vient
            pas.
          </p>
          <p>
            Puis quelqu’un détache sa courroie, et vous faites tous pareil. Vous vous comptez du regard. À travers la
            vitre de la cabine, la poussière s’éclaircit peu à peu et laisse passer une lumière rousse. Dehors, il y a une
            plaine, et au bout de cette plaine se dresse une grande crête de roche où rien ne bouge.
          </p>
        </ALire>
        <p>
          C’est Irius qui parle le premier. Le savant attendait de voir ce sol depuis vingt ans, et il a posé la main à
          plat sur la vitre. Il a besoin de redire à voix haute pourquoi ils sont venus, pour être bien sûr que c’est
          vrai. S’il est mort, Calara ouvre son carnet à la dernière page et dit la même chose avec ses mots à elle.
        </p>
        <p>
          « Nous y sommes, dit-il. Pardon, je le dis surtout pour moi. Cette crête, c’est le bord du cratère, et la machine est dessous. L’entrée doit être de notre côté, au pied de la roche. C’est elle qui commande les lunes, et les lunes sont la seule chose qui arrête le Numidium. Vous avez la clé, le
          petit cristal bleu de l’Airain creux. Il faut trouver la machine et la réveiller avec ce cristal. »
        </p>
        <p>
          Il compte sur ses doigts. « Chez nous, sur Nirn, on verra encore un peu Masser cette nuit. Après, ce sera la
          nouvelle lune et le colosse marchera sans s’arrêter jusqu’à la Cité impériale. Donc nous avons aujourd’hui et
          cette nuit. Je ne sais pas ce que nous allons trouver là-bas. Mes livres s’arrêtent ici. »
        </p>
        <p>
          Si Lucan le saboteur a été pris au scénario 11, Silene ajoute ce que ses papiers ont révélé. « Et on n’est pas
          les seuls à vouloir cette machine, rappelle-t-elle. Vaelion Sul, l’archimage qui a fait construire le colosse, a
          un navire, lui aussi. Il peut arriver ce soir ou dans une heure. Moi, je ne traînerais pas. » Si le groupe n’a
          jamais rien su de cet autre navire, elle se tait, et les joueurs l’apprendront au scénario 13.
        </p>
        <p>
          Corvus demande alors s’il pourra voir Nirn d’ici. C’est le jeune mage qui cherchait l’auberge de sa mère au
          départ. « Bien sûr, répond Aude, qui a déjà le nez contre la vitre. Elle est juste derrière nous. Il suffit de
          sortir. » Dans le coffret de plomb, le fragment de l’Airain creux s’est mis à vibrer tout seul, parce qu’il sent
          que la machine est proche. Quelqu’un pose la main sur le levier de la passerelle. Arrêtez la séance là.
        </p>
        <p>
          Le scénario 13 commence au moment où cette passerelle touche le sol. C’est le matin, le groupe doit trouver
          l’entrée d’un observatoire enterré au pied de la crête du cratère, et l’archimage Vaelion, parti la même nuit dans son propre navire, a encore une dizaine d’heures de retard sur lui.
        </p>
      </BookSection>

      <BookSection title="Ce que la traversée a coûté">
        <p>
          Avant de ranger, notez la Coque du navire et vérifiez que chaque personnage a son ancre écrite sur sa feuille.
          Gardez ensuite les lignes qui correspondent à votre partie. Chaque personnage gagne +1 dans une compétence qu’il
          a utilisée quand quelque chose était en jeu, et un second +1 parce que l’acte III est terminé.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Chaque personnage a choisi son ancre.',
              change: 'Quand il rate un test de Sang-froid, il suffit qu’un allié prononce le nom de ce lieu ou de cette personne pour effacer le malus. À la fin de la campagne, on lui demandera peut-être de l’oublier.',
              quand: 'Scénarios 13 à 15'
            },
            {
              fait: 'Le navire s’est posé avec 2 de Coque ou plus.',
              change: 'Il peut ramener l’équipage sur Nirn, tant que sa Coque ne descend pas sous 2.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Le navire s’est écrasé.',
              change: 'Il est couché sur le flanc et ne repartira pas sans réparations. Elles prendront du temps, au moment où le groupe en aura le moins.',
              quand: 'Scénarios 13 et 15'
            },
            {
              fait: 'Le navire s’est posé loin du cratère.',
              change: 'Le groupe marche plus longtemps et sa réserve d’air commence à 5 crans au lieu de 6.',
              quand: 'Scénario 13'
            },
            {
              fait: 'Le glyphe du kynreeve est resté sur la porte.',
              change: 'L’archimage Vaelion Sul suit sa lueur dans le Vide. Le groupe aura un tour de moins pour travailler sur la machine avant son arrivée.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Un personnage a donné son nom au kynreeve.',
              change: 'Le navire n’a pas été marqué, mais ce personnage doit un service à un Daedra, qui viendra le réclamer chez lui.',
              quand: 'Épilogue du scénario 15'
            },
            {
              fait: 'Helvion est revenu vivant.',
              change: 'Il pourra réparer le navire sans aucun test et aidera le groupe à tourner les anneaux de la machine.',
              quand: 'Scénarios 13 à 15'
            },
            {
              fait: 'Helvion s’est perdu dans le Vide.',
              change: 'Il n’est plus là pour tourner les anneaux de la machine. Réparer le navire demandera un test de Savoir (Dwemers) DD 14. Le groupe garde son compas.',
              quand: 'Scénarios 14 et 15'
            },
            {
              fait: 'Le groupe a répondu à Calara et à Silene sur le sort de la machine.',
              change: 'Elles se souviendront de ce qu’on leur a dit quand il faudra la garder ou la détruire.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Le groupe sait que le dernier navire des Mananautes n’est jamais revenu.',
              change: 'Une femme qui attend ce navire depuis des siècles leur en demandera des nouvelles.',
              quand: 'Scénario 13'
            },
            {
              fait: 'Un personnage a promis à Vedran d’écrire l’histoire du voyage.',
              change: 'La fille de Vedran lira ce récit à côté de la version officielle, celle des anciens.',
              quand: 'Épilogue du scénario 15'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
