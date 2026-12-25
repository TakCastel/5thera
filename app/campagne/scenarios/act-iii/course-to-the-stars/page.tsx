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

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="Introduction">
        <p>
          Les personnages embarquent sur l’Espoir de Cyrodiil, un navire volant à coque dwemer, pour rejoindre Masser, la grande lune rouge. Une machine très ancienne y commande les lunes, et le groupe possède la clé qui peut la réveiller. Pendant ce temps, le Numidium, le géant de métal des Hauts-Elfes, marche sur la Cité impériale, et seule la lumière des lunes l’immobilise.
        </p>
        <p>
          La traversée occupe toute une nuit. Le navire décolle en pleine tempête, pénètre dans le Vide, l’espace glacé qui sépare Nirn de ses lunes, puis subit l’attaque d’une troupe de démons et doit être réparé en plein vol. Il atteindra Masser quoi qu’il arrive, et vous pouvez l’annoncer aux joueurs. L’enjeu porte sur son état à l’arrivée et sur le nombre de passagers encore en vie. Un navire trop endommagé s’écrase et ne peut plus ramener personne, tandis qu’un navire préservé à tout prix peut coûter la vie à un allié.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le départ ne peut pas être repoussé. Secunda, la petite lune blanche, passe ce soir devant Masser. Son attraction entraînera le navire jusqu’à mi-chemin, où celle de Masser prendra le relais. La nouvelle lune aura lieu dans deux jours et durera trois jours, pendant lesquels rien n’arrêtera le Numidium.
        </p>
        <p>
          Le navire tire sa puissance d’un gros cristal bleu, <strong>le cœur</strong>, rapporté d’Anvil au scénario 9. Ce cristal émet un chant continu qui, dans le Vide, porte jusqu’à l’Oblivion, le monde des Daedra. Mehrunes Dagon, le prince daedrique de la destruction, l’entendra et enverra un officier marquer le navire, afin de pouvoir le retrouver un jour. <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier du bord, connaît ce danger. Il l’a caché de peur que le voyage ne soit annulé et finira par l’avouer au cours du dîner (scène 4).
        </p>
        <p>
          <strong>Le fragment</strong>, le cristal de la taille d’un pouce découvert au scénario 6 dans l’Airain creux, est la clé de la machine lunaire. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage haut-elfe qui a reconstruit le Numidium, veut s’en emparer pour remplacer l’histoire du monde par une autre, où l’Empire n’existe pas. Il quittera Nirn quelques heures après le groupe, à bord de son propre navire volant. Il n’apparaît pas dans ce scénario.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Reprenez les points de Coque et le nombre d’avaries secrètes notés à la fin du scénario 11. Les deux plans suivants présentent le navire et peuvent être montrés aux joueurs dès l’embarquement.
        </p>
        <p>
          Le pont est à ciel ouvert, bordé d’une rambarde garnie de plaques de verre enchanté, qui retiennent l’air une fois dans le Vide. À l’avant, une cabine vitrée abrite la barre.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="pont" />
        <p>
          Deux écoutilles mènent sous le pont par des échelles. L’écoutille avant donne sur le dortoir, et l’écoutille arrière sur la réserve de vivres et d’outils. Les deux pièces sont reliées par la coursive, un couloir trop étroit pour que deux personnes s’y croisent. L’unique porte de la chambre du cœur s’ouvre au milieu de ce couloir.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="dessous" />

        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Sauf indication contraire, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit avec une complication mineure. Les jets des trois postes, les jets de Sang-froid et les jets de combat échouent en revanche dès qu’il manque un seul point. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="La Coque" label="Règle">
          <p>
            Les points de Coque mesurent la solidité du navire. Inscrivez leur total à la vue de tous et tenez-le à jour. Il en faut au moins 2 à l’arrivée pour se poser sans dommage et pouvoir rentrer. Avec 1 ou 0 point, le navire s’écrase sur Masser.
          </p>
          <p>
            Un navire à 0 point de Coque continue de voler. À partir de ce moment, chaque point qu’il devrait perdre inflige à la place 1d6 dégâts au personnage le plus proche.
          </p>
        </RuleBox>
        <RuleBox title="Les trois postes" label="Règle">
          <p>
            Au décollage (scène 2) et pendant la réparation (scène 6), trois postes doivent être tenus en même temps. Les joueurs se les répartissent à raison d’un personnage par poste, et chacun effectue un seul jet. Un personnage sans poste peut en aider un autre et lui donner un bonus de +2.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>La barre.</strong> Savoir (ciel et étoiles) ou Perception.</li>
            <li><strong>Le tissage.</strong> Altération ou Sang-froid. Les mages du bord se relaient autour du cœur et le calment par des sorts, sans quoi il s’emballerait.</li>
            <li><strong>Le pont.</strong> Athlétisme, pour les cordes et les écoutilles.</li>
          </ul>
          <p>
            Lorsqu’un jet est raté, même d’un point, le joueur choisit entre deux conséquences : le navire perd 1 point de Coque, ou son personnage protège le navire et subit 1d6 dégâts.
          </p>
          <p>
            Un poste laissé vide est tenu par un allié. Lancez 1d20 : sur un résultat de 10 ou moins, le navire perd 1 point de Coque.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. L’embarquement">
        <p>
          Le scénario commence en fin d’après-midi, dans la grande cave du bastion, la forteresse du groupe. La tempête frappe les panneaux de la cour, au-dessus du navire, et les ouvriers se dépêchent de charger les dernières caisses. Demandez à chaque joueur ce que son personnage range en dernier dans son sac.
        </p>

        <BookHeading>Les adieux</BookHeading>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> gardera le bastion en l’absence du groupe. Elle attend près de la passerelle le personnage qui lui a confié la veille le nom d’une personne à prévenir. Elle a appris ce nom par cœur, au cas où la feuille serait perdue, et promet de veiller à la porte jusqu’au retour du groupe. Si Dalia est morte, le caporal Tarn, son remplaçant, tient ce rôle avec moins d’assurance.
        </p>
        <p>
          Le secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj> coche les noms des voyageurs à mesure qu’ils embarquent. Devant celui du dernier personnage, sa plume s’arrête : une fois la liste complète, plus rien ne retardera le départ. Le joueur peut le rassurer ou cocher le nom lui-même.
        </p>

        <BookHeading>Les passagers</BookHeading>
        <p>
          Présentez les compagnons de voyage du groupe pendant qu’ils montent à bord.
        </p>
        <p>
          <strong>Helvion Sarn</strong>, un robuste artificier de cinquante-cinq ans, bougonne sans cesse et contrôle chaque pièce trois fois. Il a autrefois approuvé sans la vérifier une pompe de mine qui a tué deux hommes. Il donne sa propre couverture à un personnage, puis lui reproche de l’avoir mal pliée. Il risquera sa vie au cours de la scène 6.
        </p>
        <p>
          <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, magistère du Synode, l’une des deux grandes écoles de magie de l’Empire, dirige le tissage avec ses trois élèves. Aude a une vue perçante, et Tibère porte le sac de ses camarades en plus du sien. Corvus, le plus jeune, a peur d’embarquer et reste au pied de la passerelle jusqu’à ce qu’on vienne le chercher.
        </p>
        <p>
          <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> est l’espionne du Collège des Murmures, l’école rivale du Synode. Calara et elle ont conclu une trêve, mais refusent de s’adresser la parole et communiquent par l’intermédiaire d’Helvion.
        </p>
        <p>
          <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj></strong>, le savant à l’origine du voyage, s’installe près de la barre avec ses carnets. S’il est mort au scénario 11, Calara prend sa place et lit ses notes à voix haute. Elle fournit alors toutes les informations attribuées à Irius dans ce scénario.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, l’ambassadeur d’une grande famille d’Elfes noirs, embarque en tenue de cérémonie s’il est toujours l’allié du groupe.
        </p>

        <BookHeading>Le fragment</BookHeading>
        <p>
          Calara remet aux personnages le fragment, enfermé dans un coffret de plomb qui étouffe son chant. Demandez qui le porte. Si personne ne s’en charge, le coffret est déposé dans la réserve. Assurez-vous que les joueurs distinguent bien les deux cristaux : le fragment est la clé de la machine, le cœur fait voler le navire.
        </p>

        <BookHeading>Les sabotages</BookHeading>
        <p>
          Helvion descend allumer le cœur, ce qui révèle les avaries causées par le saboteur Lucan et passées inaperçues au scénario 11. Une pièce se met à vibrer, ou un signe de protection s’éteint sur la coque. Le navire perd 1 point de Coque par avarie, sans pouvoir descendre au-dessous de 2 points.
        </p>
        <p>
          Si le saboteur n’a jamais été démasqué, Helvion découvre une pièce sciée et ressort les bons de contrôle. Toutes les pièces endommagées ont été approuvées par le même homme, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un contrôleur apprécié de tout le chantier, qui travaillait en réalité pour les Hauts-Elfes. Lucan a déjà quitté la cave. Si les personnages veulent le poursuivre, Helvion les en dissuade. Le cœur est allumé et, s’il s’éteint, il ne pourra pas être rallumé le même soir. Or la route de Masser n’est ouverte que cette nuit. Lucan parvient donc à s’enfuir.
        </p>
      </BookSection>

      <BookSection title="2. Le décollage">
        <p>
          Lorsque tous les passagers sont à bord, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Les panneaux de la cour basculent, et l’eau de pluie accumulée se déverse sur le pont. Une note grave monte de la cale et fait vibrer les cordages. Le navire s’élève lentement entre les échafaudages.
          </p>
          <p>
            Une rafale s’engouffre alors dans l’ouverture et le couche sur le côté. La coque racle la pierre dans une pluie d’étincelles. Sous le pont, un cri retentit et la note se dérègle. Une corde épaisse comme un bras se rompt et fouette l’air à hauteur de visage.
          </p>
        </ALire>
        <p>
          Demandez aux joueurs de se répartir les trois postes. Chaque jet a un DD de 13.
        </p>
        <p>
          <strong>La barre.</strong> Le pilote doit redresser le navire et le faire passer par l’ouverture sans en heurter le bord. Il bénéficie d’un bonus de +2 si les calculs d’Irius ont été vérifiés et trouvés justes au scénario 10.
        </p>
        <p>
          <strong>Le tissage.</strong> Calara et ses trois élèves ont pris peur et ne chantent plus en rythme. Le personnage doit leur donner la mesure pour que leurs voix s’accordent de nouveau.
        </p>
        <p>
          <strong>Le pont.</strong> Le personnage doit attraper et nouer la corde rompue, puis refermer l’écoutille arrière, par laquelle l’eau envahit la réserve.
        </p>

        <BookHeading>Si l’armée ennemie assiège le bastion</BookHeading>
        <p>
          Si l’horloge du scénario 11 était pleine, des archers hauts-elfes postés hors des murs tirent sur le navire dès qu’il apparaît, et le jet du pont passe à DD 15. Prévenez les joueurs avant qu’ils ne choisissent leurs postes. Ce siège n’a pas lieu si la flotte impériale a attaqué Alinor, la capitale ennemie, car l’armée est alors repartie la défendre.
        </p>

        <BookHeading>Quitter le bastion</BookHeading>
        <p>
          Une fois les trois jets effectués, le navire sort de la cave. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            La cour s’éloigne sous la coque. Des dizaines de personnes y agitent leur bonnet sous l’averse, autour d’un petit homme immobile qui tient une liste contre sa poitrine. Près de la porte, une lanterne est levée à bout de bras. Sa lueur reste visible jusqu’à ce que les nuages recouvrent la forteresse.
          </p>
        </ALire>
        <p>
          Le petit homme est Caeso, et la lanterne est celle de Dalia ou de Tarn. Si un personnage leur répond par une lumière ou un sort, la lanterne se balance en retour.
        </p>
      </BookSection>

      <BookSection title="3. Au-dessus des nuages">
        <p>
          Après quelques minutes dans la grisaille, le navire dépasse la tempête et les passagers se rassemblent sur le pont.
        </p>
        <ALire>
          <p>
            La pluie cesse brusquement, et une lumière dorée inonde le pont. Le soleil se couche sur une mer de nuages blancs, parcourue d’éclairs, qui s’étend jusqu’à l’horizon. Devant la proue se dresse Masser, un disque immense d’un rouge presque noir, devant lequel glisse la petite lune blanche.
          </p>
          <p>
            Une trouée révèle la Cité impériale, minuscule au bord de son lac. Dans la plaine voisine brille un point de laiton immobile. Les nuages se referment. À la trouée suivante, le point s’est rapproché de la ville.
          </p>
        </ALire>
        <p>
          Ce point est le Numidium, qui avance chaque fois qu’un nuage lui cache la lune. Si les joueurs ne le comprennent pas, Calara le leur explique, car elle mesure depuis un moment la durée de chaque déplacement. Elle ajoute que, dans deux jours, le géant n’aura plus besoin des nuages.
        </p>

        <BookHeading>Les ancres</BookHeading>
        <p>
          À chaque trouée, Corvus cherche des yeux la vallée où sa mère tient une auberge. Il lui a écrit qu’il partait recopier des livres, et demande aux personnages si l’on peut apercevoir le navire d’en bas. Demandez ensuite à chaque joueur le lieu ou la personne que son personnage cherche à son tour. Il peut s’agir d’une maison, d’un proche ou de l’auberge de Puits-Maigre, où le groupe s’est réfugié au scénario 3. C’est son <strong>ancre</strong>, la raison pour laquelle il veut rentrer. Chaque joueur note la sienne sur sa fiche.
        </p>
        <RuleBox title="L’ancre" label="Règle">
          <p>
            Un personnage qui rate un jet de Sang-froid subit un malus de -2 à tous ses jets, et un allié doit normalement consacrer son action à le rassurer. Désormais, il suffit qu’un allié lui crie son ancre, par exemple « Pense à l’auberge de ta mère ! ». Le malus disparaît aussitôt, et l’allié conserve son action.
          </p>
          <p>
            Cette règle s’applique jusqu’à la fin de la campagne. N’annoncez pas aux joueurs que la machine pourra effacer définitivement une ancre au scénario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. La nuit dans le Vide">
        <p>
          Le navire quitte le ciel de Nirn et vole plusieurs heures sans incident. Chaque personnage récupère 1d6 points de Santé et 2 points de Magie.
        </p>
        <ALire>
          <p>
            Le vent tombe tout à fait. Les plaques de verre s’illuminent une à une le long de la rambarde, et tout ce qui n’est pas attaché quitte lentement le sol. Une goutte d’eau de la taille d’une noix, échappée d’une gourde, flotte devant le visage de Tibère.
          </p>
          <p>
            Des étoiles brillent de tous côtés, jusque sous la coque. Derrière le navire flotte Nirn, une sphère bleue à moitié plongée dans la nuit. Entre les nuages, les lumières des villes s’allument. De la mer au grand lac, une longue bande reste obscure.
          </p>
        </ALire>
        <p>
          Cette bande correspond au trajet du Numidium depuis la côte. Si on l’interroge, Helvion y montre du doigt l’emplacement de Kvatch, une ville que le géant a détruite.
        </p>

        <BookHeading>Le vertige</BookHeading>
        <p>
          Les passagers ne pèsent presque plus rien et se déplacent en se tirant aux cordes. Chaque personnage effectue un jet de Sang-froid DD 12. En cas d’échec, il se cramponne à ce qu’il trouve et subit le malus habituel de -2 jusqu’à ce qu’un allié crie son ancre, ce qui permet aux joueurs d’essayer la règle. Notez les personnages qui réussissent, car ils auront un bonus à la barre au cours de la scène 6.
        </p>

        <BookHeading>Le dîner</BookHeading>
        <p>
          Le repas se prend dans la coursive, pendant qu’Aude et Tibère veillent sur le cœur. Pour ne pas flotter, les convives s’installent en file, le dos calé contre une cloison et les genoux contre l’autre. Lorsque quelqu’un veut passer, toute la file doit se lever et reculer jusqu’à la réserve. Montrez cette étroitesse aux joueurs, car les personnages se battront peut-être ici au cours de la scène 5.
        </p>
        <p>
          <strong>Les navires disparus.</strong> Irius porte un toast aux Mananautes, les anciens explorateurs de l’Empire, qui gagnaient Masser deux fois par an. Une année, aucun de leurs navires n’est revenu, et il cherche depuis vingt ans ce qui leur est arrivé. Veillez à ce que les joueurs retiennent cette histoire : une femme les interrogera sur l’un de ces navires au scénario 13. Le récit inquiète Corvus, qui demande comment eux-mêmes rentreront. Irius lui explique que le retour ne dépend pas des lunes. Nirn attire le navire, qui pourra redescendre n’importe quel soir.
        </p>
        <p>
          <strong>L’avenir de la machine.</strong> Calara et Silene se disputent par l’intermédiaire d’Helvion, qui finit par refuser de répéter leurs propos. Obligées de se parler, elles exposent leurs positions. Calara veut conserver la machine et l’étudier lorsque le géant sera arrêté. Silene veut la détruire et en brûler les plans, car le premier qui les volerait pourrait en construire une autre. Elles demandent ensuite l’avis des personnages. Notez précisément leurs réponses, que les deux femmes leur rappelleront au scénario 15, lorsqu’il faudra choisir.
        </p>
        <p>
          <strong>Le récit du voyage.</strong> Si Vedran est à bord, il cherche quelqu’un pour en écrire la chronique. Les anciens de sa famille feront consigner que personne n’a eu peur, et il voudrait que sa fille puisse lire aussi la vérité, avec les erreurs et les morts. Il ne peut pas s’en charger lui-même, car nul ne croit les écrits d’un ambassadeur. Notez le nom du personnage qui accepte, pour l’épilogue du scénario 15.
        </p>

        <BookHeading>L’aveu d’Helvion</BookHeading>
        <p>
          À la fin du repas, Helvion n’a toujours pas touché à son assiette. Derrière la porte, le chant du cœur s’amplifie depuis une heure. L’artificier finit par avouer que le journal dwemer de l’Airain creux, dont est tirée la date du départ, contenait onze avertissements dans ses marges, et qu’il a demandé aux traducteurs de les omettre. Dans le Vide, le cœur s’entend de très loin et attire des créatures. Il espérait que le navire serait trop petit pour les intéresser. Si on lui demande pourquoi il s’est tu, il baisse les yeux. « Si je vous l’avais dit, vous seriez restés à terre. »
        </p>
        <p>
          Calara n’en savait rien, et ses trois élèves passent la nuit auprès du cœur. Elle entre dans une colère froide, qu’Helvion supporte sans protester, comme tous les reproches qu’on lui adresse. Faire demi-tour reviendrait à manquer la seule nuit où la route de Masser est ouverte, et il est impossible de faire taire le cœur sans arrêter le navire. Les personnages peuvent en revanche se préparer. S’ils organisent des tours de garde et s’attachent à la rambarde, le jet de Perception au début de la scène 5 est à DD 12. S’ils ne prennent aucune précaution, ils ne sont pas attachés et ce jet passe à DD 15. Notez également s’ils pensent à fermer les écoutilles.
        </p>

        <BookHeading>Les trous dans le ciel</BookHeading>
        <p>
          Après le repas, les personnages remontent sur le pont. Aude vient y monter la garde, à l’arrière, tandis que Calara et Corvus rejoignent Tibère auprès du cœur. Irius raconte aux personnages l’origine des étoiles. Lors de la création du monde, certains dieux comprirent qu’ils y perdraient leurs forces et s’enfuirent à travers le ciel. Chacun y laissa un trou, dont le plus grand est le soleil, et c’est par ces ouvertures que la lumière et la magie se déversent sur Nirn. Irius rêve depuis l’enfance de voir ce qui se trouve de l’autre côté. Un personnage peut lui répondre par une légende de son propre peuple.
        </p>
        <p>
          Si Irius est mort, Calara lit cette légende dans ses carnets avant de descendre au tissage. Elle y trouve une note en marge : Irius comptait lui demander si l’on pouvait voir à travers les trous. Elle reconnaît qu’elle l’ignore. La scène 5 commence peu après.
        </p>
      </BookSection>

      <BookSection title="5. L’attaque du navire">
        <p>Lorsque Aude appelle les personnages, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Aude tend le bras vers un point rouge, un peu à gauche de Nirn. « Il y a une étoile qui grossit. » Le point s’étire, puis se déchire.
          </p>
          <p>
            Une secousse soulève le navire et projette tout le monde contre la rambarde. Un grincement de métal monte de la coque. Un trou béant s’est ouvert dans le ciel, et il en sort une lueur de forge et une odeur de brûlé. Des centaines de petites créatures ailées en jaillissent et foncent vers le pont.
          </p>
        </ALire>
        <p>
          Ces créatures sont des diablotins au service de Mehrunes Dagon. Elles ouvrent la voie à un officier, qui arrive au deuxième tour et veut graver une marque sur la porte de la chambre du cœur. Le grincement provient d’une plaque de la coque, tordue par la secousse. Personne ne s’en aperçoit avant la fin du combat.
        </p>
        <p>
          Le trou ne reste ouvert que quatre tours, et le combat ne dure pas davantage. Les personnages n’ont pas à vaincre tous leurs adversaires. Ils doivent limiter les dégâts infligés à la Coque, protéger les mages et tenir l’officier à l’écart de la porte jusqu’à la fin du quatrième tour.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="attaque" />

        <BookHeading>Mettre le combat en place</BookHeading>
        <p>
          Avant le premier tour, chaque joueur effectue un jet de Perception, à DD 12 si le groupe s’est préparé et à DD 15 dans le cas contraire. À chaque tour, les personnages qui ont réussi agissent d’abord, puis les adversaires, puis les personnages qui ont échoué.
        </p>
        <p>
          Décrivez ensuite la situation aux joueurs. La plupart des diablotins s’abattent sur le pont et rongent les signes de protection de la coque, tandis que les autres se dirigent vers les écoutilles. Dans la chambre du cœur, Calara, Tibère et Corvus poursuivent le tissage. S’ils s’interrompaient pour se défendre, le cœur s’emballerait. Demandez à chaque joueur si son personnage se bat sur le pont ou descend dans la coursive.
        </p>
        <p>
          Les diablotins combattent en nuées, et chaque nuée compte comme un seul adversaire, qui s’en prend au personnage le plus proche. Les alliés se défendent sans jet de dé. Silene et Vedran peuvent chacun, une seule fois pendant le combat, donner un bonus de +2 à un personnage voisin.
        </p>

        <BookHeading>Le pont</BookHeading>
        <p>
          Les personnages présents sur le pont protègent la Coque en éliminant les nuées. Celui qui tente un saut ou une escalade effectue un jet d’Athlétisme DD 13. En cas d’échec, il passe par-dessus bord. S’il est attaché, il remonte seul, mais perd son action suivante. Sinon, il subit 1d6 dégâts par tour jusqu’à ce qu’un compagnon consacre une action à lui lancer une corde.
        </p>

        <BookHeading>La coursive</BookHeading>
        <Plan id="act-iii/course-to-the-stars" cle="coursive" />
        <p>
          Les personnages présents dans la coursive protègent les mages. Le couloir est si étroit qu’un seul personnage, debout devant la porte du cœur, suffit à arrêter les diablotins, sans jet.
        </p>

        <BookHeading>Le fragment comme appât</BookHeading>
        <p>
          Le chant du fragment est plus clair que celui du cœur. Si un personnage ouvre le coffret et garde le cristal en main, toutes les nuées se jettent sur lui et délaissent la coque et les mages. L’officier n’y prête aucune attention.
        </p>

        <RuleBox title="Déroulement du combat" label="Règle">
          <p>
            Appliquez les événements suivants dans l’ordre. Les effets de fin de tour se produisent lorsque tous les participants ont agi.
          </p>
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Tour</th>
                  <th>Au cours du tour</th>
                  <th>À la fin du tour</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1</strong></td>
                  <td>Une nuée apparaît pour deux personnages, en arrondissant au supérieur. La première entre dans la coursive, les autres attaquent le pont. Des écoutilles fermées la retiennent pendant ce tour, qu’elle passe à les ronger.</td>
                  <td>Aucun effet.</td>
                </tr>
                <tr>
                  <td><strong>2</strong></td>
                  <td>L’officier se pose à l’arrière du pont et s’adresse au groupe.</td>
                  <td>S’il reste une nuée sur le pont, la Coque perd 1 point. Si une nuée se trouve dans la coursive et que personne ne la garde, Tibère est gravement blessé et ne peut plus tisser de la nuit. Si les écoutilles étaient fermées, Tibère n’est menacé qu’à la fin du tour 3.</td>
                </tr>
                <tr>
                  <td><strong>3</strong></td>
                  <td>Une dernière nuée arrive sur le pont. L’officier descend par l’écoutille arrière, qu’il arrache si elle est fermée, et marche vers la porte du cœur.</td>
                  <td>S’il reste une nuée sur le pont, la Coque perd 1 point. Si les écoutilles étaient fermées, vérifiez maintenant si Tibère est blessé.</td>
                </tr>
                <tr>
                  <td><strong>4</strong></td>
                  <td>L’officier poursuit son avance ou son combat.</td>
                  <td>S’il a atteint la porte, il y grave sa marque. Dans tous les cas, il rappelle ses diablotins et le combat s’achève.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si l’officier est chassé avant la fin du tour 4, le trou se referme, les nuées s’enfuient et le combat s’achève aussitôt.
          </p>
        </RuleBox>

        <BookHeading>L’officier</BookHeading>
        <p>
          Au tour 2, un guerrier en armure noire sort du trou et descend vers le navire en marchant dans le Vide comme sur un escalier. C’est un Drémora, un soldat daedra, dont le grade de kynreeve équivaut à celui de capitaine. Il s’adresse à celui qui semble commander. « Mehrunes Dagon a entendu chanter votre pierre. Je viens poser sa marque sur ce navire. Laissez-moi faire, et je rappelle mes diablotins. »
        </p>
        <p>
          Il tient parole et ne frappe que ceux qui l’attaquent ou lui barrent le passage. Si les personnages l’interrogent sur la marque, il répond franchement qu’elle permettra à son maître de retrouver le navire. S’ils le laissent passer, il rappelle aussitôt ses diablotins, grave la marque et s’en va. S’ils veulent l’en empêcher, prévenez les joueurs qu’aucun personnage ne peut le vaincre seul et qu’il suffit de le retarder. Ils disposent pour cela de plusieurs moyens.
        </p>
        <p>
          <strong>Barrer la coursive.</strong> Au tour 3, puis de nouveau au tour 4, un personnage posté devant la porte consacre son action à un jet de Défense DD 12. En cas de réussite, l’officier le frappe sans pouvoir avancer. En cas d’échec, l’officier l’écarte de son chemin, et un compagnon placé derrière lui peut tenter le même jet. Si ce compagnon échoue aussi, ou s’il n’y a personne, l’officier atteint la porte. S’il est arrêté pendant ces deux tours, il repart sans l’avoir touchée.
        </p>
        <p>
          <strong>Le provoquer en duel.</strong> Un Drémora ne refuse jamais un duel. L’officier oublie la porte et ne combat plus que son adversaire. Si ce dernier est encore debout à la fin du tour 4, l’officier le salue et s’en va. Si le personnage tombe ou abandonne, ou si quelqu’un intervient, l’officier reprend son avance.
        </p>
        <p>
          <strong>Le jeter par-dessus bord.</strong> Le groupe n’a droit qu’à une tentative, au tour 2, pendant que l’officier se trouve à l’arrière du pont, juste devant le trou. Un personnage doit réussir un jet d’Athlétisme DD 16. En cas de réussite, l’officier bascule dans le trou, qui se referme sur lui, et le combat s’achève. Si le jet est raté, même d’un point, l’officier saisit le poignet du personnage et le tord, ce qui inflige 1d10 dégâts, puis il descend sous le pont au tour suivant.
        </p>
        <p>
          <strong>Négocier.</strong> L’officier accepte de renoncer à la marque si l’un des personnages lui donne son propre nom de plein gré. Son maître retrouvera alors une personne plutôt qu’un navire. Avant que le joueur n’accepte, prévenez-le que donner son nom à un démon revient à lui devoir un service. Si le marché est conclu, l’officier répète le nom avec soin, rappelle ses diablotins et s’en va. Il viendra réclamer son dû à la fin de la campagne.
        </p>

        <BookHeading>La marque</BookHeading>
        <p>
          L’officier trace la marque du bout du doigt, et le métal de la porte rougeoie. Les démons ne s’en serviront pas avant l’épilogue de la campagne. La lueur traverse toutefois la coque, et Vaelion la suivra de loin, ce qui le fera arriver un tour plus tôt au scénario 14.
        </p>
        <p>
          Après le combat, les personnages peuvent tenter d’effacer la marque avec un jet d’Altération ou de Savoir (Daedra) DD 15. Chacun n’a droit qu’à un essai, qui lui coûte 3 points de Magie ou 1d6 points de Santé, même en cas d’échec. La marque s’éteint à la première réussite. Si tous échouent, elle continue de brûler.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si tous les personnages sont à terre, l’officier grave sa marque et rappelle ses diablotins. Les mages soignent ensuite les personnages, qui conservent chacun leur Blessure.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au tour 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Un sort de zone lui inflige toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', nombre: '1, au tour 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour. Son armure réduit de 1 les dégâts de chaque coup reçu. Accepte tous les duels.' }
        ]}
      />

      <BookSection title="6. La réparation">
        <p>
          Les personnages ont le temps de se soigner. Chacun récupère 1d6 points de Santé et 2 points de Magie. Si Tibère est blessé, Silene le porte jusqu’à son hamac, et Calara la remercie sans passer par Helvion.
        </p>
        <p>
          Irius remarque alors que Masser glisse vers le bord de la vitre. À cause de la plaque tordue, le navire dévie. Dans moins d’une heure, lorsqu’il passera à la hauteur de Secunda, il devra pointer droit sur Masser, faute de quoi il la manquera et se perdra dans le Vide.
        </p>
        <p>
          La plaque ne peut être redressée que de l’extérieur, à la clé. Elle se trouve juste sous la rambarde, où le verre enchanté retient encore assez d’air pour respirer. Helvion s’est déjà noué une corde autour de la taille, mais ses mains tremblent, et Calara refait le nœud sans un mot. Il a posé lui-même cette plaque, la septième en partant de l’arrière, et refuse que quelqu’un d’autre paie pour le danger qu’il a caché. Deux coups sur la corde signifieront qu’il faut le remonter, et trois qu’il faut la couper. Il est impossible de remplacer la corde par une chaîne, car les chaînes, trop lourdes, sont restées au bastion.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="corde" />

        <BookHeading>Les trois postes</BookHeading>
        <p>
          Les personnages se répartissent de nouveau trois postes, mais celui de la corde remplace celui du pont. Résolvez-le en premier.
        </p>
        <p>
          <strong>La corde.</strong> Un personnage retient Helvion avec un jet d’Athlétisme ou de Survie DD 14. Tenir la corde à deux ou la doubler donne un bonus de +2, mais ne l’empêche pas de s’user, car le bord de la coque est tranchant. En cas de réussite, Helvion redresse la plaque et remonte sain et sauf. Si le jet est raté, même d’un point, le choix habituel entre Coque et Santé ne s’applique pas. Helvion glisse, et la situation se poursuit dans « La corde s’use ».
        </p>
        <p>
          <strong>Le tissage.</strong> Un jet d’Altération ou de Sang-froid DD 14 maintient le cœur stable pendant le virage. Le DD passe à 16 si Tibère est blessé.
        </p>
        <p>
          <strong>La barre.</strong> Un jet de Savoir (ciel et étoiles) ou de Perception DD 14 ramène le navire dans l’axe de Masser. Le pilote bénéficie d’un bonus de +2 s’il a résisté au vertige au cours de la scène 4. Le DD passe à 16 si la carte du ciel a été déchirée au scénario 11. Si le jet est raté, le navire se pose loin de la machine, en plus du choix habituel entre Coque et Santé.
        </p>

        <BookHeading>La corde s’use</BookHeading>
        <p>
          Le personnage a retenu la corde de justesse, mais elle frotte contre le bord de la coque et ses brins cèdent un à un. En contrebas, Helvion fait signe qu’il a presque terminé. Le navire dépassera Secunda dans quelques minutes, et le temps manque pour remonter l’artificier, changer la corde et le renvoyer. Le joueur dont le personnage tient la corde doit se décider immédiatement.
        </p>
        <p>
          S’il remonte Helvion, celui-ci est sauvé, mais la plaque reste tordue. Il faut forcer sur la barre pour corriger le cap, la plaque déchire la coque, et le navire perd 1 point de Coque. S’il le laisse finir, la plaque est redressée et la Coque reste intacte, mais la corde se rompt au dernier tour de clé et Helvion part à la dérive.
        </p>
        <p>
          Un personnage peut alors s’attacher à une autre corde et sauter à sa suite, en effectuant un jet d’Athlétisme DD 15. En cas de réussite, tous deux sont ramenés à bord. S’il manque de 1 à 4 points, Helvion est également sauvé, mais le personnage heurte la coque et subit 1d6 dégâts. En cas d’échec, le personnage est remonté seul, avec une Blessure, et Helvion est perdu. L’artificier est aussi perdu si personne ne saute ou si quelqu’un coupe la corde.
        </p>

        <BookHeading>Si Helvion est perdu</BookHeading>
        <p>
          Helvion s’éloigne lentement, et son visage reste longtemps visible. Il tend d’abord la main vers la rambarde, puis désigne la plaque avec insistance jusqu’à ce que quelqu’un aille la contrôler. Elle a tenu. Son compas est resté accroché à la rambarde, et un personnage peut le garder. Laissez aux joueurs le temps de lui rendre hommage avant de reprendre la route.
        </p>

        <BookHeading>Si un personnage prend la place d’Helvion</BookHeading>
        <p>
          Helvion commence par refuser, puis regarde ses mains et cède la clé. Prévenez le joueur que son personnage risque la mort. Les jets restent les mêmes : un compagnon tient la corde et, si elle se rompt, un autre peut sauter. Si personne ne rattrape le personnage, Helvion plonge avec la dernière corde du bord, trop fine pour ramener deux personnes. Il la noue autour du personnage, qui est remonté avec une Blessure, et se perd lui-même dans le Vide.
        </p>

        <BookHeading>Si personne ne sort</BookHeading>
        <p>
          Le pilote doit forcer sur la barre malgré la plaque tordue, qui déchire la coque. Le navire perd 1 point de Coque, et les postes du tissage et de la barre se jouent normalement.
        </p>
      </BookSection>

      <BookSection title="7. Entre les deux lunes">
        <p>
          Le navire atteint Secunda, à mi-chemin de sa destination. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Secunda défile à gauche du navire et masque la moitié des étoiles. Des montagnes blanches aux arêtes vives s’y dressent au-dessus de plaines de poussière sans la moindre trace. Sa clarté tombe par les écoutilles et éclaire la coursive.
          </p>
          <p>
            Soudain, tous les objets qui flottaient à bord dérivent vers l’avant. Une cuillère traverse le pont, suivie d’un bonnet. Au-delà de la proue, Masser occupe un pan entier du ciel.
          </p>
        </ALire>
        <p>
          L’attraction de Masser vient de prendre le relais. Aude voudrait savoir si ce que les Khajiits, le peuple des hommes-chats, racontent des lunes est vrai. Ils y voient deux dieux, Jone la petite et Jode la grande. Leurs enfants naissent tous minuscules et semblables, puis grandissent selon la position des lunes à leur naissance : certains marchent comme des hommes, d’autres deviennent des quadrupèdes de la taille d’un tigre. Un personnage khajiit peut le lui expliquer et révéler sous quelles lunes il est né. À défaut, Irius ou Calara s’en charge.
        </p>
        <p>
          Il reste quelques heures de voyage, que les personnages peuvent consacrer à une conversation à la barre ou au chevet d’un blessé. Helvion dort, adossé à la porte du cœur. S’il est mort, la couverture qu’il avait donnée au moment d’embarquer est pliée dans un coin, et personne n’ose s’en servir malgré le froid.
        </p>
      </BookSection>

      <BookSection title="8. L’arrivée sur Masser">
        <p>
          Tous les passagers se rassemblent dans la cabine de la barre.
        </p>
        <ALire>
          <p>
            La lune rouge emplit toute la vitre. Des montagnes défilent de part et d’autre, puis des cratères assez vastes pour contenir une ville, puis une plaine de cendre. Une petite tache noire y court à la rencontre du navire. C’est son ombre.
          </p>
          <p>
            Le poids revient d’un seul coup, et une gourde qui flottait depuis la veille s’écrase au sol. Les vitres tremblent. Quelqu’un crie de s’attacher. Des courroies pendent le long de la cloison, et l’ombre a maintenant la taille du navire.
          </p>
        </ALire>
        <p>
          L’atterrissage dépend des points de Coque restants. Demandez à un joueur d’en annoncer le total.
        </p>
        <p>
          <strong>Avec 2 points de Coque ou plus,</strong> le navire rebondit deux fois, trace un long sillon dans la cendre et s’immobilise presque droit. Personne n’est blessé. Il pourra ramener le groupe s’il conserve au moins 2 points jusqu’à la fin de la campagne.
        </p>
        <p>
          <strong>Avec 0 ou 1 point de Coque,</strong> les plaques de la coque s’arrachent au premier choc. Le navire laboure la plaine et se couche sur le flanc, et chaque personnage subit 1d6 dégâts. Le cœur et le fragment sont intacts et l’air reste à bord, mais le retour est impossible sans réparation.
        </p>

        <BookHeading>Si le navire se pose loin de la machine</BookHeading>
        <p>
          Le navire manque le cratère de la machine si le jet de barre de la scène 6 a été raté, ou si les calculs d’Irius étaient faux ou n’ont pas été vérifiés au scénario 10. La marche sera plus longue, et le scénario 13 commencera avec 5 crans d’air au lieu de 6. Cette perte reste de 1 cran même si les deux erreurs se cumulent.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>Avant que quiconque ne quitte la cabine, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Le navire est immobile. Le métal craque en refroidissant, puis le silence s’installe. Dehors, la cendre soulevée par l’atterrissage retombe avec la lenteur de la neige.
          </p>
          <p>
            La poussière se dissipe et laisse filtrer une lumière rousse. Le soleil se lève dans un ciel noir, au milieu des étoiles. Une plaine rouge et déserte s’étend jusqu’à une longue crête de roche.
          </p>
        </ALire>
        <p>
          Irius, qui attend ce moment depuis vingt ans, met un instant à retrouver la parole. Il désigne la crête, qui forme le bord du cratère. La machine se trouve dessous, et son entrée devrait être au pied de la roche, du côté du navire. Il suffira d’y descendre et d’utiliser le fragment. Si Irius est mort, Calara ouvre son carnet à la page qu’il avait préparée pour ce matin et en lit l’unique phrase : « On y est. » Elle donne ensuite les mêmes explications.
        </p>
        <p>
          Les personnages disposent de la journée et de la nuit. Un mince croissant de Masser sera encore visible depuis Nirn ce soir, et plus rien le lendemain. Personne à bord ne sait ce qui les attend dehors, car aucun livre n’en parle.
        </p>
        <p>
          Si les personnages ont lu les papiers de Lucan, capturé ou tué au scénario 11, ils savent que Vaelion possède un navire. Silene leur rappelle alors que l’archimage peut arriver à tout moment. Sinon, gardez cette révélation pour le scénario 13. Dans les deux cas, n’indiquez pas aux joueurs qu’il a une dizaine d’heures de retard sur eux.
        </p>
        <p>
          Corvus demande si l’on voit Nirn depuis la cabine. Aude lui répond qu’elle se trouve derrière le navire et qu’il faudra sortir pour la regarder. Dans son coffret, le fragment s’est mis à vibrer à l’approche de la machine. Un levier, sur le côté du pont, abaisse la passerelle. Le scénario s’achève lorsqu’un personnage y pose la main.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario, et un second +1 pour la fin de l’acte III.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les points de Coque restants et les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'Chaque personnage a une ancre.', change: 'La crier supprime le malus de -2 d’un Sang-froid raté. La machine pourra en effacer une à la fin de la campagne.', quand: 'Scénarios 13 à 15' },
            { fait: 'Le navire s’est posé avec 2 points de Coque ou plus.', change: 'Il peut ramener le groupe s’il conserve au moins 2 points.', quand: 'Scénario 15' },
            { fait: 'Le navire s’est écrasé.', change: 'Il doit être réparé avant le retour, ce qui prend du temps.', quand: 'Scénarios 13 et 15' },
            { fait: 'Le navire s’est posé loin de la machine.', change: 'La lanterne du groupe commence avec 5 crans d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La marque de l’officier brûle encore sur la porte du cœur.', change: 'Vaelion la suit et arrive un tour plus tôt.', quand: 'Scénario 14' },
            { fait: 'Un personnage a donné son nom à l’officier.', change: 'Le démon vient lui réclamer un service.', quand: 'Épilogue du scénario 15' },
            { fait: 'Helvion est vivant.', change: 'Il répare le navire sans jet et aide à tourner les anneaux de la machine.', quand: 'Scénarios 13 à 15' },
            { fait: 'Helvion s’est perdu dans le Vide.', change: 'Le groupe possède son compas, mais doit tourner les anneaux sans lui. Réparer le navire demande un jet de Savoir (Dwemers) DD 14.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a donné à Calara et à Silene son avis sur l’avenir de la machine.', change: 'Elles le lui rappellent au moment de choisir.', quand: 'Scénario 15' },
            { fait: 'Le groupe connaît l’histoire des navires disparus.', change: 'Une femme lui demande des nouvelles de l’un d’eux.', quand: 'Scénario 13' },
            { fait: 'Un personnage a promis à Vedran d’écrire le récit du voyage.', change: 'La fille de Vedran le lit en plus de la version officielle.', quand: 'Épilogue du scénario 15' },
            { fait: 'Le saboteur Lucan n’a été découvert qu’au décollage.', change: 'Il s’est enfui et réapparaît sous un faux nom.', quand: 'Épilogue du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
