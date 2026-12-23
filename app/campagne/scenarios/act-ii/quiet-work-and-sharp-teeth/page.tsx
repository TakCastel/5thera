import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="Introduction">
        <p>
          Les personnages possèdent une carte qui mène à l’Airain creux, une ruine souterraine bâtie par les Dwemers, un peuple d’ingénieurs disparu depuis des millénaires. Le chemin part de la borne sept, une ancienne pierre de route dont plus personne en ville ne connaît l’emplacement. Dans ce scénario, le groupe doit retrouver cette borne avant que le Thalmor, la faction qui gouverne les Hauts-Elfes, n’envoie ses mercenaires vider la ruine.
        </p>
        <p>
          Trois lettres d’appel à l’aide peuvent l’y conduire. Un hameau est pillé chaque nuit, les clients d’une auberge sont volés dans leur sommeil, et des bergers bloquent un col de montagne. Une seule de ces affaires suffit pour localiser la borne. En résoudre une deuxième rapporte de l’argent, des alliés ou un objet utile, mais laisse au Thalmor le temps de rattraper son retard. Les personnages ne pourront pas secourir tout le monde, et les victimes qu’ils auront écartées reviendront les voir avant leur départ.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Thalmor est à l’origine des trois affaires. Il achète en secret des pièces de machines dwemers et les fait déposer de nuit à la borne sept, à l’écart des regards. Un chariot les y ramasse une fois par semaine et les transporte jusqu’à la côte, d’où elles partent pour Alinor, la capitale des Hauts-Elfes. Les habitants de la région passent souvent devant la borne sans la reconnaître. La mousse en a recouvert le numéro, et ils l’appellent « la pierre aux chèvres », car ils y attachent leurs bêtes.
        </p>
        <p>
          Les pillards du hameau recherchent pour le Thalmor un coffret rempli de ces pièces. La voleuse de l’auberge fouille les voyageurs sur l’ordre de l’inquisiteur <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, qui a présidé la réunion secrète du scénario 4 et détient les dettes de son père. Les bergers, enfin, réclament trois des leurs. Le Thalmor les a payés il y a une dizaine de jours pour descendre les premiers dans l’Airain creux et en éprouver les dangers, et ils n’en sont pas revenus.
        </p>
        <p>
          Au fond de la ruine, le Thalmor convoite surtout <strong>la tablette</strong>, une plaque de métal où sont gravés les plans d’un « vaisseau éthernautique », un navire volant capable de quitter le monde. Les personnages rencontrent cette expression dans chacune des affaires, mais n’en apprennent le sens qu’à la veille du départ (scène 5).
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Le scénario s’ouvre à l’auberge de la Lanterne sourde (scène 1). Les scènes 2, 3 et 4 correspondent aux trois affaires et se jouent dans l’ordre choisi par les joueurs. Comptez une à deux heures de jeu pour chacune. La scène 5 réunit tous les fils la veille du départ.
        </p>
        <p>
          La ville dépend du choix fait à la fin de l’acte I. Il s’agit de Haltevoie, la grande cité des Bretons, ou de Sentinelle, le port des Rougegardes. Les différences entre les deux sont signalées dans le texte. L’érudit qui a déchiffré la carte au scénario 4 est appelé <strong>le contact</strong>. C’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> à Haltevoie, et le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> à Sentinelle.
        </p>
        <p>
          Si le contact a été arrêté au scénario 4, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, qui avait organisé leur première rencontre, tient son rôle jusqu’au scénario 8. Comme elle risque la prison, elle demande vingt septims, la monnaie d’or de l’Empire. Un groupe sans argent peut la payer après la première affaire.
        </p>

        <RuleBox title="L’Avance" label="Règle">
          <p>
            Les éclaireurs du Thalmor partent pour la ruine dans quatre jours, et le reste de l’expédition dans huit. L’Avance représente le nombre de jours qui restent avant le départ des éclaireurs. Elle commence à 4, ou à 3 si le groupe n’a pas entendu la date du départ au scénario 4, car le contact a perdu une journée à la découvrir. Notez-la à la vue de tous.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Le hameau (scène 2).</strong> 2 points, retour compris.</li>
            <li><strong>L’auberge (scène 3).</strong> 1 point.</li>
            <li><strong>Le col (scène 4).</strong> 2 points, retour compris.</li>
            <li><strong>Un jour de repos ou un détour.</strong> 1 point.</li>
          </ul>
          <p>
            Si le groupe se sépare pour mener plusieurs affaires à la fois, seule la plus longue est décomptée. Plus l’Avance est basse à la fin du scénario, plus les mercenaires seront nombreux à la sortie de la ruine.
          </p>
        </RuleBox>
        <RuleBox title="L’Attention" label="Règle">
          <p>
            L’Attention, de 0 à 6, mesure l’ardeur avec laquelle le Thalmor recherche le groupe. Elle conserve la valeur atteinte à la fin du scénario 4.
          </p>
          <p>
            En ville, tout jet raté l’augmente de 1, même lorsque l’action réussit avec une complication, parce que le personnage s’est fait remarquer. Les jets ratés hors de la ville ne l’augmentent pas.
          </p>
          <p>
            Lorsqu’elle atteint 6, trois soldats du Thalmor attaquent le groupe la nuit suivante (voir « La nuit avant le départ », scène 5). L’Attention redescend ensuite à 3.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit avec une complication. En ville, cette complication est la hausse de l’Attention.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Trois lettres">
        <p>
          Le contact a donné rendez-vous aux personnages à l’aube à la Lanterne sourde, une auberge de la place du marché. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Les volets de l’auberge sont encore fermés. L’aubergiste passe la serpillière entre les bancs retournés, et une unique lanterne de fer éclaire votre table. Le fond de la salle reste dans l’ombre. On y distingue une petite table où quelqu’un a laissé un verre de vin plein.
          </p>
          <p>
            Votre contact a les yeux rougis par une nuit sans sommeil. Trois lettres sont posées devant lui, chacune maintenue à plat par un bol. « La garde les a toutes reçues, dit-il en les poussant vers vous. Elle n’a envoyé personne. »
          </p>
        </ALire>
        <p>
          Remettez les lettres à trois joueurs différents et demandez-leur de les lire à voix haute. La première vient de Mira Tilsen, la doyenne du hameau de Val-aux-Gerbes. La deuxième est de Bren Kastor, le patron de la Lanterne sourde, qui écoute la conversation en lavant le sol. La troisième a été envoyée par Ra’zzir, un marchand khajiit rencontré au scénario 3, qui parle de lui-même à la troisième personne.
        </p>
        <ALire titre="Lettre de Mira Tilsen, sur du papier d’emballage">
          <p>
            « Des morts au visage gris entrent chaque nuit dans nos maisons. Ils ont tué les Orsel dans leur lit. Ils n’ont pas touché au grain, mais ils ont emporté les poulies de la grange, et à soixante-treize ans je n’avais jamais entendu parler de morts qui volent des poulies. Presque toutes les maisons ont été visitées. Venez vite. Mira Tilsen, Val-aux-Gerbes. »
          </p>
        </ALire>
        <ALire titre="Lettre de Bren Kastor, tachée de ragoût">
          <p>
            « Un voleur dépouille mes clients la nuit. Il prend les bourses et ouvre le courrier. Je ferme la porte de derrière à clé chaque soir et je la retrouve ouverte chaque matin. La moitié de mes chambres sont vides. N’envoyez pas de soldats, ils feraient fuir les autres. Bren Kastor. »
          </p>
        </ALire>
        <ALire titre="Lettre de Ra’zzir, délavée par la pluie">
          <p>
            « Les trois chariots de Ra’zzir sont arrêtés au pied d’un col. Des bergers barrent la route. Ils disent que des étrangers très courtois ont emmené trois hommes de leur village, qui ne sont jamais rentrés. Depuis, ils visent de leurs arcs tous les marchands courtois. Ra’zzir paiera ceux qui le feront passer. »
          </p>
        </ALire>
        <p>
          Le contact reconnaît dans ces trois récits les méthodes du Thalmor. Il sait que des caisses montent régulièrement vers la montagne et suppose qu’elles passent par la borne sept. L’un des auteurs l’a donc probablement vue. Il ne sait pas laquelle des affaires choisir et n’a personne d’autre à envoyer.
        </p>
        <p>
          Annoncez alors aux joueurs le coût en Avance de chaque affaire. Prévenez-les aussi des risques si le groupe envisage de se séparer, car le hameau peut lui opposer cinq hommes armés, et le col cinq archers.
        </p>
        <p>
          Si les personnages s’intéressent au verre de vin, Bren se souvient de l’avoir servi la veille, sans pouvoir dire à qui. Il était destiné à la voleuse (scène 3).
        </p>

        <BookHeading>Si les personnages refusent les trois affaires</BookHeading>
        <p>
          Le contact dépouille d’anciennes cartes minières et finit par y trouver la borne. Le groupe y perd 2 points d’Avance. Passez directement à la scène 5.
        </p>
      </BookSection>

      <BookSection title="2. Val-aux-Gerbes">
        <p>
          Ce hameau de onze familles vit de ses champs, au pied de la montagne. Depuis une semaine, ses habitants s’enferment à la tombée de la nuit et laissent la moisson pourrir sur pied. Ils se croient assaillis par des draugr, les morts-vivants des anciens tombeaux. Beaucoup sont rougegardes, et leur peuple tient pour sacrilège de frapper un mort, si bien que personne n’a résisté. Au cours de la quatrième nuit, les Orsel, un couple de paysans, ont été étranglés dans leur lit.
        </p>
        <p>
          Les prétendus morts sont cinq pillards au visage couvert de cendre. L’an dernier, un acheteur du Thalmor est venu au hameau chercher des objets dwemers, et un enfant lui a montré un rouage. L’acheteur n’ayant pas su de quelle maison il provenait, les pillards les fouillent l’une après l’autre. Le coffret qu’ils cherchent appartient à Odran Sel, le voisin des Orsel. Sa maison est la dernière de la liste, et ils la visiteront cette nuit.
        </p>

        <BookHeading>L’arrivée</BookHeading>
        <p>
          Les personnages atteignent le hameau en plein après-midi. La place est déserte, les volets sont clos et un seau renversé traîne près du puits. Derrière une fenêtre, un enfant demande si ce sont les soldats, et quelqu’un le fait taire.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne, les reçoit dans sa cuisine, où dorment les habitants qui n’osent plus rester chez eux. Elle leur offre à manger et une récompense de trente septims, réunie pièce par pièce auprès de toutes les familles. C’est elle qui a découvert les corps des Orsel, qu’elle avait autrefois mariés.
        </p>
        <p>
          Elle souhaite avant tout pouvoir les enterrer. Le prêtre d’Arkay, le dieu des morts que les Rougegardes nomment Tu’whacca, refuse de monter au hameau tant que durent les attaques. Selon la croyance, seul un corps enterré avec sa bénédiction est certain de ne jamais se relever. Les Orsel attendent la leur depuis trois jours, et leurs voisins évitent de passer devant leur porte.
        </p>

        <BookHeading>L’enquête</BookHeading>
        <p>
          Le groupe dispose de quelques heures avant la nuit. Donnez les indices suivants sans jet aux personnages qui visitent les lieux.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La grange.</strong> Le cadenas a été crocheté avec soin. Le grain est intact, mais une corde, de l’huile et deux poulies ont disparu.</li>
          <li><strong>La maison des Orsel.</strong> Le plancher a été arraché. Les voisins ont entendu craquer les lames la nuit qui a suivi le meurtre.</li>
          <li><strong>Le lit des Orsel.</strong> Une main a laissé une empreinte de cendre sur le montant.</li>
        </ul>
        <p>
          Ces indices montrent que les assaillants sont des vivants déguisés, qu’ils cherchent un objet caché et qu’ils se préparent à descendre dans un trou profond. Il s’agit du grand puits de l’Airain creux. Laissez les joueurs parvenir seuls à ces conclusions.
        </p>
        <p>
          Un personnage qui réussit un jet de Survie ou de Perception DD 11 relève dans les champs les traces de cinq paires de bottes, venues du petit bois voisin. Elles ont visité les maisons dans l’ordre, et seule celle d’Odran a été épargnée. En cas d’échec, le groupe ne peut pas prévoir la prochaine cible, et les pillards le surprennent pendant la nuit avant qu’il ait pu préparer une embuscade.
        </p>
        <p>
          Les personnages peuvent également aménager le terrain. Près de Haltevoie, le blé est assez haut pour dissimuler un homme. Près de Sentinelle, l’orge est trop basse, mais une vanne permet d’inonder le champ avec l’eau du canal. Les pillards s’y embourbent, et le groupe joue avant eux pendant tout le combat.
        </p>

        <BookHeading>Odran Sel</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj>, un fermier rougegarde grand et maigre, vit avec sa femme et ses enfants. Il a trouvé les rouages dwemers dans un ravin, et ses enfants s’en servaient comme de toupies. Au premier pillage, il a caché le coffret sous la mangeoire de son étable, de l’autre côté d’une petite cour. Une échelle permet de monter sur le toit plat de sa maison.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          La nuit du meurtre, Odran a tout entendu à travers le mur et n’est pas intervenu. Il a compris que les Orsel étaient morts à sa place. Rongé par la honte, il évite Mira et détourne la conversation dès qu’on l’interroge. « J’ai voulu croire que c’était leur chien qui faisait ce bruit. Les Orsel n’ont jamais eu de chien. »
        </p>
        <p>
          Un jet de Discours DD 12 réussi le pousse à avouer. Il montre le coffret et signale un ravin derrière le petit bois. Si les personnages s’y cachent, ils bénéficient d’un bonus de +2 à la Furtivité pour la nuit. En cas d’échec, il s’enferme chez lui. Au milieu de la nuit, pris de panique, il traverse la cour pour déplacer le coffret, à la vue du groupe et des pillards.
        </p>
        <p>
          Odran n’a pas rendu le coffret de peur que Mira ne découvre son secret. Il demande aux personnages de ne rien lui dire et promet de le leur donner le lendemain, après le départ des pillards.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          Au matin, Odran remet le coffret au groupe, même s’il n’avait rien avoué la veille, à condition que les pillards ne l’aient pas emporté. Parmi les rouages se trouve une tige d’airain, un outil dwemer qui donne un bonus de +2 à un seul jet sur un mécanisme au scénario 6.
        </p>

        <BookHeading>Les pillards</BookHeading>
        <p>
          Au milieu de la nuit, cinq silhouettes grises sortent du petit bois et traversent le champ vers la maison d’Odran. Leur chef, <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, a été chassé de la Légion, l’armée de l’Empire, pour avoir vendu le grain de son fort. Il avait imaginé les draugr afin que les habitants restent chez eux et que personne ne soit blessé. L’un de ses hommes, Skerr, a pourtant étranglé les Orsel, et Ronvek le craint désormais autant que les villageois. Les personnages cachés près du champ l’entendent ordonner à voix basse à Skerr de ne toucher à personne cette fois.
        </p>
        <p>
          Tendre une embuscade demande un jet de groupe de Furtivité DD 12, avec un bonus de +2 si les personnages ont installé un piège ou posé le coffret en appât. En cas de réussite, la première attaque de chacun inflige 1d6 dégâts supplémentaires. En cas d’échec, un pillard les repère et le combat s’engage sans cet avantage. Ronvek ordonne la retraite lorsque deux pillards sont à terre, et se rend si on lui coupe la route.
        </p>
        <p>
          Un personnage peut aussi interpeller Ronvek et tenter un jet de Discours DD 13, avec un bonus de +2 s’il accuse Skerr par son nom. En cas de réussite, Ronvek arrête ses hommes et accepte de négocier. En cas d’échec, Skerr se jette sur le personnage le plus proche, et le combat commence.
        </p>
        <p>
          Enfin, le groupe peut laisser les pillards s’emparer du coffret et les suivre. Il faut d’abord mettre Odran et sa famille à l’abri chez Mira. Indiquez-le clairement aux joueurs. Un seul personnage effectue ensuite un jet de Furtivité DD 12 pour tout le groupe. En cas de réussite, passez à « La borne sept ». En cas d’échec, les pillards se retournent à mi-chemin, et les personnages doivent se battre ou négocier.
        </p>

        <BookHeading>Négocier avec Ronvek</BookHeading>
        <p>
          Ronvek, un homme épuisé d’une cinquantaine d’années, reproche à Skerr la mort des Orsel. Skerr répond sans remords que la femme allait crier et que son chef, resté dehors, savait très bien ce qui s’était passé. Si les personnages demandent à Ronvek pourquoi il l’a gardé auprès de lui, il avoue devant ses hommes qu’il a peur de lui, car il dort chaque nuit à côté de lui.
        </p>
        <p>
          Il propose de livrer Skerr en échange de sa liberté. Si les personnages acceptent, il leur remet aussi le billet de son employeur, puis s’en va avec ses trois autres hommes. Sans le coffret, il n’ose pas se présenter à la borne et quitte la région. Si les personnages veulent arrêter toute la bande, Ronvek choisit de se battre, car il sait que la garde le pendrait avec Skerr.
        </p>
        <p>
          Les villageois attachent Skerr au puits. La moitié veut le pendre, l’autre le livrer à la garde. Mira redoute de diviser le hameau en choisissant elle-même et demande aux personnages de trancher devant tous. Les habitants respectent leur décision, quelle qu’elle soit.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Ronvek empêche ses hommes d’achever les blessés et repart avec le coffret. Mira soigne les personnages dans sa cuisine. Au matin, des empreintes fraîches les mènent à la borne.
        </p>

        <BookHeading>La borne sept</BookHeading>
        <p>
          S’ils sont suivis, les pillards marchent une heure dans l’obscurité et s’arrêtent devant une pierre dressée au bord d’un chemin. Un homme vêtu de gris les y attend. C’est un messager de Vaelor, le jeune espion du Thalmor chargé de retrouver les personnages. Il compte les rouages et paie Ronvek, puis lui apprend qu’il ne manque plus que la tablette du vaisseau, au fond du grand puits. Il reprend ensuite seul la route de la ville avec le coffret. Le groupe a trouvé la borne sans combattre et peut encore récupérer le coffret et sa tige d’airain en arrêtant le messager.
        </p>
        <p>
          L’homme en gris est un soldat du Thalmor en civil. Si les cinq pillards sont encore présents, ils se battent à ses côtés. En cas de victoire, le groupe reprend le coffret, mais Vaelor remarque la disparition de son messager, et l’Attention augmente de 1.
        </p>
        <p>
          Si les personnages n’ont pas suivi les pillards, ils découvrent la borne à l’aube en remontant leurs traces. Un sept est gravé sous la mousse. Le chariot du Thalmor est passé la veille et n’a laissé que de la laine d’emballage et des marques de roues. L’homme en gris a attendu le coffret jusqu’à la fin de la nuit avant de repartir. Si Ronvek a parlé assez tôt, le groupe peut encore l’y surprendre.
        </p>

        <RuleBox title="Le billet de Ronvek" label="Document">
          <p>
            Ronvek porte ce billet sur lui, qu’il soit vivant ou mort. Le cachet représente trois plumes autour d’un œil, comme celui du dossier, les documents volés au Thalmor qui valent aux personnages d’être recherchés. Un trait y relie la borne à un « grand puits » par le chemin des mines. Au dos, Ronvek a noté : « Tablette. Vaisseau éthernautique. »
          </p>
        </RuleBox>

        <BookHeading>Développement</BookHeading>
        <p>
          Une fois les pillards partis, le prêtre d’Arkay monte enfin au hameau pour enterrer les Orsel. Odran a insisté pour creuser la tombe. Mira remercie les personnages, puis leur demande devant lui pourquoi les pillards s’en sont pris à un couple qui ne possédait rien.
        </p>
        <p>
          Si les personnages gardent le secret, Mira n’insiste pas, et Odran se remet à creuser sans oser lever les yeux. S’ils révèlent la vérité, les voisins se détournent de lui. Il doit quitter le hameau avec sa famille avant le soir et demande au groupe de l’escorter jusqu’en ville, où le contact lui trouve une place dans une écurie.
        </p>

        <RuleBox title="Le bol de trop" label="Événement étrange">
          <p>
            Après l’enterrement, Mira sert un repas aux personnages et aux habitants. Une fois tout le monde assis, il lui reste un petit bol dans la main, usé par un long usage et décoré d’un poisson bleu. Elle dit avoir sorti celui de son fils, puis s’étonne, car elle n’a jamais eu de fils. Elle range le bol au fond du buffet. Si on lui en reparle, elle ne se souvient de rien.
          </p>
          <p>
            Dans une autre histoire du monde, Mira a eu un fils, et cette histoire vient d’affleurer dans la nôtre. Il n’y a rien d’autre à découvrir ici. L’origine de ces visions est expliquée au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. La Lanterne sourde">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, un ancien soldat, a investi toute sa solde dans cette auberge, que les vols sont en train de ruiner. Il offre cinquante septims, une chambre et les repas à ceux qui démasqueront le voleur. Il exige que la garde reste à l’écart et que le nom du coupable lui soit donné en premier, car il craint qu’il ne s’agisse d’un de ses habitués.
        </p>
        <p>
          La coupable est <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>, une jeune femme de vingt-deux ans qui dort dans un réduit secret, sous l’escalier. Elle porte une broche magique qui efface son visage des mémoires dès qu’on détourne le regard. Chaque soir, Bren garde une soupe pour une jeune fille timide qu’il serait incapable de décrire. Kesta cherche dans les bagages les trois feuilles du dossier et vole les bourses pour passer pour une simple voleuse. Elle compte fouiller ensuite les affaires des personnages.
        </p>

        <BookHeading>L’enquête</BookHeading>
        <p>
          Le soir, il ne reste qu’une dizaine de clients, qui mangent sans quitter leurs sacs des yeux. Bren apporte un verre de vin à une petite table du fond, près de la porte de derrière, sous l’escalier des chambres. Personne ne semble y être assis.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, le garçon de courses de treize ans, présente aux personnages les victimes. Toutes venaient d’arriver en ville, et leur courrier a été décacheté. Trois de ces victimes ont aperçu le voleur. La première décrit un grand barbu, la deuxième une vieille dame, et la troisième s’aperçoit en parlant qu’elle n’en garde aucun souvenir.
        </p>
        <p>
          Si le groupe a lu la liste de paiements au scénario 4, il y retrouve les dates de trois vols et bénéficie d’un bonus de +2 à tous les jets de l’enquête.
        </p>
        <p>
          Un personnage qui observe la salle et réussit un jet de Perception DD 13 remarque que tous les clients contournent la petite table sans la regarder. Une jeune femme en capuche y mange sa soupe. En cas d’échec, il ne la repère qu’au moment où elle a déjà la main dans un sac, et le groupe s’est fait voler un objet ou une feuille du dossier.
        </p>
        <p>
          Examiner la porte de derrière demande un jet de Perception ou de Crochetage DD 12. En cas de réussite, le personnage trouve dans le cadre un loquet qui fait pivoter un panneau. Derrière, le réduit contient une couverture trop courte et un bol à soupe. Kesta revient y dormir, et il suffit de l’attendre, sans autre jet. En cas d’échec, des empreintes mouillées s’arrêtent devant une cloison de bois et n’apprennent rien au groupe.
        </p>
        <p>
          Les personnages peuvent aussi lui tendre un piège, en laissant dépasser une lettre d’un sac et en prononçant assez fort le nom d’Ammar, l’homme qui a volé le dossier. L’Attention augmente de 1, car un client bavard répète ce nom en ville. Kesta s’approche, ce qui donne un bonus de +2 au jet de Perception pour la remarquer dans la salle.
        </p>
        <p>
          Si personne ne la découvre, une lame de plancher craque en pleine nuit dans la chambre du groupe. Un personnage se réveille et voit Kesta au pied de son lit, une botte à la main.
        </p>

        <BookHeading>Kesta</BookHeading>
        <p>
          Si un personnage tente de la saisir, Kesta s’enfuit par les toits. La rattraper demande un jet d’Athlétisme DD 14. Si on lui parle avec douceur et qu’on lui laisse la porte libre, elle reste et répond aux questions. Elle s’inquiète d’abord de savoir si Bren a deviné. « Il ajoute du pain à ma soupe, ces temps-ci. J’ai rien réclamé, moi. »
        </p>
        <p>
          Son père est mort endetté, et Syllandil a racheté ses dettes. Il la traite avec bienveillance et raye une ligne de son carnet à chaque renseignement qu’elle lui rapporte, mais elle a vu qu’il en ajoutait d’autres au bas de la page. Demandez aux joueurs si leurs personnages reconnaissent l’inquisiteur aux cheveux blancs du scénario 4.
        </p>
        <p>
          Syllandil recherche ceux qui ont lu le dossier. Kesta était cachée sous l’escalier lorsque le contact a montré les lettres, et elle a compris qu’il s’agissait des personnages. Elle ne l’a pas dit à Syllandil, convaincue qu’il se débarrassera d’elle le jour où il les aura trouvés.
        </p>
        <p>
          Elle rend au groupe ses affaires, ainsi qu’une page qu’elle a dérobée à Syllandil pour se protéger.
        </p>
        <RuleBox title="La page de Syllandil" label="Document">
          <p>
            Cette liste recense les objets recherchés par le Thalmor. Une ligne y est entourée : « La tablette du vaisseau éthernautique. Se trouve dans le grand puits. Suivre le vieux chemin des mines vers le nord à partir de la borne sept. » Le nom de ce chemin permet au contact de localiser la borne.
          </p>
        </RuleBox>

        <BookHeading>Si Kesta s’enfuit</BookHeading>
        <p>
          Au matin, Bren trouve le réduit ouvert. Kesta a laissé sous la couverture la page de Syllandil et ce qu’elle avait volé au groupe. Elle fuit Syllandil autant que les personnages et ne parle à personne. Les vols cessent sans que Bren en connaisse la raison, et il ne verse que vingt-cinq septims.
        </p>

        <BookHeading>Le sort de Kesta</BookHeading>
        <p>
          Kesta voudrait disparaître, mais n’a ni argent ni refuge. Les personnages peuvent la cacher chez <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, la guérisseuse du quartier, qui l’accueille gratuitement dans son dispensaire. Protégée par sa broche, elle y est en sécurité et promet un service au groupe. Syllandil fait rechercher son espionne, et l’Attention augmente de 1. Si Sera Linne, l’apprentie sauvée au scénario 4, occupe déjà l’unique lit de Maren, Nahla loge Kesta dans son arrière-boutique contre vingt septims.
        </p>
        <p>
          Ils peuvent aussi la convaincre de mentir à Syllandil, avec un jet de Discours DD 13. Elle est terrifiée par cette idée et prévient les personnages que l’inquisiteur l’enfermera s’il comprend. Assurez-vous que les joueurs mesurent ce danger avant de lancer les dés. En cas de réussite, elle conserve son réduit, cesse de voler et décrit à Syllandil des voyageurs imaginaires. L’Attention baisse de 2, ou seulement de 1 s’il manquait de 1 à 4 points au jet. En cas d’échec, elle prend peur et s’enfuit. Par exception, l’Attention ne change pas.
        </p>
        <p>
          Si les personnages la livrent à la garde, elle révèle tout ce qu’elle sait d’eux, et l’Attention augmente de 2. Furieux d’avoir vu des soldats dans son auberge, Bren leur verse vingt-cinq septims et les met à la porte.
        </p>

        <BookHeading>Récompense</BookHeading>
        <p>
          Si Kesta est cachée ou si elle ment à Syllandil, Bren paie les cinquante septims promis et demande le nom du voleur. Lorsqu’il l’apprend, il regrette qu’elle ne lui ait pas parlé de sa dette. Il remplit alors un bol, y ajoute du pain et demande où le lui porter.
        </p>
      </BookSection>

      <BookSection title="4. Le col">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> attend les personnages dans la cour de l’auberge, en veste brodée et couvert de poussière. Ils l’ont connu à Puits-Maigre, où il cherchait sa mule. À Sentinelle, il a fait la route avec eux depuis le village. À Haltevoie, il est venu pour un nouveau client.
        </p>
        <p>
          Il offre trente septims au départ et trente autres une fois le col franchi. Il rappelle aussi avec courtoisie qu’il a vu leurs visages sur un avis de recherche et n’en a parlé à personne. Il attend la même discrétion sur les raisons de sa hâte. Un client l’a en effet généreusement payé pour livrer dans la montagne une caisse qu’il ne doit pas ouvrir. Elle est cachée dans le troisième chariot, sous des sacs de poivre, et appartient au Thalmor.
        </p>
        <p>
          Si Ra’zzir est mort ou en mauvais termes avec le groupe, sa nièce Zahrasha a écrit la lettre et conduit les chariots. Elle propose le même marché et le remplace dans toute cette scène.
        </p>

        <BookHeading>La caisse</BookHeading>
        <p>
          La montée dure une matinée, au pas des mules, et la roue du deuxième chariot grince à chaque tour. À la dernière halte, un cahot déplace les sacs du troisième, et une odeur d’huile se mêle à celle du poivre. Demandez aux joueurs si quelqu’un va voir.
        </p>
        <p>
          La caisse porte le cachet du Thalmor, trois plumes autour d’un œil, et contient des pièces dwemers emballées dans de la laine. Une étiquette est clouée sous le couvercle : « Livrer à la borne sept, passé le col, sur le vieux chemin des mines. Joindre la tablette du vaisseau éthernautique dès qu’elle sera sortie du grand puits. Destination finale : Alinor. » Les personnages savent désormais que la borne se trouve juste après le col.
        </p>
        <p>
          Ra’zzir reconnaît avoir senti l’huile et n’avoir pas cherché plus loin, puisqu’il était payé pour cela. Si on lui reproche son silence, il s’en étonne, car les personnages auraient alors exigé davantage.
        </p>
        <p>
          Un personnage peut examiner les pièces avec un jet de Savoir (Dwemers) DD 13. En cas de réussite, il y reconnaît des genoux et des coudes qui, assemblés, formeraient un homme de métal haut comme une tour. En cas d’échec, l’une des pièces se met à bourdonner et affole les mules. Le bruit porte jusqu’au col, et la meneuse des bergers ira droit au troisième chariot.
        </p>

        <BookHeading>Le barrage</BookHeading>
        <ALire>
          <p>
            Après un dernier virage, la route s’engage entre deux pentes raides et bute sur un éboulis plus haut qu’un homme. Des coups de pioche tout frais marquent la pierre. Les cochers serrent les freins.
          </p>
          <p>
            Sur la pente de droite, cinq personnes enveloppées de couvertures entourent un feu éteint. Une femme aux lèvres gercées par le froid se lève, un arc à la main. « N’avancez plus ! Que le marchand descende, et que les autres montrent leur visage. »
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          Cette femme mène les bergers du village voisin. Elle s’appelle Ysolde près de Haltevoie, où le col est couvert de bruyère et de brouillard, et Hajar près de Sentinelle, où un vent sec porte les voix très loin. Des étrangers bien habillés ont engagé trois hommes de son village comme guides pour l’Airain creux, et ils ont disparu. Elle a provoqué l’éboulement et attend que ces étrangers repassent.
        </p>
        <p>
          Elle demande à Ra’zzir s’il est leur complice et exige qu’il ouvre les chariots. Le marchand prétend ne transporter que du poivre et supplie du regard les personnages de l’aider. Le cachet de la caisse figurait sur les papiers des étrangers. Si la meneuse la découvre d’elle-même, elle prendra le groupe pour leurs complices.
        </p>
        <p>
          <strong>Remettre la caisse.</strong> La meneuse dégage la route et guide elle-même les personnages jusqu’à la borne. Le Thalmor cherche qui lui a pris son bien, et l’Attention augmente de 1. Ra’zzir, qui vient de perdre un riche client, garde les trente derniers septims.
        </p>
        <p>
          <strong>Promettre de chercher les disparus.</strong> Un jet de Discours DD 13 réussi convainc la meneuse de laisser passer les chariots. Elle garde la caisse en gage jusqu’au retour du groupe, et Ra’zzir paie la totalité. S’il manquait de 1 à 4 points, elle accepte également, mais les personnages doivent déblayer seuls les rochers et y passent la nuit. En cas d’échec, elle confisque le troisième chariot et son chargement, et Ra’zzir ne verse que quinze septims à l’arrivée.
        </p>
        <p>
          <strong>Contourner le barrage.</strong> La meneuse laisse volontiers les chariots faire demi-tour, puisqu’elle veut seulement que personne ne passe. Le groupe peut revenir de nuit par le sentier des chèvres, décrit ci-dessous.
        </p>
        <p>
          <strong>Passer de force.</strong> Les cinq bergers tirent à l’arc, abrités derrière de gros blocs, dix mètres au-dessus de la route. Il faut un tour d’escalade pour les atteindre au corps à corps. Ils cessent le combat au premier mort, dans un camp ou dans l’autre.
        </p>
        <p>
          Si les personnages évoquent l’Airain creux, la meneuse baisse son arc. Elle est allée jusqu’au bord du puits, a appelé ses hommes et n’a pas osé descendre. Elle demande au groupe de revenir lui dire ce qu’ils sont devenus, même s’ils sont morts. « Leurs mères viennent me voir chaque matin, et je n’ai rien à leur répondre. » Notez la promesse si les personnages la font.
        </p>

        <BookHeading>Le sentier des chèvres</BookHeading>
        <p>
          Ce sentier quitte la route sur la gauche, sous l’éboulis, et longe un ravin. Il faut y pousser les chariots à la main, sans lumière, juste au-dessous des bergers. La traversée demande un jet de groupe de Survie DD 12. Si le jet est raté, la roue grinçante cède et le deuxième chariot tombe dans le ravin. Le groupe passe malgré tout, mais Ra’zzir réduit son dernier paiement à quinze septims.
        </p>
        <p>
          À la borne, un homme en gris prend livraison de la caisse. Il croit avoir affaire à de simples gardes du corps, et l’Attention baisse de 1. Les pièces partent pour Alinor. Si les personnages préfèrent lui reprendre la caisse, ils affrontent un soldat du Thalmor en civil. Dans ce cas, l’Attention augmente de 1 au lieu de baisser, et Ra’zzir ne leur verse plus rien.
        </p>

        <BookHeading>Si un berger meurt</BookHeading>
        <p>
          Ses compagnons emportent le corps et abandonnent la route. La caisse est livrée à l’homme en gris, comme après le passage du sentier. Aux scénarios 6 et 7, les habitants du col refusent d’aider le groupe.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          La meneuse confisque la caisse, fait soigner les blessés et leur indique le chemin du retour. Si les personnages n’ont pas lu l’étiquette, Ra’zzir l’a arrachée à temps et la leur donne. Il garde ses trente derniers septims.
        </p>

        <BookHeading>Si personne n’a ouvert la caisse</BookHeading>
        <p>
          Au moment de les quitter, Ra’zzir remet l’étiquette aux personnages, car il ne veut pas qu’on la trouve sur lui. Elle leur révèle l’emplacement de la borne.
        </p>
      </BookSection>

      <BookSection title="5. La dernière soirée en ville">
        <p>
          Cette scène commence lorsque les personnages connaissent l’emplacement de la borne et décident de partir. Le contact les attend à la Lanterne sourde, ou chez Nahla si Bren les a mis à la porte.
        </p>

        <BookHeading>Si le groupe part sans repasser par la ville</BookHeading>
        <p>
          Le hameau et le col sont proches de la borne, et les personnages peuvent vouloir s’y rendre aussitôt. Signalez aux joueurs que le contact rassemble du matériel à leur intention. S’ils maintiennent leur choix, ils regagnent 1 point d’Avance, et vous passez directement à la conclusion. Ils renoncent au cadeau du contact et ne reçoivent pas la visite de Riven.
        </p>
        <p>
          Mira ou la meneuse leur présente alors leur guide, Yara, et prévient le contact. Yara sait que la grande porte de la ruine est condamnée et qu’il faut entrer par le puits. Les personnages ne découvriront le sens de « vaisseau éthernautique » qu’au fond de l’Airain creux. Si Salim gardait le dossier, il le leur rapportera à la fin du scénario 7.
        </p>

        <BookHeading>Les affaires refusées</BookHeading>
        <p>
          Avant l’arrivée du contact, une personne se présente pour chaque affaire que le groupe n’a pas traitée. Elle ne réclame rien, et il est trop tard pour lui venir en aide. Les personnages peuvent lui parler, lui offrir un repas ou lui donner de l’argent.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Le hameau.</strong> Mira est venue à pied vendre la vaisselle des Orsel pour payer leur enterrement. Les pillards ont trouvé le coffret et cassé le bras d’Odran, qui tentait de les retenir. Ils ne reviendront plus. Odran lui a tout avoué la veille, et elle ne sait pas si elle lui adressera encore la parole.
          </li>
          <li>
            <strong>L’auberge.</strong> Bren sert une soupe et du pain à la petite table du fond, puis les remporte froids. Syllandil a envoyé Kesta dans un autre établissement, et les vols ont cessé. Bren demande aux personnages si la jeune fille timide leur a parlé.
          </li>
          <li>
            <strong>Le col.</strong> Ra’zzir est passé de nuit par le sentier et a perdu un chariot dans le ravin, mais il a livré sa caisse. Il offre à boire à toute la salle. Il raconte que les bergers n’ont plus de bois et qu’il leur en a laissé un peu.
          </li>
        </ul>

        <BookHeading>Le vaisseau éthernautique</BookHeading>
        <ALire>
          <p>
            Les derniers clients sont montés se coucher. Une grande carte couverte de traits de crayon est dépliée sous la lanterne de fer. Une tache de thé s’étale en pleine mer. Votre contact pose un caillou au pied des montagnes, sur un chemin presque effacé.
          </p>
          <p>
            « La borne est ici, à moins d’une journée de marche. » Il rapproche la lampe. « Montrez-moi ce que vous avez rapporté. »
          </p>
        </ALire>
        <p>
          Laissez les joueurs présenter la page de Syllandil, le billet de Ronvek ou l’étiquette de la caisse. S’ils n’ont aucun de ces documents, le contact a lu les mots « vaisseau éthernautique » dans la marge d’une vieille carte. Il leur explique qu’il s’agit d’un navire volant, conçu pour traverser le Vide, l’étendue noire qui sépare le monde des autres. Il répond ensuite à leurs questions.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>L’existence de ces navires.</strong> L’Empire en a possédé autrefois, puis y a renoncé, car ils consommaient trop de magie.</li>
          <li><strong>Les intentions du Thalmor.</strong> Le contact les ignore. Il sait seulement que le Thalmor a déjà tué pour cette tablette et souhaite que le groupe la trouve en premier.</li>
          <li><strong>Le trajet.</strong> La ruine est à deux jours de marche, plein nord, par la borne puis le chemin des mines. La grande porte étant condamnée, il faut descendre par le puits. Le contact a engagé une guide peu bavarde, Yara.</li>
          <li><strong>Les pièces de la caisse de Ra’zzir.</strong> Des genoux et des coudes n’ont pas leur place sur un navire. Le contact pense plutôt au grand chantier du Thalmor, près d’Alinor. Il a raison, car le Thalmor y reconstruit un géant de métal, mais ne confirmez rien aux joueurs.</li>
        </ul>

        <BookHeading>Trésor</BookHeading>
        <p>
          À Haltevoie, Celinne offre au groupe une notice dwemer qu’elle a traduite et qui donne un bonus de +2 à un seul jet de Savoir dans la ruine. Elle demande aux personnages de recopier toutes les inscriptions qu’ils verront.
        </p>
        <p>
          À Sentinelle, Salim fournit deux mules chargées de cordes et de vivres, qui dispensent le groupe de tout jet pendant le voyage. S’il gardait le dossier, il l’a caché sous un sac de dattes et le leur rend.
        </p>
        <p>
          Si Nahla remplace le contact, elle prête son relevé de mines annoté, qui donne lui aussi un bonus de +2 à un seul jet de Savoir dans la ruine. Si Salim avait caché le dossier dans une cargaison de sel, elle l’a repris avant la fouille du Thalmor et le rend au groupe.
        </p>

        <BookHeading>La dette de Riven Sloane</BookHeading>
        <p>
          Jouez ce passage uniquement si le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, qui a fabriqué un faux avis de recherche pour le groupe au scénario 3, attend encore un service en échange. Il s’assoit à la table et demande un nom. L’hiver dernier, il a livré des caisses marquées de trois plumes. Son associé, Tobin, en a ouvert une et a été tué pour cela. Riven a promis à la femme de Tobin de découvrir qui dirigeait ces livraisons. Il ne sait pas encore ce qu’il fera ensuite.
        </p>
        <p>
          La réponse est Syllandil. Si les personnages la lui donnent, leur dette est payée. Riven mène toutefois son enquête sans prudence, et l’Attention augmente de 1, car le Thalmor se demande qui l’a renseigné.
        </p>
        <p>
          S’ils refusent, Riven obtient un nom auprès d’un homme de Vaelor en lui révélant l’heure de leur départ. Les mercenaires avancent le leur, et le groupe perd 1 point d’Avance. La dette est tout de même éteinte. Riven reconnaît aussitôt un faux nom, et un mensonge a les mêmes effets qu’un refus.
        </p>
        <p>
          S’rifa, la contrebandière évadée avec les personnages au scénario 1, ne réclame le service qu’ils lui doivent qu’au scénario 8.
        </p>

        <BookHeading>Le service de Kesta</BookHeading>
        <p>
          Si le groupe a caché Kesta, il la découvre soudain debout près de la table. Elle a volé sur le bureau de Syllandil les portraits des personnages, rédigés à l’intention de ses soldats, et l’Attention baisse de 1. Si les joueurs demandent ce que l’inquisiteur a écrit, inventez une ligne pour chaque personnage.
        </p>

        <BookHeading>La nuit avant le départ</BookHeading>
        <p>
          Les personnages montent se coucher. La suite dépend de leur Attention.
        </p>
        <p>
          <strong>2 ou moins.</strong> Pip vient leur dire au revoir. Un homme l’a payé pour savoir par quelle porte ils partiraient, et il a répondu celle du nord. Il leur conseille de sortir par le sud. Personne ne les voit quitter la ville.
        </p>
        <p>
          <strong>De 3 à 5.</strong> Un homme déjà croisé le matin surveille leur fenêtre, puis s’éloigne pour décrire les personnages à Vaelor. Au scénario 7, le capitaine des mercenaires les reconnaîtra au premier regard.
        </p>
        <p>
          <strong>6.</strong> Trois soldats du Thalmor en civil enfoncent la porte de la chambre au milieu de la nuit. Ils viennent prendre les feuilles du dossier ou, s’ils les possèdent déjà, la copie de la carte, et se retirent dès qu’ils les ont. Si le groupe loge chez Nahla, l’attaque a lieu dans l’arrière-boutique. À la même heure, une autre patrouille saisit le double du dossier chez Celinne, si elle en avait un.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          Si les personnages repoussent les soldats, ils conservent leurs papiers et ont intérêt à partir avant l’aube. S’ils sont vaincus, les papiers sont perdus. Le jour du départ y était noté dans une marge, et Vaelor presse ses hommes, ce qui coûte 1 point d’Avance. Si le groupe n’avait aucun papier, les soldats emmènent un personnage. Syllandil l’interroge et le relâche le lendemain, suivi par un espion.
        </p>
        <p>
          Si l’Attention atteint 6 avant cette dernière soirée, l’attaque se produit la nuit même. Une défaite ne coûte alors aucun point d’Avance, car la date du départ n’est pas encore notée. Si la carte est volée, le contact la redessine de mémoire.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Chef des pillards (scène 2). Se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Scène 2. Fuit à la moitié de sa Santé, sauf Skerr, qui se bat jusqu’à la mort.' },
          { nom: 'Berger du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Scène 4. Tire à l’arc, abrité derrière un rocher au-dessus de la route.' },
          { nom: 'Meneuse des bergers', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Scène 4. Tire à l’arc depuis la même position.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Attaquent ensemble si l’Attention atteint 6 et se retirent dès qu’ils ont les papiers. L’homme en gris de la borne a le même profil, mais il est seul.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>Lorsque les personnages se mettent en route, lisez ou paraphrasez le texte suivant. S’ils partent du hameau ou du col, adaptez le décor.</p>
        <ALire>
          <p>
            Il fait encore nuit. Derrière les remparts, une petite femme sèche vous attend, une corde bleue passée en travers de l’épaule. À votre gauche, Masser, la grande lune rouge, descend vers l’horizon. En face, la montagne se dresse, entièrement noire.
          </p>
          <p>
            La femme vous compte du doigt, puis examine longuement vos pieds. « Vous n’avez que ces chaussures-là ? »
          </p>
        </ALire>
        <p>
          Cette femme est <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, la guide du groupe. Laissez les joueurs lui répondre. Elle part ensuite sans vérifier qu’on la suit, et le scénario s’achève. Le scénario 6 commence au soir, autour d’un feu de camp.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez l’Avance finale, qui ne peut pas descendre sous 0, ainsi que les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’Avance est de 2 ou plus.', change: 'Trois mercenaires attendent le groupe à la sortie de la ruine.', quand: 'Scénarios 6 et 7' },
            { fait: 'L’Avance est de 1.', change: 'Les mercenaires sont quatre.', quand: 'Scénarios 6 et 7' },
            { fait: 'L’Avance est de 0.', change: 'Les mercenaires sont cinq, et leurs éclaireurs surveillent la descente dans le puits.', quand: 'Scénarios 6 et 7' },
            { fait: 'L’Attention est de 3 ou plus au départ.', change: 'Le capitaine des mercenaires reconnaît les personnages.', quand: 'Scénario 7' },
            { fait: 'Le groupe a le coffret d’Odran.', change: 'La tige d’airain donne un bonus de +2 à un seul jet sur un mécanisme.', quand: 'Scénario 6' },
            { fait: 'Le groupe a révélé à Mira pourquoi les Orsel sont morts.', change: 'Odran vit en ville avec sa famille et travaille dans une écurie.' },
            { fait: 'Le groupe a débarrassé le hameau des pillards.', change: 'La moisson est sauvée. La légate Serena, générale de l’Empire, l’apprend et se montre plus attentive envers le groupe.', quand: 'Scénario 8' },
            { fait: 'Kesta est cachée, ou elle ment à Syllandil.', change: 'L’espionne Silene Noct, que le groupe ne connaît pas encore, lui accorde plus facilement sa confiance.', quand: 'Scénario 8' },
            { fait: 'Aucun berger n’est mort au col.', change: 'Un berger vient aux nouvelles à la sortie de la ruine, que le groupe ait fait une promesse ou non. Si on lui dit la vérité, les siens aident le groupe contre les mercenaires.', quand: 'Scénarios 6 et 7' },
            { fait: 'Un berger est mort à cause du groupe.', change: 'Aucun berger ne vient aux nouvelles. Si le groupe s’enfuit par l’éboulis près de la ruine, il essuie des jets de pierres.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le groupe a laissé partir la caisse de Ra’zzir ou le coffret d’Odran.', change: 'Vedran Relas, l’envoyé de Morrowind, a vu passer cette livraison et lui en demande compte. Cet effet ne s’applique pas à une affaire refusée.', quand: 'Scénario 8' },
            { fait: 'Le groupe a reçu le cadeau du contact ou de Nahla.', change: 'La notice ou le relevé donne un bonus de +2 à un seul jet de Savoir. Les mules de Salim dispensent de tout jet pendant le voyage.', quand: 'Scénario 6' },
            { fait: 'Les soldats du Thalmor ont pris les papiers.', change: 'Le groupe se souvient du chemin, mais n’a plus de preuves contre le Thalmor.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
