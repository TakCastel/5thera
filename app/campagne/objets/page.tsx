import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Objets et artefacts' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="objets"
        eyebrow="Réservé au maître du jeu"
        title="Objets et artefacts"
        subtitle="Les documents, les trésors et les machines de la campagne, avec leurs propriétés, l’endroit où ils se trouvent et leur rôle dans l’intrigue."
      />

      <BookSection title="Introduction">
        <p>
          Ce chapitre décrit les objets importants de la campagne dans l’ordre où les personnages les découvrent. Chaque entrée indique ce qu’est l’objet, où il se trouve, ce qu’il permet de faire et ce qui se produit si le groupe le perd ou se le fait voler.
        </p>
        <p>
          La plupart de ces objets sont l’œuvre des Dwemers, un peuple d’ingénieurs qui vivait sous les montagnes et qui a disparu en un instant il y a des milliers d’années. Beaucoup de leurs machines fonctionnent encore. Le Thalmor, la faction qui gouverne les Hauts-Elfes, en achète les pièces en secret afin de reconstruire le Numidium, un géant de métal qu’aucune armée ne peut arrêter.
        </p>
        <p>
          Le Numidium s’immobilise lorsqu’il est exposé à la lumière de Masser, la grande lune rouge. Une ancienne machine qui se trouve sur cette lune, le Pylône d’Aetherius, peut l’arrêter définitivement. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, qui a reconstruit le géant, veut lui aussi atteindre le Pylône, mais pour effacer l’Empire de l’histoire du monde.
        </p>
      </BookSection>

      <BookSection title="Les documents de Fort Brisegrès">
        <p>
          Les quatre objets suivants apparaissent au scénario 1, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>, pendant lequel les personnages s’évadent d’une prison impériale attaquée par le Thalmor.
        </p>

        <BookHeading>Le dossier</BookHeading>
        <p>
          Le dossier est un étui de cuir plat qui contient trois documents volés au Thalmor par <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand. Ammar les a remis à l’Empire, qui a étouffé l’affaire par crainte d’une guerre et l’a enfermé à Fort Brisegrès avec ses preuves.
        </p>
        <p>
          L’étui est fermé par un cachet de cire représentant trois plumes autour d’un œil, la marque secrète du chantier du Numidium. Dessinez ce symbole pour les joueurs dès sa première apparition, car il figure ensuite sur un avis de recherche, sur des caisses et sur une bague.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La liste d’achats</strong> recense des centaines de pièces dwemers livrées près d’Alinor, la capitale des Hauts-Elfes.</li>
          <li><strong>La carte</strong> mène à l’Airain creux, la ruine du scénario 6. Elle est couverte de chiffres que seul un érudit peut interpréter.</li>
          <li><strong>L’ordre</strong>, signé par Vaelion Sul, commande de faire taire tous ceux qui ont lu les deux autres documents.</li>
        </ul>
        <p>
          Le dossier se trouve dans la salle des casiers, à l’étage du fort, où l’espion <Pnj slug="operative-elyndor">Elyndor</Pnj> vient de le découvrir. Si personne ne l’en empêche, Elyndor s’enfuit avec lui lorsque l’horloge atteint 4 crans. Par la suite, un personnage qui présente le dossier à un interlocuteur que l’affaire inquiète obtient un bonus de +2 à son jet de Discours.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Trois semaines avant l’attaque du fort, et avant son arrestation, la contrebandière <Pnj slug="srifa">S’rifa</Pnj> a ouvert le dossier en fouillant les affaires des prisonniers. Persuadée d’avoir trouvé une carte au trésor, elle l’a recopiée avec le symbole des trois plumes, a recollé le cachet et a cousu sa copie dans la doublure de sa veste.
        </p>
        <p>
          Cette copie permet de poursuivre la campagne si le groupe n’a pas le dossier. S’rifa la lui remet au scénario 2 ou 3, en échange d’un service qu’elle réclamera à la capitale. Si elle a été abandonnée ou si elle est fâchée contre les personnages, elle l’a vendue au faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, à Puits-Maigre, qui la leur donne au scénario 3. La copie mène à la ruine, mais n’a aucune valeur de preuve.
        </p>
        <p>
          Si le Thalmor récupère le dossier, le cachet recollé lui révèle l’existence de la copie, qu’il cherche alors à retrouver.
        </p>

        <BookHeading>La lettre du conseiller Daro</BookHeading>
        <p>
          Dans cette lettre, <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, l’un des hommes les plus puissants de la capitale, ordonne de cacher Ammar et de garder le silence. Elle prouve que l’Empire connaissait l’affaire. Elle se trouve dans le bureau du <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, le commandant du fort, qui brûle toutes ses autres archives. Varo la confie aux personnages s’ils le convainquent de leur innocence. Ils peuvent aussi la lui voler, tant que la tour qui abrite le bureau ne s’est pas effondrée.
        </p>
        <p>
          Au scénario 8, Daro accepte de signer un accord sans jet pour récupérer sa lettre. Présentée à la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale à qui l’affaire a été dissimulée, elle donne un bonus de +2.
        </p>

        <BookHeading>La moitié d’un petit bâton en os</BookHeading>
        <p>
          Ce signe de reconnaissance est en usage chez les caravaniers. Deux personnes qui se font confiance fendent un bâton en os dans la longueur et en gardent chacune une moitié. Quiconque présente ensuite l’une des moitiés au détenteur de l’autre est accueilli en ami.
        </p>
        <p>
          Ammar cache la sienne dans sa manche. Il la remet au groupe au scénario 3, ou la laisse tomber à son intention si les soldats l’emmènent. L’autre moitié appartient au contact que les personnages rencontrent en ville au scénario 4 : l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. La présenter donne un bonus de +2 au premier jet de Discours effectué pour le convaincre.
        </p>
        <p>
          Si Ammar survit à la campagne, il réunit les deux moitiés au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Les trésors de l’Airain creux">
        <p>
          Au scénario 6, le groupe explore l’Airain creux, une ruine dwemer dont l’atelier avait été aménagé en vue d’un voyage vers la lune. Il y découvre les trois premiers objets de cette section. À la sortie de la ruine, au scénario 7, le mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, payé par le Thalmor, tente de s’emparer de la tablette et du fragment.
        </p>

        <BookHeading>La tablette</BookHeading>
        <p>
          Cette lourde plaque de métal porte les plans d’un navire volant et la route de Masser. Le personnage qui la transporte sur son dos subit un malus de -2 aux jets d’Athlétisme et de Furtivité. Il est possible de la copier avec une feuille et un fusain en une demi-heure, sans jet.
        </p>
        <p>
          Si la tablette est arrachée de travers à son cadre, un coin se brise et une partie de la route est perdue. Le DD du calcul que le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> effectue au scénario 10 passe alors à 16. Il en va de même si le groupe ne possède plus de tablette. Le journal des ingénieurs suffit cependant à construire le navire, et la campagne peut se poursuivre.
        </p>
        <p>
          Si Vaelion obtient la tablette ou une copie de la route, il sait où se poser sur la lune. Ses gardes et lui agissent alors en premier lors de la bataille du scénario 14.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          Ce carnet aux pages de métal reliées par un anneau a été tenu successivement par plusieurs constructeurs dwemers. Il explique que le navire vole grâce à l’éthérium, un cristal bleu dont la force reste constante, alors que la magie ordinaire faiblit à mesure qu’on s’éloigne du monde.
        </p>
        <p>
          Une note recommande de partir le soir où les deux lunes n’en font qu’une. Ce phénomène se produit une fois par mois, lorsque la petite lune passe devant la grande. Il détermine la date du départ à l’acte III.
        </p>
        <p>
          Un personnage qui consacre une soirée à l’étude du journal obtient un bonus de +2 à un jet concernant le navire ou le Vide, l’espace noir qui sépare le monde des lunes. Il peut en bénéficier une fois par scénario. Cassian ignore l’existence du journal, et aucun événement de la campagne ne peut en priver le groupe.
        </p>

        <BookHeading>Le fragment</BookHeading>
        <p>
          Le fragment est un éclat d’éthérium bleu de la taille d’un pouce. Il est glacé au toucher et émet une note très grave, que l’on ressent d’abord dans les dents. Il alimentait autrefois toute la ruine. C’est surtout la clé du Pylône d’Aetherius, que personne ne peut éveiller sans lui.
        </p>
        <p>
          Le fragment ne peut pas faire voler le navire des personnages. Il est assez puissant pour alimenter des machines posées au sol, mais il faut une pierre bien plus grosse pour soulever un vaisseau et ses quinze passagers. Précisez-le aux joueurs s’ils envisagent de l’utiliser ainsi.
        </p>
        <p>
          La note du fragment devient plus aiguë à proximité d’une machine dwemer éveillée, ce qui donne à son porteur un bonus de +2 aux jets de Perception effectués pour repérer ces machines. Celles-ci l’entendent également et attaquent son porteur en premier. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, la mage au service de Cassian, le perçoit à moins de dix pas. Une fois au bastion, la forteresse du groupe, le fragment est conservé dans un coffret de plomb.
        </p>
        <p>
          S’il est volé au scénario 7, les personnages peuvent le reprendre la nuit même. Dans le cas contraire, le Thalmor l’emporte à Anvil, un port de l’Empire, pour localiser une autre pierre d’éthérium. Le groupe l’y récupère automatiquement au scénario 9.
        </p>

        <BookHeading>Les ordres du capitaine Cassian</BookHeading>
        <p>
          Cassian porte sur lui la lettre de son commanditaire. Elle exige la tablette, le fragment et la mort des témoins, une dernière consigne à laquelle il a décidé de désobéir. Les personnages peuvent la lui voler ou la prendre après un combat.
        </p>
        <p>
          La lettre est signée V. S. et se termine par la phrase « Le ciel n’attend pas les empires ». Lisez-la distinctement aux joueurs, car Vaelion la prononce devant toute la ville d’Anvil au scénario 9. À la capitale, la lettre donne un bonus de +2 auprès de la légate Serena ou de l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="Le navire et ses pièces">
        <p>
          À l’acte III, les personnages font construire un navire capable d’atteindre la lune. Ils en possèdent les plans, mais doivent encore trouver une pierre assez puissante pour le soulever et trois pièces rares.
        </p>

        <BookHeading>La grosse pierre d’éthérium</BookHeading>
        <p>
          Ce bloc d’éthérium de la taille d’une tête est assez lourd pour nécessiter deux porteurs. Installé au centre du navire, il lui permet de voler, et les ouvriers l’appellent « le cœur ». Vaelion l’avait acheté pour son propre vaisseau, mais la douane d’Anvil a saisi la caisse par hasard.
        </p>
        <p>
          Les personnages viennent le chercher au scénario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, au moment où la flotte des Hauts-Elfes attaque la ville pour s’en emparer. Le groupe repart avec la pierre dans tous les cas, mais son état dépend de l’issue de la bataille. Elle est intacte si les personnages arrêtent les voleurs sur le quai ou coulent leur chaloupe à temps. Si la chaloupe s’éloigne, la tempête la renverse et des pêcheurs retrouvent une pierre fêlée. Le navire commence alors avec une avarie.
        </p>

        <BookHeading>Les trois pièces du navire</BookHeading>
        <p>
          Au scénario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, les personnages partent chercher les pièces suivantes dans l’ordre de leur choix. En leur absence, un saboteur payé par le Thalmor s’attaque au navire.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Emplacement</th>
                <th>Fonction</th>
                <th>Risque</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Bride d’éthérium</strong></td>
                <td>Vilverin, une ruine elfique proche de la capitale, transformée en dépôt impérial</td>
                <td>Cet anneau dwemer enserre la grosse pierre et l’empêche de chauffer.</td>
                <td>Aucun si le groupe va la chercher lui-même.</td>
              </tr>
              <tr>
                <td><strong>Carte du ciel</strong></td>
                <td>Une bibliothèque hantée, sous la capitale</td>
                <td>Elle permet de s’orienter dans le Vide pendant la traversée.</td>
                <td>Si elle est déchirée au cours d’un combat, le navire est plus difficile à piloter au scénario 12.</td>
              </tr>
              <tr>
                <td><strong>Plaques de verre de garde</strong></td>
                <td>Un abri du Marais noir, que des soldats du Thalmor sont en train de vider</td>
                <td>Ces six plaques de verre magique retiennent l’air autour du pont.</td>
                <td>S’il en manque ou si une seule est fêlée, le navire subit une avarie.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Si les personnages renoncent à l’un de ces voyages, quelqu’un d’autre s’en charge et rapporte une pièce endommagée, ce qui compte comme une avarie. Si le Thalmor emporte ne serait-ce qu’une plaque de verre de garde, elle est installée sur le navire de Vaelion, qui peut alors tirer deux fois au scénario 14.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          Le navire des personnages est construit à partir d’une coque dwemer que l’Empire conservait depuis deux siècles dans un hangar du lac Rumare, sans savoir ce qu’elle était. Les plans de l’Airain creux ont permis de l’identifier. Elle a été démontée, transportée au bastion et réparée avec du laiton ancien et du bois neuf.
        </p>
        <p>
          Le pont est étroit et vibre à chaque accélération. Le navire peut transporter une quinzaine de personnes et peu de bagages. Son nom lui a été donné par le secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, qui devait remplir un formulaire.
        </p>
        <p>
          La solidité du navire est mesurée en points de Coque. Il en possède 6 et en perd 1 par avarie, y compris celles que causent les sabotages passés inaperçus, qui s’appliquent au moment du décollage. Annoncez toujours aux joueurs le nombre de points restants et rappelez-leur qu’il en faut 2 pour revenir. Les règles qui permettent de les protéger pendant la traversée figurent au scénario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link>.
        </p>
      </BookSection>

      <BookSection title="Les machines de Masser">
        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          Le Pylône est une colonne de cristal et de métal qui se dresse au centre d’une salle ronde, sous la cendre de Masser. Ses constructeurs sont oubliés depuis des milliers d’années. Les Mananautes, les anciens explorateurs du ciel de l’Empire, le mentionnent dans leurs carnets sous le nom de Clé du Treillis.
        </p>
        <p>
          Les lunes maintiennent le monde dans une seule histoire, comme une amarre retient un bateau à quai. Sans elles, plusieurs histoires existeraient en même temps. Le Pylône commande les lunes : il peut renforcer ce lien ou rattacher le monde à une autre histoire. Vaelion en a choisi une où l’Empire n’a jamais existé.
        </p>
        <p>
          Le Numidium n’existe que là où plusieurs histoires se mêlent, et il ne peut plus bouger lorsqu’il n’en reste qu’une. Une légende explique ce lien avec les lunes. Le géant devait être animé par le cœur de Lorkhan, un dieu mort dont les lunes seraient les deux moitiés du corps.
        </p>
        <p>
          Les personnages éveillent le Pylône avec le fragment au scénario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>. Le cristal s’épuise en une nuit. Au scénario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, ils doivent donc choisir avant le lever du jour entre les deux solutions suivantes. Exposez-leur clairement les conséquences de chacune.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Détruire le Pylône.</strong> Le Numidium et le fragment sont détruits avec lui. Les lunes se dérèglent, la mer submerge des ports et la magie s’affaiblit dans le monde entier pendant des années.</li>
          <li><strong>Changer son réglage.</strong> Le Pylône démonte le Numidium sans causer de dégâts dans le monde. Le fragment reste dans la colonne, et un volontaire doit occuper le siège de pierre pour le reste de sa vie. Une pilote khajiite nommée Jazhira l’a fait autrefois, et son corps s’y trouve encore.</li>
        </ul>

        <BookHeading>Le navire de Vaelion</BookHeading>
        <p>
          Les Oiseaux du soleil sont des navires volants que les elfes construisaient il y a des milliers d’années pour quitter le monde. Vaelion en a découvert un dans une ruine et l’a réparé. Sous ses dorures, le bois est pourri.
        </p>
        <p>
          Sans la grosse pierre d’Anvil, ce navire ne peut pas voler seul. Vaelion le porte par sa propre magie et arrive épuisé sur la lune, ce qui donne au groupe une chance de le vaincre.
        </p>
        <p>
          Pendant la bataille du scénario 14, le navire tire une fois sur la salle du Pylône, ou deux fois s’il est équipé de verre de garde. L’Espoir de Cyrodiil peut s’interposer et perd alors 2 points de Coque par tir.
        </p>
        <RuleBox label="Canon" title="Les Oiseaux du soleil">
          <p>
            Les Oiseaux du soleil et les Mananautes appartiennent à l’univers des jeux Elder Scrolls. L’existence d’un dernier exemplaire en état de vol est une invention de cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le Numidium">
        <p>
          Le Numidium, aussi appelé Marche-Airain ou le Dieu d’airain, est un géant de métal conçu par les Dwemers, qui ont disparu avant de s’en servir. Tiber Septim, le fondateur de l’Empire actuel, l’a animé à l’aide d’une pierre d’énergie, la Mantella, et a conquis la capitale des Hauts-Elfes en moins d’une heure. Ceux-ci le reconstruisent aujourd’hui pour l’utiliser contre l’Empire.
        </p>
        <p>
          Sa destruction, il y a plus de deux siècles, a mêlé plusieurs versions du monde, et un morceau du géant est resté dans chacune d’elles. Vaelion a rassemblé ces morceaux et remplacé les parties manquantes par des machines dwemers. Son chantier s’achève pendant la bataille d’Anvil, au scénario 9, et le Numidium se met aussitôt en marche.
        </p>

        <BookHeading>Propriétés</BookHeading>
        <p>
          Comme ses éléments proviennent de mondes différents, le Numidium disparaît et réapparaît sans cesse en marchant. Deux témoins qui ont assisté au même passage peuvent en donner des récits contradictoires et pourtant exacts.
        </p>
        <p>
          Le Numidium n’a ni Santé ni Garde, car aucune attaque ne peut l’atteindre. Un personnage qui s’en approche doit réussir un jet de Sang-froid DD 15 à chaque tour. Un personnage qui découvre qu’il a vécu deux versions de la même nuit doit réussir un jet de Sang-froid DD 13. Les règles complètes figurent au scénario 10.
        </p>
        <p>
          Le géant s’immobilise lorsque Masser brille et repart lorsqu’elle se couche. Ne révélez pas ce point faible aux joueurs, qui doivent le découvrir au scénario 10.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan">
          <p>
            Le jeu Morrowind met en scène un autre géant de métal, Akulakhan, une copie inachevée du Numidium cachée sous un volcan, le Mont Écarlate. Le Nérévarine, le héros du jeu, la détruit en l’an 427 de la Troisième Ère. Un texte non officiel l’imagine pourtant aux commandes du géant.
          </p>
          <p>
            Si vos joueurs apprécient ce jeu, vous pouvez faire apparaître Akulakhan et le Nérévarine pendant la bataille du scénario 14. Leur présence s’explique par une Cassure du Dragon, un moment où plusieurs histoires coexistent. Akulakhan percute l’Oiseau du soleil, qui ne tire pas, et l’Espoir de Cyrodiil conserve ses points de Coque. Les personnages doivent toujours affronter Vaelion et s’occuper eux-mêmes du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Objets mineurs">
        <p>
          Le tableau suivant regroupe les objets de moindre importance. Les neuf premiers peuvent être placés dans n’importe quel lieu que les personnages décident de fouiller. Les cinq derniers proviennent de scènes précises, et leurs effets sont rappelés ici pour référence.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Objet</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Potion de soin</td>
                <td>Rend 1d6 points de Santé. La boire demande une action.</td>
              </tr>
              <tr>
                <td>Potion de magie</td>
                <td>Rend 3 points de Magie. La boire demande une action.</td>
              </tr>
              <tr>
                <td>Trousse de bandages (3 usages)</td>
                <td>Donne un bonus de +2 au jet de Survie effectué pour stabiliser un blessé.</td>
              </tr>
              <tr>
                <td>Crochets de qualité</td>
                <td>Un échec à un jet de Crochetage fait perdre du temps, mais ne brise pas l’outil.</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>Donne un bonus de +2 à un jet sur un mécanisme. Versée au sol et enflammée, l’huile brûle pendant un tour et inflige 1d6 dégâts.</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer</td>
                <td>Donne un bonus de +2 à un jet sur un mécanisme dwemer, une seule fois. Le coffret du fermier Odran en contient une au scénario 5.</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Ce cristal très rare, issu des ruines elfiques, rend tous les points de Magie, puis s’éteint.</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>Donne un bonus de +2 aux jets de Discours face à un garde, tant que le nom inscrit sur le document reste crédible. La légate Serena en remet un à ses alliés au scénario 8.</td>
              </tr>
              <tr>
                <td>Bague aux trois plumes</td>
                <td>Permet à son porteur de se faire passer pour un envoyé du Thalmor auprès d’un de ses membres, le temps d’une conversation. Cassian en porte une au scénario 7.</td>
              </tr>
              <tr>
                <td>Avis de recherche</td>
                <td>Récupéré au scénario 3. Son cachet prouve que les faux marchands servent le Thalmor. Il est de nouveau utile au scénario 4.</td>
              </tr>
              <tr>
                <td>Notice de Celinne ou relevé de mines de Nahla</td>
                <td>Donne un bonus de +2 à un jet de Savoir dans l’Airain creux.</td>
              </tr>
              <tr>
                <td>Manches des gardes de Vaelion</td>
                <td>Chacune contient, cousu dans le tissu, un morceau du dessin qui explique comment éveiller le Pylône.</td>
              </tr>
              <tr>
                <td>Carnet de Vaelion</td>
                <td>Révèle au scénario 15 ce qu’il en coûte d’occuper le siège du Pylône, si personne d’autre ne peut l’expliquer.</td>
              </tr>
              <tr>
                <td>Ordre signé d’Olvar</td>
                <td>Signé par le commandant d’Anvil, il donne un bonus de +2 auprès du gardien de Vilverin au scénario 11.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
