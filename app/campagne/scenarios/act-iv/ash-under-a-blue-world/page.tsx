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

export const metadata: Metadata = { title: 'Premiers pas sur la lune rouge' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de se poser sur Masser, la plus grande des deux lunes, à bord de l’Espoir de Cyrodiil, leur vieux navire volant dwemer. Ils y cherchent le Pylône d’Aetherius, une machine très ancienne qui commande les lunes. Elle seule peut arrêter le Numidium, le colosse de métal que le Thalmor, le parti qui gouverne les Hauts-Elfes, a lancé contre l’Empire. Le temps presse, parce que ce colosse s’immobilise chaque fois qu’on voit Masser dans le ciel de Nirn, et que la nuit de demain sera celle de la nouvelle lune. On ne verra alors plus Masser du tout, et il marchera sans s’arrêter.
        </p>
        <p>
          Le Pylône se trouve sous un observatoire enterré au pied de la crête d’un cratère. Le groupe doit en découvrir la porte, traverser les salles abandonnées et ouvrir le puits qui descend jusqu’à la machine. En chemin, il peut rencontrer Jazhira, le fantôme de la dernière habitante des lieux. C’est elle qui sait ce que le Pylône demande à celui qui s’en sert. Pendant ce temps, l’archimage Vaelion Sul, le grand adversaire de la campagne, vole vers la lune derrière les personnages.
        </p>
        <p>
          Il n’y a pas d’air sur Masser, et le groupe respire grâce à une lanterne magique qui s’épuise. Chaque salle explorée lui apprend quelque chose et lui coûte un peu de cet air. À la fin vient le vrai choix du scénario : descendre tout de suite dans le puits, fatigué mais en avance sur l’ennemi, ou se reposer et laisser Vaelion le rattraper.
        </p>
      </BookSection>

      <BookSection title="L’expédition oubliée sur la lune">
        <p>
          Il y a des milliers d’années, des mages dont on a perdu le nom ont creusé cet observatoire et dressé le Pylône au fond d’un puits. Puis ils sont partis. Bien plus tard, une expédition venue de Nirn a retrouvé l’endroit et s’y est installée. Elle réunissait des Mananautes, les explorateurs que l’Empire envoyait autrefois dans le ciel, et des Khajiits, le peuple félin pour qui les lunes sont sacrées. Ils étaient une quarantaine, avec leurs enfants. Les premières années, leur navire faisait l’aller et retour, et c’est ainsi que quelques carnets sont arrivés sur Nirn. L’érudit du groupe, Irius Quill, les a lus, et c’est grâce à eux qu’il a su où chercher.
        </p>
        <p>
          Ces gens respiraient grâce au Pylône. Quand la machine est éveillée, elle remplit d’air le puits et toutes les salles. Pour l’éveiller, on pose dans son encoche une petite pierre bleue, un morceau d’éthérium comme celui que le groupe apporte aujourd’hui. Cette pierre lui donne une nuit de force. Ensuite, la machine se rendort, à moins que quelqu’un ne soit assis dans le siège de pierre placé à son pied. Les membres de l’expédition s’y relayaient donc chaque soir, et la pierre tenait la machine éveillée pendant que l’un se levait et que l’autre s’installait.
        </p>
        <p>
          Un jour, la nourriture a manqué. La serre pouvait nourrir vingt personnes et ils étaient quarante. Le capitaine, Dravi, a décidé d’emmener la moitié des gens sur Nirn et d’en rapporter du grain avant deux mois. Le navire était à bout de forces, si bien qu’il a pris la pierre bleue pour le faire voler. Il fallait donc que quelqu’un reste assis dans le siège jusqu’à son retour. On peut y somnoler, mais on ne pouvait plus en descendre une seule fois, puisqu’il n’y avait plus de pierre pour tenir la machine éveillée pendant un échange. La pilote de l’expédition, une Khajiite nommée Jazhira, a accepté. Le navire est parti sans elle et il n’est jamais revenu. Elle est restée assise jusqu’à la fin de sa vie, et les compagnons restés avec elle sur Masser ont vieilli et sont morts avant elle. Le soir de sa mort, le siège s’est retrouvé vide, le Pylône s’est arrêté et l’observatoire n’a plus eu d’air. C’est dans cet état que le groupe va le trouver.
        </p>
        <p>
          Son fantôme attend toujours, dans l’ancien dortoir. Il a l’âge qu’elle avait le jour où elle s’est assise. Elle ne sait pas bien qu’elle est morte, et elle se demande surtout si le navire est arrivé, parce que c’était à elle de le conduire. Elle peut encore tenir les objets de cette maison où elle a passé sa vie, comme son aiguille ou un hamac, tant qu’elle n’y pense pas. Dès qu’elle fait attention à ses mains, elles passent au travers.
        </p>

        <BookHeading>Un navire doré dans le ciel</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> attendait le départ du groupe. Cet archimage du Thalmor a fait reconstruire le Numidium, et il veut maintenant se servir du Pylône pour choisir une histoire du monde où l’Empire n’aurait jamais existé. Il possède un navire, un vieux vaisseau elfique qu’on appelle un Oiseau du soleil. En revanche, il n’a pas la clé de la machine. Cette clé est le fragment d’éthérium, le petit cristal bleu que les personnages ont rapporté de l’Airain creux, la ruine dwemer du scénario 6. Il vient donc le leur prendre ici.
        </p>
        <p>
          Ses guetteurs ont vu l’Espoir de Cyrodiil monter au-dessus des nuages. Comme la route de la lune ne s’ouvre que le soir où Masser et Secunda sont alignées, il a dû partir la même nuit, quelques heures après le groupe. Il n’a pas de grosse pierre d’éthérium pour porter son navire. Il le porte avec sa propre magie, et il avance plus lentement. Il n’arrivera qu’au scénario 14, qui sera beaucoup plus brutal. Laissez donc celui-ci prendre son temps, et contentez-vous de faire sentir que quelqu’un approche.
        </p>

        <BookHeading>De la plaine de cendre au puits</BookHeading>
        <p>
          Le vaisseau est posé au sud, dans une plaine de cendre, parce que le bord du cratère s’effrite et n’aurait pas supporté son poids. En marchant vers le nord, on atteint une longue crête de roche, le rebord du cratère. De l’autre côté de la crête, le sol tombe à pic vers l’intérieur du cratère. De ce côté-ci, au pied de la roche et sous la cendre, se cache la porte de l’observatoire. Un couloir en pente, coupé de trois fosses, descend ensuite vers le nord, sous le cratère, jusqu’à une grande salle ronde coiffée d’une coupole.
        </p>
        <p>
          Cette salle ronde est l’observatoire, et tout part de là. Une porte basse, à l’ouest, donne sur le dortoir où attend Jazhira. Une arche, à l’est, mène à la serre. Au centre, sous un grand instrument, quelques marches descendent à une porte de pierre ronde. Elle ferme le puits, et le Pylône est au fond. Il n’y a pas d’autre chemin pour l’atteindre.
        </p>
        <RuleBox title="L’expédition de Masser" label="Invention de campagne">
          <p>
            Dans les jeux, les Mananautes de l’Empire ont bien exploré le Vide, l’espace noir qui sépare Nirn des étoiles, et les Khajiits tiennent les lunes pour sacrées. L’observatoire, l’expédition commune et Jazhira sont inventés pour cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Derniers préparatifs à bord">
        <p>
          La séance commence au matin, juste après l’atterrissage. Reprenez la Coque, c’est-à-dire le chiffre qui mesure la solidité du vaisseau depuis le scénario 11. Avec 2 ou plus, l’Espoir de Cyrodiil est debout et pourra repartir. Avec 0 ou 1, il est couché dans la cendre et ne décollera pas sans réparation. Helvion Sarn, l’artificier du bord, pourra lui rendre 1 point si le groupe revient dormir au vaisseau à la fin du scénario. Cela n’empêche personne de sortir, mais les joueurs doivent savoir dans quel état est leur seul moyen de rentrer.
        </p>
        <p>
          Le groupe doit emporter le fragment d’éthérium, puisque le Pylône ne démarre pas sans lui. Ne le confondez pas avec la grosse pierre rapportée d’Anvil, qui reste au cœur du navire et le fait voler. Depuis l’atterrissage, le fragment vibre dans son coffret de plomb, parce que la machine est toute proche. Si les joueurs veulent le laisser en sûreté à bord, un membre de l’équipage leur rappelle qu’ils sont venus jusqu’ici pour s’en servir.
        </p>

        <BookHeading>Ceux qui marcheront sur Masser</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, l’érudit qui a compris le rôle du Pylône et tracé la route, reste à bord s’il est encore en vie. Il doit veiller sur le cœur du navire avec les trois jeunes mages du Synode, Aude, Corvus et Tibère. Il a rêvé toute sa vie de marcher ici. Il vérifie donc trois fois les sangles des autres, il leur demande de bien regarder autour d’eux, et il voudra tout savoir quand ils reviendront.
        </p>
        <p>
          Quatre alliés proposent d’accompagner les personnages, s’ils ont survécu et s’ils sont du voyage. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, qui dirige les mages du bord, étudie l’éthérium depuis quarante ans et ne veut pas quitter le fragment des yeux. L’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, qui a reconstruit le vaisseau, a peur de sortir et se dit que la machine aura besoin d’un mécanicien. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures, veut s’assurer que personne ne rapportera les plans du Pylône. L’envoyé <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, enfin, représente la Maison Redoran, une grande famille d’Elfes noirs, et il tient à ce que les siens aient posé le pied ici.
        </p>
        <p>
          Demandez aux joueurs qui ils emmènent. Chaque allié présent pourra les aider une fois dans la salle du Pylône, au scénario 14, alors que ceux qui restent à bord n’y seront pas. Mais plus on est nombreux, plus on use d’air. Si les quatre viennent, effacez un cran de lanterne dès le départ. L’encadré ci-dessous explique ce qu’est un cran.
        </p>
        <RuleBox title="L’air de la lanterne et les grands sauts" label="Règle">
          <p>
            Il n’y a pas d’air dehors, ni dans l’observatoire tant que la porte du puits est fermée. Le groupe emporte donc une lanterne taillée dans une chute du verre de garde, le verre enchanté qui protège déjà le pont du navire. Elle entretient une bulle d’air de dix pas autour de celui qui la porte. Demandez qui la tient.
          </p>
          <p>
            Dessinez 6 crans pour mesurer sa réserve. Dessinez-en 5 si le vaisseau s’est posé loin du cratère au scénario 12, à cause des calculs d’Irius ou d’une erreur à la barre. Retirez encore un cran si le groupe n’a rapporté aucune plaque de verre du Marais noir, au scénario 11. Calara a dû fondre les vitres de sa serre pour les remplacer, et ce mauvais verre retient moins bien l’air. Effacez ensuite un cran à la fin de chaque scène, et il y en a cinq possibles : la marche dehors, la porte avec son couloir, la salle de la coupole, le dortoir et la serre. Les autres dépenses sont indiquées dans le texte. Annoncez-les toujours avant que les joueurs décident.
          </p>
          <p>
            Quand il ne reste plus de cran, chacun perd 1d6 de Santé à la fin de chaque scène, faute d’air. Si tout le groupe s’effondre, l’équipage inquiet descend le chercher avec une lanterne de secours. Chacun se réveille à bord avec une Blessure, et l’on considère que le groupe a dormi au vaisseau : il a retrouvé sa Santé et sa Magie, la lanterne est pleine, mais Vaelion a profité de ces heures pour se rapprocher.
          </p>
          <p>
            On peut retourner au navire pour remplir la lanterne. L’aller et retour prend des heures, et Vaelion se rapproche pendant ce temps. Au scénario 14, le groupe n’aura donc pas le tour d’avance qu’il aurait gagné en descendant dans le puits sans se reposer. Il n’a le temps de rentrer qu’une seule fois. Dites aux joueurs qu’ils ont donc intérêt à dormir à bord pendant qu’ils y sont, avec les effets décrits à la fin du scénario, sous le titre « Une dernière nuit de sommeil ».
          </p>
          <p>
            Sur Masser, on pèse aussi beaucoup moins lourd que sur Nirn. On saute trois fois plus haut, et une fois en l’air, on ne peut plus changer de direction avant de retomber. Un déplacement risqué demande un test d’Athlétisme DD 13. En cas d’échec, le personnage s’envole trop loin et sort de la bulle. Si une corde le retient, ses compagnons le ramènent sans mal. Sinon, il retient son souffle jusqu’à ce qu’il redescende et perd 1d6 de Santé. Les chutes sont longues, et rarement mortelles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Des empreintes dans la cendre">
        <p>
          Personne au monde n’a marché ici depuis des siècles, et les joueurs attendent ce moment depuis le début de l’acte III. Lisez ce texte sans vous presser, puis laissez-les jouer avec ce nouveau monde avant qu’un accident leur rappelle qu’il est dangereux.
        </p>
        <ALire>
          <p>
            La passerelle s’abaisse et touche le sol sans aucun bruit. Devant vous s’étend une plaine de cendre rouge et grise, très plate, sous un ciel noir plein d’étoiles. Vous posez une botte. Elle s’enfonce jusqu’à la cheville. Quand vous poussez sur votre jambe pour faire le pas suivant, vous quittez le sol, vous montez à hauteur d’homme, et vous redescendez doucement trois mètres plus loin.
          </p>
          <p>
            Quelqu’un éclate de rire à côté de vous. Vous vous retournez pour lui répondre, et vous voyez Nirn. Votre monde est suspendu au-dessus de l’horizon, énorme et bleu, et c’est sa lumière qui éclaire la cendre autour de vous. Vous distinguez des nuages, la tache verte de Cyrodiil, le bord d’un océan.
          </p>
          <p>
            Au début de l’automne, vous étiez enfermés au sous-sol d’un fort, là-dessous, dans un coin de montagne. Vous tendez le bras pour le chercher, et vous vous apercevez que votre pouce suffit à cacher le pays tout entier.
          </p>
        </ALire>
        <p>
          Ce fort est Fort Brisegrès, la prison d’où les personnages se sont évadés au scénario 1. Rappelez-le à la table, car tout le chemin parcouru depuis tient dans cette image.
        </p>
        <p>
          Vos joueurs voudront lancer des cailloux ou voir jusqu’où ils peuvent sauter. Laissez-les faire. L’un d’eux finira par remarquer que la cendre garde toutes les traces, parce qu’il n’y a pas de vent pour les effacer, et qu’il y a d’autres empreintes que les leurs. Elles sont vieilles de plusieurs siècles. Certaines ont la taille d’un pied d’enfant, et l’on voit que cet enfant s’amusait lui aussi à sauter le plus loin possible. Ces traces appartiennent aux gens de l’expédition. Elles partent vers le nord, en direction du cratère, et elles apprennent au groupe que des familles ont vécu ici.
        </p>

        <BookHeading>Vedran au-dessus du vide</BookHeading>
        <p>
          Les empreintes mènent jusqu’à la crête qui borde le cratère, puis elles se perdent dans les éboulis. Le groupe monte sur la crête pour chercher d’en haut l’entrée de l’observatoire, et c’est là que Vedran, l’envoyé des Elfes noirs, manque un appui. S’il n’est pas là, prenez Helvion, l’artificier. Si aucun des deux n’est venu, prenez Corvus, le plus jeune des mages du Synode. Il devait garder le cœur du navire avec Irius, mais il a supplié qu’on le laisse venir porter les cordes.
        </p>
        <p>
          Vedran marche depuis le vaisseau avec beaucoup de dignité, et il a horreur d’être ridicule. Quand un compagnon lui tend la main pour le retenir, il la repousse. « Je vous remercie, je sais encore… » Sur Nirn, ce geste n’aurait eu aucune conséquence. Ici, il pèse si peu que la poussée suffit à le décoller du sol. Il part en arrière par-dessus la crête et dérive au-dessus du cratère, où il n’y a rien à quoi se retenir. Il met une seconde ou deux à le comprendre. On retombe toujours sur Masser, mais si lentement, et le cratère est si large, qu’il manquera d’air bien avant de toucher le fond. Dans quelques instants, il sera sorti de la bulle de la lanterne et trop loin pour qu’on le rejoigne.
        </p>
        <p>
          Le groupe peut lui lancer une corde. C’est le test « Rattraper Vedran au-dessus du cratère », décrit dans la partie « En jeu ». Un personnage peut aussi sauter derrière lui en emportant la lanterne. Il est alors sûr de réussir, mais cet effort coûte 2 crans d’air, pendant que les autres retiennent leur souffle au bord du vide.
        </p>
        <p>
          Une fois sauvé, Vedran s’assoit et regarde longtemps ses mains. Il est trop humilié pour remercier tout de suite. Il le fera un peu plus tard, à voix basse, pendant la marche. Notez bien ce sauvetage : au scénario 15, quand il faudra peut-être que quelqu’un reste pour toujours sur Masser afin de garder le Pylône éveillé, Vedran acceptera de le faire, parce qu’il estimera devoir sa vie au groupe.
        </p>
        <p>
          Si personne ne peut ou ne veut aller le chercher, Vedran comprend qu’il ne reviendra pas. Il n’appelle pas à l’aide. Il retire de son doigt la chevalière de sa Maison, la bague qui prouve à quelle famille il appartient, et la lance vers le groupe de toutes ses forces, pour qu’on la rapporte à sa fille. La bague arrive jusqu’aux personnages, et Vedran continue de dériver au-dessus du cratère jusqu’à ce qu’on ne le voie plus. Si c’est Helvion qui meurt ainsi, il lance le carnet où il a noté les réparations du navire. Corvus, lui, crie qu’il faut prévenir sa mère, qui tient une auberge en Cyrodiil.
        </p>
      </BookSection>

      <BookSection title="La porte aux deux lunes">
        <p>
          D’après les carnets de l’expédition, qu’Irius a lus sur Nirn, l’entrée de l’observatoire se trouve au pied de la crête, du côté de la plaine. Le groupe redescend donc et la cherche avec le test « Repérer l’entrée au pied de la crête », et il la trouve dans tous les cas. S’il rate, il tourne en rond et perd un cran d’air avant d’y arriver. Il découvre alors une ligne droite dans le sol, sur laquelle la cendre ne se dépose pas. C’est le haut d’une porte enfouie. Un dessin des deux lunes y est gravé. Il y a deux façons de l’ouvrir, et les joueurs doivent savoir ce que chacune leur coûtera.
        </p>

        <BookHeading>Une lueur visible depuis le ciel</BookHeading>
        <p>
          On peut approcher le fragment d’éthérium. Le dessin des lunes s’illumine, la cendre glisse et la porte s’ouvre aussitôt, sans dépenser d’air. Prévenez pourtant les joueurs que cette lumière monte très haut et qu’on doit la voir de loin. Vaelion Sul, qui vole vers Masser, l’aperçoit en effet. Ses vieux livres lui indiquaient la région sans lui donner l’endroit exact, et il sait maintenant où se poser. Il aura le temps de se préparer, et au scénario 14, quand il rejoindra le groupe devant la machine, ses gardes et lui agiront avant tout le monde au premier tour du combat.
        </p>

        <BookHeading>Une fouille à mains nues</BookHeading>
        <p>
          On peut aussi balayer la cendre à la main et suivre du doigt le dessin des lunes, dans l’ordre où elles se lèvent. Quelque chose se déclenche derrière la pierre et le battant se libère. Il n’y a pas de test à faire. Ce travail demande du temps et coûte un cran d’air, mais Vaelion ne remarque rien. Il finira tout de même par trouver l’observatoire au scénario 14, sans avoir pu se préparer à l’avance.
        </p>

        <BookHeading>La ronde des gardes morts</BookHeading>
        <p>
          Derrière la porte, un couloir de trois mètres de large descend vers l’observatoire. Trois fosses le coupent sur toute sa largeur. On les saute facilement dans cette pesanteur, à condition de ne pas pousser trop fort, car le plafond est bas. Deux silhouettes marchent d’un pas régulier entre la première fosse et la troisième. Elles portent de vieux casques de verre. Quand elles se tournent vers la lanterne, on voit qu’il n’y a plus rien derrière la visière.
        </p>
        <p>
          Ces deux gardes appartenaient à l’expédition. Après le départ du capitaine Dravi et de son navire, ils veillaient à la porte pour ouvrir dès que leurs amis rentreraient. Ils sont morts depuis des siècles et continuent leur ronde, parce que personne n’est venu les remplacer. Ils barrent la route au groupe et posent une question dans un cyrodiilique, la langue de l’Empire, si vieux qu’il faut la leur faire répéter. Ils demandent le mot de veille, celui que prononce la personne qui vient prendre leur place.
        </p>
        <p>
          En levant la lanterne, on peut lire une consigne gravée sur leurs plastrons et à moitié effacée : « Ne quitte ton poste qu’à la relève. » Le mot attendu est donc « Relève », et n’importe quel personnage peut le dire sans test. Si les joueurs se trompent, les gardes ne les attaquent pas. Ils répètent leur question et restent en travers du passage. Quand quelqu’un prononce le bon mot, ils se regardent, retirent leur casque avec des gestes engourdis et s’assoient côte à côte contre le mur. Leur service est fini, et ils ne se relèveront plus.
        </p>
        <p>
          Le groupe peut alors emporter un casque, qui contient encore un peu d’air. Il évitera une seule fois à celui qui le porte de perdre 1d6 de Santé parce qu’il est sorti de la bulle ou que la lanterne est vide.
        </p>
        <p>
          Les personnages peuvent aussi essayer de passer dans le dos des gardes pendant qu’ils s’éloignent. Il faut masquer la lanterne, réussir tous ensemble un test de Furtivité DD 14 et sauter une fosse dans le noir, avec le test d’Athlétisme DD 13 des grands sauts. S’ils réussissent, ils arrivent en bas du couloir sans avoir parlé à personne. S’ils font du bruit, les gardes reviennent et leur demandent le mot de veille.
        </p>
        <p>
          Si le groupe les attaque, les gardes se défendent, mais ils ne poursuivent pas ceux qui reculent. Leurs chiffres sont donnés plus bas, sous le titre « Si l’on en vient aux armes ». Ce combat aura une conséquence plus loin. Les anciens mages avaient installé dans le puits du Pylône de grandes lames de pierre contre les intrus, et le choc des armes dans ce couloir suffit à les réveiller. On sent le sol gronder sous ses pieds. Au scénario 14, il faudra passer entre ces lames pour descendre.
        </p>
      </BookSection>

      <BookSection title="Le reflet de Nirn sous la coupole">
        <p>
          Une fois les gardes passés, le couloir débouche dans l’observatoire, une salle ronde d’une vingtaine de mètres. Un instrument immense occupe le centre, fait de cercles de pierre et de laiton emboîtés les uns dans les autres, avec de longs bras arrêtés à différentes hauteurs. À gauche, le groupe voit une porte si basse qu’il faudra se pencher pour la franchir, celle du dortoir. À droite, une arche mène à la serre et brille à la lumière de la lanterne, à cause des cristaux qui la recouvrent. Sous l’instrument, des marches descendent vers la porte ronde du puits.
        </p>
        <p>
          Les joueurs peuvent explorer ces endroits dans l’ordre qu’ils veulent, ou aller tout droit à la porte du puits. Rappelez-leur combien de crans il leur reste, puisque chaque salle en coûte un.
        </p>
        <p>
          Le grand instrument du centre servait à observer Nirn. Il s’est arrêté au milieu d’une mesure, le jour où le Pylône s’est éteint, à la mort de Jazhira, et l’on peut la terminer en ramenant ses bras dans l’alignement des deux lunes. C’est le test « Terminer la mesure de l’observatoire ». L’image apparaît dans tous les cas, mais un échec éblouit celui qui manœuvre l’instrument.
        </p>
        <ALire>
          <p>
            Les cercles de laiton se mettent à tourner sans bruit, et Nirn apparaît sous la coupole, aussi grande que la salle. Vous reconnaissez le lac au milieu de Cyrodiil et la Cité impériale posée dessus. Au sud, un point couleur de laiton avance à travers les champs. Vous savez ce que c’est. Autour de lui, les villages se dédoublent. Vous en voyez deux à la même place, l’un debout et l’autre brûlé, puis il n’en reste qu’un, et c’est parfois celui qui a brûlé.
          </p>
          <p>
            Une autre lumière se détache ensuite de l’image. Elle est petite et dorée, et elle se trouve entre Nirn et vous. Elle a déjà fait plus de la moitié du chemin.
          </p>
        </ALire>
        <p>
          Le point de laiton est le Numidium. Les joueurs voient ici, pour la première fois d’en haut, ce qu’il fait au monde : partout où il passe, plusieurs versions de l’histoire se mélangent. La lumière dorée est le navire de Vaelion. Si le groupe a pris Lucan Meroval, le saboteur du chantier, ou ses papiers, au scénario 11, il a déjà entendu parler de ce vaisseau. Dans le cas contraire, Calara ou un autre allié reconnaît la forme d’un Oiseau du soleil, un navire des anciens Elfes, et se souvient que seul l’archimage du Thalmor aurait pu en ranimer un. Avec les graduations de l’instrument, on calcule qu’il arrivera dans une dizaine d’heures. Les joueurs doivent comprendre ce que cela implique : ils ont le temps d’ouvrir le puits, puis de se reposer ou de prendre de l’avance devant la machine, mais ils ne pourront pas faire les deux.
        </p>
        <p>
          Des inscriptions courent autour du socle, et l’on y reconnaît les mots « ancre », « treillis » et « porter ». La carte du ciel rapportée au scénario 11 permet de les comprendre. Dites clairement aux joueurs ce qu’elles signifient. L’ancre dont parle le texte, ce sont les deux lunes. Elles obligent le monde à n’avoir qu’une seule histoire, un peu comme une corde retient un bateau au quai. Le Numidium secoue ce bateau, et les histoires se mélangent sur son passage. Lui-même n’existe que là où elles se mélangent. Quand on voit Masser, elle n’en laisse plus qu’une et il s’arrête. Le Pylône, qui commande les lunes, permet de tendre la corde encore plus fort, donc d’immobiliser le colosse.
        </p>
        <p>
          Le groupe peut décider de ne pas toucher à l’instrument. Il ne risque pas d’être ébloui, mais il ne verra pas cette image et il ne saura pas dans combien de temps Vaelion arrive. Il n’aura pas non plus le bonus de +2 que la réussite du test donne au scénario 14, quand il faudra accorder le fragment au Pylône.
        </p>
      </BookSection>

      <BookSection title="Jazhira attend toujours le navire">
        <p>
          Cette rencontre est le cœur du scénario. Les personnages entrent dans l’ancien dortoir, où le fantôme de Jazhira, la pilote de l’expédition, attend depuis des siècles des nouvelles du navire parti sans elle. Elle va leur en demander, et ils devront lui répondre. Elle leur apprendra ensuite qu’elle a passé sa vie assise au pied du Pylône pour qu’il reste éveillé, et ils comprendront qu’on pourrait bientôt leur demander la même chose. Jouez-la doucement, sans la rendre effrayante.
        </p>
        <ALire>
          <p>
            Vous vous baissez pour passer la porte. Vous vous attendiez à une crypte et vous trouvez une chambre. Des hamacs pendent le long des murs, une quarantaine, dont plusieurs tout petits. Sur un montant de bois, on a gravé des traits pour mesurer des enfants, avec un prénom à côté de chacun. Les deux derniers s’appellent Nisha et Zaïra. Au fond, une fresque maladroite montre des caravanes khajiites qui grimpent vers le ciel.
          </p>
          <p>
            Une femme est assise en tailleur sous la fresque et raccommode un petit hamac. C’est une Khajiite d’une cinquantaine d’années, au poil roux déjà blanc autour du museau, dans une veste de voyage trop grande pour elle. Elle coud vite, en fredonnant une berceuse. Elle ne vous a pas entendus.
          </p>
          <p>
            Vous alliez parler quand vous remarquez que l’on voit la fresque à travers son épaule. Son aiguille passe et repasse dans la toile sans que la déchirure se referme.
          </p>
        </ALire>
        <p>
          « Fermez la porte, dit-elle sans lever les yeux, ça fait courant d’air. Nisha a encore déchiré son hamac juste avant de partir. Jazhira lui a dit cent fois de ne pas monter dedans avec ses bottes. » Jazhira, c’est elle. Comme beaucoup de Khajiits, elle dit son nom au lieu de dire « je ». Nisha et sa sœur Zaïra sont les filles du forgeron, et elles ont embarqué avec le capitaine Dravi pour aller chercher du grain.
        </p>
        <p>
          Elle relève enfin la tête et son visage s’éclaire. « Oh, mais vous êtes nouveaux. Vous venez de Nirn ? Alors vous avez vu les nôtres ! Ils sont partis avec le navire, ils devaient rentrer dans les deux mois. » Elle a posé son ouvrage sur ses genoux. « Est-ce qu’ils sont bien arrivés ? »
        </p>
        <p>
          Rappelez aux joueurs ce que leurs personnages savent. Irius en a parlé pendant la traversée, ou bien on l’a lu dans ses notes : aucune archive de Nirn ne signale l’arrivée de ce dernier voyage. Le navire est parti il y a des siècles. Tout laisse penser qu’il s’est perdu, même si personne ne peut le prouver. Vous, vous apprendrez au scénario 15 que les deux petites filles ont survécu, mais ne le laissez pas deviner. Jazhira attend une réponse, et c’est au groupe de choisir laquelle.
        </p>
        <p>
          Un personnage khajiit gagne +2 à ses tests avec elle, parce qu’elle reconnaît à sa silhouette sous quelle phase des lunes il est né, et qu’elle est heureuse de voir quelqu’un de son peuple. Un personnage qui prend une vraie aiguille et recoud pour de bon le petit hamac gagne le même bonus. Elle regarde la déchirure se refermer sans bien comprendre pourquoi cela lui fait autant plaisir.
        </p>

        <BookHeading>La vérité sur le dernier voyage</BookHeading>
        <p>
          Le groupe peut lui dire que personne n’a jamais eu de nouvelles du navire, et que cela fait des siècles. Trouver les mots demande un test de Discours DD 13. Que le test soit réussi ou raté, Jazhira écoute jusqu’au bout et répond ce qui suit. C’est seulement après que le résultat du test change son attitude.
        </p>
        <p>
          « Des siècles », répète-t-elle. Elle cherche quelque chose du regard, la porte, les hamacs, les traits sur le montant. « C’est Jazhira, la pilote. C’était à elle de tenir la barre. Mais elle était dans le siège, en bas, et elle ne pouvait pas se lever, alors Dravi l’a fait à sa place. Il y avait un défaut dans la voile de gauche. Elle lui a dit d’attendre qu’on la répare. Il a répondu que les petites avaient faim. Et il avait raison aussi. »
        </p>
        <p>
          Les joueurs ne savent pas encore de quel siège elle parle. Elle va le leur expliquer dans un instant, mais une autre question lui importe davantage. Elle demande aux personnages s’ils pensent que le navire serait arrivé, si elle avait été à bord. Il n’y a pas de test pour cette question. Laissez les joueurs répondre comme ils veulent. Ensuite, elle essaie de prendre la main du plus proche, et ses doigts passent au travers. Elle les regarde un moment. « Alors Jazhira aussi est morte », dit-elle.
        </p>
        <p>
          Si le test est réussi, elle est triste, mais elle est soulagée qu’on lui ait enfin parlé franchement. Elle raconte sa vie dans le siège, que vous trouverez un peu plus bas, et répond à toutes les questions sur le Pylône. Elle montre aussi le geste qui l’empêchait de céder à la peur quand elle était assise là-bas : on touche son pouce avec chaque doigt, l’un après l’autre, en disant à chaque fois le prénom de quelqu’un qu’on aime. Grâce à lui, un personnage pourra relancer un test de Sang-froid au scénario 14.
        </p>
        <p>
          Si le test est raté, les mots sont trop brutaux et elle se met à pleurer. Elle raconte tout de même sa vie dans le siège, parce qu’elle ne veut pas que d’autres s’y assoient sans savoir ce qui les attend. Ensuite, elle retourne à son hamac et ne répond plus.
        </p>

        <BookHeading>Un mensonge pour la consoler</BookHeading>
        <p>
          Le groupe peut aussi lui assurer que tout le monde est bien arrivé, avec un test de Discours DD 14. Si elle y croit, sa joie fait plaisir à voir. Elle veut savoir quel temps il faisait, ce que les petites ont mangé, si Dravi s’est excusé pour le retard. Un personnage va devoir inventer tout cela devant elle. Trop occupée par ces nouvelles, elle racontera sa vie dans le siège, mais elle ne répondra qu’à une seule autre question sérieuse.
        </p>
        <p>
          Si le test est raté, elle voit bien qu’on lui ment pour la ménager, et elle devine que le navire s’est perdu et qu’elle-même est morte depuis longtemps. Elle ne se fâche pas. « Vous êtes gentils », dit-elle. Elle raconte sa vie dans le siège, puis elle demande qu’on la laisse seule. Un groupe qui n’ose rien répondre obtient la même réaction.
        </p>

        <BookHeading>Toute une vie dans le siège</BookHeading>
        <p>
          Quelle que soit la réponse du groupe, Jazhira explique ce qu’elle faisait en bas du puits, au pied du Pylône. Elle a senti le fragment d’éthérium dans leurs affaires, elle comprend qu’ils veulent réveiller la machine et elle tient à ce qu’ils sachent à quoi ils s’engagent. Elle appelle le Pylône « le pilier », comme toute l’expédition.
        </p>
        <p>
          « Pour réveiller le pilier, il faut une pierre comme la vôtre, commence-t-elle. À plusieurs, on y arrive. Il donne de l’air dans toutes les chambres et il tient les lunes bien droites. Mais la pierre lui donne de la force pour une nuit, et après il se rendort. Si vous voulez qu’il reste réveillé, il faut que quelqu’un s’assoie dans le siège, juste à côté. »
        </p>
        <p>« Et si cette personne se lève ? » demandera sans doute un joueur.</p>
        <p>
          « Il s’endort. Au début, ce n’était pas grave. On changeait de place tous les soirs, et la pierre le gardait réveillé pendant qu’on changeait. Mais Dravi avait besoin de la pierre pour le navire. Après son départ, si le pilier s’arrêtait, il n’y avait plus d’air ici, et il restait des enfants dans ces hamacs. Il fallait donc quelqu’un qui ne se lève pas du tout, jusqu’à ce que Dravi revienne. On peut fermer l’œil, là-dedans, mais on ne peut pas descendre. Les enfants de Jazhira étaient grands, ils avaient leur vie sur Nirn. Alors elle a dit qu’elle voulait bien. Deux mois, ce n’est pas si long. »
        </p>
        <p>Si l’un des personnages lui demande si elle est restée seule, elle secoue la tête.</p>
        <p>
          « Oh, non. Pas au début. Les autres descendaient tous les soirs lui raconter la journée, qui s’était fâché avec qui. Le pilier vous nourrit, vous savez, on n’a jamais faim. Et puis les enfants ont grandi, les autres ont vieilli, et ils ont été moins nombreux à descendre. Le dernier était très vieux. Il fallait tout lui répéter. Après lui, Jazhira a chanté, pour ne pas être toute seule. »
        </p>
        <p>
          Si elle sait maintenant qu’elle est morte, elle termine ainsi : « Un soir, elle est morte dans le siège, et le pilier s’est arrêté. Elle a voulu le remettre en marche. Mais elle n’a plus de pierre, et ses mains passent au travers. »
        </p>
        <p>
          Si on lui a menti et qu’elle y a cru, elle le raconte autrement : « Un soir, elle s’est endormie, et le pilier s’est arrêté. D’habitude, il ne s’arrête pas quand on dort. Depuis, elle n’arrive plus à le remettre en marche, ses mains glissent dessus. Elle doit être fatiguée. » Les joueurs comprendront à sa place.
        </p>
        <RuleBox title="Le prix du siège de pierre" label="À ne pas manquer">
          <p>
            Vérifiez que toute la table a compris, et redites-le avec vos propres mots s’il le faut. Le fragment donne au Pylône une nuit de force. Le groupe peut donc l’éveiller cette nuit et figer le colosse sans rien payer. Pour que l’effet dure, quelqu’un devra s’asseoir dans le siège et y passer sa vie, ici, sur Masser. S’il se lève, la machine s’arrête et le Numidium se remet en marche.
          </p>
          <p>
            Les joueurs demanderont peut-être s’ils pourraient se relayer. C’est possible en théorie, mais il faudrait que d’autres personnes vivent ici, ou refassent un jour ce voyage pour prendre la place. Jazhira y croyait elle aussi. Le scénario 15 reviendra sur cette idée.
          </p>
          <p>
            Ce n’est que la moitié de ce qu’il faut savoir avant de choisir. L’autre moitié est ce qui arrive si l’on détruit la machine. Jazhira n’en sait rien, car personne ici n’a jamais voulu la casser. Les joueurs l’apprendront au scénario 15, au moment de décider.
          </p>
        </RuleBox>

        <BookHeading>Une promesse à la vieille pilote</BookHeading>
        <p>
          Quand les personnages s’apprêtent à sortir, Jazhira les rappelle pour leur demander un service, même si elle s’était tue ou voulait rester seule. S’ils rentrent sur Nirn, elle voudrait qu’ils cherchent ce que sont devenus les gens du navire. Si elle connaît la vérité, elle espère qu’une famille d’Elsweyr, le pays des Khajiits, se souvient encore de Nisha, de Zaïra ou de Dravi. Si elle croit au mensonge, elle voudrait simplement qu’on dise aux petites que le hamac est prêt. Elle reprend ensuite sa berceuse, celle qu’elle chantait aux deux sœurs. Notez que les personnages l’ont entendue, et notez leur réponse. S’ils promettent, cette recherche leur donnera une scène en Elsweyr dans les épilogues du scénario 15.
        </p>
        <p>
          Si le groupe n’entre jamais dans le dortoir, il entend seulement quelqu’un fredonner derrière la petite porte basse de l’observatoire. Jazhira viendra lui parler elle-même au scénario 15, parce qu’il ne faut pas que les joueurs choisissent sans connaître le prix du siège.
        </p>
      </BookSection>

      <BookSection title="Les rêves sucrés de la serre">
        <p>
          La salle à l’est de l’observatoire est l’ancienne serre, celle qui ne suffisait plus à nourrir les quarante membres de l’expédition et qui a obligé le navire à repartir. Les bacs de terre sont encore alignés, avec le nom des légumes écrit sur de petites planches. Les Khajiits de l’expédition y cultivaient aussi la canne dont on tire le sucrelune, un sucre qui donne des visions. Avec les siècles, il a formé des cristaux qui couvrent les murs et retiennent de l’air prisonnier.
        </p>
        <p>
          Un groupe qui n’y touche pas ne court aucun risque. Mais il suffit de souffler sur ces cristaux pour qu’ils fondent et libèrent leur air. La lanterne regagne alors 2 crans, sans dépasser sa réserve de départ, et la visite de la serre en coûte 1 comme toute scène. Cet air est cependant plein de sucrelune, et tous ceux qui le respirent testent leur Sang-froid, DD 13. Si un personnage a gagné la confiance du greffier fantôme de la bibliothèque, au scénario 11, il en garde un bonus de +2 qui ne sert qu’une fois. Il peut l’utiliser ici, mais il ne l’aura alors plus devant le Pylône.
        </p>
        <p>
          En cas de réussite, le personnage sent un goût de sucre et voit passer des couleurs, sans plus. En cas d’échec, il voit la vie qu’il aurait eue si personne ne l’avait arrêté et jeté dans les cachots de Fort Brisegrès, avant le scénario 1. Demandez au joueur de la décrire en deux ou trois phrases : dans quelle maison il se trouve, qui est assis à table avec lui, ce qu’on lui demande en souriant. Cette vie est heureuse. Aucun de ses compagnons actuels n’y figure, parce qu’il ne les a jamais rencontrés.
        </p>
        <p>
          La vision s’efface quand quelqu’un lui prend le bras. Ne la commentez pas et notez soigneusement les mots du joueur. Vaelion Sul veut se servir du Pylône pour choisir une autre histoire du monde. Au scénario 14, il proposera donc à ce personnage de lui rendre exactement cette vie-là, à condition qu’il s’écarte de la machine. Si plusieurs personnages ont eu une vision, choisissez celle qui vous a paru la plus tentante.
        </p>
      </BookSection>

      <BookSection title="La dernière porte avant le Pylône">
        <p>
          Quand le groupe a vu ce qu’il voulait voir, ou quand il n’a presque plus d’air, il descend les marches sous le grand instrument. Une porte de pierre ronde, dressée à la verticale comme une meule, ferme l’entrée du puits. Elle s’est fermée toute seule le soir où la machine s’est arrêtée, pour garder l’air qui se trouvait dedans. Des anneaux gravés de lunes l’entourent et lui servent de serrure. Il faut les tourner jusqu’à la phase d’aujourd’hui. Comme la nouvelle lune est pour demain, c’est un croissant si mince qu’on le voit à peine.
        </p>
        <p>
          C’est le test « Aligner les anneaux de la porte ». S’il est réussi, la porte s’ouvre et fonctionne normalement. Les personnages pourront donc la refermer derrière eux quand ils descendront. Vaelion perdra du temps à la forcer, et le groupe gagnera un tour pour travailler sur le Pylône au scénario 14. S’il est raté, la porte s’ouvre au bout d’une heure, avec un cran d’air en moins, mais un anneau s’est faussé et elle ne se referme plus.
        </p>
        <p>
          On peut aussi la forcer au pied-de-biche, sans test et sans perdre d’air. Les anneaux se brisent, et là encore, on ne pourra plus la fermer devant l’ennemi, ce qui fait perdre le tour qu’elle aurait donné.
        </p>
        <p>
          Le groupe peut aussi dresser une barricade derrière lui, mais seulement s’il a pris Lucan Meroval, le saboteur du chantier, au scénario 11. Les aveux de cet homme ou ses papiers annonçaient que Vaelion viendrait se servir de la machine, et les personnages ont donc emporté des câbles pour lui barrer la route. Demandez à un joueur comment ils les tendent et y entassent des pierres, en haut du puits. Cette barricade retardera Vaelion et leur donnera un tour de plus au scénario 14.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Rattraper Vedran au-dessus du cratère',
            competence: 'Athlétisme ou Survie',
            dd: 13,
            reussite: 'La corde s’enroule autour de son poignet et on le ramène, furieux contre lui-même.',
            echec: 'Il s’accroche à un rocher, trop loin du groupe. Quelqu’un doit sortir de la bulle d’air pour aller le chercher et perd 1d6 de Santé. Sinon, Vedran finit par lâcher prise et disparaît.'
          },
          {
            situation: 'Repérer l’entrée au pied de la crête',
            competence: 'Perception ou Savoir (ciel et étoiles)',
            dd: 13,
            reussite: 'Le groupe voit aussitôt la ligne droite qui marque le haut de la porte.',
            echec: 'Le groupe la trouve aussi, après avoir tourné en rond. Il perd un cran d’air.'
          },
          {
            situation: 'Terminer la mesure de l’observatoire',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'L’image de Nirn s’allume. Un personnage choisi par la table gagne +2 quand il devra accorder le fragment au Pylône, au scénario 14.',
            echec: 'L’image s’allume trop fort. Le groupe voit Nirn et le navire de Vaelion, mais celui qui manipulait l’instrument est ébloui et subit -2 en Perception jusqu’au prochain repos.'
          },
          {
            situation: 'Dire la vérité à Jazhira',
            competence: 'Discours',
            dd: 13,
            reussite: 'Elle répond à toutes les questions et montre un geste contre la peur. Un personnage pourra relancer un test de Sang-froid au scénario 14.',
            echec: 'Elle pleure, explique tout de même ce que coûte le siège, puis retourne à son hamac et ne répond plus.'
          },
          {
            situation: 'Faire croire à Jazhira que les siens sont arrivés',
            competence: 'Discours',
            dd: 14,
            reussite: 'Elle est heureuse. Elle explique ce que coûte le siège et répond à une seule autre question.',
            echec: 'Elle devine qu’on la ménage. Elle explique ce que coûte le siège, puis demande qu’on la laisse seule.'
          },
          {
            situation: 'Respirer l’air de la serre',
            competence: 'Sang-froid',
            dd: 13,
            reussite: 'Le personnage voit quelques couleurs et garde les idées claires.',
            echec: 'Il voit la vie qu’il aurait eue sans son arrestation. Vaelion la lui proposera au scénario 14.'
          },
          {
            situation: 'Aligner les anneaux de la porte',
            competence: 'Savoir (ciel et étoiles) ou Crochetage',
            dd: 14,
            reussite: 'La porte s’ouvre et l’on pourra la refermer devant l’ennemi, ce qui donne un tour d’avance au scénario 14.',
            echec: 'Elle s’ouvre au bout d’une heure de travail et ne se referme plus. Le groupe perd un cran d’air et n’aura pas ce tour d’avance.'
          }
        ]}
      />

      <Adversaires
        titre="Si l’on en vient aux armes"
        liste={[
          { nom: 'Veilleur au casque vide', nombre: 'deux', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Ce sont les deux gardes du couloir. Ils ont le profil du mort gardien de la page Adversaires, et la Guérison leur inflige +1d6 dégâts. Ils cessent le combat dès qu’on prononce le mot « Relève ».' }
        ]}
      />

      <BookSection title="Au bord du puits">
        <p>
          La porte du puits est ouverte et le but du voyage se trouve juste en dessous. Gardez une vingtaine de minutes pour cette dernière scène. Les joueurs doivent y reprendre leur souffle, faire le point sur ce qu’ils ont appris et décider s’ils descendent tout de suite.
        </p>
        <ALire>
          <p>
            La porte ronde roule sur le côté et un souffle froid vous arrive au visage. C’est du vent. Vous n’en avez pas senti depuis que vous avez quitté Nirn. Il passe entre les bras de l’instrument et s’engouffre derrière vous dans le couloir par lequel vous êtes arrivés. La flamme de votre lanterne se couche, puis se redresse, et vous vous apercevez que vous respirez sans elle.
          </p>
          <p>
            Devant vous, le sol s’arrête au bord d’un trou très large. Des paliers de pierre descendent le long de la paroi et s’enfoncent dans le noir. Tout au fond, une lumière pâle bat lentement. Dans son coffret, le fragment bleu s’est mis à battre au même rythme.
          </p>
        </ALire>
        <p>
          Cet air est celui que le Pylône avait produit autrefois et que la porte fermée avait gardé. Il remplit maintenant tout l’observatoire, et il y en a bien assez pour plusieurs jours. Le groupe n’a donc plus besoin de compter ses crans. S’il a visité le dortoir, ajoutez que les petits hamacs se balancent derrière la porte basse.
        </p>
        <p>
          C’est alors qu’une voix sort du coffret. Le fragment d’éthérium résonne avec la grosse pierre qui fait voler le navire, et si près du Pylône, on entend à travers lui ce qui se dit à bord. C’est Irius, resté auprès du cœur du vaisseau. S’il est mort, c’est Aude, l’une des jeunes mages. Donnez-lui ces répliques, car elles permettent à toute la table de repartir avec la même histoire en tête.
        </p>
        <p>
          « Vous m’entendez ? Vraiment ? D’accord. Écoutez, il y a une lumière dorée dans le ciel, elle grossit, et elle vient droit sur nous. C’est l’archimage, je ne vois pas qui d’autre. Il ne peut rien faire de cette machine sans votre cristal, donc c’est vous qu’il vient chercher. »
        </p>
        <p>
          La voix se coupe, puis revient. « Demain, en bas, ce sera la nouvelle lune, et on ne verra plus Masser. Plus rien n’arrêtera le colosse. Il faut que le Pylône soit réveillé cette nuit. Alors dites-moi ce que vous voulez faire. Si vous descendez maintenant, vous serez devant la machine avant lui. Si vous êtes trop fatigués, reposez-vous, mais il sera juste derrière vous. »
        </p>
        <p>
          Si les personnages racontent à Irius que Jazhira a passé sa vie dans le siège du Pylône, la voix ne répond pas tout de suite. Elle demande ensuite si la pilote est restée longtemps seule. Laissez les joueurs le lui dire. Personne n’a besoin de décider maintenant qui s’assiérait à son tour dans le siège, mais la question est posée. Ensuite, le groupe choisit.
        </p>

        <BookHeading>Descendre sans attendre</BookHeading>
        <p>
          Les personnages gardent leurs blessures et la Magie qu’il leur reste. En échange, ils conservent toute leur avance sur Vaelion. Au scénario 14, cette avance se compte en tours, c’est-à-dire en occasions d’agir pour chaque personnage. Ils auront un tour de plus pour travailler sur le Pylône avant que l’archimage n’entre dans la salle. Ce tour s’ajoute à celui de la porte refermée et à celui de la barricade, s’ils les ont gagnés.
        </p>

        <BookHeading>Une dernière nuit de sommeil</BookHeading>
        <p>
          Les personnages peuvent retourner dormir au vaisseau. Chacun récupère toute sa Santé et toute sa Magie, et la lanterne se remplit. Si Helvion est en vie, il profite de ces heures pour réparer 1 point de Coque, ce qui suffit à remettre debout un navire tombé à 1. Mais le trajet et le repos prennent presque toute la dizaine d’heures qui restait. Le groupe perd le tour d’avance qu’il aurait eu en descendant tout de suite, et Vaelion descendra dans le puits peu après lui.
        </p>
        <p>
          Comme on respire maintenant dans tout l’observatoire, ils peuvent aussi dormir dans les hamacs du dortoir. Ils se reposent aussi bien, au même prix, mais sans réparer le navire. Si Jazhira les connaît, elle veille sur eux en fredonnant, et elle les réveille quand elle entend un bruit de pas du côté de la porte aux deux lunes. C’est Vaelion qui arrive avec ses gardes, et il est temps de descendre.
        </p>
        <p>
          Si le groupe est déjà rentré au vaisseau plus tôt dans la séance pour remplir sa lanterne, son tour d’avance est déjà perdu et il n’a plus le temps de dormir. Il doit descendre.
        </p>
        <p>
          Si Jazhira a parlé avec le groupe, elle sort du dortoir au moment où il s’apprête à descendre, même si elle ne voulait plus rien dire tout à l’heure. Elle s’arrête en haut des marches. « Il fait froid, en bas, dit-elle. Le jour où Jazhira s’est assise, elle n’avait pas pris de couverture. Prenez-en une. » Elle pense à celui d’entre eux qui prendra peut-être sa place. Terminez la séance quand le premier personnage saute vers le palier le plus proche. Le scénario 14 commence à cet instant, dans le puits, avec Vaelion qui approche et le Pylône à réveiller avant le matin.
        </p>
      </BookSection>

      <BookSection title="Ce que le groupe emporte dans le puits">
        <p>
          Gardez les lignes qui correspondent à votre partie. Presque toutes serviront dès la prochaine séance, dans la salle du Pylône. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a ouvert la porte aux deux lunes avec la lumière du fragment.',
              change: 'Vaelion Sul l’a vue depuis son navire et sait où se poser. Ses gardes et lui agiront avant tout le monde au premier tour du combat.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe s’est battu contre les deux gardes morts du couloir.',
              change: 'Le choc des armes a réveillé les lames de pierre du puits. Il faudra passer entre elles pour descendre.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a réussi à terminer la mesure de l’observatoire.',
              change: 'Un personnage choisi par la table gagne +2 pour accorder le fragment au Pylône.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a dit la vérité à Jazhira sur le navire.',
              change: 'Si le test était réussi, un personnage pourra relancer un test de Sang-froid grâce au geste contre la peur qu’elle lui a montré. Dans tous les cas, elle sait qu’elle est morte, et elle pourra tenir compagnie à celui qui resterait sur Masser.',
              quand: 'Scénarios 14 et 15'
            },
            {
              fait: 'Le groupe n’a pas dit la vérité à Jazhira, ou ne l’a pas rencontrée.',
              change: 'Personne n’a appris son geste contre la peur. Si le groupe ne l’a pas vue du tout, elle viendra elle-même expliquer ce que coûte le siège.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Un personnage a promis à Jazhira de chercher les gens du navire.',
              change: 'Il pourra se rendre en Elsweyr, où quelqu’un connaît encore la berceuse qu’elle fredonnait.',
              quand: 'Épilogues du scénario 15'
            },
            {
              fait: 'Un personnage a vu, dans la serre, la vie qu’il aurait eue sans son arrestation.',
              change: 'Vaelion lui proposera de lui rendre cette vie s’il le laisse utiliser la machine. Gardez les mots exacts du joueur.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a rattrapé Vedran au-dessus du cratère.',
              change: 'L’envoyé des Elfes noirs estime qu’il lui doit la vie. Il acceptera de prendre le siège du Pylône si on le lui demande.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Vedran a disparu au-dessus du cratère.',
              change: 'Il n’aidera pas le groupe contre les gardes de Vaelion. Quelqu’un porte sa chevalière et devra la rapporter à sa fille, en Morrowind.',
              quand: 'Scénarios 14 et 15'
            },
            {
              fait: 'Le groupe a aligné les anneaux de la porte ronde.',
              change: 'Il peut la refermer derrière lui. Vaelion devra la forcer, ce qui donne au groupe un tour de plus devant la machine.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe avait pris Lucan Meroval au scénario 11 et a dressé une barricade en haut du puits.',
              change: 'Vaelion doit la dégager avant de descendre. Elle donne au groupe un tour de plus devant la machine.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe descend dans le puits sans s’être reposé.',
              change: 'Il garde ses blessures, mais il a de l’avance et gagne un tour de plus avant l’arrivée de Vaelion.',
              quand: 'Scénario 14'
            },
            {
              fait: 'Le groupe a dormi, ou il est retourné au vaisseau remplir sa lanterne.',
              change: 'Il n’a pas le tour d’avance gagné par ceux qui descendent tout de suite, parce que Vaelion a eu le temps de le rattraper. S’il a dormi, chacun a retrouvé toute sa Santé et toute sa Magie.',
              quand: 'Scénario 14'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
