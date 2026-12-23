import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Intrigues à la Tour d’Or Blanc' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire. Ils ont dans leurs sacs les plans d’un
          navire volant, et ils veulent aller sur Masser, la grande lune rouge, avant le Thalmor, le parti qui gouverne les Hauts-Elfes. Il leur manque l’argent, les ouvriers et un endroit où construire.
        </p>
        <p>
          Cinq puissants proposent de les aider. Le groupe a deux jours pour les rencontrer. Le matin suivant, le Conseil des Anciens, qui dirige l’Empire, doit voter la confiscation de ses trouvailles. D’ici là, il lui faut un protecteur.
        </p>
        <p>
          Chaque allié apporte son aide et réclame une promesse, mais ces promesses se contredisent. Attendez-vous à beaucoup discuter ce soir. Il y a aussi un espion à démasquer et une expérience de magie qui peut très mal finir.
        </p>
      </BookSection>

      <BookSection title="Un secret connu de tout le palais">
        <p>
          À la fin du scénario 7, le contact du groupe lui a conseillé de venir ici. Deux écoles de mages savent lire les plans des Dwemers, le Synode et le Collège des Murmures, et elles sont toutes les deux à la capitale. Le voyage a pris trois semaines, et l’automne est déjà bien avancé.
        </p>
        <p>
          Entre-temps, le contact a écrit aux mages pour annoncer la visite. Il voulait rendre service. Mais au palais, on ouvre le courrier des mages, et tout le monde a su que des inconnus arrivaient avec les plans d’un navire volant.
        </p>
        <p>
          Personne ne sait ce que le Thalmor va chercher sur Masser. Mais il a massacré un fort entier pour garder son secret, et il a envoyé des bergers mourir dans une ruine pour trouver la route. Aucun des cinq puissants ne veut le laisser arriver seul là-haut.
        </p>
      </BookSection>

      <BookSection title="Les preuves au fond du sac">
        <p>
          Avant de commencer, demandez aux joueurs ce qu’ils ont gardé des deux premiers actes : la tablette de métal avec les plans du navire et la route de Masser, le petit fragment de cristal bleu, le journal des ingénieurs dwemers, les lettres volées. Montré à la bonne personne, chaque objet aide à la convaincre. L’encadré de chaque puissant vous dit lesquels.
        </p>
        <p>
          À la porte de la ville, une lettre les attend. Elle vient de <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou{' '}
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, leur contact de l’acte II, qui s’excuse. « On a lu mon courrier et j’en
          suis malade. On va vous offrir des fortunes et vous mettre une plume dans la main. Voyez tout le monde avant de
          signer. »
        </p>
        <Autrement titre="Selon ce qui s’est passé au scénario 4">
          <p>
            Si le contact a été arrêté, la lettre vient de la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj>. Si Celinne avait recopié le dossier d’Ammar et que le Thalmor n’a pas trouvé son double, il est dans l’enveloppe. Il vaut l’original.
          </p>
        </Autrement>
        <Autrement titre="S’il manque la tablette ou le fragment">
          <p>
            Le groupe a toujours le journal des ingénieurs dwemers, et ça suffit pour être reçu partout. Si le fragment est perdu, un douanier raconte au palais qu’il a vu passer un convoi du Thalmor avec un petit cristal bleu, sur la route d’Anvil. Le groupe pourra le reprendre là-bas, au scénario 9.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Au pied de la Tour d’Or Blanc">
        <ALire>
          <p>
            Vous voyez la tour depuis hier. Elle est si haute que les nuages cachent son sommet. Vous traversez le pont, coincés entre une charrette de choux et une famille qui se dispute. À la porte, un garde sort une feuille de sa
            manche, vous regarde l’un après l’autre et vous fait signe d’entrer. Il n’a pas demandé vos noms.
          </p>
          <p>
            Un homme en uniforme gris attend au pied d’une colonne. Il vous compte à voix basse, puis il recompte.
          </p>
        </ALire>
        <p>
          « Bonjour. Vous avez fait bonne route ? Je suis désolé de vous tomber dessus comme ça. » Il tend une enveloppe. « C’est
          une convocation. Vous avez une heure pour poser vos bagages. Moi, je prendrais un bain. »
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> est le secrétaire d’une générale de la Légion, l’armée de l’Empire. Le papier accuse le groupe de détenir des « reliques illégales ». Caeso, lui, a surtout envie d’entendre leur histoire.
        </p>
        <p>
          Derrière eux, une femme élégante aux gants fins s’est arrêtée devant un étalage. C’est une espionne du Thalmor, et elle les suit depuis la porte. N’en dites rien tant que personne ne se retourne.
        </p>
        <Choix
          titre="Une heure de liberté"
          options={[
            {
              quoi: 'Suivre Caeso tout de suite',
              suite: 'Caeso y voit une marque de confiance. +2 au premier jet qu’ils feront devant lui.'
            },
            {
              quoi: 'Cacher leurs trouvailles',
              suite: 'Au sud-ouest de la ville, une petite porte et un escalier mènent au Front de mer, le quartier des quais. On y loue des caves à la semaine sans poser de questions.'
            },
            {
              quoi: 'Se retourner en chemin',
              test: 'Perception DD 13',
              suite: 'Ils remarquent la femme aux gants fins. Ils peuvent la semer dans les ruelles, ou la suivre à leur tour. Dans ce cas, ils voient un petit employé du palais lui remettre une enveloppe, le soir, à la sortie des bureaux.',
              rate: 'ils ne voient rien. Dites que la rue a l’air tranquille.'
            }
          ]}
        />
        <RuleBox title="La nuit de l’espionne" label="Pour le MJ">
          <p>
            Si personne ne l’a semée, elle fouille leur cave, ou leur chambre d’auberge, dans la nuit qui sépare les deux jours de visites. Elle recopie tout et rien ne manque au matin. Son chef, l’espion Vaelor, veut laisser le groupe construire son navire et le suivre jusqu’au chantier.
          </p>
          <p>
            Avec une copie de la tablette, le Thalmor connaît la route de Masser. Notez-le pour le scénario 14.
          </p>
        </RuleBox>

        <BookHeading>La dette de S’rifa</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite de Fort Brisegrès, a peut-être aidé le groupe à l’acte I en échange d’un service. Elle vient le réclamer. Elle attend les personnages assise sur une caisse devant les caves, ou le soir devant l’auberge. S’ils ne lui doivent rien, sautez la scène.
        </p>
        <p>
          « Il existe une feuille avec le nom de S’rifa dessus. Tant qu’elle existe, n’importe quel soldat peut remettre S’rifa en
          cage. Elle est chez le monsieur poli, en gris. Vous allez dans son bureau, vous trouvez la feuille, vous la brûlez. Et
          après, on est quittes. »
        </p>
        <Autrement titre="S’ils l’envoient promener">
          <p>
            S’rifa se rembourse toute seule. Elle vend l’adresse de leur cave, ou celle de leur auberge, à une dame aux gants fins. Elle ignore que cette dame travaille pour le Thalmor.
          </p>
        </Autrement>

        <BookHeading>Trois questions dans l’antichambre</BookHeading>
        <p>
          Caeso les reçoit au palais, dans son petit bureau du rez-de-chaussée. Il les fait entrer un par un. Faites pareil à votre table : prenez chaque joueur à part une minute et posez les mêmes questions à tous. Où avez-vous
          trouvé ces objets ? Qui est au courant ? Qui vous a suivis jusqu’ici ?
        </p>
        <p>
          Un gros dossier est posé devant lui, avec « Fort Brisegrès » écrit dessus. Sur leur page, on lit « évadé ». Si la sergente Dalia a menti pour eux au scénario 1, on lit « mort dans l’incendie ».
        </p>
        <p>
          « J’ai lu votre page. » Il glisse le dossier sous une pile. « Je n’en parlerai pas. Mais aidez-moi un peu, s’il vous
          plaît. La légate lit tout ce que je note, et je préfère qu’elle apprenne les choses par moi que par un garde. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Caeso leur fait confiance. Le soir, il vient leur avouer ce qui l’empêche de dormir. Quelqu’un vend des renseignements au Thalmor dans ces bureaux, et il n’ose plus en parler à personne.'
            },
            {
              quoi: 'Mentir tous ensemble',
              test: 'Discours DD 12, jet de groupe',
              suite: 'Il note leur version et les conduit chez la légate.',
              rate: 'il pose sa plume, les remercie et prévient sa légate. Si elle devient leur alliée, elle demandera deux rapports par semaine au lieu d’un.'
            },
            {
              quoi: 'Prendre la feuille de S’rifa',
              test: 'Vol à la tire DD 13',
              suite: 'Elle disparaît dans une manche et la dette est payée. On peut aussi la demander : Caeso la donne à ceux qui ont été francs avec lui.',
              rate: 'il retient la main du voleur, très gêné pour lui. Il donne quand même la feuille si on lui explique à qui elle sert. -2 au prochain jet devant lui.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Querelle dans la salle des Sceaux">
        <p>
          À côté de son bureau, un escalier descend sous la tour. Caeso y emmène le groupe, jusqu’à une pièce ronde et sans fenêtre. On y
          range les cachets de l’Empire. Deux personnes s’y disputent.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> est debout, en cuirasse, les cheveux gris coupés court. Le{' '}
          <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> a pris la seule bonne chaise. Il a soixante-dix
          ans, des joues roses et un sourire de grand-père. C’est lui qui a demandé la confiscation.
        </p>
        <p>« Ceux qui vous suivent, dit Serena, ils sont à combien de jours ? »</p>
        <p>
          « Laissez-les s’asseoir, dit Daro. J’aimerais surtout savoir à qui ils ont montré ces plans. Quand on les aura mis sous clé, je ne voudrais pas en retrouver des copies au marché. »
        </p>
        <p>
          « On ne met rien sous clé avant le vote, conseiller. » Elle se tourne vers le groupe. « Je vous ai obtenu deux jours,
          demain et après-demain. Le matin d’après, le Conseil décide. Si quelqu’un de puissant vous protège, il n’osera pas vous toucher. Trouvez ce quelqu’un. »
        </p>
        <p>
          Devant les plans, les deux rivaux oublient de se disputer. Ils savent que le Thalmor construit quelque chose d’énorme à Alinor, la capitale des Hauts-Elfes. « J’ignore ce qu’ils vont chercher sur cette lune, dit Serena. Mais ils ont tué pour en connaître le chemin, et je veux que quelqu’un y soit avant eux. »
        </p>
        <Autrement titre="Si le groupe a la liste d’achats du scénario 1">
          <p>
            On y lit des commandes d’articulations en laiton, larges comme des roues de chariot. Aucun navire n’a besoin de ça. Le Thalmor prépare donc deux choses à la fois. Daro reconnaît la feuille et regarde ailleurs.
          </p>
        </Autrement>

        <BookHeading>Un navire sans cœur</BookHeading>
        <p>
          Serena demande qu’on lise à voix haute la page du journal sur le départ du navire. On y apprend qu’il faut deux pierres d’éthérium, le cristal bleu des Dwemers.
        </p>
        <p>
          La petite, grosse comme un pouce, s’appelle la clé. C’est le fragment de l’Airain creux. Elle ouvre une machine qui se trouve sur Masser, mais le journal ne dit pas laquelle.
        </p>
        <p>
          La grosse s’appelle le cœur. On la place au milieu du navire et elle le fait voler. Celle-là, personne ne l’a. Caeso promet d’en chercher la trace dans les registres des douanes, quitte à y passer ses nuits.
        </p>
      </BookSection>

      <BookSection title="Cinq portes dans la ville blanche">
        <p>
          Le lendemain matin, le groupe trouve trois invitations glissées sous sa porte, à l’auberge. Elles viennent d’une savante du Synode, d’un envoyé de Morrowind et de quelqu’un qui n’a pas signé. Serena et Daro l’attendent aussi. Les joueurs vont où ils veulent.
        </p>
        <RuleBox title="Quatre demi-journées avant le vote" label="Règle">
          <p>
            Dessinez quatre cases devant les joueurs, deux matins et deux après-midi. Chaque visite en coche une. Comme il y a cinq portes, il faudra renoncer à quelqu’un ou se séparer.
          </p>
          <p>
            <strong>Conclure.</strong> À la fin d’une visite, demandez un jet de Discours DD 13. S’il réussit, le puissant signe aux conditions de son encadré.
          </p>
          <p>
            <strong>Rater.</strong> Même si le jet est raté de peu, le puissant signe avec une condition de plus : un surveillant au chantier, une date limite ou un service. Il la rappellera au scénario 10. Si le groupe refuse alors de la tenir, il perdra son aide et cochera une case de l’horloge du chantier.
          </p>
          <p>
            <strong>Prouver.</strong> +2 au jet par preuve montrée ou par service rendu, +4 au maximum. L’encadré dit ce qui compte pour chacun.
          </p>
          <p>
            <strong>Fâcher.</strong> Chacun a une chose qu’il ne pardonne pas. Si le groupe la fait, l’accord est rompu et l’aide disparaît.
          </p>
        </RuleBox>

        <BookHeading>La légate au milieu des chevaux</BookHeading>
        <p>
          Serena reçoit dans la cour des écuries, au sud du palais. Une patrouille va partir, et elle parle en vérifiant les sangles.
        </p>
        <p>
          Pendant la Grande Guerre, il y a une soixantaine d’années, les Hauts-Elfes ont pris une ville que tout le monde croyait imprenable. Son père était sur les remparts. Elle a grandi avec cette histoire et elle est sûre qu’ils vont recommencer.
        </p>
        <p>
          « J’ai un fort vide au pied des monts Jerall. Le toit est à refaire, les murs sont bons. Il est à vous. Je veux un rapport par semaine. »
        </p>
        <p>« Et les semaines où il ne se passe rien ? » demandera un joueur.</p>
        <p>
          « Vous écrivez qu’il ne s’est rien passé. Sans courrier, j’envoie une patrouille voir si vous êtes morts. » Elle tire sur une
          sangle. « L’envoyé de Morrowind, Vedran Relas, va vous demander une copie du journal. Il est très poli. Si elle passe la frontière, je viens vous
          arrêter moi-même, et je serai polie aussi. »
        </p>
        <RuleBox title="Le marché de Serena" label="Pour conclure">
          <p>
            <strong>Elle veut</strong> un rapport par semaine, remis à Caeso.
          </p>
          <p>
            <strong>Elle donne</strong> un sauf-conduit, une escorte et le fort des monts Jerall.
          </p>
          <p>
            <strong>Elle se fâche</strong> si une copie des plans ou du journal part à l’étranger.
          </p>
          <p>
            <strong>+2</strong> pour une feuille du dossier du scénario 1, pour l’ordre signé V. S. pris au capitaine Cassian au
            scénario 7, pour la lettre de Daro, ou pour le hameau débarrassé de ses pillards au scénario 5.
          </p>
        </RuleBox>
        <Choix
          titre="Ce que Serena aimerait savoir"
          options={[
            {
              quoi: 'Raconter l’attaque de Fort Brisegrès',
              suite: 'On lui avait parlé d’un simple incendie, et le capitaine Varo est aux arrêts pour avoir perdu son fort. Elle écoute jusqu’au bout, sans un mot. Le soir même, elle fait libérer Varo.'
            },
            {
              quoi: 'Montrer la lettre signée de Daro',
              suite: 'Elle la lit deux fois. « Il était assis à côté de moi, l’autre soir. Il m’a écoutée vous parler du Thalmor, et il ne m’a pas dit qu’il avait enfermé un témoin. » Elle selle son cheval elle-même et part au galop.'
            }
          ]}
        />

        <BookHeading>Des poires chez le conseiller Daro</BookHeading>
        <p>
          Daro invite le groupe à finir un plat de poires dans son cabinet, au premier étage du palais. Il était enfant à la fin de la Grande Guerre, et il a vu la foule brûler un quartier de la capitale. Il ferait à
          peu près n’importe quoi pour ne pas revoir ça.
        </p>
        <p>
          « Prenez, elles viennent de chez ma sœur. Je peux faire annuler ce vote. Je peux vous trouver de l’or, et un vieil
          arsenal contre le rempart nord. En échange, vous me confiez la tablette. L’original, dans un coffre. Vous gardez une
          copie, naturellement. »
        </p>
        <p>
          Il pousse le plat. « Et vous êtes discrets. Le jour où j’entends votre histoire au marché, je dis que vous mentez. Les
          gens me croient, vous savez. C’est mon visage. »
        </p>
        <RuleBox title="Le marché de Daro" label="Pour conclure">
          <p>
            <strong>Il veut</strong> l’original de la tablette, ou celui du journal si la tablette est perdue.
          </p>
          <p>
            <strong>Il donne</strong> l’annulation du vote, de l’or, les archives du Conseil et le vieil arsenal en ville.
          </p>
          <p>
            <strong>Il se fâche</strong> si l’affaire devient publique avant le départ du navire.
          </p>
          <p>
            <strong>+2</strong> pour la tablette, pour la lettre trouvée chez Varo, ou pour le berger ramené vivant de l’Airain
            creux. On lui a raconté cette histoire et il l’adore.
          </p>
        </RuleBox>
        <Choix
          titre="La lettre qui le gêne"
          options={[
            {
              quoi: 'Lui montrer la lettre en privé',
              suite: 'Il pose la main dessus et ne la retire plus. Cette lettre prouve qu’il a fait cacher un témoin. Si le groupe la lit sur une place publique, l’accord est rompu.'
            },
            {
              quoi: 'Lui parler d’Ammar, le prisonnier de Fort Brisegrès',
              suite: 'Il ne ment pas. « Oui, je l’ai fait enfermer. C’était un homme en prison ou une guerre. J’ai mal dormi et j’ai signé. Est-ce qu’il est vivant ? » Il avoue aussi qu’il a inventé l’histoire de l’incendie. Après l’attaque, il a envoyé un homme se renseigner sur les prisonniers du fort. La description que le garde de la porte cachait dans sa manche vient de là. Il s’excuse et reprend une poire.'
            }
          ]}
        />

        <BookHeading>La savante aux mains brûlées</BookHeading>
        <p>
          On repère l’atelier du Synode à sa haute cheminée, dans le quartier est. La{' '}
          <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> a une soixantaine d’années, un bonnet de travers et de
          petites brûlures plein les bras. Elle étudie l’éthérium depuis quarante ans et n’en a jamais eu plus d’un grain.
        </p>
        <p>
          « Vous l’avez transporté dans quoi ? Dans un sac ? Un sac en toile ? Asseyez-vous là. Non, pas là, c’est mouillé. » Elle
          déplace le tabouret. « Je veux le voir réagir une fois dans ma cuve. Une seule. Après, je vous donne mes artificiers. »
        </p>
        <p>
          Le groupe commandera sur le chantier, mais tout le monde suivra les règles de Calara, même les pages ennuyeuses. Elle les a écrites après un accident qui a tué ses deux apprentis. Elle en parle en rangeant un outil déjà rangé.
        </p>
        <p>
          « Et personne du Collège des Murmures. Ils volent nos travaux et ils ne préviennent pas quand ça explose. Si j’en vois un près de mes ouvriers, je rappelle tout le monde le jour même. »
        </p>
        <RuleBox title="Le marché de Calara" label="Pour conclure">
          <p>
            <strong>Elle veut</strong> un essai sur le fragment, tout de suite, et qu’on suive ses règles au chantier.
          </p>
          <p>
            <strong>Elle donne</strong> ses artificiers et une vieille tour sur le lac Rumare.
          </p>
          <p>
            <strong>Elle se fâche</strong> si quelqu’un du Collège des Murmures s’approche de son atelier ou de ses ouvriers.
          </p>
          <p>
            <strong>+2</strong> pour le fragment, ou pour un personnage qui a compris les plans au scénario 6 et sait les lui
            expliquer.
          </p>
        </RuleBox>

        <BookHeading>Le chant du cristal bleu</BookHeading>
        <p>
          L’essai se fait pendant la visite et ne coûte pas de case en plus. Calara pose le fragment au fond d’une cuve de verre,
          entre des tiges de cuivre. Elle remet ses gants, vérifie ceux de l’apprenti et lance son sort.
        </p>
        <ALire>
          <p>
            D’abord, il ne se passe rien. Puis le bord de la cuve se met à vibrer, sur une note si basse que vous la sentez dans vos dents. La note monte. Sur les étagères, les outils chantent avec elle.
          </p>
          <p>
            L’apprenti recule en regardant le sol. Deux lampes brûlent derrière la cuve, et vos ombres devraient s’allonger vers
            la porte. Elles sont toutes tournées vers la pierre.
          </p>
        </ALire>
        <p>« Il faut que quelqu’un tienne cette note avec moi, dit Calara. Vite, s’il vous plaît. »</p>
        <Choix
          options={[
            {
              quoi: 'Tenir la note',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Calara prend ses mesures et félicite le groupe devant tout l’atelier. Elle est prête à négocier.',
              rate: 'la cuve éclate et chacun reçoit 1d6 dégâts. Calara ramasse le cristal en souriant, elle a vu ce qu’elle voulait voir. Elle négocie quand même.'
            },
            {
              quoi: 'Étouffer la note en douce',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Calara croit le cristal faible et veut bien négocier. Elle construira des protections trop légères, et tout le monde s’en apercevra au scénario 11, le jour du dernier essai du navire.',
              rate: 'la cuve éclate, 1d6 dégâts pour tout le monde, et Calara a tout de même vu ce que le cristal sait faire.'
            },
            {
              quoi: 'Refuser l’essai',
              suite: 'Elle les raccompagne poliment. Sans essai, elle ne signe rien.'
            }
          ]}
        />
        <Autrement titre="Si la cuve éclate">
          <p>
            Toutes les vitres du quartier ont tremblé et les voisins posent des questions. Daro déteste qu’on parle de l’affaire, mais il ferme les yeux pour cette fois.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a plus le fragment">
          <p>Calara sort son unique grain d’éthérium d’une boîte fermée à double tour. La scène se joue de la même façon.</p>
        </Autrement>

        <BookHeading>La marchande de poisson du Front de mer</BookHeading>
        <p>
          L’invitation sans signature donne rendez-vous dans une gargote face aux quais. Au fond, une petite femme brune aux mains
          gercées commande pour tout le monde. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est espionne au Collège
          des Murmures. Ses chefs jurent qu’elle n’existe pas.
        </p>
        <p>
          « Mange, sinon on va nous regarder. Chez la légate, quelqu’un vend la liste des visiteurs au Thalmor. Des gens passent la voir, et puis on ne les revoit plus. » Elle sort un papier de sous l’assiette. « Ça, c’est un faux rendez-vous. Tu le poses sur le bureau de Caeso, et moi, je regarde qui vient. »
        </p>
        <p>« Et si on prévenait Caeso ? » demandera un joueur.</p>
        <p>
          « Si c’est lui le traître, on est mal. Je ne crois pas, mais je me suis déjà trompée. » Elle pousse le pain vers son voisin. « Autre chose.
          Tu n’écris mon nom nulle part. Un jour, quelqu’un m’a remerciée dans une lettre. Le Thalmor l’a lue, et l’ami qui me logeait en est mort. »
        </p>
        <RuleBox title="Le marché de Silene" label="Pour conclure">
          <p>
            <strong>Elle veut</strong> qu’on pose sa fausse note chez Caeso.
          </p>
          <p>
            <strong>Elle donne</strong> de faux papiers, des caches et une ancienne prison creusée dans la falaise, au-dessus du
            lac. C’est humide et personne n’y va.
          </p>
          <p>
            <strong>Elle se fâche</strong> si son nom est écrit quelque part, même dans un rapport à Serena.
          </p>
          <p>
            <strong>+2</strong> pour une feuille du dossier, pour l’ordre signé V. S., ou pour la voleuse Kesta Rook, cachée ou
            retournée contre le Thalmor au scénario 5.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Poser la note en cachette',
              suite: 'Il suffit d’un prétexte pour passer au bureau, sans jet et sans cocher de case. Caeso leur sert un thé pendant qu’ils tendent un piège dans son dos.'
            },
            {
              quoi: 'Mettre Caeso dans le secret',
              suite: 'Il pose la note lui-même, bien en vue. Le piège marche aussi bien. Silene boude un peu qu’on ait décidé sans elle.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il n’y aura pas d’accord avec elle. Silene finit son repas, puis celui de son voisin, et ne leur en veut pas.'
            }
          ]}
        />
        <Autrement titre="Si l’espionne du Thalmor a repéré leur cave">
          <p>
            Silene les prévient qu’une dame aux gants fins a posé des questions sur les locataires. Si on est encore le premier jour, ils ont le temps de déménager, pour 1 case.
          </p>
        </Autrement>

        <BookHeading>Un géant dans la brume de Rimmen</BookHeading>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> loge dans le quartier des délégations, un peu au nord de la
          porte. C’est un grand Elfe noir à la joue brûlée. Il trouve la ville glaciale et garde son manteau même à l’intérieur. Il représente la maison Redoran, une grande famille de Morrowind. Les Dwemers vivaient dans son pays, et il aimerait bien qu’on s’en souvienne.
        </p>
        <p>
          Si le groupe lui parle de la liste d’achats du Thalmor, il se lève, ferme la porte et se rassoit. « Chez moi, j’ai vu
          des pièces de cette forme sur de vieilles machines. En plus petit. Ce sont des genoux et des coudes. »
        </p>
        <p>
          « Il y a autre chose. Près de Rimmen, à la frontière du sud, une patrouille a vu un bras de métal sortir de la brume. Il
          était plus haut qu’un clocher. Au matin, l’herbe n’était même pas couchée. On me l’a raconté hier et je n’ai pas dormi. »
        </p>
        <p>
          Il pense au Numidium, un géant de métal des vieilles légendes, et il a raison. Mais il veut d’abord écrire aux anciens de sa maison, et il refuse d’en dire plus. Gardez ce nom pour vous jusqu’au scénario 10.
        </p>
        <Autrement titre="Si le Thalmor a reçu la caisse ou le coffret au scénario 5">
          <p>
            Vedran a vu passer la livraison dans une liste. Il demande au groupe, sans hausser la voix, s’il savait ce qu’il
            laissait partir.
          </p>
        </Autrement>
        <RuleBox title="Le marché de Vedran" label="Pour conclure">
          <p>
            <strong>Il veut</strong> une copie complète du journal dwemer pour ses anciens. C’est sa dernière chance de leur
            rapporter quelque chose, et il l’avoue si on lui demande pourquoi il insiste.
          </p>
          <p>
            <strong>Il donne</strong> des connaisseurs des Dwemers, des passeurs et un comptoir fortifié près de Cheydinhal, dans l’est.
          </p>
          <p>
            <strong>Il se fâche</strong> s’il manque une page. Ses anciens vérifient tout.
          </p>
          <p>
            <strong>+2</strong> pour le journal original, posé sur la table et ouvert devant lui.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Donner la copie complète',
              suite: 'Il la prend à deux mains et remercie chacun par son nom. Mais les douaniers de Serena fouillent les bagages à la frontière. Si la légate n’a pas donné son accord, elle apprendra tout.'
            },
            {
              quoi: 'Retirer quelques pages',
              test: 'Savoir (Dwemers) ou Illusion DD 15',
              suite: 'Il ne voit rien ce soir. Il découvrira le trou au scénario 10.',
              rate: 'il tourne les pages, s’arrête et demande où est la suite. L’accord tombe, sauf si le groupe avoue pourquoi il a enlevé des pages.'
            }
          ]}
        />

        <BookHeading>Deux ennemis à la même table</BookHeading>
        <p>
          Après deux ou trois visites, les joueurs font la grimace. Vedran veut emporter une copie que Serena interdit de sortir du pays, et Calara ne supporte pas les gens de Silene. On peut choisir un camp. C’est honnête, mais ça fait un allié de moins.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui aux deux',
              suite: 'Les deux accords tiennent jusqu’au jour où l’un des rivaux apprend ce qu’on a promis à l’autre. Le Bilan vous dit quand.'
            },
            {
              quoi: 'Réunir les deux rivaux',
              test: 'Discours DD 13',
              prix: '1 case',
              suite: 'Laissez-les se disputer, puis demandez aux joueurs ce qu’ils proposent. Vedran pourrait lire le journal au chantier, sous les yeux de Caeso. Silene pourrait surveiller les environs, loin de l’atelier. Un seul jet, et les deux signent.',
              rate: 'ils sortent par deux portes différentes. Il faudra choisir.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le greffier qui vendait des noms">
        <p>
          Caeso et Silene ont raison, quelqu’un vend des noms au palais. Cette enquête est facultative, et une seule des pistes suffit pour trouver le coupable.
        </p>
        <p>
          Si le groupe a posé la note de Silene, trois hommes du Thalmor viennent au faux rendez-vous le soir même. Or, à part Caeso, un seul homme a la clé de son bureau. Si on a suivi la femme aux gants fins, c’est ce même homme qui lui a remis l’enveloppe.
        </p>
        <p>
          On peut aussi comparer des écritures avec Caeso, pour 1 case.
        </p>
        <p>
          Le coupable s’appelle Tullus Adrio, c’est le greffier du bureau d’à côté. Il déjeune avec Caeso chaque semaine depuis des années. Son petit garçon a
          les poumons malades et les remèdes coûtent plus que son salaire. Quand il voit le groupe entrer avec les papiers, il
          s’assoit et repousse son encrier.
        </p>
        <p>« C’étaient juste des noms. On ne m’a jamais demandé que des noms. »</p>
        <p>« Qui ça, on ? » demande Caeso.</p>
        <p>
          « Un homme d’ici, très correct. Quand il ne peut pas venir, il envoie une dame avec des gants. Des fois, il me rend mes
          feuilles avec les fautes corrigées. Je me disais qu’un homme qui corrige les fautes ne pouvait pas être bien méchant. »
        </p>
        <p>
          Au début de l’été, Tullus a vendu le nom d’Ammar al-Rihad. Plus tard, il a aussi recopié l’ordre qui envoyait Ammar à Fort Brisegrès, et le Thalmor a su où frapper. Laissez les joueurs faire le lien et le lui
          apprendre.
        </p>
        <p>
          « Toute la garnison ? » Il regarde ses mains, puis la porte. « Et mon fils, qui va s’occuper de lui ? »
        </p>
        <Choix
          titre="Que faire de Tullus"
          options={[
            {
              quoi: 'Le livrer à Serena',
              suite: '+2 pour conclure un accord avec elle. Tullus reste en cellule jusqu’à la fin de la campagne, et son fils se retrouve seul.'
            },
            {
              quoi: 'Lui faire vendre de faux noms',
              suite: 'Il accepte tout de suite, pourvu qu’on protège son fils et qu’on paie les remèdes. Au scénario 11, l’espion Vaelor enverra des soldats au mauvais endroit.'
            }
          ]}
        />
        <p>
          Écrivez mot pour mot ce que les joueurs promettent pour l’enfant. Ils le reverront à la fin de la campagne.
        </p>
        <RuleBox title="L’homme qui corrigeait les fautes" label="Pour le MJ">
          <p>
            L’acheteur s’appelle Lucan Meroval. Il travaille pour l’espion Vaelor et disparaît dès qu’on le cherche. Les joueurs
            le croiseront au scénario 11, embauché sur leur propre chantier. Sa manie de corriger les fautes le trahira.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La nuit des promesses">
        <p>
          Les quatre cases sont cochées. Le groupe se retrouve à l’auberge, et le Conseil vote demain. Lisez à voix haute tout ce que les joueurs ont promis depuis deux jours, puis taisez-vous et laissez-les se disputer.
        </p>
        <p>
          Ils choisissent un allié principal, et son bâtiment devient leur chantier. Les autres accords tiennent aussi.
        </p>
        <Autrement titre="S’ils veulent Serena ou Daro sans être allés les voir">
          <p>Caeso leur porte la demande du groupe dans la nuit. Le jet de Discours se fait sans aucun bonus.</p>
        </Autrement>
        <RuleBox title="Seuls contre tous dans la mine noyée" label="S’ils refusent tout le monde">
          <p>
            Demandez aux joueurs lequel des cinq ils ont préféré. Celui-là vient les réveiller au milieu de la nuit et les prévient que le Conseil va voter la confiscation. Il les fait sortir par le Front de mer avec toutes leurs affaires.
          </p>
          <p>
            <strong>Leur chantier</strong> sera une vieille mine à moitié inondée, à une journée de la ville.
          </p>
          <p>
            <strong>Leur allié secret</strong> les aide dans le dos de son propre camp et ne réclame rien. Il ne donne pas
            l’avantage prévu au Bilan.
          </p>
          <p>
            <strong>Le prix.</strong> La Légion les recherche, sans grand zèle. Les outils manqueront et le navire partira avec
            une avarie, à noter pour le scénario 11.
          </p>
        </RuleBox>

        <BookHeading>Le matin du vote</BookHeading>
        <p>
          Si le groupe a un allié, le vote n’a pas lieu.
        </p>
        <p>
          Avec Daro, la séance est annulée et personne ne demande pourquoi. Avec Serena, Calara ou Vedran,
          le Conseil n’a pas envie de se fâcher avec l’armée, les mages ou Morrowind, et il reporte la séance. Avec Silene, le dossier a
          disparu pendant la nuit, et vingt conseillers très dignes regardent sous les tables.
        </p>

        <BookHeading>Une caisse saisie au port d’Anvil</BookHeading>
        <p>
          Caeso rattrape le groupe dans l’escalier du palais. Il a les yeux rouges et une page de registre à la main.
        </p>
        <p>
          « Je crois que j’ai trouvé le cœur de votre navire. À Anvil, le mois dernier, la douane a saisi une caisse avec de faux papiers.
          Une pierre bleue, de la taille d’une tête, qui fait sonner tout le métal autour. Le douanier l’a enfermée dans l’entrepôt numéro 7. Les clous de son bureau vibraient et ça lui faisait peur. »
        </p>
        <p>
          Il a une autre bonne nouvelle. Depuis deux siècles, l’Empire garde dans un hangar du lac une carcasse dwemer que personne n’a su reconnaître. Elle ressemble beaucoup à leurs plans. Des artificiers iront vérifier, et le groupe a peut-être déjà sa coque.
        </p>
        <p>
          La mauvaise nouvelle, c’est que la caisse appartient au Thalmor. Il savait qu’on la lui avait prise à Anvil, et il cherchait dans quel entrepôt. Or la page du registre est passée la semaine dernière par le bureau du greffier Tullus, et il l’a recopiée. L’ennemi a donc le numéro, et Anvil est à huit jours de route.
        </p>
        <Autrement titre="Si le groupe a refusé tout le monde">
          <p>Caeso ne peut plus se montrer avec eux. L’allié secret apporte ces nouvelles à la mine. La lettre qui suit les attendait sur l’oreiller, la nuit de leur fuite.</p>
        </Autrement>

        <BookHeading>Une lettre sur l’oreiller</BookHeading>
        <p>
          Le groupe dort une dernière fois à l’auberge. Demandez aux joueurs qui prend quel lit. La porte était fermée à clé, et pourtant une enveloppe est posée sur un oreiller.
        </p>
        <p>« Nous vous avons vus entrer dans la ville. Nous vous verrons aussi en sortir. »</p>
        <p>
          C’est signé <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion du Thalmor qui les suit depuis l’acte II. Il ignore où sera leur chantier, et il espère que la peur les y fera courir tout droit. Laissez les joueurs inventer une ruse pour quitter la ville, et faites-la marcher.
        </p>
        <Autrement titre="Si l’espion Vaelor est mort à l’acte II">
          <p>
            Un autre espion a repris son nom et son travail.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier feu au bastion">
        <p>
          Avant de partir pour Anvil, le groupe passe déposer une copie des plans sur son chantier. Dans la suite de la campagne, on l’appelle le bastion. Ne comptez pas les jours de trajet.
        </p>
        <ALire>
          <p>
            La nuit tombe quand le chariot s’arrête devant une grande porte de bois. Il faut s’y mettre à trois pour la pousser.
            Derrière, vous trouvez une cour vide, de l’herbe entre les planches et des volets fermés. Une lampe brûle dans la
            cuisine. Quelqu’un a rentré du bois sec.
          </p>
          <p>
            Au fond, un escalier descend sous la terre. En bas, votre lampe n’éclaire pas le mur d’en face. Il y a une flaque et
            l’écho de vos pas. Vous allez construire ici un navire pour aller sur la lune.
          </p>
        </ALire>
        <p>
          Demandez aux joueurs de baptiser l’endroit et d’inventer chacun un détail, une odeur de cuisine ou une marche trop haute. Écrivez tout, ils vont vivre ici pendant tout l’acte III.
        </p>
        <RuleBox title="Le plan du bastion" label="Pour le MJ">
          <p>
            Quel que soit l’allié, gardez le même plan. C’est une cour carrée fermée par un mur, avec la porte au sud. La forge et l’écurie à gauche. La
            cuisine à droite, avec les chambres au-dessus. Au fond, la salle commune et les bureaux, contre une falaise ou un
            rempart.
          </p>
          <p>
            <strong>La cale sèche</strong> est une immense cave sous la cour. Au-dessus, le sol est en panneaux de bois qu’on
            écartera le jour du départ. Dans la mine, c’est la plus grande salle, une fois vidée de son eau.
          </p>
        </RuleBox>
        <p>
          Quand le feu a pris dans la cuisine, quelqu’un fait le point. Si l’allié principal est Serena ou Daro, Caeso est venu à sa place et c’est lui qui parle. Calara, Silene, Vedran ou l’allié secret viennent eux-mêmes et le disent à leur façon.
        </p>
        <p>
          « On reprend depuis le début, dit Caeso en tendant les mains vers le feu. Le Thalmor fabrique une machine énorme à
          Alinor, et on ne sait pas laquelle. Il veut aller sur Masser, et on ne sait pas pourquoi. Vous, vous avez les plans d’un
          navire. Depuis ce soir, vous avez aussi une cave. »
        </p>
        <p>
          « Il vous manque la pierre. Elle est à Anvil, entrepôt numéro 7, et vous n’êtes plus les seuls à le savoir. Laissez-nous
          les plans, on répare le toit et on commence. Vous, vous ramenez cette pierre. Sinon, on aura le plus beau bateau du
          monde au fond d’un trou. »
        </p>
        <p>
          Il leur donne le papier qui ouvrira l’entrepôt. L’allié principal l’a préparé : un sauf-conduit de Serena, un ordre
          scellé de Daro, une réquisition de Calara, une réclamation de Vedran au nom de Morrowind ou un faux magnifique de
          Silene.
        </p>
        <p>
          Depuis la saisie, la douane d’Anvil demande à la légate de confirmer chaque papier, et il faudra attendre quelques jours sur place. Un groupe sans allié n’a pas de papier et entrera en ville sous un faux nom.
        </p>
        <p>
          Laissez-les finir la soirée autour du feu. Le scénario 9 commence à Anvil, devant l’entrepôt fermé. La flotte des Hauts-Elfes est déjà en mer.
        </p>
      </BookSection>

      <BookSection title="Ce que la Cité impériale n’oubliera pas">
        <p>
          Cochez ce qui s’est passé à votre table et recopiez toutes les promesses, avec les conditions ajoutées après un jet raté. On viendra en demander des nouvelles jusqu’au scénario 15. Chaque personnage gagne aussi
          +1 dans une compétence qu’il a utilisée.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena est leur alliée.', change: 'Elle attend un rapport par semaine, ou deux si Caeso les a surpris à mentir. Sa signature donnera +2 pour convaincre Hestor Valens, le gardien d’un dépôt de la Légion.', quand: 'Scénarios 10 et 11' },
            { fait: 'Daro est leur allié.', change: 'Il garde l’original de la tablette ou du journal, et leur copie suffit pour travailler. Ses archives donneront +2 pour vérifier la route de Masser.', quand: 'Scénario 10' },
            { fait: 'Calara est leur alliée.', change: 'Ses mages relisent les signes de la coque. +2 au troisième jet contre le saboteur. Elle s’en va si un mage des Murmures approche de ses ouvriers.', quand: 'Scénario 11' },
            { fait: 'Silene est leur alliée.', change: 'Elle a décrit les gens de l’espion Vaelor. +2 pour les repérer sur la route du retour. Son nom n’est écrit nulle part.', quand: 'Scénario 10' },
            { fait: 'Vedran est leur allié.', change: 'Ses passeurs donneront +2 pour transporter les plaques de verre du navire. S’il est encore leur allié au départ, il sera du voyage vers la lune.', quand: 'Scénarios 11 à 13' },
            { fait: 'Vedran a une copie avec des pages en moins.', change: 'Il s’en aperçoit et demande des comptes devant tout le monde.', quand: 'Scénario 10' },
            { fait: 'Vedran a sa copie et Serena n’a pas donné son accord.', change: 'Les douaniers trouvent la copie. Serena rompt son accord avec le groupe et arrive à Anvil avec un ordre d’arrestation dans la poche.', quand: 'Scénario 9' },
            { fait: 'Le groupe a au moins deux alliés.', change: 'Si deux accords tiennent encore au début du scénario 11, effacez une case de l’horloge du chantier. Des alliés rivaux devront s’asseoir à la même table.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a fâché son allié principal.', change: 'Le groupe garde le bâtiment mais perd les ouvriers. Cochez une case de l’horloge du chantier, une seule par allié perdu.', quand: 'Début du scénario 11' },
            { fait: 'Le groupe a refusé tout le monde.', change: 'La Légion le recherche et Serena a un ordre d’arrestation dans la poche. L’entrepôt d’Anvil lui est fermé et le navire partira avec une avarie. Un allié secret l’aide en cachette.', quand: 'Scénarios 9 à 11' },
            { fait: 'L’espionne aux gants fins a recopié la tablette.', change: 'L’archimage Vaelion Sul, le grand ennemi de la campagne, connaît la route de Masser. Il agira le premier quand ils l’affronteront.', quand: 'Scénario 14' },
            { fait: 'Le groupe a faussé l’essai de Calara.', change: 'Le jet du dernier essai du navire passe à DD 16, et Calara comprend pourquoi.', quand: 'Scénario 11' },
            { fait: 'Tullus vend de faux noms pour le groupe.', change: 'L’espion Vaelor envoie une partie de ses soldats au mauvais endroit pendant le voyage au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a promis de s’occuper du fils de Tullus.', change: 'Il lui faut des remèdes et quelqu’un pour veiller sur lui. Demandez de temps en temps qui s’en charge.', quand: 'Scénario 15' },
            { fait: 'La feuille de S’rifa a disparu.', change: 'S’rifa n’est plus recherchée et la dette est payée. Si le groupe a refusé de l’aider, elle s’est remboursée et ils sont quittes aussi.' },
            { fait: 'Serena connaît la vérité sur Fort Brisegrès.', change: 'Le capitaine Varo est libre, et la légate sait que le Conseil lui a menti.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
