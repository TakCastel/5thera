import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Le Poids des trônes' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="Un trésor trop grand pour eux">
        <p>
          Les personnages reviennent de l’Airain creux avec de quoi construire un vaisseau capable de quitter le
          monde. C’est une découverte immense, et ils n’ont ni chantier ni argent pour en faire quoi que ce soit. À
          la Cité impériale, cinq personnes seraient prêtes à les aider. Chacune a ses raisons, dont certaines sont
          bonnes, et chacune compte bien garder une part de la découverte en échange.
        </p>
        <p>
          Le temps presse, car le Conseil des Anciens a eu vent de l’affaire. Dans deux jours, il votera à huis clos
          la saisie de tout ce que le groupe transporte. Avant ce vote, il faut donc trouver un protecteur et un
          endroit où travailler. C’est un scénario de discussions, où l’on se bat très peu, et il plaira surtout aux
          joueurs qui aiment négocier. Pour les autres, il y a un greffier à démasquer, une expérience de magie
          dangereuse et, à la fin, une forteresse à choisir.
        </p>
      </BookSection>

      <BookSection title="Faire l’inventaire">
        <p>
          Commencez par demander au groupe ce qu’il possède encore. La tablette, le journal dwemer, le fragment
          d’éthérium, les feuillets du dossier et l’ordre trouvé
          sur <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> sont autant de preuves. Montrée à la bonne
          personne, chacune donne +2 au test de Discours. Un service rendu pendant l’acte II compte de la même
          manière, si l’interlocuteur en a entendu parler. Le bonus total ne dépasse jamais +4.
        </p>
        <p>
          Si Cassian a gardé la tablette, le journal suffira à ouvrir les portes, mais il ne donnera pas ce bonus.
          Si c’est le fragment qui a disparu, rassurez les joueurs assez tôt : l’administration a reçu le rapport
          d’un douanier qui a vu un officier altmer l’emporter vers Anvil, et ils auront l’occasion de le reprendre
          là-bas.
        </p>
        <p>
          Enfin, si leur contact de l’acte II est toujours en vie, <Pnj slug="archivist-celinne-fairmont">Celinne
          Fairmont</Pnj> ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> leur a écrit pendant le voyage. Des
          étrangers font le tour des marchands et proposent des sommes absurdes contre des « droits de
          récupération » dwemers. La lettre leur conseille de ne rien signer avant d’avoir rencontré tous ceux qui
          les réclament.
        </p>
      </BookSection>

      <BookSection title="On vous attendait">
        <ALire>
          <p>
            Vous voyez la Tour d’Or Blanc depuis hier matin, et elle n’a presque pas grandi. Le pont, lui, est noir
            de monde. Vous avancez au pas entre une charrette de choux et une famille qui se dispute, au-dessus d’un
            lac gris où des barques attendent leur tour pour décharger. À la porte, un garde sort de sa manche une
            feuille pliée en quatre. Il la lit, il vous regarde l’un après l’autre, puis il la range et vous fait
            signe de passer. Il n’a pas demandé vos noms.
          </p>
          <p>
            De l’autre côté, la foule se disperse dans les rues et vous pouvez enfin respirer. Un homme d’une
            quarantaine d’années attend au pied d’une colonne, à l’abri du vent. Il est mince, bien rasé, et son
            uniforme n’a pas dû voir souvent la pluie. En vous apercevant, il compte à voix basse, vérifie son
            compte et s’avance avec une lettre à la main. « Bonjour, dit-il. Vous avez fait bonne route ? C’est pour
            vous, je le crains. »
          </p>
        </ALire>
        <p>
          La lettre convoque les personnages pour une affaire de reliques illégales et précise que « tout refus sera
          interprété comme un acte hostile ». Celui qui la porte s’appelle <Pnj slug="aide-caeso-vibius">Caeso
          Vibius</Pnj>. Il est l’assistant d’une légate, c’est-à-dire qu’il passe ses journées à préparer les
          rencontres des autres. Il n’a pas d’hostilité particulière envers le groupe, il est même plutôt curieux,
          et il leur laisse une heure pour déposer leurs bagages.
        </p>
        <p>
          Cette heure est la seule où personne ne les surveille officiellement, et les joueurs le devineront. S’ils
          préfèrent suivre Caeso tout de suite avec leurs preuves, il apprécie le geste et le premier test contre
          lui gagne +2. Ils peuvent aussi courir au Front de mer, le quartier des quais, où l’on loue des caves à la
          semaine sans poser de questions, et y cacher une partie du butin. Dans ce cas, une femme aux gants fins
          les suit depuis la porte. Tant qu’ils ne la repèrent pas, leur cachette n’en est pas une.
        </p>

        <BookHeading>Un par un dans l’antichambre</BookHeading>
        <p>
          Caeso reçoit ensuite les personnages séparément, dans une petite pièce aux chaises trop basses. Prenez les
          joueurs à part, une minute chacun, et posez à tous les trois mêmes questions : où ils ont trouvé ces
          objets, qui le sait, et qui les a suivis. La scène ne fonctionne que s’ils ignorent ce que les autres ont
          répondu.
        </p>
        <p>
          « Excusez les chaises, dit-il en préparant sa plume. Je vais noter ce que vous me dites et la légate lira
          tout. Si vous avez caché quelque chose en ville, dites-le-moi maintenant, s’il vous plaît. Elle le prendra
          beaucoup mieux ce soir, de ma part, que demain, de la part d’un garde. »
        </p>
        <p>
          Un mensonge préparé ensemble demande un test de Discours. Celui qui avoue franchement gagne son estime, et
          Caeso reviendra le voir le soir même, un peu gêné, pour lui confier qu’il soupçonne quelqu’un de la maison
          de vendre des renseignements. Il ne sait plus à qui en parler ici.
        </p>
      </BookSection>

      <BookSection title="Sous la Tour">
        <p>
          On conduit enfin le groupe dans la salle des Sceaux, une pièce ronde sans fenêtre, sous la Tour d’Or
          Blanc. Les gardes restent dehors. Deux personnes attendent, et il suffit de les voir pour comprendre
          qu’elles ne s’apprécient guère. La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> se
          tient debout près de la table. C’est une femme d’une cinquantaine d’années, aux épaules larges et aux
          cheveux gris coupés court, qui commande une partie des troupes de la province et redoute une nouvelle
          guerre depuis que la dernière est finie. Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius
          Daro</Pnj> est assis. Il a vingt ans de plus qu’elle, un visage rond et un sourire de grand-père. C’est
          pourtant lui qui a demandé le vote.
        </p>
        <p>« À quelle distance sont-ils ? » demande Serena.</p>
        <p>« Laissez-les donc s’asseoir, dit Daro. J’aimerais surtout savoir à qui ils en ont parlé. »</p>
        <p>« Je leur ai posé une question, conseiller. »</p>
        <p>« Et moi une autre. Nous avons deux jours, je crois. »</p>
        <p>
          C’est Serena qui a obtenu ces deux jours. Dès que les personnages étalent leurs plans sur la table, les
          deux rivaux oublient de se chamailler. Le Thalmor bâtit quelque chose sur la côte d’Alinor, et l’Empire
          n’a rien à lui opposer. S’ils possèdent le feuillet des achats, donnez-leur le plaisir de trouver
          l’anomalie eux-mêmes. Le Domaine aldmeri a commandé des articulations de laiton bien trop grandes pour un
          navire.
        </p>
        <p>
          Le journal contient aussi une mauvaise nouvelle, et il vaut mieux la dire clairement. Il faut deux sources
          d’éthérium. Le fragment de l’Airain creux est la clé, dont on aura besoin à l’arrivée. La seconde pierre
          doit servir de cœur au vaisseau. Aucun commanditaire ne paiera une coque sans savoir où trouver ce cœur,
          et Caeso promet donc de fouiller les registres des douanes.
        </p>
      </BookSection>

      <BookSection title="Deux jours pour choisir">
        <p>
          Le groupe dispose de quatre demi-journées. Une visite en coûte une, tout comme une enquête ou une cachette
          à déplacer. On peut se séparer pour aller plus vite, au risque de promettre deux fois la même chose.
          Serena et Daro restent au palais, et les trois autres ont fait porter une invitation dans l’heure. Quatre
          demi-journées pour cinq portes, cela veut dire que quelqu’un sera vexé.
        </p>
        <p>
          Chaque accord se conclut par un test de Discours DD 13. Chacun de ces cinq personnages a aussi une chose
          qu’il ne pardonne pas. Si le groupe franchit cette limite, l’accord est rompu, à moins de sacrifier autre
          chose pour le sauver. Jouez les rencontres à votre façon. Les échanges qui suivent vous donnent le ton de
          chacun.
        </p>

        <BookHeading>La légate, dans la cour des écuries</BookHeading>
        <p>
          Serena reçoit dehors, pendant qu’on selle les chevaux d’une patrouille. Elle avait vingt ans pendant la
          Grande Guerre et elle a gardé de cette époque l’habitude de parler des choses graves en marchant.
        </p>
        <p>
          « J’ai un fort vide au pied des monts Jerall. Le toit est à refaire. Je vous le donne, avec une escorte et des
          laissez-passer. En échange, je veux un rapport par semaine, que vous remettrez à Caeso. »
        </p>
        <p>« Et si nous n’avons rien à raconter ? » demandera sûrement un joueur.</p>
        <p>
          « Vous l’écrirez quand même. Une semaine sans courrier, et j’envoie une patrouille voir si vous êtes
          morts. » Elle vérifie la sangle d’un cheval avant de continuer. « L’envoyé des Redoran va vous demander
          une copie de vos papiers. Il est aimable, je n’ai rien contre lui. Mais si une copie de ces plans part à
          l’étranger, je viendrai vous arrêter moi-même. Je préfère que vous le sachiez. »
        </p>

        <BookHeading>Le conseiller, après le déjeuner</BookHeading>
        <p>
          Daro invite le groupe à finir un plat de poires dans son cabinet. Il n’est pas méchant. Il a vu des
          émeutes, il en a encore peur, et il est persuadé qu’une nouvelle pareille mettrait le feu à la capitale.
          S’il le pouvait, il enterrerait tout le projet.
        </p>
        <p>
          « Je peux faire retirer ce vote. Je peux vous trouver de l’or, et des archives que même la légate n’a
          jamais lues. Il y a aussi un vieil arsenal, il est à vous si vous supportez les commis qui y travaillent
          encore. »
        </p>
        <p>« Et vous voulez quoi ? »</p>
        <p>
          « La tablette. L’original, dans un coffre du Conseil. Vous en garderiez un relevé, bien sûr. Si vous ne
          l’avez plus, je prendrai le journal. » Il pousse le plat vers ses invités. « Je vous demande surtout
          d’être discrets. S’il y a un scandale, si l’on crie votre histoire sur le marché, je ne vous connais plus.
          Je dirai même le contraire, et on me croira. »
        </p>

        <BookHeading>La magistère, dans son atelier</BookHeading>
        <p>
          Le Synode est la grande assemblée de mages reconnue par l’Empire. Sa
          déléguée, <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, est une Bretonne maigre et très droite,
          aux cheveux blancs relevés sous un bonnet de travail. Elle a consacré sa vie à l’éthérium sans jamais en
          tenir plus d’un grain, et elle a du mal à cacher son impatience.
        </p>
        <p>
          « Vous l’avez transporté dans quoi ? Dans un sac ? Un sac en toile ? Asseyez-vous là. Non, pas là, c’est
          mouillé. » Elle déplace elle-même le tabouret. « Je voudrais le voir réagir, une seule fois, dans la cuve.
          Si c’est bien ce que je crois, je vous envoie mes artificiers. Nous avons aussi une tour de garde, sur une
          île du lac Rumare, dont personne ne se sert. »
        </p>
        <p>« Et sur le chantier, qui décide ? »</p>
        <p>
          « Vous. Mais on suivra mon protocole de sécurité, en entier, même les pages qui vous paraîtront inutiles.
          J’ai déjà enterré deux assistants. Et je ne veux personne du Collège des Murmures dans mon atelier. S’il
          en entre un, mes gens rentrent chez eux le jour même. »
        </p>

        <BookHeading>La femme du Front de mer</BookHeading>
        <p>
          Le Collège des Murmures est l’autre assemblée de mages, la rivale du
          Synode. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> y fait du renseignement, dans une branche
          que ses propres supérieurs refusent de reconnaître. Le rendez-vous a lieu dans une gargote bruyante. C’est
          une petite femme brune d’environ trente-cinq ans, habillée en marchande de poisson, qui commande pour tout
          le monde sans demander.
        </p>
        <p>
          « Mangez, sinon on va nous regarder. Alors voilà, il y a quelqu’un qui vend des noms chez la légate. Vous
          allez poser une fausse note sur le bureau de Caeso, et moi je regarderai où elle ressort. »
        </p>
        <p>« Pourquoi ne pas le prévenir, lui ? »</p>
        <p>
          « Parce que c’est peut-être lui. Je ne crois pas, mais je me suis déjà trompée. » Elle pousse le pain vers
          son voisin. « Contre ça, j’ai des papiers, des caches, et une ancienne prison dans la falaise au-dessus du
          lac. C’est humide. Et vous n’écrivez mon nom nulle part, d’accord ? Le dernier qui l’a fait voulait juste
          me remercier. J’ai dû déménager dans la nuit, et l’ami qui me logeait n’a pas eu le temps. »
        </p>
        <p>
          La note se glisse sans test si le groupe est reçu chez Caeso pour un autre motif. Mais s’il les a pris en
          amitié, les joueurs auront sans doute mauvaise conscience au moment de tromper un homme qui les a bien
          traités.
        </p>

        <BookHeading>L’envoyé des Redoran</BookHeading>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> loge dans le quartier des délégations
          étrangères. C’est un Elfe noir de haute taille, sec, au visage marqué par une vieille brûlure. Sa Maison
          vit en Morrowind depuis des siècles à côté des ruines dwemers et il estime que cet héritage revient à ceux
          qui l’ont eu sous leurs pieds. Montrez-lui le feuillet des achats, ou racontez-le-lui si le groupe ne l’a
          plus. Il réfléchit un moment, va fermer la porte et se rassoit.
        </p>
        <p>
          « Quarante articulations de cette taille. Ce sont des genoux, vous savez, j’en ai vu de plus petits chez
          moi. Personne n’en met sur un bateau. » Il se frotte la joue. « Je crois qu’ils assemblent un corps. »
        </p>
        <p>« Un corps de quoi ? »</p>
        <p>
          « J’ai une idée, et je prie pour me tromper. Permettez-moi d’écrire d’abord à mes anciens. En attendant,
          je peux vous prêter des gens qui connaissent ces machines, et des passeurs. Nous avons un comptoir
          fortifié près de Cheydinhal, vous y seriez tranquilles. Je demande une copie du journal, complète. Mes
          anciens la feront vérifier page par page. S’il en manque une, c’est moi qu’ils puniront, et je viendrai
          vous demander pourquoi. »
        </p>
        <p>
          Il raconte aussi une histoire qu’on lui a rapportée la veille. Près de Rimmen, une patrouille aurait vu un
          bras de métal dépasser de la brume, plus haut qu’un clocher. Au matin, il n’y avait aucune trace dans
          l’herbe.
        </p>

        <BookHeading>Quand les promesses se contredisent</BookHeading>
        <p>
          Vos joueurs auront vite compris le problème. Vedran réclame ce que Serena interdit, et Calara ne
          supportera pas Silene sur son chantier. Ils peuvent choisir un camp, ou servir l’un en trompant l’autre.
          Ils peuvent aussi enfermer deux rivaux dans la même pièce pour leur arracher un compromis. Encouragez
          cette dernière idée, qui donne souvent la meilleure scène de la séance, et ne demandez un test qu’à la fin
          de la dispute.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Qui</th>
                <th>Demande</th>
                <th>Offre</th>
                <th>Ligne rouge</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Serena (Légion)</td>
                <td>Un rapport par semaine, remis à Caeso</td>
                <td>Laissez-passer, escorte, fort des monts Jerall</td>
                <td>Une copie des plans à l’étranger</td>
              </tr>
              <tr>
                <td>Daro (Conseil)</td>
                <td>La tablette, ou à défaut le journal</td>
                <td>Or, archives, fin du vote, vieil arsenal</td>
                <td>Un scandale public</td>
              </tr>
              <tr>
                <td>Calara (Synode)</td>
                <td>Une démonstration, puis son protocole</td>
                <td>Artificiers, tour sur une île du lac Rumare</td>
                <td>Les Murmures dans son atelier</td>
              </tr>
              <tr>
                <td>Silene (Murmures)</td>
                <td>Une fausse note chez Caeso</td>
                <td>Faux papiers, caches, prison de la falaise</td>
                <td>Son nom sur un papier</td>
              </tr>
              <tr>
                <td>Vedran (Redoran)</td>
                <td>Une copie complète du journal</td>
                <td>Spécialistes, passeurs, comptoir près de Cheydinhal</td>
                <td>Une copie falsifiée</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="La pierre qui chante">
        <p>
          Si Calara obtient sa démonstration, elle plonge le fragment dans une cuve de verre épais entourée de tiges
          de cuivre, puis elle lance un sort d’Altération. Quand le groupe n’a plus le fragment, elle se sert du
          grain que possède le Synode et la scène se déroule de la même façon.
        </p>
        <ALire>
          <p>
            D’abord, il ne se passe rien, et la magistère fronce les sourcils. Puis le bord de la cuve se met à
            vibrer. C’est une note très basse, que vous sentez dans vos dents avant de l’entendre. Elle monte. Sur
            les étagères, les outils de métal la reprennent l’un après l’autre, et la boucle de votre ceinture fait
            pareil.
          </p>
          <p>
            Un apprenti recule jusqu’au mur. En suivant son regard, vous voyez les ombres de la pièce, celle de la
            table, celle des tabourets et les vôtres. Il y a deux lampes allumées derrière vous. Toutes les ombres
            devraient partir vers la porte, et elles sont tournées vers la pierre. « Quelqu’un doit tenir cette note
            avec moi, dit Calara sans quitter la cuve des yeux. Vite, s’il vous plaît. »
          </p>
        </ALire>
        <p>
          Un personnage doit garder la note stable pendant qu’elle mesure. Le groupe peut aussi saboter l’essai,
          afin que personne ne connaisse la véritable puissance du fragment. Calara signera alors sans insister.
          Seulement, elle prévoira des protections trop faibles pour le vaisseau, et le jour où elle comprendra
          pourquoi, elle ne l’oubliera pas.
        </p>
      </BookSection>

      <BookSection title="Celui qui vend la liste">
        <p>
          La fausse note de Silene, ou bien une demi-journée passée à enquêter avec Caeso, conduit au même homme.
          Tullus Adrio est greffier depuis vingt-deux ans. Il a un petit garçon malade des poumons, dont les remèdes
          coûtent plus que son salaire, et il recopie la liste des visiteurs pour quelqu’un qui la lui paie bien.
          Quand on le met devant le fait, il n’essaie même pas de nier.
        </p>
        <p>« C’étaient seulement des noms, dit-il. Il ne m’a jamais demandé que des noms. »</p>
        <p>« Qui ça, il ? » demande Caeso.</p>
        <p>
          « Je ne sais pas. Un Impérial, très correct. Il me rend les feuilles avec les fautes corrigées, et je me
          disais, bon, quelqu’un qui corrige les fautes… » Il s’arrête et regarde les personnages. « Qu’est-ce que
          vous allez faire pour mon fils ? »
        </p>
        <p>
          Cet acheteur est le saboteur du scénario 11, alors gardez le détail des fautes corrigées en tête. Livrer
          Tullus satisfait Serena et coupe la piste. On peut aussi le garder en place pour nourrir l’ennemi de
          mensonges, à condition de lui promettre qu’on protégera l’enfant. Notez cette promesse, elle reviendra à
          la toute fin de la campagne.
        </p>
      </BookSection>

      <BookSection title="Un toit à eux">
        <p>
          La veille du vote, le groupe désigne son commanditaire principal, celui dont il accepte le site. Les
          autres accords tiennent toujours, tant qu’aucune limite n’a été franchie. Pour vous simplifier la vie,
          gardez le même plan quel que soit l’endroit, avec un mur d’enceinte, une cour et, sous la roche, une cale
          assez vaste pour un navire. La suite de la campagne l’appelle le bastion.
        </p>
        <p>
          Emmenez-y les personnages avant la fin de la séance, même pour une seule scène. Demandez aux joueurs de
          lui donner un nom, puis à chacun d’inventer un détail, une odeur dans la cuisine ou un escalier trop
          raide. Écrivez tout. Ils y reviendront pendant tout l’acte, et ils défendront bien mieux un endroit qu’ils
          ont imaginé.
        </p>
        <RuleBox title="S’ils refusent tout le monde" label="Conseil">
          <p>
            C’est un choix respectable, et il a un prix. Le groupe installe un chantier clandestin dans une mine
            noyée, où personne ne lui donne d’ordres. En contrepartie, la saisie est votée, la Légion les recherche
            sans grand zèle et le vaisseau partira avec une avarie. Les joueurs désignent tout de même l’un des
            cinq, celui avec qui ils se sont le mieux entendus. Il viendra les aider sans en parler à son camp.
          </p>
        </RuleBox>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Repérer la femme aux gants fins',
            competence: 'Perception',
            dd: 13,
            reussite: 'On peut la semer, ou la suivre à son tour jusqu’au bureau où travaille Tullus Adrio.',
            echec: 'La cachette est visitée pendant la nuit. Rien ne manque au matin, mais chaque page a été recopiée.'
          },
          {
            situation: 'Tenir la même version devant Caeso',
            competence: 'Discours, test de groupe',
            dd: 12,
            reussite: 'Il ouvre la porte et n’inscrit que ce que les personnages veulent bien voir inscrit.',
            echec: 'Il comprend ce qu’on lui cache et le dit à Serena, qui exigera deux rapports par semaine.'
          },
          {
            situation: 'Conclure un accord',
            competence: 'Discours (+2 par preuve ou service, +4 au plus)',
            dd: 13,
            reussite: 'L’offre est acquise au prix annoncé.',
            echec: 'L’offre tient, avec une clause de plus : un surveillant à demeure, une dette d’honneur ou une date limite.'
          },
          {
            situation: 'Tenir la note de l’éthérium',
            competence: 'Altération ou Sang-froid',
            dd: 14,
            reussite: 'Calara obtient ses mesures et reconnaît devant tout l’atelier que le mérite revient au groupe.',
            echec: 'La cuve éclate et chacun prend 1d6 dégâts. Tout le quartier sait désormais que le Synode étudie de l’éthérium.'
          },
          {
            situation: 'Remettre une copie tronquée à Vedran',
            competence: 'Savoir (Dwemers) ou Illusion',
            dd: 15,
            reussite: 'L’accord tient jusqu’au scénario 10, où il découvre la coupe et réclame réparation.',
            echec: 'Il s’en aperçoit et demande où est la page manquante. Seule une vérité gênante peut encore sauver l’accord.'
          }
        ]}
      />

      <BookSection title="Une pierre bleue à Anvil">
        <p>
          Après le vote, Caeso retrouve le groupe avec un extrait de registre qu’il a cherché une partie de la nuit.
          Le mois dernier, les douanes d’Anvil ont saisi une caisse contenant « une pierre bleue qui fait sonner le
          métal autour d’elle ». Elle attend dans un entrepôt scellé, le numéro 7. Le cœur du vaisseau est donc
          là-bas. Malheureusement, le greffier a vu passer la même page, et il faut supposer que l’ennemi la connaît
          aussi. Le groupe doit partir pour la côte ouest sans attendre, pendant que les travaux commencent au
          bastion.
        </p>
        <p>
          Avec un commanditaire, les personnages arriveront à Anvil munis de papiers en règle et d’une obligation à
          tenir. Avec plusieurs, le chantier avancera vite, et tout ce beau monde se retrouvera à la même table au
          scénario 10. S’ils sont restés seuls, ils entreront dans le port sous un faux nom et l’entrepôt leur sera
          fermé.
        </p>
        <p>
          Pour finir, demandez-leur dans quelle auberge ils passent leur dernière nuit en ville. Quelle que soit la
          réponse, une enveloppe est posée sur l’oreiller. Elle ne contient qu’une ligne, dans un aldmeri parfait,
          « Nous vous avons vus entrer », et la signature de <Pnj slug="agent-vaelor">Vaelor</Pnj>. S’il est mort à
          l’acte II, son successeur a repris le nom, et vous le jouerez de la même manière jusqu’à la fin de l’acte.
        </p>
        <p>
          Gardez la liste des engagements pris ici, tenus ou non, car les cinq commanditaires viendront demander des
          comptes à l’épilogue du scénario 15. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand
          quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
