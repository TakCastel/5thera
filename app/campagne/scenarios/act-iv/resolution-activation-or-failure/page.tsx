import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Prix de l’aube' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="Introduction">
        <p>
          Ce scénario conclut la campagne. Le Numidium, le géant de métal de l’archimage Vaelion Sul, est immobilisé au-dessus d’un village de Cyrodiil, la province centrale de l’Empire. Les personnages l’ont arrêté depuis Masser, la grande lune rouge, en réveillant le Pylône, une machine très ancienne enfouie sous la cendre. Le Pylône ne retiendra toutefois le géant que jusqu’au lever du jour.
        </p>
        <p>
          Le groupe dispose d’une nuit pour éliminer définitivement cette menace, et deux solutions s’offrent à lui. Il peut détruire le Pylône, ce qui brise le géant mais dérègle les lunes et affaiblit la magie dans le monde entier. Il peut aussi régler la machine pour qu’elle démonte le géant sans dommage, à condition qu’un volontaire reste assis à son pied jusqu’à sa mort. Si les personnages ne font rien ou repartent sans avoir choisi, le géant reprend sa marche à l’aube et leur monde disparaît.
        </p>
        <p>
          La partie comporte très peu de jets et aucun combat. Les personnages se reposent, consultent leurs alliés et leurs anciens ennemis, prennent leur décision, puis rentrent chez eux. Un épilogue situé un an plus tard montre ce que chacun est devenu.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le Pylône tire sa force du fragment, le petit cristal bleu découvert au scénario 6. Ce cristal se vide au cours de la nuit et s’éteindra à l’aube. En temps normal, le géant s’arrête aussi lorsque Masser brille dans le ciel, mais la nouvelle lune commence la nuit prochaine et la fera disparaître pendant trois jours. Rien ne retiendra alors le Numidium.
        </p>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj>, un très vieux Haut-Elfe, enseignait autrefois la magie. Il a envoyé soixante élèves à la guerre contre l’Empire, et quatre seulement en sont revenus. Il voulait se servir du Pylône pour donner au monde une autre histoire, sans Empire et sans guerre, dans laquelle les autres auraient survécu. Les quatre rescapés sont devenus ses gardes. Ceux qui ont survécu à la bataille ont déposé les armes et souhaitent rentrer avec le groupe.
        </p>
        <p>
          Il y a plusieurs siècles, des explorateurs de l’Empire et des Khajiits, le peuple des hommes-chats, vivaient avec leurs enfants dans l’observatoire bâti au-dessus du Pylône. La machine leur fournissait de l’air tant que quelqu’un occupait le siège placé à son pied. Jazhira, la pilote de leur navire, s’y est assise pour deux mois et n’a jamais pu se relever. Son squelette s’y trouve encore, et son fantôme hante le dortoir.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Relisez les notes prises pendant la campagne et rassemblez les informations suivantes.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La Coque de l’Espoir de Cyrodiil.</strong> Le navire volant du groupe doit avoir au moins 2 points de Coque pour quitter Masser.</li>
          <li><strong>L’ancre de chaque personnage.</strong> Il s’agit du lieu ou de l’être cher qu’il a cherché des yeux au décollage, au scénario 12. Le Pylône peut la lui faire oublier.</li>
          <li><strong>Les engagements du groupe.</strong> Les promesses faites aux puissants de la capitale au scénario 8 servent pendant l’épilogue. Les avis donnés sur l’avenir de la machine, aux scénarios 10 et 12, sont rappelés aux personnages au moment de choisir (partie 3), puis pendant l’épilogue.</li>
          <li><strong>Les réponses des joueurs.</strong> Retrouvez ce que chaque personnage voulait réparer dans sa vie (scénario 11) et ce qu’il a répondu lorsque Vaelion lui a offert une autre vie (scénario 14).</li>
        </ul>
        <p>
          Si le fragment a été détruit ou perdu au scénario 14, ou si le groupe a refusé deux fois le voyage au scénario 10, le géant n’a jamais été arrêté et il ne reste aucune décision à prendre. Passez directement à « L’aube sans réponse », dans la partie 4.
        </p>

        <RuleBox title="L’horloge de la nuit" label="Règle">
          <p>
            Le temps qui reste avant l’aube est représenté par une horloge de six crans. Elle n’en compte que quatre si tous les personnages sont tombés pendant la bataille du scénario 14. Dessinez-la à la vue des joueurs et annoncez le coût d’une action avant qu’ils ne se décident.
          </p>
          <p>
            Réparer le navire, se soigner, enterrer un mort ou avoir une longue conversation coûte 1 cran. Si les personnages se séparent, toutes les scènes qui se déroulent en même temps ne coûtent ensemble que 1 cran. Les discussions sur l’avenir de la machine ne coûtent rien.
          </p>
          <p>
            Lorsque le dernier cran est coché, l’aube se lève. Laissez les joueurs terminer leur discussion, puis demandez-leur d’agir.
          </p>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Comme dans les scénarios précédents, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit avec une complication mineure. Les jets du dénouement (partie 4) suivent une règle plus sévère, qui est expliquée à cet endroit.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. La dernière nuit">
        <p>
          Le scénario commence dans la salle du Pylône, quelques minutes après la bataille. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le silence est revenu dans la salle, et des rayons dorés tombent toujours de la colonne. À son pied se trouvent un siège de pierre, occupé par un squelette au châle bleu, et un étau de métal aux mâchoires ouvertes.
          </p>
          <p>
            Au-dessus de vous flotte l’image de Nirn, votre monde. Un point de laiton brille au milieu d’une plaine obscure : c’est le géant, le pied levé au-dessus des toits. De minuscules lanternes quittent le village en file. Loin à l’est, une ligne claire borde la mer.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          Les lanternes sont celles des villageois en fuite. Précisez aux joueurs qu’ils ont toute la nuit pour s’éloigner et qu’ils seront hors de danger au matin. La ligne claire annonce le jour et se rapproche de la plaine à chaque cran.
        </p>
        <p>
          Le siège est celui du gardien, et le squelette est celui de Jazhira. L’étau est sorti du sol au réveil du Pylône. Les constructeurs de la machine l’ont prévu pour le cas où l’on en ferait mauvais usage : il suffit d’y écraser le fragment pour la détruire. Les rayons, enfin, pâlissent chaque fois que quelqu’un ment dans la salle. Rappelez-le aux joueurs, car leurs personnages peuvent ainsi éprouver la sincérité de Vaelion, de leurs alliés et du futur gardien.
        </p>

        <BookHeading>Se déplacer dans l’observatoire</BookHeading>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          Le Pylône réveillé remplit d’air le puits et l’observatoire, une grande salle ronde située juste au-dessus. Les personnages peuvent s’y déplacer sans lanterne magique. L’observatoire communique avec un dortoir, une serre et le couloir qui mène au navire. Jouez les rencontres suivantes dans l’ordre où les personnages se rendent sur place. Pour ouvrir la soirée, vous pouvez choisir deux personnages proches et demander à leurs joueurs ce que ces deux-là ne se sont jamais dit.
        </p>
        <p>
          Les grandes lames de pierre qui protègent le puits tournent peut-être encore depuis le scénario 14. Irius les arrête en descendant, à l’aide du volant du premier palier. S’il est mort, la première personne qui remonte doit atteindre ce volant en réussissant un jet d’Athlétisme DD 14. En cas d’échec, elle y parvient malgré tout, mais une lame lui inflige 1d10 dégâts.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le vieux savant à l’origine du voyage, rejoint le groupe dans la salle s’il est vivant, malgré sa cheville foulée. Il a rempli ses poches de pierres de lune pour sa sœur et les confie aux personnages, au cas où il ne rentrerait pas.
        </p>

        <BookHeading>Réparer l’Espoir de Cyrodiil</BookHeading>
        <p>
          Une réparation coûte 1 cran et rend 1 point de Coque au navire. Elle demande un jet de Savoir (Dwemers) DD 14. En cas d’échec, le point est regagné, mais le travail coûte 1 cran supplémentaire. Aucun jet n’est nécessaire si Helvion, le constructeur du navire, est vivant.
        </p>

        <BookHeading>Étudier la machine</BookHeading>
        <p>
          Un personnage peut consacrer 1 cran à l’étude du Pylône, avec un jet de Savoir (ciel et étoiles) ou d’Altération DD 15. En cas de réussite, son joueur pose une question sur l’une des deux solutions, à laquelle vous répondez avec franchise, et tout le groupe obtient un bonus de +2 aux jets du dénouement (partie 4).
        </p>
        <p>
          En cas d’échec, vous répondez à la question, mais le groupe n’obtient pas de bonus. Le personnage aperçoit en outre son ancre telle qu’elle serait un an plus tard, après la décision qu’il redoute le plus. Décrivez-lui cette image.
        </p>

        <BookHeading>Vaelion</BookHeading>
        <p>
          S’il est vivant, Vaelion est assis contre le mur de la salle. Il ne se battra plus, répond à voix basse à toutes les questions et ne ment pas. Il attend que les personnages aient discuté entre eux pour leur faire une proposition, décrite dans la partie 3.
        </p>
        <p>
          Lorsque les personnages s’approchent, l’un de ses gardes est en train de lui faire des reproches. Chaque matin, Vaelion récitait les noms des soixante élèves devant les quatre survivants, sans jamais leur demander comment ils allaient. L’archimage ne sait que répondre. Le garde prie alors les personnages de ramener son maître sur Nirn, car il craint de le voir continuer cet appel s’il reste seul ici.
        </p>
        <p>
          Si Vaelion est mort, une fouille permet de découvrir dans sa manche un carnet. Il y a recopié une page arrachée à un livre d’Irius, qui expose le prix des deux solutions (partie 2). Il connaissait donc ce prix avant la bataille.
        </p>

        <BookHeading>Larethil</BookHeading>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj> commandait l’attaque de Fort Brisegrès, la prison où la campagne a commencé. Ignorez cette rencontre si elle n’est pas venue sur Masser ou si elle est morte.
        </p>
        <p>
          Si le groupe l’a retournée contre Vaelion, elle attend dans l’observatoire, son épée posée à ses pieds. Le navire de l’archimage est hors d’usage, et elle demande une place à bord de l’Espoir. Elle veut retrouver à Alinor, la capitale des Hauts-Elfes, ses deux sœurs, qui n’ont plus qu’elle. En échange, elle promet de témoigner devant un tribunal du massacre de Fort Brisegrès. Si on lui fait répéter cette promesse dans la salle du Pylône, les rayons ne pâlissent pas. Elle accepte également d’être ramenée prisonnière.
        </p>
        <p>
          Si elle s’est battue aux côtés de Vaelion jusqu’au bout, elle se cache dans l’épave de leur navire, à une heure de marche. Aller la chercher coûte 1 cran. Elle n’oppose aucune résistance et demande seulement si son maître est vivant.
        </p>
        <p>
          Les quelques mages qui servaient à bord du navire de Vaelion se rendent eux aussi et gagnent l’Espoir avant le départ. Il y a assez de place à bord pour tout le monde.
        </p>

        <BookHeading>Jazhira</BookHeading>
        <p>
          Le fantôme de Jazhira recoud des hamacs d’enfants dans le dortoir. Comme beaucoup de Khajiits, elle parle d’elle-même à la troisième personne. Elle seule peut décrire la vie d’un gardien. Elle raconte qu’elle a souvent regretté son choix, surtout lorsqu’elle entendait jouer les enfants qui ne descendaient pas la voir, et que les visites de ceux qui venaient lui raconter leur journée l’ont aidée à tenir. Elle regarde ensuite les personnages un par un. « Et lequel d’entre vous va rester en bas ? »
        </p>
        <p>
          Si le groupe ne l’a jamais rencontrée, elle apparaît près du siège au moment où le prix des deux solutions est révélé (partie 2), vêtue du même châle bleu que le squelette. Elle se présente et relate ses années de garde. Elle ignore alors qu’elle est morte : elle se souvient de s’être endormie un soir, puis de l’arrêt de la machine, et ne comprend pas pourquoi ses mains traversent la pierre. Elle évite pourtant de regarder le siège. Les personnages décident s’ils lui apprennent la vérité.
        </p>

        <BookHeading>Enterrer Jazhira</BookHeading>
        <p>
          Il faut déplacer le squelette avant que quelqu’un d’autre ne puisse occuper le siège. Il reste une place au fond de la serre, parmi les tombes des anciens habitants. L’enterrement coûte 1 cran, et le fantôme y assiste depuis l’entrée.
        </p>
        <p>
          Si Jazhira sait qu’elle est morte, elle demande à reposer auprès de son fils. Dans le cas contraire, elle reconnaît son châle, lit les prénoms gravés sur les pierres et comprend enfin ce qui lui est arrivé. Notez qu’elle connaît désormais la vérité, car elle pourra tenir compagnie au nouveau gardien.
        </p>
      </BookSection>

      <BookSection title="2. Le prix des deux solutions">
        <p>
          Jouez cette scène dès qu’un personnage pose une question sur la machine ou s’approche du siège ou de l’étau, et au plus tard lorsqu’il reste 2 crans avant l’aube. Elle ne coûte aucun cran.
        </p>
        <p>
          Trois lignes de lettres s’allument l’une après l’autre sur la colonne. Faites lire chacune d’elles par un joueur différent. Si un personnage entend les pensées du Pylône depuis la défaite du groupe au scénario 14, il connaît chaque phrase avant qu’elle ne s’allume.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>« Je tiens le géant. Je tiens les lunes. »</li>
          <li>« Brisez-moi, et tout ce que je tiens reçoit le coup. »</li>
          <li>« Épargnez-moi, et quelqu’un devra rester me garder. »</li>
        </ul>
        <p>
          Laissez les joueurs interpréter ces phrases. Irius confirme ou corrige leurs hypothèses avec l’aide de la magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, une grande savante de la magie, spécialiste des cristaux bleus. Calara comprend que des lunes endommagées affaibliraient la magie. Or, à l’hospice de la Cité impériale, six cents malades ne survivent que grâce à des sorts. La sœur d’Irius travaille dans cet hospice. Le savant a refait trois fois ses calculs et demande à Calara de les vérifier, dans l’espoir de s’être trompé.
        </p>
        <p>
          Si l’un des deux est absent, l’autre donne toutes les explications. Si aucun des deux n’est là, Vaelion remet son carnet aux personnages, ou ceux-ci le trouvent sur son corps.
        </p>
        <p>
          Communiquez ensuite aux joueurs la totalité du tableau suivant, même s’ils ne posent pas de questions. Ils doivent connaître toutes les conséquences avant de choisir.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th></th>
                <th>Détruire le Pylône</th>
                <th>Installer un gardien</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Comment</strong></td>
                <td>Un personnage écrase le fragment dans l’étau.</td>
                <td>Un volontaire, personnage ou allié, s’assoit dans le siège.</td>
              </tr>
              <tr>
                <td><strong>Le Numidium</strong></td>
                <td>Il est brisé à jamais.</td>
                <td>Il se démonte pièce par pièce. Il se reconstruit si le gardien se lève ou meurt sans remplaçant.</td>
              </tr>
              <tr>
                <td><strong>Le village</strong></td>
                <td>Le géant s’écroule dessus. Les habitants sont saufs, mais perdent leurs maisons.</td>
                <td>Il est intact.</td>
              </tr>
              <tr>
                <td><strong>Les lunes et la mer</strong></td>
                <td>Les lunes se dérèglent, et la mer avec elles. Des ports entiers sont noyés sans avertissement.</td>
                <td>Rien ne change.</td>
              </tr>
              <tr>
                <td><strong>Les Khajiits</strong></td>
                <td>La forme des lunes à la naissance détermine le corps d’un Khajiit, qui peut devenir plus grand qu’un cheval ou rester petit comme un chat. Les parents ne pourront plus le prévoir.</td>
                <td>Rien ne change.</td>
              </tr>
              <tr>
                <td><strong>La magie</strong></td>
                <td>Elle faiblit pendant des années. Des malades maintenus en vie par des sorts vont mourir.</td>
                <td>Rien ne change.</td>
              </tr>
              <tr>
                <td><strong>Le groupe</strong></td>
                <td>Tout le monde peut rentrer.</td>
                <td>Le gardien passe sa vie sur Masser. La machine le nourrit, mais il vieillit. Il voit Nirn à distance et peut recevoir des visiteurs.</td>
              </tr>
              <tr>
                <td><strong>Le risque</strong></td>
                <td>Aucun par la suite. Le géant ne reviendra pas.</td>
                <td>Le géant obéit au gardien, qui peut le remonter et le faire marcher. Il faut donc une personne de confiance.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Un gardien peut être remplacé, mais l’échange exige un cristal plein, qui maintient la machine éveillée entre le départ de l’un et l’arrivée de l’autre. Le fragment sera vide à l’aube et mettra un an à se remplir.
        </p>

        <BookHeading>Les questions des joueurs</BookHeading>
        <p>
          <strong>La pierre qui fait voler le navire peut-elle remplacer le fragment ?</strong> Non. Elle est grosse comme une tête, l’encoche n’a que la taille d’un pouce, et la pierre exploserait si on la taillait.
        </p>
        <p>
          <strong>Jazhira peut-elle reprendre sa place ?</strong> Non. Le siège exige une personne vivante.
        </p>
        <p>
          <strong>Peut-on y contraindre un prisonnier ?</strong> Non. Le siège n’accepte qu’un véritable volontaire. Larethil et les gardes de Vaelion refusent, car ils ont des proches qui les attendent sur Nirn.
        </p>
        <p>
          <strong>Peut-on détruire la machine plus tard ?</strong> Oui, tant que le siège est occupé. L’étau fonctionne même si le fragment est vide. Sans gardien, le Pylône libère le géant à l’aube, et le détruire après cela n’endommagerait plus que les lunes.
        </p>
        <p>
          <strong>Combien de temps peut-on attendre pour la détruire ?</strong> Trois jours. Passé ce délai, le gardien et la machine sont liés pour toujours, et détruire le Pylône tuerait le gardien, même s’il a cédé sa place entre-temps.
        </p>
        <p>
          <strong>Peut-on fondre les pièces du géant démonté ?</strong> Cela ne sert à rien. Le Numidium est constitué de pièces issues de plusieurs histoires du monde. Une pièce fondue dans celle-ci existe toujours dans une autre et réapparaît dès que le siège est vide.
        </p>
        <p>
          <strong>Peut-on choisir une histoire du monde sans Numidium ?</strong> Oui, et c’était l’intention de Vaelion. Irius explique qu’il faudrait accepter cette histoire tout entière, avec d’autres habitants. Ni sa sœur ni les personnages n’y existeraient peut-être. Si les joueurs retiennent cette idée, prévenez-les qu’elle met fin à la campagne, puis passez à « Un rocher sous la pluie », dans la partie 8.
        </p>
      </BookSection>

      <BookSection title="3. La décision">
        <p>
          Cette discussion est l’aboutissement de la campagne et se joue sans jet. Chaque allié donne son avis une seule fois, puis laisse parler les personnages. N’intervenez que pour rappeler un fait oublié.
        </p>
        <p>
          Le groupe peut retenir l’une des décisions suivantes. La dernière colonne indique la partie à jouer ensuite.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Décision</th>
                <th>Ce qu’elle entraîne</th>
                <th>Suite</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Détruire le Pylône</td>
                <td>Le géant est brisé, les lunes et la magie sont atteintes, le groupe rentre au complet.</td>
                <td>Partie 4, « Détruire le Pylône »</td>
              </tr>
              <tr>
                <td>Installer un gardien</td>
                <td>Le géant est démonté, Nirn est épargnée, un personnage ou un allié reste sur Masser.</td>
                <td>Partie 4, « Installer un gardien »</td>
              </tr>
              <tr>
                <td>Installer un gardien et promettre de le relever</td>
                <td>Comme ci-dessus, avec l’espoir d’un remplacement au bout d’un an.</td>
                <td>Partie 4, « Installer un gardien »</td>
              </tr>
              <tr>
                <td>Évacuer des ports, puis détruire le Pylône</td>
                <td>Un gardien tient la machine pendant trois jours, puis elle est détruite. Moins de gens meurent, mais le gardien perd une partie de lui-même.</td>
                <td>« Évacuer les ports », ci-dessous</td>
              </tr>
              <tr>
                <td>Confier le siège à Vaelion ou choisir une autre histoire du monde</td>
                <td>Le monde des personnages disparaît.</td>
                <td>Partie 8, « Un rocher sous la pluie »</td>
              </tr>
              <tr>
                <td>Ne rien décider avant l’aube, ou quitter Masser sans agir</td>
                <td>Le géant reprend sa marche, et le monde des personnages disparaît en trois jours.</td>
                <td>Partie 4, « L’aube sans réponse »</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Les alliés qui peuvent devenir gardiens</BookHeading>
        <p>
          Irius, Calara, Vedran et Helvion peuvent prendre place dans le siège s’ils sont vivants. Aucun ne le propose de lui-même : un personnage doit le leur demander directement. Annoncez alors au joueur ce que le groupe perdrait avec cet allié.
        </p>
        <p>
          <strong>Irius</strong> accepte aussitôt, car il rêve depuis vingt ans de vivre sur Masser. Il affirme que personne ne lui manquera, mais les rayons pâlissent, et il admet qu’il pensera à sa sœur. Lui seul sait calculer une traversée. S’il reste, il faudra former un autre savant avant de pouvoir revenir.
        </p>
        <p>
          <strong>Calara</strong> accepte si les personnages promettent de veiller sur ses élèves restés à bord du navire, Aude, Tibère et le jeune Corvus, s’il est encore en vie. Elle leur fait répéter chaque prénom. Sans elle, l’hospice perd sa meilleure mage.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, l’envoyé d’une grande Maison des Elfes noirs, accepte pour s’acquitter d’une dette si le groupe l’a rattrapé au-dessus d’un cratère au scénario 13. Il demande aux personnages de citer son nom devant les anciens de sa Maison, puis d’expliquer à sa fille pourquoi il n’est pas rentré. Si l’accident n’a pas eu lieu, il ne leur doit rien et refuse, car sa fille l’attend en Morrowind.
        </p>
        <p>
          <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong>, l’artificier du navire, avoue qu’il a peur. Il accepte si les personnages jurent de venir le remplacer, et surveille les rayons pendant qu’ils répondent. S’ils pâlissent, il refuse. S’il reste, le groupe devra trouver un autre constructeur pour revenir le chercher.
        </p>

        <BookHeading>L’avis de Silene</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne qui accompagne le groupe, défend la destruction du Pylône. Elle a passé sa vie à s’introduire dans des lieux réputés imprenables et sait que celui-ci finira par être pris, quel que soit le nombre de ses défenseurs. Si on lui propose le siège, elle éclate de rire. « Moi, là-dedans ? Au bout de six mois, j’ouvre au premier qui frappe. » Si elle est morte au scénario 14, exposez vous-même son argument aux joueurs, afin que chaque solution ait son défenseur.
        </p>

        <BookHeading>La proposition de Vaelion</BookHeading>
        <p>
          S’il est vivant, Vaelion parle le dernier. Il offre de devenir gardien pour qu’aucun membre du groupe n’ait à vieillir sur Masser. Il rappelle qu’il connaît la machine mieux que quiconque et que personne ne l’attend sur Nirn. Les rayons ne pâlissent pas, car tout cela est vrai.
        </p>
        <p>
          Il omet cependant de préciser que le gardien commande au géant. Si un personnage lui demande ce qu’il ferait de ce pouvoir, il répond franchement : il achèverait son œuvre et ferait disparaître l’Empire pour que ses élèves vivent. Si personne ne pose la question, un allié s’étonne de son silence à ce sujet. Les joueurs peuvent accepter la proposition, mais ils doivent en connaître la conséquence.
        </p>
        <p>
          Si Vaelion prend le siège, il tient parole et laisse partir le groupe, au besoin en ouvrant un portail vers Nirn. Il remet ensuite le géant en marche, et un monde sans Empire remplace celui des personnages. Passez à « Un rocher sous la pluie », dans la partie 8.
        </p>

        <BookHeading>Relever le gardien</BookHeading>
        <p>
          Le groupe peut jurer au gardien de venir le remplacer dans un an, lorsque le cristal sera de nouveau plein. Il lui faudra pour cela un navire, un constructeur et un savant, que l’Empire cherchera à s’approprier. En attendant, Jazhira tient compagnie au gardien si elle se sait morte. Sinon, elle continue de guetter le retour des siens dans le dortoir et ne descend pas.
        </p>

        <BookHeading>Évacuer les ports</BookHeading>
        <p>
          Cette solution exige que l’Espoir ait au moins 2 points de Coque. Un gardien prend place dans le siège pour trois jours, en compagnie d’une autre personne, et le reste du groupe retourne sur Nirn. Chaque joueur dont le personnage est rentré choisit un port, que celui-ci a le temps de faire évacuer. Le troisième jour, le gardien ouvre un portail vers Nirn, son compagnon écrase le fragment dans l’étau, et tous deux franchissent le portail.
        </p>
        <p>
          Les autres ports sont noyés, et les lunes comme la magie subissent tous les effets de la destruction. Seul le village au pied du géant est épargné, puisque celui-ci est déjà démonté. De plus, le gardien est encore lié à la machine au moment du choc. Un personnage y perd son ancre, et un allié toute sa mémoire. Annoncez cette perte aux joueurs avant le départ du navire. Jouez ensuite « Installer un gardien » (partie 4), puis le retour, et décrivez dans l’épilogue le monde où le Pylône est détruit.
        </p>
        <p>
          Les joueurs peuvent imaginer d’autres plans. Acceptez-les s’ils comportent un prix comparable.
        </p>

        <BookHeading>Si le groupe ne parvient pas à s’accorder</BookHeading>
        <p>
          Demandez à chaque joueur de poser un jeton du côté du siège ou du côté de l’étau. Ce vote n’engage personne, mais il montre où en est le débat. Invitez ensuite deux joueurs du même avis à exposer leurs raisons, qui sont souvent différentes.
        </p>
        <p>
          Si un personnage tente d’agir seul, interrompez l’action au moment où il touche l’étau ou le siège et rouvrez la discussion. Ne recourez aux dés que si toute la table accepte de trancher ainsi. Le personnage et celui qui veut le retenir font alors chacun un seul jet de Discours ou d’Athlétisme. Le résultat le plus élevé l’emporte, et une égalité profite à celui qui retient. Si le personnage l’emporte, son geste vaut décision pour tout le groupe. S’il perd, il est arrêté à temps et le débat reprend.
        </p>

        <BookHeading>Le sort de Vaelion</BookHeading>
        <p>
          Si l’archimage est vivant, le groupe doit également décider de son sort. Ramené sur Nirn, il accepte d’être jugé. Abandonné dans la salle pendant la destruction du Pylône, il ne cherche pas à fuir et meurt sous les décombres.
        </p>
        <p>
          Les personnages peuvent aussi le laisser sur Masser avec le gardien, mais prévenez-les du danger : nul ne peut arracher un gardien à son siège, mais on peut le tuer et prendre sa place. S’ils acceptent ce risque, Vaelion vient chaque jour s’asseoir face au gardien. Pendant l’épilogue, demandez au joueur du gardien comment ils passent leurs soirées.
        </p>
      </BookSection>

      <BookSection title="4. Le dénouement">
        <p>
          Le plan des personnages réussit quoi qu’il arrive. Dites-le aux joueurs avant qu’ils ne lancent les dés : les jets déterminent seulement ce que cette réussite leur coûte.
        </p>
        <p>
          Chaque joueur, à l’exception de celui du futur gardien, décrit comment son personnage participe et effectue un seul jet DD 15. Il utilise la compétence de son choix, celle qui représente le mieux ce que son personnage est devenu, et explique pourquoi. Le bonus de +2 obtenu en étudiant la machine s’applique à ces jets.
        </p>
        <p>
          <strong>Si le groupe détruit le Pylône,</strong> la machine projette en se brisant des éclairs vers Nirn, et chaque personnage tente d’en détourner un. Son joueur nomme le lieu ou le peuple qu’il protège, par exemple un port ou un hospice. En cas de réussite, le choc l’épargne. S’il manque de 1 à 4 points, le lieu est sauvé, mais le Pylône prend quelque chose au personnage. S’il manque au moins 5 points, le lieu est perdu, et le Pylône prend tout de même quelque chose au personnage.
        </p>
        <p>
          <strong>Si un gardien prend le siège,</strong> les autres personnages remettent en place les anneaux de pierre qui entourent la colonne, en les poussant à l’épaule. En cas de réussite, le personnage a également le temps d’offrir un présent au gardien, comme un livre, une plante ou une chanson. Si le jet est inférieur au DD, même d’un seul point, l’anneau se met en place, mais le Pylône prend quelque chose au personnage.
        </p>
        <RuleBox title="Ce que prend le Pylône" label="Règle">
          <p>
            Pour chaque jet inférieur au DD, le joueur choisit l’une des pertes suivantes. Le groupe ne peut pas subir la même perte plus de deux fois.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Le navire est endommagé.</strong> L’Espoir perd 1 point de Coque. Cette perte ne peut pas être choisie si sa Coque est déjà à 0, ni si elle la fait passer sous 2 points alors que le groupe doit encore évacuer les ports.</li>
            <li><strong>Un allié est blessé.</strong> Il s’interpose devant un éclair ou se fait prendre la main sous un anneau, et survit avec une infirmité que le joueur décrit.</li>
            <li><strong>Le personnage oublie son ancre.</strong> Rayez-la de sa feuille. Ses compagnons, eux, s’en souviennent.</li>
          </ul>
        </RuleBox>

        <BookHeading>Détruire le Pylône</BookHeading>
        <p>
          Demandez aux joueurs quel personnage serre l’étau, puis lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le cristal éclate entre les mâchoires de métal, et une poussière bleue se répand sur le sol. Un son aigu emplit la salle. Sur l’image de Nirn, le géant se brise en deux et s’effondre sur le village.
          </p>
          <p>
            L’image disparaît, puis le son s’arrête net. Une fissure s’ouvre sous le siège, et une lumière bleue s’en échappe pour gagner la voûte. Les premiers blocs se détachent.
          </p>
        </ALire>
        <p>
          La salle s’effondre. Demandez à chaque joueur ce que son personnage emporte ou qui il aide à sortir, Vaelion compris, puis décrivez la fuite sans demander de jet. Prévenez tout personnage qui souhaite rester qu’il y mourra.
        </p>
        <p>
          En haut du puits, la lourde porte ronde est en train de se refermer. Jazhira la retient avec le peu de force que le réveil du Pylône lui a rendu et presse les personnages de passer. Si l’un d’eux lui propose de les suivre, elle refuse, car elle est ici chez elle. Laissez au groupe le temps de lui répondre. La porte se referme derrière le dernier personnage, et la berceuse qu’elle chantait s’interrompt.
        </p>
        <p>Le Pylône et le Numidium n’existent plus. Poursuivez avec la partie 5.</p>

        <BookHeading>Installer un gardien</BookHeading>
        <p>
          Si les os de Jazhira occupent encore le siège, les personnages les enveloppent dans son châle et les déposent à l’écart. Le gardien doit ensuite accepter sa charge à voix haute sous les rayons, qui pâlissent s’il n’est pas sincère. Demandez à son joueur comment le personnage prend place, puis lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Les rayons quittent les murs et se rassemblent autour du siège. Le chant de la colonne descend peu à peu jusqu’à une note grave et régulière.
          </p>
          <p>
            Sur l’image de Nirn, une plaque de laiton se détache du géant, puis des centaines d’autres, qui se posent sans bruit dans les champs. Il ne reste bientôt rien au-dessus du village, dont tous les toits sont intacts. Sur la route, les lanternes font demi-tour.
          </p>
        </ALire>
        <p>
          Il suffit désormais au gardien de penser à un endroit de Nirn pour le voir d’en haut. Demandez à son joueur quel lieu il regarde en premier. S’il s’agit d’un allié, Irius cherche la fenêtre de sa sœur à l’hospice, et Vedran la maison de sa fille.
        </p>
        <p>
          Laissez ensuite les personnages faire leurs adieux. S’ils hésitent, demandez au gardien quel objet il souhaite garder et qui il faut prévenir de son absence. Poursuivez avec la partie 5.
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Si le groupe ne détruit pas le Pylône et ne trouve pas de volontaire, prévenez les joueurs que l’aube se lève et que cette issue est la pire de toutes. Prévenez-les de la même façon si les personnages veulent quitter Masser sans avoir rien décidé. S’ils maintiennent leur position, décrivez ce qui suit. Les personnages y assistent sur l’image de Nirn ou depuis leur navire, ou de leurs propres yeux s’ils n’ont jamais quitté leur monde.
        </p>
        <p>
          Au lever du jour, le géant achève son pas et écrase le village. S’il n’avait jamais été arrêté, il poursuit simplement sa route. Il marche encore la nuit suivante, sous un ciel sans lune. Derrière lui, les villes changent de nom et de rues, et des habitants trouvent une famille inconnue dans leur propre maison. Le troisième jour, le monde des personnages a cessé d’exister.
        </p>
        <p>
          Terminez avec « Un rocher sous la pluie », dans la partie 8. Si le groupe se trouve encore sur Masser, vous pouvez aussi poursuivre la campagne avec les derniers survivants de ce monde, qui disposent d’une serre pleine d’air et de leur navire, à réparer s’il ne vole plus. Des textes écrits en marge des jeux Elder Scrolls décrivent une catastrophe semblable, appelée <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="5. Le retour">
        <p>
          La manière dont les personnages quittent Masser dépend de la Coque de l’Espoir et de la décision prise. Jouez une seule des scènes suivantes.
        </p>

        <BookHeading>Le navire peut voler</BookHeading>
        <p>
          Avec au moins 2 points de Coque, l’Espoir décolle. L’aller exigeait l’alignement des deux lunes, mais Nirn attire le navire au retour, et il suffit de se laisser descendre.
        </p>
        <p>
          Si un gardien occupe le siège, la traversée dure une nuit et se déroule sans incident. Les personnages voient la lumière bleue du Pylône rapetisser au pied du cratère, puis le navire se pose dans un pré.
        </p>
        <p>
          Si le Pylône est détruit, la pierre qui porte le navire a perdu une partie de sa force et cède à l’approche du sol. Tous les personnages doivent faire planer l’Espoir et effectuent un jet de groupe d’Athlétisme ou de Survie DD 14, que la moitié d’entre eux au moins doit réussir. En cas de réussite, le navire se pose sur un lac et glisse jusqu’à la rive. En cas d’échec, il s’écrase dans un champ et ne volera plus jamais. Chaque personnage subit alors 2d6 dégâts, qui ne peuvent pas le tuer.
        </p>

        <BookHeading>Le navire est hors d’usage et un gardien occupe le siège</BookHeading>
        <p>
          Avec 0 ou 1 point de Coque, l’Espoir ne peut pas décoller. Le gardien peut ouvrir un portail vers Nirn, une seule fois. Les personnages le traversent un par un et arrivent dans un pré, tandis que le gardien maintient l’ouverture. Précisez aux joueurs qu’il pourrait encore se lever et les suivre, mais que le géant se reconstruirait aussitôt. Une fois le dernier personnage passé, laissez au joueur du gardien le temps de réagir.
        </p>
        <p>
          L’Espoir est perdu. Il faudra construire un autre navire pour revenir un jour.
        </p>

        <BookHeading>Le navire est hors d’usage et le Pylône est détruit</BookHeading>
        <p>
          Avec 0 ou 1 point de Coque et sans gardien, le groupe est bloqué sur Masser. L’épave du navire de Vaelion, à une heure de marche vers l’ouest, fournit le bois, le métal et les voiles nécessaires à la réparation de l’Espoir, qui dure plusieurs mois. La pierre affaiblie suffit pour le décollage, et le navire redescend en planant.
        </p>
        <p>
          Pendant ces mois, les survivants logent dans la serre, la seule pièce où il reste de l’air. Ils ne peuvent sortir qu’avec une lanterne magique, et comme il y en a très peu, ils se disputent les sorties. Demandez à chaque joueur ce qui a aidé son personnage à tenir et avec qui il s’est brouillé.
        </p>
      </BookSection>

      <BookSection title="6. L’arrivée au bastion">
        <p>
          Les personnages terminent leur route à pied et atteignent un matin le bastion, la forteresse où l’Espoir a été construit.
        </p>
        <ALire>
          <p>
            L’air sent l’herbe mouillée. Après la légèreté de la lune, chaque pas pèse. Un coq chante dans la campagne, et le ciel commence à pâlir.
          </p>
          <p>
            Le bastion se dresse au bout du chemin. Une lanterne brûle au-dessus de la porte, et quelqu’un dort contre le battant, enveloppé dans une couverture. Au bruit d’une pierre qui roule, la silhouette se lève et porte la main à son épée. Puis elle vous reconnaît, et se met à vous compter.
          </p>
        </ALire>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, qui tenait le registre des prisonniers à Fort Brisegrès, avait promis de garder cette porte jusqu’au retour du groupe. Si elle est morte, le caporal Tarn, un pêcheur d’Anvil qui a combattu aux côtés des personnages, veille à sa place et joue son rôle dans toute la scène. Dalia demande qui manque et laisse les joueurs répondre. Elle doit ensuite rédiger un rapport pour la légate Serena, la générale responsable de l’expédition, et prie les personnages de le lui dicter.
        </p>
        <p>
          <strong>Si le Pylône est détruit,</strong> elle leur apprend que, depuis la veille, les guérisseurs du bastion ratent un sort sur deux et que la mer a envahi les rues d’un port. Elle demande s’ils connaissaient ces conséquences avant d’agir et note leur réponse mot pour mot.
        </p>
        <p>
          <strong>Si un gardien occupe le siège,</strong> elle inscrit son nom et lève les yeux vers l’endroit où devrait se trouver Masser. La nouvelle lune la rend invisible, et sa lumière n’apparaîtra que dans trois nuits. Dalia ajoute au rapport que le gardien devra être relevé, afin que nul ne puisse prétendre l’ignorer, et demande qui veut signer avec elle.
        </p>
        <p>
          Si l’armée des Hauts-Elfes encerclait le bastion au moment du départ, ses tentes sont vides. Les soldats se sont enfuis de nuit en apprenant la perte du géant. Si le groupe est resté plusieurs mois sur Masser, tout le monde le croyait mort, sauf Dalia, qui a continué de veiller chaque nuit. Les malheurs qu’elle rapporte durent alors depuis des mois.
        </p>
        <p>
          Faites une pause après cette scène et profitez-en pour choisir les visiteurs de l’épilogue.
        </p>
      </BookSection>

      <BookSection title="7. Un an plus tard">
        <p>
          L’épilogue dure environ une heure. Décrivez en quelques minutes l’état du monde, puis jouez une courte scène avec chaque personnage. Terminez par la visite au gardien, s’il y en a un.
        </p>

        <BookHeading>Le monde si le Pylône est détruit</BookHeading>
        <p>
          Une longue cicatrice bleue traverse Masser. Les Hauts-Elfes, privés de leur géant et de l’essentiel de leur magie, ne sont plus en état de faire la guerre. Les marées sont imprévisibles, et les pêcheurs dorment dans leurs barques de peur de les perdre. Les guérisseurs réapprennent à soigner par les plantes. Si vous jouez d’autres aventures dans ce monde, tous les sorts y coûtent le double pendant des années.
        </p>
        <p>
          Les personnages sont accueillis en héros dans la plupart des auberges. Dans un port noyé, que vous nommez, un aubergiste leur demande en revanche s’ils connaissaient les conséquences de leur geste. Montrez aussi les lieux qu’ils ont protégés pendant le dénouement, ceux qu’ils n’ont pas pu sauver et les ports qu’ils ont fait évacuer.
        </p>

        <BookHeading>Le monde si un gardien occupe le siège</BookHeading>
        <p>
          Un point bleu brille sur Masser par nuit claire, et les enfants l’appellent par le nom du gardien. Les paysans de Cyrodiil trouvent des engrenages dans leurs champs. Les Hauts-Elfes ont signé une trêve, mais leur armée est intacte.
        </p>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena</Pnj> veut envoyer des soldats sur Masser afin que l’Empire soit seul maître du géant. Son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, préférerait étouffer l’affaire. Tous deux ont écrit aux personnages pour obtenir leur soutien. Demandez aux joueurs s’ils ont consulté le gardien avant de répondre.
        </p>

        <BookHeading>Les scènes individuelles</BookHeading>
        <p>
          Jouez ces scènes l’une après l’autre. Un soir, le personnage lève les yeux vers Masser. Demandez à son joueur où il se trouve et à quoi ressemble désormais sa vie. Rappelez-lui ce que son personnage voulait réparer, au scénario 11, et demandez s’il y est parvenu. Si Vaelion lui a offert une autre vie au scénario 14, relisez-lui la réponse qu’il avait donnée et demandez-lui s’il y pense encore.
        </p>
        <p>
          On frappe alors à la porte. Jouez la visite d’une vieille connaissance pendant cinq à dix minutes, puis passez au joueur suivant. Prévoyez un visiteur par joueur, deux au maximum. Vérifiez que le visiteur a rencontré le groupe et qu’il est vivant, libre et revenu de Masser.
        </p>
        <p>
          Le tableau suivant aide à choisir. Pour chaque personnage, retenez la première ligne qui lui correspond. Gardez la visite de Nilo pour la fin de ces scènes, avec tous les joueurs réunis.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Le personnage…</th>
                <th>Visiteur</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>a donné son nom au capitaine des démons</td><td>Le kynreeve</td></tr>
              <tr><td>a promis à Jazhira de chercher les siens</td><td>« La chanson de Jazhira »</td></tr>
              <tr><td>a promis à Vedran d’écrire le récit du voyage</td><td>La fille de Vedran</td></tr>
              <tr><td>devait une histoire à Joss au scénario 3</td><td>Joss</td></tr>
              <tr><td>a été volé par S’rifa au scénario 3</td><td>S’rifa</td></tr>
              <tr><td>a négocié avec un puissant de la capitale</td><td>Ce puissant</td></tr>
              <tr><td>a épargné un ennemi ou lui en veut encore</td><td>Cet ennemi</td></tr>
              <tr><td>n’est concerné par aucune de ces lignes</td><td>Dalia, Livia ou Ammar</td></tr>
            </tbody>
          </table>
        </div>

        <BookHeading>Les amis du groupe</BookHeading>
        <p>
          <strong>Dalia</strong> rend au personnage la feuille qu’elle lui avait fait remplir avant le départ, avec le nom de la personne à prévenir s’il ne revenait pas, et demande s’il est allé voir cette personne. Elle a aussi apporté le registre de Brisegrès, ouvert à la page où figure son crime, et lui tend une plume pour qu’il la corrige. Si elle est morte, Tarn apporte la feuille et le registre.
        </p>
        <p>
          <strong><Pnj slug="srifa">S’rifa</Pnj></strong>, la contrebandière khajiite évadée avec le groupe, rapporte l’objet qu’elle a volé au personnage au scénario 3. « S’rifa vous l’a gardé au chaud. Un voleur aurait pu le prendre. » Elle espère être pardonnée et invitée à dîner, mais ne parle que du dîner.
        </p>
        <p>
          <strong><Pnj slug="ammar-al-rihad">Ammar</Pnj></strong>, le comptable dont les documents ont tout déclenché, réunit sur la table les deux moitiés de son petit bâton en os. Il veut savoir si son vol a servi à quelque chose. Si les Hauts-Elfes l’avaient capturé, il vient d’être libéré et n’a jamais livré le nom de son contact. S’il est mort, ce contact, Celinne ou Salim, apporte l’autre moitié et pose la question à sa place.
        </p>
        <p>
          <strong>Livia</strong>, la messagère du scénario 10, vient avec sa fille Junia, âgée de cinq ans, qui la reconnaît désormais de loin. Elle propose une partie de cartes et cherche un compagnon de route pour son prochain courrier. Si Livia s’est noyée dans le fleuve, la grand-mère de Junia amène l’enfant, qui voudrait apprendre à jouer aux cartes comme sa mère.
        </p>
        <p>
          <strong>Joss</strong>, le fils de l’aubergiste de Puits-Maigre, réclame l’histoire qu’un personnage lui aurait promise la veille de leur rencontre. Cette promesse a été faite dans une autre histoire du monde, et l’enfant s’en souvient toujours. Laissez le joueur commencer le récit. Si le village a sonné la cloche ou si l’on s’est battu sur la place au scénario 3, Joss raconte aussi que les Hauts-Elfes sont revenus se venger pendant l’hiver. Les tours de garde ont donné l’alerte à temps, et les habitants les ont repoussés avec les lances du forgeron Hadring.
        </p>
        <p>
          <strong>Nilo</strong>, le garçon d’Anvil qui comptait les voiles ennemies au scénario 9, sait à présent compter jusqu’à mille et tient à le prouver. Sa grand-mère Odalie l’accompagne. Si elle est morte dans l’attaque, il vient avec Dalia, qui l’a recueilli, ou avec une voisine si Dalia est morte elle aussi. Si la mer a noyé Anvil, Nilo raconte qu’il habite maintenant sur la colline. Il s’était endormi pendant le récit de l’évasion de Brisegrès et veut en connaître la fin. Les joueurs la racontent ensemble, et l’enfant les interroge sur chaque personne qu’ils oublient.
        </p>

        <BookHeading>Les compagnons de voyage</BookHeading>
        <p>
          <strong>Irius</strong> aide sa sœur à l’hospice, où il porte les plateaux. S’il y a un gardien, il a déjà calculé la date de la prochaine traversée. Il cherche une personne prudente pour vérifier ses chiffres et pour convaincre sa sœur de le laisser partir.
        </p>
        <p>
          <strong>Helvion</strong> déroule sur la table les plans d’un nouveau navire. Il demande au personnage d’y trouver un vrai défaut, puis de se porter volontaire pour l’essai.
        </p>
        <p>
          <strong>La fille de Vedran</strong> vient chercher le récit du voyage promis à son père, avec les erreurs et les morts. Elle le compare à la version des anciens de sa Maison, remarque un passage qu’ils ont supprimé et demande au personnage de venir le lire devant eux.
        </p>

        <BookHeading>Les puissants de la capitale</BookHeading>
        <p>
          Ne faites intervenir que les alliés gagnés au scénario 8. Serena et Silene souhaitaient la destruction du Pylône, Calara sa conservation et Vedran les restes du géant. Un visiteur déçu par la décision du groupe le dit ouvertement. Si les personnages avaient été francs avec lui, la dispute s’apaise vite. S’ils lui avaient menti, il refuse de s’asseoir et demande des explications.
        </p>
        <p>
          <strong>Serena</strong> avait exigé un rapport par semaine. Caeso se présente en son nom avec la liste des rapports manquants, celle des mensonges et du papier blanc. Si le groupe a caché une jeune déserteuse au scénario 10, la légate vient en personne. Elle sait tout, mais parle d’autre chose en attendant que le personnage avoue.
        </p>
        <p>
          <strong><Pnj slug="councilor-vicentius-daro">Daro</Pnj></strong>, le conseiller qui avait fait enfermer Ammar, rend au personnage l’objet qu’il avait reçu pour prix de son aide, la tablette ou le journal des Dwemers. Il demande en échange que son nom ne soit jamais cité. Si les personnages ont déjà parlé de lui en public, il ne vient pas, et affirme à qui l’interroge qu’il ne les a jamais rencontrés.
        </p>
        <p>
          <strong>Calara</strong> envoie ses élèves Aude, Corvus et Tibère, ou ceux qui ont survécu. Ils apportent son règlement, avec un signet pour chaque infraction commise par le groupe, et espèrent obtenir une place sur le prochain navire. Si les personnages avaient truqué l’essai du fragment au scénario 8, elle n’envoie personne.
        </p>
        <p>
          <strong>Silene</strong> attend dans la cuisine, dont la porte était pourtant fermée à clé. Elle avait interdit qu’on écrive son nom. S’il figure dans un document, elle demande une explication avant de le brûler. Dans le cas contraire, elle demande ce qu’il y a à manger. Si elle est morte, un inconnu souhaite se recueillir sur sa tombe.
        </p>
        <p>
          <strong>Vedran</strong> invite le personnage à l’essai d’une machine construite d’après sa copie du journal des Dwemers. Si le groupe en avait retiré des pages, la machine fonctionne à l’envers, et l’un des anciens réclame les pages manquantes.
        </p>
        <p>
          <strong>Tullus</strong>, le greffier démasqué au scénario 8, vendait des noms aux Hauts-Elfes pour payer les soins de son fils. C’est ici le personnage qui se rend chez lui. Si Tullus avait été arrêté, il vient d’être libéré. Si le groupe a protégé l’enfant, celui-ci est guéri et vient ouvrir en courant. Sinon, Tullus est seul dans un appartement silencieux et attend que le personnage parle le premier.
        </p>

        <BookHeading>Les anciens ennemis</BookHeading>
        <p>
          <strong><Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj></strong>, le mercenaire du scénario 7, tient une auberge avec Tomas et Linneve, avec celui des deux qui a survécu, ou seul. Il refuse que le personnage paie, attend le départ des derniers clients et lui demande s’il lui en veut encore.
        </p>
        <p>
          <strong>Larethil</strong> arrive à pied avec ses deux sœurs. Elle va témoigner devant un tribunal, au procès de Vaelion s’il est vivant, et risque elle-même une condamnation. Elle demande au personnage de l’accompagner et de raconter ce qu’il a vu.
        </p>
        <p>
          <strong><Pnj slug="agent-vaelor">Vaelor</Pnj></strong>, l’espion qui pourchassait le groupe, lui fait parvenir une adresse sans signature. Il n’a plus de maître et cherche du travail. En guise de recommandation, il présente son carnet de filature, dont les marges contiennent plusieurs portraits du personnage.
        </p>
        <p>
          <strong><Pnj slug="saboteur-lucan-meroval">Lucan</Pnj></strong>, le saboteur du navire, travaille dans un bureau de la ville sous un faux nom. Le personnage reconnaît sa voix alors qu’il aide une vieille dame à corriger une lettre. Lucan demande seulement qu’on le laisse la terminer.
        </p>
        <p>
          <strong><Pnj slug="inquisitor-syllandil">Syllandil</Pnj></strong>, l’inquisiteur, écrit une histoire de la guerre. Il soumet au personnage le chapitre consacré au groupe, qui contient une erreur par page, toujours à son propre avantage. Il est prêt à payer cher pour obtenir une signature au bas du texte.
        </p>
        <p>
          <strong><Pnj slug="operative-elyndor">Elyndor</Pnj></strong>, l’espion de la salle des casiers de Brisegrès, est devenu acteur. Pendant une représentation, il aperçoit le personnage dans le public et oublie son texte. Il l’implore du regard de lui souffler la suite.
        </p>

        <BookHeading>Le kynreeve</BookHeading>
        <p>
          Le kynreeve est l’officier des Daedra, les démons qui ont abordé le navire pendant la traversée. Parmi les siens, donner son nom revient à promettre un service. Il se présente chez le personnage qui lui a donné le sien et réclame son dû. Le joueur invente ce service et décide si son personnage s’en acquitte. Si le démon a plutôt gravé sa marque sur l’Espoir, que personne ne l’a effacée et que le navire est rentré, elle se met à rougeoyer une nuit dans le hangar vide.
        </p>

        <BookHeading>La chanson de Jazhira</BookHeading>
        <p>
          Cette scène concerne le personnage qui a promis à Jazhira de chercher la trace des siens, partis chercher du grain sur Nirn il y a plusieurs siècles. Deux fillettes, Nisha et Zaïra, étaient à bord de leur navire, qui n’est jamais revenu.
        </p>
        <p>
          Le personnage parcourt l’Elsweyr, le pays des Khajiits, avec la berceuse de Jazhira pour seul indice. Dans un village, une très vieille femme l’interrompt parce qu’il en oublie la fin. Dans la version qu’elle connaît, une tante est restée sur la lune, et deux petites filles descendent du ciel avec du grain plein les poches. Sa grand-mère tenait cette chanson de sa propre grand-mère, et elle remonte à une certaine Nisha. Les deux enfants sont donc arrivées vivantes.
        </p>
        <p>
          La vieille femme demande au personnage d’où il connaît cet air. Laissez le joueur lui répondre. Si un gardien occupe le siège, le Pylône lui a fait entendre la chanson, et il en transmet la fin à Jazhira. Si le Pylône est détruit, le personnage peut encore la chanter en regardant la lune.
        </p>

        <BookHeading>Les morts et les oubliés</BookHeading>
        <p>
          <strong>Si un personnage est mort,</strong> son joueur interprète l’un de ses proches, à qui un compagnon vient annoncer la nouvelle. Commencez la scène devant la porte, avant que le compagnon ne frappe.
        </p>
        <p>
          <strong>Si un personnage a oublié son ancre,</strong> confiez à un autre joueur le rôle de la personne oubliée, ou celui d’un voisin si l’ancre était un lieu. Elle rencontre le personnage dans la rue et lui demande où il était passé. Demandez ensuite si l’un de ses compagnons vient lui rappeler le nom qu’il a perdu.
        </p>
        <p>
          <strong>Si Vedran a disparu au-dessus du cratère</strong> au scénario 13, un personnage rapporte sa bague à sa fille, en Morrowind, le pays des Elfes noirs. Elle reconnaît le bijou et demande si son père a eu peur. Le joueur choisit sa réponse.
        </p>

        <BookHeading>La visite au gardien</BookHeading>
        <p>
          Jouez cette scène après toutes les autres, y compris celle de Nilo. Depuis un an, le gardien grave un trait par jour à la suite de ceux de Jazhira et observe ses compagnons depuis Masser. Demandez à son joueur ce qu’il aimerait leur dire et ce que sont devenus leurs présents. Si le gardien est un allié, interprétez-le vous-même.
        </p>
        <p>
          Des pas résonnent alors dans le puits. L’Espoir, ou un navire plus petit, a refait la traversée, et le cristal est de nouveau plein. Demandez aux joueurs lequel de leurs personnages descend, et s’il vient en visite ou pour prendre la relève. Laissez-les jouer la rencontre.
        </p>
      </BookSection>

      <BookSection title="8. La dernière scène">
        <p>
          La campagne se termine là où elle a commencé. Lisez le premier texte, puis celui qui correspond à la décision du groupe, et enfin « La fin ». Si le monde des personnages a disparu, passez directement à « Un rocher sous la pluie ».
        </p>
        <p>
          Bien des années ont passé, et Fort Brisegrès est redevenu une prison. Remplacez les mentions entre crochets par les noms des personnages. Si le groupe a sauvé Quintus, le jeune soldat pris sous une poutre au scénario 1, c’est lui le vieux geôlier, et sa jambe ne s’est jamais remise. Donnez alors son nom dans le texte.
        </p>
        <ALire>
          <p>
            Il pleut sur Fort Brisegrès. Les murs ont été rebâtis, mais les pierres des cachots portent encore des traces de suie. Une jeune prisonnière y passe sa première nuit.
          </p>
          <p>
            Un vieux geôlier descend l’escalier en boitant, une torche dans une main, du pain dans l’autre. « Ici, c’était la cellule de [nom], dit-il. [Nom] dormait en face. Une nuit, ils se sont évadés, et ils sont allés jusqu’à la lune. »
          </p>
        </ALire>

        <BookHeading>Si le Pylône est détruit</BookHeading>
        <ALire>
          <p>
            « Alors c’est eux qui l’ont fendue ? » demande la prisonnière.
          </p>
          <p>
            « Oui. Il fallait arrêter le géant. Mon frère vivait dans un port, et il ne le leur a jamais pardonné. » Le vieil homme lui tend le pain à travers les barreaux. « Moi, je vivais sur la route du géant. »
          </p>
        </ALire>

        <BookHeading>Si un gardien occupe le siège</BookHeading>
        <ALire>
          <p>
            « Alors il y a vraiment quelqu’un, là où brille le point bleu ? » demande la prisonnière.
          </p>
          <p>
            « Oui, toujours. C’est [nom du gardien] qui a commencé. On dit que, de là-haut, on nous voit. » Il lui tend le pain à travers les barreaux. Il n’y a pas de fenêtre dans le cachot, mais la jeune femme lève les yeux vers le plafond et fait un signe de la main.
          </p>
        </ALire>

        <BookHeading>La fin</BookHeading>
        <p>Lisez ensuite ce dernier texte, quelle que soit la décision du groupe.</p>
        <ALire>
          <p>
            Le geôlier accroche sa torche au mur du couloir et la laisse allumée en partant. Ses pas s’éloignent dans l’escalier, et l’on n’entend plus que la pluie.
          </p>
          <p>
            Dans la cellule d’en face, qui semblait vide, quelqu’un remue. Deux mains se posent sur la grille. La prisonnière partage son pain et en tend la moitié entre les barreaux. « Comment vous appelez-vous ? »
          </p>
        </ALire>
        <p>La campagne est terminée.</p>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Cette fin remplace les parties 5 à 7 et les textes précédents si le monde des personnages a disparu, c’est-à-dire si l’aube s’est levée sans décision, si Vaelion a pris le siège ou si le groupe a choisi une autre histoire.
        </p>
        <p>
          Dans ce nouveau monde, Fort Brisegrès n’a jamais été construit, et les personnages ne se connaissent pas. Un seul d’entre eux conserve un vague souvenir de l’ancien monde. Choisissez-le sans le dire aux joueurs.
        </p>
        <ALire>
          <p>
            La pluie tombe sur un col de montagne où rien n’a jamais été bâti. Quelqu’un s’abrite sous un rocher. Il se souvient d’un couloir, d’une torche et de deux mains posées sur une grille, en face de la sienne. Au village, personne ne l’a cru.
          </p>
          <p>
            Des pas approchent sur le sentier. Une personne glisse dans la boue et pousse un juron. Sous le rocher, l’autre reconnaît cette voix et se lève.
          </p>
        </ALire>
        <p>
          Si les joueurs demandent qui s’abritait sous le rocher, révélez-le-leur. Si l’un d’eux affirme que son personnage montait le sentier, il a raison. La campagne s’achève sur cette image.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Demandez aux joueurs s’ils souhaitent revenir un jour dans ce monde, et ce qu’ils aimeraient y voir.
        </p>
        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            Tout Tamriel sait désormais qu’il est possible de quitter Nirn. L’Empire et les Hauts-Elfes ressortent les plans de leurs anciens navires, et des Khajiits veulent aller prier sur leurs lunes. Au Marais noir, les Argoniens, le peuple des hommes-lézards, font pousser un arbre en forme de coque.
          </p>
          <p>
            Une nouvelle campagne peut commencer à cette époque, le jour où il faut remplacer le gardien ou réparer la lune.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Si vous prévoyez de rejouer ces personnages, chacun gagne +1 dans une compétence qu’il a utilisée pendant ce scénario, puis encore +1 pour la fin de l’acte.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Le tableau suivant récapitule les fins possibles et indique où trouver leur épilogue.
        </p>
        <Bilan
          titre="Les fins de la campagne"
          lignes={[
            { fait: 'Le Pylône est détruit.', change: 'Le géant ne reviendra jamais. Les lunes sont déréglées, des ports sont noyés, et les sorts coûtent le double pendant des années.', quand: 'Partie 7' },
            { fait: 'Un gardien occupe le siège.', change: 'Le géant reste démonté tant que le siège est occupé. Le gardien devra être remplacé avant sa mort et protégé de ceux qui convoitent sa place.', quand: 'Partie 7' },
            { fait: 'Le groupe a promis de relever le gardien.', change: 'Il lui faut un navire capable de voler et un cristal plein. Le gardien attend et observe les préparatifs depuis Masser.', quand: 'Partie 7, « La visite au gardien »' },
            { fait: 'Le groupe a évacué des ports avant de détruire le Pylône.', change: 'Ces ports étaient vides à l’arrivée de la mer, et les autres sont noyés. Le gardien des trois jours a perdu son ancre, ou toute sa mémoire s’il s’agit d’un allié.', quand: 'Partie 7' },
            { fait: 'Vaelion a pris le siège, le groupe a choisi une autre histoire, ou l’aube s’est levée sans décision.', change: 'Le monde des personnages a disparu. L’épilogue situé un an plus tard ne se joue pas.', quand: 'Partie 8, « Un rocher sous la pluie »' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
