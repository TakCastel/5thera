import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Intrigues à la Tour d’Or Blanc' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire. À l’acte II, dans une ruine
          appelée l’Airain creux, ils ont trouvé les plans d’un vaisseau volant dessiné par les Dwemers, un
          peuple d’ingénieurs disparu depuis des siècles. Ce vaisseau peut quitter Nirn, leur monde, et voyager
          jusqu’aux lunes. Ils voudraient le construire, mais ils n’ont ni argent, ni atelier, ni ouvriers.
        </p>
        <p>
          Cinq personnes puissantes proposent de les aider, et chacune demande quelque chose en échange. Les
          joueurs ont deux jours pour les rencontrer et choisir avec qui ils s’allient. Passé ce délai, le
          Conseil des Anciens, qui gouverne l’Empire avec l’empereur, votera une loi pour leur confisquer toutes
          leurs trouvailles. À la fin, le groupe s’installe dans une forteresse où commence la construction du
          vaisseau, puis il part chercher à Anvil, une ville portuaire de l’ouest, la pierre magique qui fera
          fonctionner le navire. S’il refuse tout le monde, il peut continuer seul, mais en se cachant.
        </p>
      </BookSection>

      <BookSection title="Un trésor trop grand pour eux">
        <p>
          C’est un scénario de discussions, où l’on ne se bat presque pas. Les cinq personnes qui proposent leur aide seront appelées ici les commanditaires. Elles ont des raisons différentes d’aider le groupe, dont certaines sont bonnes, et chacune compte bien garder une
          part de la découverte. Le problème, c’est que leurs demandes se contredisent. Dire oui à l’un, c’est
          souvent fâcher l’autre, et vos joueurs vont devoir négocier, mentir ou choisir un camp.
        </p>
        <p>
          Pour ceux qui aiment moins parler, il y a aussi un espion à démasquer dans les bureaux du palais, une
          expérience de magie dangereuse et, à la fin, une forteresse à choisir et à aménager.
        </p>
      </BookSection>

      <BookSection title="Faire l’inventaire">
        <p>
          Commencez par demander au groupe ce qu’il a encore en sa possession, parce que ces objets vont servir
          de preuves pendant les négociations. Il peut avoir la tablette, c’est-à-dire la plaque de métal où
          sont gravés les plans du vaisseau et la route jusqu’à Masser, la grande lune rouge. Il peut avoir le
          journal des ingénieurs dwemers, et un fragment d’éthérium, un cristal bleu rare qui contient une
          énergie énorme. Il a peut-être aussi les feuillets du dossier volé au Thalmor, à l’acte I. Le Thalmor
          est le gouvernement des Hauts-Elfes, l’ennemi de l’Empire. Enfin, il a pu récupérer l’ordre écrit que
          transportait <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, le mercenaire payé par le
          Thalmor pour leur prendre ces trouvailles au scénario 7.
        </p>
        <p>
          Chaque preuve montrée à une personne qu’elle intéresse donne +2 au test de Discours. Les feuillets et l’ordre de Cassian intéressent ceux qui surveillent le Thalmor, c’est-à-dire la légate Serena et l’espionne Silene. La tablette intéresse le conseiller Daro, le fragment la magistère Calara, et le journal l’envoyé Vedran. Vous ferez leur connaissance plus bas. Un service rendu
          pendant l’acte II donne aussi +2, si l’interlocuteur en a entendu parler. Le bonus total ne dépasse
          jamais +4.
        </p>
        <p>
          Il se peut que Cassian soit reparti avec la tablette. Le journal suffira alors pour qu’on accepte de
          recevoir les personnages, mais il ne leur donnera pas de bonus. S’il est reparti avec le fragment,
          rassurez les joueurs assez tôt. Un fonctionnaire leur apprendra qu’un douanier a vu un officier
          haut-elfe emporter ce cristal vers Anvil, et ils pourront le reprendre là-bas, au scénario 9.
        </p>
        <p>
          Enfin, les personnages reçoivent une lettre en arrivant. Elle vient de la personne qui les a aidés à
          l’acte II, si elle est encore en vie : <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>,
          l’archiviste de Haltevoie, ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, le courtier de
          Sentinelle. Cette lettre les prévient que des inconnus proposent des fortunes à tous ceux qui
          possèdent des objets dwemers, à condition de signer un papier qui leur en cède la propriété. Elle leur
          conseille de rencontrer toutes les personnes intéressées avant de signer quoi que ce soit.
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
          La lettre est une convocation. L’administration veut interroger les personnages au sujet de « reliques
          illégales », c’est-à-dire de leurs trouvailles dwemers, et prévient que « tout refus sera interprété
          comme un acte hostile ». L’homme qui la porte
          s’appelle <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>. Il est l’assistant de la légate Serena
          Aquilios, une générale de la Légion impériale, et c’est lui qui prépare tous ses rendez-vous. Il n’a
          rien contre le groupe, il est même plutôt curieux de le rencontrer. Il lui laisse une heure pour
          déposer ses bagages avant de se présenter au palais.
        </p>
        <p>
          Cette heure est la seule de tout le scénario où personne ne surveille officiellement les personnages.
          Ils peuvent en profiter de deux façons.
        </p>
        <p>
          Ils peuvent suivre Caeso tout de suite, avec toutes leurs preuves dans leurs sacs. Il y voit une
          marque de confiance, et le premier test qu’ils feront face à lui gagne +2.
        </p>
        <p>
          Ils peuvent aussi courir cacher une partie de leurs trouvailles. Le meilleur endroit est le Front de
          mer, le quartier des quais, au bord du lac, où l’on loue des caves à la semaine sans poser de
          questions. Mais une femme élégante, aux gants fins, les suit depuis la porte de la ville. C’est une
          espionne du Thalmor. S’ils ne la repèrent pas, elle saura où est la cachette et ira la fouiller
          pendant la nuit. Le test est donné plus bas, dans la partie « En jeu ».
        </p>

        <BookHeading>Un par un dans l’antichambre</BookHeading>
        <p>
          Une heure plus tard, au palais, Caeso reçoit les personnages un par un dans une petite pièce aux
          chaises trop basses, avant de les laisser voir la légate. Il veut comparer leurs réponses pour savoir
          s’ils disent la vérité. Faites la même chose à la table. Prenez chaque joueur à part, une minute, et
          posez à tous les trois mêmes questions : où avez-vous trouvé ces objets, qui est au courant, et qui
          vous a suivis jusqu’ici ? La scène n’est amusante que si les joueurs ignorent ce que les autres ont
          répondu.
        </p>
        <p>
          « Excusez les chaises, dit-il en préparant sa plume. Je vais noter ce que vous me dites et la légate lira
          tout. Si vous avez caché quelque chose en ville, dites-le-moi maintenant, s’il vous plaît. Elle le prendra
          beaucoup mieux ce soir, de ma part, que demain, de la part d’un garde. »
        </p>
        <p>
          Si les personnages se sont mis d’accord sur un mensonge, demandez un test de Discours DD 12 à tout le groupe. S’il échoue, Caeso comprend qu’on lui cache quelque chose et le rapporte à la légate.
        </p>
        <p>
          Si l’un d’eux avoue franchement la vérité, Caeso se met à lui faire confiance. Il revient le voir le
          soir même, un peu gêné, pour lui demander de l’aide. Il est persuadé qu’un employé du palais vend des
          renseignements à l’ennemi, et il ne sait plus à quel collègue en parler, puisque ce pourrait être
          n’importe lequel. Il a raison, et vous trouverez le coupable plus loin, dans « Celui qui vend la liste
          ».
        </p>
      </BookSection>

      <BookSection title="Sous la Tour">
        <p>
          On conduit enfin le groupe dans la salle des Sceaux, une pièce ronde sans fenêtre, sous la Tour d’Or
          Blanc, le grand palais blanc au centre de la ville. Les gardes restent dehors. Deux personnes
          attendent autour d’une table, et on voit tout de suite qu’elles ne s’apprécient guère. La
          légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> est debout. C’est une femme d’une
          cinquantaine d’années, aux épaules larges et aux cheveux gris coupés court. Elle commande une partie
          des troupes de la province et elle est convaincue que le Thalmor prépare une nouvelle guerre. Le
          conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> est assis. Il a vingt ans de plus
          qu’elle, un visage rond et un sourire de grand-père. Il siège au Conseil des Anciens, et c’est lui qui
          a demandé le vote pour confisquer les trouvailles du groupe.
        </p>
        <p>« Ceux qui vous poursuivent, à quelle distance sont-ils ? » demande Serena.</p>
        <p>
          « Laissez-les donc s’asseoir, dit Daro. J’aimerais surtout savoir à qui ils ont parlé de ces plans. »
        </p>
        <p>« Je leur ai posé une question, conseiller. »</p>
        <p>« Et moi une autre. Le vote n’a lieu que dans deux jours, nous avons le temps. »</p>
        <p>
          C’est Serena qui a obtenu ce délai de deux jours, pour que les personnages puissent se défendre. Dès
          qu’ils étalent leurs plans sur la table, les deux rivaux cessent de se disputer. Ils savent que le
          Thalmor construit quelque chose d’énorme sur la côte d’Alinor, la capitale des Hauts-Elfes, et
          l’Empire n’a rien pour y répondre. Ce vaisseau les intéresse donc beaucoup.
        </p>
        <p>
          Si le groupe possède le premier feuillet du dossier, celui qui énumère les pièces dwemers achetées par
          le Thalmor, laissez les joueurs le relire et trouver eux-mêmes ce qui cloche. On y a commandé des
          articulations de laiton bien trop grandes pour un navire. Le Thalmor construit donc autre chose qu’un
          vaisseau, et personne ne sait encore quoi.
        </p>
        <p>
          Le journal des ingénieurs contient aussi une mauvaise nouvelle, qu’il vaut mieux expliquer clairement
          aux joueurs. Il faut deux pierres d’éthérium différentes. La première est le fragment trouvé dans
          l’Airain creux. C’est une clé, trop petite pour faire voler quoi que ce soit, et elle servira une fois
          arrivé sur la lune. La deuxième, beaucoup plus grosse, doit être placée au centre du vaisseau pour lui
          donner son énergie. On l’appelle le cœur. Le groupe ne l’a pas, et personne ne financera un navire
          incapable de bouger. Caeso promet donc de chercher dans les registres des douanes si une pierre de ce
          genre est passée quelque part dans l’Empire.
        </p>
      </BookSection>

      <BookSection title="Deux jours pour choisir">
        <p>
          Serena et Daro proposent chacun un accord aux personnages. Trois autres personnes ont appris leur
          arrivée et leur font porter une invitation dans l’heure : une magistère du Synode, une espionne du
          Collège des Murmures et un envoyé de Morrowind. Vous les découvrirez un par un ci-dessous.
        </p>
        <p>
          Deux jours, cela fait quatre demi-journées. Chaque visite en prend une, tout comme une enquête ou le
          déplacement d’une cachette. Il y a cinq personnes à voir, donc le groupe ne pourra pas aller partout,
          sauf s’il se sépare. Dans ce cas, il risque de promettre la même chose à deux personnes différentes.
        </p>
        <p>
          Serena, Daro et la salle des Sceaux se trouvent au palais, au centre de la ville. L’atelier du Synode
          est dans un quartier de l’est et les délégations étrangères logent à l’ouest. Le Front de mer, où attend l’espionne du Collège des Murmures, est en dehors des remparts, au sud-ouest, au bord du lac.
        </p>
        <p>
          Pour conclure un accord, il faut réussir un test de Discours DD 13. Chaque commanditaire a aussi une
          ligne rouge, une chose qu’il ne pardonnera pas. Si le groupe la franchit, l’accord est rompu, sauf
          s’il offre une compensation importante. Les échanges qui suivent vous donnent la façon de parler de
          chacun, et un tableau résume tout à la fin.
        </p>

        <BookHeading>La légate, dans la cour des écuries</BookHeading>
        <p>
          Serena reçoit dehors, pendant qu’on selle les chevaux d’une patrouille. Elle avait vingt ans pendant la
          Grande Guerre et elle a gardé de cette époque l’habitude de parler des choses graves en marchant.
        </p>
        <p>
          « J’ai un fort vide au pied des monts Jerall, au nord. Le toit est à refaire. Je vous le donne pour y
          construire votre navire, avec une escorte et des laissez-passer. En échange, je veux un rapport par
          semaine sur l’avancement des travaux, que vous remettrez à Caeso. »
        </p>
        <p>« Et si nous n’avons rien à raconter ? » demandera sûrement un joueur.</p>
        <p>
          « Vous l’écrirez quand même. Une semaine sans courrier, et j’envoie une patrouille voir si vous êtes
          morts. » Elle vérifie la sangle d’un cheval avant de continuer. « Autre chose. L’envoyé de Morrowind,
          Vedran Relas, va vous demander une copie du journal dwemer. Il est aimable, je n’ai rien contre lui.
          Mais je refuse que ces secrets partent dans un pays étranger. Si vous lui donnez une copie, je
          viendrai vous arrêter moi-même. Je préfère que vous le sachiez. »
        </p>

        <BookHeading>Le conseiller, après le déjeuner</BookHeading>
        <p>
          Daro invite le groupe à finir un plat de poires dans son cabinet. Il n’est pas méchant. Après la
          dernière guerre, il a vu la population de la capitale se révolter, et il en a encore peur. Il est
          persuadé que la nouvelle d’une arme secrète du Thalmor déclencherait d’autres émeutes. S’il le
          pouvait, il ferait oublier tout le projet. Puisqu’il ne le peut pas, il veut au moins que personne
          n’en parle.
        </p>
        <p>
          « Je peux faire annuler ce vote, et vous garderez vos trouvailles. Je peux vous trouver de l’or, et
          vous ouvrir des archives que même la légate n’a jamais lues. Pour votre chantier, il y a un vieil
          arsenal en ville, il est à vous si vous supportez les commis qui y travaillent encore. »
        </p>
        <p>« Et vous voulez quoi ? »</p>
        <p>
          « La tablette avec les plans. L’original, dans un coffre du Conseil. Vous en garderiez une copie, bien
          sûr. Si vous ne l’avez plus, je prendrai le journal. » Il pousse le plat vers ses invités. « Je vous
          demande surtout d’être discrets. S’il y a un scandale, si l’on raconte votre histoire sur le marché,
          je ne vous connais plus. Je dirai même que vous mentez, et on me croira. »
        </p>

        <BookHeading>La magistère, dans son atelier</BookHeading>
        <p>
          Le Synode est la grande assemblée de mages reconnue par l’Empire. Sa déléguée, la
          magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, est une Bretonne maigre et très
          droite, aux cheveux blancs relevés sous un bonnet de travail. Elle étudie l’éthérium depuis quarante
          ans, alors qu’elle n’en a jamais possédé plus d’un grain. Quand elle apprend que le groupe en a un
          morceau gros comme le pouce, elle a du mal à cacher son impatience.
        </p>
        <p>
          « Vous avez transporté ce cristal dans quoi ? Dans un sac ? Un sac en toile ? Asseyez-vous là. Non,
          pas là, c’est mouillé. » Elle déplace elle-même le tabouret. « Je voudrais voir votre fragment réagir,
          une seule fois, dans ma cuve. Si c’est bien de l’éthérium, je vous envoie mes artificiers pour
          construire le vaisseau. Le Synode a aussi une vieille tour de garde, sur une île du lac Rumare, le lac qui entoure la ville, dont
          personne ne se sert. Vous pourriez vous y installer. »
        </p>
        <p>« Et sur le chantier, qui décide ? »</p>
        <p>
          « Vous. Mais on suivra mon protocole de sécurité, en entier, même les pages qui vous paraîtront
          inutiles. J’ai perdu deux assistants dans un accident, je n’en veux pas d’autre. Et je refuse de
          travailler avec le Collège des Murmures. Si un seul de leurs mages entre dans mon atelier, mes gens
          rentrent chez eux le jour même. »
        </p>

        <BookHeading>La femme du Front de mer</BookHeading>
        <p>
          Le Collège des Murmures est l’autre assemblée de mages de l’Empire, la rivale du
          Synode. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> y travaille comme espionne, dans un
          service si secret que ses propres supérieurs nient son existence. Elle cherche depuis des mois qui
          renseigne le Thalmor au palais. Le rendez-vous a lieu dans une gargote bruyante du Front de mer. C’est
          une petite femme brune d’environ trente-cinq ans, habillée en marchande de poisson, qui commande pour
          tout le monde sans demander.
        </p>
        <p>
          « Mangez, sinon on va nous regarder. Alors voilà, dans les bureaux de la légate, il y a quelqu’un qui
          vend la liste de ses visiteurs au Thalmor. Je veux savoir qui. J’ai écrit une fausse note, avec un
          rendez-vous qui n’existe pas. Vous la posez sur le bureau de Caeso, et vous partez. Si le Thalmor se
          présente à ce rendez-vous, je saurai que la note a été vendue, et je remonterai jusqu’au vendeur. »
        </p>
        <p>« Pourquoi ne pas prévenir Caeso ? »</p>
        <p>
          « Parce que c’est peut-être lui, le vendeur. Je ne crois pas, mais je me suis déjà trompée. » Elle
          pousse le pain vers son voisin. « Si vous faites ça pour moi, je vous donne de faux papiers, des
          caches, et une ancienne prison creusée dans la falaise au-dessus du lac, pour votre chantier. C’est
          humide. Et vous n’écrivez mon nom nulle part, d’accord ? Le dernier qui l’a fait voulait juste me
          remercier, dans une lettre. Le Thalmor l’a lue. J’ai dû déménager dans la nuit, et l’ami qui me
          logeait n’a pas eu le temps de partir. Ils l’ont tué. »
        </p>
        <p>
          Déposer la note ne demande aucun test, à condition d’avoir une autre raison de se trouver dans le
          bureau de Caeso, par exemple pour lui apporter une preuve. En revanche, si Caeso s’est lié d’amitié
          avec le groupe, les joueurs auront sans doute mauvaise conscience, puisqu’ils tendent un piège dans
          son dos à un homme qui les a bien traités.
        </p>

        <BookHeading>L’envoyé des Redoran</BookHeading>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> loge dans le quartier des délégations
          étrangères. C’est un Elfe noir de haute taille, sec, au visage marqué par une vieille brûlure. Il
          représente la maison Redoran, une des grandes familles qui gouvernent Morrowind, la province des Elfes
          noirs. Il y a là-bas beaucoup de ruines dwemers, et les Redoran estiment que cet héritage appartient à
          leur pays et pas à l’Empire.
        </p>
        <p>
          Montrez-lui la liste des pièces achetées par le Thalmor, ou racontez-la-lui si le groupe n’a plus ce
          feuillet. Il la lit, va fermer la porte, puis se rassoit.
        </p>
        <p>
          « Quarante articulations de cette taille. Ce sont des genoux et des coudes, vous savez, j’en ai vu de
          plus petits sur des machines de chez moi. Personne n’en met sur un bateau. » Il se frotte la joue. «
          Je crois que le Thalmor assemble un corps. Un géant de métal. »
        </p>
        <p>« Quel géant ? »</p>
        <p>
          « J’ai une idée, et je prie pour me tromper. Permettez-moi d’écrire d’abord aux anciens de ma Maison.
          En attendant, je peux vous prêter des spécialistes qui connaissent ces machines, et des passeurs. Nous
          avons aussi un comptoir fortifié près de Cheydinhal, à l’est, où vous pourriez construire votre navire
          tranquillement. En échange, je demande une copie complète du journal dwemer. Mes anciens la feront
          vérifier page par page. S’il en manque une, c’est moi qu’ils puniront, et je viendrai vous demander
          pourquoi. »
        </p>
        <p>
          Il pense au Numidium, un colosse de laiton construit autrefois par les Dwemers, et il a raison. Les
          joueurs en auront la confirmation au scénario 10. Pour l’instant, il leur raconte seulement une
          histoire qu’on lui a rapportée la veille. Près de Rimmen, à la frontière sud, une patrouille aurait vu
          un bras de métal dépasser de la brume, plus haut qu’un clocher. Au matin, il n’y avait aucune trace
          dans l’herbe.
        </p>

        <BookHeading>Quand les promesses se contredisent</BookHeading>
        <p>
          Vos joueurs auront vite compris le problème. Vedran réclame une copie du journal, et Serena les
          arrêtera s’ils la lui donnent. Calara retirera ses ouvriers si Silene, qui est du Collège des
          Murmures, met un pied dans son atelier.
        </p>
        <p>
          Ils peuvent choisir un camp et renoncer à l’autre. Ils peuvent dire oui aux deux et mentir à l’un, par
          exemple en remettant à Vedran une copie à laquelle il manque des pages. Ils peuvent enfin réunir deux
          rivaux dans la même pièce et les obliger à trouver un compromis. Encouragez cette dernière idée, qui
          donne souvent la meilleure scène de la séance. Laissez les gens se disputer, et ne demandez un test de
          Discours qu’à la fin. S’il est réussi, les deux acceptent de travailler ensemble et leurs lignes
          rouges ne se gênent plus.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Qui</th>
                <th>Demande</th>
                <th>Offre</th>
                <th>Rompt l’accord si</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Serena (Légion)</td>
                <td>Un rapport par semaine, remis à son assistant Caeso</td>
                <td>Laissez-passer, escorte, fort des monts Jerall</td>
                <td>Une copie des plans ou du journal part à l’étranger</td>
              </tr>
              <tr>
                <td>Daro (Conseil)</td>
                <td>La tablette, ou à défaut le journal</td>
                <td>Or, archives, annulation du vote, vieil arsenal</td>
                <td>L’affaire devient publique</td>
              </tr>
              <tr>
                <td>Calara (Synode)</td>
                <td>Un essai sur le fragment, puis le respect de ses règles de sécurité</td>
                <td>Artificiers, tour sur une île du lac Rumare</td>
                <td>Un mage du Collège des Murmures entre dans son atelier</td>
              </tr>
              <tr>
                <td>Silene (Murmures)</td>
                <td>Déposer une fausse note chez Caeso</td>
                <td>Faux papiers, caches, prison de la falaise</td>
                <td>On écrit son nom quelque part</td>
              </tr>
              <tr>
                <td>Vedran (Redoran)</td>
                <td>Une copie complète du journal</td>
                <td>Spécialistes, passeurs, comptoir près de Cheydinhal</td>
                <td>La copie est incomplète ou falsifiée</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="La pierre qui chante">
        <p>
          Cette scène n’a lieu que si le groupe accepte la démonstration demandée par Calara, la magistère du
          Synode. Elle veut mesurer la puissance du fragment, afin de savoir quelles protections il faudra
          installer autour du cœur du vaisseau. Elle plonge le cristal dans une cuve de verre épais entourée de
          tiges de cuivre, puis elle lance un sort d’Altération pour le faire réagir. Si le groupe n’a plus le
          fragment, elle utilise le minuscule grain d’éthérium que possède le Synode et tout se passe de la même
          façon.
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
          Le cristal produit un son, et ce son devient de plus en plus fort. Pour que la cuve n’explose pas, un
          personnage doit aider Calara à le garder régulier, le temps qu’elle prenne ses mesures. C’est un test
          d’Altération ou de Sang-froid DD 14.
        </p>
        <p>
          Le groupe peut aussi saboter l’essai en secret, pour que le Synode ne sache pas à quel point le fragment est puissant. Celui qui aide Calara étouffe le son au lieu de le garder régulier, avec le même test. S’il réussit, Calara croit qu’il est faible et signe l’accord sans insister. Mais elle
          fera installer sur le vaisseau des protections trop légères, et le jour où elle comprendra pourquoi,
          elle ne l’oubliera pas.
        </p>
      </BookSection>

      <BookSection title="Celui qui vend la liste">
        <p>
          Il y a bien un traître au palais. On peut le découvrir de trois façons. Si le groupe a déposé la fausse note de Silene, des agents du Thalmor se présentent au faux rendez-vous, et une seule personne a pu lire cette note en dehors de Caeso. On peut aussi passer une demi-journée à enquêter avec Caeso, ou suivre l’espionne aux gants fins, qui retrouve son informateur à la sortie du palais. Tout mène au même homme,
          Tullus Adrio, un greffier qui travaille à côté de Caeso depuis vingt-deux ans. Il a un petit garçon
          malade des poumons, dont les remèdes coûtent plus que son salaire. Pour les payer, il recopie la liste
          des gens qui rendent visite à la légate et la vend à un inconnu. Quand on le met devant le fait, il
          n’essaie même pas de nier.
        </p>
        <p>« C’étaient seulement des noms, dit-il. Il ne m’a jamais demandé que des noms. »</p>
        <p>« Qui ça, il ? » demande Caeso.</p>
        <p>
          « Je ne sais pas qui c’est. Un Impérial, très correct. Parfois il me rend une feuille avec les fautes
          d’orthographe corrigées, alors je me disais, bon, quelqu’un qui corrige les fautes… » Il s’arrête et
          regarde les personnages. « Qu’est-ce que vous allez faire pour mon fils ? »
        </p>
        <p>
          L’acheteur s’appelle Lucan Meroval et travaille pour le Thalmor. Les joueurs ne peuvent pas
          l’apprendre maintenant, mais ils le rencontreront au scénario 11, où il se fera embaucher sur leur
          chantier pour saboter le vaisseau. Son habitude de corriger les fautes des autres les aidera peut-être
          à le reconnaître, alors insistez un peu sur ce détail.
        </p>
        <p>
          Le groupe doit décider du sort de Tullus. S’il le livre à Serena, elle est satisfaite, mais l’acheteur
          comprend que Tullus est pris et ne se montre plus.
        </p>
        <p>
          Il peut aussi laisser Tullus à son poste et lui faire vendre de fausses informations au Thalmor.
          Tullus accepte si on lui promet de protéger son fils et de payer ses remèdes. Notez cette promesse,
          car les joueurs reverront le père et l’enfant dans l’épilogue de la campagne, et ce qu’ils y
          trouveront dépendra de la parole tenue ou non.
        </p>
      </BookSection>

      <BookSection title="Un toit à eux">
        <p>
          La veille du vote, le groupe choisit son commanditaire principal, c’est-à-dire celui dont il accepte
          le bâtiment. Il peut garder les accords passés avec les autres, tant qu’il n’a pas franchi leur ligne
          rouge.
        </p>
        <p>
          Chacun des cinq propose un lieu différent, mais pour vous simplifier la vie, gardez le même plan
          partout. La suite de la campagne l’appelle le bastion. C’est une cour carrée, entourée d’un mur et
          adossée à une falaise, ou au vieux rempart de la ville s’il s’agit de l’arsenal de Daro. On entre par une porte au sud. À gauche de la cour se trouvent la forge et
          l’écurie, à droite la cuisine avec les chambres au-dessus. Au fond, contre la falaise, un bâtiment en
          pierre abrite la salle commune et les bureaux. De là, un escalier descend dans une immense cave
          creusée sous la cour, la cale sèche, où l’on construira le vaisseau. Le sol de la cour est fait,
          au-dessus de cette cave, de grands panneaux de bois qu’on pourra écarter le jour du départ.
        </p>
        <p>
          Emmenez les personnages au bastion avant la fin de la séance, même pour une seule scène. Demandez aux
          joueurs de lui donner un nom, puis à chacun d’inventer un détail, une odeur dans la cuisine ou un
          escalier trop raide. Écrivez tout. Ils y reviendront pendant tout l’acte, et ils défendront bien mieux
          un endroit qu’ils ont imaginé.
        </p>
        <RuleBox title="S’ils refusent tout le monde" label="Conseil">
          <p>
            C’est un choix respectable, et il a un prix. Le groupe installe un chantier clandestin dans une mine
            à moitié inondée, où personne ne lui donne d’ordres. En contrepartie, le Conseil vote la
            confiscation de ses trouvailles et la Légion le recherche, sans grand zèle. Comme on y manque
            d’ouvriers et de matériel, le vaisseau partira aussi avec une avarie, un défaut qui le rend plus
            fragile et que vous compterez à partir du scénario 11.
          </p>
          <p>
            Les joueurs désignent tout de même l’un des cinq commanditaires, celui avec qui ils se sont le mieux
            entendus. Il viendra les aider en cachette, sans en parler à son camp. </p>
        </RuleBox>
        <p>
          Si le groupe a trouvé un commanditaire, quel qu’il soit, le vote se passe bien. Daro le fait annuler s’il
          est de son côté. Sinon, le Conseil n’ose pas voler des gens que protège quelqu’un d’aussi puissant, et il
          remet sa décision à plus tard. La guerre éclatera avant qu’il n’y revienne.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Repérer l’espionne aux gants fins',
            competence: 'Perception',
            dd: 13,
            reussite: 'On peut la semer, et la cachette reste secrète. On peut aussi la suivre à son tour : elle va attendre un employé du palais, Tullus Adrio, à la sortie de son bureau.',
            echec: 'Elle fouille la cachette pendant la nuit. Rien ne manque au matin, mais elle a recopié chaque page pour le Thalmor.'
          },
          {
            situation: 'Tenir la même version devant Caeso',
            competence: 'Discours, test de groupe',
            dd: 12,
            reussite: 'Caeso croit leur version, la note dans son rapport et les laisse entrer chez la légate.',
            echec: 'Il comprend ce qu’on lui cache et le dit à Serena, qui exigera deux rapports par semaine au lieu d’un si le groupe s’allie avec elle.'
          },
          {
            situation: 'Conclure un accord',
            competence: 'Discours (+2 par preuve ou service, +4 au plus)',
            dd: 13,
            reussite: 'Le commanditaire signe aux conditions qu’il avait annoncées.',
            echec: 'Il signe, mais ajoute une condition : un surveillant qui vivra au bastion, un service à rendre plus tard ou une date limite.'
          },
          {
            situation: 'Garder le son de l’éthérium régulier',
            competence: 'Altération ou Sang-froid',
            dd: 14,
            reussite: 'Calara obtient ses mesures et reconnaît devant tout l’atelier que le mérite revient au groupe.',
            echec: 'La cuve éclate et chacun prend 1d6 dégâts. Tout le quartier sait désormais que le Synode étudie de l’éthérium.'
          },
          {
            situation: 'Donner à Vedran une copie du journal avec des pages en moins',
            competence: 'Savoir (Dwemers) ou Illusion',
            dd: 15,
            reussite: 'Il ne remarque rien et l’accord tient. Il découvrira la tromperie au scénario 10 et demandera des comptes.',
            echec: 'Il s’en aperçoit tout de suite et demande où est la page manquante. L’accord est rompu, sauf si on lui avoue pourquoi on l’a retirée.'
          }
        ]}
      />

      <BookSection title="Une pierre bleue à Anvil">
        <p>
          Après le vote, Caeso retrouve le groupe avec un extrait des registres des douanes, qu’il a cherché une
          partie de la nuit. Le mois dernier, à Anvil, on a saisi une caisse contenant « une pierre bleue qui
          fait sonner le métal autour d’elle ». C’est de l’éthérium, et il y en a assez pour servir de cœur au
          vaisseau. La caisse est enfermée dans l’entrepôt numéro 7, sur le port.
        </p>
        <p>
          Malheureusement, Tullus Adrio, le greffier qui vend des informations au Thalmor, a vu passer ce registre lui aussi, que le groupe l’ait démasqué ou non. Il faut donc supposer que le Thalmor est au courant. Le groupe doit partir pour Anvil sans
          attendre, pendant que les ouvriers de ses alliés commencent les travaux au bastion.
        </p>
        <p>
          Avec un seul commanditaire, les personnages arriveront à Anvil avec des papiers en règle, et ils
          devront tenir la promesse faite en échange. Avec plusieurs, le chantier avancera plus vite, mais tous
          ces rivaux se retrouveront à la même table au scénario 10, quand il faudra décider quoi faire
          ensemble. S’ils sont restés seuls, ils entreront dans le port d’Anvil sous un faux nom et l’on
          refusera de leur ouvrir l’entrepôt.
        </p>
        <p>
          Pour finir, demandez aux joueurs dans quelle auberge ils passent leur dernière nuit en ville. Quelle
          que soit leur réponse, une enveloppe les attend sur l’oreiller. Elle ne contient qu’une ligne, dans la
          langue des Hauts-Elfes : « Nous vous avons vus entrer. » Elle est
          signée <Pnj slug="agent-vaelor">Vaelor</Pnj>. C’est l’agent du Thalmor qui les surveillait déjà en
          ville au scénario 4, et il veut simplement leur montrer qu’il sait où ils dorment. S’il est mort à
          l’acte II, un autre agent a repris son nom et sa mission, et vous le jouerez de la même manière
          jusqu’à la fin de l’acte.
        </p>
        <p>
          Gardez la liste de tout ce que le groupe a promis ici, que ce soit tenu ou non. À l’épilogue du
          scénario 15, les cinq commanditaires viendront demander ce que sont devenues ces promesses.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
