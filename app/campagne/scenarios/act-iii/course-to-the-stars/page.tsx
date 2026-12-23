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

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="L’essentiel">
        <p>
          Ce soir, vos joueurs quittent le monde. Au début de l’automne, ils étaient enfermés dans une prison de montagne, et les voilà à bord de l’Espoir de Cyrodiil, un navire volant à la coque dwemer, en partance pour Masser, la grande lune rouge.
        </p>
        <p>
          En bas, un géant de métal lâché par les Hauts-Elfes, le Numidium, marche sur la Cité impériale, la capitale de l’Empire. Seules les lunes l’arrêtent. Sur Masser dort une machine très ancienne qui les commande, et le groupe va la réveiller.
        </p>
        <p>
          La traversée dure une nuit. Le navire sort d’une tempête, s’enfonce dans le Vide, l’espace noir et glacé entre Nirn et ses lunes, puis des démons l’attaquent et quelqu’un doit réparer la coque au bout d’une corde. Dites aux joueurs que le navire arrivera de toute façon. Cette nuit, ils décident dans quel état, et qui sera encore à bord. S’ils le laissent s’abîmer, il s’écrasera et ils ne pourront plus rentrer. S’ils veulent le protéger à tout prix, un ami peut mourir.
        </p>
        <p>
          On ne peut pas attendre un autre soir. La petite lune blanche, Secunda, passe ce soir devant Masser. Elle attirera le navire jusqu’à mi-chemin, puis Masser prendra le relais. Dans deux jours viendra la nouvelle lune, et pendant trois jours, plus rien ne retiendra le géant.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le navire vole grâce à un gros cristal bleu, son cœur, qui chante sans arrêt. Dans le Vide, ce chant porte très loin, jusqu’à l’Oblivion, le monde des Daedra, les démons de cet univers. Le prince Mehrunes Dagon, qui aime détruire, va l’entendre et envoyer un officier marquer le navire, pour le retrouver un jour.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier du navire, connaissait ce danger. Il l’a caché par peur de voir le voyage annulé, et il l’avouera au dîner.
        </p>
        <p>
          Enfin, <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage haut-elfe qui a reconstruit le Numidium, décollera quelques heures après le groupe dans son propre navire volant. Il veut utiliser la machine de la lune pour remplacer l’histoire du monde par une autre, sans Empire. Il lui manque sa clé, le petit cristal que transportent les personnages, et il compte la leur prendre là-haut. Il n’apparaît pas ce soir.
        </p>
      </BookSection>

      <BookSection title="L’embarquement">
        <p>
          Le jour baisse, et la tempête cogne sur les panneaux de la cour. Dessous, dans la grande cave du bastion, la forteresse du groupe, on charge les dernières caisses. Une pile de couvertures neuves attend sur la passerelle, avec le cachet de la Légion et sans un mot. La légate Serena, qui commande l’armée de la région, avait demandé la veille aux personnages s’ils en avaient assez.
        </p>

        <BookHeading>Les adieux sur la passerelle</BookHeading>
        <p>
          La sergente Dalia Cassia, qui gardera la porte du bastion, a quitté son poste cinq minutes, et elle n’a pas l’habitude. Elle vient voir le personnage qui lui a donné un nom la veille, celui de la personne à prévenir s’il ne rentre pas. Elle a plié la feuille dans son gant. « Je l’ai apprise par cœur, au cas où elle prendrait l’eau. » Puis elle montre l’escalier. « Au retour, frappez fort. Je dors mal, mais je dors. »
        </p>
        <p>
          Le secrétaire Caeso, lui, coche les voyageurs sur sa liste à mesure qu’ils embarquent. Arrivé au dernier personnage, il garde la plume en l’air. « Si je vous coche, vous êtes partis. » Laissez le joueur lui répondre, ou cocher à sa place.
        </p>
        <p>
          Demandez ensuite à chacun ce que son personnage glisse en dernier dans son sac.
        </p>
        <Autrement titre="Si Dalia est morte">
          <p>
            Le caporal Tarn, son remplaçant, garde la feuille et la porte. Il fait les mêmes promesses qu’elle, d’une voix moins sûre.
          </p>
        </Autrement>

        <BookHeading>Vos compagnons de voyage</BookHeading>
        <p>
          Présentez-les pendant qu’ils montent à bord. Helvion est déjà sur le pont. Ce costaud de cinquante-cinq ans bougonne du matin au soir et contrôle tout trois fois, depuis qu’une pompe de mine approuvée sans contrôle a tué deux hommes. Il risque sa vie cette nuit, alors faites-le aimer : il donne sa propre couverture à un personnage, puis lui reproche de l’avoir mal pliée.
        </p>
        <p>
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, magistère du Synode, une grande école de magie, récite le règlement à ses trois élèves. Aude, aux yeux perçants, grimpe par une corde parce que la passerelle est encombrée. Tibère porte son sac et celui des deux autres. Corvus, le plus jeune, monte, redescend, et reste planté en bas. Un personnage peut aller le chercher. Leur travail s’appelle le tissage : ils se relaient autour du cœur pour le calmer par des sorts, sans quoi il s’emballerait.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures, l’école rivale, a trouvé le meilleur hamac avant tout le monde. Calara et elle ont signé une trêve et ne s’adressent plus la parole. Elles se parlent par Helvion, qui répète.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le savant à l’origine du voyage, s’est installé près de la barre avec ses carnets et ses lunettes rayées. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’ambassadeur des Elfes noirs, embarque en tenue de cérémonie si le groupe est toujours son allié.
        </p>
        <Autrement titre="Si Irius est mort au scénario 11">
          <p>
            Calara s’assoit à sa place avec les carnets et peste contre son écriture. Pendant la traversée, elle raconte ce qu’il racontait, en lisant ses notes à voix haute.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Visite du navire">
        <p>
          Montrez les deux plans aux joueurs pendant qu’Helvion fait le tour du bord. Le pont est à ciel ouvert, bordé d’une rambarde. Ses plaques de verre enchanté retiendront l’air dans le Vide. À l’avant, une cabine vitrée abrite la barre, la roue du pilote.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="pont" />
        <p>
          Deux écoutilles, des trappes à échelle, mènent sous le pont. L’écoutille avant débouche dans le dortoir et l’écoutille arrière dans la réserve de vivres et d’outils. La coursive les relie, un couloir si étroit qu’on ne s’y croise pas. En son milieu se trouve l’unique porte de la chambre du cœur.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="dessous" />
        <p>
          Ne laissez pas les joueurs confondre le cœur, rapporté d’Anvil au scénario 9, avec le fragment, le cristal grand comme un pouce trouvé au scénario 6 dans l’Airain creux. C’est lui, la clé de la machine. Calara rend ce soir au groupe le coffret de plomb qui étouffe son chant. Demandez qui le porte. À défaut de volontaire, il va dans la réserve.
        </p>

        <BookHeading>L’état du navire</BookHeading>
        <p>
          Helvion descend allumer le cœur. Écrivez au milieu de la table les points de Coque notés à la fin du scénario 11, qui mesurent la solidité du navire. Si le saboteur Lucan a causé des dégâts passés inaperçus, ils se révèlent maintenant : une pièce vibre, un signe de protection s’éteint sur la coque. Retirez 1 point pour chacun, sans descendre sous 2.
        </p>
        <Autrement titre="Si les joueurs n’ont jamais trouvé le saboteur">
          <p>
            Helvion remonte avec une pièce fendue, trop droit pour un accident. C’est un trait de scie. Il sort ses bons de contrôle et compare les signatures.
          </p>
          <p>
            « Lucan Meroval. Lucan Meroval. Et là, encore lui. » Il plie les papiers en quatre. « Il me demandait des nouvelles de mon dos. Tous les matins. »
          </p>
          <p>
            <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, l’employé aimable du chantier, travaillait pour les Hauts-Elfes. Il n’est plus dans la cave. Si les joueurs veulent le poursuivre, Helvion les retient : le cœur, une fois éteint, ne se rallume pas le même soir. Lucan s’enfuit donc dans la nuit.
          </p>
        </Autrement>

        <RuleBox title="Les trois postes" label="Règle">
          <p>
            Au décollage, puis pendant la réparation, il faut tenir trois postes en même temps. Les joueurs se les partagent, un personnage par poste, et chacun lance le dé une fois.
          </p>
          <p>
            <strong>La barre</strong> se tient avec Savoir (ciel et étoiles) ou Perception, <strong>le tissage</strong> avec Altération ou Sang-froid, et <strong>le pont</strong>, ses cordes et ses écoutilles, avec Athlétisme. Un personnage sans poste peut en aider un autre et lui donner +2.
          </p>
          <p>
            <strong>Jet raté, même d’un point.</strong> Le joueur choisit : le navire perd 1 point de Coque, ou son personnage encaisse à sa place et perd 1d6 de Santé.
          </p>
          <p>
            <strong>Poste vide.</strong> Un allié le tient. Lancez 1d20 : à 10 ou moins, le navire perd 1 point de Coque.
          </p>
          <p>
            <strong>Coque à 0.</strong> Le navire vole toujours, et il s’écrasera à l’arrivée. Désormais, chaque point perdu blesse le personnage le plus proche, 1d6 de Santé.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le décollage">
        <Autrement titre="Si l’armée ennemie entoure le bastion">
          <p>
            L’horloge du scénario 11 était pleine, et des archers hauts-elfes guettent la cour. Prévenez les joueurs avant qu’ils se répartissent : sous les flèches, le poste du pont passe à DD 15. Si la flotte impériale a attaqué Alinor, la capitale ennemie, cette armée est repartie la défendre et personne ne tire.
          </p>
        </Autrement>
        <p>
          Quand chacun est à bord, lisez ce texte et enchaînez aussitôt sur la question.
        </p>
        <ALire>
          <p>
            Les panneaux de la cour s’ouvrent au-dessus de vous, et toute la pluie amassée dessus tombe d’un coup sur le pont. Sous vos pieds, le cœur se met à chanter, une note si grave que les cordes tremblent.
          </p>
          <p>
            Les échafaudages glissent vers le bas. Les ouvriers passent un par un à votre hauteur, puis en dessous. Le navire monte. Le ciel noir s’élargit, et une rafale s’engouffre dans la cave. Tout penche. La coque racle le mur dans une gerbe d’étincelles. En bas, l’un des mages crie, et la note du cœur déraille. Une corde grosse comme le bras claque et balaie le pont à hauteur de visage.
          </p>
        </ALire>
        <p>
          La barre, le cœur, la corde. Qui court où ?
        </p>
        <Choix
          titre="Les trois postes du décollage"
          options={[
            {
              quoi: 'Prendre la barre',
              test: 'Savoir (ciel et étoiles) ou Perception DD 13',
              suite: 'Le navire se redresse et file par l’ouverture, à une main du bord. Le pilote a +2 si les calculs d’Irius ont été vérifiés au scénario 10 et trouvés justes.'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 13',
              suite: 'La peur a cassé le rythme des quatre mages. Le personnage bat la mesure sur le plancher, et leurs voix se retrouvent.'
            },
            {
              quoi: 'S’occuper du pont',
              test: 'Athlétisme DD 13',
              suite: 'Le personnage attrape la corde au vol, la noue, puis referme d’un coup d’épaule l’écoutille arrière, par où la réserve prenait l’eau.'
            }
          ]}
        />
        <p>
          Une fois les trois jets lancés, le navire est dehors, et ceux du pont voient la cour s’éloigner.
        </p>
        <ALire>
          <p>
            En bas, des dizaines de gens agitent leur bonnet sous l’averse. Au milieu d’eux, un petit homme trempé serre une liste contre lui et ne bouge pas. Près de la porte, quelqu’un lève une lanterne à bout de bras. Les visages s’effacent les premiers, ensuite la cour, ensuite les murs. Vous voyez encore la lanterne quand les nuages se referment.
          </p>
        </ALire>
        <p>
          Le petit homme est Caeso, et la lanterne est celle de Dalia, ou de Tarn. Demandez si quelqu’un leur répond, et comment. Une lumière ou un sort se verrait d’en bas, et la lanterne se balancerait en réponse.
        </p>
      </BookSection>

      <BookSection title="Au-dessus des nuages">
        <p>
          Pendant quelques minutes, on ne voit plus que du gris. Tout le monde remonte sur le pont. Laissez un silence, puis lisez lentement.
        </p>
        <ALire>
          <p>
            La pluie s’arrête d’un coup. Vous venez de crever les nuages, et le pont ruisselle dans une lumière dorée. Le soleil se couche. La tempête s’étend jusqu’à l’horizon comme une mer blanche, avec des éclairs en dessous. Droit devant, il y a Masser. D’en bas, on n’en voyait qu’un croissant. D’ici, on devine le disque entier, immense, d’un rouge presque noir, et la petite lune blanche passe devant.
          </p>
          <p>
            Les nuages s’ouvrent sur la Cité impériale, pas plus grande qu’une pièce de monnaie au bord de son lac. Dans la plaine, une tache de laiton brille, immobile. Les nuages se referment. Quand ils s’écartent de nouveau, la tache s’est rapprochée de la ville.
          </p>
        </ALire>
        <p>
          C’est le Numidium, qui avance chaque fois qu’un nuage lui cache la lune. Laissez les joueurs le deviner. Au besoin, Calara, qui compte les secondes à voix basse, le leur dit. « Il marche quand ça se referme. Dans deux jours, il n’aura plus besoin des nuages. »
        </p>

        <BookHeading>Ce que chacun cherche des yeux</BookHeading>
        <p>
          Corvus s’est approché de la rambarde malgré sa peur. « Ma mère tient une auberge dans cette vallée. Je lui ai écrit que je recopiais des livres. » Il se penche encore un peu. « Vous croyez qu’elle nous a vus passer ? »
        </p>
        <p>
          Quand on lui a répondu, demandez à chaque joueur ce que cherche son personnage, en bas : une maison, quelqu’un qu’il aime, ou l’auberge de Puits-Maigre, leur refuge du scénario 3. Il le note sur sa fiche. C’est l’ancre de son personnage, sa raison de rentrer.
        </p>
        <RuleBox title="À quoi sert l’ancre" label="Règle">
          <p>
            Un Sang-froid raté donne -2 à tous les jets, et il faut normalement l’action d’un allié pour s’en remettre. Désormais, si un allié crie l’ancre du personnage, par exemple « Pense à l’auberge de ta mère ! », le -2 disparaît aussitôt et cet allié garde son action.
          </p>
          <p>
            La règle vaut jusqu’à la dernière séance. Pour vous seul : au scénario 15, la machine peut effacer une ancre à jamais.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Une longue nuit dans le Vide">
        <p>
          Le ciel vire au violet, puis au noir. Les heures suivantes sont calmes, et chaque personnage récupère 1d6 de Santé et 2 de Magie. Prenez votre temps, car les joueurs vont s’attacher ici aux gens qu’ils devront protéger ensuite.
        </p>
        <ALire>
          <p>
            Le vent tombe, et il ne revient pas. Le long de la rambarde, les plaques de verre s’allument l’une après l’autre. Vos pieds quittent doucement le pont. Devant le nez de Tibère flotte une goutte d’eau grosse comme une noix, échappée de sa gourde. Il louche dessus et n’ose plus bouger.
          </p>
          <p>
            Il y a des étoiles au-dessus de vous, sur les côtés, et sous la coque. Derrière le navire flotte une boule bleue, et c’est le monde entier. Sa moitié est déjà dans la nuit. Les villes s’y allument par dizaines. Entre la mer et le grand lac, une longue bande reste noire.
          </p>
        </ALire>
        <p>
          Cette bande est le chemin du Numidium depuis la côte. Si on pose la question, Helvion cherche Kvatch, la ville détruite, et montre l’endroit où elle devrait briller.
        </p>
        <p>
          On ne pèse presque plus rien, et on se déplace en se tirant aux cordes. Chacun fait un jet de Sang-froid DD 12 contre le vertige. En cas d’échec, le personnage se cramponne avec -2 à ses jets jusqu’à ce qu’on lui crie son ancre, ce qui permet d’essayer la règle. Notez ceux qui réussissent : ils auront un bonus à la barre plus tard dans la nuit.
        </p>

        <BookHeading>Le dîner dans le couloir</BookHeading>
        <p>
          Faute de salle à manger, on dîne dans la coursive, en file, le dos contre un mur et les genoux contre l’autre. Pour laisser passer quelqu’un, toute la file doit se lever et reculer dans la réserve. Faites-le subir aux joueurs au moins une fois, puisqu’ils se battront ici tout à l’heure. Et la soupe d’Helvion ne tient pas dans les bols. Elle en sort en boules tremblantes, et il faut les rattraper à la cuillère.
        </p>

        <BookHeading>Irius parle des navires disparus</BookHeading>
        <p>
          Irius lève sa cuillère comme un verre. « Aux Mananautes. Ils détestaient leur soupe, eux aussi. Pardon, je commence par la fin. » Il parle des anciens explorateurs de l’Empire. « Ils faisaient l’aller-retour deux fois par an. J’ai lu tous leurs carnets. Et une année, plus aucun navire n’est rentré de Masser. Vingt ans que je cherche un nom, une lettre. Rien. »
        </p>
        <p>
          Corvus demande tout bas si on devra aussi attendre les lunes pour rentrer. « Non, non ! répond Irius. Pour monter, il faut qu’elles nous tirent. Au retour, c’est Nirn qui nous attire, n’importe quel soir. On n’a qu’à tomber. Doucement, j’entends. »
        </p>
        <p>
          Veillez à ce que les joueurs retiennent l’histoire des navires. Au scénario 13, une femme leur demandera sur la lune si l’un d’eux est bien arrivé.
        </p>

        <BookHeading>Calara et Silene se disputent</BookHeading>
        <p>
          Helvion mange coincé entre les deux rivales. Corvus s’est endormi, et sa soupe s’éloigne vers le plafond.
        </p>
        <p>
          « Helvion, dis à la magistère que le dîner de son élève s’en va. »
        </p>
        <p>
          « Répondez à cette dame que l’article neuf interdit de réveiller un mage au repos. »
        </p>
        <p>
          « Le couloir fait un pas de large, dit Helvion. Débrouillez-vous. »
        </p>
        <p>
          Faute d’interprète, elles s’expliquent enfin. « Quand le géant sera arrêté, cette machine appartiendra au savoir, dit Calara. On la garde et on l’étudie. » Silene attrape la soupe de Corvus dans un gobelet. « Et le premier qui en vole les plans en construit une autre. On la casse. » Elles se tournent ensemble vers les personnages. « Et vous ? »
        </p>
        <p>
          Notez mot pour mot les réponses. Au scénario 15, le choix sera réel, et les deux femmes auront bonne mémoire.
        </p>
        <Autrement titre="Si Vedran est à bord">
          <p>
            Vedran cherche un chroniqueur. « Chez moi, les anciens feront écrire que nous n’avons jamais eu peur. Ma fille lira ça. J’aimerais qu’elle ait aussi la vérité, avec nos erreurs et nos morts. » Il ne peut pas s’en charger lui-même. « Je suis ambassadeur. Personne ne croit ce que j’écris. » Si un personnage promet, notez son nom pour l’épilogue du scénario 15.
          </p>
        </Autrement>

        <BookHeading>Helvion avoue qu’il a caché un danger</BookHeading>
        <p>
          Gardez cette scène pour la fin du repas. À travers la porte, le chant du cœur monte depuis une heure, et Helvion n’a rien mangé.
        </p>
        <p>
          « Le journal des Dwemers, celui de l’Airain creux, qui donnait le soir du départ. Il y a des notes dans les marges. Onze avertissements. J’ai demandé aux traducteurs de les sauter. »
        </p>
        <p>
          « Des avertissements sur quoi ? » demande Calara.
        </p>
        <p>
          « Sur le cœur. Ici, on l’entend de loin, et il y a des choses qui viennent voir. J’ai pensé qu’on était trop petits pour les intéresser. J’ai pensé, je n’ai pas vérifié. » Il pose son bol, qui remonte aussitôt. « Si je vous l’avais dit, vous ne seriez pas partis. »
        </p>
        <p>
          Laissez les joueurs lui répondre. Il accepte tous les reproches. On ne peut pas faire taire le cœur sans arrêter le navire, mais on peut se préparer.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se préparer à une attaque',
              suite: 'On organise des tours de garde et on s’attache à la rambarde. Au début du combat, le test de Perception est à DD 12. Si les joueurs pensent à fermer les écoutilles, notez-le aussi.'
            },
            {
              quoi: 'Espérer que rien ne viendra',
              suite: 'Personne n’est attaché, l’attaque les surprend, et ce test de Perception passe à DD 15.'
            }
          ]}
        />

        <BookHeading>Les trous dans le ciel</BookHeading>
        <p>
          Après le repas, les personnages remontent prendre l’air. Aude est de garde à l’arrière. Les trois autres mages sont descendus auprès du cœur. Irius, accoudé à la rambarde, a le nez levé.
        </p>
        <p>
          « Des trous. Les étoiles, je veux dire. Quand les dieux ont construit le monde, certains ont compris qu’ils allaient y laisser leurs forces, et ils se sont sauvés à travers le ciel. Chacun a fait un trou. Le plus gros, c’est le soleil. La lumière coule de l’autre côté, et toute la magie avec. »
        </p>
        <p>
          Il essuie ses lunettes et les remet. « Petit, je voulais voir au travers. Je crois qu’il faudrait s’approcher encore. » Si un personnage a une autre légende sur les étoiles, celle de son peuple ou de sa grand-mère, c’est le moment de la raconter. Ensuite, Aude les appelle.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Calara est restée un instant sur le pont avec ses carnets. Elle lit la légende, puis la note qu’il a ajoutée dans la marge : « Demander à Calara si on peut voir au travers. » Elle referme le carnet et répond qu’elle ne sait pas, puis elle descend au tissage.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Des démons attaquent le navire">
        <ALire>
          <p>
            « Il y a une étoile qui grossit », dit Aude. Elle vous la montre, un point rouge, un peu à gauche de Nirn.
          </p>
          <p>
            L’étoile s’étire, puis elle se déchire. Le navire fait un bond, quelque chose grince sous la coque et vous êtes projetés contre la rambarde. Il y a maintenant un grand trou dans le ciel. Il en sort une lumière de forge, une odeur de brûlé, et des centaines de petites bêtes ailées. Elles se mordent entre elles pour passer devant, et elles viennent vers vous.
          </p>
        </ALire>
        <p>
          Ce sont les diablotins de Dagon. Au deuxième tour, son officier les suivra pour graver une marque sur la porte du cœur. Le grincement venait d’une plaque de la coque, tordue par la secousse. On le découvrira après la bataille.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="attaque" />

        <BookHeading>Qui se bat sur le pont et qui descend</BookHeading>
        <p>
          Dites aux joueurs ce que voient leurs personnages. La plupart des diablotins s’abattent sur le pont et rongent les signes de protection de la coque. Les autres foncent vers les écoutilles. En bas, Calara, Tibère et Corvus tissent autour du cœur. S’ils s’arrêtent, il s’emballe, et ils ne peuvent donc pas se défendre.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="coursive" />
        <Choix
          titre="Où se placer"
          options={[
            {
              quoi: 'Se battre sur le pont',
              suite: 'On y protège la Coque. Un personnage qui saute ou qui grimpe fait un jet d’Athlétisme DD 13. S’il le rate de 5 points ou plus, il passe par-dessus bord. Attaché, il remonte seul et perd son action suivante. Sinon, il perd 1d6 de Santé par tour, jusqu’à ce qu’un compagnon consacre une action à lui lancer une corde.'
            },
            {
              quoi: 'Garder la coursive',
              suite: 'On y protège les mages. Le couloir est si étroit qu’un seul personnage debout arrête les diablotins, sans jet.'
            },
            {
              quoi: 'Ouvrir le coffret du fragment',
              suite: 'Le petit cristal chante plus clair que le gros. Toutes les nuées se jettent sur son porteur et laissent la coque et les mages tranquilles tant qu’il le garde en main. L’officier, lui, ne s’en occupe pas.'
            }
          ]}
        />

        <RuleBox title="Le combat tour par tour" label="Règle">
          <p>
            Les diablotins se battent en nuées, et chaque nuée compte pour un seul adversaire, qui attaque le personnage le plus proche. Les alliés se débrouillent sans lancer de dé. Silene et Vedran peuvent seulement donner, une fois chacun, +2 à un personnage voisin.
          </p>
          <p>
            <strong>Tour 1.</strong> Comptez une nuée pour deux personnages, arrondi au-dessus. La première va dans la coursive et les autres sur le pont. Si les écoutilles sont fermées, la première passe ce tour à les ronger.
          </p>
          <p>
            <strong>Tour 2.</strong> L’officier se pose à l’arrière du pont et parle. À la fin du tour, s’il reste une nuée sur le pont, la Coque perd 1 point. Si une nuée est dans la coursive et que personne ne la garde, Tibère est gravement blessé et ne tissera plus cette nuit. Avec les écoutilles fermées, cela n’arrive qu’à la fin du tour 3.
          </p>
          <p>
            <strong>Tour 3.</strong> Une dernière nuée arrive sur le pont. L’officier descend par l’arrière, en arrachant l’écoutille au besoin, et marche vers la porte du cœur. À la fin du tour, la Coque perd encore 1 point s’il reste une nuée sur le pont.
          </p>
          <p>
            <strong>Tour 4.</strong> Si l’officier a atteint la porte, il y grave sa marque à la fin du tour. Marque ou pas, il rappelle ensuite ses bêtes et le combat s’arrête.
          </p>
          <p>
            Si l’officier est chassé avant, le trou se referme, les nuées s’enfuient et c’est fini tout de suite.
          </p>
        </RuleBox>

        <BookHeading>L’officier des démons</BookHeading>
        <p>
          Un grand guerrier en armure noire sort du trou et descend vers vous en marchant dans le Vide, comme sur un escalier. C’est un Drémora, un démon soldat, avec le grade de kynreeve, l’équivalent d’un capitaine. Les diablotins lui font de la place. Il cherche des yeux qui commande.
        </p>
        <p>
          « Votre pierre a réveillé mon maître, Mehrunes Dagon. Je viens marquer sa porte. Écartez-vous, et je ne vous toucherai pas. »
        </p>
        <p>
          Il dit vrai, et il ne frappe que ceux qui l’attaquent ou lui barrent le passage. Si on lui demande à quoi sert la marque, il répond franchement. « À vous retrouver. » Prévenez les joueurs qu’à un contre un, il est le plus fort. Ils n’ont pas besoin de le tuer, il leur suffit de le retarder jusqu’à la fin du tour 4.
        </p>
        <Choix
          titre="Que faire de l’officier"
          options={[
            {
              quoi: 'Lui barrer la coursive',
              test: 'Défense DD 12, au tour 3 puis au tour 4',
              suite: 'Un personnage y consacre son action. S’il réussit, l’officier le frappe sans pouvoir avancer. Tenez-le ainsi aux deux tours, et il repart sans avoir touché la porte.',
              rate: 'un compagnon placé derrière lui peut tenter le même jet. S’il n’y a personne ou s’il rate aussi, l’officier passe.'
            },
            {
              quoi: 'Le provoquer en duel',
              suite: 'Un Drémora ne refuse jamais. Il oublie la porte et ne combat plus que ce personnage. Si son adversaire tient debout jusqu’à la fin du tour 4, il le salue et s’en va. S’il tombe, s’il abandonne ou si un tiers intervient, l’officier reprend sa route.'
            },
            {
              quoi: 'Le jeter par-dessus bord',
              test: 'Athlétisme DD 16',
              suite: 'Une seule tentative pour tout le groupe, au tour 2, pendant qu’il est sur le pont. Il disparaît dans le trou.',
              rate: 'même d’un point, il attrape le poignet du personnage et le tord, pour 1d10 dégâts. Puis il descend.'
            },
            {
              quoi: 'Négocier',
              suite: '« Un nom me suffirait. Entier, et donné de bon cœur. Mon maître retrouvera l’homme aussi bien que la porte. » Prévenez le joueur avant qu’il accepte : donner son nom à un démon, c’est lui devoir un service. S’il le fait, l’officier répète le nom avec soin et rappelle ses bêtes. Il viendra réclamer son dû à la fin de la campagne.'
            }
          ]}
        />

        <BookHeading>La marque sur la porte du cœur</BookHeading>
        <p>
          L’officier la trace du bout du doigt, et le métal rougeoie. Les démons prendront leur temps et ne reviendront pas pendant la campagne. Mais cette lueur traverse la coque, et l’archimage Vaelion la suivra de loin. Il arrivera un tour plus tôt au scénario 14.
        </p>
        <Choix
          titre="Après la bataille"
          options={[
            {
              quoi: 'Effacer la marque',
              test: 'Altération ou Savoir (Daedra) DD 15',
              prix: '3 de Magie ou 1d6 de Santé',
              suite: 'Elle s’éteint et la porte refroidit. Chaque personnage a droit à un essai, dont il paie le prix même en cas d’échec.',
              rate: 'elle brûle toujours.'
            }
          ]}
        />
        <Autrement titre="Si tous les personnages tombent pendant le combat">
          <p>
            L’officier les enjambe, grave sa marque et rappelle ses bêtes. Les mages soignent ensuite les personnages, qui gardent chacun leur Blessure.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au tour 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Un sort de zone lui inflige toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', nombre: '1, au tour 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour. Armure : 1 dégât de moins à chaque coup reçu. Accepte tous les duels.' }
        ]}
      />

      <BookSection title="Helvion sort réparer la coque">
        <p>
          On panse les blessés et on attrape au vol les bouts d’ailes qui dérivent sur le pont. Chaque personnage récupère 1d6 de Santé et 2 de Magie. Si Tibère est touché, Silene le porte dans son hamac. « Il ne m’a même pas dit qu’il avait mal. » Calara remonte la couverture sur l’épaule du garçon. « Il ne le dit jamais. Merci. »
        </p>
        <p>
          Puis Irius appelle depuis la cabine. Masser n’est plus en face, elle glisse sur le côté de la vitre. La plaque tordue fait dévier le navire. Dans moins d’une heure, à la hauteur de Secunda, il devra pointer droit sur la lune rouge, sinon il la manquera et continuera dans le noir.
        </p>
        <p>
          Quelqu’un doit donc sortir dans le Vide et redresser la plaque à la clé. Helvion est déjà sur le pont, une corde autour de la taille. Ses doigts tremblent tellement qu’il recommence son nœud pour la troisième fois.
        </p>
        <p>
          « Septième plaque en partant de l’arrière. C’est moi qui l’ai posée. Trois tours de clé, pas quatre. Deux coups sur la corde, vous me remontez. Trois coups, vous coupez, parce que je vous entraîne avec moi. »
        </p>
        <p>
          « Personne ne coupera rien, dit Calara. Donnez-moi ce nœud. »
        </p>
        <p>
          Laissez les joueurs s’en mêler. Si l’un d’eux veut savoir pourquoi il y va dans cet état, Helvion répond qu’il a caché le danger et que personne ne paiera à sa place. Si on propose une chaîne, il hausse les épaules : elles sont restées au bastion, trop lourdes pour décoller. Puis il enjambe la rambarde.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="corde" />

        <BookHeading>Trois postes pendant la réparation</BookHeading>
        <p>
          La règle est celle du décollage, sauf que la corde remplace le pont. Commencez par elle. Un raté, même d’un point, ne coûte ici ni Coque ni Santé et mène à « La corde s’use ». Les deux autres postes viennent ensuite. Tenir la corde à deux ou en doubler l’épaisseur donne +2, sans l’empêcher de s’user, car le bord de la coque coupe comme une lame.
        </p>
        <Choix
          titre="Les trois postes de la réparation"
          options={[
            {
              quoi: 'Tenir la corde d’Helvion',
              test: 'Athlétisme ou Survie DD 14',
              suite: 'Trois tours de clé, et la plaque reprend sa place. Deux coups sur la corde. On hisse Helvion, livide, qui réclame aussitôt qu’on aille contrôler derrière lui.',
              rate: 'Helvion glisse et la corde file entre les mains du personnage. Passez à « La corde s’use ».'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Le cœur reste calme pendant le virage. Sans Tibère, le jet passe à DD 16.'
            },
            {
              quoi: 'Remettre le navire dans la bonne direction',
              test: 'Savoir (ciel et étoiles) ou Perception DD 14',
              suite: 'Masser revient au milieu de la vitre. Le pilote a +2 s’il a résisté au vertige avant le dîner. Si la carte du ciel s’est déchirée au scénario 11, le jet passe à DD 16.',
              rate: 'en plus du choix habituel entre Coque et Santé, le navire se posera loin de la machine.'
            }
          ]}
        />

        <BookHeading>La corde s’use</BookHeading>
        <p>
          Le personnage a rattrapé la corde, qui frotte maintenant contre le bord de la coque. Les brins cèdent un à un sous ses yeux. Plus bas, Helvion lève la clé : il a presque fini. Le joueur qui tient la corde doit choisir tout de suite.
        </p>
        <p>
          S’il veut le remonter, changer la corde et le renvoyer, Calara secoue la tête. « On dépasse Secunda dans quelques minutes. Il finit maintenant, ou on part de travers. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Remonter Helvion maintenant',
              prix: '1 point de Coque',
              suite: 'Il est sauvé, et il râle pendant toute la remontée. On corrige la direction à la barre, en forçant, et la plaque tordue déchire la coque autour d’elle.'
            },
            {
              quoi: 'Le laisser finir',
              suite: 'La plaque est redressée et la Coque ne perd rien. Au dernier tour de clé, la corde casse, et Helvion part à la dérive.'
            }
          ]}
        />
        <Choix
          titre="Si la corde a cassé"
          options={[
            {
              quoi: 'Sauter avec une autre corde',
              test: 'Athlétisme DD 15',
              suite: 'Le personnage attrape Helvion, et on les ramène ensemble. S’il lui manque de 1 à 4 points, il le sauve aussi, mais il heurte la coque et perd 1d6 de Santé.',
              rate: 'à 5 points ou plus, il revient seul, avec une Blessure. Helvion est perdu.'
            },
            {
              quoi: 'Ne pas sauter',
              suite: 'Helvion est perdu. C’est pareil si quelqu’un coupe la corde.'
            }
          ]}
        />

        <BookHeading>Si Helvion est perdu</BookHeading>
        <p>
          Posez les dés et parlez lentement. Helvion s’éloigne sans vitesse, et on distingue longtemps son visage. Il tend la main vers la rambarde, déjà trop loin. Alors il montre la plaque du doigt, et il insiste, jusqu’à ce que quelqu’un aille la contrôler.
        </p>
        <p>
          La plaque a tenu. Le compas d’Helvion, son outil de tous les jours, est resté accroché à la rambarde, et un personnage peut le garder. Demandez aux joueurs si quelqu’un veut dire un mot avant de reprendre la route.
        </p>
        <Autrement titre="Si un personnage descend à la place d’Helvion">
          <p>
            Helvion refuse, puis il regarde ses mains et lui tend la clé. Prévenez le joueur du danger de mort. Les jets sont les mêmes : un compagnon tient la corde et, si elle casse, un autre peut sauter.
          </p>
          <p>
            Si personne ne le rattrape, Helvion plonge avec la dernière corde du bord, trop fine pour deux. Il la noue autour du personnage, qu’on remonte avec une Blessure, et c’est lui que le Vide emporte.
          </p>
        </Autrement>
        <Autrement titre="Si personne ne veut sortir">
          <p>
            La Coque perd 1 point, et les deux autres postes se jouent normalement. Helvion range la corde.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Entre les deux lunes">
        <p>
          Le navire arrive à la hauteur de Secunda, à mi-chemin. Lisez ce texte sans vous presser, surtout si le groupe vient de perdre quelqu’un.
        </p>
        <ALire>
          <p>
            Secunda passe sur votre gauche, si près qu’elle cache la moitié des étoiles. De loin, elle avait l’air lisse. Vous voyez maintenant des montagnes blanches aux arêtes coupantes et des plaines de poussière sans une seule trace. Sa lumière descend par les écoutilles jusque dans la coursive.
          </p>
          <p>
            Puis tout ce qui flottait à bord se met à bouger. Une cuillère, puis un bonnet oublié, traversent le pont vers l’avant. Devant le navire, Masser remplit déjà tout un pan du ciel. Elle vient de vous attraper.
          </p>
        </ALire>
        <p>
          Aude demande si les Khajiits, le peuple des hommes-chats, disent vrai sur les lunes. Pour eux, ce sont deux dieux, Jone la petite et Jode la grande. Leurs bébés naissent tous minuscules et semblables, puis chacun grandit selon les lunes de sa naissance. L’un marchera comme un homme, l’autre aura quatre pattes et la taille d’un tigre. Un personnage khajiit peut lui raconter tout cela lui-même et dire sous quelles lunes il est né. Sinon, Irius ou Calara s’en charge.
        </p>
        <p>
          Il reste quelques heures. Laissez les joueurs jouer une dernière scène entre eux, à la barre ou près du hamac d’un blessé. Helvion s’est endormi contre la porte du cœur. S’il est mort, sa couverture est pliée dans un coin, au carré, et personne n’ose la prendre malgré le froid.
        </p>
      </BookSection>

      <BookSection title="L’arrivée sur la lune">
        <p>
          Tout le monde s’entasse dans la cabine de la barre, Aude à moitié assise sur Silene.
        </p>
        <ALire>
          <p>
            La lune remplit toute la vitre. Des montagnes rouges défilent des deux côtés, puis des cratères assez larges pour contenir une ville, puis une plaine de cendre sans fin. Une petite tache noire court sur cette plaine et vient à votre rencontre. C’est l’ombre de votre navire.
          </p>
          <p>
            Votre poids vous retombe d’un coup dans les genoux. Une gourde qui flottait depuis la veille s’écrase au sol. Les vitres tremblent. « Attachez-vous ! » crie quelqu’un. Des courroies pendent le long de la cloison, à portée de main. L’ombre grandit, et elle a maintenant la taille du navire.
          </p>
        </ALire>
        <p>
          Demandez à un joueur d’annoncer les points de Coque restants.
        </p>

        <BookHeading>Avec 2 points de Coque ou plus</BookHeading>
        <p>
          Le ventre du navire touche, rebondit deux fois au ralenti, puis trace un long sillon dans la cendre. Il s’immobilise presque droit, sans un blessé. Il pourra ramener le groupe s’il garde ces 2 points jusqu’à la fin.
        </p>

        <BookHeading>Avec 0 ou 1 point de Coque</BookHeading>
        <p>
          Une plaque s’arrache au premier choc, et dix autres la suivent. Le navire laboure la plaine et se couche sur le flanc. Chaque personnage perd 1d6 de Santé. Les deux cristaux sont intacts et l’air tient à bord, mais aucun retour n’est possible sans réparation.
        </p>
        <Autrement titre="Si le navire se pose loin de la machine">
          <p>
            Le navire manque le cratère de la machine si le jet de barre a été raté pendant la réparation, ou si les calculs d’Irius étaient faux ou non vérifiés au scénario 10. La marche sera plus longue. Le scénario 13 commencera avec 5 crans d’air au lieu de 6, un seul de moins même si les deux erreurs se cumulent.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier matin sur Masser">
        <p>
          Gardez un quart d’heure pour cette fin. Personne n’est encore sorti de la cabine.
        </p>
        <ALire>
          <p>
            Le navire ne bouge plus. Le métal craque en refroidissant, puis il se tait lui aussi. Dehors, la cendre que vous avez soulevée retombe lentement, comme de la neige. Quelqu’un détache sa courroie, et la boucle tinte très fort dans le silence.
          </p>
          <p>
            Peu à peu, la poussière s’éclaircit et laisse passer une lumière rousse. Le soleil se lève dans un ciel tout noir, au milieu des étoiles. Devant vous, une plaine rouge s’étend jusqu’à une longue crête de roche. Rien n’y bouge.
          </p>
        </ALire>
        <p>
          Irius a la main à plat sur la vitre. « On y est. Pardon, vous le voyez bien. C’est pour moi que je le dis. » Il attend ce matin depuis vingt ans, et il lui faut un moment avant de pouvoir montrer la crête. « Le bord du cratère. La machine est dessous. L’entrée doit être de notre côté, au pied de la roche. On la trouve, on descend, et votre petit cristal fait le reste. »
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Calara ouvre son carnet à la dernière page. Il avait préparé une phrase pour ce matin, après en avoir barré plusieurs. Elle lit la seule qui reste. « On y est. » Elle garde le doigt dessous un moment, puis elle explique où chercher l’entrée.
          </p>
        </Autrement>
        <p>
          « On a combien de temps ? » demande Aude. Aujourd’hui et cette nuit, car Nirn verra encore un mince croissant de Masser ce soir, et plus rien demain. Au-delà de la vitre, tous les livres s’arrêtent, et personne à bord ne sait ce qu’on va trouver.
        </p>
        <Autrement titre="Si le groupe sait que Vaelion a un navire">
          <p>
            C’est le cas s’il a lu les papiers de Lucan, capturé ou tué au scénario 11. « L’archimage peut arriver ce soir ou dans une heure, rappelle Silene. Moi, je ne traînerais pas. » Sinon, gardez cette surprise pour le scénario 13.
          </p>
        </Autrement>
        <p>
          Laissez les personnages parler. Puis Corvus, encore agrippé à sa courroie, tire la manche du plus proche. « Est-ce qu’on voit la maison, d’ici ? » Aude a déjà le nez contre la vitre. « Elle est juste derrière nous. Il faut sortir. »
        </p>
        <p>
          Dans son coffret, le fragment vibre tout seul, tant la machine est proche. Sur le côté du pont, un levier abaisse la passerelle. Demandez quel personnage pose la main dessus, et arrêtez la partie là. Vaelion est à une dizaine d’heures derrière eux, mais ne le dites pas.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée cette nuit, et un deuxième +1 pour la fin de l’acte III. Notez les points de Coque restants, puis cochez dans cette liste ce qui est arrivé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Chaque personnage a une ancre.', change: 'La crier supprime le -2 d’un Sang-froid raté. À la fin, la machine peut en effacer une.', quand: 'Scénarios 13 à 15' },
            { fait: 'Le navire s’est posé avec 2 points de Coque ou plus.', change: 'Il ramènera tout le monde s’il garde ces 2 points.', quand: 'Scénario 15' },
            { fait: 'Le navire s’est écrasé.', change: 'Il faudra le réparer pour rentrer, et cela prend du temps.', quand: 'Scénarios 13 et 15' },
            { fait: 'Le navire s’est posé loin de la machine.', change: 'La lanterne commence à 5 crans d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La marque de l’officier brûle encore sur la porte du cœur.', change: 'Vaelion la suit et arrive un tour plus tôt.', quand: 'Scénario 14' },
            { fait: 'Un personnage a donné son nom à l’officier.', change: 'Le démon viendra réclamer un service à sa porte.', quand: 'Épilogue du scénario 15' },
            { fait: 'Helvion est vivant.', change: 'Il répare le navire sans jet et aide à tourner les anneaux de la machine.', quand: 'Scénarios 13 à 15' },
            { fait: 'Helvion s’est perdu dans le Vide.', change: 'Le groupe a son compas, mais devra tourner les anneaux sans lui. Réparer le navire demande un jet de Savoir (Dwemers) DD 14.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a dit à Calara et à Silene ce qu’il ferait de la machine.', change: 'Elles le lui rappelleront au moment de choisir.', quand: 'Scénario 15' },
            { fait: 'Le groupe connaît l’histoire des navires jamais rentrés de Masser.', change: 'Une femme lui demandera des nouvelles de l’un d’eux.', quand: 'Scénario 13' },
            { fait: 'Un personnage a promis à Vedran d’écrire le récit du voyage.', change: 'La fille de Vedran le lira à côté de la version officielle.', quand: 'Épilogue du scénario 15' },
            { fait: 'Le saboteur Lucan n’a été découvert qu’au décollage.', change: 'Il s’est enfui, et on entendra reparler de lui.', quand: 'Épilogue du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
