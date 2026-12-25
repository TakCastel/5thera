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

export const metadata: Metadata = { title: 'La Marche du colosse d’airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="Introduction">
        <p>
          Les personnages quittent Anvil, le port qu’ils ont défendu contre les Hauts-Elfes au scénario 9. Ils rapportent une grosse pierre d’éthérium au bastion, la forteresse où l’on répare en secret le navire volant qui doit les conduire sur Masser, la grande lune rouge. En chemin, ils voient pour la première fois le géant de métal que le Thalmor a reconstruit.
        </p>
        <p>
          Cette rencontre bouleverse la nuit qu’ils passent dans une auberge : elle se déroule de deux façons à la fois. La moitié du groupe voit mourir une messagère nommée Livia, l’autre moitié joue aux cartes avec elle jusqu’à l’aube, et les personnages doivent décider ensemble laquelle de ces deux nuits le monde conservera. Au bastion, ils découvrent ensuite ce qui arrête le géant, apprennent pourquoi ils doivent partir avant trois semaines et obtiennent de leurs alliés le commandement du navire.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          Le géant est le Numidium, une arme construite par les Dwemers, un peuple d’ingénieurs disparu depuis des millénaires. Tiber Septim, le fondateur de l’Empire, l’a utilisé pour soumettre les Hauts-Elfes, dont la capitale, Alinor, est tombée en moins d’une heure. Après sa mort, l’Empire a fait de lui un dieu, Talos. Le Thalmor, la faction qui gouverne les Hauts-Elfes, interdit le culte de ce dieu, mais il vient de reconstruire son arme devant la ville qu’elle avait vaincue.
        </p>
        <p>
          L’archimage Vaelion Sul, l’adversaire principal de la campagne, a dirigé les travaux. La dernière pièce a été posée il y a trois jours, pendant la bataille d’Anvil. Depuis, le Numidium marche seul vers la Cité impériale, la capitale de l’Empire. Il avance, disparaît, reparaît plus loin, et mettra plusieurs semaines à l’atteindre.
        </p>
        <p>
          Partout où il passe, une même journée peut se dérouler de plusieurs façons à la fois. Cette campagne appelle ce phénomène une <strong>distorsion</strong>. Il y a deux siècles, le réveil du géant près de la baie d’Iliaque, dans l’ouest du continent, a permis à plusieurs royaumes ennemis de gagner la même guerre. Le Numidium en est sorti en morceaux, chacun prisonnier d’une version différente de l’histoire. Le Thalmor les a réunis, et les distorsions ont recommencé.
        </p>
        <p>
          Vaelion veut se servir de ce désordre pour remplacer l’histoire du monde par une autre, dans laquelle l’Empire n’existe pas. Il a besoin pour cela d’une seconde machine, très ancienne, cachée sur Masser. Les personnages apprennent l’existence de cette machine dans ce scénario, mais ne découvriront le plan complet de l’archimage qu’au scénario 13.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Reprenez vos notes du scénario 8. Vous aurez besoin du nom et des détails que les joueurs ont donnés au bastion, de la liste des alliés avec lesquels ils ont conclu un accord et des promesses faites à chacun. Prévoyez aussi un jeu de cartes, ainsi qu’un endroit où parler à une partie des joueurs sans que les autres entendent.
        </p>

        <RuleBox title="Les deux nuits de l’auberge" label="Règle">
          <p>
            Dans les zones 1 à 3, les personnages passent tous la même nuit au même endroit, mais elle se déroule de deux façons. Dans l’une, la messagère Livia se noie. Dans l’autre, elle joue aux cartes jusqu’au matin. Personne n’a rêvé : les deux versions sont vraies jusqu’à ce que le groupe en choisisse une. La séquence se joue en quatre temps.
          </p>
          <ol className="mb-4 list-decimal space-y-2 pl-6">
            <li><strong>La soirée (zone 1).</strong> Tous les joueurs sont réunis. Les personnages rencontrent Livia, puis voient le géant traverser le fleuve. Jusque-là, tout le monde a les mêmes souvenirs.</li>
            <li><strong>Les deux nuits (zone 2).</strong> Séparez les joueurs en deux moitiés. La première vit la nuit du fleuve, où Livia se noie après lui avoir confié sa lettre. La seconde vit la nuit des cartes, où Livia survit mais perd cette lettre. Aucune des deux ne sait ce que l’autre a vécu.</li>
            <li><strong>Le matin (zone 3).</strong> Réunissez les joueurs. Leurs personnages comparent leurs souvenirs et découvrent qu’ils se contredisent.</li>
            <li><strong>Le choix (zone 3).</strong> Le groupe décide ensemble quelle nuit a eu lieu. L’autre est effacée, avec tout ce qu’elle contenait. Seuls les personnages se souviennent qu’il y en a eu deux.</li>
          </ol>
          <p>
            Le groupe peut conserver Livia ou la lettre qu’elle transportait, jamais les deux.
          </p>
        </RuleBox>

        <RuleBox title="L’horloge du bastion" label="Règle">
          <p>
            Une armée du Thalmor a débarqué en Cyrodiil, la province où se cache le bastion, et cherche le navire. Sa progression est représentée par une horloge de huit crans, que vous dessinez devant les joueurs lorsqu’ils apprennent l’existence de cette armée (zone 3). Cochez un cran chaque fois que le groupe perd du temps ou laisse une trace à l’ennemi. Au huitième, l’armée trouve le bastion, et le navire devra décoller sous les flèches.
          </p>
          <p>
            Si une ruse permet d’effacer un cran alors que l’horloge est vide, notez-le : le groupe ne cochera pas le prochain cran prévu.
          </p>
          <p>
            L’horloge ne peut pas dépasser 2 crans pendant ce scénario, car le scénario 11 en coûte à lui seul au moins cinq. Si les personnages devaient en cocher un troisième, notez plutôt « ouvriers épuisés » : le groupe subira un malus de -2 à son premier jet contre le sabotage, au scénario 11. Ce malus ne s’applique qu’une fois, quel que soit le nombre de crans évités.
          </p>
        </RuleBox>

        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit, mais entraîne une complication mineure de votre choix. Le calcul de la route, dans la zone 8, fait exception. Dans ce scénario, un échec ne coûte un cran que si le texte l’indique. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. L’auberge du pont">
        <p>
          Le groupe voyage depuis trois jours, la pierre d’éthérium cachée sous une bâche au fond de son chariot. Des familles entières fuient la côte sur la même route. Peu avant la tombée du jour, les personnages croisent un couple de fermiers devant les ruines de sa grange. La femme affirme qu’un géant l’a piétinée avec leurs deux vaches. Son mari porte pourtant un seau de lait encore tiède, et dit qu’il vient de les traire. Tous deux sont sincères : il s’agit d’une première distorsion, que les personnages ne peuvent pas encore comprendre.
        </p>
        <p>
          Le chariot franchit ensuite un vieux pont de pierre, au-dessus d’un fleuve gonflé par la pluie. L’auberge où le groupe s’arrête pour la nuit se trouve juste après le pont, sur la rive est.
        </p>

        <BookHeading>Livia</BookHeading>
        <p>
          Livia Cento, une grande rousse de vingt-huit ans, est messagère de la Légion, l’armée de l’Empire. Elle dort chaque soir dans une auberge différente et cherche de la compagnie pour jouer aux cartes. Elle s’installe à la table des personnages et distribue sans attendre leur accord. Elle triche mal, rend ses cartes en trop lorsqu’on la surprend et réclame toujours sa revanche.
        </p>
        <p>
          Au fil de la partie, Livia demande aux personnages d’où ils viennent et s’ils ont des enfants. Sa fille Junia, quatre ans, vit chez sa grand-mère à Skingrad et ne l’a pas reconnue à sa dernière visite. Livia transporte dans sa sacoche une lettre qu’elle doit remettre dans cette ville le lendemain soir. Si elle arrive à l’heure, la Légion lui donnera un poste sur place, et elle pourra enfin vivre avec sa fille. « À quatre ans, on s’habitue vite à quelqu’un, vous ne croyez pas ? »
        </p>
        <p>
          Si vous disposez d’un jeu de cartes, jouez deux ou trois tours avec les joueurs. Accordez à cette rencontre le temps nécessaire, car le choix de la zone 3 repose sur l’attachement du groupe à Livia.
        </p>

        <BookHeading>Le passage du géant</BookHeading>
        <p>
          Un choc venu du sol interrompt la partie. Les verres glissent sur la table, et tous les clients se précipitent dehors, Livia et les personnages avec eux. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Il ne pleut plus. La brume couvre le fleuve, et une famille traverse le pont dans votre direction en poussant une charrette. Un nouveau choc ébranle la rive et soulève les roues au-dessus des pavés.
          </p>
          <p>
            À côté du pont, l’eau bouillonne autour d’un pied de métal aussi grand que l’auberge. Très haut au-dessus de vous, la brume se déchire et découvre un genou de la taille d’un clocher.
          </p>
          <p>
            Le genou commence à plier. À l’ouest, les nuages s’écartent devant un croissant de lune rouge, et le géant s’immobilise. Vous n’entendez plus que l’eau qui ruisselle le long du métal. Puis un nuage recouvre la lune, et le grincement reprend.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          C’est la lumière de Masser qui a immobilisé le Numidium. Cet indice servira dans la zone 7, mais n’attirez pas l’attention des joueurs sur lui. Demandez à chacun ce que fait son personnage.
        </p>
        <p>
          Si un personnage court vers la famille, Livia s’élance derrière lui. Si personne ne bouge, elle y va seule. Aucun jet n’est nécessaire. La brume les enveloppe, et la suite est racontée dans la zone 2.
        </p>
        <p>
          Un personnage qui s’approche du géant doit réussir un jet de Sang-froid DD 15 à chaque tour. S’il réussit, il atteint le pied, dont le métal est si froid que sa manche y adhère et que l’eau gèle alentour. La brume revient alors, et sa main ne rencontre plus que le vide. En cas d’échec, il se retrouve seul sur une rive où n’existent ni le pont ni l’auberge, dans une autre version de la nuit. Il en revient dès qu’un compagnon crie son nom.
        </p>
        <p>
          Il est inutile d’attaquer. Les flèches et les sorts ne traversent que de la brume, car le géant a déjà reparu plus loin. Aucune arme ne peut d’ailleurs le blesser, et il n’a donc ni Santé ni Garde. Les personnages restés devant l’auberge entendent des cris, des pierres qui se brisent, puis un dernier pas, beaucoup plus éloigné que les précédents.
        </p>
      </BookSection>

      <BookSection title="2. Les deux nuits">
        <p>
          Interrompez la scène sur ce dernier pas : c’est à partir de là que la nuit se dédouble. Répartissez les joueurs en deux moitiés. Emmenez la première à l’écart et faites-lui vivre la nuit du fleuve, pendant que la seconde poursuit la partie de cartes à la table. Au bout de cinq minutes environ, échangez les deux moitiés et faites vivre à la seconde la nuit des cartes.
        </p>
        <p>
          Avant de commencer, dites à chaque moitié : « Voici ce qui vous arrive cette nuit. N’en parlez pas aux autres avant le petit déjeuner. » Si un joueur demande où sont les autres personnages, répondez qu’ils sont montés se coucher après le passage du géant. C’est vrai dans les deux nuits.
        </p>
        <p>
          Le tableau suivant met en regard les deux versions. Au milieu de la nuit, les bruits de chacune s’entendent dans l’autre.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Moment</th>
                <th>La nuit du fleuve</th>
                <th>La nuit des cartes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Le pont s’effondre</strong></td>
                <td>Livia ramène la famille du côté de l’auberge, puis tombe avec le pont.</td>
                <td>La famille recule à temps et reste sur l’autre rive. Livia rentre à l’auberge.</td>
              </tr>
              <tr>
                <td><strong>La lettre</strong></td>
                <td>Livia l’a confiée à un personnage.</td>
                <td>Elle est tombée de sa sacoche ouverte, sur la berge. Livia ne s’en aperçoit pas.</td>
              </tr>
              <tr>
                <td><strong>Milieu de la nuit</strong></td>
                <td>Dehors, les personnages entendent rire et jouer dans l’auberge. La salle est vide.</td>
                <td>Dans l’auberge, les personnages entendent appeler Livia au bord du fleuve. La rive est déserte.</td>
              </tr>
              <tr>
                <td><strong>L’aube</strong></td>
                <td>Les personnages retrouvent une botte de Livia.</td>
                <td>Livia monte se coucher après avoir perdu quatre septims.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Un personnage qui a couru vers le pont, dans la zone 1, joue un rôle quelle que soit sa moitié. Dans la nuit du fleuve, il porte lui-même l’un des deux enfants jusqu’à la rive, et Livia ne se charge que de l’autre. Modifiez le texte à lire en conséquence. Dans la nuit des cartes, c’est son cri qui fait reculer la famille.
        </p>

        <BookHeading>La nuit du fleuve</BookHeading>
        <p>Lisez ou paraphrasez le texte suivant à la première moitié des joueurs.</p>
        <ALire>
          <p>
            Le pont craque, et la famille reste bloquée au milieu. Livia tend une lettre à l’un de vous. « Gardez-la au sec, je reviens la chercher. » Elle rapporte un enfant sous chaque bras, retourne chercher leur mère et la pousse jusqu’à la rive. Les pierres cèdent alors sous ses pieds, et le fleuve l’emporte.
          </p>
        </ALire>
        <p>
          Choisissez le personnage qui a reçu la lettre et demandez au joueur de l’inscrire sur sa fiche. La mère et ses enfants sont conduits dans une chambre de l’auberge. Les personnages passent le reste de la nuit à chercher Livia le long du fleuve, avec des lanternes. Demandez à chacun comment il s’y prend.
        </p>
        <p>
          Au milieu de la nuit, les fenêtres de l’auberge s’éclairent derrière eux. Ils entendent des rires et des cartes que l’on abat sur une table. S’ils poussent la porte, la salle est vide, le feu est éteint depuis longtemps, et leurs compagnons dorment à l’étage. À l’aube, ils découvrent une botte de la messagère dans les roseaux.
        </p>

        <BookHeading>La nuit des cartes</BookHeading>
        <p>Lisez ou paraphrasez le texte suivant à la seconde moitié des joueurs.</p>
        <ALire>
          <p>
            Le pont s’écroule d’un seul bloc, mais la famille a eu le temps de reculer. Une lanterne s’agite sur l’autre rive pour vous faire signe que tout va bien. Livia, qui avait couru jusqu’au bord de l’eau, revient trempée, la sacoche ouverte. Elle commande du vin chaud et redistribue les cartes.
          </p>
        </ALire>
        <p>
          Au milieu de la nuit, des voix appellent Livia depuis le fleuve. Elle ouvre la fenêtre et répond, mais les voix continuent de l’appeler comme si elles ne l’entendaient pas, et aucune lumière n’est visible dehors. Les voix s’éloignent ensuite le long de la rive. Les personnages reconnaissent celles de leurs compagnons, qu’ils croient couchés à l’étage. Si l’un d’eux monte le vérifier, il les trouve endormis dans leurs lits.
        </p>
        <p>
          Demandez aux joueurs lequel de leurs personnages a gagné le plus, et ce que Livia leur a raconté sur sa fille. Elle perd jusqu’à l’aube, puis monte se coucher en leur devant quatre septims, les pièces d’or de l’Empire.
        </p>
      </BookSection>

      <BookSection title="3. Le petit déjeuner">
        <p>
          Réunissez tous les joueurs. Leurs personnages se retrouvent au matin dans la salle de l’auberge, et chacun ne connaît que la nuit qu’il a vécue. Les uns sont certains que Livia s’est noyée. Les autres viennent de passer la nuit à jouer avec elle. Demandez-leur de quoi ils parlent et laissez-les découvrir par eux-mêmes que leurs souvenirs s’opposent, sans donner raison à personne.
        </p>
        <p>
          S’ils cherchent des preuves, ils en trouvent pour les deux versions. La mère et ses enfants dorment dans une chambre à l’étage, alors que la même famille, visible depuis la fenêtre, répare sa charrette sur l’autre rive. Seules les traces du géant sont communes aux deux nuits : son pied a creusé dans la berge un trou de la taille d’un étang, et l’une des arches du pont effondré est prise dans un bloc de glace.
        </p>

        <BookHeading>Le retour de Livia</BookHeading>
        <p>
          Lorsque la discussion s’épuise, demandez au personnage qui a reçu la lettre de fouiller sa poche. Le papier s’y trouve, encore humide. Au même moment, Livia descend l’escalier, bien vivante, sa sacoche vide à la main. « Je ne trouve plus ma lettre. L’un de vous l’a prise ? »
        </p>
        <p>
          Chaque personnage effectue un jet de Sang-froid DD 13. En cas d’échec, il se met à trembler et subit un malus de -2 à tous ses jets, jusqu’à ce qu’un compagnon l’apaise en évoquant un souvenir commun, comme l’évasion de Fort Brisegrès. Demandez le même jet à chaque nouvelle distorsion, dans ce scénario et les suivants.
        </p>
        <p>
          Livia vient de la nuit des cartes, et la lettre de la nuit du fleuve. Elles ne peuvent pas subsister ensemble. Lorsque Livia tend la main vers le papier, l’encre pâlit. Lorsqu’elle recule, les mots reviennent. Si un personnage lit le texte à voix haute, c’est elle qui s’efface, au point que l’on distingue la rampe de l’escalier à travers son épaule.
        </p>
        <p>
          En écoutant les personnages, Livia comprend qu’elle s’est peut-être noyée. Elle ne se souvient que de la partie de cartes, et les supplie de lui dire que c’est la bonne nuit.
        </p>

        <BookHeading>Le contenu de la lettre</BookHeading>
        <p>
          La lettre est le rapport d’un éclaireur impérial. Une armée du Thalmor a débarqué en Cyrodiil et recherche le navire des personnages. L’éclaireur a relevé les routes que cette armée va fouiller, puis il est mort dans les bras de Livia après lui avoir remis le papier. Personne d’autre ne connaît ces routes. Livia n’avait pas lu le rapport et en découvre le contenu en même temps que le groupe. Présentez maintenant l’horloge du bastion aux joueurs, afin qu’ils mesurent la valeur du document.
        </p>

        <BookHeading>Choisir une nuit</BookHeading>
        <p>
          Expliquez clairement la règle aux joueurs, par exemple en ces termes : « Les deux nuits ont eu lieu. Le monde gardera celle que vous raconterez tous de la même façon. L’autre disparaîtra, avec Livia ou avec la lettre. »
        </p>
        <p>
          S’ils demandent l’avis de Livia, elle répond qu’elle veut revoir sa fille le soir même. Puis elle repense aux routes énumérées dans la lettre et leur demande combien de personnes vivent dans leur cachette.
        </p>
        <p>
          <strong>Le groupe raconte la nuit du fleuve.</strong> Livia disparaît, et l’aubergiste se souvient de l’avoir cherchée toute la nuit avec les personnages. La lettre reste lisible. Elle permet de semer de fausses traces sur le chemin de l’armée, et l’horloge compte désormais neuf crans au lieu de huit.
        </p>
        <p>
          <strong>Le groupe raconte la nuit des cartes.</strong> La lettre devient une feuille blanche. Livia survit, paie ses quatre septims et part retrouver Junia. Comme elle n’a plus rien à remettre, elle perd le poste qu’on lui promettait et viendra travailler au bastion au scénario 11. Sa présence donne du courage au groupe : une fois par scénario, un personnage peut relancer un jet de Sang-froid raté face à une distorsion.
        </p>
        <p>
          <strong>Le groupe ne parvient pas à s’accorder.</strong> À midi, le monde tranche à sa place. La lettre s’efface, et vous lancez un dé pour Livia. Sur un résultat pair, elle disparaît, et tous les témoins se souviennent de sa noyade. Sur un résultat impair, elle survit, mais garde le souvenir d’avoir coulé. Elle rentre à Skingrad sans saluer les personnages et ne les rejoindra pas au bastion. Dans les deux cas, le groupe n’obtient ni le neuvième cran ni la relance.
        </p>
        <p>
          Quelle que soit l’issue, chaque personnage garde le souvenir de la nuit qu’il a vécue, même si elle vient d’être effacée. L’aubergiste et les autres témoins ne connaissent plus que la nuit conservée, et une seule des deux familles existe encore.
        </p>
        <p>
          Les joueurs tenteront sans doute de conserver à la fois Livia et la lettre. Une copie s’efface en même temps que l’original, et les routes apprises par cœur se brouillent dans les mémoires dès que Livia reprend des couleurs. Une troisième nuit, inventée pour tout arranger, reste sans effet, puisque personne ne l’a vécue. Laissez-les essayer deux ou trois solutions avant d’exiger leur décision.
        </p>
        <p>
          Si Livia est morte et que les personnages rendent visite à sa famille, à Skingrad, Junia leur ouvre la porte. Sa grand-mère a dressé trois couverts et leur demande s’ils ont croisé sa fille en chemin.
        </p>

        <RuleBox title="L’origine des visions" label="Événement étrange">
          <p>
            Les visions des scénarios précédents ont la même cause que cette double nuit. Chaque fois que le Thalmor essayait le Numidium, une autre version du monde devenait visible un instant. C’est le cas de Fort Brisegrès intact au milieu de l’incendie, de l’empreinte de botte, de l’histoire promise à Joss, de la farine sur les pièces du barbier et du bol au poisson bleu. Si un joueur établit ce rapprochement, laissez-le l’expliquer aux autres et confirmez-le.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="4. La route de Skingrad">
        <p>
          Skingrad se trouve à une journée de l’auberge, au milieu de collines couvertes de vignes. Deux vins s’y partagent la clientèle depuis deux siècles, celui des frères Surilie et celui de Tamika, et les familles qui servent l’un refusent de servir l’autre. Le bastion est à quatre jours de route au-delà de la ville.
        </p>
        <p>
          L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe d’une politesse irréprochable, suit la piste du groupe pour le Thalmor depuis l’acte II. Il a payé un colporteur, une nonne et un garçon d’écurie pour se relayer derrière le chariot jusqu’à la porte du bastion. Si Vaelor est mort à l’acte II, un successeur a repris son nom, ses notes et ses manières. Interprétez-le de la même façon jusqu’à la fin de la campagne.
        </p>
        <p>
          Demandez un jet de Perception DD 13 aux personnages, avec un bonus de +2 si l’espionne Silene est leur alliée, car elle connaît les méthodes de Vaelor. S’ils réussissent, ils remarquent que la même nonne les dépasse pour la troisième fois sans avoir de poussière sur sa robe, puis repèrent ses deux complices. En cas d’échec, les espions suivent le chariot jusqu’à destination. Vaelor connaît alors l’emplacement du bastion, et le groupe coche 1 cran. Passez dans ce cas à la zone 6.
        </p>

        <BookHeading>Se débarrasser des espions</BookHeading>
        <p>
          Les personnages peuvent semer leurs poursuivants dans les vignes sans effectuer de jet. Un vigneron cache leur chariot dans son pressoir et lâche ses chiens sur les trois inconnus. Le groupe repart en sécurité, mais il ignore qui les employait.
        </p>
        <p>
          Il est également possible de les conduire à une fausse cachette, par exemple un fort en ruine où un personnage donne des ordres à des charpentiers imaginaires. Un jet de Discours ou d’Illusion DD 13 suffit à les tromper. L’armée ira fouiller ces ruines, et le groupe efface 1 cran. En cas d’échec, la nonne comprend la ruse. Il faut deux jours de détour pour semer les espions, ce qui coûte 1 cran.
        </p>
        <p>
          Si les personnages s’en prennent au colporteur, ses complices s’enfuient. Couvert de dettes, l’homme avoue rapidement qu’il doit déposer le soir même un billet indiquant la position du groupe dans le tronc d’une chapelle de Skingrad (zone 5). Son employeur viendra le chercher pendant la nuit. Si le colporteur est tué, les personnages trouvent sur lui le billet et le nom de la chapelle.
        </p>
      </BookSection>

      <BookSection title="5. La chapelle de Zénithar">
        <p>
          Cette petite chapelle est consacrée à Zénithar, le dieu du travail et du commerce. Elle ne possède qu’une porte, deux rangées de bancs et des colonnes assez larges pour dissimuler tout le groupe. Près de l’autel se trouve un tronc où les vignerons déposent une pièce avant chaque vendange, afin de se protéger de la grêle.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          Les personnages peuvent remplacer le billet du colporteur par un faux et repartir aussitôt. Vaelor cherchera leur piste dans le nord pendant plusieurs semaines, sans effet sur l’horloge. Ils peuvent aussi attendre l’espion dans l’obscurité, derrière les colonnes.
        </p>

        <BookHeading>Le marché de Vaelor</BookHeading>
        <p>
          Vaelor arrive après minuit, laisse deux soldats dans la rue et entre seul pour ouvrir le tronc. Lorsqu’il aperçoit les personnages, il remet en place les pièces des vignerons, s’assoit sur un banc et leur propose un échange. S’ils lui indiquent où se trouve leur navire, il leur révélera les deux routes que l’armée ferme ce mois-ci, dont l’une est empruntée par leurs chariots de bois.
        </p>
        <p>
          Les personnages peuvent s’étonner qu’il trahisse son propre camp. « Les généraux veulent brûler votre navire. Mon maître, lui, veut seulement savoir où il est. »
        </p>
        <p>
          <strong>Accepter.</strong> Si les personnages lui révèlent l’emplacement du bastion, Vaelor leur donne les deux routes. L’information est exacte, et les chariots passeront ailleurs. Le groupe efface 1 cran, mais Vaelor connaît désormais le bastion.
        </p>
        <p>
          <strong>Mentir.</strong> Donner une fausse adresse demande un jet de Discours DD 15. En cas de réussite, Vaelor livre ses deux routes et mettra plusieurs semaines à découvrir la tromperie. Le groupe efface 1 cran. En cas d’échec, il complimente les personnages sur leur mensonge et repart sans rien révéler.
        </p>
        <p>
          <strong>Refuser.</strong> Vaelor leur souhaite bonne route et quitte la chapelle.
        </p>
        <p>
          <strong>Attaquer.</strong> Surprendre Vaelor demande un jet de Furtivité DD 14. En cas d’échec, il a entendu les personnages, et ses deux soldats bloquent déjà la rue lorsque le combat commence. Dans tous les cas, il s’enfuit au premier coup reçu en abandonnant sa sacoche. Si les personnages lui barrent la porte, il se bat jusqu’au bout. Tué ou livré aux gardes de Skingrad, il n’avoue rien, et le Thalmor le remplacera par un autre espion du même nom, aussi bien renseigné que lui.
        </p>

        <BookHeading>Trésor</BookHeading>
        <p>
          La sacoche de Vaelor contient un billet anonyme, dont l’écriture penche vers la gauche : « On m’a embauché. Je pars cette semaine pour le chantier, dans un chariot bâché, et je ne verrai pas la route. » Les personnages savent donc qu’un complice de Vaelor va s’introduire au bastion. Ce billet leur donne un bonus de +2 à leur premier jet contre le sabotage, au scénario 11.
        </p>

        <RuleBox title="Les ordres de Vaelor" label="Secret">
          <p>
            Notez si Vaelor connaît l’emplacement du bastion, par ses espions ou par les personnages eux-mêmes. La zone 10 en dépend.
          </p>
          <p>
            Même s’il le connaît, il ne transmet aux généraux que des indications vagues, sur l’ordre de l’archimage Vaelion. Les personnages possèdent le petit cristal qui commande la machine de Masser. Vaelion préfère les laisser l’apporter sur la lune et s’en emparer là-bas. Il souhaite seulement que leur navire soit mal réparé, afin qu’ils ne puissent pas en revenir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="6. L’arrivée au bastion">
        <p>
          Les personnages atteignent le bastion après quatre jours de route. La cour déserte qu’ils avaient quittée est maintenant occupée par une forge en activité et par des ouvriers, qui les saluent par leur nom. Rappelez aux joueurs le nom de leur forteresse et les détails qu’ils ont inventés au scénario 8, puis montrez-leur le plan.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, a pris les devants avec son propre chariot pour embaucher les ouvriers. Il est d’ordinaire timide et prompt à s’excuser, mais cette fois il ne tient plus en place. « Pardon, je sais que vous arrivez à peine. Il faut absolument que vous voyiez ça. » Les artificiers ont mesuré deux fois l’épave dwemer du lac Rumare, et il s’agit bien du navire décrit par les documents du groupe. On l’a transportée de nuit, en pièces détachées, jusqu’à la cave du bastion. Caeso y conduit aussitôt les personnages par l’escalier de la salle commune.
        </p>
        <p>
          Si Tomas et Linneve, les protégés du mercenaire Cassian, ont été invités au bastion, ils sont arrivés avec Caeso. Les personnages les aperçoivent dans la cour, occupés à faire avancer une mule. Si un seul des deux a survécu, il se trouve à l’écurie.
        </p>

        <BookHeading>Le navire</BookHeading>
        <p>
          Les ouvriers appellent cette cave la cale. La coque dwemer y est suspendue à des chaînes, trouée et couverte de vase séchée. Tous interrompent leur travail pour connaître l’avis des propriétaires. Demandez à chaque joueur ce que son personnage examine en premier.
        </p>
        <p>
          Les deux pierres bleues du groupe sont ensuite mises à l’abri. Rappelez aux joueurs ce qui les distingue. La grosse, rapportée d’Anvil, sera placée au centre du navire pour le faire voler. La petite, trouvée dans la ruine du scénario 6, s’appelle <strong>le fragment</strong>. Elle ouvre quelque chose sur Masser, mais personne ne sait encore quoi. Caeso l’enferme dans un coffret de plomb, au fond de la cale, et garde la clé.
        </p>

        <BookHeading>Irius Quill</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, un savant maigre et distrait, dirige le chantier depuis quelques jours. Il étudie les Mananautes, les anciens explorateurs lunaires de l’Empire, et subit depuis vingt ans les moqueries de ses collègues. Il reçoit les personnages dans son bureau, au-dessus de la salle commune, et prend au sérieux le récit de leur double nuit.
        </p>
        <p>
          Lorsqu’ils ont terminé, il leur présente deux registres tenus le même mois, il y a deux siècles, par un marchand de Sentinelle. Dans l’un, l’homme est ruiné et vend ses meubles. Dans l’autre, il est riche et marie sa fille. L’écriture, l’encre et la tache de vin de la couverture sont identiques. Selon Irius, le marchand a vécu les deux mois à la fois, un phénomène que les prêtres nomment une Cassure du Dragon. Un géant de métal marchait alors dans la région. Il s’appelait le Numidium, et c’est lui que les personnages ont vu.
        </p>
        <p>
          Aidez les joueurs à rapprocher cette révélation du scénario 1. Le dossier que le Thalmor était venu reprendre à Fort Brisegrès, au prix du massacre de la garnison, contenait une liste de centaines de pièces dwemers livrées à Alinor. Elles ont servi à reconstruire le géant.
        </p>
      </BookSection>

      <BookSection title="7. Les trois témoins">
        <p>
          Irius pense avoir compris ce qui arrête le Numidium, mais il refuse d’en parler avant que son idée ne soit confirmée. Les chariots de Caeso ont recueilli des fugitifs sur les routes, et trois d’entre eux ont vu le géant de près. Irius demande aux personnages de les interroger à sa place, de peur d’influencer leurs réponses.
        </p>
        <p>
          La solution est la lumière de Masser. Le géant s’immobilise dès que la lune rouge l’éclaire, et repart dès qu’elle se couche ou se cache. Chaque témoin en a fait l’expérience sans le comprendre.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <p>
          Un guetteur et une soldate attendent dans deux petites pièces voisines, séparées par une cloison si mince que l’on entend tout de l’une à l’autre. Le troisième témoin se trouve devant la cheminée de la salle commune. Mettre en confiance le guetteur ou la soldate demande un jet de Discours ou de Guérison DD 12, à effectuer pour chacun. En cas d’échec, le témoin s’effondre et ne livre que le début de son récit. Les autres témoignages suffisent alors pour trouver la solution.
        </p>

        <BookHeading>Le guetteur</BookHeading>
        <p>
          Ce vieil homme a gardé pendant quarante ans une tour de la côte. Il a vu le géant debout dans la mer, le même soir et à la même heure que les personnages, à plusieurs jours de marche de l’auberge. Chaque pas faisait tomber sa vaisselle, et il a calculé que dix de plus suffiraient pour que la tour soit écrasée.
        </p>
        <p>
          <strong>Si le jet est réussi,</strong> il ajoute que l’eau est soudain devenue rouge et qu’il s’est mis à voir ses mains et les boutons de sa veste comme en plein jour. Il a fermé les yeux en attendant le pas suivant, qui n’est jamais venu.
        </p>

        <BookHeading>La soldate</BookHeading>
        <p>
          Cette légionnaire de vingt-deux ans a la main bandée et reste assise face à la porte. Sa patrouille a rencontré le géant sous un ciel couvert. Après un éclair de lumière, elle a cru geler pendant que son camarade Rufio, à côté d’elle, hurlait qu’il brûlait. Elle a repris connaissance le lendemain soir, entre les deux pieds du Numidium.
        </p>
        <p>
          <strong>Si le jet est réussi,</strong> elle précise que les nuages s’étaient dissipés et que la lune éclairait bien le terrain. Elle a mis une heure à s’éloigner en rampant, et le géant n’a pas bougé de tout ce temps.
        </p>
        <p>
          Avant le départ des personnages, elle avoue qu’elle n’a jamais rejoint son régiment. La Légion pend les déserteurs, et Caeso a noté son nom. « Dites-lui qu’il a mal entendu, que je m’appelle autrement. Je vous en prie. » Si les personnages acceptent de la couvrir, elle prend un faux nom et travaille à la cuisine du bastion, mais la légate Serena finira par l’apprendre au scénario 15. S’ils la dénoncent à Caeso, deux légionnaires l’emmènent. Le guetteur, qui a tout entendu à travers la cloison, a lui aussi quitté son poste sans ordre. S’il n’a pas encore parlé, il refuse désormais de le faire.
        </p>

        <BookHeading>Ra’zzir</BookHeading>
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est le marchand khajiit que les personnages ont rencontré à Puits-Maigre, à l’acte I. Il a perdu un chariot dans sa fuite et raconte volontiers son histoire, sans qu’aucun jet soit nécessaire. Les Khajiits, le peuple des hommes-chats, vénèrent les deux lunes, qui déterminent la taille et la forme de leurs enfants. Il y a un siècle, elles ont disparu pendant deux ans, et la famille de Ra’zzir a continué de les prier chaque soir. Elle en a gardé une règle : une prière commencée doit être achevée.
        </p>
        <p>
          Ra’zzir priait Masser, à genoux dans l’herbe, lorsqu’il a découvert le géant tout près de lui. Malgré sa peur, il a terminé sa longue prière, et le géant est resté immobile jusqu’au bout. « Et puis Masser s’est couchée derrière la montagne, et le géant a reposé le pied. Ra’zzir n’a jamais couru aussi vite. » Si Ra’zzir est mort ou fâché avec le groupe, sa nièce Zahrasha a assisté à la même scène et la raconte à sa place.
        </p>

        <BookHeading>Trouver la solution</BookHeading>
        <p>
          Les joueurs disposent des témoignages et de leur propre souvenir. S’ils le demandent, relisez-leur le texte du passage du géant (zone 1). Confirmez leur réponse lorsque l’un d’eux mentionne la lune. S’ils ne trouvent pas, Irius leur livre son hypothèse, mais consacre deux jours à la vérifier avant de risquer des vies, ce qui coûte 1 cran.
        </p>
      </BookSection>

      <BookSection title="8. Le bureau d’Irius">
        <p>
          Irius réunit les personnages dans son bureau pour leur expliquer l’effet de la lune. Il noue une ficelle autour de son encrier et en confie l’extrémité à celui qui a trouvé la réponse. L’encrier représente le monde, et le personnage représente la lune, qui le maintient dans une seule histoire. Le Numidium, lui, traîne plusieurs histoires à la fois. Quand Masser l’éclaire, elle le retient comme la ficelle retient l’encrier, et il ne peut plus avancer. Quand elle disparaît, le géant est libre de repartir.
        </p>
        <p>
          En consultant son almanach, Irius découvre la conséquence. Dans trois semaines, à la nouvelle lune, Masser sera invisible pendant trois jours. Demandez aux joueurs ce qui se produira alors : le géant marchera sans s’arrêter, et ses distorsions ne rencontreront plus aucun obstacle.
        </p>
        <p>
          Un joueur peut rappeler que les lunes ont déjà disparu pendant deux ans, une période que les amateurs d’Elder Scrolls connaissent sous le nom de Nuits du Vide. Irius répond que le Numidium était alors en morceaux, et que rien ne menaçait l’histoire du monde.
        </p>

        <BookHeading>La machine de Masser</BookHeading>
        <p>
          Irius ferme la porte à clé et sort le journal d’un Mananaute revenu de Masser. L’explorateur y décrit une machine enfouie sous la cendre, plus ancienne que les Dwemers, qui commande les lunes. Lorsqu’elle est endormie, les lunes retiennent le monde par leurs propres moyens. Si on la réveillait, elle immobiliserait le géant par n’importe quelle nuit, et pourrait même le briser.
        </p>
        <p>
          Le journal contient un dessin grandeur nature de la clé de cette machine. Laissez les joueurs reconnaître le fragment. Si un personnage demande à Caeso d’ouvrir le coffret et rapporte le cristal, celui-ci recouvre exactement le dessin. Le journal nomme la machine elle-même « la Clé du Treillis ». Appelez-la simplement « la machine » pendant la partie, afin que les joueurs ne la confondent pas avec le fragment.
        </p>
        <p>
          Irius tient à signaler un dernier point avant que les personnages ne s’engagent. Une page du journal a été arrachée récemment, juste après les mots « quant au prix ». Utiliser la machine a donc un coût, qu’il ignore. Il a aussi remarqué qu’un inconnu emprunte aux archives les livres dont il a besoin, toujours une semaine avant lui. Il s’agit d’espions au service de l’archimage Vaelion, mais personne au bastion ne peut le prouver. Le groupe ne découvrira ce prix que sur la lune.
        </p>

        <BookHeading>Calculer la route</BookHeading>
        <p>
          Le journal permet de situer la machine, mais Irius a obtenu trois cratères différents en trois calculs. Il cherche un volontaire pour tout vérifier avec lui pendant la nuit, à l’aide de la route gravée sur la tablette dwemer du scénario 6 ou sur une copie.
        </p>
        <p>
          Le personnage effectue un jet de Savoir DD 14. Le DD passe à 16 si la tablette est ébréchée ou si le groupe ne la possède plus. Si le conseiller Daro est un allié, ses vieilles cartes donnent un bonus de +2. Lancez le dé vous-même et cachez le résultat, car une erreur ne sera visible qu’à l’arrivée sur Masser.
        </p>
        <p>
          Si le jet est réussi, le bon cratère est identifié, et le pilote bénéficiera d’un bonus de +2 à son premier jet du scénario 12. Si le jet est raté, même d’un seul point, le calcul est faux. Annoncez malgré tout qu’il paraît juste. Le navire se posera trop loin de la machine, et le groupe commencera le scénario 13 avec 5 d’air au lieu de 6.
        </p>
        <p>
          Si personne ne se propose, Irius choisit l’un des trois cratères au hasard. Appliquez les effets d’un jet raté.
        </p>
      </BookSection>

      <BookSection title="9. Le conseil">
        <p>
          Le lendemain soir, les alliés du groupe se réunissent pour dîner autour de la grande table de la salle commune. Seuls sont présents ceux avec lesquels les personnages ont conclu un accord au scénario 8. Ils ont financé le bois et les ouvriers, et veulent savoir à qui ils confient le navire. Si le groupe avait refusé tous les accords, l’allié préféré des joueurs, qui les aide en secret, vient seul. Il pose les questions de la légate et réclame les mêmes garanties.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, générale de la Légion, mène la discussion. Si elle n’est pas l’alliée du groupe, elle a envoyé une liste de questions que Caeso lit en son nom. Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> n’est pas venu. Il a écrit pour demander que l’existence du géant soit cachée au peuple.
        </p>

        <BookHeading>Les questions de Serena</BookHeading>
        <p>
          Les personnages possèdent toutes les réponses. Posez les questions une à une et laissez-les s’exprimer. S’ils hésitent, Irius leur souffle un élément.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>La flotte pourrait-elle détruire le chantier d’Alinor ?</strong> Cela ne servirait à rien, car le géant l’a déjà quitté.</li>
          <li><strong>Pourquoi ne pas attendre le retour de la lune ?</strong> Le géant marchera pendant trois jours et trois nuits. Il multipliera la nuit de l’auberge par mille, et la lune ne saura plus quelle histoire retenir. Si quelqu’un objecte que Masser était aussi absente pendant la bataille d’Anvil, Irius répond que le Numidium venait d’être achevé et ne faisait encore qu’apparaître et disparaître.</li>
          <li><strong>Quand le navire doit-il partir ?</strong> Selon le journal des ingénieurs dwemers, la route de Masser ne s’ouvre qu’un soir par mois, lorsque la petite lune blanche passe devant la grande. Irius a vérifié la date : ce sera deux jours avant la nouvelle lune, dans un peu moins de trois semaines.</li>
        </ul>

        <BookHeading>Le commandement du navire</BookHeading>
        <p>
          Serena reconnaît le courage dont les personnages ont fait preuve à Anvil, mais elle compte confier le navire à l’un de ses officiers. L’Empire tout entier dépend de ce voyage, et elle veut des gens qui obéissent. « J’ai de bons officiers. Pourquoi est-ce que je donnerais ce navire à des évadés ? » Laissez chaque joueur présenter la raison de son personnage, puis demandez un jet de Discours DD 14.
        </p>
        <p>
          En cas de réussite, Serena, ou Caeso en son nom, serre la main des personnages. Tous les alliés restent, et le navire leur appartient. En cas d’échec, le groupe conserve le commandement, mais l’allié le plus inquiet menace de rappeler ses ouvriers. Il cède si les personnages lui promettent le sort qu’il souhaite pour la machine (voir « L’avenir de la machine »). Sinon, il s’en va, et le groupe coche 1 cran.
        </p>
        <p>
          Si l’allié qui part est le propriétaire du bastion, il laisse les murs au groupe et n’emmène que ses ouvriers. Ne cochez alors son cran qu’au début du scénario 11.
        </p>

        <BookHeading>Envoyer la flotte attaquer Alinor</BookHeading>
        <p>
          Les personnages peuvent demander à Serena de lancer sa flotte contre la capitale des Hauts-Elfes. En son absence, un cavalier lui porte leur demande. Cette attaque n’arrêtera pas le géant, mais l’armée qui cherche le bastion repartira défendre Alinor, et personne ne tirera sur le navire au décollage, même si l’horloge est pleine. Prévenez les joueurs avant leur décision : plusieurs centaines de marins y mourront.
        </p>
        <p>
          Les préparatifs prennent du temps. Cochez des crans jusqu’à ce que l’horloge en compte 2. Si elle en comptait déjà 2, des artisans du bastion embarquent avec la flotte, et le navire commencera le scénario 11 avec une avarie.
        </p>

        <BookHeading>Si les personnages refusent le voyage</BookHeading>
        <p>
          Serena envoie ses légions contre le géant. Deux jours plus tard, un cavalier rapporte que les soldats ont frappé la brume toute une matinée, et que la moitié des survivants se souviennent d’être morts. Le groupe coche 1 cran, et la discussion reprend. Si les personnages refusent une seconde fois, prévenez les joueurs que cette décision met fin à la campagne. S’ils la maintiennent, passez à la fin intitulée « L’aube sans réponse », au scénario 15.
        </p>

        <BookHeading>L’avenir de la machine</BookHeading>
        <p>
          Irius fait remarquer que les personnages ont choisi entre deux nuits à l’auberge, et que la machine permettrait de faire le même choix pour le monde entier. Chaque allié présent leur demande aussitôt une promesse.
        </p>
        <RuleBox title="Les exigences des alliés" label="Règle">
          <p>
            <strong>Serena</strong> veut que la machine soit détruite. Elle ne la confierait à personne, pas même à l’empereur. Caeso peut parler en son nom.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, magistère du Synode, une école de mages, veut la conserver intacte pour l’étudier.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, espionne du Collège des Murmures, l’école rivale, veut la détruire et brûler ses plans, en particulier ceux que Calara souhaiterait rapporter.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, envoyé des Elfes noirs de Morrowind, ne s’intéresse pas à la machine. Il réclame les restes du géant, qui a été forgé sous les montagnes de son pays.
          </p>
        </RuleBox>
        <p>
          Les personnages peuvent s’engager auprès d’un seul allié, faire des promesses à tous ou réserver leur réponse. Notez leurs paroles exactes, car les alliés les leur rappelleront au scénario 15.
        </p>

        <BookHeading>La trêve entre Calara et Silene</BookHeading>
        <p>
          Au scénario 8, Calara menaçait de partir si un mage du Collège des Murmures rejoignait l’alliance. L’histoire de Livia l’a fait changer d’avis, et elle propose une trêve à Silene pour la durée du voyage. Les deux femmes refusent encore de se parler, et chacune demande au personnage assis entre elles de transmettre ses réponses à l’autre. Si l’une d’elles est absente, l’échange a lieu par lettres, qu’un personnage lit à voix haute. Toutes deux travailleront au bastion à partir du scénario 11.
        </p>

        <BookHeading>Les promesses du scénario 8</BookHeading>
        <p>
          Avant la fin du repas, les alliés rappellent aux personnages leurs engagements. N’utilisez que ceux qui ont été pris à votre table.
        </p>
        <p>
          <strong>Le rapport hebdomadaire.</strong> Si le groupe a promis un rapport à Serena chaque semaine, Caeso réclame le premier. Un joueur le dicte en trois phrases. Notez tout mensonge ou tout refus, car la légate en demandera compte au scénario 15.
        </p>
        <p>
          <strong>Le journal incomplet.</strong> Si Vedran a reçu une copie incomplète du journal dwemer, il a numéroté les pages et demande devant tous où se trouvent les autres. Il se satisfait de les obtenir. Dans le cas contraire, il rompt l’accord et repart avec ses savants, et le groupe coche 1 cran.
        </p>
        <p>
          <strong>La condition supplémentaire.</strong> Si un allié avait ajouté une condition à son accord, il en exige l’application. Il impose par exemple son neveu sur le chantier, ou réclame une heure seul avec le fragment. En cas de refus, il quitte le bastion, et le groupe coche 1 cran.
        </p>
      </BookSection>

      <BookSection title="10. La lettre de menace">
        <p>
          À la fin du repas, Irius apporte une lettre adressée aux personnages : « Votre prochain voyage s’achèvera plus tôt que prévu. Vaelor. » L’espion, ou celui qui a repris son nom, espère les effrayer assez pour que les réparations soient bâclées. L’endroit où cette lettre a été trouvée dépend de ce qu’il sait.
        </p>

        <BookHeading>Si Vaelor connaît le bastion</BookHeading>
        <p>
          La lettre était posée sur les calculs d’Irius, dans son bureau fermé à clé, et la serrure est intacte. Caeso constate qu’un double de la clé a disparu de son tiroir. Trente ouvriers sont arrivés cette semaine, et n’importe lequel a pu le prendre. Les personnages pourront démasquer le coupable au scénario 11.
        </p>
        <p>
          Des guetteurs de Vaelor surveillent aussi la cour depuis les collines. Les personnages peuvent faire transporter de nuit les pièces les plus précieuses dans une grange voisine. Cela coûte 1 cran, et les guetteurs n’observent plus qu’une cour presque vide. S’ils n’en font rien, les guetteurs notent chaque départ, et deux soldats suivront le groupe jusqu’au Marais noir au scénario 11.
        </p>

        <BookHeading>Si Vaelor cherche encore le bastion</BookHeading>
        <p>
          La lettre a été envoyée à la capitale, puis transmise au bastion avec le courrier de Caeso. Elle est adressée au faux nom que le groupe utilise en voyage. Vaelor connaît donc cette identité, mais ignore où se trouvent les personnages. Demandez aux joueurs à qui ils ont donné ce nom récemment.
        </p>

        <BookHeading>Les nouveaux ouvriers</BookHeading>
        <p>
          Lorsque les personnages traversent la cour, décrivez-leur trois ouvriers embauchés cette semaine, sans insister sur l’un d’eux. Une charpentière aux bras puissants marche pieds nus dans les copeaux en chantant faux. Un apprenti compte des clous, se trompe et recommence. Un homme bien coiffé corrige une faute sur l’étiquette d’une caisse, puis leur tient la porte.
        </p>
        <RuleBox title="L’homme bien coiffé" label="Secret">
          <p>
            <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj> contrôle les pièces du navire pour Caeso et sabote les réparations pour Vaelor. Il est arrivé dans un chariot bâché et ne peut donc pas indiquer la route du bastion à son maître. Si la lettre se trouvait dans le bureau d’Irius, c’est lui qui l’y a déposée.
          </p>
          <p>
            Au scénario 8, l’homme qui achetait des renseignements à Tullus, le greffier du palais, corrigeait lui aussi les fautes. Un joueur peut faire le rapprochement et se méfier de Lucan dès maintenant. Ses papiers sont toutefois en règle, son écriture est droite, et Caeso refuse d’enfermer sans preuve un employé aussi soigneux.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="11. La cale">
        <p>
          Tard dans la nuit, Irius ne parvient pas à dormir et invite les personnages à voir le navire avec lui. Prévoyez une vingtaine de minutes pour cette dernière scène. Lorsqu’ils arrivent dans la cale, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Une seule lampe brûle au pied des échafaudages. La coque occupe toute la cave au-dessus de vous. Quelqu’un a gratté la vase sur une petite surface, et le métal qui apparaît dessous a la couleur du miel.
          </p>
          <p>
            Un panneau du plafond est ouvert sur le ciel. Une demi-lune rouge se montre au bord de l’ouverture et éclaire le flanc du navire. Sur le mur du fond, une lune est dessinée à la craie, suivie d’une rangée de traits.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="cale" />
        <p>
          Les traits comptent les nuits qui restent avant le départ. Irius demande aux personnages de lui raconter toute l’affaire depuis le début, comme s’il était un marchand de poisson qui n’en a jamais entendu parler. Laissez les joueurs se relayer et posez, dans le rôle d’Irius, les questions qui leur permettent de compléter le récit. Assurez-vous qu’ils ont retenu les quatre points suivants.
        </p>
        <RuleBox title="Ce que les joueurs doivent savoir" label="Conseil">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Le Thalmor envoie le Numidium écraser la Cité impériale, et le passage de ce géant fait exister plusieurs nuits à la fois.</li>
            <li>La lumière de Masser l’immobilise, sauf lorsque la lune est cachée ou couchée.</li>
            <li>Une machine située sur Masser peut l’arrêter définitivement, et le fragment en est la clé.</li>
            <li>Le navire partira deux jours avant la nouvelle lune, le seul soir possible.</li>
          </ul>
        </RuleBox>
        <p>
          Irius révèle ensuite une dernière information tirée du journal. Pour réveiller la machine, il faut garder un seul monde à l’esprit pendant que tous les autres cherchent à s’y introduire. Il s’y est exercé sans succès, alors que les personnages y sont parvenus au petit déjeuner. Si le monde a tranché à leur place à l’auberge, il souligne qu’ils sont du moins les seuls ici à l’avoir tenté.
        </p>
        <p>
          Il manque enfin trois pièces au navire, réparties dans trois lieux dangereux. Caeso écrit cette nuit même au gardien du premier, un dépôt de l’Empire. Depuis la lettre de menace, Irius se méfie des oreilles indiscrètes et ne nommera les deux autres qu’au scénario 11.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Espion Vaelor', nombre: 'zone 5', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Fuit au premier coup reçu si la porte est libre.' },
          { nom: 'Espion de la route', nombre: '3, zone 4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Le colporteur, la nonne et le garçon d’écurie. Fuient à la moitié de leur Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2, zone 5', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Postés dans la rue. Si Vaelor a été surpris, ils n’arrivent qu’au troisième tour, et seulement si le combat est bruyant.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>À la fin de la conversation avec Irius, lisez ou paraphrasez le texte suivant.</p>
        <ALire>
          <p>
            La lune descend derrière le mur de la cour. Sa lumière rouge remonte lentement le long de la coque, passe sur les chaînes, atteint le bord du panneau et disparaît. Il ne reste que la lampe d’Irius.
          </p>
        </ALire>
        <p>
          Masser est couchée, et le Numidium vient de se remettre en marche. Laissez aux joueurs le temps de le comprendre avant de mettre fin à la partie. Le scénario 11 commence quatre jours plus tard.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez le nombre de crans cochés sur l’horloge du bastion, ainsi que les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a raconté la nuit du fleuve.', change: 'Livia s’est noyée. Sa lettre permet d’égarer l’armée, et l’horloge compte neuf crans.', quand: 'Scénario 11' },
            { fait: 'Le groupe a raconté la nuit des cartes.', change: 'Livia rejoint le bastion au premier retour de voyage. Une fois par scénario, un personnage peut relancer un jet de Sang-froid raté face à une distorsion.', quand: 'Scénarios 11 à 15' },
            { fait: 'Vaelor connaît le bastion et les pièces n’ont pas été déplacées.', change: 'Deux soldats suivent le groupe jusqu’au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a la sacoche de Vaelor.', change: 'Le billet révèle l’écriture penchée du traître et donne un bonus de +2 au premier jet contre le sabotage.', quand: 'Scénario 11' },
            { fait: 'L’horloge aurait dû dépasser 2 crans.', change: 'Les ouvriers épuisés surveillent mal le navire. Le premier jet contre le sabotage subit un malus de -2.', quand: 'Scénario 11' },
            { fait: 'La route a été calculée correctement.', change: 'Le pilote bénéficie d’un bonus de +2 à son premier jet.', quand: 'Scénario 12' },
            { fait: 'Le calcul est faux ou n’a pas été vérifié.', change: 'Le navire se pose trop loin de la machine. Le groupe commence avec 5 d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La flotte de Serena attaque Alinor.', change: 'L’armée du Thalmor repart défendre sa capitale. Même si l’horloge est pleine, personne ne tire sur le navire au décollage.', quand: 'Scénarios 11 et 12' },
            { fait: 'Des artisans du bastion sont partis avec la flotte.', change: 'L’horloge comptait déjà 2 crans. Le navire a une avarie supplémentaire.', quand: 'Scénario 11' },
            { fait: 'Le groupe a protégé la déserteuse.', change: 'Serena l’apprend et vient en parler aux personnages.', quand: 'Scénario 15' },
            { fait: 'Le groupe a fait une promesse sur l’avenir de la machine.', change: 'Les alliés lui rappellent ses paroles exactes.', quand: 'Scénario 15' },
            { fait: 'Le rapport à Serena était mensonger ou a été refusé.', change: 'Caeso l’a consigné, et la légate demande des comptes.', quand: 'Scénario 15' },
            { fait: 'Un allié a quitté le bastion.', change: 'Il a rappelé ses ouvriers. S’il s’agit du propriétaire du bastion, cochez 1 cran au début du scénario 11. S’il s’agit de Vedran, il ne montera pas à bord.', quand: 'Scénarios 11 et 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
