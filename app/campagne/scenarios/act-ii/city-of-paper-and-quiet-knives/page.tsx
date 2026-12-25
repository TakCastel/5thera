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

export const metadata: Metadata = { title: 'Murmures dans la grande ville' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="Introduction">
        <p>
          Ce scénario ouvre l’acte II. Les personnages arrivent dans une grande ville de la baie d’Iliaque avec la carte d’une ruine de montagne, l’Airain creux, dont ils ne peuvent pas déchiffrer les annotations. Un ami d’Ammar, le comptable qui a volé cette carte, en est capable, mais il se cache depuis plusieurs semaines.
        </p>
        <p>
          Le groupe dispose de trois jours pour le retrouver, obtenir son aide, puis espionner une réunion secrète du Thalmor, la faction qui gouverne les Hauts-Elfes. Pendant ce temps, un espion interroge les habitants au sujet des personnages. Chaque imprudence le rapproche d’eux et peut conduire à leur arrestation.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          La justicière Larethil a laissé échapper les personnages à l’acte I, et le Thalmor a confié leur recherche à l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe aux manières charmantes. Vaelor doit récupérer les documents dérobés par le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, saisir toute copie qui en aurait été faite et identifier chaque personne qui les a lus. Certain que les fugitifs chercheront un érudit, il les attend en ville.
        </p>
        <p>
          Vaelor se fait passer pour un antiquaire victime d’un vol et promet une récompense à ceux qui l’aideront. Ce prétexte lui permet de consulter le registre de la porte et d’interroger les guérisseurs. À Haltevoie, les gardes connaissent sa véritable fonction et ont reçu l’ordre de l’assister.
        </p>
        <p>
          Les documents établissent que le Thalmor achète en secret des machines dwemers, fabriquées par un peuple d’ingénieurs disparu depuis des millénaires. Elles servent à reconstruire le Numidium, un géant de métal. Personne en ville ne connaît ce nom, pas même Vaelor. Ne le révélez pas aux joueurs.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <BookHeading>Deux villes possibles</BookHeading>
        <p>
          Le scénario se déroule à Haltevoie ou à Sentinelle, selon la destination choisie à la fin du scénario 3. Le plan, les habitants et les événements sont communs aux deux villes, et le tableau suivant résume ce qui les distingue. Les passages propres à une ville la nomment toujours. Tout le reste s’applique aux deux. L’ami d’Ammar est appelé <strong>le contact</strong>.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th></th>
                <th>Haltevoie</th>
                <th>Sentinelle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Thalmor</strong></td>
                <td>Autorisé à enquêter, avec l’aide de la garde</td>
                <td>Interdit, présent sous de fausses identités</td>
              </tr>
              <tr>
                <td><strong>Avantage</strong></td>
                <td>De faux papiers donnent +2 en Discours</td>
                <td>Un pot-de-vin donne +2 en Discours</td>
              </tr>
              <tr>
                <td><strong>Contact</strong></td>
                <td>Celinne Fairmont, archiviste</td>
                <td>Salim Jarin, négociant</td>
              </tr>
              <tr>
                <td><strong>Lieu de la réunion</strong></td>
                <td>L’appartement de Théodric Marelle</td>
                <td>L’entrepôt des Trois Jarres</td>
              </tr>
              <tr>
                <td><strong>Lieu de détention</strong></td>
                <td>Un bureau voisin des archives</td>
                <td>La cale d’un navire</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Déroulement</BookHeading>
        <p>
          Le premier jour, les personnages franchissent la porte (zone 1), trouvent un logement et peuvent visiter la ville à leur guise (zones 2 à 4). Le deuxième jour, ils cherchent le contact avec l’aide d’une libraire (zones 5 et 6) et le rencontrent le soir (scène 7). Le troisième soir, ils espionnent la réunion du Thalmor (scènes 8 et 9). L’arrestation (scène 10) peut survenir à tout moment.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="ville" />
        <p>
          Vingt minutes de marche suffisent pour aller d’un lieu à l’autre. Partout où les personnages posent des questions, signalez la présence d’un jeune elfe en manteau brun, au bout de la rue, qui prend congé d’un passant. Il s’agit de Vaelor.
        </p>

        <BookHeading>Possessions du groupe</BookHeading>
        <p>
          Avant de commencer, vérifiez ce que transportent les personnages. Ils possèdent soit le dossier volé par Ammar, soit la copie de la carte réalisée par la contrebandière S’rifa. Ils ont également la moitié d’un petit bâton en os, dont le contact conserve l’autre moitié. Leur bourse commune contient environ vingt septims, les pièces d’or de l’Empire, ou rien s’ils ont tout laissé au fort. À titre de comparaison, une bonne arme vaut trente septims.
        </p>

        <RuleBox title="L’Attention" label="Règle">
          <p>
            L’Attention mesure ce que le Thalmor sait du groupe, sur une échelle de 0 à 6. Notez sa valeur à la vue de tous et expliquez la règle aux joueurs lorsque leurs personnages attendent à la porte de la ville. Elle s’applique aussi au scénario 5.
          </p>
          <p>
            Le groupe commence avec 0 point. Ajoutez 1 point si le Thalmor connaît déjà le visage des personnages (voir la fin du scénario 3), et 1 point s’ils portent ouvertement en ville des armes ou un uniforme de la Légion, l’armée de l’Empire.
          </p>
          <p>
            Tout jet manqué en ville, y compris un jet de groupe, augmente l’Attention de 1. Les jets de combat et d’interrogatoire font exception. Lorsque le texte indique une autre variation de l’Attention en cas d’échec, elle remplace ce point au lieu de s’y ajouter.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>3 points.</strong> Vaelor obtient la description des personnages et la fait circuler dans les auberges. L’aubergiste Bren les en avertit et leur conseille de loger au dispensaire (zone 4). Le contact n’accepte plus de les rencontrer que dans la cave de la librairie (zone 5).</li>
            <li><strong>6 points.</strong> Les personnages sont arrêtés. Passez à la scène 10, après laquelle l’Attention redescend à 3.</li>
          </ul>
          <p>
            Trois moyens permettent de réduire l’Attention de 1 point, et chacun ne fonctionne qu’une fois : changer de vêtements et d’auberge, payer pour faire corriger un registre ou une description, ou rester caché pendant une journée entière.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit malgré tout, et le point d’Attention gagné par le groupe constitue la complication. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. La porte du sud">
        <p>
          La route s’achève devant la porte du sud, où une file de voyageurs attend d’être inscrite au registre. Lisez ou paraphrasez le texte qui correspond à la ville choisie.
        </p>

        <BookHeading>À Haltevoie</BookHeading>
        <ALire>
          <p>
            Des dizaines de cloches sonnent en même temps derrière un haut rempart, chacune à son propre rythme. Au-dessus des murs, des maisons aux toits d’ardoise s’étagent sur une colline. Le vent apporte une odeur de laine humide et de bière chaude.
          </p>
          <p>
            Des herbes séchées sont clouées aux portes du faubourg, et une vieille femme en vend des bouquets aux voyageurs pour éloigner les loups-garous. Beaucoup lui en achètent. Sous l’arche, deux Hauts-Elfes en robe noire et or observent la file. Les gardes de la ville se tiennent un pas derrière eux.
          </p>
        </ALire>
        <p>
          Haltevoie est la ville des Bretons, un peuple issu d’hommes et d’elfes, dont beaucoup de familles pratiquent la magie. La province appartient à l’Empire, et le traité de paix y autorise les enquêtes du Thalmor. Toute démarche exige un document officiel. Un faux donne un bonus de +2 aux jets de Discours, mais en cas d’échec, la fraude est découverte et l’Attention augmente de 2 au lieu de 1.
        </p>
        <p>
          Dans la file, le scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj> se plaint à qui veut l’entendre. Le Thalmor a réservé neuf rayons des archives où il travaille, tous consacrés aux Dwemers et aux lunes. « Les machines des Dwemers, je veux bien. Mais les lunes ! Qu’est-ce qu’ils veulent faire avec les lunes ? » Le Thalmor prépare en réalité un voyage vers Masser, la grande lune rouge, ce que les personnages découvriront au scénario 6.
        </p>

        <BookHeading>À Sentinelle</BookHeading>
        <ALire>
          <p>
            La route descend vers la mer, bordée de chevaux à vendre. En contrebas s’étend une ville aux murs blancs, d’où montent le bruit des forges et des odeurs de cumin, de goudron et de fumier.
          </p>
          <p>
            Au pied du rempart, une trentaine d’enfants s’entraînent au sabre de bois sous la surveillance d’une vieille femme munie d’une canne. Un marchand passe près d’eux, et des oreilles pointues dépassent de son capuchon. L’exercice s’interrompt. Tous le suivent des yeux jusqu’à ce qu’il se découvre et montre le visage d’un Elfe des bois. L’exercice reprend.
          </p>
        </ALire>
        <p>
          Sentinelle est le grand port des Rougegardes, qui honorent le sabre depuis l’époque de Yokuda, le continent englouti d’où venaient leurs ancêtres. Lorsque l’Empire a cédé le sud de Lenclume, leur pays, aux Hauts-Elfes, ils ont rejeté le traité et reconquis seuls leur territoire. Le Thalmor est interdit en ville. Un pot-de-vin d’une pièce donne un bonus de +2 aux jets de Discours, mais en cas d’échec, son destinataire garde l’argent et dénonce le groupe, ce qui augmente l’Attention de 2 au lieu de 1.
        </p>
        <p>
          Une rumeur circule sur le port depuis l’été. Des étrangers achètent la ferraille dwemer au prix de l’argent, et un brocanteur qui refusait de leur vendre la sienne a vu brûler sa boutique.
        </p>

        <BookHeading>Le greffier</BookHeading>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj> tient le registre de la porte depuis onze ans. Il se soucie peu qu’on lui mente, à condition de ne pas avoir à raturer sa page. « Nom, métier, motif de la visite. Un seul qui parle pour tout le monde. » Il ne lève les yeux que lorsqu’une réponse en contredit une autre.
        </p>
        <p>
          Les personnages se présentent seuls. À Haltevoie, le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, leur guide depuis Puits-Maigre, les a quittés avant les portes en leur laissant de faux papiers. À Sentinelle, le marchand <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, dont ils ont suivi la caravane, est passé par une autre entrée, réservée aux chariots. Accordez aux joueurs deux minutes pour convenir d’une histoire.
        </p>
        <p>
          Faire inscrire de fausses identités demande un jet de Discours DD 11, avec un bonus de +2 pour les papiers de Riven. En cas d’échec, le groupe entre malgré tout, mais Oren porte la mention « à revoir » en face de ses noms. L’Attention augmente de 1, ou de 2 si les personnages ont présenté de faux papiers.
        </p>
        <p>
          Si les personnages donnent leurs vrais noms, Vaelor les reconnaît le soir même, car il possède la liste des prisonniers du fort, et l’Attention augmente de 1. Il ne les fait pas arrêter pour autant, puisqu’il compte sur eux pour le mener à leur érudit. L’Attention ne change pas si la sergente Dalia, qui commandait la garde de nuit du fort, les a déclarés morts au scénario 1.
        </p>
        <p>
          Le groupe peut aussi contourner la table en réussissant un jet de groupe de Furtivité DD 12, par exemple sous la bâche d’un chariot ou à la faveur d’un cheval détaché. Le registre ne contient alors aucune trace de son passage. En cas d’échec, un garde ramène les personnages devant Oren, qui les inscrit avec la mention « à revoir », et l’Attention augmente de 1.
        </p>
        <p>
          Interrogé sur son registre, Oren montre plusieurs noms soulignés par un antiquaire. Cet homme aimable vient le consulter chaque soir, dans l’espoir de retrouver ses voleurs.
        </p>

        <BookHeading>La seconde page</BookHeading>
        <p>
          Contre vingt septims, Oren inscrit sans discuter ce que les personnages lui dictent. Il note toutefois leur véritable description sur une seconde page, qu’il a bien l’intention de monnayer. Le temps de s’entendre sur un prix, il la vend à Vaelor le troisième soir, et l’Attention augmente alors de 1.
        </p>
        <p>
          Pip, le garçon de courses de l’auberge (zone 5), connaît cette pratique et prévient les personnages s’ils le traitent bien. Oren accepte de leur céder la page contre quarante septims ou une bonne arme, à condition qu’ils viennent la réclamer avant la réunion du troisième soir.
        </p>
      </BookSection>

      <BookSection title="2. La Lanterne sourde">
        <p>
          Cette auberge de la place du marché accueille la plupart des voyageurs. Son patron, <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, est un ancien soldat qui ne pose aucune question à ses clients.
        </p>

        <BookHeading>L’antiquaire</BookHeading>
        <p>
          Le premier soir, si l’Attention est de 2 ou moins, Vaelor dîne seul dans la salle commune. L’avis de recherche diffusé à la frontière ne lui est pas encore parvenu et, à moins d’avoir lu leurs vrais noms dans le registre, il prend les personnages pour de simples voyageurs. Il les invite à sa table et leur offre à boire. « On m’a volé de vieux papiers, et le voleur est bien incapable de les lire. Si vous entendez quelqu’un demander un traducteur, prévenez-moi. Je saurai vous remercier. »
        </p>
        <p>
          Au fil de la conversation, Vaelor cherche à connaître leurs noms, leur métier et la route qu’ils ont suivie. Jouez cet échange sans jet et comparez les réponses des joueurs avec les déclarations faites à Oren (zone 1). À la première contradiction, Vaelor sourit et prend une note dans son carnet, et l’Attention augmente de 1.
        </p>
        <p>
          Si les personnages déclinent son invitation, Vaelor s’excuse et n’insiste pas. S’ils l’interrogent sur les papiers volés, il parle de lettres de famille et prend congé. À aucun moment il ne donne son nom. Les personnages le reconnaîtront lors de la réunion (scène 8).
        </p>

        <BookHeading>Dénoncer un espion</BookHeading>
        <p>
          Les personnages peuvent accuser publiquement l’antiquaire, ou un autre homme du Thalmor, d’être un espion. À Haltevoie, la garde arrête l’accusateur, et ses compagnons doivent présenter des excuses et payer pour obtenir sa libération.
        </p>
        <p>
          À Sentinelle, la foule chasse l’espion hors des murs, mais tout le quartier a vu les personnages et l’Attention augmente de 2. La nuit suivante, deux soldats du Thalmor en civil les attaquent en représailles. Si l’espion était Vaelor, il revient par la mer avant la réunion, vêtu d’un autre manteau.
        </p>

        <BookHeading>Les traces de pas</BookHeading>
        <p>
          Au matin, Bren nettoie des empreintes mouillées. Elles partent de la porte de derrière, qu’il avait pourtant verrouillée, et s’arrêtent au pied de l’escalier. Si les personnages le surprennent, il s’empresse d’essuyer les dernières. « C’est rien. Le toit fuit. »
        </p>
        <p>
          Ces empreintes sont celles de Kesta Rook, une voleuse cachée dans un réduit sous les marches. Chaque nuit, elle fouille les bagages des clients pour le compte du Thalmor, et une broche magique efface son visage de la mémoire de ceux qui la croisent. Si un personnage monte la garde, elle ne quitte pas sa cachette et le plancher est sec au matin. Bren le remarque, et c’est ce qui le décidera à demander l’aide du groupe. Les personnages rencontreront Kesta au scénario 5.
        </p>

        <RuleBox title="Le boulanger de la Grande Rue" label="Événement étrange">
          <p>
            Le premier jour, les personnages passent devant une boulangerie au coin de la Grande Rue et peuvent y acheter du pain chaud. Le lendemain, un barbier occupe la boutique. Il affirme l’avoir héritée de son père, barbier lui aussi, et tous les voisins le confirment. Les pièces qu’il rend sont couvertes de farine.
          </p>
          <p>
            Le Numidium est à l’origine de ce changement. Chacun de ses essais laisse apparaître un fragment d’une autre histoire du monde, dans laquelle cette boulangerie existe. N’en donnez aucune explication aux joueurs avant le scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="3. La boutique de Lysa">
        <p>
          À l’ouest du marché, <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj>, une petite Bretonne rousse aux doigts chargés de bagues, tient un commerce de vaisselle qui dissimule une activité de receleuse. Contre une pièce, elle laisse les clients poursuivis s’enfuir par une porte cachée derrière un rideau.
        </p>
        <p>
          Lysa achète tout objet à la moitié de sa valeur, sans s’informer de sa provenance, et donne ainsi quinze septims pour une bonne arme. « Je t’en donne la moitié, mon cœur, et je n’ai rien vu. » Un marchand honnête en offre le juste prix, mais exige une signature sur un reçu. Vaelor consulte ces reçus, et l’Attention augmente de 1.
        </p>

        <BookHeading>Les descriptions de Lysa</BookHeading>
        <p>
          Lysa retient tous les visages et vend des descriptions à Vaelor. Lorsque l’Attention atteint 3, c’est elle qui a renseigné l’espion sur le groupe. La libraire Nahla (zone 5) connaît ce trafic et en vend le secret pour vingt septims.
        </p>
        <p>
          Une fois au courant, les personnages peuvent payer dix septims à Lysa pour qu’elle fournisse à Vaelor une fausse description. L’espion lui fait peur, et elle accepte volontiers de le tromper. L’Attention diminue de 1, ce qui compte comme la correction d’un registre ou d’une description.
        </p>
      </BookSection>

      <BookSection title="4. Le dispensaire de Mara">
        <p>
          Ce dispensaire adossé au rempart est consacré à Mara, la déesse de la compassion. <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, qui le dirige, soigne une Blessure par nuit, sans jet. Elle héberge sans leur demander leur nom ceux qui portent l’eau et changent les draps. Elle peut aussi cacher une personne recherchée, mais une seule, faute de place. Si on lui demande pourquoi elle prend ce risque, elle évoque sa mère, qui soignait les blessés des deux camps pendant la guerre.
        </p>
        <p>
          À partir du deuxième jour, Maren prend à part un personnage venu au dispensaire pour le mettre en garde. « Un antiquaire haut-elfe est passé. Il voulait savoir si j’avais soigné des brûlures, ces temps-ci. En quoi ça regarde un antiquaire ? » Vaelor cherche en effet les rescapés de l’incendie du fort. Maren lui a donné les noms de trois patients morts l’hiver précédent, mais il finira par découvrir leurs tombes.
        </p>
      </BookSection>

      <BookSection title="5. La librairie de Nahla">
        <p>
          Les personnages connaissent le nom du contact, mais celui-ci refuse les visites. Les lettres d’Ammar ont cessé brusquement, et le contact craint que son ami ne l’ait dénoncé, bien qu’Ammar n’ait livré personne. Il ne quitte presque plus son logement, situé au-dessus de son lieu de travail, et traite ses affaires par courrier. Aux archives de Haltevoie comme au comptoir de Sentinelle, on répond aux visiteurs qu’il est en voyage pour une durée inconnue. Un rideau bouge pourtant au premier étage.
        </p>
        <p>
          Si les personnages commencent leurs recherches dès le premier jour, Pip les aborde le soir et Nahla les reçoit le lendemain matin.
        </p>

        <BookHeading>Pip</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj>, treize ans, est le garçon de courses de la Lanterne sourde. Il a entendu le groupe interroger les habitants et sait que le contact n’a pas quitté la ville. « En voyage ? Hier encore, on m’a fait livrer un pâté là-haut. » Il conseille aux personnages de s’adresser à la libraire Nahla et propose de lui porter un message pour deux septims, ou trois si l’affaire est urgente.
        </p>
        <p>
          Pip lit toutes les lettres qu’on lui confie, y compris celles du groupe, et l’admet volontiers si on lui pose la question. Des inconnus le paient aussi pour surveiller les clients de l’auberge, mais il ne leur a raconté jusqu’ici que des mensonges.
        </p>

        <BookHeading>Aborder le contact dans la rue</BookHeading>
        <p>
          Les personnages peuvent aussi guetter le contact devant son lieu de travail, jusqu’à ce qu’il sorte prendre l’air, et lui montrer leur moitié de bâton en os. Il la reconnaît et la couvre aussitôt de la main. « Pas ici. Demain soir, chez Nahla, la libraire. » Puis il s’éloigne en hâte. S’ils l’abordent le deuxième jour, le rendez-vous est pour le soir même. Le groupe n’a alors plus besoin de Pip, et le contact tiendra parole (scène 7).
        </p>

        <BookHeading>Le marché de Nahla</BookHeading>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> tient une minuscule librairie au nord-ouest du marché et organise des rencontres discrètes dans son arrière-boutique. Elle propose de faire venir le contact le soir même, en échange d’un service.
        </p>
        <p>
          Elle a prêté un vieux relevé de mines à <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie d’un traducteur, et voudrait que le groupe le lui rapporte. « Le Thalmor est venu me le réclamer hier. J’ai juré que je ne l’avais jamais eu, et mon nom est écrit en première page. » Elle ne peut pas s’en charger elle-même, car un homme surveille la jeune femme et tout le quartier connaît la libraire.
        </p>
        <p>
          Les personnages peuvent aussi verser vingt septims à la place de ce service. Nahla envoie alors un porteur chercher le livre, et Sera, restée sans protection, est enlevée la nuit suivante (voir la zone 6).
        </p>
      </BookSection>

      <BookSection title="6. La rue de Sera">
        <p>
          Sera se tient au coin de sa rue, un peu au nord du marché, et n’ose plus avancer. Elle a vingt ans et habite à vingt pas de là, chez son maître Théodric Marelle, l’un des derniers traducteurs de la langue des Dwemers. Le Thalmor contraint le vieil homme à travailler pour lui et fait suivre son apprentie afin de s’assurer de son obéissance.
        </p>
        <p>
          Le surveillant de Sera, un soldat du Thalmor en civil, est posté à trente pas d’elle, devant l’étal du poissonnier. Il y examine le même poisson depuis une demi-heure.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="sera" />
        <p>
          Sera sort le livre de son sac et le remet aux personnages sans difficulté. « Ne vous retournez pas. L’homme devant le poissonnier, il me suit depuis ce matin. Vous ne connaîtriez pas un endroit où je pourrais dormir ? » Maren (zone 4) peut l’accueillir. Sans aide, Sera est enlevée avant l’aube et sert d’otage contre son maître.
        </p>

        <BookHeading>Protéger Sera</BookHeading>
        <p>
          Conduire Sera au dispensaire sans être suivi demande un jet de groupe de Furtivité DD 12, avec un bonus de +2 si les personnages trouvent une bonne ruse pour retenir le surveillant. En cas d’échec, la jeune femme est en sécurité, mais l’homme peut décrire ceux qui l’ont aidée et l’Attention augmente de 1.
        </p>
        <p>
          Les personnages peuvent aussi attirer le surveillant dans la ruelle voisine et le mettre hors d’état de nuire. Il se bat seul. Vaincu, il avoue que Vaelor le paie pour suivre Sera et ne sait rien de plus. Le chemin du dispensaire est libre, mais on remarque la disparition de l’homme dans la soirée et l’Attention augmente de 1.
        </p>
        <p>
          Une fois à l’abri, Sera révèle le contenu d’un billet que le Thalmor a adressé à son maître. Le lendemain soir, Marelle doit traduire un texte devant plusieurs Hauts-Elfes, chez lui à Haltevoie ou à l’entrepôt des Trois Jarres à Sentinelle. Sera connaît les lieux et en dessine le plan, ce qui donne un bonus de +2 au premier jet du groupe pendant la réunion (scène 8).
        </p>

        <BookHeading>Abandonner Sera</BookHeading>
        <p>
          Si les personnages repartent avec le livre sans aider la jeune femme, Nahla respecte sa promesse. Le lendemain matin, Pip vient leur annoncer l’enlèvement de Sera et ne réclame aucun paiement. Les personnages auront une occasion de la délivrer après la réunion (scène 9).
        </p>
      </BookSection>

      <BookSection title="7. Le rendez-vous">
        <p>
          Le deuxième soir, Nahla ferme sa boutique et conduit le groupe dans l’arrière-boutique, ou dans la cave si l’Attention est de 3 ou plus. Le contact s’est assis près de la sortie sans retirer son manteau. « Qui vous envoie ? » Si les personnages ne pensent pas à montrer le bâton en os, il finit par leur demander si leur ami ne leur a rien donné pour lui. Il réunit alors les deux moitiés, qui s’emboîtent parfaitement.
        </p>
        <p>
          Le contact s’inquiète d’abord du sort d’Ammar. Selon l’issue des scénarios précédents, les personnages peuvent le rassurer ou lui apprendre que son ami est prisonnier. Il aperçoit ensuite le cachet aux trois plumes, l’emblème secret du Thalmor, sur le dossier, la copie de S’rifa ou l’avis de recherche. Il se lève et va verrouiller la porte. Si Ammar a conseillé les personnages au scénario 3, ils comprennent à ce geste que le contact n’est pas surveillé et peut parler librement.
        </p>

        <BookHeading>À Haltevoie : Celinne Fairmont</BookHeading>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est une archiviste aux cheveux blancs, posée et pointilleuse, qui corrige volontiers les fautes de ses interlocuteurs. Elle a signé l’ordre qui réservait neuf rayons d’ouvrages au Thalmor et en éprouve de la honte. Elle craint de perdre son poste, mais veut comprendre pourquoi on lui confisque ses livres.
        </p>

        <BookHeading>À Sentinelle : Salim Jarin</BookHeading>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un négociant du port, corpulent et chaleureux, père de trois filles. Il loue son entrepôt des Trois Jarres à une maison de commerce dont le cachet porte trois plumes. Il sait depuis des mois que cette maison n’existe pas, mais il continue de percevoir le loyer. Sur la liste d’achats, il reconnaît des livraisons passées par son quai. « Des chaudrons ! On m’avait juré que c’étaient des chaudrons ! » Il a signé lui-même les reçus de ces pièces de machines, et il redoute d’être pendu.
        </p>

        <BookHeading>Gagner sa confiance</BookHeading>
        <p>
          Un personnage peut rassurer le contact en réussissant un jet de Discours ou de Savoir DD 13, avec un bonus de +2 grâce au bâton d’Ammar. Le contact partage alors tout ce qu’il comprend. En cas d’échec, il fournit les mêmes explications, mais exige en gage une belle arme ou une feuille du dossier, qu’il rendra après la réunion.
        </p>

        <RuleBox title="Les explications du contact" label="Document">
          <p>
            <strong>La liste d’achats.</strong> Elle mentionne des rotules, des tuyaux de cuivre et des joints de la taille d’une roue de chariot. Le contact en déduit que le Thalmor assemble une machine gigantesque près d’Alinor, la capitale des Hauts-Elfes, mais ignore laquelle.
          </p>
          <p>
            <strong>La carte.</strong> L’Airain creux se trouve dans la montagne, à deux jours de marche. Le sentier qui y mène part de la borne numéro sept, une ancienne pierre de route dont plus personne ne connaît l’emplacement. Si Nahla a récupéré son relevé de mines, elle le déplie sur la table. Il indique des dizaines de bornes, mais aucun numéro.
          </p>
          <p>
            <strong>L’ordre.</strong> Il commande de réduire au silence tous ceux qui ont lu les comptes et porte la signature de Vaelion Sul, un archimage haut-elfe qui est l’adversaire principal de la campagne. Le contact vient de les lire à son tour et comprend qu’il est désormais visé. « Combien de personnes sont au courant ? »
          </p>
          <p>
            Si une partie des documents manque, le contact s’appuie sur ses propres connaissances et sur les souvenirs de S’rifa ou d’Ammar, que les personnages lui rapportent. Cela suffit pour trouver la ruine. Seuls les originaux auront toutefois une valeur de preuve devant un tribunal ou un conseiller de l’Empire.
          </p>
        </RuleBox>

        <BookHeading>L’annonce de la réunion</BookHeading>
        <p>
          Le contact révèle enfin qu’une réunion du Thalmor doit se tenir le lendemain soir, une heure après le coucher du soleil. Il l’a appris par un ordre arrivé avec son courrier. À Haltevoie, Celinne doit faire livrer chez Marelle trois livres sur les Dwemers et quatre chaises. À Sentinelle, Salim doit allumer les lampes des Trois Jarres et renvoyer son gardien, et le billet réclame lui aussi quatre chaises. Quatre personnes sont donc attendues.
        </p>
        <p>
          Le contact est trop connu du Thalmor pour s’y rendre et espère que les personnages se proposeront. S’ils n’en font rien, Nahla leur demande leur prix. À ceux qui objectent qu’ils sont eux aussi recherchés, le contact a une réponse toute prête. « Ils vous cherchent dans les auberges. Ils n’iront pas fouiller l’endroit où ils se réunissent. »
        </p>

        <BookHeading>Mettre le dossier à l’abri</BookHeading>
        <p>
          Avant de se séparer, le contact propose de mettre les documents en sûreté, au cas où les personnages seraient fouillés. S’ils acceptent, ils gagnent un allié qui viendra les aider en cas d’arrestation (scène 10). S’ils refusent, le contact est vexé. Il continue de les renseigner, mais n’interviendra pas en leur faveur.
        </p>
        <p>
          À Haltevoie, Celinne copie le dossier. Le groupe garde les feuilles et l’archiviste conserve le double chez elle, où le Thalmor pourrait le découvrir. À Sentinelle, Salim cache le dossier dans un chargement de sel jusqu’au départ du groupe pour la ruine.
        </p>
      </BookSection>

      <BookSection title="8. La réunion secrète">
        <p>
          Les personnages disposent de la troisième journée pour se préparer. Ils peuvent observer les lieux sans jet, acheter des cordes ou emprunter des tabliers de porteur. Montrez aux joueurs le plan qui leur est destiné. Marelle est accompagné en permanence d’un soldat, et personne ne peut lui parler avant la réunion sans donner l’alerte.
        </p>
        <p>
          Le soir venu, deux soldats en civil gardent la porte de la rue et ne surveillent aucun autre accès. Demandez à chaque joueur où se poste son personnage. Rejoindre une cachette ne demande aucun jet, et chacune permet de voir et d’entendre ce qui se passe dans la pièce. Si plusieurs personnages partagent la même ouverture, déterminez qui regarde et qui écoute.
        </p>

        <BookHeading>À Haltevoie : l’appartement de Marelle</BookHeading>
        <p>
          Le traducteur habite au troisième étage d’une maison de la rue des Relieurs. Un escalier de service, dont la sixième marche grince, monte jusqu’à son palier, et la serrure de la porte est assez large pour qu’on puisse y coller l’œil. De l’autre côté de la rue, un balcon fait face à la fenêtre, restée entrouverte. Le grenier, accessible par les toits, offre une troisième cachette : le long de la cheminée, une lame de plancher disjointe laisse passer la lumière et les voix.
        </p>
        <p>
          La chambre voisine est inoccupée et communique avec la grande pièce. Sa porte sur le palier est verrouillée.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="marelle" />

        <BookHeading>À Sentinelle : l’entrepôt des Trois Jarres</BookHeading>
        <p>
          La réunion se tient dans le bureau, au fond de l’entrepôt, du côté du quai. Des porteurs terminent leur journée dans la grande salle. Un personnage déguisé en porteur entre avec eux sans être inquiété et peut passer plusieurs fois devant la porte entrouverte du bureau. Dans la même salle, une trappe à marchandises donne accès au sous-sol, d’où l’on peut ramper jusque sous le plancher mal joint de la pièce. Sur le toit, une tour à vent, qui sert à aérer le bâtiment, s’ouvre presque au-dessus de la table.
        </p>
        <p>
          La réserve voisine est inoccupée et communique avec le bureau. Ses portes sur le quai et sur la grande salle sont verrouillées.
        </p>
        <Plan id="act-ii/city-of-paper-and-quiet-knives" cle="jarres" />

        <BookHeading>Les participants</BookHeading>
        <p>Lorsque les personnages sont en place, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Une lampe éclaire une table entourée de quatre chaises. Un grand Haut-Elfe aux cheveux blancs rassemble des papiers en une pile parfaitement droite. En face de lui, un vieil homme en sueur est penché sur un livre ouvert, près d’un verre d’eau encore plein. Sur la chaise voisine, un soldat barbu, un foulard noué au cou, fait tourner à son doigt une grosse bague neuve.
          </p>
          <p>
            La quatrième chaise est vide. Un jeune elfe en long manteau brun se tient debout près de la porte, un carnet à la main. « Voilà deux semaines que vous les cherchez, Vaelor », dit l’elfe aux cheveux blancs sans lever les yeux.
          </p>
        </ALire>
        <p>
          Les personnages qui ont rencontré l’antiquaire à l’auberge le reconnaissent et apprennent son nom s’ils l’ignoraient encore. L’elfe aux cheveux blancs est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>, qui dirige la réunion et fournit le chantier d’Alinor en pièces et en savants. Le vieil homme est Marelle. Le soldat est le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj>, un mercenaire que les personnages retrouveront au scénario 7. Décrivez avec soin son foulard et sa bague, ornée des trois plumes.
        </p>

        <BookHeading>La conversation</BookHeading>
        <p>
          Les échanges suivants s’entendent sans jet. Entre chacun d’eux, laissez les personnages se concerter, changer de cachette ou s’en aller.
        </p>
        <p>
          <strong>Vaelor et les fugitifs.</strong> Vaelor ne s’inquiète pas. Les voleurs sont déjà en ville ou vont y venir, puisqu’ils ne peuvent pas lire les documents. « Et qui va les lire pour eux ? » demande Syllandil. « Je ne sais pas encore. Ils me conduiront à lui. » Le contact est donc en danger par la faute du groupe.
        </p>
        <p>
          <strong>Marelle et Sera.</strong> Syllandil fait remarquer au traducteur qu’il n’a pas touché à son verre. Marelle ne l’écoute pas. « Est-ce que vos hommes ont vu mon apprentie ? Elle n’est pas rentrée. » Si les personnages ont caché Sera, Syllandil ignore où elle se trouve et promet de se renseigner en jetant un regard à Vaelor. Dans le cas contraire, il se lève et pose la main sur l’épaule du vieil homme. « Vous la reverrez quand la traduction sera terminée. »
        </p>
        <p>
          <strong>Cassian et l’expédition.</strong> Cassian veut savoir ce que ses hommes devront rapporter de l’Airain creux. « Des objets dwemers, répond Syllandil. Vous aurez la liste le jour du départ. » Il ajoute que trois bergers du col ont été envoyés en éclaireurs une semaine plus tôt et que les mercenaires suivront leurs traces. « Et qu’est-ce qu’ils ont trouvé, vos bergers ? » demande Cassian. Vaelor reconnaît qu’ils n’ont donné aucune nouvelle.
        </p>

        <BookHeading>Trois renseignements supplémentaires</BookHeading>
        <p>
          Prévenez les joueurs que leurs personnages connaissent désormais l’essentiel : des mercenaires vont piller l’Airain creux. S’ils choisissent de rester, trois renseignements sont encore à leur portée. Chaque personnage ne peut faire qu’une seule tentative. Après chacune d’elles, annoncez la valeur de l’Attention et demandez au groupe s’il souhaite continuer. Si elle atteint 6, la réunion prend fin et vous passez à la scène 9.
        </p>
        <p>
          <strong>La date du départ.</strong> Cassian la demande à voix basse, et il faut s’approcher pour l’entendre en réussissant un jet de Furtivité DD 12. L’expédition partira dans huit jours, et ses éclaireurs dans quatre. En cas d’échec, Vaelor tourne la tête et le personnage doit reculer. Le contact découvrira la date par ses propres moyens, mais y consacrera une journée, ce qui réduira l’avance du groupe au scénario 5.
        </p>
        <p>
          <strong>La traduction de Marelle.</strong> Un personnage qui réussit un jet de Perception DD 12 suit la lecture du vieil homme. Le texte décrit la ruine, dont la grande porte est condamnée, et précise qu’on y entre par « le grand puits ». Le groupe pourra emporter des cordes et bénéficiera d’un bonus de +2 à la descente au scénario 6. En cas d’échec, le personnage ne saisit que le mot « puits » et n’obtient aucun bonus.
        </p>
        <p>
          <strong>La feuille posée près de la lampe.</strong> Un personnage peut crocheter la serrure de la pièce voisine, avec un jet de Crochetage DD 13, et lire la feuille par l’entrebâillement de la porte qui communique avec la réunion. Il peut aussi détourner les regards par un sort, avec un jet d’Illusion DD 15, le temps de s’approcher de la table. Il s’agit d’une liste de paiements qui mentionne la Lanterne sourde, une somme et trois dates. Quelqu’un renseigne donc le Thalmor depuis l’auberge, et le groupe bénéficiera d’un bonus de +2 à son enquête du scénario 5. En cas d’échec, un bruit alerte les quatre participants et le personnage se retire sans avoir rien lu.
        </p>

        <BookHeading>Interrompre la réunion</BookHeading>
        <p>
          Si les personnages envisagent d’attaquer, avertissez les joueurs que le bruit alertera toute la rue. Les deux soldats accourent au premier cri. Vaelor combat jusqu’à sa première perte de Santé, puis Syllandil remplit la pièce de fumée et s’enfuit avec lui. Cassian, qui n’a pas été payé pour se battre, s’en va. Marelle, réfugié sous la table, livre au groupe les trois renseignements supplémentaires. L’Attention augmente de 2.
        </p>
        <p>
          À Sentinelle, les personnages peuvent aussi ameuter la foule contre le Thalmor. Les quatre participants s’enfuient par le quai avant d’avoir rien révélé d’utile, et l’Attention augmente de 2. La foule incendie les Trois Jarres. Salim, ruiné, se réfugie dans la cave de Nahla.
        </p>

        <BookHeading>Si les personnages ne viennent pas</BookHeading>
        <p>
          Le contact apprend l’existence de l’expédition par un porteur, puis passe une journée supplémentaire à en découvrir la date. Les deux autres renseignements sont perdus.
        </p>

        <BookHeading>Le secret de Syllandil</BookHeading>
        <p>
          Les joueurs peuvent s’étonner que le Thalmor se cache à Haltevoie, où la loi le protège. Vaelion Sul construit sa machine à l’insu d’une partie du Thalmor, et Syllandil se méfie des justiciers de la ville, les représentants officiels de la faction, autant que des personnages.
        </p>
      </BookSection>

      <BookSection title="9. Après la réunion">
        <p>
          Vaelor sort le premier et rejoint Oren au coin de la rue. Si le greffier possède encore une seconde page sur les personnages (zone 1), il la lui vend et l’Attention augmente de 1. La valeur de l’Attention détermine ensuite ce qui attend le groupe.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>2 points ou moins.</strong> Les participants s’en vont un par un, et les personnages quittent les lieux sans être inquiétés.</li>
          <li><strong>De 3 à 5 points.</strong> Vaelor, qui dispose d’une description du groupe, a posté un homme sous un porche. Le guetteur laisse sortir les personnages, puis lève sa lanterne et donne l’alerte d’un coup de sifflet.</li>
          <li><strong>6 points.</strong> Une troupe entière attend les personnages. Passez à la scène 10.</li>
        </ul>

        <BookHeading>La poursuite</BookHeading>
        <p>
          Les personnages repérés peuvent semer leurs poursuivants dans les ruelles en réussissant un jet de groupe d’Athlétisme ou de Furtivité DD 12. Ils se fondent alors dans le marché. En cas d’échec, Vaelor lui-même les rattrape. S’ils jettent un sac dans ses jambes, ils le ralentissent assez pour s’échapper et l’Attention ne change pas. S’ils refusent d’abandonner leurs affaires, ils lui échappent de justesse, mais Vaelor a nettement distingué l’un de leurs visages et l’Attention augmente de 1. S’ils font face et le blessent, il s’enfuit aussitôt.
        </p>
        <p>
          Au dernier carrefour, Vaelor rappelle ses hommes. Un personnage caché à proximité l’entend donner ses ordres. « Demain, trouvez-moi leur auberge. Et surtout leurs amis. »
        </p>

        <BookHeading>Suivre un participant</BookHeading>
        <p>
          Suivre l’un des participants demande un jet de Furtivité DD 13. Syllandil passe à la salle où il interroge ses prisonniers, décrite dans « Délivrer Sera », y dépose ses papiers et repart se coucher. Vaelor disparaît après avoir fait trois fois le tour du marché, et Cassian va boire une bière avant de dormir.
        </p>

        <BookHeading>Parler à Marelle</BookHeading>
        <p>
          Syllandil parti avec ses soldats, Marelle se retrouve seul, dans son appartement à Haltevoie, ou le long du quai à Sentinelle. Il prend d’abord les personnages pour des envoyés du Thalmor. « J’ai tout traduit, je vous le jure ! Où est Sera ? »
        </p>
        <p>
          Si les personnages ont mis Sera à l’abri, Marelle fond en larmes. « Non, ne me dites pas où elle est. Ils finiraient par me le faire dire. » Pour les remercier, il leur indique l’entrée par le grand puits, avec le même bonus de +2 à la descente. S’ils connaissent déjà cette information, il leur donne un renseignement qu’ils ont manqué pendant la réunion.
        </p>
        <p>
          Marelle refuse de se cacher à son tour, car le Thalmor s’en prendrait à d’autres pour le retrouver. Il continuera son travail en le ralentissant autant que possible.
        </p>

        <BookHeading>Délivrer Sera</BookHeading>
        <p>
          Si Sera a été enlevée, Marelle a reconnu son châle sur le bras d’un des soldats, à la fin de la réunion, et a suivi cet homme de loin. Il conduit les personnages à la salle d’interrogatoire de Syllandil, un bureau voisin des archives à Haltevoie, ou la cale d’un navire à Sentinelle. L’inquisiteur est déjà reparti, et la jeune femme est enfermée à l’intérieur.
        </p>
        <p>
          Deux soldats en civil gardent l’entrée. Les personnages peuvent les contourner en réussissant un jet de groupe de Furtivité DD 12, ou les combattre, ce qui augmente l’Attention de 1. Une fois libre, Sera se réfugie chez Maren, et Marelle révèle au groupe l’entrée par le grand puits.
        </p>
        <p>
          Si les personnages refusent d’intervenir, Syllandil garde Sera jusqu’au départ de l’expédition, puis la renvoie chez son maître. Ni l’un ni l’autre n’acceptent plus de parler au groupe.
        </p>
      </BookSection>

      <BookSection title="10. L’arrestation">
        <p>
          Jouez cette scène dès que l’Attention atteint 6. À Haltevoie, un capitaine de la garde présente aux personnages une convocation officielle et les prie de le suivre jusqu’à un bureau voisin des archives. À Sentinelle, des hommes leur enfilent un sac sur la tête et les emmènent dans la cale d’un navire. Dans les deux cas, on leur retire leurs armes et leurs bagages.
        </p>
        <p>
          Les personnages qui résistent affrontent quatre gardes de la ville à Haltevoie, ou quatre soldats du Thalmor en civil à Sentinelle. S’ils gagnent ou s’enfuient, ils passent la nuit dans la cave de Nahla, où Pip les conduit s’ils ne la connaissent pas encore, et l’Attention redescend à 4 au lieu de 3. S’ils sont vaincus, ils reprennent connaissance devant Syllandil.
        </p>
        <ALire>
          <p>
            Un grand Haut-Elfe aux cheveux blancs écrit à la lueur d’une lampe. D’un geste, il vous invite à vous asseoir, puis termine sa phrase. Vos armes sont alignées contre le mur, par ordre de taille. Le registre de la porte du sud est posé à sa droite.
          </p>
          <p>
            Il corrige une faute d’orthographe dans le rapport du garde, sèche l’encre et lève les yeux. « On nous a volé un dossier. Je sais que vous l’avez lu, et je ne vous le reproche pas. Qui d’autre l’a lu ? »
          </p>
        </ALire>

        <BookHeading>L’interrogatoire</BookHeading>
        <p>
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> est chargé de faire taire tous les lecteurs du dossier, et il lui en faut d’abord la liste complète. Il a donc l’intention de relâcher les personnages afin de les faire suivre jusqu’à leurs complices. Annoncez aux joueurs que leurs personnages sortiront vivants de cette scène, sans leur en donner la raison.
        </p>
        <p>
          L’inquisiteur répète calmement sa question. Si personne ne répond, il annonce qu’il va interroger la personne qui a logé le groupe et envoie chercher Bren, ou Maren si les personnages dormaient au dispensaire. Ils entendent bientôt Syllandil poser la même question à leur hôte, de l’autre côté de la cloison. Demandez alors aux joueurs comment réagissent leurs personnages.
        </p>
        <p>
          Si les personnages l’interrogent sur la machine d’Alinor, Syllandil pose sa plume. « Je vous déconseille de poser cette question. Moi, je ne la pose plus. » Il ignore à quoi sert la machine et craint de l’apprendre.
        </p>
        <p>
          Syllandil confisque toutes les feuilles trouvées sur les personnages. Il ne pense pas à fouiller le chargement de sel de Salim. La perte de la carte n’empêche pas de poursuivre la campagne, car le groupe l’a étudiée pendant ses dix jours de voyage et se souvient de l’emplacement de la ruine.
        </p>

        <BookHeading>Répondre à Syllandil</BookHeading>
        <p>
          <strong>Mentir.</strong> Un personnage peut inventer une histoire, ou donner le nom d’un ennemi ou d’un mort, en réussissant un jet de Discours DD 15. Syllandil libère le groupe et envoie Vaelor sur une fausse piste. En cas d’échec, il libère aussi les personnages, mais il ne les a pas crus et charge Vaelor de les suivre.
        </p>
        <p>
          <strong>Échanger une feuille.</strong> Syllandil accepte de libérer le groupe contre une feuille cachée ailleurs. Il l’envoie chercher et tient parole. Si elle se trouvait dans le sel de Salim, le marchand est compromis et se réfugie chez Nahla.
        </p>
        <p>
          <strong>Dénoncer un ami.</strong> Les personnages sont libérés sur-le-champ, et des soldats partent la nuit même arrêter la personne qu’ils ont nommée. Reportez-vous à « Prévenir l’ami dénoncé ».
        </p>
        <p>
          <strong>Garder le silence.</strong> Si le groupe a accepté de mettre le dossier à l’abri (scène 7), le contact enivre le garde et fait ouvrir la porte avant l’aube, aux personnages comme à leur hôte. Sinon, le groupe doit vaincre les deux soldats du couloir ou attendre le matin. S’il attend, il est relâché en même temps que son hôte, qui a été frappé mais n’a rien avoué, et Vaelor le suit.
        </p>

        <BookHeading>La libération</BookHeading>
        <p>
          Les personnages récupèrent leurs armes à la sortie, et l’Attention redescend à 3. Si Vaelor les suit, il agit seul et avec patience. Le semer demande un jet de Furtivité DD 14. En cas d’échec, il note la première porte à laquelle ils frappent et l’Attention remonte à 4.
        </p>
        <p>
          Si l’arrestation a lieu avant la réunion, libérez le groupe au plus tard dans l’après-midi du troisième jour. S’il n’a pas encore rencontré le contact, Pip l’attend à la sortie et le conduit directement chez Nahla, où la scène 7 se joue sans attendre le soir.
        </p>

        <BookHeading>Prévenir l’ami dénoncé</BookHeading>
        <p>
          La personne dénoncée est le plus souvent le contact, qui habite au-dessus de son lieu de travail, au nord de la ville. Les personnages peuvent devancer les soldats en réussissant un jet de groupe d’Athlétisme DD 12. Le contact se réfugie alors dans la cave de Nahla et continue de les aider. Il ne sait pas qui l’a dénoncé, à moins que les personnages ne le lui avouent.
        </p>
        <p>
          En cas d’échec, ou si le groupe ne tente rien, le contact est arrêté et le double du dossier conservé par Celinne est saisi. Les feuilles confiées à Salim sont sauves, car Nahla les a retirées du sel à temps. La libraire remplace le contact jusqu’au scénario 8.
        </p>
        <p>
          Si les personnages ont dénoncé Nahla ou un autre habitant, Pip l’a prévenu et les soldats trouvent la maison vide.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'À Haltevoie, lors de l’arrestation. Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '1 à 4 selon la scène', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur du dossier.' },
          { nom: 'Espion Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. S’enfuit dès sa première perte de Santé.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Le scénario s’achève chez Nahla, après la réunion, ou le lendemain soir si les personnages ont passé la nuit en prison. La libraire les reçoit dans l’arrière-boutique, ou dans la cave si l’Attention est de 3 ou plus. Si le contact a été arrêté, omettez du texte suivant la phrase qui le concerne.
        </p>
        <ALire>
          <p>
            Nahla ouvre avant que vous n’ayez frappé, surveille la rue et verrouille derrière vous. Il fait chaud, et une soupe à l’oignon fume sur le poêle. Pip dort entre deux piles de vieux papiers, enroulé dans son manteau.
          </p>
          <p>
            Au fond de la pièce, une bougie éclaire une carte des montagnes, déchirée le long des plis, et trois lettres glissées sous un verre. Votre contact, debout, vous compte du regard et se rassoit. Nahla remplit les bols. « Alors, qu’est-ce que vous avez appris ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs raconter la soirée et mettre en commun leurs informations. Le contact leur donne le nom de Syllandil s’ils l’ignorent et leur rend le gage qu’il avait exigé. S’il apprend que Vaelor compte sur le groupe pour le trouver, il prend ses précautions : Celinne décide de dormir chez Nahla, et Salim d’envoyer ses filles chez leur tante dès le lendemain matin.
        </p>
        <p>
          Le contact résume ensuite la situation. Le Thalmor assemble une machine près d’Alinor, et l’Airain creux contient quelque chose qui lui manque. Ses mercenaires partent dans huit jours, ce que le contact ne précise que si le groupe a entendu la date. Les personnages peuvent atteindre la ruine en deux jours, mais ils doivent d’abord localiser la borne sept.
        </p>
        <p>
          Il n’existe plus de liste des bornes en ville. Celle de Haltevoie a été expédiée à Alinor le mois précédent, avec un bon signé de la main de Celinne. À Sentinelle, les caravanes ont cessé d’utiliser ces bornes à l’époque du grand-père de Salim, et la liste a disparu.
        </p>

        <BookHeading>Les trois lettres</BookHeading>
        <p>
          Le contact montre alors les trois lettres, des appels à l’aide auxquels la garde n’a pas donné suite. Deux proviennent du pied de la montagne, tout près de la ruine. La troisième est de Bren, dont les clients sont volés et le courrier ouvert. Le contact est convaincu qu’un de leurs auteurs a croisé les hommes du Thalmor. Il donne rendez-vous au groupe le lendemain à l’aube, avant l’ouverture de la Lanterne sourde.
        </p>
        <p>
          Le scénario 5 commence à ce rendez-vous, ou un jour plus tard si le contact doit d’abord découvrir la date du départ de l’expédition.
        </p>

        <BookHeading>Si le contact a été arrêté</BookHeading>
        <p>
          Nahla prend sa place, résume elle-même la situation et présente les lettres. Si les personnages lui avouent qu’ils ont dénoncé le contact, elle les écoute jusqu’au bout. « Et vous comptez réparer ça quand ? »
        </p>

        <RuleBox title="La disparition des Dwemers" label="Légende">
          <p>
            Si un joueur demande ce que sont devenus les Dwemers, le contact lui rapporte ce que l’on en sait. Ils ont disparu au même instant dans toutes leurs villes, au milieu de leurs occupations, en ne laissant que des vêtements vides encore boutonnés. On n’a retrouvé ni champ de bataille ni cimetière. L’ancien maître du contact y voyait l’échec d’une expérience, mais le contact craint plutôt que l’expérience n’ait réussi.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez la valeur de l’Attention et les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne. L’<strong>Avance</strong> compte les jours qui restent avant le départ des éclaireurs ennemis. Sa règle est présentée au début du scénario 5.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’Attention est de 1 ou plus.', change: 'Le groupe conserve cette valeur au début du scénario suivant.', quand: 'Scénario 5' },
            { fait: 'Le groupe connaît la date du départ.', change: 'Il commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe ignore la date du départ.', change: 'Le contact passe une journée à la découvrir. Le groupe commence avec 3 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe connaît l’entrée par le grand puits.', change: 'Il emporte des cordes et bénéficie d’un bonus de +2 à la descente.', quand: 'Scénario 6' },
            { fait: 'Le groupe a lu la liste de paiements.', change: 'Il bénéficie d’un bonus de +2 à l’enquête sur les vols de l’auberge.', quand: 'Scénario 5' },
            { fait: 'Celinne a copié le dossier.', change: 'Son double aura la même valeur que les originaux devant les dirigeants de l’Empire. Si l’Attention atteint 6 avant le départ du groupe, le Thalmor le découvre chez elle.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Le Thalmor ne peut pas le trouver. Salim le rend au moment du départ, ou Nahla s’il a été arrêté.', quand: 'Scénario 5' },
            { fait: 'Syllandil a saisi des feuilles du dossier.', change: 'Le groupe aura moins de preuves à présenter dans la capitale de l’Empire.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla le remplace et se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire ne peut plus cacher personne d’autre.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentre chez son maître au départ de l’expédition, et tous deux refusent de parler au groupe. Maren peut encore cacher une personne.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
