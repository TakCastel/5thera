import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Prix de l’aube' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="L’essentiel">
        <p>
          Au milieu d’une plaine de Cyrodiil, la province où siège l’Empire, un géant de métal s’est arrêté en pleine marche, un pied levé au-dessus d’un village. Il s’appelle le Numidium, et l’archimage Vaelion Sul l’avait lancé contre l’Empire. Vos joueurs viennent de l’arrêter depuis Masser, la grande lune rouge, en réveillant une très vieille machine enfouie sous la cendre, le Pylône.
        </p>
        <p>
          Vaelion est battu, et les joueurs croient peut-être avoir gagné. Mais le Pylône ne peut retenir le géant que jusqu’au lever du jour, et ils ont donc une nuit pour trouver comment l’arrêter à jamais.
        </p>
        <p>
          Il existe deux moyens. Ils peuvent détruire le Pylône, et le géant se brisera avec lui, mais le monde entier en souffrira pendant des années. Ils peuvent aussi changer son réglage pour qu’il démonte le géant, ce qu’on appelle dans la campagne « reconfigurer » le Pylône. En bas, personne n’aura mal, mais quelqu’un devra rester assis au pied de la machine, seul sur la lune, jusqu’à la fin de sa vie.
        </p>
        <p>
          C’est la dernière séance, et on ne s’y bat plus. Les personnages soignent leurs blessures, parlent avec leurs alliés et avec leurs ennemis, puis ils choisissent et rentrent chez eux. Vous sautez ensuite une année, et chaque joueur raconte ce que son personnage est devenu.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut savoir avant de commencer">
        <BookHeading>Pourquoi ils n’ont qu’une nuit</BookHeading>
        <p>
          Le Pylône tire sa force du fragment, le petit cristal bleu que le groupe a trouvé au scénario 6 dans une ruine dwemer. Il est encore dans son encoche, sur le côté de la colonne, et il se vide d’heure en heure. À l’aube, il sera éteint, le Pylône lâchera le géant, et le géant finira son pas.
        </p>
        <p>
          Jusqu’ici, le Numidium s’arrêtait aussi de lui-même chaque fois que la lune rouge brillait au-dessus de lui. Or la nuit prochaine, c’est la nouvelle lune. Masser disparaîtra du ciel pendant trois jours, et il marchera sans s’arrêter.
        </p>

        <BookHeading>Le siège et l’étau</BookHeading>
        <p>
          Les deux solutions se trouvent au pied de la colonne, si proches qu’on peut poser une main sur chacune. Décrivez-les aux joueurs dès le début de la soirée, pour qu’ils les aient sous les yeux pendant toute la discussion.
        </p>
        <p>
          <strong>Le siège</strong> est en pierre, avec des accoudoirs polis par des siècles de mains. Tant que quelqu’un y reste assis, le Pylône n’a plus besoin du cristal pour marcher. C’est donc là que devra s’installer un volontaire si le groupe veut reconfigurer la machine, et on l’appellera le gardien. La dernière à s’y être assise est une Khajiite, une femme du peuple des hommes-chats. Elle s’appelait Jazhira, et ses os y sont toujours.
        </p>
        <p>
          <strong>L’étau</strong> se trouve à droite du siège quand on le regarde de face. Ce sont deux grosses mâchoires de métal, sorties du sol quand la machine s’est réveillée. Les mages qui ont construit le Pylône avaient peur qu’on s’en serve mal un jour, et ils ont prévu de quoi le casser : il suffit d’écraser le fragment entre ces mâchoires.
        </p>
        <p>
          Rappelez aussi aux joueurs qu’on ne peut pas mentir en cachette dans cette salle. Des rayons dorés partent de la colonne, et ils pâlissent dès que quelqu’un dit une chose qu’il sait fausse. Ça va beaucoup servir ce soir.
        </p>

        <BookHeading>Ce qu’il faut relire dans vos notes</BookHeading>
        <p>
          <strong>La Coque du navire.</strong> C’est le chiffre qui mesure la solidité de l’Espoir de Cyrodiil, le navire volant du groupe. Il en faut au moins 2 pour rentrer.
        </p>
        <p>
          <strong>Les alliés encore en vie sur Masser.</strong> Quatre d’entre eux accepteraient de prendre le siège si on le leur demandait.
        </p>
        <p>
          <strong>L’ancre de chaque personnage.</strong> C’est le lieu ou la personne qu’il a cherché des yeux en quittant son monde, au scénario 12. Avant le matin, la machine pourrait la lui faire oublier.
        </p>
        <p>
          <strong>Les promesses du groupe.</strong> À la Cité impériale, la capitale, des gens puissants ont aidé les personnages à partir. Relisez ce que le groupe leur a promis au scénario 8 et ce qu’il leur a dit de la machine au scénario 10, car ils viendront en reparler à la fin.
        </p>

        <RuleBox title="Le temps qui reste avant l’aube" label="Règle">
          <p>
            Dessinez un cercle au milieu de la table et coupez-le en 6 parts, comme pour l’horloge du premier scénario. Si tous les personnages sont tombés pendant le combat contre Vaelion, ils sont restés longtemps évanouis, et l’horloge n’a que 4 parts.
          </p>
          <p>
            Chaque fois que le groupe prend du temps pour se soigner, réparer le navire, enterrer un mort ou avoir une longue conversation, coloriez une part : il vient de perdre 1 cran. Si les personnages se séparent, tout ce qu’ils font en même temps ne coûte qu’un seul cran.
          </p>
          <p>
            Discuter de la décision ne coûte rien. Quand la dernière part est coloriée, le jour va se lever. Laissez la table finir sa discussion, puis le groupe doit agir.
          </p>
        </RuleBox>
        <Autrement titre="Si le Pylône n’a jamais arrêté le géant">
          <p>
            C’est le cas si le fragment a été détruit ou perdu au scénario 14, ou si le groupe a refusé deux fois de partir pour la lune au scénario 10. Il n’y a alors plus rien à décider. Allez directement à « L’aube sans réponse », plus bas sur cette page.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une nuit de repos après la bataille">
        <p>
          La séance reprend dans la salle du Pylône, quelques minutes après la fin du combat. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Le combat est fini, et vos oreilles sifflent encore. À côté de vous, quelqu’un s’est laissé glisser contre le mur. Il tire sur une boucle de son armure et ses doigts passent dessus sans l’attraper. Personne d’autre ne descend dans le puits.
          </p>
          <p>
            Au-dessus de la colonne, l’image de Nirn, votre monde, tourne lentement. Au milieu d’une plaine brille un point de laiton. C’est le géant, avec son pied en l’air. En dessous, il y a des toits, et de toutes petites lanternes s’éloignent sur la route, l’une derrière l’autre. Loin à l’est, sur la mer, une ligne claire avance vers elles.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          Les lanternes sont celles des villageois, qui chargent leurs charrettes et s’en vont. Si un joueur s’inquiète pour eux, rassurez-le : ils ont toute la nuit pour partir, et ils seront loin au matin. La ligne claire, c’est le jour. Chaque fois que vous coloriez un cran, dites aux joueurs qu’elle s’est rapprochée de la plaine.
        </p>
        <p>
          Laissez ensuite les personnages se promener. Maintenant que le Pylône est réveillé, il y a de l’air partout, et ils n’ont plus besoin de leur lanterne magique pour respirer. En remontant le puits, ils arrivent dans l’observatoire, une grande salle ronde d’où les anciens habitants de la lune regardaient Nirn. De là, on va au dortoir, à la serre, ou dehors jusqu’au navire.
        </p>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, s’il est en vie, ne tarde pas à les rejoindre. C’est le vieux savant qui a eu l’idée du voyage, et il étudie depuis vingt ans les Mananautes, ces explorateurs que l’Empire envoyait autrefois sur les lunes. Il s’est foulé la cheville, mais on pèse si peu ici qu’il a descendu les quarante mètres du puits à cloche-pied. Il commence par vider ses poches, pleines de cailloux. « Gardez-m’en un de chaque couleur. Si je ne rentre pas, c’est pour ma sœur. Si je rentre, vous me les rendez. »
        </p>
        <p>
          Trois autres personnes attendent peut-être les joueurs en chemin. L’archimage Vaelion est resté dans la salle du Pylône. Larethil, une officière qui se battait pour lui, est dans l’observatoire, et Jazhira, le fantôme de la femme du siège, est dans le dortoir. Leurs scènes viennent juste après, et vous les jouez dans l’ordre où les joueurs vont les voir.
        </p>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          C’est aussi la dernière fois que tout le groupe est réuni sans que rien ne le presse. Choisissez deux personnages qui se connaissent bien, et demandez à leurs joueurs ce qu’ils n’ont jamais eu le temps de se dire.
        </p>
        <Choix
          options={[
            {
              quoi: 'Réparer l’Espoir de Cyrodiil',
              test: 'Savoir (Dwemers) DD 14',
              prix: '1 cran',
              suite: 'Le navire regagne 1 point de Coque. Si Helvion, l’artificier qui l’a construit, est encore en vie, il s’en charge et il n’y a pas de jet à faire.',
              rate: 'la réparation finit par tenir et le navire regagne quand même son point, mais elle prend 1 cran de plus.'
            },
            {
              quoi: 'Étudier la machine',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              prix: '1 cran',
              suite: 'Le joueur vous pose une question sur l’une des deux solutions, et vous lui répondez franchement. Tout le groupe aura aussi +2 au moment d’agir, à la fin de la nuit.',
              rate: 'vous répondez quand même à la question, mais il n’y a pas de bonus. La machine montre aussi une image au personnage : son ancre, dans un an, si le groupe choisit la solution qui lui fait le plus peur.'
            }
          ]}
        />
        <Autrement titre="Si les lames tournent encore dans le puits">
          <p>
            De grandes lames de pierre sortent des murs du puits. C’est un vieux piège contre les voleurs, que les joueurs ont peut-être laissé en marche au scénario 14. Dans ce cas, Irius l’arrête en descendant, avec le volant du premier palier.
          </p>
          <p>
            Si Irius est mort, la première personne qui remonte doit atteindre ce volant en réussissant un jet d’Athlétisme DD 14. Si elle le rate, une lame lui inflige 1d10 dégâts, mais elle y arrive quand même.
          </p>
        </Autrement>

        <BookHeading>Vaelion a perdu et il le sait</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj>, s’il est vivant, s’est assis contre le mur de la salle et ne se battra plus. Ce vieux Haut-Elfe enseignait la magie. Il y a une soixantaine d’années, pendant la guerre contre l’Empire, l’armée lui a demandé des élèves. Il en a choisi soixante lui-même, et quatre sont revenus. Il voulait se servir du Pylône pour donner au monde une autre histoire, où l’Empire et la guerre n’auraient jamais existé et où ses élèves seraient encore en vie.
        </p>
        <p>
          Les quatre survivants étaient devenus ses gardes. Ceux qui sont encore en vie ont posé leurs armes et ils se tiennent près de lui. Ils veulent rentrer, et ils partiront avec le groupe si on veut bien d’eux. Quand un personnage s’approche, l’un d’eux est en train de lui parler.
        </p>
        <p>
          « Vous faisiez encore l’appel, professeur. Tous les matins, les soixante noms. »
        </p>
        <p>« Je ne voulais oublier personne. »</p>
        <p>« Nous, on était dans la pièce, et vous ne nous avez jamais demandé si on dormait. »</p>
        <p>
          Vaelion cherche une réponse et n’en trouve pas. Si les personnages lui parlent à leur tour, il répond à voix basse et dit la vérité. Il a compris que le géant repartirait à l’aube, et il attend le bon moment pour leur faire une proposition.
        </p>
        <Autrement titre="Si Vaelion est mort">
          <p>
            On trouve un carnet dans sa manche. Une page arrachée à un livre d’Irius y est glissée, et elle explique ce que la machine coûte à ceux qui s’en servent. Vaelion a recopié ce prix de sa main au bas de la page. Il savait donc tout avant de partir.
          </p>
        </Autrement>

        <BookHeading>Larethil demande une place à bord</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> commandait l’attaque de Fort Brisegrès, la prison où les personnages étaient enfermés, la première nuit de la campagne. Elle a fait tuer une bonne partie de la garnison, puis elle a suivi Vaelion jusque sur la lune.
        </p>
        <p>
          Si le groupe l’a convaincue de ne plus se battre pour lui, elle attend au milieu de l’observatoire, debout, son épée posée par terre devant elle. Le navire de Vaelion s’est écrasé à une heure de marche, et elle ne peut plus rentrer sans l’aide des gens qu’elle a voulu faire tuer.
        </p>
        <p>
          « Il me faut une place dans votre navire. Je ne vous demande pas d’oublier le fort. J’ai deux sœurs à Alinor, et elles n’ont que moi. »
        </p>
        <p>
          Laissez les joueurs lui répondre. S’ils lui demandent ce qu’elle fera une fois rentrée, elle dit qu’elle ira chercher ses sœurs, puis qu’elle racontera la nuit du fort devant un tribunal, si quelqu’un veut bien l’écouter. S’ils préfèrent la ramener attachée, elle tend les poignets.
        </p>
        <p>
          Quelques mages de Vaelion attendent aussi dans l’épave et ne demandent qu’à se rendre. En se serrant, tout ce monde tient dans l’Espoir.
        </p>
        <Autrement titre="Si Larethil s’est battue jusqu’au bout">
          <p>
            Si elle a survécu, elle se cache dans l’épave. Le groupe peut aller l’y chercher, et ça coûte 1 cran. Elle est assise contre la coque, trop épuisée pour lever son arme, et elle demande si Vaelion est vivant.
          </p>
        </Autrement>

        <BookHeading>Jazhira raconte sa vie dans le siège</BookHeading>
        <p>
          Des siècles avant les personnages, une quarantaine de Mananautes et de Khajiits vivaient dans cet observatoire avec leurs enfants, et le Pylône leur donnait de l’air. Un jour, il a fallu que quelqu’un reste dans le siège pour que la machine ne s’arrête pas. Jazhira, la pilote du navire, s’est assise pour deux mois, et elle y a passé le reste de sa vie. Son fantôme est toujours dans le dortoir, où il recoud des hamacs d’enfants.
        </p>
        <p>
          Elle est donc la seule personne au monde à savoir ce qui attend le gardien, et un joueur finira par lui demander si elle a regretté. Elle ne dit jamais « je », elle dit son nom.
        </p>
        <p>
          « Certains jours, Jazhira regrettait beaucoup. Elle entendait les petits courir au-dessus de sa tête, et ils ne descendaient pas. Ensuite, quelqu’un venait lui raconter sa journée. Qui s’était disputé, ce qu’on avait mangé. » Elle tire sur son fil. « Si vous laissez quelqu’un en bas, descendez le voir. Même pour ne rien dire d’intéressant. »
        </p>

        <BookHeading>Enterrer Jazhira</BookHeading>
        <p>
          Le squelette de Jazhira est encore dans le siège, avec son châle bleu sur les épaules, et il faudra le déplacer si quelqu’un veut s’asseoir. Les autres habitants reposent au fond de la serre, où il reste une place. Si les personnages la portent là-bas, ça coûte 1 cran.
        </p>
        <p>
          Son fantôme les regarde faire depuis l’arche. Si elle sait qu’elle est morte, elle les guide. « À côté de son fils, s’il vous plaît. Poussez-le un peu, il a toujours pris toute la place. »
        </p>
        <p>
          Si elle ne le savait pas, elle reconnaît le châle. « C’est à Jazhira, ça. » Elle touche celui qu’elle a sur les épaules, puis elle regarde les tombes et compte les planches où sont écrits les noms. « Alors, ça fait plus de deux mois. » Notez que maintenant, elle sait. S’il y a un gardien, elle pourra lui tenir compagnie.
        </p>
      </BookSection>

      <BookSection title="Irius explique le prix des deux solutions">
        <p>
          C’est ici que les joueurs apprennent ce que coûte chaque solution. Jouez cette scène dès qu’ils demandent ce qu’ils doivent faire, ou quand un personnage s’approche du siège ou de l’étau, et au plus tard quand il ne reste que deux crans. Elle ne prend pas de temps sur l’horloge.
        </p>
        <p>
          Pendant la nuit, de nouvelles lettres se sont allumées sur la colonne. Irius les a déchiffrées avec la magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, une savante venue avec le groupe, qui étudie les cristaux bleus depuis quarante ans. Ils appellent tout le monde. Irius a relu trois fois la dernière ligne en espérant s’être trompé.
        </p>
        <p>
          « Le Pylône tient le géant, et il tient aussi les lunes. Si on le casse, tout ce qu’il tient prend le choc. Le géant se brise, très bien. Les lunes se dérèglent, et la mer les suit, et une bonne partie de la magie avec. »
        </p>
        <p>
          « Pendant combien de temps ? demande Calara. J’ai six cents malades à l’hospice de la Cité impériale, et ce sont nos sorts qui les gardent en vie. »
        </p>
        <p>
          « Des années. Ne me demandez pas un chiffre, je l’inventerais. » Il enlève ses lunettes. « Ma sœur travaille dans votre hospice, magistère. Je sais combien ils sont. »
        </p>
        <p>
          Résumez ensuite les deux solutions avec vos mots, et dites bien tout ce qui suit, même si on ne vous pose pas de question. Si les joueurs découvrent un prix après avoir choisi, ils auront l’impression que vous les avez piégés.
        </p>
        <RuleBox title="S’ils détruisent le Pylône" label="À dire aux joueurs">
          <p>Le Numidium est brisé pour toujours, et tout le monde peut rentrer.</p>
          <p>
            Le village qui se trouve sous son pied est écrasé. Ses habitants ont eu le temps de partir, mais ils perdent tout ce qu’ils n’ont pas emporté.
          </p>
          <p>
            La mer monte et noie des ports entiers, où personne n’est prévenu.
          </p>
          <p>
            Chez les Khajiits, ce sont les deux lunes qui décident du corps qu’aura un enfant. Selon leur forme le soir de sa naissance, il sera grand comme un cheval ou petit comme un chat de maison, et les parents le savent d’avance. Désormais, plus personne ne pourra le prévoir.
          </p>
          <p>
            Enfin, la magie s’affaiblit pendant des années, et des malades que des sorts gardaient en vie vont mourir.
          </p>
        </RuleBox>
        <RuleBox title="S’ils laissent quelqu’un dans le siège" label="À dire aux joueurs">
          <p>
            Le Numidium se démonte pièce par pièce, et sur Nirn, on ne sent presque rien.
          </p>
          <p>
            Un personnage ou un allié s’assoit dans le siège et y passe toute sa vie. La machine le nourrit et il n’a jamais faim, mais il vieillit. De là-haut, il voit Nirn, et il peut parler avec les gens qui viennent jusqu’à lui.
          </p>
          <p>
            S’il se lève, ou s’il meurt sans que quelqu’un prenne sa place, le géant se reconstruit. Il faudra donc un autre gardien un jour.
          </p>
          <p>
            Pour changer de gardien, il faut que le cristal tienne la machine pendant l’échange. À l’aube, il sera vide, et il mettra un an à se remplir. Personne ne peut donc prendre la relève avant.
          </p>
          <p>
            Enfin, le géant obéit à la personne assise. Elle peut le garder en morceaux, et elle peut aussi le remettre debout et le faire marcher. Il faut choisir quelqu’un de confiance.
          </p>
        </RuleBox>
        <Autrement titre="Si Irius ou Calara n’est plus là">
          <p>
            S’il reste l’un des deux, il explique tout seul. Sinon, le groupe lit le prix dans le carnet de Vaelion, sur la page arrachée au livre d’Irius. Si Vaelion est vivant, il leur tend le carnet lui-même.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a jamais rencontré Jazhira">
          <p>
            Le fantôme d’une vieille Khajiite apparaît à côté du siège, avec le même châle bleu que le squelette. Elle dit qu’elle s’appelle Jazhira et qu’elle est restée assise là pendant des années. Un soir, elle s’est endormie et la machine s’est arrêtée. Depuis, ses mains passent à travers la pierre, et elle demande aux personnages s’ils savent pourquoi.
          </p>
          <p>
            Laissez-les décider s’ils lui apprennent qu’elle est morte.
          </p>
        </Autrement>

        <BookHeading>Les questions que les joueurs vont poser</BookHeading>
        <p>
          <strong>Est-ce qu’on peut mettre la grosse pierre du navire à la place du fragment ?</strong> Non. Elle est grosse comme une tête, l’encoche est grande comme un pouce, et si on essaie d’en tailler un morceau, elle explose.
        </p>
        <p>
          <strong>Est-ce que Jazhira peut se rasseoir ?</strong> Elle a essayé, et elle passe au travers. La machine a besoin de quelqu’un de vivant.
        </p>
        <p>
          <strong>Est-ce qu’on peut obliger quelqu’un à s’asseoir, un prisonnier par exemple ?</strong> Non. La machine sent si la personne accepte pour de bon, et sinon elle n’en veut pas. Larethil et les gardes de Vaelion refusent tous, parce qu’ils ont des gens à retrouver en bas.
        </p>
        <p>
          <strong>Est-ce qu’on peut casser la machine demain ?</strong> Seulement si quelqu’un est assis dans le siège. Sinon, elle aura lâché le géant à l’aube. La casser après abîmerait les lunes pour rien, et le géant continuerait à marcher.
        </p>
        <p>
          <strong>Est-ce qu’on peut démonter le géant, puis fondre les morceaux ?</strong> Non. Vaelion l’a fabriqué avec des pièces venues de plusieurs histoires du monde. Si on en fond une ici, la même existe encore dans une autre histoire, et elle reviendra le jour où le siège sera vide.
        </p>
        <p>
          <strong>Est-ce qu’on peut choisir une histoire où le géant n’a jamais existé ?</strong> Irius a l’air d’y avoir pensé toute la nuit. « On peut. C’est ce que Vaelion voulait faire. Seulement, on ne retire pas un géant d’une histoire, on en prend une autre tout entière, avec d’autres gens dedans. Ma sœur n’y est peut-être pas. Vous non plus. »
        </p>
        <p>
          Si les joueurs veulent le faire quand même, prévenez-les que la campagne s’arrête là, puis lisez « Un rocher sous la pluie », tout en bas de cette page.
        </p>
      </BookSection>

      <BookSection title="Le groupe doit choisir">
        <p>
          Toute la campagne mène à cette discussion, et elle se joue sans dés. Les alliés donnent chacun leur avis une fois, puis ils se taisent et vous laissez les joueurs parler. S’ils se disputent pour de bon, laissez-les faire, et n’intervenez que s’ils oublient un fait important.
        </p>

        <BookHeading>Les alliés qui accepteraient de rester</BookHeading>
        <p>
          Quatre alliés peuvent prendre le siège, s’ils sont encore en vie. Aucun ne le propose de lui-même. Il faut qu’un joueur leur pose la question en face, et voici ce que chacun répond.
        </p>
        <p>
          <strong>Irius</strong> pense qu’il faut laisser quelqu’un dans le siège, et il dit oui avant la fin de la question. « Vingt ans que je rêve de vivre ici. Personne ne me manquera. » Les rayons pâlissent, et il les regarde d’un air vexé. « Ma sœur, un peu. » Il restera quand même si on le lui demande.
        </p>
        <p>
          <strong>Calara</strong> est du même avis qu’Irius. Elle restera si on lui promet de veiller sur ses trois élèves, de jeunes mages qui attendent à bord du navire. « Aude, Corvus et Tibère. Répétez, je vous prie. » Si un joueur se trompe de prénom, elle le corrige et le fait recommencer.
        </p>
        <p>
          <strong>
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
          </strong>{' '}
          est l’envoyé d’une grande Maison des Elfes noirs. Au scénario 13, il s’envolait au-dessus d’un cratère quand le groupe l’a rattrapé. Il estime qu’il leur doit la vie, et chez lui, une dette se paie. « Vous irez dire mon nom devant les anciens de ma Maison. Ensuite, vous irez chez ma fille, et à elle, vous direz pourquoi je ne suis pas rentré. Dans cet ordre, sinon elle ne vous laissera pas repartir. »
        </p>
        <p>
          <strong>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>
          </strong>
          , l’artificier, a peur et n’essaie pas de le cacher. « On peut bricoler, assis là-dedans ? On a les mains libres ? » Il s’assoira si on lui promet de venir le remplacer un jour. Il pose la question en regardant les rayons, et s’ils pâlissent pendant qu’on lui répond, il refuse.
        </p>

        <BookHeading>Silene veut détruire la machine</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est une espionne qui a fait le voyage avec le groupe. Elle a passé sa vie à entrer dans des endroits très bien gardés, et elle est sûre qu’on viendra un jour voler celui-ci.
        </p>
        <p>
          « Vous mettrez des soldats devant la porte, et vous dormirez tranquilles. Moi, il me faudrait trois semaines pour connaître leurs prénoms, et une nuit pour entrer. »
        </p>
        <p>
          Si on lui propose le siège, elle éclate de rire. « Je tiendrais six mois. Après, j’ouvrirais au premier venu pour avoir quelqu’un à qui parler. »
        </p>
        <p>
          Si Silene est morte au scénario 14, donnez son avis à sa place, en rappelant que c’est ce qu’elle aurait dit. Il faut que quelqu’un défende cette solution.
        </p>

        <BookHeading>Vaelion propose de s’asseoir</BookHeading>
        <p>
          Si Vaelion est vivant, il attend que tout le monde ait parlé, puis il fait son offre. « Laissez-moi ce siège. Vous rentrez tous, et aucun de vos amis ne vieillit ici. Je n’ai plus personne à retrouver en bas, et je connais cette machine mieux que vous. »
        </p>
        <p>
          Les rayons ne pâlissent pas, parce que tout est vrai. Mais il se garde bien de dire qu’il démontera le géant. S’il s’assoit, le géant lui obéira.
        </p>
        <p>
          Si un joueur lui demande ce qu’il en ferait, il répond franchement : « Je finirais ce que j’ai commencé. » L’Empire disparaîtrait, et avec lui le monde des personnages. Si personne n’y pense, faites poser la question par un allié, pour que le groupe ne lui donne pas le siège sans savoir ce qui l’attend.
        </p>

        <RuleBox title="S’ils cherchent une autre solution" label="Conseil">
          <p>
            Vos joueurs auront sûrement des idées. Dites oui tant qu’il reste un prix à payer. En voici deux qui marchent très bien.
          </p>
          <p>
            <strong>Se relayer dans le siège.</strong> Quelqu’un s’assoit, et les autres jurent de revenir prendre sa place dans un an, quand le cristal sera rempli. Il leur faudra garder un navire en état de voler, alors que l’Empire voudra peut-être s’en servir aussi.
          </p>
          <p>
            Si Jazhira a compris qu’elle est morte, elle tiendra compagnie au gardien pendant ce temps. Sinon, elle attend toujours le retour des siens dans le dortoir, et elle ne pense pas à descendre.
          </p>
          <p>
            <strong>Gagner quelques jours avant de détruire.</strong> Quelqu’un s’assoit pour que la machine reste en marche, et un compagnon reste avec lui. Si le navire peut voler, les autres rentrent sur Nirn et font évacuer les ports. Ensuite, le gardien ouvre un passage magique vers Nirn, son compagnon écrase le fragment dans l’étau, et ils sautent tous les deux dans le passage.
          </p>
          <p>
            Les habitants des ports sont sauvés, mais les lunes et la magie souffrent comme prévu. Et comme le gardien est encore relié à la machine au moment où elle casse, elle lui arrache quelque chose. Un personnage oublie son ancre pour toujours. Un allié perd toute sa mémoire.
          </p>
        </RuleBox>

        <BookHeading>Si la discussion tourne en rond</BookHeading>
        <p>
          Demandez à chaque joueur si son personnage pose la main sur l’étau ou sur le siège, en précisant que ça n’engage à rien. Tout le monde voit alors qui pense quoi, et ceux qui sont du même côté n’ont pas toujours les mêmes raisons. Demandez-leur de les dire.
        </p>
        <Choix
          titre="Si quelqu’un décide pour les autres"
          options={[
            {
              quoi: 'Agir seul',
              test: 'Discours ou Athlétisme, contre le joueur qui veut le retenir',
              suite: 'Les deux joueurs lancent les dés, une seule fois. Si le personnage qui agit fait le plus haut résultat, il attrape le fragment ou il s’assoit avant qu’on l’en empêche. En cas d’égalité, on le retient.',
              rate: 'l’autre lui attrape le bras à temps, et la discussion reprend.'
            },
            {
              quoi: 'Donner le siège à Vaelion',
              suite: 'Il laisse partir le groupe. Si le navire ne vole plus, il lui ouvre même un passage magique. Ensuite, il remet le géant en marche, et un monde sans Empire remplace celui des personnages. Lisez « Un rocher sous la pluie », en bas de cette page.'
            }
          ]}
        />

        <BookHeading>Que faire de Vaelion</BookHeading>
        <p>
          S’il est vivant, le groupe doit aussi décider de son sort. On peut le ramener sur Nirn pour le juger, et il se laisse emmener.
        </p>
        <p>
          Si on le laisse sur place et qu’on détruit le Pylône, il ne cherche pas à s’enfuir, et il meurt quand la salle s’écroule. S’il y a un gardien, Vaelion peut aussi finir sa vie à l’observatoire. Il ne pourra pas prendre sa place, parce que rien ne peut arracher de ce siège quelqu’un qui veut y rester.
        </p>
      </BookSection>

      <BookSection title="Le groupe passe à l’action">
        <p>
          Quand les joueurs ont choisi, dites-leur tout de suite que leur plan va marcher. Les dés servent seulement à savoir ce que ça va leur coûter.
        </p>
        <p>
          Chaque joueur raconte comment son personnage aide les autres, puis il fait un seul jet, avec la compétence qui montre le mieux ce que son personnage est devenu depuis la prison. Le personnage qui devient gardien ne lance pas de dé.
        </p>
        <Choix
          titre="Ce que chacun fait pour aider"
          options={[
            {
              quoi: 'S’ils détruisent le Pylône, protéger un endroit',
              test: 'Au choix du joueur, DD 15',
              suite: 'Quand la machine va casser, des éclairs vont partir vers Nirn. Le personnage en détourne un. Son joueur nomme un port, un peuple ou les malades d’un hospice, et ceux-là seront épargnés.',
              rate: 'l’endroit n’est pas protégé, et la machine prend quelque chose au personnage. S’il ne manquait que 1 à 4 points, l’endroit est sauvé, mais la machine se sert quand même.'
            },
            {
              quoi: 'S’il y a un gardien, aider à régler la machine',
              test: 'Au choix du joueur, DD 15',
              suite: 'De grands anneaux de pierre flottent autour de la colonne, et le personnage les pousse à leur place, autour du siège. Il a aussi le temps de laisser un cadeau au gardien : un livre, une plante, un air de musique.',
              rate: 'les anneaux finissent par se mettre en place, mais la machine prend quelque chose au personnage.'
            }
          ]}
        />
        <RuleBox title="Ce que la machine prend" label="Règle">
          <p>
            Quand un joueur rate son jet, même d’un seul point, il choisit une de ces trois pertes. Le groupe entier peut prendre chacune deux fois au maximum.
          </p>
          <p>
            <strong>Le navire est abîmé.</strong> La secousse monte jusqu’à la surface et lui arrache des plaques. Il perd 1 point de Coque. On ne peut pas choisir cette perte si la Coque est déjà à 0.
          </p>
          <p>
            <strong>Un allié est blessé.</strong> Il se jette entre le personnage et un éclair de la machine. Il survit, mais il en garde une infirmité, que le joueur décrit.
          </p>
          <p>
            <strong>Le personnage oublie son ancre.</strong> Le joueur la raye de sa feuille. Ses compagnons, eux, s’en souviennent encore.
          </p>
        </RuleBox>

        <BookHeading>Si le groupe détruit le Pylône</BookHeading>
        <p>Demandez qui ferme l’étau sur le fragment, puis lisez ce texte.</p>
        <ALire>
          <p>
            Les mâchoires se referment. Le cristal résiste, il grince, puis il cède d’un coup et tombe en poussière bleue. La note de la colonne monte jusqu’à vous faire mal aux dents. Sur l’image de Nirn, le géant penche, se casse à la taille et s’abat sur le village dans un nuage de terre.
          </p>
          <p>
            L’image s’éteint et la note s’arrête. Dans le noir, vous entendez la pierre craquer sous vos pieds. Une lumière bleue sort de la fissure, court sur le mur et gagne la voûte, et une première pierre tombe à côté du siège.
          </p>
        </ALire>
        <p>
          La salle va s’écrouler et tout le monde court vers le puits. Racontez la fuite sans demander de jet. Les personnages ont déjà payé, et ils s’en sortent tous.
        </p>
        <p>
          En haut du puits, la lourde porte ronde est en train de se refermer. Jazhira la retient à bout de bras. D’habitude, ses mains passent à travers tout ce qu’elle essaie d’attraper, mais le Pylône lui a rendu un peu de force en se réveillant, et elle l’emploie tout entière à tenir cette pierre.
        </p>
        <p>
          Quelqu’un lui criera de venir. « Jazhira est chez elle, ici. Passez donc, la porte est lourde ! » Quand le dernier personnage est sorti, la pierre roule derrière lui, et ils ne la reverront pas.
        </p>

        <BookHeading>Si quelqu’un devient gardien</BookHeading>
        <p>
          Si les os de Jazhira sont encore dans le siège, les personnages les posent d’abord à côté, enveloppés dans son châle. Le gardien doit ensuite dire à voix haute qu’il accepte. S’il ne le pense pas vraiment, les rayons pâlissent et tout le monde le voit. S’il hésite, attendez-le. Demandez-lui enfin comment il s’assoit, puis lisez ce texte.
        </p>
        <ALire>
          <p>
            Les rayons quittent les murs un par un et viennent se poser sur la personne assise. Elle ferme les yeux. La colonne baisse d’un ton, puis d’un autre, et trouve une note grave qui ne s’arrête plus.
          </p>
          <p>
            Sur l’image de Nirn, le pied du géant se défait au-dessus du village. Une plaque de laiton s’en détache, puis cent, puis tout le reste, et elles descendent vers les champs aussi lentement que des plumes. Les toits sont intacts. Sur la route, les petites lanternes se sont arrêtées. L’une d’elles fait demi-tour.
          </p>
        </ALire>
        <p>
          Quand le gardien rouvre les yeux, il voit Nirn d’en haut, et il lui suffit de penser à un endroit pour s’en approcher comme un oiseau. Demandez à son joueur ce qu’il regarde en premier. Si c’est un allié, racontez-le vous-même : Irius cherche la fenêtre de l’hospice où travaille sa sœur, et Vedran la maison de sa fille.
        </p>
        <p>
          Laissez ensuite au gardien et à ses compagnons une dernière conversation. Si personne ne sait par où commencer, demandez-leur ce que le gardien veut garder avec lui, et à qui il faut annoncer la nouvelle en bas.
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Si le groupe refuse de détruire la machine et que personne ne veut s’asseoir, prévenez clairement les joueurs que l’aube arrive et que c’est la pire des fins. S’ils ne changent pas d’avis, racontez-leur ce qui suit. Leurs personnages le voient sur l’image de Nirn, ou depuis le pont du navire s’ils sont repartis, ou de leurs propres yeux s’ils ne sont jamais allés sur la lune.
        </p>
        <p>
          La lumière du jour touche la plaine, le géant finit son pas et le village disparaît. Si le Pylône ne l’a jamais arrêté, dites simplement qu’il n’a pas cessé de marcher. La nuit suivante, il n’y a pas de lune, et il marche encore. Derrière lui, les villes changent de nom, puis de rues, puis d’habitants. Des gens rentrent chez eux et trouvent une autre famille à table. Au bout de trois jours, plus personne ne reconnaît le monde.
        </p>
        <p>
          Vous pouvez vous arrêter là et lire « Un rocher sous la pluie », en bas de cette page. Si les personnages sont sur la lune, vous pouvez aussi continuer avec eux : ils sont une poignée de survivants là-haut, avec une serre qui leur donne de l’air et un navire à réparer.
        </p>
        <p>
          Des textes écrits en marge des jeux Elder Scrolls racontent une catastrophe de ce genre, où les derniers survivants se réfugient sur les lunes. Ils l’appellent <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Le voyage de retour">
        <p>
          Il faut maintenant quitter la lune. Regardez la Coque du navire, et jouez une seule des trois scènes qui suivent.
        </p>

        <BookHeading>Si le navire peut voler</BookHeading>
        <p>
          Avec 2 de Coque ou plus, l’Espoir de Cyrodiil décolle. Un joueur demandera peut-être pourquoi on peut repartir tout de suite, alors que le voyage n’était possible qu’un soir par mois. Il fallait que les deux lunes soient alignées pour monter jusqu’à Masser. Au retour, c’est Nirn qui attire le navire, et il suffit de se laisser descendre.
        </p>
        <p>
          S’il y a un gardien sur Masser, le voyage dure une nuit, tout se passe bien, et le navire se pose dans un pré. Pendant qu’il s’éloigne, montrez aux joueurs le petit point bleu qui brille au pied du cratère. C’est la lumière du Pylône, et ils la verront encore depuis le sol.
        </p>
        <p>
          Si le Pylône est détruit, la magie s’affaiblit, et la grosse pierre bleue qui fait voler le navire s’éteint en pleine descente. Il faut planer jusqu’au sol. Tout le groupe fait un jet d’Athlétisme ou de Survie DD 14.
        </p>
        <p>
          Si le jet est réussi, l’Espoir glisse sur un lac et s’arrête dans les roseaux. S’il est raté, il laboure un champ et il ne volera plus jamais. Chaque personnage reçoit 2d6 dégâts, mais personne n’en meurt.
        </p>

        <BookHeading>Si le navire est cassé et qu’il y a un gardien</BookHeading>
        <p>
          Avec 0 ou 1 de Coque, le navire ne décolle pas. Mais le gardien commande la machine, et il peut ouvrir un passage magique vers Nirn, une seule fois. L’air se fend au milieu de la salle, et de l’autre côté, il y a un pré mouillé et une vache qui regarde.
        </p>
        <p>
          Le gardien tient le passage ouvert pendant que ses compagnons partent un par un. Il pourrait encore se lever et les suivre, et tout le monde le sait. Quand le dernier est passé, ne dites rien et attendez que son joueur décide.
        </p>
        <p>
          L’Espoir reste sur Masser. Si quelqu’un veut revenir un jour, il faudra construire un autre navire.
        </p>

        <BookHeading>Si le navire est cassé et le Pylône détruit</BookHeading>
        <p>
          Avec 0 ou 1 de Coque et sans gardien, le groupe est coincé sur la lune. Il reste heureusement l’épave du navire de Vaelion, l’Oiseau du soleil, à une heure de marche vers l’ouest. Avec les morceaux des deux navires, on finit par en refaire un, mais il faut plusieurs mois.
        </p>
        <p>
          La serre donne encore de l’air, et c’est là que tout le monde dort, entre les bacs de légumes. Dehors, on se passe la lanterne magique pour respirer, et celui qui s’éloigne avec se fait crier dessus. Demandez à chaque joueur ce qui a fait tenir son personnage, et avec qui il s’est fâché. Pendant ce temps, sur Nirn, on les croit morts.
        </p>
      </BookSection>

      <BookSection title="Dalia les attend devant le bastion">
        <p>
          Quel que soit leur chemin, les personnages finissent le voyage à pied et arrivent au petit matin devant le bastion, la forteresse où l’on avait construit leur navire. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Ça sent l’herbe mouillée. Là-haut, un saut vous portait par-dessus un mur. Ici, vos bottes pèsent, et vous vous arrêtez tous les cent pas pour souffler. Le ciel pâlit. Un coq chante quelque part, et un chien lui répond.
          </p>
          <p>
            Au bout du chemin, le bastion est toujours debout. Quelqu’un a laissé une lanterne allumée au-dessus de la porte, et une silhouette dort contre le battant, enroulée dans une couverture. Une pierre roule sous votre botte. La silhouette se lève d’un bond, cherche son épée, puis s’arrête. Ses lèvres bougent. Elle est en train de vous compter.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Elle tenait le registre des prisonniers à Fort Brisegrès, et elle connaît les personnages depuis leur première nuit. Avant le départ, elle avait promis de garder cette porte jusqu’à leur retour.
        </p>
        <p>
          Si Dalia est morte pendant la campagne, c’est le caporal Tarn qui les attend, un pêcheur d’Anvil qui s’est battu à leurs côtés quand la flotte ennemie a attaqué ce port.
        </p>
        <p>
          Elle demande d’abord qui manque, et elle laisse les joueurs dire les noms. Ensuite, elle sort sa plume. Elle doit écrire à la légate Serena, la générale qui a suivi toute l’affaire, et elle veut savoir ce qu’ils ont fait là-haut. Quand ils ont répondu, elle répète avec ses mots pour être sûre d’avoir bien compris.
        </p>
        <p>
          <strong>Si le Pylône est détruit :</strong> « Le colosse est tombé et il ne se relèvera pas. Bien. » Elle écrit. « Depuis hier, nos guérisseurs ratent un sort sur deux, et un cavalier dit que la mer est dans les rues d’un port. Vous le saviez, avant de le faire ? » Elle garde la plume en l’air et note leur réponse mot pour mot.
        </p>
        <p>
          <strong>S’il y a un gardien :</strong> « Il est en morceaux, et il y restera tant que quelqu’un est assis là-haut. » Elle écrit le nom du gardien et cherche la lune, mais le ciel est déjà trop clair. « Pour toute sa vie ? Alors je note aussi qu’il faut y retourner. Si ce n’est pas écrit, ils diront qu’ils ne savaient pas. »
        </p>
        <Autrement titre="Si l’armée ennemie entourait le bastion au départ">
          <p>
            Il ne reste dans les champs que des tentes vides et des feux éteints. Dalia raconte que les Hauts-Elfes ont appris ce qui est arrivé à leur géant et qu’ils sont partis en pleine nuit. Les cuisines du bastion se servent depuis dans leurs marmites.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe est resté des mois sur la lune">
          <p>
            Tout le monde les croyait morts, sauf Dalia, qui a dormi toutes les nuits devant cette porte. Dans sa réplique, dites « depuis des mois » à la place de « depuis hier ».
          </p>
        </Autrement>
        <p>
          Faites une vraie pause à ce moment-là. Servez à boire, et profitez-en pour choisir qui viendra voir chaque personnage. La partie « Qui frappe à la porte » vous explique comment.
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Gardez une heure pour cette partie. Racontez d’abord en deux minutes ce que le monde est devenu, puis jouez une petite scène avec chaque personnage.
        </p>

        <BookHeading>Le monde si le Pylône est détruit</BookHeading>
        <p>
          Une longue cicatrice bleue traverse maintenant Masser, et on la voit même en plein jour. Les Hauts-Elfes ont perdu leur géant et une bonne partie de leur magie, et ils n’ont plus de quoi faire la guerre.
        </p>
        <p>
          La mer monte et descend sans prévenir, si bien que les pêcheurs dorment dans leurs barques pour ne pas les perdre. Dans les temples, les guérisseurs réapprennent à soigner avec des plantes. En jeu, tous les sorts coûtent le double pendant des années.
        </p>
        <p>
          Presque partout, on offre à boire aux personnages. Dans les ports noyés, on leur demande s’ils savaient ce qui allait arriver. Donnez le nom d’un de ces ports. Décrivez ensuite les endroits que les joueurs ont protégés pendant la dernière nuit, avec leurs rues sèches et leur linge aux fenêtres.
        </p>

        <BookHeading>Le monde s’il y a un gardien</BookHeading>
        <p>
          Par nuit claire, un point bleu brille sur Masser, et les enfants lui ont donné le nom du gardien. En Cyrodiil, les paysans déterrent des engrenages en labourant, et ils s’en servent pour caler les portes. Les Hauts-Elfes ont signé une trêve, mais leur armée est intacte.
        </p>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena</Pnj> veut envoyer des soldats sur la lune, pour que personne d’autre n’y mette la main sur le géant. Son secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj> préférerait que plus personne ne parle de cette machine. Demandez aux joueurs si quelqu’un leur a rappelé que le gardien a peut-être un avis.
        </p>

        <BookHeading>Une scène pour chaque personnage</BookHeading>
        <p>
          Prenez un joueur et demandez-lui où est son personnage, un soir, quand il lève les yeux vers Masser, et ce qu’il fait de ses journées maintenant.
        </p>
        <p>
          Pour l’aider, relisez-lui ses propres mots. Au scénario 11, le fantôme d’un greffier a demandé à chacun ce qu’il était venu réparer dans sa vie. Est-ce qu’il l’a fait ? Et si Vaelion lui a proposé une autre vie au scénario 14, est-ce qu’il y repense ?
        </p>
        <p>
          Puis on frappe à la porte. C’est quelqu’un que le personnage a connu pendant la campagne. Jouez cette visite pendant cinq ou dix minutes, et passez au joueur suivant.
        </p>
      </BookSection>

      <BookSection title="Qui frappe à la porte">
        <p>
          Il faut un visiteur par joueur, deux au maximum, et vous n’allez donc pas jouer tout ce qui suit. Choisissez parmi des gens que le groupe a vraiment rencontrés, et vérifiez dans vos notes qu’ils sont vivants, libres et revenus de la lune.
        </p>
        <RuleBox title="Choisir en deux minutes" label="Conseil">
          <p>
            Prenez vos joueurs un par un, et arrêtez-vous à la première ligne qui correspond à leur personnage.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>Il a donné son nom au démon pendant la traversée : le kynreeve.</li>
            <li>Il a promis à Jazhira de chercher les siens : la chanson de Jazhira.</li>
            <li>Il a promis à Vedran d’écrire l’histoire du voyage : la fille de Vedran.</li>
            <li>S’rifa lui a volé quelque chose au scénario 3 : S’rifa.</li>
            <li>C’est lui qui a négocié avec un puissant de la capitale : ce puissant.</li>
            <li>Il a épargné un ennemi, ou il lui en veut encore : cet ennemi.</li>
            <li>Rien de tout ça : Dalia, Ammar ou Joss.</li>
          </ul>
          <p>
            Terminez les visites par le petit Nilo, avec toute la table.
          </p>
        </RuleBox>

        <BookHeading>Les visites qui marchent avec tout le monde</BookHeading>
        <p>
          <strong>Dalia, la sergente de Fort Brisegrès.</strong> Avant le départ, le personnage lui avait donné le nom de quelqu’un à qui écrire s’il ne revenait pas. La lettre était prête, et elle vient la lui rendre. Elle a aussi apporté le vieux registre de la prison, ouvert à la page où l’on avait noté pourquoi il était enfermé. Elle lui tend sa plume. « Corrigez. » Si elle est morte, le caporal Tarn vient à sa place.
        </p>
        <p>
          <strong>
            <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite de la cellule d’en face.
          </strong>{' '}
          Elle pose un petit objet sur la table et regarde ailleurs. Elle l’avait volé au personnage au scénario 3, en lui disant au revoir. « S’rifa allait le rendre. Et puis vous êtes partis sauver le monde, alors S’rifa l’a gardé au chaud. » Si on lui demande combien elle a essayé d’en tirer, elle donne un prix, très vexée.
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj>, le comptable qui a tout découvert.
          </strong>{' '}
          Il avait volé les papiers des Hauts-Elfes, et il avait laissé au groupe la moitié d’un petit bâton en os. Il vient la rechercher avec l’autre moitié dans sa poche, il les met bout à bout sur la nappe, et il reste dîner. Si les Hauts-Elfes l’avaient emmené, le personnage reçoit plutôt une lettre avec la liste des prisonniers libérés, et le nom d’Ammar est dessus. Il n’a jamais dit à personne chez qui il avait envoyé le groupe.
        </p>
        <p>
          <strong>Joss, le fils de l’aubergiste de Puits-Maigre.</strong> C’est le village où les personnages se sont cachés après leur évasion. Joss a grandi d’une tête. Il apporte une lettre et une miche de pain écrasée par le voyage, et il dit qu’au village, on demande quand ils repassent. Au scénario 3, un personnage lui avait promis une histoire. S’il est là, Joss s’assoit en face de lui et croise les bras. « J’ai le temps. » Laissez le joueur commencer par la phrase qu’il veut.
        </p>
        <p>
          Si le village a sonné la cloche au scénario 3, ou si on s’est battu sur la place, le Thalmor, le parti qui gouverne les Hauts-Elfes, est revenu se venger cet hiver. Le forgeron Hadring avait distribué ses lances et le village a tenu bon. Joss raconte tout ça la bouche pleine.
        </p>
        <p>
          <strong>Nilo, le petit garçon d’Anvil.</strong> Il avait sept ans quand la flotte ennemie a attaqué son port, au scénario 9, et il apprenait à compter. Maintenant, il compte jusqu’à mille et il tient à le prouver. Sa grand-mère Odalie l’accompagne et l’arrête vers soixante. Si elle est morte à Anvil, c’est Dalia ou une voisine qui vient avec lui. Si la mer a noyé le port, ils vivent sur la colline.
        </p>
        <p>
          La veille de l’attaque, un personnage lui racontait leur évasion de Brisegrès, et le petit s’était endormi avant la fin. Il la réclame. Laissez les joueurs la lui raconter ensemble, et laissez Nilo poser des questions quand ils oublient quelque chose.
        </p>

        <BookHeading>Les autres visiteurs</BookHeading>
        <Autrement titre="Les compagnons de voyage (Irius, Helvion, la fille de Vedran)">
          <p>
            <strong>Irius, le savant.</strong> Depuis un an, il porte les plateaux à l’hospice où travaille sa sœur, et il sent la tisane. S’il y a un gardien là-haut, il déplie sur la table une feuille couverte de calculs. C’est la date du prochain départ pour la lune, et il voudrait que quelqu’un vérifie, parce que sa sœur refuse de le laisser partir avant.
          </p>
          <p>
            <strong>Helvion, l’artificier.</strong> Il pousse les assiettes et déroule sur la table le dessin d’un nouveau navire. « Dites-moi ce qui ne va pas. Les autres trouvent ça très bien. Ils n’ont jamais volé dedans. »
          </p>
          <p>
            <strong>La fille de Vedran, l’envoyé des Elfes noirs.</strong> Un personnage avait promis à son père d’écrire la vraie histoire du voyage, avec les erreurs et les morts, et elle vient la chercher. Elle pose à côté la version officielle, celle des anciens de son pays, et elle lit les deux debout, sans enlever son manteau. Puis elle demande au personnage de lui raconter un passage que les anciens ont coupé.
          </p>
        </Autrement>
        <Autrement titre="Les puissants de la capitale (Serena, Daro, Calara, Silene, Vedran, Tullus)">
          <p>
            Au scénario 8, certains d’entre eux ont aidé le groupe en échange d’un service, et ce sont les seuls à faire venir ici. Ils ne voulaient pas tous la même chose. Serena et Silene demandaient qu’on détruise le Pylône, Calara qu’on le garde, et Vedran espérait rapporter les restes du géant dans son pays. Le visiteur a donc de bonnes chances d’être déçu.
          </p>
          <p>
            S’il a toujours su à quoi s’en tenir avec le groupe, il râle, il boit un verre, et il reste plus tard que prévu. S’il a découvert qu’on lui avait menti, il refuse la chaise qu’on lui tend et il demande pourquoi.
          </p>
          <p>
            <strong>Serena, la légate.</strong> Elle voulait un rapport par semaine, et son secrétaire Caeso en a fait la liste. Il arrive avec du papier pour écrire ceux qui manquent, et avec ceux où le groupe avait menti, qu’il a rangés à part. Si le groupe a caché une jeune déserteuse au scénario 10, c’est Serena qui vient. Elle est au courant depuis longtemps, et elle parle du temps qu’il fait en attendant qu’on le lui avoue.
          </p>
          <p>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Daro</Pnj>, le vieux conseiller.
            </strong>{' '}
            Pour prix de son aide, il avait gardé la tablette de métal ou le journal des ingénieurs, que le groupe avait rapportés de l’Airain creux, une ruine des Dwemers. Il rend l’objet dans un joli coffret, en demandant qu’on ne dise pas d’où ça vient. Si toute la ville connaît déjà l’histoire, il soutient qu’il n’a jamais vu ce coffret. Rappelez aux joueurs que c’est lui qui avait envoyé Ammar en prison à Brisegrès, au cas où l’un d’eux voudrait lui en parler.
          </p>
          <p>
            <strong>Calara, la magistère.</strong> Elle envoie ses élèves Aude, Corvus et Tibère, ou ceux qui ont survécu. Ils voudraient travailler sur le prochain navire. Ils ont aussi pour consigne de remettre au personnage le règlement de leur maîtresse, où des signets marquent tout ce que le groupe n’a pas respecté, et ils sont très gênés par le nombre de signets. Si le groupe avait truqué l’essai de Calara sur le fragment, au scénario 8, elle n’envoie personne.
          </p>
          <p>
            <strong>Silene, l’espionne.</strong> Le personnage trouve la porte fermée à clé, comme il l’avait laissée, et Silene assise dans la cuisine. Elle avait interdit au groupe d’écrire son nom. Si quelqu’un l’a fait, elle sort le papier de sa manche et le met au feu sans un mot. Sinon, elle demande ce qu’il y a à dîner. Si elle est morte sur la lune, un inconnu se présente à sa place. Il ne dit pas qui il est, et il voudrait savoir où on l’a enterrée.
          </p>
          <p>
            <strong>Vedran, l’envoyé des Elfes noirs.</strong> Avec la copie du journal des Dwemers que le groupe lui avait donnée, sa Maison a construit une machine, et elle invite le personnage à la voir marcher. Si le groupe avait enlevé des pages, elle marche à reculons. Un ancien très digne la suit dans la cour en demandant ce qu’il y avait sur les pages.
          </p>
          <p>
            <strong>Tullus, le greffier du palais.</strong> Il vendait des noms au Thalmor pour soigner son petit garçon, qui respirait mal. C’est le personnage qui lui rend visite. Si le groupe a tenu sa promesse de protéger l’enfant, on entend courir dans l’escalier, et c’est le petit qui ouvre, sans même être essoufflé. Sinon, Tullus ouvre lui-même. Derrière lui, l’appartement est silencieux, et il ne propose pas d’entrer.
          </p>
        </Autrement>
        <Autrement titre="Les anciens ennemis (Cassian, Larethil, Vaelor, Lucan, Syllandil, Elyndor)">
          <p>
            <strong>
              <Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj>, l’ancien mercenaire.
            </strong>{' '}
            Le Thalmor l’avait engagé, au scénario 7, pour dépouiller le groupe à la sortie de l’Airain creux. Il a rangé son métier et ouvert une auberge avec Tomas et Linneve, ses vieux compagnons, ou avec celui des deux qui est encore là. Le personnage s’y arrête un soir et reconnaît l’épée au-dessus du comptoir, sous les torchons qui sèchent. Cassian ne veut pas de son argent. Il attend que la salle se vide, puis il demande si on lui en veut encore.
          </p>
          <p>
            <strong>Larethil, l’officière qui avait attaqué Brisegrès.</strong> Elle a fait la route à pied avec ses deux sœurs. Elle veut raconter cette nuit-là devant un tribunal, et si Vaelion a été ramené sur Nirn, ce sera à son procès. Il lui faut des témoins, et les anciens prisonniers ont tout vu. Elle demande au personnage de l’accompagner, et elle ne sait pas si elle en reviendra libre.
          </p>
          <p>
            <strong>
              <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion qui les a suivis pendant toute la campagne.
            </strong>{' '}
            Il envoie une adresse au personnage, sans signer. Au rendez-vous, il explique qu’il a perdu son maître et qu’il aimerait travailler pour lui. En guise de recommandation, il pose sur la table le carnet où il notait tout ce que faisait le groupe. Il dessinait dans les marges quand il s’ennuyait, et le personnage se reconnaît sur plusieurs dessins.
          </p>
          <p>
            <strong>
              <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, le saboteur du chantier.
            </strong>{' '}
            C’est lui qui abîmait le navire en cachette au scénario 11. Le personnage fait la queue dans un bureau, en ville, pour obtenir un papier. Derrière la cloison, un employé aide patiemment une vieille dame à corriger sa lettre, et cette voix, il la connaît. C’est celle de Lucan, mais il y a un autre nom sur la porte. Au joueur de décider s’il frappe.
          </p>
          <p>
            <strong>
              <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, l’inquisiteur du Thalmor.
            </strong>{' '}
            Il cherchait des pièces pour le géant, et maintenant que la guerre est finie, il en écrit l’histoire. Le personnage reçoit le chapitre qui parle du groupe, avec un mot très poli : l’auteur serait reconnaissant qu’on lui signale ses erreurs. Chaque page en contient une, et chaque fois, Syllandil y gagne. Demandez au joueur ce qu’il répond.
          </p>
          <p>
            <strong>
              <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait les casiers de Brisegrès.
            </strong>{' '}
            Il a tellement joué de faux personnages qu’il a fini par monter sur scène. Ce soir, il est prince, il porte des collants, et il déclare son amour à une princesse quand il aperçoit le personnage au troisième rang. Il s’arrête au milieu d’un vers, et toute la salle attend la suite.
          </p>
        </Autrement>
        <Autrement titre="Le démon qui vient réclamer son dû (le kynreeve)">
          <p>
            Pendant la traversée vers la lune, un kynreeve est monté à bord. C’est un officier des Daedra, les démons de cet univers. Un personnage lui a peut-être donné son nom pour qu’il s’en aille, et chez les Daedra, un nom donné vaut un service. Un soir, on frappe trois coups. Il doit se baisser pour passer la porte, il répète le nom sans une faute, et il annonce ce qu’il est venu chercher. C’est au joueur de l’inventer.
          </p>
          <p>
            S’il a plutôt gravé sa marque sur le navire et que personne ne l’a effacée, elle se rallume une nuit, dans le hangar, alors qu’il n’y a personne autour.
          </p>
        </Autrement>

        <BookHeading>La chanson de Jazhira</BookHeading>
        <p>
          Cette scène est pour le personnage qui a fait une promesse à Jazhira. Il y a des siècles, un navire avait emmené la moitié des siens chercher du grain sur Nirn, avec deux petites filles à bord, Nisha et Zaïra. Il n’est jamais revenu, et le personnage a promis de chercher ce qu’elles étaient devenues.
        </p>
        <p>
          Il va donc en Elsweyr, le pays des Khajiits, où l’on prie les deux lunes et où l’on met du sucre dans tout. Il n’a pour piste que la berceuse que chantait Jazhira, alors il la chante de village en village, et on lui donne parfois une pièce pour qu’il s’arrête. Un jour, une très vieille femme qui épluche des fèves devant sa maison chante la suite. Elle descend de Nisha, et elle tient cet air de sa grand-mère.
        </p>
        <p>
          « Vous avez oublié la fin. Il y a une tante restée dans la lune, et deux petites filles descendent du ciel avec du grain plein les poches. Chez nous, tout le monde la connaît. Personne ne sait ce que ça raconte. »
        </p>
        <p>
          Les joueurs, eux, le savent : les deux petites sont arrivées vivantes. Laissez-les le dire à la vieille femme. S’il y a un gardien, il entend la chanson depuis son siège et il la répète à Jazhira. Si le Pylône est détruit, le personnage peut la chanter en regardant la lune.
        </p>
      </BookSection>

      <BookSection title="Les personnages morts ou restés sur la lune">
        <p>
          Les joueurs de ces personnages ont droit à une scène comme les autres.
        </p>
        <p>
          <strong>Si un personnage est mort.</strong> Son joueur choisit qui apprend la nouvelle, et il joue cette personne. Un des compagnons vient la lui annoncer. Commencez quand il est devant la porte et qu’il n’a pas encore frappé.
        </p>
        <p>
          <strong>Si un personnage a oublié son ancre.</strong> Confiez à un autre joueur le rôle de la personne oubliée, ou celui d’un voisin si l’ancre était un lieu. Elle aperçoit le personnage dans la rue, lui prend les mains et veut savoir où il était passé tout ce temps. Il sourit poliment, parce qu’il ne la reconnaît pas. Laissez durer la gêne, puis demandez si un compagnon vient lui dire qui elle est.
        </p>
        <p>
          <strong>Si Vedran s’est perdu au-dessus du cratère.</strong> Au scénario 13, avant de disparaître, il a lancé sa bague au groupe pour qu’on la rapporte à sa fille. Un personnage fait donc le voyage jusqu’en Morrowind, le pays des Elfes noirs. La fille de Vedran ouvre, et elle regarde la bague avant de regarder celui qui la porte. Elle pose une seule question : est-ce que son père a eu peur ? Laissez le joueur choisir ce qu’il lui dit.
        </p>

        <BookHeading>La visite au gardien</BookHeading>
        <p>
          S’il y a un gardien, finissez par lui, après toutes les autres visites. Il a gravé un trait par jour sur l’accoudoir du siège, à la suite de ceux de Jazhira. Il connaît maintenant l’heure à laquelle on allume les lampes à Anvil, et il sait quel boulanger se lève en retard. Demandez à son joueur ce qu’il a fait des cadeaux de ses compagnons. Si le gardien est un allié, racontez-le vous-même.
        </p>
        <p>
          Ce jour-là, il entend des pas dans le puits. Quelqu’un a refait le voyage, à bord de l’Espoir ou d’un nouveau navire, plus petit. Demandez à la table qui descend. Le cristal a eu un an pour se remplir, donc on peut changer de gardien. Est-ce que ce visiteur vient dire bonjour, ou prendre la place ? Ensuite, taisez-vous et laissez-les jouer.
        </p>
        <RuleBox title="Une suite après cette campagne" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant qu’on peut quitter Nirn. L’Empire et les Hauts-Elfes ressortent les dessins de leurs vieux navires, et des Khajiits veulent aller prier sur leurs lunes. Au Marais noir, les Argoniens, un peuple d’hommes-lézards, font pousser un arbre en forme de coque.
          </p>
          <p>
            Si vous voulez continuer, on peut appeler cette époque l’Âge du Vide. La nouvelle campagne commence le jour où il faut remplacer le gardien, ou réparer la lune.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La dernière scène de la campagne">
        <p>
          La campagne finit là où elle a commencé, dans les cachots de Fort Brisegrès, bien des années plus tard. On a reconstruit la prison. Une jeune prisonnière y passe sa première nuit, et un vieux gardien lui parle de ceux qui étaient là avant elle.
        </p>
        <p>
          Avant de lire, remplacez les crochets par les noms de vos personnages. Si le groupe a sauvé Quintus, le jeune soldat coincé sous une poutre au premier scénario, le vieux gardien, c’est lui, et c’est pour ça qu’il boite. Glissez alors son nom dans le texte.
        </p>
        <p>
          Il y a trois textes à lire lentement, l’un après l’autre : le début, la réponse qui correspond au choix du groupe, puis la fin. Voici le début.
        </p>
        <ALire>
          <p>
            Il fait nuit, et il pleut sur Fort Brisegrès. On a reconstruit les murs, mais en bas, dans les cachots, les vieilles pierres sont restées noires. Une jeune femme est assise sur sa paillasse, les genoux sous le menton. Elle n’a rien mangé. Dans l’escalier, elle entend un pas lourd, puis un pas qui traîne.
          </p>
          <p>
            Un vieux gardien descend avec une torche et du pain. Il s’arrête devant sa grille. « Ici, c’était la cellule de [nom]. Et en face, il y avait [nom]. Ils sont partis une nuit, et ils sont allés jusqu’à la lune. Mangez. »
          </p>
        </ALire>

        <BookHeading>La réponse si le Pylône est détruit</BookHeading>
        <ALire>
          <p>« C’est eux qui l’ont fendue ? »</p>
          <p>
            « C’est eux. Un colosse écrasait tout, et ils l’ont arrêté comme ils ont pu. Mon frère habitait un port. Il ne leur a jamais pardonné. » Le vieux passe le pain entre les barreaux. « Moi, le colosse venait vers chez moi. »
          </p>
        </ALire>

        <BookHeading>La réponse s’il y a un gardien sur la lune</BookHeading>
        <ALire>
          <p>« C’est vrai, alors, le point bleu ? Il y a quelqu’un ? »</p>
          <p>
            « Il y a toujours quelqu’un. Le premier, c’était [nom du gardien de la lune]. De là-haut, il paraît qu’on nous voit. »
          </p>
          <p>
            Dans les cachots, il n’y a pas de fenêtre. La jeune femme lève quand même la tête vers le plafond, et elle fait un petit signe de la main.
          </p>
        </ALire>

        <BookHeading>La fin</BookHeading>
        <p>Dans les deux cas, terminez par ce texte.</p>
        <ALire>
          <p>
            Le vieux remonte. D’habitude, il emporte la torche. Cette nuit, il l’accroche au bout du couloir et il la laisse brûler. Son pas lourd et son pas qui traîne s’éloignent dans l’escalier, et on n’entend plus que la pluie.
          </p>
          <p>
            La jeune femme rompt son pain. En face, dans la cellule qu’elle croyait vide, quelque chose bouge. Deux mains viennent se poser sur la grille.
          </p>
          <p>Elle s’approche de la sienne et tend la moitié du pain. « Vous vous appelez comment ? »</p>
        </ALire>
        <p>Laissez passer un moment. Votre campagne est terminée.</p>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Cette fin remplace toutes les scènes d’après le retour. Lisez-la seulement si le monde des personnages a disparu, parce que le groupe n’a rien décidé avant l’aube, qu’il a donné le siège à Vaelion ou qu’il a voulu choisir une autre histoire du monde.
        </p>
        <p>
          Dans ce nouveau monde, il n’y a jamais eu de Fort Brisegrès, et les personnages ne se sont jamais rencontrés. Un seul d’entre eux se souvient encore un peu de l’ancien monde. Choisissez lequel en secret, et ne dites pas son nom en lisant.
        </p>
        <ALire>
          <p>
            Il pleut sur un col de montagne où personne n’a jamais bâti de fort. Quelqu’un s’est abrité sous un rocher et n’arrive pas à dormir. Il se rappelle un couloir, une torche, deux mains posées sur une grille en face de la sienne. Au village, en bas, il en a parlé une fois, et on lui a demandé s’il avait de la fièvre.
          </p>
          <p>
            Des pas montent sur le sentier. Quelqu’un glisse dans la boue et jure tout haut. Celui qui était sous le rocher connaît cette voix. Il se lève.
          </p>
        </ALire>
        <p>
          Si un joueur demande qui était sous le rocher, dites-le-lui. Si un autre dit que c’est son personnage qui montait le sentier, il a raison. Arrêtez-vous là.
        </p>
      </BookSection>

      <BookSection title="Toutes les fins en résumé">
        <p>
          Relisez ce tableau pendant la pause. Il vous rappelle ce que le choix du groupe a changé, et dans quelle partie de cette page ça se joue.
        </p>
        <p>
          Si vous voulez rejouer un jour avec les mêmes personnages, chacun gagne +1 dans une compétence dont il s’est servi ce soir, et encore +1 pour la fin de l’acte.
        </p>
        <Bilan
          titre="Ce que les joueurs ont choisi et ce que ça change"
          lignes={[
            { fait: 'Le Pylône est détruit.', change: 'Le géant ne reviendra jamais. Les lunes sont déréglées, des ports sont noyés et la magie coûte le double pendant des années.', quand: 'Un an plus tard' },
            { fait: 'Quelqu’un est resté dans le siège.', change: 'Le géant reste en morceaux tant qu’il y a un gardien. Il faudra remplacer cette personne avant sa mort, et la protéger de ceux qui voudraient sa place.', quand: 'Un an plus tard' },
            { fait: 'Le groupe a promis de venir remplacer le gardien.', change: 'Il doit garder un navire en état de voler. Le gardien l’attend, et de là-haut, il voit si le chantier avance.', quand: 'La visite au gardien' },
            { fait: 'Le groupe a gagné quelques jours avant de détruire le Pylône.', change: 'Les ports étaient vides quand la mer est montée. Les lunes et la magie ont souffert quand même. La personne qui s’était assise a perdu son ancre, ou toute sa mémoire si c’est un allié.', quand: 'Un an plus tard' },
            { fait: 'Vaelion a pris le siège, ou le monde a changé d’histoire, ou le groupe n’a rien décidé avant l’aube.', change: 'Le monde des personnages a disparu. On ne joue pas ce qui se passe un an plus tard.', quand: 'Un rocher sous la pluie' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
