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
          Ce chapitre présente les objets importants de la campagne, dans l’ordre où les personnages les découvrent. Chaque entrée indique ce qu’est l’objet, où il se trouve et à quoi il sert, puis ce qui se produit si le groupe le perd ou se le fait voler.
        </p>
        <p>
          La plupart de ces objets sont l’œuvre des Dwemers, un peuple d’ingénieurs qui vivait sous les montagnes et qui a disparu en un instant il y a des milliers d’années. Beaucoup de leurs machines fonctionnent encore. Le Thalmor, la faction qui gouverne les Hauts-Elfes, en achète les pièces en secret. Il s’en sert pour reconstruire le Numidium, un géant de métal qu’aucune armée ne peut arrêter.
        </p>
        <p>
          Le géant a pourtant une faiblesse : il s’immobilise à la lumière de Masser, la grande lune rouge. Sur cette lune se trouve une ancienne machine, le Pylône d’Aetherius, qui peut l’arrêter définitivement. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, qui a reconstruit le Numidium, veut lui aussi atteindre le Pylône. Il compte s’en servir pour effacer l’Empire de l’histoire du monde.
        </p>
      </BookSection>

      <BookSection title="Les documents de Fort Brisegrès">
        <p>
          Les quatre objets suivants apparaissent au scénario 1, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>. Les personnages s’y évadent d’une prison impériale que le Thalmor vient de prendre d’assaut.
        </p>

        <BookHeading>Le dossier</BookHeading>
        <p>
          Le dossier est un étui de cuir plat qui contient trois documents volés au Thalmor par <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand. Ammar les a remis à l’Empire en espérant un scandale. Par crainte d’une guerre, l’Empire a étouffé l’affaire et l’a enfermé à Fort Brisegrès avec ses preuves.
        </p>
        <p>
          L’étui est fermé par un cachet de cire qui représente trois plumes d’aigle, l’emblème secret du Thalmor. Dessinez ce symbole pour les joueurs dès sa première apparition, car ils le retrouveront sur un avis de recherche, sur des caisses et sur une bague.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La liste d’achats</strong> recense des centaines de pièces dwemers livrées près d’Alinor, la capitale des Hauts-Elfes.</li>
          <li><strong>La carte</strong> mène à l’Airain creux, la ruine du scénario 6. Elle est couverte de chiffres que seul un érudit peut interpréter.</li>
          <li><strong>L’ordre</strong>, signé par Vaelion Sul, commande de faire taire tous ceux qui ont lu les deux autres documents.</li>
        </ul>
        <p>
          Le dossier se trouve dans la salle des casiers, à l’étage du fort. L’espion <Pnj slug="operative-elyndor">Elyndor</Pnj> vient de mettre la main dessus et, si personne ne l’en empêche, il s’enfuit avec l’étui au plus tard lorsque l’horloge atteint 4 crans.
        </p>
        <p>
          Par la suite, un personnage qui montre le dossier à un interlocuteur que l’affaire inquiète obtient un bonus de +2 à son jet de Discours.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Trois semaines avant l’attaque, la contrebandière <Pnj slug="srifa">S’rifa</Pnj>, qui n’avait pas encore été arrêtée, traversait le fort en pleine nuit avec sa marchandise lorsqu’elle est tombée sur le dossier. Elle a ouvert l’étui et cru y découvrir une carte au trésor. Elle a donc recopié la carte et le symbole des trois plumes, recollé le cachet, puis cousu sa copie dans la doublure de sa veste.
        </p>
        <p>
          Cette copie permet de poursuivre la campagne si le groupe n’a pas le dossier. S’rifa la lui cède au scénario 2 ou 3, contre la promesse d’un service qu’elle réclamera à la capitale. Si les personnages l’ont abandonnée, se sont fâchés avec elle ou refusent cette promesse, la copie passe entre les mains de <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, qui la leur donne au scénario 3. Elle mène à la ruine, mais n’a aucune valeur de preuve.
        </p>
        <p>
          Si le Thalmor récupère le dossier, il remarque que le cachet a été recollé. Il en déduit qu’une copie existe et se met à sa recherche.
        </p>

        <BookHeading>La lettre du conseiller Daro</BookHeading>
        <p>
          Cette lettre est signée de <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, l’un des hommes les plus puissants de la capitale. Il y ordonne de cacher Ammar et de garder le silence, ce qui prouve que l’Empire connaissait l’affaire.
        </p>
        <p>
          La lettre se trouve dans le bureau du <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, le commandant du fort, qui brûle toutes ses autres archives. Varo la confie aux personnages s’ils le convainquent de leur innocence. Ils peuvent aussi la lui voler, mais dans les deux cas ils doivent agir avant que la tour qui abrite le bureau ne s’effondre, à 4 crans.
        </p>
        <p>
          Au scénario 8, Daro tient tant à récupérer sa lettre qu’il signe un accord sans jet en échange. Présentée à la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale à qui le conseiller a dissimulé l’affaire, elle donne un bonus de +2.
        </p>

        <BookHeading>La moitié d’un petit bâton en os</BookHeading>
        <p>
          Les caravaniers utilisent ce signe de reconnaissance. Deux personnes qui se font confiance fendent un bâton en os dans la longueur et en gardent chacune une moitié. Quiconque présente ensuite l’une des moitiés au détenteur de l’autre est accueilli en ami.
        </p>
        <p>
          Ammar cache sa moitié dans sa manche. Si les personnages l’ont conduit sain et sauf jusqu’au village, il la leur remet au scénario 3. Sinon, ils l’obtiennent plus tôt, au scénario 1 ou 2 : Ammar la leur donne avant de mourir, ou la laisse à leur portée lorsqu’ils fuient sans lui ou que les soldats l’emmènent.
        </p>
        <p>
          L’autre moitié appartient au contact que les personnages rencontrent en ville au scénario 4, l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Présenter le bâton donne un bonus de +2 au premier jet de Discours effectué pour convaincre ce contact.
        </p>
        <p>
          Si Ammar survit à la campagne, il réunit les deux moitiés au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Les trésors de l’Airain creux">
        <p>
          Au scénario 6, le groupe explore l’Airain creux, une ruine dwemer dont l’atelier avait été aménagé en vue d’un voyage vers la lune. Il y découvre les trois premiers objets de cette section. Le mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, payé par le Thalmor, l’attend à la sortie de la ruine et tente, au scénario 7, de s’emparer de la tablette et du fragment.
        </p>

        <BookHeading>La tablette</BookHeading>
        <p>
          Cette lourde plaque de métal porte les plans d’un navire volant et la route de Masser. Le personnage qui la transporte sur son dos subit un malus de -2 aux jets d’Athlétisme et de Furtivité. Une feuille, un fusain et une demi-heure suffisent pour la copier, sans jet.
        </p>
        <p>
          Si la tablette est arrachée de travers à son cadre, un coin se brise et une partie de la route est perdue. Au scénario 10, le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> doit calculer cette route, et le DD du jet passe alors à 16. Il en va de même si le groupe ne possède plus de tablette. La campagne peut cependant se poursuivre, car le journal des ingénieurs suffit à construire le navire.
        </p>
        <p>
          Si Vaelion obtient la tablette ou une copie de la route, il sait où se poser sur la lune. Ses gardes et lui agissent alors en premier lors de la bataille du scénario 14.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          Plusieurs constructeurs dwemers ont tenu successivement ce carnet, dont les pages de métal sont reliées par un anneau. Ils y expliquent que le navire vole grâce à l’éthérium, un cristal bleu. La magie ordinaire faiblit à mesure qu’on s’éloigne du monde, alors que la force de l’éthérium reste constante.
        </p>
        <p>
          Une note recommande de partir le soir où les deux lunes n’en font qu’une. Ce phénomène se produit une fois par mois, lorsque la petite lune passe devant la grande, et il détermine la date du départ à l’acte III.
        </p>
        <p>
          Un personnage qui consacre une soirée à l’étude du journal obtient un bonus de +2 à un jet concernant le navire ou le Vide, l’espace noir qui sépare le monde des lunes. Il peut en bénéficier une fois par scénario. Cassian ignore l’existence du journal, et aucun événement de la campagne ne peut en priver le groupe.
        </p>

        <BookHeading>Le fragment</BookHeading>
        <p>
          Le fragment est un éclat d’éthérium bleu de la taille d’un pouce. Il est glacé au toucher et émet une note très grave, que l’on ressent d’abord dans les dents. Il alimentait autrefois toute la ruine, mais il est surtout la clé du Pylône d’Aetherius, que personne ne peut éveiller sans lui.
        </p>
        <p>
          Le fragment ne peut pas faire voler le navire des personnages. Il est assez puissant pour alimenter des machines posées au sol, mais il faut une pierre bien plus grosse pour soulever un vaisseau et ses quinze passagers. Précisez-le aux joueurs s’ils envisagent de l’utiliser ainsi.
        </p>
        <p>
          À proximité d’une machine dwemer éveillée, la note du fragment devient plus aiguë. Son porteur bénéficie donc d’un bonus de +2 aux jets de Perception effectués pour repérer ces machines. Celles-ci entendent également le fragment et attaquent son porteur en premier.
        </p>
        <p>
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, la mage au service de Cassian, perçoit le fragment à moins de dix pas. Une fois au bastion, la forteresse du groupe, il est conservé dans un coffret de plomb.
        </p>
        <p>
          Si le fragment est volé au scénario 7, les personnages peuvent le reprendre la nuit même. S’ils n’y parviennent pas, le Thalmor l’emporte à Anvil, un port de l’Empire, où il s’en sert pour localiser une autre pierre d’éthérium. Le groupe l’y récupère automatiquement au scénario 9.
        </p>

        <BookHeading>Les ordres du capitaine Cassian</BookHeading>
        <p>
          Cassian porte sur lui la lettre de son commanditaire, que les personnages peuvent lui voler ou prendre après un combat. Elle exige la tablette, le fragment et la mort des témoins. Cassian a décidé de désobéir à cette dernière consigne.
        </p>
        <p>
          La lettre est signée V. S. et se termine par la phrase « Le ciel n’attend pas les empires ». Lisez-la distinctement aux joueurs, car Vaelion prononcera ces mots devant toute la ville d’Anvil au scénario 9. À la capitale, la lettre donne un bonus de +2 auprès de la légate Serena ou de l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="Le navire et ses pièces">
        <p>
          À l’acte III, les personnages font construire un navire capable d’atteindre la lune. Ils en possèdent les plans, mais il leur manque encore une pierre assez puissante pour le soulever et trois pièces rares.
        </p>

        <BookHeading>La grosse pierre d’éthérium</BookHeading>
        <p>
          Ce bloc d’éthérium est gros comme une tête et si lourd qu’il faut être deux pour le porter. Installé au centre du navire, il lui permet de voler, et les ouvriers l’appellent « le cœur ». Vaelion l’avait acheté pour son propre vaisseau, mais la douane d’Anvil a saisi la caisse par hasard.
        </p>
        <p>
          Les personnages viennent chercher la pierre au scénario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, au moment où la flotte des Hauts-Elfes attaque la ville pour s’en emparer. Ils repartent avec elle dans tous les cas, mais son état dépend de l’issue de la bataille.
        </p>
        <p>
          La pierre est intacte si les personnages arrêtent les voleurs sur le quai ou coulent leur chaloupe à temps. Si la chaloupe s’éloigne, la tempête la renverse, et des pêcheurs retrouvent une pierre fêlée. Le navire commence alors avec une avarie.
        </p>

        <BookHeading>Les trois pièces du navire</BookHeading>
        <p>
          Au scénario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, les personnages partent chercher les pièces suivantes dans l’ordre de leur choix. Pendant ce temps, un saboteur payé par le Thalmor s’attaque au navire.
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
          Si les personnages renoncent à l’un de ces voyages, quelqu’un d’autre s’en charge et rapporte une pièce endommagée, ce qui compte comme une avarie. Si le Thalmor emporte ne serait-ce qu’une plaque de verre de garde, il l’installe sur le navire de Vaelion, qui peut alors tirer deux fois au scénario 14.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          Depuis deux siècles, l’Empire conservait une coque dwemer dans un hangar du lac Rumare, sans savoir ce qu’elle était. Les plans de l’Airain creux ont permis de l’identifier. Elle a été démontée, transportée au bastion et réparée avec du laiton ancien et du bois neuf pour devenir le navire des personnages.
        </p>
        <p>
          Le pont est étroit et vibre à chaque accélération. Le navire peut transporter une quinzaine de personnes et peu de bagages. Il doit son nom au secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, qui avait un formulaire à remplir.
        </p>
        <p>
          La solidité du navire est mesurée en points de Coque. Il en possède 6 et en perd 1 par avarie. Les sabotages passés inaperçus comptent aussi, et leurs avaries s’appliquent au moment du décollage.
        </p>
        <p>
          Annoncez toujours aux joueurs le nombre de points restants et rappelez-leur qu’il en faut 2 pour revenir. Les règles qui permettent de protéger ces points pendant la traversée figurent au scénario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link>.
        </p>
      </BookSection>

      <BookSection title="Les machines de Masser">
        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          Le Pylône est une colonne de cristal et de métal qui se dresse au centre d’une salle ronde, sous la cendre de Masser. Ses constructeurs sont oubliés depuis des milliers d’années. Les Mananautes, les anciens explorateurs du ciel de l’Empire, le mentionnent dans leurs carnets sous le nom de Clé du Treillis.
        </p>
        <p>
          Les lunes maintiennent le monde dans une seule histoire, comme une amarre retient un bateau à quai. Sans elles, plusieurs histoires existeraient en même temps. Le Pylône commande les lunes. Il peut renforcer ce lien ou rattacher le monde à une autre histoire, et Vaelion en a choisi une où l’Empire n’a jamais existé.
        </p>
        <p>
          Le Numidium n’existe que là où plusieurs histoires se mêlent. Dès qu’il n’en reste qu’une, il ne peut plus bouger. Une légende explique ce lien avec les lunes : le géant devait être animé par le cœur de Lorkhan, un dieu mort dont les lunes seraient les deux moitiés du corps.
        </p>
        <p>
          Les personnages éveillent le Pylône avec le fragment au scénario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, mais le cristal s’épuise en une nuit. Au scénario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, ils doivent donc choisir avant le lever du jour entre les deux solutions suivantes. Exposez-leur clairement les conséquences de chacune.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Détruire le Pylône.</strong> Le Numidium et le fragment sont détruits avec lui. Les lunes se dérèglent, la mer submerge des ports et la magie s’affaiblit dans le monde entier pendant des années.</li>
          <li><strong>Changer son réglage.</strong> Le Pylône démonte le Numidium sans causer de dégâts dans le monde. Le fragment reste dans la colonne, et un volontaire doit occuper le siège de pierre pour le reste de sa vie. Une pilote khajiite nommée Jazhira l’a fait autrefois, et son corps s’y trouve encore.</li>
        </ul>

        <BookHeading>Le navire de Vaelion</BookHeading>
        <p>
          Il y a des milliers d’années, les elfes construisaient des navires volants pour quitter le monde, les Oiseaux du soleil. Vaelion en a découvert un dans une ruine et l’a réparé, mais sous les dorures, le bois est pourri.
        </p>
        <p>
          Sans la grosse pierre d’Anvil, ce navire ne peut pas voler seul. Vaelion doit le porter par sa propre magie et arrive épuisé sur la lune, ce qui donne au groupe une chance de le vaincre.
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
          Le Numidium, aussi appelé Marche-Airain ou le Dieu d’airain, est un géant de métal conçu par les Dwemers, qui ont disparu avant de s’en servir. Tiber Septim, le fondateur de l’Empire actuel, l’a animé à l’aide d’une pierre d’énergie, la Mantella, et a conquis la capitale des Hauts-Elfes en moins d’une heure. Aujourd’hui, les Hauts-Elfes le reconstruisent à leur tour pour l’utiliser contre l’Empire.
        </p>
        <p>
          Lorsque le géant a été détruit, il y a plus de deux siècles, plusieurs versions du monde se sont mêlées, et un morceau de lui est resté dans chacune d’elles. Vaelion a rassemblé ces morceaux et remplacé les parties manquantes par des machines dwemers. Son chantier s’achève au scénario 9, pendant la bataille d’Anvil, et le Numidium se met aussitôt en marche.
        </p>

        <BookHeading>Propriétés</BookHeading>
        <p>
          Comme ses éléments proviennent de mondes différents, le Numidium disparaît et réapparaît sans cesse en marchant. Deux témoins du même passage peuvent en donner des récits contradictoires et pourtant exacts.
        </p>
        <p>
          Le Numidium n’a ni Santé ni Garde, car aucune attaque ne peut l’atteindre. Un personnage qui s’en approche doit réussir un jet de Sang-froid DD 15 à chaque tour. Un personnage qui découvre qu’il a vécu deux versions de la même nuit doit réussir un jet de Sang-froid DD 13. Les règles complètes figurent au scénario 10.
        </p>
        <p>
          Le géant s’immobilise lorsque Masser brille et repart lorsqu’elle se couche. Ne révélez pas ce point faible aux joueurs, qui doivent le découvrir au scénario 10.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan">
          <p>
            Le jeu Morrowind met en scène un autre géant de métal, Akulakhan, une copie inachevée du Numidium cachée sous un volcan, le Mont Écarlate. Le Nérévarine, le héros du jeu, détruit cette copie en l’an 427 de la Troisième Ère. Un texte non officiel l’imagine pourtant aux commandes du géant.
          </p>
          <p>
            Si vos joueurs apprécient ce jeu, vous pouvez faire apparaître Akulakhan et le Nérévarine pendant la bataille du scénario 14. Leur présence s’explique par une Cassure du Dragon, un moment où plusieurs histoires coexistent. Akulakhan percute l’Oiseau du soleil, qui ne tire pas, et l’Espoir de Cyrodiil conserve ses points de Coque. Les personnages doivent toujours affronter Vaelion et s’occuper eux-mêmes du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Objets mineurs">
        <p>
          Le tableau suivant regroupe les objets de moindre importance. Vous pouvez placer les neuf premiers dans n’importe quel lieu que les personnages décident de fouiller. Les cinq derniers proviennent de scènes précises, et leurs effets sont rappelés ici pour référence.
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
