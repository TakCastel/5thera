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

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont toujours dans la grande ville du scénario 4, Haltevoie ou Sentinelle. Ils savent que le Thalmor,
          c’est-à-dire les Hauts-Elfes qui les poursuivent depuis le début, prépare une expédition pour piller l’Airain creux,
          une ruine perdue dans la montagne. Ils veulent y arriver avant lui. Seulement, la feuille qui décrit la ruine, dans le dossier volé au Thalmor, mesure le chemin à partir d’une vieille borne de pierre qui porte le numéro sept, et personne en ville ne sait où se dresse cette borne.
        </p>
        <p>
          Voici ce que les joueurs ignorent encore et que vous devez savoir. Le Thalmor cherche au fond de la ruine une tablette qui parle d’un vaisseau éthernautique, c’est-à-dire d’un navire fait pour voyager entre les mondes. Il ramasse aussi dans la région des pièces de machines laissées par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années, parce qu’il assemble une grande machine à Alinor, sa capitale. Ces recherches sont la cause des trois affaires de ce scénario.
        </p>
        <p>
          Un matin, à l’auberge de la Lanterne sourde, l’allié qui a lu ce dossier pour eux leur montre trois lettres de gens qui demandent de l’aide.
          Un hameau se fait piller la nuit, un voleur dépouille les clients de l’auberge, et une caravane est bloquée au pied d’un col.
          Chacune de ces trois affaires mène à la borne sept, si bien qu’une seule suffit pour continuer la campagne.
        </p>
        <p>
          Le choix des joueurs est donc le suivant : partir vite avec le strict nécessaire, ou rester quelques jours de plus pour
          aider d’autres gens et gagner un objet, de l’argent ou un allié. Chaque jour passé ici laisse au Thalmor le temps
          d’envoyer du monde vers la ruine. Le scénario se termine quand le groupe quitte la ville pour la montagne.
        </p>
      </BookSection>

      <BookSection title="Trois lettres sous la lanterne">
        <p>
          On est au lendemain de la réunion secrète que le groupe est allé espionner au scénario 4. Le contact est l’allié
          qui a su lire le dossier volé au Thalmor. C’est l’archiviste{' '}
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> si vous jouez à Haltevoie, et le
          courtier <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> si vous jouez à Sentinelle. Il a donné rendez-vous aux
          personnages très tôt, dans la salle commune de la Lanterne sourde, parce que personne ne s’étonne de voir des
          inconnus parler autour d’une table d’auberge.
        </p>
        <ALire>
          <p>
          Les volets sont encore fermés et les clients dorment à l’étage. L’aubergiste a poussé les bancs contre le mur pour
            laver le sol, et il a allumé la lanterne de fer qui pend au-dessus de votre table. Elle éclaire vos mains et le bord
            des bols. Le reste de la salle est dans le noir. Tout au fond, près de la porte de derrière, vous devinez une petite
            table avec un verre de vin que personne n’a bu.
          </p>
          <p>
          Votre contact vous attendait. Il a les yeux rouges de quelqu’un qui a peu dormi. Il pose trois lettres devant
            vous, l’une après l’autre, et il met un bol sur chacune pour qu’elles restent à plat. La première est écrite sur du
            papier d’emballage, d’une main qui n’a pas l’habitude. La deuxième sent le ragoût. La troisième porte un beau cachet
            de marchand, et on l’a écrite si vite que l’encre a coulé.
          </p>
        </ALire>
        <p>
          Le contact explique d’où viennent ces lettres. Leurs auteurs ont d’abord demandé de l’aide à la garde, qui
          les a renvoyés chez eux. Il en reçoit souvent de pareilles, car on sait en ville qu’il connaît du monde. Il a gardé
          ces trois-là après avoir compris que les ennuis venaient peut-être des gens qui poursuivent les personnages.
        </p>
        <p>
          « Dans la première lettre, une vieille dame raconte qu’on pille son hameau et que deux personnes sont mortes, dit-il. Les
          pillards ont laissé le grain et ils ont pris des poulies. Des poulies ! Qui prend des poulies, sinon quelqu’un qui
          veut descendre quelque part ? La deuxième est de Bren, le patron d’ici. On vole ses clients et on fouille leurs
          papiers. La dernière vient d’un marchand coincé sous un col. Des bergers lui barrent la route, parce que des étrangers très polis ont emmené trois des leurs et qu’on ne les a pas revus. »
        </p>
        <p>
          Il ajoute tout bas : « Je ne sais pas où est votre borne. Mais les gens du Thalmor préparent leur voyage vers la ruine, ils achètent, ils
          embauchent, ils font porter des choses. L’un de ceux qu’ils ont embêtés a forcément vu où ils les portent. »
        </p>
        <p>
          Il a raison, et vous devez savoir pourquoi. La borne sept se dresse au bord du vieux chemin des mines, un peu au-dessus
          du hameau et du col. Le Thalmor en a fait le point de rassemblement de son expédition, et tout ce qu’il achète ou fait
          voler dans la région doit y être déposé. Les montagnards passent devant tous les jours. Ils l’appellent la pierre aux
          chèvres, et la mousse a recouvert son numéro. Voilà pourquoi personne n’a su répondre quand le contact a demandé une
          borne sept.
        </p>
        <p>
          Dites franchement aux joueurs qu’ils peuvent choisir selon leur envie, puisque chaque affaire leur donnera l’emplacement
          de la borne. Ils ont le temps d’en faire une deuxième s’ils acceptent d’en payer le prix en jours. Je vous déconseille
          d’en jouer trois, parce que la soirée serait trop longue et que le Thalmor prendrait trop d’avance.
        </p>
        <p>
          S’ils les refusent toutes, le contact se débrouille seul. Il passe deux jours à comparer de vieilles cartes de
          mines, et il finit par trouver la borne. Le groupe perd alors autant de temps que s’il avait aidé le hameau, sans rien gagner en échange. Retirez donc 2 points d’Avance, selon la règle expliquée plus bas, et passez directement à la dernière veillée. C’est le contact qui leur apprendra alors que le Thalmor cherche une tablette. Il le tient du traducteur Marelle, que le Thalmor fait travailler, ou de son apprentie Sera. Si ces deux-là ne parlent plus à personne depuis le scénario 4, il le tient de la libraire Nahla.
        </p>
        <p>
          Il se peut enfin que le contact ait été arrêté au scénario 4, parce que les personnages l’ont dénoncé à l’inquisiteur
          Syllandil, l’homme du Thalmor qui les interrogeait. Dans ce cas,
          c’est la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, son intermédiaire de toujours,
          qui apporte les trois lettres et qui tiendra son rôle jusqu’au scénario 8. Elle demande vingt septims, la monnaie de
          l’Empire, parce qu’elle prend un gros risque.
        </p>
        <RuleBox title="L’Avance sur les éclaireurs" label="Règle">
          <p>
          L’Avance est le nombre de jours que le groupe a gagnés sur le Thalmor. Le gros de l’expédition part dans huit jours.
            Mais le Thalmor n’a plus de nouvelles des trois bergers qu’il a envoyés à la ruine, et il veut savoir pourquoi avant
            de déplacer tout le monde. Il enverra donc des éclaireurs dans quatre jours. Le groupe commence avec 4 points
            d’Avance. S’il n’a pas réussi à entendre la date du départ pendant la réunion du scénario 4, le contact a perdu une
            journée à l’obtenir, et le groupe commence avec 3 points seulement.
          </p>
          <p>
          Retirez 2 points pour le hameau, 1 pour l’auberge et 2 pour le col. Ces chiffres comprennent l’aller, le retour et
            une nuit de sommeil. Une journée de repos ou de détour coûte 1 point. Les deux jours de marche jusqu’à la ruine ne
            comptent pas, puisque les éclaireurs doivent les faire eux aussi.
          </p>
          <p>
          Ce qui reste d’Avance décidera du nombre d’ennemis à la sortie de la ruine, au scénario 7. Dès que Vaelor, l’agent qui
            surveille le groupe, verra qu’il a quitté la ville, il lancera derrière lui les mercenaires qu’il aura eu le temps de réunir. S’il reste 2 points ou plus, il n’en aura trouvé que trois. À 1, il y en aura un de plus. À 0 ou moins, il y en aura deux de plus, et des
            éclaireurs seront déjà sur place. La partie n’est pas perdue pour autant. Elle sera seulement plus dure. Donnez ces
            chiffres aux joueurs avant qu’ils choisissent.
          </p>
        </RuleBox>
        <RuleBox title="L’Attention du Thalmor" label="Règle">
          <p>
          L’Attention est le compteur qui mesure ce que le Thalmor sait du groupe. Elle garde la valeur qu’elle avait à la fin du
            scénario 4. Un test raté en ville l’augmente toujours de 1, et les moyens de la faire baisser qui n’ont pas encore
            servi restent disponibles. Les tests ratés au hameau ou au col ne la changent pas.
          </p>
          <p>
          Une seule règle change. Quand elle atteint 6, le Thalmor n’envoie plus de convocation comme au scénario 4. Trois soldats attaquent les
            personnages la nuit suivante, comme le raconte la dernière veillée, puis l’Attention redescend à 3. Elle cesse de
            compter quand le groupe part pour la montagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les faux morts de Val-aux-Gerbes">
        <p>
          La première lettre vient de Val-aux-Gerbes, un hameau de onze familles sur la route de la montagne, à moins d’une
          journée de la ville. Depuis une semaine, des visiteurs le pillent chaque nuit. La quatrième nuit, ils ont étranglé un
          couple dans son lit, les Orsel. Les habitants sont persuadés d’avoir affaire à des draugr, les morts-vivants des vieux
          tombeaux nordiques, parce que ceux qui les ont aperçus parlent de visages gris.
        </p>
        <p>
          Ce sont en réalité cinq pillards bien vivants, qui se couvrent le visage de cendre pour faire peur. Un acheteur du Thalmor les paie pour trouver un coffret de fragments de machines dwemers, fabriquées par ce peuple d’ingénieurs disparu depuis des milliers d’années. Il pense que ces pièces l’aideront à faire fonctionner les mécanismes de la ruine. Un colporteur lui a raconté que des
          enfants jouaient avec un métal qui ne rouille pas, dans la dernière rangée de maisons avant les champs. Il y a deux
          maisons dans cette rangée. Les pillards ont cru que le coffret était chez les Orsel, et ils les ont tués en venant le chercher. Il est en fait chez leur voisin, Odran Sel, qui a compris leur erreur et n’ose rien dire.
        </p>
        <p>
          Le groupe arrive l’après-midi par le chemin du sud, qui s’arrête au puits, au milieu d’une petite place. La maison de la
          doyenne est au nord de cette place. La grange commune est au sud-ouest. À l’ouest, juste avant les champs, se
          trouvent la maison des Orsel puis, un peu plus au nord, celle d’Odran, avec son toit plat et son étable. Les pillards
          viennent toujours d’un bosquet, de l’autre côté des champs, et ils traversent tout droit.
        </p>
        <p>
          Du côté de Haltevoie, ces champs sont couverts d’un blé trempé de pluie. La moisson est en retard, car plus personne
          n’ose y rester le soir, et la boue garde les traces. Du côté de Sentinelle, on cultive une orge basse entre
          des canaux. On s’y cache mal, mais on peut ouvrir une vanne pour inonder le champ et ralentir les pillards.
        </p>
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne, est l’auteur de la lettre. Elle a plus de soixante-dix ans
          et elle reçoit le groupe dans sa cuisine, au milieu des couvertures de tous les voisins qui n’osent plus dormir chez
          eux. Elle craint qu’on la renvoie encore une fois, alors elle pose sa bourse sur la table avant même de dire bonjour.
          Il y a trente septims dedans, presque tous en petites pièces. Le couple assassiné n’est pas encore enterré, parce que personne ne veut être surpris dehors à la tombée du jour.
        </p>
        <p>
          « On a fait la quête. Comptez, si vous voulez, moi je l’ai compté deux fois. En ville, le monsieur de la garde m’a dit
          que je lui faisais perdre son temps. » Elle pousse la bourse vers eux. « Les Orsel, je les ai mariés, et c’est moi qui
          les ai trouvés. Alors draugr ou pas draugr, je voudrais que ça s’arrête. Et je voudrais qu’on puisse les enterrer sans
          regarder si le soleil baisse. »
        </p>

        <BookHeading>Des traces dans les champs</BookHeading>
        <p>
          Le groupe a quelques heures devant lui avant la nuit. En posant des questions, il remarque vite que ces morts-vivants
          volent des choses étranges. Ils ont laissé le grain et ils ont pris de la corde, de l’huile, des clous et deux
          poulies. L’acheteur du Thalmor leur a demandé d’en rapporter, car il faut descendre dans un puits pour entrer dans la ruine.
        </p>
        <p>
          Le cadenas de la grange a été ouvert avec soin, ce qu’un mort-vivant ne ferait pas. Les tiges cassées dessinent un
          trajet bien droit à travers les champs. Enfin, le plancher des Orsel a été arraché après leur mort, une fois la maison
          vide. Ces gens cherchent donc un objet caché, et ils ne l’ont pas trouvé là. Il ne reste plus qu’une maison dans la
          rangée, celle d’Odran. C’est là qu’ils iront cette nuit. Le test « Lire les traces du hameau », dans « En jeu », dit si le groupe le comprend à temps. S’il est raté, les pillards arrivent avant que les personnages soient en place, et il n’y a pas d’embuscade possible.
        </p>

        <BookHeading>Le coffret sous la mangeoire</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> est un fermier d’une quarantaine d’années, marié, avec des enfants. L’an
          dernier, il a trouvé des morceaux de métal au fond d’un ravin, à une demi-heure de marche au nord-ouest. Il les a
          rapportés pour amuser ses petits, puis il les a rangés dans un coffret sous la mangeoire de son étable. La nuit du
          meurtre, il a entendu du bruit chez les Orsel et il n’est pas sorti. Quand il a vu leur plancher arraché, il a compris
          ce qu’on cherchait. Il en a si honte qu’il ne traverse plus la cour lorsque la doyenne s’y trouve.
        </p>
        <p>
          Il ne se confie que si l’on réussit le test décrit dans « En jeu ». Il commence par parler du temps, puis il avoue, les yeux sur ses bottes. Il indique aussi le ravin où il a trouvé le métal. Ce ravin passe derrière le bosquet des pillards et longe le chemin qu’ils prennent. Ceux qui s’en servent pour se déplacer sans être vus ont +2 au test de Furtivité de cette nuit, pour l’embuscade comme pour la filature.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. Écoutez, ce qu’ils cherchent, c’est moi qui l’ai. C’est de la vieille
          ferraille dwemer, je l’avais prise pour les petits. J’ai entendu du bruit chez les Orsel, cette nuit-là. Je me suis dit
          que c’était le chien. Ils n’ont pas de chien. » Il s’essuie la bouche. « Ne le répétez pas à Mira. S’il vous plaît. Je
          vous donne tout le coffret, mais ne lui dites pas qu’ils sont morts à ma place. »
        </p>
        <p>
          S’il n’a rien avoué, Odran essaie de déplacer le coffret tout seul à la tombée de la nuit. Les personnages postés près de chez lui le verront traverser la cour avec, et les pillards aussi. Il faudra alors le protéger.
        </p>
        <p>
          Qu’il ait avoué ou non, Odran donne le coffret au matin à ceux qui ont empêché les pillards de le prendre, et il leur demande de garder son secret. Le groupe y trouve une tige d’airain qui donnera +2 à un seul test sur un mécanisme de la ruine, au scénario 6.
        </p>

        <BookHeading>Embuscade au bord du village</BookHeading>
        <p>
          Les cinq pillards sortent du bosquet au milieu de la nuit et marchent vers la maison d’Odran, où ils espèrent enfin trouver le coffret. Leur chef, <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>,
          est un ancien soldat nordique qui s’est mis à voler quand la Légion a cessé de le payer. Il a inventé l’histoire des
          draugr pour que les habitants restent enfermés et que personne ne soit blessé, et il avait interdit à ses hommes de tuer. Mais les
          Orsel se sont réveillés, et l’un de ses hommes, Skerr, les a étranglés. Ronvek n’a pas osé le punir, parce que Skerr lui
          fait peur et qu’il a besoin de lui pour finir ce travail.
        </p>
        <p>
          Le groupe peut attaquer les pillards, parler à leur chef ou les suivre en secret. La plupart des joueurs voudront d’abord leur tendre un piège. On peut se poster sur le toit d’Odran, dans la grange ou au
          milieu du champ, sur leur trajet. Un test de Furtivité DD 12 réussi ajoute 1d6 dégâts à la première attaque. S’il est
          raté, les pillards aperçoivent quelqu’un et le combat commence sans cet avantage. Ronvek sonne la retraite dès que deux
          de ses hommes sont tombés.
        </p>
        <p>
          Si le combat tourne mal pour les personnages, Ronvek ne les achève pas. Il prend le coffret et s’en va. Mira les
          soigne dans sa cuisine, et au matin les traces des pillards mènent tout droit à la borne.
        </p>

        <BookHeading>Le repentir du chef des pillards</BookHeading>
        <p>
          On peut aussi arrêter les pillards en parlant à Ronvek, leur chef, qui avait interdit de tuer et qui a honte de la mort des Orsel. On peut l’appeler, par exemple depuis une fenêtre. C’est un test de Discours DD
          13, avec +2 si quelqu’un cite le nom de Skerr, l’homme de la bande qui les a étranglés, et l’accuse du meurtre. Ceux qui se sont cachés près du champ ont pu
          entendre ce nom quand la bande approchait. Si le test est raté, Skerr n’attend pas la fin de la discussion et se jette
          sur le personnage le plus proche.
        </p>
        <p>
          S’il est réussi, Ronvek lève la main pour arrêter ses hommes. Si on a cité Skerr, il demande d’abord : « Qui vous a donné ce nom ? » Il n’attend pas vraiment la réponse. Il n’avait pas osé punir Skerr, et maintenant que des inconnus parlent de ce meurtre devant toute la bande, il ne peut plus se taire. Il s’essuie la figure et la cendre s’en va par plaques. « J’avais dit qu’on ne touchait à personne, dit-il à Skerr. Je l’avais dit devant tout le
          monde. »
        </p>
        <p>
          « La femme Orsel allait crier, répond Skerr. Vous étiez dehors, vous, chef. Elle me regardait et elle allait crier. »
        </p>
        <p>
          Si on lui promet de le laisser partir, Ronvek livre Skerr et donne le billet de son acheteur. Si on le lui refuse, il se bat, parce qu’il sait que la garde le pendrait avec Skerr. S’il obtient cette promesse, il s’en va avec le reste de sa bande. Il reste alors à décider
          du sort du prisonnier. Une partie du hameau veut le pendre tout de suite, l’autre veut l’amener à la garde. Mira
          demande aux personnages de trancher devant tout le monde, parce qu’ils n’ont perdu personne et qu’ils seront plus
          justes qu’elle. Il n’y a pas de bonne réponse prévue. Le hameau respectera leur décision, quelle qu’elle soit.
        </p>

        <BookHeading>Filature jusqu’à la vieille pierre</BookHeading>
        <p>
          Les joueurs peuvent enfin laisser les pillards prendre le coffret et les suivre dans le noir. Un seul personnage marche devant et lance le dé pour tout le groupe, avec un test de Furtivité DD 12. Les autres le suivent d’assez loin pour qu’on ne les entende pas. Personne ne se bat cette nuit-là. Les pillards marchent jusqu’à une pierre dressée au bord du chemin des mines,
          où les attend un homme vêtu de gris. C’est un employé de Vaelor, l’agent du Thalmor que le groupe a vu à la réunion. Il
          ouvre le coffret, compte les morceaux et paie Ronvek. « Il ne manque plus que la tablette du vaisseau, dit-il, et
          celle-là n’est pas dans un village. Elle est au fond du puits d’admission. » Il parle de la tablette que le Thalmor veut prendre dans l’Airain creux, et du puits par lequel on entre dans la ruine. Puis il repart vers la ville.
        </p>
        <p>
          Le hameau est tranquille, puisque les pillards ont ce qu’ils voulaient. Mais le Thalmor emporte les fragments, et le
          groupe n’aura pas la tige d’airain. Si le test de Furtivité est raté, les pillards entendent leurs suiveurs à mi-chemin, et il faut se battre ou parler, comme dans les deux scènes précédentes.
        </p>

        <BookHeading>Le matin où l’on enterre les Orsel</BookHeading>
        <p>
          Quelle que soit la façon dont la nuit s’est passée, le groupe connaît maintenant l’endroit où se dresse la borne. Il y a suivi les pillards, ou bien il remonte leurs traces au matin, puisque c’est là qu’ils livraient leur butin. Le trajet finit à la pierre que les montagnards appellent la pierre aux chèvres, et sous la mousse on lit un sept.
        </p>
        <p>
          S’il a fouillé Ronvek ou négocié avec lui, il a aussi le billet de l’acheteur, fermé par un cachet que le groupe connaît déjà, celui des trois plumes autour d’un œil qu’utilisent ces agents du Thalmor. On y voit un croquis du chemin des mines, depuis la borne jusqu’au « puits d’admission »,
          l’entrée de la ruine. Au dos, Ronvek a noté des mots entendus chez son acheteur sans les comprendre : « Tablette.
          Vaisseau éthernautique. » Le contact expliquera ces mots au retour.
        </p>
        <p>
          Il reste une dernière scène au hameau. Comme plus personne n’a peur de rester dehors, on enterre enfin les Orsel, et Odran creuse la tombe. Mira remercie les personnages, puis
          elle leur demande pourquoi les pillards s’en sont pris à cette maison plutôt qu’à une autre. Odran s’arrête de
          pelleter, juste derrière elle.
        </p>
        <p>
          Il sait que les pillards cherchaient son coffret et que ses voisins sont morts à sa place. Si les personnages le savent aussi, ils peuvent se taire ou le dire. Dans le premier cas, Odran garde sa place au
          hameau et vit avec son secret. Dans le second, ses voisins ne veulent plus le voir. Il doit partir le jour même avec sa
          femme et ses enfants, et il demande au groupe de les accompagner jusqu’en ville, où le contact lui trouvera un travail
          de palefrenier. Rien ne punit les joueurs dans un cas ni dans l’autre, et ils gardent la tige s’ils l’avaient reçue.
        </p>
      </BookSection>

      <BookSection title="Une voleuse à la Lanterne sourde">
        <p>
          La deuxième lettre vient de l’auberge même où les personnages lisent leur courrier.{' '}
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, le patron, l’a achetée il y a vingt ans avec sa prime de soldat.
          Depuis quelque temps, les bourses de ses clients disparaissent sans que personne ne sente rien, et la porte de derrière,
          qu’il ferme lui-même le soir, est ouverte le matin. La voleuse entre et sort par là, et c’est elle qui a laissé les traces de pas mouillées que le groupe a pu voir au scénario 4.
        </p>
        <p>
          Bren ne veut pas de la garde, car des soldats dans la salle feraient fuir les clients qui lui restent. Il offre une
          chambre, les repas et cinquante septims à qui trouvera le voleur. S’il avait refusé de loger le groupe au scénario 4,
          parce que les personnages lui avaient posé trop de questions sur sa propre vie, il s’en excuse et lui rend sa chambre.
        </p>
        <p>
          « Moi, je ne demande pas grand-chose, dit Bren. Vous vous installez, vous mangez, vous regardez les gens. Le ragoût est
          bon, ce soir. Si vous trouvez qui me vole, vous venez me le dire à moi d’abord, d’accord ? J’aimerais mieux que ça ne
          soit pas quelqu’un que je nourris. »
        </p>
        <p>
          La coupable est une jeune femme, <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>, qu’il nourrit justement tous les soirs.
          Le Thalmor la force à fouiller les voyageurs pour trouver des papiers scellés, et surtout le dossier des personnages.
          Elle porte une broche enchantée qui fait oublier son visage dès qu’on ne la regarde plus. Bren sait donc qu’il garde de la soupe pour une fille timide, mais il serait incapable de la décrire. L’affaire prend une seule
          journée et se joue en une soirée, sans quitter l’auberge. Si les joueurs ne s’en occupent jamais, Kesta signalera seulement au Thalmor que des voyageurs cherchaient
          une borne, et cela aidera Vaelor, l’agent qui surveille le groupe, à deviner où ils sont partis.
        </p>

        <BookHeading>Une soirée à tendre l’oreille</BookHeading>
        <p>
          La salle commune occupe le rez-de-chaussée. On y entre par la place, et le comptoir est à droite. La porte de derrière
          se trouve tout au fond, à côté d’une petite table et de l’escalier qui monte aux chambres. C’est à cette petite table
          qu’attendait un verre plein, le matin des trois lettres. Kesta s’y assoit chaque soir, et personne ne se souvient de l’y avoir vue.
        </p>
        <p>
          En bavardant avec les clients, avec Bren et avec Pip, son garçon de courses, le groupe apprend trois choses sans aucun
          test. D’abord, chaque témoin décrit un voleur différent, ce qui fait penser à de la magie. Ensuite, quelqu’un commande
          tous les soirs un verre à la petite table du fond, et Bren le retrouve parfois plein sans se rappeler à qui il l’a servi.
          Enfin, toutes les victimes étaient arrivées depuis peu et on avait aussi ouvert leurs lettres. Le voleur s’intéresse
          donc aux papiers plus qu’à l’argent.
        </p>
        <p>
          Pendant la réunion du scénario 4, les personnages ont peut-être lu une liste de paiements du Thalmor où figuraient le
          nom de l’auberge et trois dates. Bren reconnaît dans ces dates celles de trois vols. Le groupe sait alors que le voleur
          travaille pour le Thalmor, et il a +2 à tous les tests de cette enquête.
        </p>
        <p>
          Il y a deux bonnes façons de découvrir Kesta, en plus de l’observation de la salle décrite dans « En jeu ». On peut
          examiner la porte de derrière, avec un test de Perception ou de Crochetage DD 12. On trouve alors un petit loquet caché
          dans le montant. Il ouvre un panneau de bois, et derrière ce panneau il y a une soupente, sous l’escalier. On y voit une couverture trop courte, car c’est là que Kesta dort en cachette.
        </p>
        <p>
          On peut aussi tendre un piège. Un personnage laisse dépasser de sa poche une lettre cachetée et parle un peu fort
          d’Ammar al-Rihad, l’homme qui a volé le dossier au Thalmor. Kesta a l’ordre de signaler au Thalmor ceux qui prononcent ce nom, donc elle s’approche, ce qui donne +2 pour la repérer. Mais d’autres clients ont entendu parler d’Ammar et le répètent en ville, donc l’Attention monte de 1.
        </p>
        <p>
          Si tout échoue, Kesta tente quand même sa chance pendant la nuit, dans la chambre des personnages. Elle fait craquer une
          lame du plancher, celui qui dort le moins bien ouvre les yeux, et il surprend la voleuse au pied des lits. La scène suivante peut commencer.
        </p>

        <BookHeading>La fille au visage oublié</BookHeading>
        <p>
          Kesta a vingt-deux ans. À sa mort, son père lui a laissé une dette énorme. L’inquisiteur Syllandil, l’homme du Thalmor
          qui présidait la réunion du scénario 4, l’a rachetée au prêteur. Depuis, il oblige la jeune femme à la rembourser en
          fouillant des bagages. Elle prend aussi les bourses, pour que l’on croie à des vols ordinaires.
        </p>
        <p>
          Quand on la découvre, elle a surtout peur. Si on essaie de l’attraper, elle s’enfuit par les toits, et il faut un test
          d’Athlétisme DD 14 pour la rattraper. Si on lui laisse la porte libre et qu’on lui parle calmement, elle reste. Elle
          voudrait d’abord savoir si l’aubergiste est au courant, parce qu’il est la seule personne gentille avec elle.
        </p>
        <p>
          « Lâchez-moi ! » On ne la tenait pas. Elle s’en rend compte et s’assoit sur une marche. « Il le sait, Bren, que c’est
          moi ? Il me garde de la soupe tous les soirs. Il croit que je suis timide. » Elle s’essuie le nez avec sa manche. « J’ai
          pas fait ça pour m’amuser. Mon père devait de l’argent. Des Hauts-Elfes ont racheté sa dette, et ils m’ont dit que je
          pouvais payer en fouillant des sacs. Il y en a un, Syllandil, il me parle toujours très gentiment. Il cherche des gens
          qui ont lu un dossier. C’est vous, non ? J’étais derrière le panneau, le matin de vos lettres. J’ai tout entendu, et
          j’ai encore rien dit. »
        </p>
        <p>
          Le panneau dont elle parle cache la soupente où elle dort, sous l’escalier, près de la porte de derrière. Sous sa couverture se trouve une page qui va mener le groupe à la borne sept. Kesta l’a volée à Syllandil lui-même, en espérant s’en servir un jour pour le faire chanter. Cette page vient du catalogue des objets que le Thalmor veut trouver.
          Une ligne y est entourée : « Tablette, dite du vaisseau éthernautique. Provenance : puits d’admission, au nord de la
          borne sept, par le vieux chemin des mines. » Avec le nom de ce chemin, le contact pourra retrouver la borne sur une carte.
        </p>
        <p>
          Cette page revient au groupe dans tous les cas. Si Kesta s’enfuit ou se fait arrêter, la page reste dans la soupente, avec
          la feuille ou l’objet qu’elle a pu voler aux personnages. Bren découvrira le panneau ouvert le lendemain matin.
        </p>

        <BookHeading>Le sort de Kesta Rook</BookHeading>
        <p>
          Les joueurs doivent maintenant décider ce qu’ils font d’elle. Kesta propose elle-même de disparaître, parce qu’elle sait que
          Syllandil la fera tuer le jour où il n’aura plus besoin d’elle.
        </p>
        <p>
          Ils peuvent la livrer à la garde. Elle racontera tout en cellule, y compris qui l’a arrêtée, et l’Attention monte de
          2. Bren voulait justement éviter de voir des soldats chez lui. Mécontent, il ne paie que vingt-cinq septims et ne loge
          plus le groupe.
        </p>
        <p>
          Ils peuvent la cacher, comme elle le demande. Il lui faut un toit, et la guérisseuse <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>{' '}
          l’accueille gratuitement dans son dispensaire. Si Maren y abrite déjà Sera Linne, l’apprentie que le groupe a pu
          protéger au scénario 4, elle n’a plus de place. La libraire Nahla prend alors Kesta dans son arrière-boutique contre
          vingt septims. L’Attention monte de 1, parce que Syllandil se demande où est passée son espionne. Mais la jeune femme garde sa broche et promet de rendre un service au groupe avant son départ. Elle ira voler chez Syllandil la description des personnages, comme on le verra pendant la dernière veillée.
        </p>
        <p>
          Ils peuvent enfin la convaincre de tromper Syllandil, avec un test de Discours DD 13. Elle reste à l’auberge, elle cesse
          de voler les bourses, et elle décrit à l’inquisiteur des voyageurs qui n’existent pas. Le Thalmor cherche au mauvais
          endroit et l’Attention baisse de 2. Si le test échoue de 1 à 4 points, elle accepte aussi et l’effet est le même, mais
          Syllandil comprendra d’ici une semaine. Elle le sait, et elle quittera la ville avant. Si l’échec est plus grave, elle
          prend peur et s’enfuit. Ce test raté n’augmente pas l’Attention, contrairement à la règle habituelle, puisque le groupe en paie déjà le prix en perdant Kesta.
        </p>
        <p>
          Si Kesta est cachée ou si elle accepte de tromper Syllandil, les vols s’arrêtent sans que la garde s’en mêle, et Bren paie la somme entière. Il voudra
          tout de même savoir qui c’était. Si les personnages le lui disent, il reste un moment devant sa marmite. « Elle aurait pu me parler de cette dette », dit-il. Puis il remplit un bol et demande où il faut le lui porter.
        </p>
        <p>
          Il se peut enfin que Kesta se soit enfuie, par les toits ou après une discussion qui lui a fait peur. Les vols cessent aussi, mais Bren n’a personne à qui demander des comptes et il ne paie que vingt-cinq septims. L’Attention ne bouge pas, car la jeune femme se cache de Syllandil autant que du groupe et ne lui raconte rien.
        </p>
      </BookSection>

      <BookSection title="Colère au col des bergers">
        <p>
          La troisième lettre vient de <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand khajiit, du peuple des
          hommes-chats. Comme beaucoup de Khajiits, il dit son nom au lieu de dire « je ». Le groupe a pu le rencontrer au
          scénario 3, à Puits-Maigre, où il cherchait une mule perdue. Il doit faire passer trois chariots par un col, à moins
          d’une journée de la ville, et des bergers armés en barrent la route. Il offre soixante septims à une escorte.
        </p>
        <p>
          À Haltevoie, il est venu de Sentinelle par la mer et il a loué des chariots sur place, ce dont il se plaint beaucoup.
          S’il est fâché avec le groupe depuis l’acte I, ou s’il est mort, sa nièce Zahrasha mène la caravane à sa place et
          fait la même offre.
        </p>
        <p>
          Ra’zzir a laissé ses chariots en bas du col et il est redescendu en ville chercher de l’aide. Il attend les personnages
          dans la cour de l’auberge. Il voudrait être passé avant demain soir, car son client a payé
          très cher pour être livré vite, et il préfère qu’on ne lui demande pas qui est ce client. Il le soupçonne en effet de travailler pour le Thalmor, et il a raison.
        </p>
        <p>
          « Ra’zzir paie trente septims ce matin et trente de l’autre côté du col, dit-il. C’est honnête, non ? À Puits-Maigre,
          Ra’zzir a vu un avis de recherche avec votre description, et Ra’zzir n’en a parlé à personne. Alors vous, vous ne
          demandez pas pourquoi il est pressé. Et surveillez le deuxième chariot, s’il vous plaît. La roue fait un bruit que
          Ra’zzir n’aime pas du tout. »
        </p>
        <p>
          Si Ammar al-Rihad, le voleur du dossier, est libre, le marchand donne aussi de ses nouvelles. Ammar tient maintenant
          les comptes chez ses cousins, dans une halte de caravanes, et il y a déjà trouvé trois erreurs.
        </p>
        <ALire>
          <p>
          Vous montez depuis le matin entre deux pentes raides. La route tourne une dernière fois, puis elle s’arrête devant un
            tas de rochers plus hauts qu’un homme. Les trois chariots s’immobilisent derrière vous et les cochers
            serrent les freins en jurant. Vous passez la main sur la pierre la plus proche. Elle porte des marques de pioche toutes
            fraîches.
          </p>
          <p>
          Quelqu’un vous appelle d’en haut. Ils sont cinq sur la pente de droite, enveloppés dans des couvertures, à l’abri
            de gros blocs. Une femme se lève avec un arc à la main. Elle doit dormir ici depuis plusieurs jours, car
            elle a les lèvres gercées et sa voix est enrouée. « Pas plus loin ! Dites à votre marchand de descendre aussi. Je veux
            voir tout le monde. »
          </p>
        </ALire>
        <p>
          Ces gens habitent la montagne et vivent de leurs bêtes. À Haltevoie, ce sont des Crevassais, un peuple des hautes terres
          que les Bretons n’aiment guère, et leur meneuse s’appelle Ysolde. À Sentinelle, ce sont des bergers rougegardes dont la
          famille garde ce col depuis toujours, et elle s’appelle Hajar. Le brouillard noie la bruyère du côté de Haltevoie, et on
          y entend les gens avant de les voir. Du côté de Sentinelle, la pierre est nue et le vent très sec. On voit de loin, et
          on est vu aussi.
        </p>
        <p>
          La meneuse n’en veut pas aux marchandises. Elle veut retrouver trois hommes de son village. Il y a un peu plus d’une semaine, des étrangers bien habillés y sont venus en se disant marchands d’épices. C’étaient des agents du Thalmor. Ils ont engagé trois des siens pour les
          guider jusqu’à l’Airain creux, et aucun des trois n’est revenu. Personne au village n’ose descendre dans cette ruine
          pour les chercher. Elle a donc fermé la route, parce que ces étrangers finiront par repasser et qu’elle compte
          les obliger à parler.
        </p>
        <p>
          « Vous êtes avec les étrangers qui ont emmené nos hommes ? » demande-t-elle.
        </p>
        <p>« Avec personne, répond Ra’zzir. Ra’zzir transporte des épices. »</p>
        <p>
          « Eux aussi, ils disaient qu’ils avaient des épices. » Elle le regarde un moment. « Ouvrez les chariots. »
        </p>
        <p>« Tous ? »</p>
        <p>« Tous, oui. J’ai le temps. »</p>

        <BookHeading>La caisse sous les épices</BookHeading>
        <p>
          Ra’zzir devient nerveux dès qu’on approche du troisième chariot, et les personnages ont un instant pour comprendre
          pourquoi avant que la meneuse descende. Une caisse y sonne comme du métal quand on la déplace. Sous une couche
          d’épices, elle contient des pièces de machines dwemers emballées dans de la laine. Un cachet est caché dessous, avec
          trois plumes autour d’un œil. Ra’zzir se doutait de quelque chose, car il avait reconnu l’odeur d’huile des caisses qu’il a vues sur les quais de Sentinelle. Mais on le payait bien, alors il n’a pas voulu vérifier, et il en a honte.
        </p>
        <p>
          Une étiquette clouée sous le couvercle donne aux personnages ce qu’ils cherchent : « À déposer borne sept, vieux chemin
          des mines, après le col. À compléter par la tablette du vaisseau éthernautique, puits d’admission. Puis Alinor. » L’Airain creux est la ruine où se trouve cette tablette, et le puits d’admission est son entrée. Le Thalmor veut donc rassembler cette caisse et le butin de la ruine au pied de la borne, avant d’envoyer le tout à son
          chantier d’Alinor, sa capitale.
        </p>
        <p>
          La meneuse reconnaîtra ce cachet, car les étrangers en avaient un pareil. Les joueurs doivent donc décider ce qu’ils font de la caisse, avant
          qu’elle fouille ou juste après. Quel que soit ce choix, ils finiront par connaître la borne. Si personne n’a ouvert la
          caisse, Ra’zzir décloue lui-même l’étiquette et la leur donne en les quittant, parce qu’il ne veut pas être pris avec.
        </p>

        <BookHeading>La meneuse ouvre la route</BookHeading>
        <p>
          Les personnages peuvent donner la caisse à la meneuse. Elle comprend alors qu’ils ne sont pas du côté des étrangers qui ont emmené ses hommes. Elle ouvre aussitôt le passage et les conduit elle-même jusqu’à la borne, un peu plus haut sur le chemin des mines. En
          revanche, Ra’zzir perd un gros client et refuse de payer les trente septims qui restent. L’Attention monte de 1, parce
          que le Thalmor cherche qui a fait disparaître sa marchandise.
        </p>

        <BookHeading>La promesse faite aux bergers</BookHeading>
        <p>
          Ils peuvent aussi négocier le passage sans prendre parti contre Ra’zzir. C’est un test de Discours DD 13.
          Pour la convaincre, les personnages doivent lui dire qu’ils vont eux-mêmes à l’Airain creux, la ruine où ses trois hommes ont disparu. C’est ce qui la décide.
        </p>
        <p>
          « Alors vous descendrez dans la ruine, vous, dit-elle. Nous, on n’a pas osé, et j’en suis malade. Nos hommes sont trois. Cherchez-les, et
          revenez nous dire ce qu’ils sont devenus. Même s’ils sont morts. Surtout s’ils sont morts, parce que leurs mères attendent. La caisse, je la garde. Vous me la redemanderez quand vous aurez quelque chose à me dire. »
        </p>
        <p>
          Si le groupe promet, elle ouvre le passage. La caisse reste chez les bergers comme gage, et Ra’zzir traverse le col sans elle, avec l’étiquette qu’il remet aux personnages. Il paie la somme entière, parce que ses autres marchandises sont sauvées. Il écrira à son client que la caisse est retenue au col, le Thalmor croira à un simple retard et l’Attention ne bougera pas. Notez bien cette promesse. Au scénario 6, le groupe découvrira ce qui est arrivé aux trois bergers, et l’un des leurs viendra lui poser
          la question. La réponse décidera si les gens du col l’aident au scénario 7.
        </p>
        <p>
          Si le test échoue de 1 à 4 points, elle accepte aussi, mais elle exige que les personnages dégagent les rochers
          eux-mêmes. Ils y passent l’après-midi et chacun perd 1d6 de Santé. Si l’échec est plus grave, elle garde avec la caisse tout le troisième chariot et ses épices, et elle laisse passer les deux autres. Ra’zzir ne paie alors que la moitié de ce qu’il devait encore.
        </p>

        <BookHeading>Un chargement livré sans histoire</BookHeading>
        <p>
          Ils peuvent au contraire cacher la caisse à la meneuse et la livrer. Il faut alors éviter la fouille, donc passer sans
          l’accord des bergers, comme on le verra juste après. Une fois le col franchi, Ra’zzir dépose la caisse au pied de la
          borne et paie la somme entière. Il envoie ensuite à son client un reçu où il décrit son escorte. Pour le Thalmor, des
          fugitifs n’auraient jamais livré cette caisse intacte. Il range donc ces gens parmi les employés du marchand, et
          l’Attention baisse de 1. En contrepartie, le Thalmor recevra les pièces dont il a besoin pour sa machine d’Alinor.
        </p>

        <BookHeading>Par le sentier des chèvres</BookHeading>
        <p>
          Pour passer sans l’accord des bergers, il y a deux chemins. Le premier est un sentier de chèvres qui quitte la route sur
          la gauche, avant les rochers, et la rejoint de l’autre côté en longeant un ravin. Il faut attendre la nuit, puis pousser
          les chariots à la main. C’est un test de groupe en Survie DD 12, que la moitié des personnages doit réussir. S’il est
          raté, tout le monde passe, sauf le deuxième chariot. Sa mauvaise roue cède, il tombe dans le ravin, et Ra’zzir ne paie que la moitié de ce qu’il devait encore. La caisse du Thalmor est dans le troisième chariot, elle passe donc avec le reste.
        </p>
        <p>
          L’autre chemin est la force. Il faut affronter cinq combattants bien abrités, une dizaine de mètres au-dessus de la
          route. Ils arrêtent de se battre dès qu’il y a un mort, d’un côté ou de l’autre, parce qu’ils sont là pour retrouver
          des vivants. Si le groupe est battu, la meneuse prend la caisse, fait soigner les blessés et les renvoie vers la ville.
          Ra’zzir a eu le temps d’arracher l’étiquette et la leur donne, mais il ne paie rien de plus.
        </p>
        <p>
          Si le premier mort est un berger, les autres ramassent leur compagnon et s’écartent. Le passage est ouvert de force, et Ra’zzir va déposer sa caisse à la borne comme prévu. Notez cette mort. Aucun montagnard ne viendra parler aux personnages à la sortie de la ruine, et les gens du col leur seront hostiles au scénario 7, comme s’ils leur avaient menti sur le sort des trois disparus.
        </p>
        <p>
          Si le groupe est passé sans rien promettre et sans tuer personne, les gens du col n’ont pas d’avis sur lui. Tout dépendra de ce qu’il répondra, à la sortie de la ruine, à celui des leurs qui viendra demander des nouvelles.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Lire les traces du hameau',
            competence: 'Survie ou Perception',
            dd: 11,
            reussite: 'Ce sont cinq hommes vivants qui viennent toujours du même bosquet, et la prochaine maison sur leur chemin est celle d’Odran.',
            echec: 'On comprend qu’ils reviendront, mais on ne sait pas dans quelle maison. Cette nuit, les pillards agiront avant que le groupe soit en place.'
          },
          {
            situation: 'Faire avouer Odran',
            competence: 'Discours',
            dd: 12,
            reussite: 'Il montre le coffret caché dans son étable, puis le ravin où il a trouvé les morceaux de métal.',
            echec: 'Il se ferme, et il essaiera de déplacer le coffret tout seul à la tombée de la nuit.'
          },
          {
            situation: 'Repérer la voleuse dans la salle de l’auberge',
            competence: 'Perception',
            dd: 13,
            reussite: 'Le personnage remarque que tout le monde contourne une chaise, près de la porte de derrière, sans jamais la regarder. Kesta y est assise.',
            echec: 'On ne la voit qu’une fois sa main dans un sac. Un personnage y perd un objet ou une feuille du dossier, que l’on retrouvera dans la soupente.'
          },
          {
            situation: 'Comprendre à quoi servent les pièces de la caisse',
            competence: 'Savoir (Dwemers)',
            dd: 13,
            reussite: 'Ce sont des articulations, comme des genoux ou des coudes. La machine à laquelle on les destine a une forme humaine et serait haute comme une tour.',
            echec: 'Une pièce se met à bourdonner dans la main du personnage. Les bêtes s’affolent, et les bergers savent aussitôt qu’il y a une caisse étrange dans le troisième chariot.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Au hameau. Il se replie quand deux de ses hommes sont tombés, et il se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Il fuit à la moitié de sa Santé, sauf Skerr, qui sait ce qui l’attend s’il est pris.' },
          { nom: 'Gens du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au col. Ils sont à couvert et en hauteur. Ils arrêtent de se battre au premier mort, d’un côté ou de l’autre.' },
          { nom: 'La meneuse du col', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Au col. Elle se bat à l’arc.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Seulement si l’Attention atteint 6. Ils viennent de nuit prendre les papiers du groupe et repartent dès qu’ils les ont.' }
        ]}
      />

      <BookSection title="Dernière veillée avant la montagne">
        <p>
          Quand le groupe a réglé une ou deux affaires, il retrouve son contact pour une dernière soirée en ville. C’est la fin de
          la séance, et les joueurs doivent en sortir en sachant où ils vont et pourquoi. Jouez-la à la Lanterne sourde, à la
          table du premier matin. Si Bren ne veut plus d’eux, ils se retrouvent dans l’arrière-boutique de Nahla, la libraire.
        </p>
        <ALire>
          <p>
          Les derniers clients sont montés se coucher. La lanterne de fer est allumée au-dessus de votre table, et cette fois
            votre contact a étalé une carte à la place des lettres. Il l’a couverte de traits de crayon et il a
            renversé un peu de thé sur la mer. Il compare une dernière fois ses notes avec ce que vous savez du chemin des mines. Son doigt quitte la ville,
            monte le long d’un chemin presque effacé, puis s’arrête.
          </p>
          <p>
          Il pose un petit caillou à cet endroit. « Voilà votre borne, dit-il. Elle était à moins d’une journée d’ici. Je l’ai
            cherchée partout, et des bergers s’assoient dessus pour manger. »
          </p>
        </ALire>
        <p>
          Le contact résume alors toute l’affaire à voix haute, parce qu’il veut être certain que les personnages mesurent le
          danger. Si c’est Nahla qui le remplace, elle dit la même chose avec moins de gestes.
        </p>
        <p>
          « Les gens du Thalmor cherchent une tablette, au fond de l’Airain creux. Elle parle d’un vaisseau éthernautique. J’ai dû
          vérifier le mot. C’est un navire fait pour voyager dans le Vide, entre notre monde et les autres. Je ne sais pas ce
          qu’ils veulent en faire. Mais ils ont tué pour un dossier qui indiquait le chemin, alors je préférerais que cette tablette soit entre vos mains plutôt que dans les leurs. »
        </p>
        <p>
          Il montre la carte. « Vous montez jusqu’à la borne, puis vous prenez le chemin des mines vers le nord. Deux jours de
          marche en tout. La grande porte est condamnée, il faut entrer par le puits d’admission. Leurs éclaireurs vont
          partir aussi, donc vous partez demain, avant le jour. Et vous ne montez pas seuls. Maintenant que je sais quel chemin vous prenez, je sais à qui demander de vous guider. » Il a engagé <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, une
          guide de montagne qui n’aime pas parler et qui connaît ce sentier depuis l’enfance.
        </p>
        <p>
          Si les personnages ont vu les pièces dwemers de la caisse, au col, le contact ajoute qu’elles n’ont rien à voir avec un
          navire. Elles sont destinées à la grande machine que le Thalmor assemble à Alinor, et dont parlait la liste d’achats du dossier.
          Et si le groupe n’est pas allé au col, il lui rappelle que trois bergers engagés par le Thalmor sont descendus dans
          cette ruine et n’en sont pas revenus. Les personnages devront y faire attention à chaque pas.
        </p>

        <BookHeading>Des dattes et de bons conseils</BookHeading>
        <p>
          Le contact a préparé un cadeau pour le voyage, et ce cadeau dépend de la ville où vous jouez. À Haltevoie, Celinne a passé ses soirées à traduire une notice dwemer, qui donnera +2 à un seul test
          de Savoir dans la ruine. « Yara, votre guide, vous parlera sèchement, ne le prenez pas pour vous, dit-elle. Vous m’écrirez ? » Elle se
          reprend. « Non, n’écrivez pas, ce serait imprudent. Mais revenez. Je voudrais savoir ce qu’il y avait au fond de cette ruine. »
        </p>
        <p>
          À Sentinelle, Salim a préparé deux mules, des cordes et des vivres, si bien que le voyage ne demandera aucun test. Il resserre
          une sangle qui tenait très bien et glisse un sac de dattes dans les bagages. « Partez, partez, sinon je vais pleurer
          devant mes porteurs. » Si le groupe lui avait confié l’original du dossier au scénario 4, il le lui rend, caché sous
          les dattes.
        </p>
        <p>
          Si le contact a été arrêté au scénario 4, la libraire Nahla le remplace. Elle prête aux personnages un relevé de mines, celui que l’apprentie Sera Linne lui avait emprunté. Il
          donne +2 à un seul test de Savoir dans la ruine, comme la notice de Celinne. À Sentinelle, c’est aussi elle qui rend le
          dossier, car Salim l’avait caché dans son stock de sel et elle l’a récupéré avant la fouille.
        </p>

        <BookHeading>La faveur due à Riven Sloane</BookHeading>
        <p>
          Jouez cette visite seulement si le groupe doit encore une faveur
          à <Pnj slug="riven-sloane">Riven Sloane</Pnj>. Ce faussaire l’a aidé au scénario 3, à Puits-Maigre. L’hiver
          dernier, on l’avait payé pour livrer des caisses marquées des trois plumes, et son associé Tobin est mort pour
          avoir regardé dedans. Riven cherche depuis qui payait. Il a retrouvé le groupe en ville, et il vient s’asseoir à la table.
        </p>
        <p>
          « Vous me devez quelque chose, et je ne demande pas d’argent, dit-il. Je veux un nom. J’ai promis à la femme de Tobin de
          lui dire qui a fait ça. Les gens aux trois plumes, vous les avez vus, vous avez écouté leur réunion. Lequel d’entre eux paie les autres ? »
        </p>
        <p>
          La réponse est l’inquisiteur Syllandil, qui présidait la réunion et dont le contact a appris le nom aux personnages. S’ils le livrent à Riven, leur dette est payée. Mais
          Riven part aussitôt poser sur Syllandil des questions trop directes, et l’Attention monte de 1. S’ils refusent, il se rembourse en
          vendant l’heure de leur départ à un homme qui paie bien ce genre de nouvelles. Cet homme travaille pour Vaelor, et
          l’Avance baisse de 1. S’ils doivent une faveur à la contrebandière
          S’rifa, elle ne vient pas ce soir. Elle la réclamera au scénario 8.
        </p>

        <BookHeading>Le remerciement d’une voleuse</BookHeading>
        <p>
          Si le groupe a caché Kesta, l’espionne malgré elle de l’auberge, elle vient tenir la promesse qu’elle leur a faite. Plus personne ne se
          souvient d’elle grâce à sa broche, alors elle est entrée chez l’inquisiteur Syllandil et elle a pris la description des personnages sur
          son bureau. Elle pose la feuille devant eux. « Syllandil a écrit que vous aviez l’air fatigué, dit-elle à l’un d’eux. C’est
          vrai. » L’Attention baisse de 1, et elle ne leur doit plus rien.
        </p>

        <BookHeading>Des pas derrière la porte</BookHeading>
        <p>
          Quand toutes les visites sont finies, regardez la valeur de l’Attention, le compteur qui mesure ce que le Thalmor sait du groupe. Elle décide s’il est au courant du départ, et elle vous donne la dernière
          image de la nuit.
        </p>
        <p>
          À 2 ou moins, il en sait peu. Pip, le garçon de courses de l’auberge, vient dire au revoir et refuse la pièce qu’on lui
          tend. « On m’a déjà payé. Un monsieur voulait savoir par quelle porte vous partiez. J’ai dit celle du nord, parce que
          c’est celle de la montagne et qu’il m’aurait pas cru, sinon. Alors sortez par le sud et faites le tour. » Le Thalmor les attendra au mauvais endroit, et le groupe quitte la ville sans être vu. Vaelor trouvera leurs chambres vides dans la journée. Il connaît la ruine et il sait qu’ils ont lu la feuille qui en parle, si bien qu’il devinera où ils vont et enverra ses mercenaires derrière eux.
        </p>
        <p>
          Entre 3 et 5, le Thalmor surveille les personnages. En rentrant se coucher, un personnage croise dans une rue un visage qu’il a déjà vu le
          matin même. L’homme les regarde préparer leurs sacs, puis il s’en va prévenir Vaelor. Il n’y a rien à
          faire de plus ce soir. Dites simplement aux joueurs que le Thalmor est prévenu de leur départ.
        </p>
        <p>
          À 6, trois soldats du Thalmor en civil forcent la porte de la chambre pendant la nuit. Ils viennent prendre les papiers qui prouvent ce que prépare le Thalmor. Si le groupe a encore le dossier volé, c’est lui qu’ils veulent. Si le Thalmor l’a déjà repris, il a remarqué que le cachet avait été ouvert puis recollé. Il sait donc qu’on l’a lu, et il cherche la copie de la feuille décrivant la ruine, celle que la contrebandière S’rifa avait faite. Si les personnages ont
          confié leurs papiers à Salim, les soldats ne trouvent rien et essaient d’emmener l’un d’eux pour l’interroger.
        </p>
        <p>
          Si les personnages les repoussent, ils gardent tout et partent avant le jour. S’ils sont battus, les soldats emportent
          les papiers. Le contact avait noté dans la marge l’emplacement de la borne et le jour du départ. Vaelor comprend que le groupe s’en
          va le lendemain, il presse ses gens, et l’Avance baisse de 1. Si c’est un personnage qu’ils ont emmené,
          Syllandil l’interroge et le relâche le lendemain pour le faire suivre. Le groupe perd cette journée, donc l’Avance baisse
          de 1 aussi.
        </p>
        <p>
          À Haltevoie, le Thalmor fouille la même nuit chez Celinne et y trouve la copie du dossier, si le groupe lui avait permis d’en faire
          une. Tout cela n’empêche pas la suite, puisque chacun connaît maintenant le chemin de la ruine par cœur. Les personnages auront seulement moins de preuves à montrer aux puissants qu’ils rencontreront au scénario 8.
        </p>
        <p>
          Si l’Attention atteint 6 plus tôt
          dans la séance, jouez cette attaque la nuit suivante. L’enquête continue même si les papiers sont pris, parce que le contact se souvient de ce que disait la feuille de la ruine. La perte des papiers ne coûte alors aucun point d’Avance, puisque la borne n’y est pas encore notée.
        </p>
        <p>
          Terminez sur le départ, avant le jour. Yara, la guide engagée par le contact, attend derrière les remparts, une corde bleue en travers de l’épaule. Elle
          les compte, elle regarde leurs chaussures, puis elle se met en marche sans les attendre. Le scénario 6 commence au
          bivouac, la veille du jour où ils atteindront le puits de l’Airain creux.
        </p>
      </BookSection>

      <BookSection title="Bagages pour le chemin des mines">
        <p>
          Avant de ranger les dés, calculez l’Avance qui reste, c’est-à-dire les jours que le groupe a gagnés sur le Thalmor. Avec 4 points au départ, un groupe qui n’a fait que l’auberge en
          garde 3. Il en garde 2 après le hameau ou le col, 1 s’il a ajouté l’auberge à l’un des deux, et 0 s’il a fait le hameau et le col. S’il a refusé les trois affaires, il en garde 2. Comptez 1 point de moins partout s’il a commencé avec 3. Retirez encore 1 pour chaque journée perdue en plus. Notez ce chiffre, puis gardez dans la liste les lignes qui
          correspondent à votre partie. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose
          était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Il reste au moins 2 points d’Avance.',
              change: 'Vaelor n’a pas eu le temps de réunir beaucoup de monde. Trois mercenaires seulement attendront le groupe à la sortie de la ruine.',
              quand: 'Scénarios 6 et 7'
            },
            {
              fait: 'Il reste 1 point d’Avance, ou aucun.',
              change: 'Il y aura un mercenaire de plus à 1 point, et deux de plus à 0 ou moins. À 0, des éclaireurs observent déjà le groupe quand il descend dans le puits.',
              quand: 'Scénarios 6 et 7'
            },
            {
              fait: 'Odran a donné son coffret au groupe.',
              change: 'La tige d’airain qu’il contenait donne +2 à un seul test sur un mécanisme de la ruine.',
              quand: 'Scénario 6'
            },
            {
              fait: 'Le groupe a dit au hameau pourquoi les Orsel étaient morts.',
              change: 'Odran, sa femme et ses enfants ont dû partir. Il travaille maintenant en ville comme palefrenier, grâce au contact.',
              quand: 'Fin de cette histoire'
            },
            {
              fait: 'Les pillards sont partis ou ont été arrêtés.',
              change: 'Le hameau peut enfin moissonner. La légate Serena, qui commande des soldats de l’Empire, l’apprendra et en tiendra compte quand le groupe lui parlera.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Kesta a été cachée ou s’est retournée contre Syllandil.',
              change: 'Le Thalmor a perdu ses yeux à l’auberge. Silene Noct, une espionne de la Cité impériale, l’apprendra et sera mieux disposée envers le groupe.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Le groupe a promis à la meneuse du col de chercher ses trois bergers.',
              change: 'Elle garde la caisse du Thalmor en gage. L’un des siens attendra le groupe à la sortie de la ruine pour savoir ce que les trois hommes sont devenus. S’il entend la vérité, les gens du col aideront les personnages contre les mercenaires.',
              quand: 'Scénarios 6 et 7'
            },
            {
              fait: 'Le groupe a passé le col sans rien promettre et sans tuer personne, ou n’y est pas allé.',
              change: 'Les gens du col n’ont rien contre lui. Leur aide dépendra de ce qu’il dira à l’homme venu demander des nouvelles des trois bergers, à la sortie de la ruine.',
              quand: 'Scénarios 6 et 7'
            },
            {
              fait: 'Un berger est mort par la faute du groupe.',
              change: 'Aucun montagnard ne l’attendra ni ne l’aidera, et sa fuite par l’éboulis, au scénario 7, sera plus difficile, comme s’il avait menti aux bergers.',
              quand: 'Scénarios 6 et 7'
            },
            {
              fait: 'Le Thalmor a reçu la caisse du col ou le coffret du hameau.',
              change: 'Cela ne change aucune règle. Mais Vedran Relas, un envoyé de Morrowind qui surveille le commerce des objets dwemers, verra la livraison dans une liste et demandera au groupe s’il savait ce qu’il laissait passer.',
              quand: 'Scénario 8'
            },
            {
              fait: 'Le contact a remis son cadeau de départ.',
              change: 'La notice de Celinne ou le relevé de Nahla donne +2 à un seul test de Savoir dans la ruine. Les mules et les cordes de Salim évitent tout test pendant le voyage.',
              quand: 'Scénario 6'
            },
            {
              fait: 'Les soldats du Thalmor ont pris les papiers du groupe.',
              change: 'Le groupe connaît le chemin de la ruine, mais il n’a plus de quoi prouver ce que prépare le Thalmor.',
              quand: 'Scénario 8'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
