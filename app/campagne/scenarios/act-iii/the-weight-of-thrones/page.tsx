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

export const metadata: Metadata = { title: 'Intrigues à la Tour d’Or Blanc' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="Introduction">
        <p>
          Ce scénario ouvre l’acte III. Les personnages arrivent à la Cité impériale avec les plans d’un navire capable d’atteindre Masser, la grande lune rouge. Pour le construire avant que leurs ennemis ne fassent le voyage, ils ont besoin d’ouvriers, d’or et d’un chantier à l’abri des regards.
        </p>
        <p>
          Cinq personnalités influentes peuvent leur fournir cette aide, chacune en échange d’un engagement, et ces engagements se contredisent. Le groupe dispose de deux jours pour choisir ses alliés. Au matin du troisième, le Conseil des Anciens, l’assemblée qui gouverne avec l’empereur, votera la confiscation des plans, et seul un protecteur puissant peut l’en dissuader.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Il y a plusieurs siècles, l’Empire envoyait déjà des navires volants vers Masser. Ces voyages consommaient une telle quantité de magie qu’ils ont été abandonnés.
        </p>
        <p>
          L’archimage Vaelion Sul, l’adversaire principal de la campagne, veut réveiller le Pylône, une machine très ancienne cachée sur Masser. Il lui faut pour cela le petit cristal que détient le groupe. Au scénario 7, le Thalmor, la faction qui gouverne les Hauts-Elfes, payait encore des mercenaires pour tuer les personnages. Depuis leur échec, Vaelion préfère laisser le groupe construire son navire et lui apporter le cristal sur la lune. Il a chargé <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion qui suit les personnages depuis l’acte II, de découvrir l’emplacement du chantier et d’y introduire un complice. Si le Thalmor s’est déjà emparé du cristal, cette surveillance se poursuit, et le groupe pourra le reprendre au scénario 9.
        </p>
        <p>
          Vaelor dispose de deux informateurs dans la capitale. Tullus Adrio, un greffier du palais, lui vend les noms des visiteurs. Une espionne haut-elfe, reconnaissable à ses gants très fins, surveille la porte de la ville.
        </p>
        <p>
          Le Thalmor construit également à Alinor, la capitale des Hauts-Elfes, une machine géante dont le palais ne connaît que l’existence. Il s’agit du Numidium, un colosse de métal conçu par les Dwemers, un peuple d’ingénieurs disparu depuis des millénaires. Personne ne peut confirmer son nom aux personnages avant le scénario 10.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Ce scénario est long. Il peut se jouer en deux séances, séparées par la nuit entre les deux jours de visites. Pour l’abréger, supprimez le service demandé par S’rifa (zone 2) et l’enquête sur le traître (section 10).
        </p>

        <BookHeading>Les preuves du groupe</BookHeading>
        <p>
          Avant de commencer, établissez avec les joueurs la liste des objets suivants qui sont encore en leur possession. Ils serviront d’arguments pendant les négociations.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La tablette.</strong> Cette plaque dwemer porte les plans du navire et la route de Masser.</li>
          <li><strong>Le journal.</strong> Ces feuilles de métal contiennent les notes des ingénieurs dwemers. Le groupe les possède toujours.</li>
          <li><strong>Le fragment.</strong> Ce cristal bleu de la taille d’un pouce est en éthérium, une pierre extrêmement rare.</li>
          <li><strong>Le dossier.</strong> Il réunit les trois documents volés au Thalmor par Ammar, le comptable emprisonné à Fort Brisegrès au scénario 1.</li>
          <li><strong>La lettre du conseiller Daro.</strong> Elle ordonne à Varo, le capitaine de Fort Brisegrès, de cacher Ammar.</li>
          <li><strong>L’ordre signé V. S.</strong> Vaelion Sul y réclame à Cassian, le mercenaire du scénario 7, la tablette et la mort des témoins.</li>
        </ul>
        <p>
          Si la tablette est perdue, le journal décrit le même navire et la remplace dans toutes les négociations. Si le fragment a été volé, un douanier de passage au palais déclare avoir vu un petit cristal bleu dans un convoi du Thalmor, près du port d’Anvil, à l’ouest. Le groupe l’y retrouvera au scénario 9.
        </p>

        <RuleBox title="Les visites" label="Règle">
          <p>
            Les personnages disposent de quatre demi-journées, deux matins et deux après-midi. Chaque visite en occupe une. Le groupe peut se séparer pour en mener deux à la fois, à condition de répartir ses preuves entre les participants.
          </p>
          <p>
            Lorsqu’une offre leur convient, un personnage conclut l’accord par un jet de Discours DD 13. Ce doit être un personnage différent à chaque visite, et il doit avoir trouvé, porté ou vécu la preuve qu’il présente. Chaque preuve ou service mentionné dans la section consacrée à l’interlocuteur donne un bonus de +2, jusqu’à un maximum de +4.
          </p>
          <p>
            S’il manque de 1 à 4 points, l’accord est conclu avec une condition supplémentaire : un surveillant sur le chantier, une date limite ou un service à rendre. Notez-la, car elle sera rappelée au scénario 10, et le groupe perdra l’aide de cet allié s’il refuse alors de la remplir. En cas d’échec, rien n’est signé. Les personnages peuvent revenir avec un meilleur argument, ce qui occupe une autre demi-journée.
          </p>
          <p>
            Chaque allié pose enfin une limite. Si le groupe la franchit, l’accord est rompu.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit, mais entraîne une complication mineure.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. La porte de la Cité">
        <p>
          La Cité impériale occupe une île au milieu du lac Rumare. Après trois semaines de route, les personnages s’engagent un matin d’automne sur le pont qui y mène. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Une tour blanche se dresse devant vous, si haute que des nuages en cachent le sommet. À son pied, une ville entière couvre l’île jusqu’aux remparts. Sur le pont, la foule avance lentement entre les charrettes de légumes.
          </p>
          <p>
            Neuf niches surmontent la porte. Des statues occupent les huit premières. La dernière est vide, et des fleurs fraîches ont été déposées sur le sol, juste au-dessous.
          </p>
          <p>
            Un garde tire une feuille de sa manche, la compare à vos visages et vous fait signe de passer sans demander vos noms. Derrière lui, un homme en uniforme gris vous compte à voix basse.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="ville" />
        <p>
          La niche vide abritait Talos, le fondateur de l’Empire, que son peuple vénère comme un dieu. Les Hauts-Elfes ont fait interdire son culte et retirer sa statue après la dernière guerre, mais un inconnu continue d’apporter des fleurs chaque nuit. La Tour d’Or Blanc est bien plus ancienne. Des elfes l’ont bâtie à l’époque où ils tenaient les hommes en esclavage, avant qu’une esclave nommée Alessia ne s’en empare et ne fonde le premier empire. Selon une croyance répandue en ville, le ciel tiendra tant que la tour restera debout.
        </p>

        <BookHeading>La convocation</BookHeading>
        <p>
          L’homme en gris est <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, une générale de la Légion, l’armée impériale. Scrupuleux et mal à l’aise, il doit consigner par écrit tout ce qu’il entend. Il remet aux personnages une convocation au palais, dans une heure, pour possession de reliques illégales. « Il fallait bien que je mette un motif », s’excuse-t-il.
        </p>
        <p>
          Si on l’interroge, il reconnaît que le palais ouvre le courrier des mages et a ainsi appris l’arrivée du groupe. Si les personnages manquent le rendez-vous, il vient les chercher à l’auberge avec deux gardes et une seconde convocation.
        </p>
        <p>
          Le garde leur remet également une lettre arrivée avant eux. Elle est de leur contact de l’acte II, l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Si ce contact a été arrêté, la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj> a écrit à sa place. L’auteur de la lettre s’excuse d’avoir annoncé la visite du groupe aux mages, car il a appris depuis que le palais ouvrait leur courrier. Il prévoit qu’on proposera beaucoup d’argent aux personnages contre leur signature et leur conseille de rencontrer tout le monde avant de s’engager.
        </p>
        <p>
          Si Celinne avait copié le dossier, son double est joint à la lettre, à moins que le Thalmor ne l’ait saisi chez elle. Il a la même valeur que l’original.
        </p>

        <BookHeading>L’heure qui précède le rendez-vous</BookHeading>
        <p>
          Les personnages sont libres d’occuper cette heure à leur guise. S’ils accompagnent Caeso sans attendre, cette marque de confiance leur donne un bonus de +2 à leur premier jet face à lui. S’ils cherchent où cacher leurs affaires, les habitants leur recommandent tous les caves du Front de mer (zone 2), louées à la semaine par des propriétaires peu curieux.
        </p>
        <p>
          Pendant ce temps, l’espionne aux gants fins les observe depuis l’étalage d’un marchand de pommes. Ne la décrivez que si un personnage surveille les alentours. Un jet de Perception DD 13 permet alors de la repérer. En cas d’échec, la rue paraît tranquille. Si les personnages la sèment, elle ne pourra pas fouiller leurs affaires. S’ils la suivent à leur tour, elle les mène le soir devant le palais, où un employé de petite taille lui glisse une enveloppe avant de s’éloigner en hâte.
        </p>
        <p>
          Cet employé est Tullus. Si les personnages le capturent et le conduisent à Caeso, reportez-vous à « Les aveux de Tullus » (section 10). L’espionne appartient à la délégation des Hauts-Elfes, et les autorités la relâchent au bout d’une heure si elle est arrêtée. Se sachant repérée, elle renonce toutefois à la fouille.
        </p>
        <RuleBox title="La fouille de l’espionne" label="Pour le MJ">
          <p>
            Si elle n’a été ni semée ni capturée, l’espionne s’introduit dans la cave ou la chambre du groupe pendant la nuit qui sépare les deux jours de visites. Elle recopie les documents qu’elle trouve et remet tout en place. Il suffit d’un tour de garde, ou de garder les plans sur soi, pour qu’elle reparte sans rien.
          </p>
          <p>
            Si elle recopie la tablette, le Thalmor connaît la route de Masser, ce qui aura des conséquences au scénario 14.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="2. Le Front de mer">
        <p>
          Ce quartier s’étend sur les quais, à l’extérieur des remparts. Un escalier y descend depuis la ville. On y trouve des caves à louer et une gargote où l’on sert du poisson frit, qui est aussi le lieu de rendez-vous de Silene (section 8).
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="quais" />

        <BookHeading>La dette de S’rifa</BookHeading>
        <p>
          Cette scène n’a lieu que si le groupe doit un service à <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite de Fort Brisegrès, en échange de la copie de la carte qu’elle lui a donnée à l’acte I. Elle attend les personnages devant les caves. S’ils ne passent pas par les quais, elle les retrouve le soir devant leur auberge.
        </p>
        <p>
          S’rifa a appris d’un garde qu’un mandat d’arrêt à son nom se trouve dans le bureau de Caeso (zone 3). Elle demande au groupe de le trouver et de le brûler, ce qui effacera sa dette. Elle ne peut pas s’en charger elle-même, car elle serait arrêtée dès l’entrée du palais. « Si S’rifa entre là-dedans, on la garde. Vous, on vous a invités. » Si le groupe doit retourner chez Caeso le lendemain pour s’en occuper, cette visite n’occupe pas de demi-journée.
        </p>
        <p>
          Si les personnages refusent, S’rifa se rembourse autrement. Elle vend l’adresse de leur cachette à une dame aux gants fins, sans savoir pour qui celle-ci travaille. La fouille de l’espionne a alors lieu même si le groupe l’avait semée.
        </p>
      </BookSection>

      <BookSection title="3. Le bureau de Caeso">
        <p>
          Le palais entoure le pied de la Tour d’Or Blanc. Caeso reçoit les personnages au rez-de-chaussée, dans un bureau exigu. Depuis la pièce voisine, un greffier de petite taille les salue. C’est Tullus, l’ami de Caeso et l’informateur de Vaelor.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="palais" />

        <BookHeading>L’interrogatoire</BookHeading>
        <p>
          Caeso interroge les personnages séparément sur l’origine de leurs objets, les personnes qui les ont vus et leurs poursuivants. Posez chaque question à un joueur différent, sans permettre aux autres de corriger sa réponse.
        </p>
        <p>
          La liste des prisonniers de Fort Brisegrès est ouverte devant lui. Les personnages y sont inscrits comme évadés, ou comme morts dans l’incendie si la sergente Dalia les a déclarés tels au scénario 1. Caeso les a reconnus. « Qu’est-ce que je dois écrire, en face de vos noms ? » Notez la phrase que lui dictent les joueurs, car la légate la lira.
        </p>
        <p>
          Si les personnages disent la vérité, Caeso leur accorde sa confiance à son tour. Il passe le soir à l’auberge et leur révèle que quelqu’un vend au Thalmor les secrets de ses bureaux. Il prétend ne soupçonner personne, mais il a une crainte qu’il n’ose pas avouer (voir section 10). Cette confidence permet de commencer l’enquête.
        </p>
        <p>
          S’ils préfèrent mentir, ils doivent réussir un jet de groupe de Discours DD 12 pour que leurs récits concordent. En cas d’échec, Caeso relève les contradictions et en avertit Serena. Le groupe subit un malus de -2 à son premier jet pour conclure un accord avec elle.
        </p>

        <BookHeading>Le mandat de S’rifa</BookHeading>
        <p>
          Caeso remet le mandat sur simple demande aux personnages qui lui ont dit la vérité. Les autres peuvent le dérober avec un jet de Vol à la tire DD 13. En cas d’échec, Caeso surprend le voleur. Il accepte malgré tout de céder le document si on lui explique la situation de S’rifa, mais le groupe subit un malus de -2 à son prochain jet face à lui. La dette est réglée dès que le mandat est brûlé.
        </p>
      </BookSection>

      <BookSection title="4. La salle des Sceaux">
        <p>
          Caeso conduit ensuite les personnages sous la tour, dans une pièce ronde et sans fenêtre où sont conservés les sceaux de l’Empire. Dès l’escalier, ils entendent deux voix se disputer à leur sujet.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une femme de cinquante ans aux cheveux gris coupés court, se tient debout, en cuirasse. Elle veut empêcher que les plans ne tombent aux mains du Thalmor. Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj>, un vieil homme rond aux joues roses, occupe l’unique bonne chaise. Il craint par-dessus tout que l’affaire ne s’ébruite et a demandé la confiscation des plans. Serena a obtenu que le groupe les conserve jusqu’au vote.
        </p>
        <p>
          Serena demande aux personnages quelle avance ils ont sur leurs poursuivants, et Daro à qui ils ont montré les plans. Elle leur explique ensuite que le Conseil votera dans trois jours, au matin. Ils ont donc deux journées entières, à partir du lendemain, pour trouver un protecteur, et le Conseil reculera s’ils y parviennent. Les personnages ne peuvent pas plaider leur cause en personne, car la séance se tient à huis clos. Seul un conseiller pourrait les y inviter, et Daro s’y refuse.
        </p>

        <BookHeading>La destination du navire</BookHeading>
        <p>
          Le palais connaît l’existence du navire, mais ignore où il doit se rendre. La dispute cesse lorsque les personnages mentionnent Masser, ou lorsque Serena lit ce nom sur les plans. Daro et elle savaient que le Thalmor construit une machine énorme à Alinor. Ils découvrent à présent qu’il s’intéresse aussi à la lune, et Serena demande aussitôt au groupe quand il compte partir.
        </p>
        <p>
          La liste d’achats du dossier apporte une autre information. Elle comprend des articulations de laiton de la taille d’une roue de chariot, qui n’ont aucune utilité sur un navire et ne peuvent appartenir qu’à la machine d’Alinor. Si les personnages la montrent, signalez-leur que Daro détourne le regard. Il a reconnu l’un des documents d’Ammar.
        </p>

        <BookHeading>Les deux cristaux</BookHeading>
        <p>
          Serena demande enfin comment le navire quitte le sol. Donnez les informations suivantes au joueur dont le personnage porte le journal et laissez-le répondre. Le voyage exige deux cristaux d’éthérium. Le plus petit, appelé <strong>la clé</strong>, est le fragment du groupe. Il réveille une machine cachée sur Masser, dont le journal ne dit rien de plus. Le plus gros, appelé <strong>le cœur</strong>, se place au centre du navire et le fait voler. Le groupe ne le possède pas, et personne au palais n’en a jamais vu.
        </p>
        <p>
          Caeso, qui prend des notes au pied de l’escalier, propose de rechercher une telle pierre dans les registres des douanes. Il communiquera le résultat au groupe dans la section 12.
        </p>
      </BookSection>

      <BookSection title="Les deux jours de visites">
        <p>
          Le lendemain matin, trois invitations ont été glissées sous la porte de la chambre du groupe. Avec Serena et Daro, cinq personnes souhaitent donc le rencontrer. Présentez-les aux joueurs, puis laissez-les choisir l’ordre de leurs visites.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La légate Serena</strong> reçoit dans la cour des écuries du palais (section 5).</li>
          <li><strong>Le conseiller Daro</strong> reçoit dans son cabinet, à l’étage du palais (section 6).</li>
          <li><strong>Calara Vorian</strong>, une savante du Synode, l’une des grandes écoles de mages, reçoit à son atelier du quartier est (section 7).</li>
          <li><strong>Un correspondant anonyme</strong> donne rendez-vous à la gargote du Front de mer. Il s’agit de Silene Noct, une espionne ennemie du Thalmor, dont les joueurs n’apprennent le nom que sur place (section 8).</li>
          <li><strong>Vedran Relas</strong>, l’envoyé de Morrowind, le pays des Elfes noirs, reçoit dans le quartier des délégations (section 9).</li>
        </ul>

        <BookHeading>Les alliés rivaux</BookHeading>
        <p>
          Serena refuse que le journal quitte l’Empire, alors que Vedran en exige une copie. Calara interdit à tout membre du Collège des Murmures d’approcher de ses ouvriers, alors que Silene en fait partie. Le groupe peut renoncer à l’un des deux rivaux, ou accepter les deux offres sans rien dire. Dans ce cas, les deux accords tiennent jusqu’à ce que le mensonge soit découvert, comme l’indique le tableau des conséquences.
        </p>
        <p>
          Les personnages peuvent aussi réunir les deux rivaux, ce qui occupe une demi-journée. Demandez aux joueurs de proposer un compromis : Vedran pourrait consulter le journal sur le chantier en présence de Caeso, ou Silene surveiller les environs à distance des ouvriers de Calara. Un unique jet de Discours DD 13 remplace alors les deux jets habituels, avec un bonus de +2 si le groupe présente une preuve qui intéresse l’un des rivaux. En cas de réussite, tous deux signent. En cas d’échec, ils quittent la réunion. Si l’un d’eux avait déjà signé, son accord reste valable, mais celui qui n’a pas encore signé ne le fera plus.
        </p>
      </BookSection>

      <BookSection title="5. La légate Serena">
        <p>
          Serena reçoit les personnages en sellant ses chevaux, car sa patrouille part dans une heure. Son père défendait les remparts de la ville lorsque les Hauts-Elfes l’ont prise, pendant la Grande Guerre, il y a soixante ans. Elle est convaincue qu’ils reviendront et veut que le navire soit construit avant cela. L’armée ne peut pas s’en charger, car la moindre commande passe par des formulaires que tout le palais peut lire.
        </p>

        <BookHeading>L’accord avec Serena</BookHeading>
        <p>
          La légate offre un fort abandonné dans les monts Jerall, dont les murs sont solides mais le toit détruit. Elle y ajoute une escorte et un sauf-conduit valable dans tout l’Empire. En échange, elle exige un rapport hebdomadaire, remis à Caeso, même lorsqu’il ne s’est rien passé. « Une semaine sans nouvelles, et j’envoie une patrouille voir si vous êtes encore en vie. »
        </p>
        <p>
          L’accord est rompu si une copie des plans ou du journal quitte le pays. Serena prévient les personnages que Vedran Relas leur en demandera une, et qu’elle viendra les arrêter si ce document passe la frontière.
        </p>
        <p>
          Un document du dossier, l’ordre signé V. S. ou la lettre de Daro donnent chacun un bonus de +2 au jet, de même que le sauvetage du hameau attaqué par des pillards au scénario 5.
        </p>

        <BookHeading>Ce que Serena ignore</BookHeading>
        <p>
          On a rapporté à la légate que Fort Brisegrès avait brûlé par accident, et le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, qui le commandait, est en prison pour l’avoir perdu. Si les personnages lui racontent l’attaque des Hauts-Elfes, elle fait libérer Varo le soir même.
        </p>
        <p>
          S’ils lui montrent la lettre de Daro, elle comprend que le conseiller lui a dissimulé l’affaire. Sa colère est dirigée contre lui, et le groupe peut conclure l’accord normalement. Elle abrège ensuite l’entretien et part rejoindre sa patrouille au galop.
        </p>
      </BookSection>

      <BookSection title="6. Le conseiller Daro">
        <p>
          Le cabinet de Daro domine les toits de la ville. Le conseiller sert à ses invités des poires du verger de sa sœur et refuse de parler affaires tant que personne n’y a goûté. Il veut éviter la guerre à tout prix. Si on lui en demande la raison, il ferme la fenêtre et raconte avoir vu, enfant, la foule incendier un quartier de la ville à la fin de la Grande Guerre.
        </p>

        <BookHeading>L’accord avec Daro</BookHeading>
        <p>
          Daro offre de faire annuler le vote. Il promet aussi de l’or, l’accès aux archives du Conseil et un ancien arsenal adossé au rempart nord. Il n’annonce son prix que si on le lui demande : l’original de la tablette, ou à défaut celui du journal, sera enfermé dans son coffre, et le groupe travaillera sur une copie.
        </p>
        <p>
          Il exige également le silence. L’accord est rompu si l’affaire devient publique avant le décollage, et Daro en avertit les personnages avec un sourire aimable. « Si cela s’ébruite, je dirai que je ne vous connais pas. Et c’est moi que l’on croira. »
        </p>
        <p>
          La tablette et la lettre adressée à Varo donnent chacune un bonus de +2 au jet. Le groupe reçoit le même bonus s’il a ramené vivant un berger de l’Airain creux, la ruine du scénario 6, car cette histoire émeut le conseiller.
        </p>

        <BookHeading>La lettre et Ammar</BookHeading>
        <p>
          Si les personnages lui montrent sa lettre en privé et acceptent de la lui rendre, Daro signe sans jet. S’ils la gardent et menacent de la rendre publique, il signe aussi, mais impose une condition supplémentaire. Si la lettre est un jour lue en public, l’accord est rompu.
        </p>
        <p>
          Interrogé sur Ammar, il reconnaît les faits et demande s’il est encore en vie. « C’était un homme en prison ou une guerre. À ma place, qu’auriez-vous fait ? » Il avoue avoir inventé l’incendie accidentel de Fort Brisegrès. Il s’est aussi fait décrire les prisonniers du fort, et la feuille que consultait le garde à la porte de la ville venait de son cabinet.
        </p>

        <BookHeading>Une fausse tablette</BookHeading>
        <p>
          Si les personnages tentent de lui remettre une copie en la faisant passer pour l’original, Daro la fait examiner par un vieux graveur du palais, qui découvre la supercherie. Le conseiller ne s’en offusque pas et réclame l’original, mais le groupe subit un malus de -2 au jet pour conclure avec lui.
        </p>
      </BookSection>

      <BookSection title="7. La magistère Calara">
        <p>
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> est une Bretonne maigre aux avant-bras couverts de brûlures. Elle étudie l’éthérium depuis quarante ans sans en avoir jamais possédé plus d’un grain, et rêve d’examiner le fragment. Si elle se montre brusque avec ses visiteurs, elle veille de près à leur sécurité. Deux de ses anciens élèves sont morts dans un accident à l’atelier, ce qu’elle ne mentionne que si on l’interroge.
        </p>

        <BookHeading>L’accord avec Calara</BookHeading>
        <p>
          Calara offre le concours de ses artificiers, des forgerons magiciens qui sont les ouvriers les plus qualifiés pour construire le navire, ainsi qu’une vieille tour au bord du lac Rumare. Elle exige un essai immédiat sur le fragment et l’application de ses longues consignes de sécurité sur tout le chantier.
        </p>
        <p>
          L’accord est rompu si un membre du Collège des Murmures, l’école de mages rivale à laquelle appartient Silene, approche de son atelier ou de ses ouvriers. Elle accuse ces mages de voler les travaux du Synode et de cacher leurs accidents.
        </p>
        <p>
          Le fragment donne un bonus de +2 au jet. Les explications d’un personnage qui a compris les plans du navire au scénario 6 donnent le même bonus.
        </p>

        <BookHeading>L’essai du cristal</BookHeading>
        <p>
          L’essai se déroule pendant la visite et précède le jet de Discours. Calara assure que le cristal ne risque rien, mais reconnaît que la cuve peut se briser, et elle distribue des gants épais à tout le monde. « Les deux mains, je vous prie. » Si les personnages refusent l’essai, elle les raccompagne et ne signe rien. S’ils n’ont plus le fragment, elle utilise son propre grain d’éthérium, et la scène se déroule de la même façon.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="atelier" />
        <p>
          Lorsque Calara dépose le cristal dans la cuve de verre, entre des tiges de cuivre, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le verre de la cuve se met à vibrer. Une note très grave emplit l’atelier, puis monte peu à peu. Les outils tremblent sur les étagères, et une pince tombe aux pieds d’un apprenti.
          </p>
          <p>
            Deux lampes brûlent de l’autre côté de la cuve. Leur lumière devrait projeter les ombres vers la porte, derrière vous. Toutes les ombres de la pièce s’étirent au contraire vers le cristal.
          </p>
        </ALire>
        <p>
          La cuve éclatera si personne ne tient exactement la note du cristal, par la magie ou par la maîtrise de soi. Calara chante déjà, mais sa voix faiblit, et elle demande de l’aide. Un personnage peut la soutenir en réussissant un jet d’Altération ou de Sang-froid DD 14. Calara termine alors ses mesures et le félicite devant tout l’atelier. En cas d’échec, ou si personne ne lui vient en aide, la cuve éclate et chaque personnage présent subit 1d6 dégâts. Calara a tout de même obtenu ses mesures et accepte de négocier.
        </p>
        <p>
          Un personnage peut aussi étouffer la note en secret, avec le même jet, pour dissimuler la puissance du cristal. En cas de réussite, Calara le croit très faible et accepte de négocier, mais elle prévoira pour le navire des protections trop légères, ce qui apparaîtra lors du dernier essai, au scénario 11. En cas d’échec, la cuve éclate avec les mêmes effets, et Calara a mesuré la véritable force du cristal.
        </p>
      </BookSection>

      <BookSection title="8. L’espionne Silene">
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> attend les personnages au fond de la gargote du Front de mer (zone 2), déguisée en marchande de poisson. Elle espionne le Thalmor pour le Collège des Murmures, dont les dirigeants nient son existence. Elle a commandé à manger pour tout le monde et parle la bouche pleine, afin que la conversation passe pour un simple repas. « Asseyez-vous et mangez. Si personne ne mange, tout le monde nous regarde. »
        </p>
        <p>
          Les visiteurs de la légate disparaissent les uns après les autres, et le Thalmor connaît leurs noms avant même qu’ils ne quittent la ville. Silene en conclut que quelqu’un lit les papiers de Caeso, à moins que ce dernier ne soit lui-même le traître.
        </p>

        <BookHeading>L’accord avec Silene</BookHeading>
        <p>
          Silene offre de faux papiers, des cachettes et une ancienne prison creusée dans la falaise au-dessus du lac, humide et oubliée de tous. Elle exige en échange un service : un personnage doit déposer sur le bureau de Caeso une fausse convocation, qui fixe un rendez-vous le soir même au bout d’un quai. Si les hommes du Thalmor s’y présentent, l’existence d’une fuite sera prouvée.
        </p>
        <p>
          L’accord est rompu si son nom est écrit où que ce soit, y compris dans un rapport à Serena. Une lettre de remerciement interceptée par le Thalmor l’a déjà obligée à fuir, et l’ami qui l’hébergeait n’a pas eu le temps de s’échapper.
        </p>
        <p>
          Un document du dossier et l’ordre signé V. S. donnent chacun un bonus de +2 au jet. Le groupe reçoit le même bonus s’il a aidé Kesta Rook, la voleuse du scénario 5 que le Thalmor forçait à le servir, en la cachant ou en la retournant contre lui.
        </p>

        <BookHeading>Le faux rendez-vous</BookHeading>
        <p>
          N’importe quel prétexte permet de glisser le papier parmi ceux de Caeso, sans jet et sans y consacrer de demi-journée. Le résultat est connu le soir même (section 10). Les personnages peuvent également mettre Caeso dans la confidence. Il place alors le papier lui-même, et le piège fonctionne aussi bien, mais Silene leur reproche d’avoir pris cette décision sans elle. S’ils refusent de tendre ce piège, elle ne conclut aucun accord.
        </p>
        <p>
          Si le groupe a déjà démasqué Tullus, le piège n’a plus de raison d’être, et Silene signe sans jet.
        </p>

        <BookHeading>La cachette du groupe</BookHeading>
        <p>
          Si l’espionne aux gants fins connaît l’endroit où loge le groupe, Silene l’a entendue poser des questions à son sujet et en avertit les personnages. Si cette visite a lieu le premier jour, ils peuvent déménager avant la fouille, ce qui occupe une demi-journée.
        </p>
      </BookSection>

      <BookSection title="9. L’envoyé Vedran">
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir de grande taille à la joue brûlée, représente la maison Redoran, l’une des grandes familles de Morrowind. Les Dwemers vivaient jadis sous les montagnes de ses ancêtres, et il réclame pour son peuple une part de leur héritage. L’Empire a déjà rejeté deux fois sa requête. Il est frileux et courtois, mais une nouvelle reçue la veille l’inquiète tant qu’il en oublie d’offrir un siège à ses visiteurs.
        </p>
        <RuleBox title="Le géant de Rimmen" label="Événement étrange">
          <p>
            Vedran demande d’abord aux personnages s’ils le croient fou. À Rimmen, près de la frontière du sud, des soldats ont vu sortir de la brume un bras de métal plus haut qu’un clocher. À l’aube, ils n’ont trouvé aucune trace, et l’herbe n’était même pas couchée.
          </p>
          <p>
            Si le groupe lui montre la liste d’achats du dossier, il reconnaît des pièces de machines dwemers, dans des dimensions bien supérieures à celles qu’il connaît. « Ce sont des genoux et des coudes. »
          </p>
          <p>
            Si un joueur évoque le Numidium, il a raison. Vedran avoue y avoir pensé, mais refuse d’en informer ses anciens sans preuve, de peur de perdre toute crédibilité. Aucune preuve n’est disponible avant le scénario 10. Si personne ne prononce ce nom, Vedran garde cette hypothèse pour lui.
          </p>
        </RuleBox>

        <BookHeading>L’accord avec Vedran</BookHeading>
        <p>
          Vedran offre l’aide de spécialistes des Dwemers, un réseau de passeurs et un comptoir fortifié près de Cheydinhal, à l’est. Il exige en échange une copie intégrale du journal pour les anciens de sa maison. S’il revient sans elle, il perdra son poste, ce qu’il admet si on le lui demande.
        </p>
        <p>
          L’accord est rompu s’il manque une seule page, car les anciens les compteront. Présenter le véritable journal donne un bonus de +2 au jet.
        </p>

        <BookHeading>La copie du journal</BookHeading>
        <p>
          Si les personnages lui remettent une copie complète, Vedran les remercie chacun par leur nom. Serena interdit toutefois que ce texte quitte l’Empire, et ses douaniers fouillent les bagages. Si elle n’a pas donné son accord, elle découvrira la copie au scénario 9.
        </p>
        <p>
          Retirer des pages à son insu demande un jet de Savoir (Dwemers) ou d’Illusion DD 15. En cas de réussite, Vedran signe et ne découvre la tromperie qu’au scénario 10. En cas d’échec, il remarque tout de suite qu’il manque des pages et les réclame. L’accord est perdu, à moins que les personnages ne lui avouent leurs raisons.
        </p>

        <BookHeading>Les livraisons du scénario 5</BookHeading>
        <p>
          Si le groupe a laissé partir vers le Thalmor la caisse ou le coffret de pièces dwemers du scénario 5, les passeurs de Vedran ont copié la liste de cette livraison. Il la montre aux personnages et leur demande des explications.
        </p>
      </BookSection>

      <BookSection title="10. Le traître du palais">
        <p>
          Cette enquête est facultative. Elle commence lorsque Caeso ou Silene a révélé l’existence d’un traître, ou lorsque les personnages ont suivi l’espionne. L’une des trois pistes suivantes suffit à démasquer Tullus.
        </p>
        <p>
          <strong>Le faux rendez-vous.</strong> Si le papier de Silene a été déposé chez Caeso, trois hommes de main payés par le Thalmor attendent le soir même au bout du quai. Quelqu’un a donc lu les papiers du bureau. Or Caeso le ferme à clé chaque fois qu’il s’absente. Interrogé, il admet qu’une seule autre personne en possède la clé : son ami Tullus, qu’il soupçonnait sans vouloir y croire. Si les personnages affrontent les trois hommes, ceux-ci prennent la fuite dès que l’un d’eux est à terre. Un prisonnier déclare avoir été engagé dans la journée par un homme très correct, qui lui a remis des instructions écrites sans une seule faute.
        </p>
        <p>
          <strong>L’espionne aux gants fins.</strong> Si les personnages l’ont suivie le premier soir, ils ont vu l’employé qui lui remettait l’enveloppe. Ils reconnaissent Tullus dès qu’ils le croisent de nouveau au palais.
        </p>
        <p>
          <strong>Les écritures.</strong> Caeso conserve des messages interceptés, destinés au Thalmor. Les comparer aux documents du palais occupe une demi-journée et permet d’identifier l’écriture de Tullus.
        </p>

        <BookHeading>Les aveux de Tullus</BookHeading>
        <p>
          Confronté aux preuves en présence de Caeso, Tullus avoue sans résister. Son jeune fils souffre des poumons, et l’argent du Thalmor payait ses remèdes. Caeso, qui déjeune avec lui chaque semaine, savait l’enfant malade, mais ignorait le prix du traitement.
        </p>
        <p>
          Tullus remettait ses listes à une dame gantée ou à un homme de la région, très correct, qui les lui rendait avec les fautes corrigées. Il pensait ne vendre que des noms. L’été dernier, il a ainsi livré celui d’Ammar, puis l’ordre de le transférer à Fort Brisegrès, et c’est grâce à lui que le Thalmor a su quel fort attaquer.
        </p>
        <p>
          Mentionnez ce fort au milieu de ses autres ventes et laissez les joueurs réagir. Tullus ignore ce qui s’y est passé, et seuls les personnages peuvent le lui apprendre. Il demande alors ce que deviendra son fils si on l’arrête.
        </p>
        <p>
          Si les personnages le livrent à Serena, ils obtiennent un bonus de +2 au jet pour conclure un accord avec elle. Tullus reste en cellule jusqu’à la fin de la campagne, et son fils se retrouve seul.
        </p>
        <p>
          Ils peuvent aussi lui demander de vendre de faux noms au Thalmor. Tullus accepte à condition que son fils soit protégé et ses remèdes payés. Grâce à lui, Vaelor enverra des soldats au mauvais endroit au scénario 11. Que Tullus soit arrêté ou non, notez précisément toute promesse concernant l’enfant, qui réapparaît à la fin de la campagne.
        </p>
        <RuleBox title="L’homme qui corrige les fautes" label="Pour le MJ">
          <p>
            L’acheteur est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un complice de Vaelor. C’est également lui qui engage les hommes du quai. Lorsque Tullus avoue, Lucan a déjà quitté la ville. Il se fera embaucher sur le chantier du groupe pour saboter le navire. Assurez-vous que les joueurs retiennent son habitude de corriger les fautes, car elle peut le trahir au scénario 11.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Homme de main', nombre: '3 sur le quai', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tous s’enfuient dès que l’un d’eux est à terre.' }
        ]}
      />

      <BookSection title="11. La veille du vote">
        <p>
          Lorsque les quatre demi-journées sont écoulées, le groupe se retrouve à l’auberge. Rappelez aux joueurs toutes les promesses qu’ils ont faites, puis demandez-leur de désigner un allié principal parmi les signataires. Son bâtiment abritera le chantier. Les autres accords restent valables.
        </p>
        <p>
          S’ils préfèrent Serena ou Daro sans leur avoir rendu visite, Caeso transmet leur demande pendant la nuit. L’accord se conclut alors par un jet de Discours DD 13 sans aucun bonus. En cas d’échec, ils doivent se tourner vers un allié qui a déjà signé. S’ils n’en ont pas, reportez-vous à « Sans allié ».
        </p>

        <BookHeading>Le vote du Conseil</BookHeading>
        <p>
          Si le groupe a un allié principal, le vote n’a pas lieu. Daro le fait annuler sans que personne ose lui en demander la raison. Pour Serena, Calara ou Vedran, le Conseil le reporte, de crainte de s’aliéner l’armée, les mages ou Morrowind. Silene, pour sa part, fait disparaître les documents nécessaires à la séance.
        </p>

        <BookHeading>Sans allié</BookHeading>
        <p>
          Si les personnages ont refusé toutes les offres ou n’ont obtenu aucun accord, demandez aux joueurs lequel des cinq puissants ils préfèrent. Celui-ci frappe à leur porte en pleine nuit et leur annonce que la confiscation sera votée à l’aube. Il les fait sortir par le Front de mer avec leurs affaires et les conduit à une vieille mine à moitié inondée, à une journée de marche, qui deviendra leur chantier.
        </p>
        <p>
          Cet allié secret agit à l’insu de son propre camp. Il n’exige rien, mais ne procure pas l’avantage que lui attribue le tableau des conséquences. La Légion a reçu l’ordre d’arrêter les personnages, bien que ses patrouilles y mettent peu de zèle. Le chantier manque aussi de bons outils : notez une <strong>avarie</strong>, un défaut du navire dont il sera question au scénario 11.
        </p>
      </BookSection>

      <BookSection title="12. Le hangar du lac Rumare">
        <p>
          Au matin du troisième jour, Caeso conduit le groupe à un hangar militaire au bord du lac. Un objet enregistré comme « ferraille dwemer, divers » y est entreposé depuis deux siècles. Caeso retire la bâche qui le recouvre.
        </p>
        <ALire>
          <p>
            Une longue coque de métal repose sur des cales de bois. Elle est percée en plusieurs endroits et couverte de vase sèche. Des rangées de rivets suivent la courbe de ses flancs. En son milieu s’ouvre un logement vide, assez large pour recevoir une grosse pierre.
          </p>
        </ALire>
        <p>
          Invitez les joueurs à la comparer à leurs plans. La courbe, les rivets et le logement central correspondent. Des artificiers devront le confirmer, mais la moitié du navire existe peut-être déjà.
        </p>

        <BookHeading>La pierre d’Anvil</BookHeading>
        <p>
          Caeso a également trouvé le cœur dans ses registres. Le mois dernier, la douane d’Anvil a saisi une caisse contenant une pierre bleue de la taille d’une tête, qui faisait vibrer les clous du bureau. La caisse est enfermée dans l’entrepôt numéro 7. Elle appartenait au Thalmor, et Tullus a vendu à celui-ci la page du registre la semaine précédente. L’ennemi sait donc où la chercher, et Anvil se trouve à huit jours de route. Si le groupe n’a pas démasqué Tullus, Caeso sait seulement que la page a traîné plusieurs jours dans les bureaux et craint qu’elle n’ait été copiée.
        </p>
        <p>
          Il a écrit au capitaine du port de garder la caisse et de ne l’ouvrir que sur un ordre de la légate, qu’il apportera en personne. Un faux de Silene ne peut donc pas suffire, et le sauf-conduit de Serena ne mentionne pas la caisse. La légate est partie à l’aube inspecter les forts de l’ouest. Caeso ira la rejoindre dès qu’il aura installé le groupe au chantier, puis le retrouvera à Anvil.
        </p>
        <p>
          Si le groupe n’a aucun allié officiel, cette scène n’a pas lieu. L’allié secret apporte ces informations à la mine, avec un dessin de la coque. Caeso n’a plus le droit de parler aux personnages, et personne ne demande d’ordre à Serena en leur nom.
        </p>

        <BookHeading>La dernière nuit à l’auberge</BookHeading>
        <p>
          Le groupe passe une dernière nuit à l’auberge. Demandez aux joueurs où dort chaque personnage et qui ferme la porte à clé. Quelles que soient leurs précautions, ils trouvent une enveloppe sur un oreiller. Un groupe qui s’enfuit vers la mine la découvre en rassemblant ses affaires.
        </p>
        <RuleBox title="La lettre de Vaelor" label="Document">
          <p>
            « Votre porte se crochète sans peine, et l’aubergiste devrait le savoir. Ayez l’amabilité de m’indiquer la date de votre départ. L’automne rend les routes dangereuses, et je tiens à ce que vous arriviez entiers. Vaelor. »
          </p>
        </RuleBox>
        <p>
          Vaelor espère que les personnages, pris de peur, conduiront ses hommes tout droit à leur chantier. S’il est mort à l’acte II, son remplaçant a repris son nom et ses manières.
        </p>
        <p>
          Demandez aux joueurs comment ils quittent la ville. Toute ruse réussit, et les personnages voient depuis le pont un cavalier suivre la mauvaise charrette. S’ils n’ont rien prévu, ce cavalier se trouve à cent pas derrière eux. Laissez-les alors décrire comment ils le sèment en se servant de la foule et des étalages du pont. Un groupe qui s’enfuit vers la mine part par le Front de mer et échappe au cavalier.
        </p>
      </BookSection>

      <BookSection title="13. Le bastion">
        <p>
          Avant de prendre la route d’Anvil, le groupe passe par le chantier que lui prête son allié principal, pour y déposer une copie des plans. La suite de la campagne appelle cet endroit <strong>le bastion</strong>. Ne tenez pas compte de la durée du trajet. L’arsenal de Daro se trouve en ville. Si le groupe l’a choisi, jouez cette scène avant qu’il ne franchisse le pont.
        </p>
        <ALire>
          <p>
            La nuit tombe. Un grand portail de bois s’ouvre en grinçant sur une cour déserte, où l’herbe pousse entre les planches. Tous les volets sont fermés. Seule la fenêtre de la cuisine est éclairée, et du bois sec est empilé devant la porte.
          </p>
          <p>
            Au fond de la grande salle, un escalier s’enfonce sous terre. La lumière de la lampe n’atteint pas le mur opposé. De l’eau goutte dans l’obscurité, et l’écho met longtemps à revenir.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="bastion" />
        <p>
          Cette vaste cave, appelée la cale sèche, s’étend sous toute la cour et peut contenir un navire entier. Le jour du départ, il suffira d’ouvrir le plancher de la cour pour le laisser s’envoler. Utilisez le même plan quel que soit l’allié choisi. À l’arsenal de Daro, le rempart remplace la falaise. À la mine, la plus grande galerie sert de cale une fois l’eau évacuée.
        </p>
        <p>
          Les personnages occuperont le bastion pendant tout l’acte III. Demandez aux joueurs de lui donner un nom, puis d’en inventer chacun un détail. Notez leurs réponses, qui resserviront au scénario 10.
        </p>

        <BookHeading>Le laissez-passer</BookHeading>
        <p>
          L’allié principal attend les personnages dans la cuisine. S’il s’agit de Serena ou de Daro, Caeso les reçoit à sa place. L’hôte leur remet un laissez-passer pour Anvil, dont la nature dépend de l’allié : le sauf-conduit de Serena, un ordre scellé de Daro, une réquisition de Calara, une plainte déposée par Vedran au nom de Morrowind ou un faux de Silene. Notez lequel, car il leur sera demandé au scénario 9. Un groupe sans allié officiel n’en reçoit aucun et devra voyager sous un faux nom.
        </p>
        <p>
          L’hôte se charge de faire réparer le bâtiment pendant leur absence et leur demande de rapporter la pierre, sans laquelle le navire ne quittera jamais la cale.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Prévenez les joueurs que leurs personnages passeront quelques jours à Anvil, à surveiller l’entrepôt en attendant l’ordre de Serena. Un groupe sans allié officiel n’a aucun ordre à espérer et devra trouver un autre moyen d’entrer. Le scénario s’achève sur la dernière conversation dans la cuisine du bastion. Les personnages ignorent que la flotte des Hauts-Elfes a pris la mer et se dirige elle aussi vers Anvil.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez toutes les promesses du groupe et les conditions qui les accompagnent, car elles comptent jusqu’au scénario 15. Le tableau suivant indique les effets des événements de la partie. L’horloge qu’il mentionne est expliquée au scénario 10. Elle mesure l’approche de l’armée ennemie, et chaque cran coché rapproche le danger.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena est une alliée.', change: 'Elle attend un rapport par semaine. Sa signature donne un bonus de +2 pour convaincre Hestor Valens, le gardien d’un dépôt de la Légion.', quand: 'Scénarios 10 et 11' },
            { fait: 'Daro est un allié.', change: 'Il conserve l’original de la tablette ou du journal, et le groupe travaille sur une copie. Les archives du Conseil donnent un bonus de +2 pour vérifier la route de Masser.', quand: 'Scénario 10' },
            { fait: 'Calara est une alliée.', change: 'Ses mages relisent les signes gravés sur la coque, ce qui donne un bonus de +2 au troisième jet pour trouver le saboteur. Elle rompt l’accord si un mage du Collège des Murmures approche de ses ouvriers.', quand: 'Scénario 11' },
            { fait: 'Silene est une alliée.', change: 'Elle a décrit les hommes de Vaelor au groupe, qui a un bonus de +2 pour les repérer sur la route du retour, tant que son nom n’est écrit nulle part.', quand: 'Scénario 10' },
            { fait: 'Vedran est un allié.', change: 'Ses passeurs donnent un bonus de +2 pour transporter les plaques de verre du navire. Si l’accord tient encore au départ, il embarque pour la lune.', quand: 'Scénarios 11 à 13' },
            { fait: 'Vedran a reçu une copie incomplète.', change: 'Il réclame les pages manquantes devant tout le monde.', quand: 'Scénario 10' },
            { fait: 'Vedran a une copie du journal sans l’accord de Serena.', change: 'Les douaniers la découvrent. Serena n’est plus une alliée et arrive à Anvil avec un ordre d’arrestation.', quand: 'Scénario 9' },
            { fait: 'Le groupe a au moins deux alliés.', change: 'Des rivaux devront s’asseoir à la même table. Si deux accords tiennent encore au début du scénario 11, effacez un cran de l’horloge.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a rompu l’accord avec son allié principal.', change: 'Il garde le bastion, mais perd les ouvriers de cet allié. Cochez un cran de l’horloge, un seul par allié perdu.', quand: 'Début du scénario 11' },
            { fait: 'Le groupe n’a aucun allié officiel.', change: 'La Légion le recherche, et Serena a un ordre d’arrestation. L’entrepôt d’Anvil lui reste fermé, et le navire partira avec une avarie. Un allié secret l’aide.', quand: 'Scénarios 9 à 11' },
            { fait: 'L’espionne aux gants fins a recopié la tablette.', change: 'Vaelion Sul connaît la route de Masser et agira le premier pendant l’affrontement final.', quand: 'Scénario 14' },
            { fait: 'Un personnage a étouffé la note pendant l’essai de Calara.', change: 'Les protections du navire sont trop légères. Le jet du dernier essai passe à DD 16, et Calara en comprend la raison.', quand: 'Scénario 11' },
            { fait: 'Tullus vend de faux noms pour le groupe.', change: 'Pendant le voyage au Marais noir, Vaelor envoie une partie de ses soldats au mauvais endroit.', quand: 'Scénario 11' },
            { fait: 'Le groupe a promis de s’occuper du fils de Tullus.', change: 'L’enfant a besoin de ses remèdes et d’un tuteur. Demandez régulièrement aux joueurs qui s’en charge.', quand: 'Scénario 15' },
            { fait: 'Le mandat de S’rifa a été brûlé.', change: 'Les soldats ne la recherchent plus, et la dette est réglée. Elle l’est aussi si le groupe a refusé, puisque S’rifa s’est remboursée autrement.' },
            { fait: 'Serena connaît la vérité sur Fort Brisegrès.', change: 'Le capitaine Varo est libre, et la légate sait que le Conseil lui a menti.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
