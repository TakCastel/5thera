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

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="Introduction">
        <p>
          Dans la cave du bastion, la forteresse des personnages en Cyrodiil, quarante ouvriers restaurent un navire volant construit par les Dwemers. Dans un peu plus de deux semaines, ce navire doit emmener le groupe sur Masser, la grande lune rouge, où se trouve une machine capable d’arrêter le Numidium. Ce géant de métal, lancé par les Hauts-Elfes contre l’Empire, s’immobilise dès que Masser éclaire le ciel. Mais la nouvelle lune approche, et rien ne le retiendra plus lorsque Masser aura disparu du ciel.
        </p>
        <p>
          Il manque trois pièces au navire. Les personnages doivent les rapporter d’une ruine elfique, d’une bibliothèque abandonnée et d’un marais que l’ennemi fouille déjà. Ils choisissent l’ordre de ces expéditions. Chaque fois qu’ils s’absentent, un saboteur endommage le navire, et ils doivent le démasquer avant le départ.
        </p>
        <p>
          Pendant ce temps, une armée du Thalmor, la faction qui gouverne les Hauts-Elfes, cherche le bastion. Chaque journée consacrée à l’enquête ou à secourir des innocents la rapproche. Quoi qu’il arrive, le navire décollera au début du scénario 12. Les décisions du groupe déterminent dans quel état.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le saboteur est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, le contrôleur des pièces, embauché une semaine avant le début du scénario. Ses parents ont vu les Hauts-Elfes incendier la Cité impériale pendant la Grande Guerre, il y a une soixantaine d’années, et lui ont raconté cette nuit pendant toute son enfance. Il est persuadé que l’Empire perdra de nouveau et qu’une reddition rapide sauvera des milliers de vies.
        </p>
        <p>
          Lucan obéit à <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion du Thalmor qui suit les personnages depuis le scénario 4. Si Vaelor est mort, un successeur a repris son nom. Le courrier du chantier arrive avec les livraisons, que Lucan réceptionne. Il ouvre les lettres, les recopie pour l’espion et les recachette avant de les porter à leur destinataire. Il a proposé de brûler le navire, mais Vaelor le lui a interdit sans lui dire pourquoi.
        </p>
        <p>
          Cet ordre vient de l’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’adversaire principal de la campagne, qui convoite lui aussi la machine de la lune. Pour s’en servir, il a besoin du fragment, le petit cristal que possède le groupe. Il veut donc que les personnages le lui apportent sur Masser, à bord d’un navire trop endommagé pour en revenir. Les généraux du Thalmor ignorent ce plan et comptent détruire le navire, si bien que Vaelor est également chargé de retarder leur armée. Pour éviter toute confusion entre les deux noms, parlez toujours aux joueurs de « l’espion » et de « l’archimage ».
        </p>
        <p>
          Lucan est gaucher et le dissimule, car les billets qu’il envoie à Vaelor sont écrits de la main gauche et pourraient être saisis. Devant témoins, il écrit de la main droite, d’une écriture parfaitement droite. Lorsqu’il est seul, il reprend la gauche, et ses lettres penchent de ce côté. La plupart des indices du scénario reposent sur ce détail.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Le groupe part du bastion (scène 1), mène ses trois expéditions dans l’ordre de son choix (scènes 2 à 4) et rentre au bastion après chacune d’elles (scène 5). L’accusation du saboteur (scène 6) peut intervenir à tout moment. Le dernier essai du navire (scène 7) et la veille du départ (scène 8) se jouent lorsque les trois pièces sont réunies.
        </p>

        <RuleBox title="L’horloge de l’armée" label="Règle">
          <p>
            Reprenez l’horloge du scénario 10, un cercle de huit crans qui mesure l’approche de l’armée ennemie, et conservez les crans déjà cochés. Elle en compte neuf si le groupe a gardé la lettre de la messagère Livia, qui permettait d’égarer l’ennemi. Chaque cran représente environ deux jours. Annoncez toujours le coût d’une action avant que les joueurs ne se décident.
          </p>
          <p>
            Au début du scénario, effacez 1 cran si le groupe a conservé au moins deux alliés du scénario 8, et cochez-en 1 s’il s’est fâché avec le propriétaire du bastion.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>L’expédition à Vilverin coûte 1 cran.</li>
            <li>L’expédition à la bibliothèque coûte 1 cran.</li>
            <li>L’expédition au Marais noir coûte 3 crans.</li>
            <li>Deux jours de repos ou une fouille complète du chantier coûtent 1 cran.</li>
          </ul>
          <p>
            Lorsque le dernier cran est coché, l’armée encercle le bastion. Le navire subit aussitôt une avarie, et il décollera sous les flèches. L’espionne Silene Noct a découvert un passage secret, par lequel le groupe peut sortir de nuit et poursuivre ses expéditions. Ne cochez plus aucun cran.
          </p>
          <p>
            Si la flotte impériale est partie attaquer Alinor, la capitale des Hauts-Elfes, au scénario 10, leur armée est rentrée la défendre. L’horloge pleine n’a alors aucun effet.
          </p>
        </RuleBox>

        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque mesure la solidité du navire. Elle commence à 6, et chaque avarie lui retire 1 point. Elle ne peut pas descendre sous 2 avant le décollage. La traversée du scénario 12 l’endommagera encore, et il en faudra 2 à l’arrivée pour se poser sans casse.
          </p>
          <p>
            Avant de commencer, retirez 1 point pour chacune des situations suivantes : le groupe n’a obtenu aucun allié au scénario 8, la pierre d’Anvil est fêlée depuis le scénario 9, ou des ouvriers sont partis avec la flotte au scénario 10.
          </p>
          <p>
            Un sabotage que personne n’a découvert provoque une <strong>avarie secrète</strong>. Notez-la à l’insu des joueurs, qui ne l’apprendront qu’au décollage.
          </p>
        </RuleBox>

        <RuleBox title="Les sabotages" label="Règle">
          <p>
            À chaque retour au bastion, un personnage peut inspecter le navire. Effectuez en secret son jet de Perception, dont le DD est indiqué à la scène 5. En cas de réussite, il découvre le sabotage et un indice, et les ouvriers réparent les dégâts. Si le jet est manqué, même d’un seul point, notez une avarie secrète. S’il manque de 1 à 4 points, le personnage sent que quelque chose ne va pas, sans pouvoir dire quoi. S’il en manque 5 ou plus, tout lui paraît normal.
          </p>
          <p>
            Rappelez cette possibilité aux joueurs, car le sabotage passe inaperçu si personne n’inspecte le navire. Le groupe peut aussi dépenser 1 cran pour fouiller tout le chantier, ce qui révèle le sabotage et son indice sans jet. Un personnage peut renoncer à une expédition pour surveiller la cale. Seul, il ne peut pas garder l’œil jour et nuit sur quarante ouvriers, et le sabotage a lieu malgré lui, mais il obtient un bonus de +2 au jet d’inspection suivant.
          </p>
          <p>
            Le premier jet d’inspection bénéficie d’un bonus de +2 si le groupe a pris la sacoche de Vaelor au scénario 10, car elle contient un billet écrit par le saboteur. Il subit un malus de -2 si vous avez renoncé à cocher un troisième cran pendant ce scénario, ce qui signifie que les ouvriers sont épuisés.
          </p>
          <p>
            Les sabotages cessent dès que Lucan est capturé, mort ou en fuite.
          </p>
        </RuleBox>

        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            À l’exception des inspections, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit, mais entraîne une complication mineure de votre choix.
          </p>
        </RuleBox>

        <BookHeading>Les indices</BookHeading>
        <p>
          Le tableau suivant réunit tous les indices qui désignent Lucan. Les joueurs n’ont pas besoin de les découvrir tous pour l’accuser.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Où</th>
                <th>Indice</th>
                <th>Ce qu’il révèle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sacoche de Vaelor (scénario 10)</td>
                <td>Un billet non signé, dont les lettres penchent vers la gauche, annonce une embauche au chantier.</td>
                <td>Le complice de l’espion travaille au bastion.</td>
              </tr>
              <tr>
                <td>La cale (scène 1)</td>
                <td>Lucan attrape un marteau au vol, de la main gauche.</td>
                <td>Il est gaucher.</td>
              </tr>
              <tr>
                <td>La cale (scène 1)</td>
                <td>Personne ne travaille dans la cale sans avoir été embauché par Caeso.</td>
                <td>Le saboteur fait partie du chantier.</td>
              </tr>
              <tr>
                <td>Vilverin (scène 2)</td>
                <td>La fausse lettre est couverte d’une écriture penchée vers la gauche.</td>
                <td>Son auteur est gaucher et connaissait la destination du groupe.</td>
              </tr>
              <tr>
                <td>Le Marais noir (scène 4)</td>
                <td>L’arbre évoque un homme souriant qui tient sa plume de la mauvaise main.</td>
                <td>Le traître est aimable et gaucher.</td>
              </tr>
              <tr>
                <td>Conversation (scène 5)</td>
                <td>Lucan est le seul à demander où le groupe se rendra ensuite.</td>
                <td>Il cherche à connaître ses déplacements.</td>
              </tr>
              <tr>
                <td>Premier sabotage (scène 5)</td>
                <td>La lime est raccrochée à l’envers des autres outils.</td>
                <td>Un gaucher s’en est servi.</td>
              </tr>
              <tr>
                <td>Deuxième sabotage (scène 5)</td>
                <td>La dernière ligne du registre des entrées est tachée au point d’être illisible.</td>
                <td>Un gaucher a traîné la main sur l’encre fraîche.</td>
              </tr>
              <tr>
                <td>Troisième sabotage (scène 5)</td>
                <td>Le coup de pinceau part de la droite.</td>
                <td>Un gaucher a peint le signe.</td>
              </tr>
              <tr>
                <td>Troisième retour (scène 5)</td>
                <td>Lucan attrape une corde de la main gauche.</td>
                <td>Il est gaucher.</td>
              </tr>
              <tr>
                <td>Helvion ou Silene (scène 6)</td>
                <td>Des outils sont rangés à l’envers depuis une dizaine de jours, et le courrier de Caeso est ouvert avant de lui parvenir.</td>
                <td>Le traître est arrivé récemment. Lucan reçoit le courrier avec les livraisons.</td>
              </tr>
              <tr>
                <td>Étiquettes des caisses (scène 6)</td>
                <td>Certaines corrections de Lucan penchent vers la gauche.</td>
                <td>Leur écriture est celle de la fausse lettre.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="1. La cale">
        <p>
          Le scénario commence quatre jours après le conseil du scénario 10. Le savant Irius Quill fait appeler les personnages dans la vaste cave où l’on répare le navire, que tout le monde nomme la cale. On y accède par un seul escalier. Lorsque les personnages le descendent, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Une odeur d’huile chaude et de soupe brûlée remonte de l’escalier. En bas, un navire pend à de lourdes chaînes, entre deux échafaudages. Sa coque, débarrassée de sa vase, a pris une teinte de miel. Des dizaines d’ouvriers la martèlent et s’interpellent en trois langues.
          </p>
          <p>
            Une lueur bleue s’échappe d’une trappe ouverte au milieu du pont, et l’air qui l’entoure sent la neige. Sur le mur du fond, quelqu’un a peint deux lunes. Au-dessous, des traits de craie comptent les jours. Les quatre premiers sont effacés.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="cale" />
        <p>
          Les traits de craie indiquent les jours qui restent avant le départ. Le nom de l’Espoir de Cyrodiil vient d’être peint sur la coque. Il a été choisi par <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, qui devait en inscrire un sur un formulaire. Caeso embauche les ouvriers, commande les vivres et rédige le courrier du chantier. Si les personnages réclament des gardes, il en a déjà posté deux au pied de l’escalier, jour et nuit. Il leur assure que personne ne travaille ici sans avoir été embauché par ses soins.
        </p>

        <BookHeading>Les trois pièces</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> dirige le chantier. Il étudie depuis vingt ans les Mananautes, les explorateurs lunaires de l’ancien Empire, et les ouvriers l’adorent parce qu’il les remercie pour chaque clou posé. Depuis la lettre de menace du scénario 10, il craint les espions. Il entraîne donc les personnages sous le pont et referme la trappe avant de leur décrire les trois pièces qui manquent. Il confie ses plans au personnage le plus proche.
        </p>
        <p>
          <strong>La bride.</strong> Cet anneau dwemer se referme autour du cœur du navire et l’empêche de chauffer jusqu’à prendre feu. L’Empire en conserve une à Vilverin, et Caeso a écrit au gardien pour annoncer la venue du groupe.
        </p>
        <p>
          <strong>La carte du ciel.</strong> Elle est indispensable pour s’orienter dans le Vide, l’espace noir qui sépare le monde des lunes. Il en reste une dans une ancienne bibliothèque, sous la Cité impériale.
        </p>
        <p>
          <strong>Le verre de garde.</strong> Six plaques de ce verre enchanté retiendront l’air autour du pont. Le Synode, l’une des deux grandes écoles de magie de l’Empire, en a caché dans le Marais noir, à trois jours de voyage. Irius n’a parlé de cette destination qu’aux personnages.
        </p>
        <p>
          Lucan, qui a lu la lettre de Caeso, connaît donc la destination de Vilverin, mais ignore tout du Marais noir. Si les personnages demandent pourquoi l’Empire n’envoie pas ses soldats, Irius répond que tous sont partis barrer la route au Numidium et qu’il ne lui reste que des charpentiers.
        </p>

        <BookHeading>Le cœur et le fragment</BookHeading>
        <p>
          La lumière bleue provient du cœur, la grosse pierre d’éthérium rapportée d’Anvil, qui fera voler le navire. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, une mage du Synode, veille à côté. Elle garde sur elle, dans un coffret de plomb, le fragment que le groupe a trouvé au scénario 6 et qui doit réveiller la machine de la lune. Elle ne se fie plus aux serrures et dort avec le coffret.
        </p>
        <p>
          Calara soulève le couvercle pour montrer aux personnages que le fragment est intact. Le cœur émet aussitôt une note très grave, le fragment lui répond par une note très aiguë, et les plans d’Irius se mettent à trembler. Calara referme le coffret, puis va soulever la trappe pour vérifier que personne n’écoute sur le pont. Décrivez ce chant avec précision, car les personnages l’entendront de nouveau sur Masser.
        </p>
        <p>
          Si les personnages réclament le coffret, Calara le leur remet, mais elle le reprend avant chaque expédition. Le fragment ne quitte pas le bastion avant le départ.
        </p>

        <BookHeading>Les suspects</BookHeading>
        <p>
          Avant la première expédition, laissez les personnages parcourir la cale. Ils y rencontrent trois personnes dont le comportement peut éveiller les soupçons.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier du Synode, remonte les machines du navire. Cet homme massif et bourru redescend seul la nuit pour démonter des pièces posées dans la journée, et refuse de s’en expliquer. Il est innocent, et droitier. Montrez-le en train de signer un reçu de la main droite.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne du Collège des Murmures, l’école rivale du Synode. Elle rôde dans la cale la nuit et ne signe jamais le registre des entrées. Elle est innocente, elle aussi. Elle a deviné la présence d’un traître et le recherche en secret, sans exclure les personnages de ses soupçons. Calara et elle respectent leur trêve, mais ne se parlent plus que par l’intermédiaire d’Helvion.
        </p>
        <p>
          Lucan Meroval, le coupable, vient de lui-même saluer le groupe. C’est un homme de plus de quarante ans, soigné et souriant, qui connaît le prénom de chaque ouvrier. Il a fait préparer des draps propres pour les personnages et leur propose de contrôler lui-même les pièces qu’ils rapporteront. « Elles passent d’abord par moi », réplique Helvion sans lever la tête.
        </p>
        <p>
          Pendant cette conversation, un ouvrier laisse échapper un marteau du haut de l’échafaudage. Lucan le rattrape au vol de la main gauche et le lui rend. Mentionnez ce geste une seule fois, sans insister.
        </p>

        <BookHeading>Choisir une expédition</BookHeading>
        <p>
          Placez l’horloge devant les joueurs, indiquez le coût de chaque expédition et laissez-les choisir la première.
        </p>
        <p>
          Vilverin et la bibliothèque sont toutes deux proches de la capitale. Si le groupe se sépare, il peut visiter les deux lieux pour 1 seul cran, au risque de se trouver en infériorité lors d’un combat. Jouez les deux expéditions l’une après l’autre, puis placez le premier sabotage le soir du retour et le deuxième le lendemain matin. Pour le Marais noir, déconseillez clairement aux joueurs de se séparer.
        </p>
        <p>
          Si les personnages renoncent à une pièce, Caeso envoie quelqu’un la chercher à leur place. L’expédition coûte le même nombre de crans, mais la pièce revient abîmée et le navire subit une avarie.
        </p>
      </BookSection>

      <BookSection title="2. Vilverin">
        <p>
          Cette expédition coûte 1 cran et permet d’obtenir la bride. Vilverin se dresse sur la rive du lac Rumare, qui entoure la capitale. La ruine a été bâtie il y a des milliers d’années par les Ayléides, des elfes qui réduisaient les humains en esclavage et enfermaient la lumière des étoiles dans des cristaux. Une révolte les a chassés, mais leurs cristaux brillent toujours. L’Empire y entrepose ses objets dangereux.
        </p>
        <p>
          Un escalier descend jusqu’au poste de garde. Une grille le sépare de la réserve, une salle encombrée de caisses dont un angle est occupé par un puits. Au fond, une arche s’ouvre sur la salle blanche, la partie la plus ancienne de la ruine, où se trouve la bride.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="vilverin" />

        <BookHeading>Le gardien</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj>, un homme scrupuleux de soixante ans, garde le dépôt depuis dix-neuf ans avec l’aide de deux jeunes recrues. Il a reçu deux lettres officielles, dont les sceaux lui paraissent identiques. La première, envoyée par Caeso, lui ordonne de remettre la bride aux personnages. La seconde lui ordonne de noter leurs noms et de les renvoyer. C’est un faux rédigé par Lucan, qui veut faire perdre du temps au groupe pour que les ouvriers doivent ensuite se hâter.
        </p>
        <p>
          Hestor craint de perdre son poste s’il se trompe. Le règlement ne prévoit rien de tel, si bien qu’il pose les deux lettres sur la table et demande sincèrement conseil aux personnages. « On m’ordonne de vous donner la bride, et on m’ordonne de vous renvoyer. À ma place, vous suivriez laquelle ? »
        </p>
        <p>
          Un personnage peut le convaincre en réussissant un jet de Discours DD 14. L’ordre signé par le <Pnj slug="captain-olvar-reet">capitaine Olvar</Pnj> au scénario 9 donne un bonus de +2, de même que la signature de la légate Serena si elle est l’alliée du groupe. Hestor ouvre alors la grille et remet la fausse lettre aux personnages. En cas d’échec, il cède aussi, mais exige d’assister à l’enlèvement de la bride. Il accompagne le groupe dans la salle blanche, bien qu’il ne sache pas se battre, et ne donne la fausse lettre qu’au retour.
        </p>
        <p>
          Il est également possible de prouver que la seconde lettre est un faux, avec un jet de Savoir (politique) ou de Perception DD 13. L’ordre d’Olvar donne là aussi un bonus de +2, puisqu’il porte un sceau authentique auquel comparer les deux autres. Hestor ouvre la grille et remet le faux au groupe. En cas d’échec, il envoie une recrue se renseigner à la Cité impériale, ce qui coûte 1 cran. Quand la recrue revient avec la réponse, Hestor présente ses excuses, ouvre la grille et donne la fausse lettre.
        </p>
        <p>
          Les personnages peuvent se passer de son accord. Une galerie inondée relie le lac au puits de la réserve et se traverse à la nage, sans jet. Hestor découvre ensuite les traces d’eau et porte plainte. Caeso perd deux jours à régler l’affaire, ce qui coûte 1 cran, et le groupe ne voit jamais la fausse lettre.
        </p>
        <p>
          Si les personnages prennent les clés de force, Hestor et ses recrues se rendent sans combattre. Les deux lettres sont restées sur la table du poste, et le groupe peut les emporter. La plainte de Hestor parvient toutefois au bastion avant le groupe et coûte également 1 cran.
        </p>

        <BookHeading>La fausse lettre</BookHeading>
        <p>
          Au chantier, on ne connaît de Lucan que son écriture de la main droite. Il a donc rédigé cette lettre de la gauche, convaincu que personne ne ferait le rapprochement. Un personnage qui l’examine de près remarque que toutes les lettres penchent vers la gauche. En rangeant ses clés, Hestor demande au groupe qui, au bastion, était informé de sa venue.
        </p>

        <BookHeading>La salle blanche</BookHeading>
        <p>Lorsque les personnages franchissent l’arche, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            Des cristaux bleutés éclairent une longue salle de pierre blanche avec la douceur d’un clair de lune. Des niches sont creusées entre eux, le long des murs. Dans chacune repose un mort aux bras allongés, que le temps n’a pas réduit en poussière.
          </p>
          <p>
            À l’autre bout de la salle, un coffret de cuivre est posé sur un socle. Des fils en partent, courent sur les dalles et rejoignent les cristaux. Un gravier roule contre l’un d’eux, et la lumière faiblit. Dans la niche la plus proche, une main se referme, puis se rouvre lorsque la clarté revient.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="salle-blanche" />
        <p>
          La bride se trouve dans le coffret, que les fils maintiennent verrouillé. Les morts, un par personnage, gardent la salle et restent endormis tant qu’elle est éclairée. Ils ne franchissent jamais l’arche. Expliquez clairement aux joueurs qu’une fausse manœuvre éteindra les cristaux et réveillera les morts.
        </p>
        <p>
          Débrancher les fils dans le bon ordre demande un jet de Savoir (Ayléides ou Dwemers) ou d’Altération DD 14. En cas de réussite, les cristaux restent allumés et le groupe emporte la bride sans combattre. En cas d’échec, la salle est plongée dans le noir, et les morts se lèvent et attaquent en barrant l’accès à l’arche.
        </p>
        <p>
          Un personnage peut aussi dépenser 3 points de Magie pour lancer un sort de lumière. Celui-ci remplace les cristaux pendant dix minutes, ce qui suffit pour emporter le coffret.
        </p>
        <p>
          La flamme d’une torche maintient endormi le mort le plus proche. Il faut toutefois un porteur devant chaque niche et une personne au coffret. Il manque donc un porteur, et l’un des morts se réveille. Le groupe doit le vaincre ou le distancer jusqu’à l’arche.
        </p>
        <p>
          Enfin, les personnages peuvent arracher le coffret et courir. Les morts se dressent dans le noir entre eux et la sortie, et chacun doit effectuer un jet d’Athlétisme DD 12. En cas d’échec, le personnage passe malgré tout, mais une lame lui inflige 1d8 dégâts.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les morts l’emportent, les cristaux se rallument et ils regagnent leurs niches. Hestor et ses recrues, alertés par le bruit, sortent les blessés de la salle. Hestor trouve la bride dans la main de l’un d’eux et l’inscrit comme sortie du dépôt. La convalescence du groupe coûte 1 cran.
        </p>
      </BookSection>

      <BookSection title="3. La bibliothèque">
        <p>
          Cette expédition coûte 1 cran et permet d’obtenir la carte du ciel. La Cité impériale est connue pour ses prêtres de la Phalène, des moines qui deviennent aveugles à force de lire l’avenir dans les Parchemins des Anciens. Une autre bibliothèque, plus ancienne, s’étend sous leurs caves. Les archivistes l’ont abandonnée et évitent d’en parler. Irius en a découvert la porte il y a des années, sans jamais oser descendre l’escalier.
        </p>
        <ALire>
          <p>
            Un long escalier en colimaçon s’enfonce dans une odeur de vieux papier. Il aboutit devant un comptoir de bois, où sont posés un encrier et un registre ouvert. Au-delà, des étagères hautes comme des maisons bordent une allée qui se perd dans l’obscurité. Tout au fond, la vitre d’un meuble renvoie la lueur de votre lampe.
          </p>
          <p>
            Dans le silence, une plume se soulève et se trempe dans l’encre. Un petit homme gris au col boutonné apparaît peu à peu derrière le comptoir. Les étagères se voient à travers son corps. Il sourit.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="bibliotheque" />

        <BookHeading>Le greffier</BookHeading>
        <p>
          Ce fantôme était le greffier de la bibliothèque. Personne ne l’a remplacé après sa mort, il y a des siècles, et il poursuit son travail. Il n’a pas reçu de visiteurs depuis si longtemps qu’il cherche à prolonger la rencontre. Avant de laisser entrer quiconque, il doit remplir les trois lignes de son registre : le nom, le métier, et ce que le visiteur voudrait réparer dans sa vie. Si on lui demande à quoi sert cette dernière ligne, il répond qu’il n’a pas choisi les questions, mais qu’il n’en a jamais laissé une sans réponse.
        </p>
        <p>
          Interrogez les joueurs l’un après l’autre et notez leurs réponses, qui serviront dans l’épilogue du scénario 15. Un personnage qui dit la vérité obtient un bonus de +2 à un jet de Sang-froid de son choix sur Masser.
        </p>
        <p>
          Mentir demande un jet de Discours DD 14. En cas de réussite, le greffier inscrit la réponse sans rien remarquer. En cas d’échec, il consigne le mensonge et confisque la voix du menteur, qui reste muet jusqu’au lendemain. Un personnage qui refuse de répondre n’est pas admis au-delà du comptoir et doit attendre les autres en haut de l’escalier.
        </p>
        <p>
          Une fois les visiteurs inscrits, le greffier ouvre le meuble vitré avec une petite clé et remet la carte au groupe.
        </p>

        <BookHeading>Forcer le meuble</BookHeading>
        <p>
          Si personne n’accepte de répondre, ou si un personnage passe outre, il ne reste qu’à briser la serrure du meuble. Un mort par personnage surgit alors des étagères pour défendre les livres. La carte se déchire pendant le combat, ce qui rendra le navire plus difficile à piloter au scénario 12. Les morts ne dépassent pas le comptoir.
        </p>
        <p>
          Si le groupe est vaincu, le greffier pousse les blessés dans l’escalier avec les morceaux de la carte et les prie de revenir lorsqu’ils seront plus calmes.
        </p>

        <BookHeading>La carte du ciel</BookHeading>
        <p>
          La carte représente Masser et donne un nom à chacun de ses cratères. Un seul est cerclé d’or et porte la mention « le Pylône d’Aetherius ». Il s’agit de la machine que cherche le groupe, appelée « la Clé du Treillis » dans le journal de Mananaute que possède Irius. Précisez aux joueurs que les deux noms désignent la même machine et utilisez désormais celui de Pylône, car la clé qui le réveille est en réalité le fragment.
        </p>
        <p>
          Grâce à ce dessin, les personnages reconnaîtront le cratère lorsqu’ils le survoleront. Pour le trajet, le navire suivra les calculs du scénario 10, qu’ils soient justes ou faux.
        </p>
      </BookSection>

      <BookSection title="4. Le Marais noir">
        <p>
          Cette expédition coûte 3 crans et permet d’obtenir le verre de garde. Le Marais noir est le pays des Argoniens, un peuple d’hommes-lézards capables de respirer sous l’eau. Ses fièvres tuent les étrangers, et l’Empire n’en a jamais contrôlé que les abords. Les personnages descendent le fleuve en bateau, puis suivent à pied un pêcheur argonien qui rentre dans son village.
        </p>
        <p>
          Leur guide se montre amical et patient. La première nuit, il salue des lumières vertes qui flottent entre les arbres. Il ne sait pas ce qu’elles sont, mais il les voit chaque soir et trouverait impoli de les ignorer.
        </p>
        <p>
          Autrefois, les mages du Synode ont caché les plaques dans un abri de pierre, tout près de ce village, sans en avertir les habitants. À l’approche des lieux, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            L’eau vous arrive aux genoux depuis la veille. Votre guide cesse de fredonner et vous fait signe de vous baisser derrière les roseaux. Devant vous, des maisons sur pilotis dominent le marais. C’est l’heure du repas, mais aucune fumée ne s’élève des toits.
          </p>
          <p>
            Plus loin, des Argoniens enfoncés dans la tourbe évacuent la boue d’un abri de pierre, panier après panier. Des soldats en armure dorée les surveillent depuis une passerelle. Un vieux pêcheur glisse et disparaît sous la surface. Un soldat lui lance un caillou pour qu’il remonte plus vite. À côté de vous, le guide murmure un nom.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="marais" />
        <p>
          Ce nom est celui de son père. Trois soldats du Thalmor et leur officière cherchent les mêmes plaques et obligent les villageois à creuser. Deux plaques sont déjà posées sur la passerelle, et les quatre autres se trouvent encore dans l’abri. La passerelle est le seul passage au sec entre l’abri et le village, et les soldats doivent l’emprunter pour repartir.
        </p>
        <p>
          Le verre est destiné à l’Oiseau du soleil, le navire volant de l’archimage. S’il en reçoit, ce navire résistera plus longtemps au-dessus de Masser et tirera deux fois pendant la bataille du scénario 14. Les personnages l’ignorent à ce stade.
        </p>

        <BookHeading>Larethil</BookHeading>
        <p>
          L’officière porte un masque de cuivre qui la protège des insectes, mais les personnages reconnaissent sa voix très calme. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> commandait l’assaut de Fort Brisegrès, au scénario 1. Elle devait en éliminer tous les témoins, et son échec lui a valu d’être envoyée dans ce marais. Épuisée, elle doute de ses ordres et ne veut plus mourir pour ses chefs. Si elle est morte dans un scénario précédent, une autre officière tient son rôle, avec le même profil et la même offre.
        </p>
        <p>
          Dès qu’elle aperçoit les personnages, Larethil arrête ses soldats, renvoie les pêcheurs chez eux et propose un partage. « Il y a six plaques. Prenez-en trois, laissez-m’en trois, et personne ne meurt dans cette boue. » Son offre est sincère. Elle ne peut pas rentrer les mains vides, car ses deux sœurs vivent de sa solde à Alinor, mais ses hommes ne dorment plus depuis des jours et elle préfère éviter le combat. Elle réclame une réponse avant la pluie, qui menace.
        </p>
        <p>
          Les personnages peuvent aussi agir avant d’être vus. Un fil enchanté est tendu dans les roseaux et donne l’alarme si l’un d’eux l’accroche.
        </p>
        <p>
          Deux soldats supplémentaires sortent des roseaux au deuxième tour de tout combat dans l’un des cas suivants : Vaelor connaît l’emplacement du bastion depuis le scénario 10 et les pièces du navire n’ont pas été déplacées, ou quelqu’un a parlé du Marais noir à Lucan. Si le greffier Tullus a vendu de faux noms pour le compte du groupe au scénario 8, une partie des soldats a été envoyée ailleurs. Larethil n’en a alors que deux avec elle, et un seul peut arriver en renfort.
        </p>

        <BookHeading>Accepter le partage</BookHeading>
        <p>
          Larethil tient parole, et le groupe repart avec trois plaques sans effectuer de jet. Les trois autres équiperont le navire de l’archimage.
        </p>

        <BookHeading>Attaquer</BookHeading>
        <p>
          Refuser l’offre déclenche le combat. Larethil ordonne la retraite dès qu’elle a perdu la moitié de sa Santé. Ses soldats encore valides emportent les deux plaques de la passerelle, à moins qu’un personnage ne leur barre la route. Les quatre autres restent dans l’abri, où le groupe peut les prendre.
        </p>

        <BookHeading>Tendre une embuscade</BookHeading>
        <p>
          Les personnages peuvent attendre, cachés, que les soldats traversent la passerelle avec les six plaques, en réussissant un jet de Furtivité DD 14. Ils les prennent alors par surprise. Répartissez les plaques entre les soldats. Celles que porte un soldat abattu se brisent, sauf si un personnage situé à côté de lui sacrifie son tour pour les rattraper.
        </p>
        <p>
          En cas d’échec, un personnage accroche le fil, et des nuages d’insectes s’élèvent des roseaux. Tout le monde subit un malus de -2 en Archerie, et Larethil propose son partage.
        </p>

        <BookHeading>Libérer les pêcheurs</BookHeading>
        <p>
          S’approcher des villageois sans être vu demande un jet de Furtivité DD 14. En cas de réussite, Wuleen, la doyenne du village, comprend aussitôt l’intention des personnages. Les pêcheurs se passent les six plaques sous l’eau, y compris celles de la passerelle, puis plongent tous ensemble. Ils rejoignent le groupe plus loin, dans leurs pirogues, avec le verre intact. Larethil renonce et rappelle ses hommes. En cas d’échec, un personnage accroche le fil, avec les mêmes conséquences que lors d’une embuscade manquée.
        </p>

        <BookHeading>Le sort de Larethil</BookHeading>
        <p>
          Si elle repart libre, Larethil rejoint la garde de l’archimage, et le groupe la retrouvera sur Masser. Si elle est capturée, elle est enfermée dans une cellule de la légate Serena.
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si les personnages sont vaincus, Larethil ne les achève pas. La pluie commence à tomber, et elle repart avec quatre plaques sans attendre les deux dernières. Les pêcheurs tirent les blessés de l’eau, puis plongent chercher ces deux plaques pour eux.
        </p>

        <BookHeading>L’arbre du village</BookHeading>
        <p>
          Après le départ des soldats, le guide tient à présenter les personnages à l’arbre du village. C’est un Hist, un arbre très ancien dont les Argoniens lèchent la sève à la sortie de l’œuf, et qui leur parle depuis ce jour. Le guide pose la main sur l’écorce et récite les véritables noms des personnages, que personne ne lui avait appris. L’arbre les plaint, ajoute-t-il, car il n’y a pas d’arbres là où ils se rendent.
        </p>
        <p>
          Le groupe peut lui poser une seule question. Quelle qu’elle soit, l’arbre répond, par la voix du guide, qu’un homme souriant tient sa plume de la mauvaise main, là où l’on construit le navire. Si Lucan a déjà été démasqué, il demande seulement aux personnages de revenir lui raconter la lune.
        </p>

        <BookHeading>Protéger le village</BookHeading>
        <p>
          Si Larethil est repartie sans verre ou après un combat, Wuleen craint que les Hauts-Elfes ne reviennent se venger sur les habitants et demande l’aide des personnages.
        </p>
        <p>
          Déplacer le village coûte 1 cran. Les maisons sont démontées, puis rebâties plus loin dans le marais. Demandez à chaque joueur ce que transporte son personnage. Wuleen prête ensuite ses pirogues, qui acheminent le verre sans jet. Si le groupe repart immédiatement, les Hauts-Elfes incendient le village, et le guide vient le lui annoncer la veille du départ (scène 8).
        </p>

        <BookHeading>Transporter le verre</BookHeading>
        <p>
          Le verre voyage sans risque si le groupe a accepté le partage ou s’il dispose des pirogues. Dans les autres cas, les personnages le portent sur leur dos, dans la vase, jusqu’au bateau. Chacun effectue un jet de Survie ou d’Athlétisme DD 14, et la moitié du groupe au moins doit réussir. Si l’envoyé elfe noir Vedran Relas est un allié, il prête des passeurs qui donnent un bonus de +2. En cas d’échec du groupe, une plaque se fêle.
        </p>
        <RuleBox title="Les plaques rapportées" label="Règle">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Six plaques intactes.</strong> Le navire ne subit aucune avarie.</li>
            <li><strong>Moins de six plaques, ou une plaque fêlée.</strong> Le navire subit une avarie, une seule au total.</li>
            <li><strong>Aucune plaque.</strong> Calara fait fondre les vitres de sa serre pour les remplacer. En plus de l’avarie, la lanterne à air du scénario 13 commence avec un cran de moins.</li>
            <li><strong>Au moins une plaque emportée par le Thalmor.</strong> Le navire de l’archimage tirera deux fois au scénario 14, au lieu d’une.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="5. Les retours au bastion">
        <p>
          Jouez cette scène après chaque expédition. Les ouvriers montent la pièce rapportée et Caeso donne des nouvelles du Numidium. Une fois la pièce en place, les personnages peuvent inspecter le navire et interroger les suspects.
        </p>

        <BookHeading>Premier retour</BookHeading>
        <p>
          Le Numidium marche vers la Cité impériale, et Caeso tient la liste des victimes. Pour un bourg de la Côte d’Or, il ne sait plus dans quelle colonne inscrire les habitants. « Pardon. Ils me réclament des cercueils et, par le même courrier, des semences de printemps. J’écris quoi ? »
        </p>
        <RuleBox title="Le bourg aux deux récits" label="Événement étrange">
          <p>
            Le Numidium a traversé ce bourg. La moitié des habitants écrit qu’il a été rasé, et l’autre moitié, qui dort toujours dans ses maisons, ne comprend pas de quoi on lui parle. Les mêmes noms figurent parmi les morts et parmi les vivants. Sur le passage du géant, plusieurs histoires du monde se mélangent, et les survivants n’ont plus les mêmes souvenirs.
          </p>
        </RuleBox>
        <p>
          Si la messagère Livia a survécu au scénario 10, elle arrive au bastion ce soir-là. Les personnages la trouvent dans la cour, où elle perd aux cartes contre trois charpentiers malgré ses tricheries.
        </p>
        <p>
          <strong>Le sabotage (Perception DD 12).</strong> Lucan a attendu qu’Helvion finisse sa ronde de nuit, puis il a limé l’une des pinces qui maintiennent le cœur. Elle paraît solide, mais cédera en plein vol si personne ne la remplace. Un personnage qui réussit l’inspection découvre la fente, puis remarque le râtelier à outils : toutes les poignées sont tournées du même côté, sauf celle de la lime, qu’un gaucher a raccrochée.
        </p>

        <BookHeading>Deuxième retour</BookHeading>
        <p>
          La cale est presque silencieuse. Caeso lit aux ouvriers les lettres qui annoncent la destruction de Kvatch, une grande ville de l’ouest où beaucoup d’entre eux ont de la famille. Une charpentière lui demande s’il a des nouvelles de la rue des Tanneurs, et il n’en a pas. Laissez aux personnages le temps de réagir avant la reprise du travail.
        </p>
        <p>
          <strong>Le sabotage (Perception DD 13).</strong> La carte du ciel est installée près de la barre, face à des repères gravés dans le métal. Lucan a profité d’un moment où il était seul à bord pour la décaler légèrement, si bien que le navire volera de travers et que sa coque en souffrira. Il a aussi récrit la dernière ligne du registre des entrées, qui portait son nom et son heure de sortie. Un personnage qui réussit l’inspection constate qu’une étoile n’est plus en face de son repère. Il remarque également que la dernière ligne du registre est tachée au point d’être illisible, comme lorsqu’un gaucher traîne la main sur l’encre fraîche.
        </p>
        <p>
          Si le groupe n’a pas encore rapporté la carte, conservez les nouvelles de Kvatch, mais remplacez ce sabotage par celui du troisième retour. Celui de la carte aura lieu la fois suivante.
        </p>

        <BookHeading>Troisième retour</BookHeading>
        <p>
          Toutes les pièces sont réunies. À l’approche de la nouvelle lune, les arrêts du Numidium raccourcissent chaque nuit. Caeso conduit les personnages au sommet du mur de la cour et leur montre à l’horizon une lueur qui n’était pas visible la semaine précédente.
        </p>
        <p>
          <strong>Le sabotage (Perception DD 14).</strong> Lucan a repeint à l’envers l’un des signes magiques qui protègent la coque contre le froid du Vide. Il a également coupé d’eau le tonique qui doit tenir les mages éveillés pendant la traversée. Si Calara est une alliée, ses élèves aident à relire les signes et donnent un bonus de +2. Un personnage qui réussit l’inspection découvre les deux méfaits et constate que le coup de pinceau part de la droite, comme celui d’un gaucher. Si l’inspection est manquée, ces deux sabotages ne comptent que pour une seule avarie secrète.
        </p>
        <p>
          Si les joueurs cherchent encore le coupable, donnez-leur un dernier indice. Lucan vient les aider à décharger leur chariot, et un ouvrier lui lance une corde, qu’il attrape de la main gauche.
        </p>

        <BookHeading>Interroger les suspects</BookHeading>
        <p>
          À chaque retour, pendant l’inspection, chacun des autres personnages peut s’entretenir avec un suspect.
        </p>
        <p>
          <strong>Helvion</strong> démonte une pièce posée l’après-midi. « Elle était de travers. Pas de beaucoup, mais de travers. » Il dit la vérité, mais met fin à la conversation si on lui demande pourquoi il travaille seul la nuit.
        </p>
        <p>
          <strong>Silene</strong> est assise dans l’obscurité, derrière une pile de planches. Elle répond à peine et cherche surtout à savoir ce que le personnage a fait de sa journée. Si on lui reproche de ne pas signer le registre, elle tend la main vers la plume. « Je signe tout de suite, si tu y tiens. Tu veux quel nom ? »
        </p>
        <p>
          <strong>Lucan</strong> feint de s’inquiéter pour Helvion, qui descend toutes les nuits, et assure n’en avoir parlé à personne. Tant qu’il reste une expédition à mener, il demande ensuite où le groupe se rendra. « Vous repartez de quel côté, cette fois ? C’est pour préparer les vivres. » S’il apprend l’existence du Marais noir, deux soldats du Thalmor y suivront les personnages (scène 4).
        </p>
      </BookSection>

      <BookSection title="6. Démasquer le saboteur">
        <p>
          Cette scène se joue dès que les joueurs pensent connaître le coupable. S’ils n’accusent personne, ignorez-la : Helvion découvrira la vérité au décollage, au scénario 12.
        </p>

        <BookHeading>Tendre un piège</BookHeading>
        <p>
          Les personnages peuvent se relayer la nuit près du navire, cachés, sans prévenir personne au chantier. Lucan finit par s’y rendre après la ronde d’Helvion, et ils le surprennent avec un pot de peinture à la main gauche.
        </p>
        <p>
          S’ils font écrire tous les ouvriers, Lucan s’applique de la main droite, et aucune feuille ne correspond à la fausse lettre. Il a cependant l’habitude, connue de tout le chantier, de corriger les fautes sur les étiquettes des caisses. Quand il est seul, il le fait de la main gauche sans y penser. Ces corrections penchent vers la gauche et ne ressemblent pas à la feuille qu’il vient de remettre.
        </p>
        <p>
          Le greffier Tullus, qui vendait des listes de noms au scénario 8, peut aussi le reconnaître. Lucan était l’acheteur inconnu qui lui rendait ces listes avec les fautes corrigées. Si le groupe fait venir Tullus au bastion, le greffier le désigne aussitôt.
        </p>

        <BookHeading>Accuser Helvion</BookHeading>
        <p>
          L’artificier, furieux, pose ses outils, et l’arrêt du chantier coûte 1 cran. Il finit par avouer qu’il a approuvé une pompe de mine sans la contrôler, douze ans plus tôt, et qu’elle a tué deux hommes. Depuis, il vérifie tout, et le fait la nuit parce qu’il en a honte.
        </p>
        <p>
          Si les personnages lui présentent des excuses, il leur signale que ses outils sont rangés à l’envers depuis une dizaine de jours. Adaptez ce délai au moment de l’accusation, car il remonte à l’arrivée de Lucan, une semaine avant le début du scénario.
        </p>

        <BookHeading>Accuser Silene</BookHeading>
        <p>
          Silene éclate de rire, puis se met en colère, car toute la cale sait désormais que l’on recherche un traître. Cette accusation coûte 1 cran. Contre des excuses, elle partage ce qu’elle a découvert : les lettres destinées à Caeso sont ouvertes puis recachetées, et c’est Lucan qui les reçoit avec les livraisons.
        </p>

        <BookHeading>Accuser Lucan</BookHeading>
        <p>
          Dès qu’il est accusé, Lucan se rend ou tente de s’enfuir (voir « La fuite de Lucan »). Jouez la scène suivante lorsqu’il ne peut plus partir. Si les personnages n’ont aucune preuve, Caeso exige de fouiller ses affaires avant de le condamner. Le tiroir de Lucan contient encore la cire qui lui sert à recacheter les lettres.
        </p>
        <p>
          Devant les preuves, Lucan ne nie rien. Caeso, qui avait écrit deux fois à Skingrad pour vérifier ses recommandations, apprend que Lucan a intercepté ses lettres et rédigé lui-même les réponses. Lucan explique ensuite ses raisons aux personnages et espère que l’un d’eux l’approuvera. « Si on se rend demain, ils changeront le drapeau sur la tour, et le jour d’après les gens iront au marché. »
        </p>
        <p>
          Laissez les joueurs lui répondre. Caeso pose ensuite devant lui la liste du bourg de la Côte d’Or, dont les habitants dormaient et n’avaient opposé aucune résistance. Le Numidium écrase aussi les villes qui se rendent. Vaelor le savait et n’en a jamais rien dit à Lucan. Celui-ci relit la liste, bouleversé, et demande la permission de s’asseoir.
        </p>
        <p>
          Si Lucan est démasqué avant le premier retour, cette liste n’existe pas encore. Caeso lui montre à la place deux lettres qui viennent d’arriver du bourg. L’une réclame des cercueils, l’autre des semences de printemps, et toutes deux portent les mêmes signatures.
        </p>

        <BookHeading>La fuite de Lucan</BookHeading>
        <p>
          Si Caeso est prévenu avant la confrontation, il fait fermer la cale. Lucan se rend si l’escalier est gardé et que les personnages lui parlent avant de frapper. Dans tous les autres cas, il s’enfuit par les échafaudages et atteint l’escalier en trois tours, à moins que les personnages ne le rattrapent, ne le combattent ou ne lui coupent la route. Si personne n’a prévenu les gardes, ils ne pensent pas à arrêter un collègue qu’ils saluent tous les matins. Si Lucan tombe à 0 point de Santé, le joueur qui a porté le dernier coup décide s’il est mort ou assommé.
        </p>
        <p>
          Avertissez les personnages magiciens que le cœur est tout proche. Un sort qui manque Lucan perce un tuyau de cuivre, et la vapeur brûlante inflige 1d6 dégâts à toutes les personnes alentour.
        </p>

        <BookHeading>Interroger Lucan</BookHeading>
        <p>
          Si Lucan est pris vivant, un jet de Discours DD 15 permet de le faire parler. Il décrit le navire de l’archimage et révèle que celui-ci partira le même soir que l’Espoir, quelques heures plus tard. En cas d’échec, il se contente de réciter la devise que l’archimage inscrit au bas de ses ordres : « Le ciel n’attend pas les empires. »
        </p>
        <p>
          Dans les deux cas, il finit par confier ce qui le tourmente. Il aurait voulu brûler le navire une nuit où personne ne se trouvait à bord, mais Vaelor le lui a interdit. L’espion tient à ce que les personnages arrivent sur Masser et n’en reviennent pas. Lucan ne sait pas pourquoi. S’il est mort, les personnages trouvent dans ses papiers l’ordre de Vaelor : « Ne brûlez rien. Ils doivent arriver. Ils ne doivent pas revenir. »
        </p>
        <p>
          Lorsqu’il apprend l’existence de cet ordre, Irius se demande si l’archimage ne convoite pas lui aussi la machine. Il a raison, mais rien ne le confirmera avant l’arrivée sur Masser.
        </p>

        <RuleBox title="Le sort de Lucan" label="Pour le MJ">
          <p>
            <strong>Prisonnier.</strong> Il est gardé dans une pièce voisine de la salle commune. Il indique ses sabotages à Helvion, qui répare une avarie au choix du groupe. Ses papiers révèlent l’existence de l’Oiseau du soleil et le départ prochain de l’archimage. Les personnages emportent donc des câbles pour lui barrer le passage, ce qui leur donne un tour d’avance au scénario 14.
          </p>
          <p>
            <strong>Mort.</strong> Les papiers trouvés dans sa chambre révèlent également l’existence du navire de l’archimage. L’emplacement des sabotages reste toutefois inconnu : aucune avarie n’est réparée, et le groupe n’obtient pas de tour d’avance.
          </p>
          <p>
            <strong>En fuite.</strong> Il est passé brûler ses papiers dans sa chambre avant de quitter le bastion, et le groupe n’apprend rien. Il réapparaît dans l’épilogue sous un faux nom, derrière le guichet d’une administration.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="7. Le dernier essai">
        <p>
          Une fois les trois pièces montées, il faut pousser le cœur à pleine puissance tant qu’une réparation reste possible. Tout le chantier vient assister à l’essai. Demandez aux joueurs où se tiennent leurs personnages, et si l’un d’eux souhaite abaisser avec Irius le levier qui commande le cœur.
        </p>
        <p>
          Le navire se soulève doucement sur ses chaînes, sous les applaudissements. Au bout d’une minute, un tuyau éclate au-dessus de la bride. L’anneau s’écarte et laisse jaillir une lumière blanche et brûlante. Irius, qui se trouve le plus près, le saisit à mains nues et le referme de toutes ses forces en attendant qu’il se verrouille. S’il lâche prise, la cale entière prendra feu. Il crie aux personnages de rester où ils sont.
        </p>
        <p>
          Présentez aux joueurs les possibilités suivantes et leur coût. Le groupe ne peut en tenter qu’une. Accordez-lui dix secondes, comptées à voix haute, pour se décider.
        </p>
        <p>
          <strong>Remplacer Irius.</strong> Un personnage peut l’écarter et maintenir la bride à sa place en réussissant un jet d’Athlétisme DD 14. Personne n’est alors blessé, et le navire est intact. S’il manque de 1 à 4 points, le personnage intervient trop tard pour éviter toute blessure : Irius survit, mais ses mains sont brûlées et trembleront à chaque secousse du navire. S’il manque 5 points ou plus, la chaleur repousse le personnage. Irius tient seul jusqu’au verrouillage et en meurt.
        </p>
        <p>
          <strong>S’interposer.</strong> Un personnage se place entre Irius et la lumière jusqu’au verrouillage. Il subit 2d6 dégâts, sans jet, et Irius est indemne.
        </p>
        <p>
          <strong>Relever le levier.</strong> Le cœur s’éteint, et le navire retombe de tout son poids sur ses chaînes. Il subit une avarie, et Irius est indemne.
        </p>
        <p>
          <strong>Ne pas intervenir.</strong> Irius tient jusqu’au verrouillage et en meurt.
        </p>
        <p>
          Pour toute autre idée, comme un sort de froid ou une chaîne passée autour de la bride, appliquez les règles de « Remplacer Irius » avec la compétence appropriée.
        </p>

        <BookHeading>Si le groupe a trompé Calara</BookHeading>
        <p>
          Au scénario 8, les personnages ont pu fausser l’essai de Calara pour lui faire croire que le fragment était faible. Dans ce cas, elle a prévu des protections insuffisantes, et le jet nécessaire pour remplacer Irius passe à DD 16. Calara comprend ce soir-là d’où venait l’erreur. Elle refait ses calculs sans demander d’explication, mais s’en souviendra dans l’épilogue.
        </p>

        <BookHeading>Si Irius meurt</BookHeading>
        <p>
          Une veillée a lieu dans la cale. Les ouvriers passent l’un après l’autre devant Irius, et chacun le remercie pour quelque chose, comme il le faisait avec eux. Demandez aux joueurs si leurs personnages souhaitent se joindre à eux. Calara recueille ensuite ses carnets et devient la savante du groupe.
        </p>
      </BookSection>

      <BookSection title="8. La veille du départ">
        <p>
          Le lendemain soir, la petite lune passera devant Masser et ouvrira la route du navire. Cette dernière scène ne comporte aucun danger et permet aux personnages de faire leurs adieux. Prévoyez environ une demi-heure.
        </p>
        <ALire>
          <p>
            Les marteaux se sont tus. Assis sur les échafaudages, les jambes dans le vide, les ouvriers se passent une bouteille. L’Espoir flotte à un pied du sol, libéré de ses chaînes, et sa lumière bleue ondule sur les murs.
          </p>
          <p>
            Sous les deux lunes peintes, il ne reste qu’un seul trait de craie. Des pas résonnent dans l’escalier, et les gardes se lèvent d’un bond. Une femme aux cheveux gris entre dans la cale, vêtue d’un manteau de voyage.
          </p>
        </ALire>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande l’armée impériale dans la région, vient donner elle-même l’ordre de départ. Elle est présente même si les personnages ont refusé son aide au scénario 8, car ce navire est le dernier espoir de l’Empire. Ses troupes n’ont pas réussi à endommager le Numidium, qui marche sur la Cité impériale. Dans trois jours, Masser ne se montrera plus et rien ne l’arrêtera.
        </p>
        <p>
          Serena ordonne au groupe de réveiller la machine et de revenir. Si Calara évoque la présence possible du Thalmor sur la lune, la légate répond qu’il faudra y arriver avant lui. Peu habituée aux marques d’affection, elle cherche un instant quoi ajouter. « Vous avez assez de couvertures ? »
        </p>
        <p>
          Si l’horloge est pleine, les feux de camp de l’armée ennemie entourent le bastion, et Serena est entrée par le passage secret. Ne tenez pas compte de ces feux si la flotte est partie attaquer Alinor.
        </p>

        <BookHeading>L’appel des voyageurs</BookHeading>
        <p>
          Caeso fait l’appel. Il commence par les personnages, et chaque joueur répond comme il le souhaite. Helvion et Silene embarquent dans tous les cas. Silene a interdit à Caeso d’écrire son nom, et il l’annonce seulement comme « la dame ». Calara est accompagnée de ses trois élèves, Aude, Corvus et Tibère, qui se relaieront pour maîtriser le cœur par leur magie. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, est du voyage s’il est toujours un allié.
        </p>
        <p>
          Irius est le dernier de la liste. Caeso lit son nom même s’il est mort pendant l’essai, et c’est alors Helvion qui répond « présent ».
        </p>

        <BookHeading>Les adieux</BookHeading>
        <p>
          Chaque joueur choisit une personne à qui son personnage dit au revoir, comme la cuisinière du bastion ou un parent lointain à qui il écrit. Si Livia est au bastion, elle propose de porter elle-même toutes les lettres. Si le groupe a offert un abri aux anciens mercenaires Tomas et Linneve, ceux-ci, ou le survivant des deux, apportent un sac de pommes pour le voyage.
        </p>
        <p>
          Si le village du Marais noir est resté sans protection, le guide argonien arrive pendant les adieux. Il annonce que les soldats ont brûlé toutes les maisons. Il demande ensuite à voir le verre. « Est-ce qu’il vous a servi, au moins ? »
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, rencontrée à Fort Brisegrès et désormais chargée de garder le bastion, se présente la dernière. Elle tend une feuille et une plume au personnage qu’elle connaît le mieux et lui demande le nom de la personne à prévenir s’il ne revient pas. « Je n’enverrai rien avant d’être sûre. » Si Dalia est morte, le caporal Tarn, qui la remplace depuis la bataille d’Anvil, pose la même question. Conservez la réponse du joueur, qui servira jusqu’au scénario 15.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'À Vilverin et à la bibliothèque. Un sort de Guérison lui inflige 1d6 dégâts supplémentaires. Ne franchit ni l’arche de Vilverin, ni le comptoir de la bibliothèque.' },
          { nom: 'Soldat du Thalmor', nombre: '3 au Marais noir, parfois 2 de plus au deuxième tour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur des plaques. Si Tullus a vendu de faux noms au scénario 8, ils sont 2 au départ, et 1 seul arrive en renfort.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Au Marais noir. Deux attaques par tour. Se replie lorsqu’il lui reste 11 points de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'Dans la cale. Cherche à atteindre l’escalier plutôt qu’à se battre.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Le scénario s’achève lorsque le joueur a donné un nom à Dalia ou à Tarn. Le scénario 12 commence le lendemain, en fin d’après-midi, au moment où l’on ouvre les panneaux de la cour au-dessus du navire et où la tempête entre dans la cale.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez la valeur de la Coque et le nombre d’avaries secrètes, qui serviront dès le début du scénario 12. Le tableau suivant indique les effets des événements de la partie sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’horloge est pleine et la flotte n’a pas attaqué Alinor.', change: 'L’armée ennemie assiège le bastion et tire sur le navire au décollage. Le jet du pont passe à DD 15.', quand: 'Scénario 12' },
            { fait: 'Des sabotages sont passés inaperçus.', change: 'Chaque avarie secrète retire 1 point de Coque à l’allumage du cœur.', quand: 'Scénario 12' },
            { fait: 'Lucan est prisonnier.', change: 'Une avarie est réparée. Le groupe s’attend à rencontrer l’archimage sur Masser, et ses câbles lui donnent un tour d’avance.', quand: 'Scénarios 13 et 14' },
            { fait: 'Lucan est mort.', change: 'Ses papiers révèlent l’existence du navire de l’archimage, mais le groupe n’a pas de tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Lucan s’est enfui.', change: 'Le groupe ignore que l’archimage possède un navire. Lucan refait sa vie sous un faux nom.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le saboteur n’a jamais été démasqué.', change: 'Au décollage, Helvion s’aperçoit que Lucan a contrôlé toutes les pièces endommagées, trop tard pour les réparer.', quand: 'Scénario 12' },
            { fait: 'Un personnage a dit la vérité au greffier de la bibliothèque.', change: 'Il obtient un bonus de +2 à un jet de Sang-froid de son choix, une seule fois. Conservez toutes les réponses, même mensongères, pour l’épilogue.', quand: 'Scénarios 13 à 15' },
            { fait: 'La carte du ciel est déchirée.', change: 'Le jet nécessaire pour tenir la barre au milieu de la traversée passe de DD 14 à DD 16.', quand: 'Scénario 12' },
            { fait: 'Le Thalmor a emporté du verre de garde.', change: 'Le navire de l’archimage tire deux fois au lieu d’une.', quand: 'Scénario 14' },
            { fait: 'Le groupe n’a rapporté aucune plaque.', change: 'Sa lanterne à air commence avec un cran de moins.', quand: 'Scénario 13' },
            { fait: 'Le village du Marais noir est resté sans protection.', change: 'Les Hauts-Elfes l’ont incendié, et le guide vient l’annoncer au bastion.', quand: 'Veille du départ' },
            { fait: 'Larethil est vivante et libre.', change: 'Elle fait partie de la garde de l’archimage sur Masser, et le groupe peut tenter de la rallier.', quand: 'Scénario 14' },
            { fait: 'Irius est vivant.', change: 'Il guide le navire et aide à comprendre le prix de la machine. Notez s’il a les mains brûlées.', quand: 'Scénarios 12 à 15' },
            { fait: 'Irius est mort.', change: 'Calara lit ses carnets et tient son rôle de savant.', quand: 'Scénarios 12 à 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
