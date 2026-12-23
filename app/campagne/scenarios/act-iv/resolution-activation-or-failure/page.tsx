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
          C’est la dernière séance de la campagne. Les personnages sont sur Masser, la grande lune rouge. Ils viennent de battre l’archimage Vaelion Sul, le grand méchant de l’histoire, et de réveiller le Pylône, une très vieille machine cachée sous la lune.
        </p>
        <p>
          Cette machine vient d’arrêter le Numidium. C’est un géant de métal que Vaelion avait lancé contre l’Empire. En ce moment, il est immobile au milieu d’une plaine de Cyrodiil, un pied en l’air. Mais le Pylône ne peut le retenir que jusqu’au lever du jour. Ensuite, le géant repart.
        </p>
        <p>
          Il reste donc une nuit pour l’arrêter pour de bon, et il y a deux façons de le faire. La première, c’est de détruire le Pylône. Le géant se brise avec lui, mais le monde entier en souffre pendant des années.
        </p>
        <p>
          La seconde, c’est de changer le réglage du Pylône pour qu’il démonte le géant. Dans la campagne, on dit « reconfigurer ». Personne n’en souffre en bas, mais quelqu’un doit rester assis au pied de la machine, sur la lune, jusqu’à la fin de sa vie.
        </p>
        <p>
          Ce soir, on ne se bat plus. Les joueurs discutent, ils choisissent, puis leurs personnages rentrent chez eux. Vous passez ensuite un an, et chaque joueur raconte ce que son personnage est devenu.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut savoir avant de commencer">
        <BookHeading>Pourquoi ils n’ont qu’une nuit</BookHeading>
        <p>
          Le Pylône marche grâce au fragment, un petit cristal bleu que le groupe a trouvé au scénario 6 dans une ruine. Il est posé dans son encoche, sur la colonne, et il n’a de la force que pour une nuit.
        </p>
        <p>
          Au matin, le cristal sera vide. Le géant reposera son pied et se remettra à marcher. D’habitude, il s’arrête quand la lune rouge brille au-dessus de lui, mais la nuit prochaine, c’est la nouvelle lune. On ne la verra plus du tout, et plus rien ne pourra l’arrêter.
        </p>

        <BookHeading>Le siège et l’étau</BookHeading>
        <p>
          Les deux solutions se trouvent au pied de la colonne, l’une à côté de l’autre. Montrez-les bien aux joueurs dès le début de la soirée.
        </p>
        <p>
          <strong>Le siège.</strong> C’est un vieux siège de pierre, tout usé. Si quelqu’un s’y assoit, la machine reste en marche tant qu’il ne se lève pas. Il faut donc un volontaire pour reconfigurer le Pylône. On l’appelle le gardien. Les os de Jazhira, la dernière personne qui s’y est assise, y sont encore. On vous parle d’elle plus bas.
        </p>
        <p>
          <strong>L’étau.</strong> Il est à droite du siège quand on le regarde de face. Ce sont deux grosses mâchoires de métal qui viennent de sortir du sol, au moment où la machine s’est réveillée. Si on y écrase le fragment, le Pylône est détruit. Les mages qui ont construit la machine voulaient qu’on puisse la casser, si quelqu’un s’en servait mal un jour.
        </p>
        <p>
          Rappelez aussi aux joueurs que cette salle repère les mensonges. Des rayons dorés partent de la colonne, et ils pâlissent dès que quelqu’un ment. Si un personnage jure qu’il n’a pas peur, tout le monde verra que c’est faux.
        </p>

        <BookHeading>Ce qu’il faut relire dans vos notes</BookHeading>
        <p>
          <strong>L’état du navire.</strong> Le groupe est venu à bord d’un navire volant, l’Espoir de Cyrodiil. Sa solidité est un chiffre, la Coque. Il en faut au moins 2 pour rentrer.
        </p>
        <p>
          <strong>Les alliés encore en vie sur Masser.</strong> Ils vont donner leur avis, et certains accepteraient de prendre le siège.
        </p>
        <p>
          <strong>L’ancre de chaque personnage.</strong> C’est le lieu ou la personne qu’il a cherché des yeux en quittant son monde, au scénario 12. Cette nuit, la machine pourrait la lui faire oublier.
        </p>
        <p>
          <strong>Les promesses du groupe.</strong> À l’acte III, des gens puissants de la Cité impériale, la capitale, ont aidé les personnages à partir. Relisez ce que le groupe leur a promis, et ce qu’il leur a dit du Pylône. Ils s’en souviennent très bien et ils viendront en parler à la fin de la séance.
        </p>

        <RuleBox title="Le temps qui reste avant l’aube" label="Règle">
          <p>
            Dessinez un cercle et coupez-le en 6 parts, comme pour l’horloge du premier scénario. Si tous les personnages sont tombés pendant le combat contre Vaelion, ils sont restés longtemps évanouis, et l’horloge n’a que 4 parts.
          </p>
          <p>
            Quand le groupe prend du temps pour se soigner, réparer le navire, enterrer un mort ou avoir une longue conversation, coloriez une part. On dit que ça coûte 1 cran. Si les personnages se séparent, tout ce qu’ils font en même temps ne coûte qu’un seul cran.
          </p>
          <p>
            Discuter de la décision ne coûte rien. Laissez les joueurs en parler aussi longtemps qu’ils veulent.
          </p>
          <p>
            Quand vous coloriez la dernière part, le jour est sur le point de se lever. Laissez la table finir sa discussion. Ensuite, le groupe doit agir.
          </p>
        </RuleBox>
        <Autrement titre="Si le Pylône n’a jamais arrêté le géant">
          <p>
            Ça peut arriver dans deux cas. Soit le fragment a été détruit ou perdu au scénario 14, soit le groupe a refusé deux fois de partir pour la lune, au scénario 10. Il n’y a alors plus rien à décider. Allez directement à « L’aube sans réponse », plus bas sur cette page.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une nuit de repos après la bataille">
        <p>
          La séance commence dans la salle du Pylône, quelques minutes après la fin du combat. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Vous avez encore votre arme à la main et vous écoutez. Personne d’autre ne descend. À côté de vous, un compagnon s’est assis par terre et il se bat avec une boucle de son armure. Ses doigts tremblent trop. Vous vous accroupissez pour l’aider.
          </p>
          <p>
            Au-dessus de la colonne, l’image de Nirn, votre monde, tourne lentement. Il y a un point de laiton au milieu de la plaine. C’est le géant, avec son pied en l’air. En dessous, on voit des toits. Loin à l’est, sur la mer, une ligne claire avance.
          </p>
        </ALire>
        <Plan id="act-iv/resolution-activation-or-failure" cle="colonne" />
        <p>
          Les toits, ce sont ceux d’un village. Un joueur va sûrement vous demander ce que deviennent ses habitants. Répondez-lui qu’ils ont toute la nuit pour s’enfuir, et qu’ils ont déjà commencé.
        </p>
        <p>
          La ligne claire, c’est le jour qui arrive. Vous pouvez la faire avancer un peu chaque fois que vous coloriez un cran.
        </p>
        <p>
          Ensuite, laissez tout le monde souffler. Quand le Pylône est réveillé, il donne de l’air partout, donc les personnages peuvent se promener sans leur lanterne magique. Ils peuvent remonter le puits jusqu’à l’observatoire, une grande salle ronde construite juste au-dessus. De là, on va dans un dortoir, dans une serre, ou dehors jusqu’au navire.
        </p>
        <p>
          Irius Quill arrive bientôt. C’est le vieux savant qui a eu l’idée du voyage. Il s’était foulé la cheville le matin et il avait dû rester au navire, mais sur la lune on ne pèse presque rien, alors il a tout descendu à cloche-pied. Ses poches sont pleines de cailloux. « J’en ai pris un de chaque couleur », dit-il. S’il est mort au scénario 11, personne ne descend.
        </p>
        <p>
          Trois autres personnes les attendent en chemin. Vaelion est resté dans la salle du Pylône. Larethil, une officière qui se battait pour lui, est dans l’observatoire. Jazhira, un fantôme que le groupe a peut-être déjà rencontré, est dans le dortoir. On vous les présente juste après.
        </p>
        <Plan id="act-iv/resolution-activation-or-failure" cle="chemin" />
        <p>
          Profitez de ce moment calme. Choisissez deux personnages qui se connaissent bien et demandez à leurs joueurs ce qu’ils n’ont jamais eu le temps de se dire. Laissez-les jouer la scène.
        </p>
        <Choix
          options={[
            {
              quoi: 'Réparer l’Espoir de Cyrodiil',
              test: 'Savoir (Dwemers) DD 14',
              prix: '1 cran',
              suite: 'Le navire regagne 1 point de Coque. Si Helvion est encore en vie, il s’en charge et il n’y a pas de jet à faire. Helvion, c’est l’artificier qui a construit le navire.',
              rate: 'la réparation finit par tenir et le navire gagne quand même son point, mais elle prend 1 cran de plus.'
            },
            {
              quoi: 'Étudier la machine',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              prix: '1 cran',
              suite: 'Le joueur vous pose une question sur l’une des deux solutions, et vous lui répondez franchement. Tout le groupe aura aussi +2 au moment d’agir, à la fin de la nuit.',
              rate: 'vous répondez quand même à la question, mais il n’y a pas de bonus. Et la machine montre une image au personnage : son ancre, dans un an, si le groupe choisit la solution qui lui fait le plus peur.'
            }
          ]}
        />
        <Autrement titre="Si les lames tournent encore dans le puits">
          <p>
            Dans le puits, il y a de grandes lames de pierre, un vieux piège contre les intrus. Si personne ne les a arrêtées au scénario 14, elles tournent toujours. Irius les arrête en descendant, avec le volant du premier palier.
          </p>
          <p>
            Si Irius est mort, la première personne qui remonte doit atteindre ce volant toute seule. C’est un jet d’Athlétisme DD 14. Si elle le rate, une lame la frappe et elle reçoit 1d10 dégâts.
          </p>
        </Autrement>

        <BookHeading>Vaelion a perdu et il le sait</BookHeading>
        <p>
          S’il est encore en vie, <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj> est assis contre le mur de la salle, les mains ouvertes sur les genoux. Il ne se battra plus.
        </p>
        <p>
          Vaelion était professeur de magie chez les Hauts-Elfes. Pendant la guerre contre l’Empire, il y a une soixantaine d’années, il a envoyé soixante de ses élèves au combat, et presque tous sont morts. Il voulait se servir du Pylône pour changer l’histoire du monde, pour que l’Empire et cette guerre n’aient jamais existé.
        </p>
        <p>
          Quatre élèves étaient revenus de la guerre, et trois d’entre eux étaient ses gardes ce soir. Ceux qui ont survécu au combat sont assis près de lui, désarmés. Ils rentreront avec le groupe si on veut bien d’eux. L’un d’eux finit par lui parler. « Nous, on est rentrés, professeur. Vous ne nous avez jamais demandé comment on allait. » Vaelion ne trouve rien à répondre.
        </p>
        <p>
          Les personnages peuvent aller lui parler. Il leur répond à voix basse, et il ne ment pas. Il aura une proposition à leur faire un peu plus tard, pendant la discussion.
        </p>
        <Autrement titre="Si Vaelion est mort">
          <p>
            On trouve un carnet dans sa manche, avec une vieille page glissée dedans. C’est une page arrachée à un livre d’Irius, et Irius la cherchait depuis longtemps. Elle dit ce que la machine coûte à ceux qui s’en servent. Vaelion a recopié ce prix de sa main, et il n’a rien écrit dessous.
          </p>
        </Autrement>

        <BookHeading>Larethil demande une place à bord</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> est une officière des Hauts-Elfes. C’est elle qui commandait l’attaque de Fort Brisegrès, la prison des personnages, la première nuit de la campagne. Elle a suivi Vaelion jusque sur la lune.
        </p>
        <p>
          Si le groupe l’a convaincue de ne plus se battre pour lui, elle attend dans l’observatoire. Elle a posé son épée par terre devant elle, et sa belle robe claire est grise de cendre. Elle ne peut plus rentrer chez elle, parce que le navire de Vaelion s’est écrasé à une heure de marche.
        </p>
        <p>
          « Je voudrais une place à bord. Je sais ce que j’ai fait dans votre fort. J’ai deux sœurs à Alinor, et elles n’ont que moi. »
        </p>
        <p>
          Quelques mages de Vaelion attendent aussi dans l’épave, et ils ne demandent qu’à se rendre. Si les joueurs acceptent d’emmener tout ce monde, ça rentre dans l’Espoir en se serrant.
        </p>
        <Autrement titre="Si Larethil s’est battue jusqu’au bout">
          <p>
            Si elle a survécu, elle est partie se cacher dans l’épave. Le groupe peut aller l’y chercher, et ça coûte 1 cran. Il la trouve assise contre la coque, trop fatiguée pour lever son arme.
          </p>
        </Autrement>

        <BookHeading>Jazhira raconte sa vie dans le siège</BookHeading>
        <p>
          Dans le dortoir, une vieille Khajiite raccommode des hamacs d’enfants. Les Khajiits sont un peuple d’hommes-chats, et celle-ci est un fantôme. Elle s’appelle Jazhira. Elle dit son nom au lieu de dire « je ».
        </p>
        <p>
          Il y a des siècles, elle vivait ici avec une quarantaine de personnes, et c’est le Pylône qui leur donnait de l’air. Pour que la machine ne s’arrête pas, Jazhira s’est assise dans le siège. Elle y a passé le reste de sa vie. Elle sait donc mieux que personne ce qui attend le gardien, et un joueur lui demandera sans doute si elle a regretté.
        </p>
        <p>
          « Certains jours, oui. Surtout quand les petits jouaient en haut et que Jazhira les entendait sans les voir. Et puis quelqu’un descendait lui raconter sa journée, et ça allait mieux. » Elle coupe son fil avec les dents. « Il ne faut pas laisser la personne toute seule. »
        </p>

        <BookHeading>Enterrer Jazhira</BookHeading>
        <p>
          Jazhira est morte dans le siège et son squelette y est toujours, avec son châle bleu. Il faudra le déplacer si quelqu’un veut s’asseoir. Les autres habitants sont enterrés au fond de la serre, et il reste de la place. Si les personnages la portent là-bas, ça coûte 1 cran.
        </p>
        <p>
          Son fantôme les regarde faire depuis l’arche. Si elle sait qu’elle est morte, elle leur montre l’endroit. « À côté de son fils, s’il vous plaît. Il prenait toujours toute la place. »
        </p>
        <p>
          Si elle ne le savait pas, elle reconnaît le châle. « C’est à Jazhira, ça. » Elle touche celui qu’elle a sur les épaules, puis elle regarde longtemps la tombe. « Ah. Alors ça fait plus de deux mois. » À partir de maintenant, elle sait. Notez-le, parce qu’elle pourra tenir compagnie au gardien, s’il y en a un.
        </p>
      </BookSection>

      <BookSection title="Irius explique le prix des deux solutions">
        <p>
          Les joueurs ne savent pas encore ce que coûte chaque solution. C’est dans cette scène qu’ils l’apprennent. Jouez-la dès que les joueurs demandent ce qu’ils doivent faire, ou quand un personnage s’approche du siège ou de l’étau. S’ils ne le font pas, jouez-la quand il ne reste plus que deux crans. Elle ne coûte pas de temps, et le groupe garde les crans qui restent pour la suite de la nuit.
        </p>
        <p>
          Deux savants ont fait le voyage avec le groupe. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> étudie depuis vingt ans les anciens explorateurs des lunes. La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> est une mage qui connaît tout sur les cristaux bleus. De nouvelles lettres se sont allumées sur la colonne pendant la nuit. Ils viennent de finir de les lire, et ils appellent tout le monde. Irius a les yeux rouges.
        </p>
        <p>
          « Vous n’allez pas aimer. Le Pylône tient le géant, et il tient aussi les lunes. Si on le casse, tout prend le choc. Le géant se brise, très bien. Mais les lunes se dérèglent. Et la mer suit les lunes. Les enfants khajiits aussi, avant de naître. Et une bonne partie de la magie. »
        </p>
        <p>« Pendant longtemps ? » demande Calara.</p>
        <p>« Des années. Je ne sais pas combien, je ne vais pas inventer un chiffre. »</p>
        <p>
          « J’ai six cents malades à l’hospice de la Cité impériale, dit Calara. Ce sont nos sorts qui les gardent en vie. »
        </p>
        <p>« Je sais. Ma sœur y travaille. »</p>
        <p>
          Résumez ensuite les deux solutions avec vos mots. Dites tout ce qui suit, même si les joueurs ne posent pas de question. S’ils découvrent le prix après avoir choisi, ils auront l’impression que vous les avez piégés.
        </p>
        <RuleBox title="S’ils détruisent le Pylône" label="À dire aux joueurs">
          <p>Le Numidium est brisé pour toujours, et tout le monde peut rentrer.</p>
          <p>
            Mais le village qui se trouve sous son pied est écrasé. Ses habitants ont eu le temps de partir, et ils perdent tout le reste. La mer monte et noie des ports entiers, et là-bas, personne n’est prévenu.
          </p>
          <p>
            Chez les Khajiits, ce sont les lunes qui décident de la forme que prend un enfant à la naissance. Comme elles seront déréglées, les enfants naîtront avec une forme au hasard.
          </p>
          <p>
            Enfin, la magie s’affaiblit pendant des années. Des malades que des sorts gardaient en vie vont mourir.
          </p>
        </RuleBox>
        <RuleBox title="S’ils laissent quelqu’un dans le siège" label="À dire aux joueurs">
          <p>
            Le Numidium se démonte pièce par pièce, et sur Nirn, on ne sent presque rien.
          </p>
          <p>
            Mais un personnage ou un allié s’assoit dans le siège et y passe toute sa vie. La machine le nourrit, il n’a jamais faim. Il vieillit quand même. De là-haut, il voit Nirn, et il peut parler avec les gens qui viennent le voir.
          </p>
          <p>
            S’il se lève, ou s’il meurt sans que quelqu’un prenne sa place, le géant se reconstruit. Il faudra donc un autre gardien un jour.
          </p>
          <p>
            Pour changer de gardien, il faut que le cristal tienne la machine pendant l’échange. À l’aube, il sera vide. Il se remplira de nouveau tant que quelqu’un est assis, mais ça prendra un an. Personne ne peut donc prendre la relève avant.
          </p>
          <p>
            Dernière chose importante, le géant obéit à la personne assise. Elle peut le garder en morceaux, mais elle peut aussi le remettre debout et le faire marcher. Il faut donc choisir quelqu’un de confiance.
          </p>
        </RuleBox>
        <Autrement titre="Si Irius ou Calara n’est plus là">
          <p>
            S’il en reste un des deux, il explique tout seul. S’ils sont morts tous les deux, le groupe lit le prix dans le carnet de Vaelion, sur la page arrachée au livre d’Irius. Si Vaelion est vivant, il leur tend le carnet lui-même.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a jamais rencontré Jazhira">
          <p>
            Le fantôme d’une vieille Khajiite apparaît à côté du siège. Elle porte le même châle bleu que le squelette. Elle s’appelle Jazhira. Elle raconte qu’elle y est restée assise pendant des années. Un soir, elle s’est endormie et la machine s’est arrêtée. Depuis, ses mains passent à travers la pierre, et elle ne comprend pas pourquoi.
          </p>
          <p>
            Elle ne sait pas qu’elle est morte. Ne le dites pas aux joueurs, ils vont le comprendre tout seuls.
          </p>
        </Autrement>

        <BookHeading>Les questions que les joueurs vont poser</BookHeading>
        <p>
          <strong>Est-ce qu’on peut mettre la grosse pierre du navire à la place du fragment ?</strong> Non. Elle est grosse comme un tonnelet et l’encoche est grande comme un pouce. Si on essaie d’en tailler un morceau, elle explose.
        </p>
        <p>
          <strong>Est-ce que Jazhira peut se rasseoir ?</strong> Elle a essayé, et ses mains passent au travers. La machine a besoin de quelqu’un de vivant.
        </p>
        <p>
          <strong>Est-ce qu’on peut obliger quelqu’un à s’asseoir, un prisonnier par exemple ?</strong> Non. Il faut que la personne accepte pour de bon, sinon la machine n’en veut pas. Et comme le géant lui obéit, ce serait une très mauvaise idée. Les gardes de Vaelion et Larethil, son officière, refusent tous. Ils ont des gens à retrouver en bas.
        </p>
        <p>
          <strong>Est-ce qu’on peut casser la machine demain ?</strong> Non, sauf si quelqu’un est assis dans le siège. À l’aube, elle aura lâché le géant. Si on la casse après, on abîme les lunes pour rien, et le géant continue à marcher.
        </p>
        <p>
          <strong>Est-ce qu’on peut démonter le géant, puis fondre les morceaux ?</strong> Calara y a pensé, et ça ne marche pas. Vaelion a fabriqué ce géant avec des morceaux venus de plusieurs histoires du monde. Si on fond une pièce ici, la même existe encore dans une autre histoire. Elle reviendra le jour où le siège sera vide.
        </p>
        <p>
          <strong>Est-ce qu’on peut choisir une histoire où le géant n’a jamais existé ?</strong> Irius secoue la tête. « C’est ce que Vaelion voulait faire. Mais on ne change pas juste une chose. C’est tout le monde qui change, avec d’autres gens dedans. Nous n’y serions peut-être pas. »
        </p>
        <p>
          Si les joueurs veulent le faire quand même, prévenez-les que la campagne s’arrête là. Leurs personnages se réveillent dans un monde sans Empire, où ils ne se sont jamais rencontrés. Lisez « Un rocher sous la pluie », tout en bas de cette page.
        </p>
      </BookSection>

      <BookSection title="Le groupe doit choisir">
        <p>
          C’est le moment le plus important de la campagne, et il se joue sans dés. Les alliés donnent chacun leur avis une fois, puis ils se taisent et laissent les joueurs parler.
        </p>
        <p>
          Vos joueurs vont peut-être se disputer pour de bon. C’est normal, laissez-les faire. Intervenez seulement s’ils oublient un fait important.
        </p>

        <BookHeading>Les alliés qui accepteraient de rester</BookHeading>
        <p>
          Quatre alliés peuvent prendre le siège, s’ils sont encore en vie. Aucun ne se propose tout seul. Il faut qu’un joueur leur pose la question en face.
        </p>
        <p>
          <strong>Irius</strong> veut laisser quelqu’un dans le siège, et il dit oui beaucoup trop vite. « J’ai toujours rêvé de vivre ici. Je ne regretterai rien. » Les rayons pâlissent, donc il ment. « Bon. Ma sœur, un peu. » Il restera quand même si on le lui demande.
        </p>
        <p>
          <strong>Calara</strong> pense comme Irius. Elle restera si on lui promet de veiller sur Aude, Corvus et Tibère. Ce sont ses trois élèves, de jeunes mages qui attendent à bord du navire. Elle fait répéter les prénoms pour être sûre qu’on les a retenus.
        </p>
        <p>
          <strong>
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
          </strong>{' '}
          est l’envoyé des Elfes noirs, un homme très digne. Au scénario 13, il a failli se perdre au-dessus d’un cratère et le groupe l’a rattrapé. Il pense qu’il leur doit la vie, alors il dit oui. « Vous irez prononcer mon nom devant les anciens de ma Maison. Et vous expliquerez à ma fille pourquoi je ne suis pas rentré. »
        </p>
        <p>
          <strong>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>
          </strong>{' '}
          l’artificier a peur, et il ne le cache pas. « On mange quoi ? On peut bouger les mains ? Et quelqu’un viendrait me remplacer, un jour ? Alors d’accord. Normalement, je devrais pouvoir. » Il s’assoira si on lui promet de venir le remplacer. Il regarde les rayons pendant qu’on lui répond, et il refuse s’ils pâlissent.
        </p>

        <BookHeading>Silene veut détruire la machine</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne du groupe. Elle a passé sa vie à voler des choses très bien gardées, et elle sait que ça finit toujours par arriver.
        </p>
        <p>
          « Si vous laissez cette machine debout, on mettra des soldats autour. Et dans vingt ans, quelqu’un comme moi entrera quand même. »
        </p>
        <p>
          Si on lui propose le siège, elle rit. « Je tiendrais six mois. Après, j’ouvrirais à n’importe qui pour avoir de la compagnie. »
        </p>
        <p>
          Si Silene est morte au scénario 14, donnez son avis à sa place. Il est important que quelqu’un défende cette solution.
        </p>

        <BookHeading>Vaelion propose de s’asseoir</BookHeading>
        <p>
          Si Vaelion est vivant, il attend que tout le monde ait parlé. « Laissez-moi m’asseoir. Vous rentreriez tous. Je n’ai plus personne à retrouver en bas, et je connais cette machine mieux que vous. Je la tiendrais bien. »
        </p>
        <p>
          Les rayons ne pâlissent pas, parce qu’il dit la vérité. Mais il n’a pas tout dit. Souvenez-vous que le géant obéit à la personne assise. Vaelion n’a pas promis de le démonter.
        </p>
        <p>
          Si un joueur lui demande ce qu’il ferait du géant, il répond franchement : « Je finirais ce que j’ai commencé. » Il ferait disparaître l’Empire, et avec lui le monde des personnages. Si aucun joueur ne pense à lui poser la question, faites-la poser par un allié. Il ne faut pas que le groupe tombe dans ce piège sans le savoir.
        </p>

        <RuleBox title="S’ils cherchent une autre solution" label="Conseil">
          <p>
            Vos joueurs auront sûrement des idées. Dites oui tant qu’il reste un prix à payer. En voici deux qui marchent très bien.
          </p>
          <p>
            <strong>Se relayer dans le siège.</strong> Quelqu’un s’assoit, et les autres jurent de revenir prendre sa place dans un an, quand le cristal sera rempli. Pour ça, il faudra garder un navire en état de voler. L’Empire connaîtra alors le chemin des lunes, et il voudra peut-être s’en servir.
          </p>
          <p>
            Pendant ce temps, le gardien aura peut-être de la compagnie. Si Jazhira a compris qu’elle est morte, elle restera près de lui. Sinon, elle passe ses journées à attendre le retour des siens, et elle ne pense pas à lui.
          </p>
          <p>
            <strong>Gagner quelques jours avant de détruire.</strong> Quelqu’un s’assoit pour que la machine reste en marche, et un compagnon reste avec lui. Si le navire peut voler, les autres rentrent sur Nirn et font évacuer les ports. Ensuite, le gardien ouvre un passage magique vers Nirn, son compagnon écrase le fragment dans l’étau, et ils sautent tous les deux dans le passage.
          </p>
          <p>
            Les habitants des ports sont sauvés, mais les lunes et la magie souffrent comme prévu. Et le gardien est encore relié à la machine au moment où elle casse, alors elle lui arrache quelque chose. Un personnage oublie son ancre pour toujours. Un allié perd toute sa mémoire.
          </p>
        </RuleBox>

        <BookHeading>Si la discussion tourne en rond</BookHeading>
        <p>
          Demandez à chaque joueur où va son personnage, et s’il pose la main sur l’étau ou sur le siège. Tout le monde voit alors qui pense quoi, et la conversation repart. Dites-leur bien que ce n’est pas un vote et que ça n’oblige personne.
        </p>
        <Choix
          titre="Si quelqu’un décide pour les autres"
          options={[
            {
              quoi: 'Agir seul',
              test: 'Discours ou Athlétisme, contre le joueur qui veut le retenir',
              suite: 'Les deux joueurs lancent les dés, une seule fois. Si le personnage qui agit fait le plus haut résultat, il attrape le fragment ou il s’assoit avant qu’on l’en empêche. En cas d’égalité, on le retient.',
              rate: 'la main d’un ami se referme sur son bras, et la discussion reprend.'
            },
            {
              quoi: 'Donner le siège à Vaelion',
              suite: 'Il laisse partir le groupe. Si le navire ne vole plus, il lui ouvre même un passage magique. Mais ensuite, il remet le géant en marche, et un monde sans Empire remplace celui des personnages. Lisez « Un rocher sous la pluie », en bas de cette page.'
            }
          ]}
        />

        <BookHeading>Que faire de Vaelion</BookHeading>
        <p>
          S’il est vivant, le groupe doit aussi décider de son sort. Si on veut le ramener sur Nirn pour le juger, il se laisse emmener.
        </p>
        <p>
          Si on le laisse sur place et qu’on détruit le Pylône, il ne cherche pas à s’enfuir. Il reste assis et il meurt quand la salle s’écroule. S’il y a un gardien, Vaelion peut aussi finir sa vie près de lui, dans l’observatoire. Il ne pourra pas lui voler sa place, parce que rien ne peut arracher de ce siège quelqu’un qui veut y rester.
        </p>
      </BookSection>

      <BookSection title="Le groupe passe à l’action">
        <p>
          Les joueurs ont choisi, et leur plan va marcher. Dites-le-leur tout de suite. Les dés servent seulement à savoir ce que ça va leur coûter.
        </p>
        <p>
          Chaque joueur raconte comment son personnage aide les autres, et il fait un seul jet. Il prend la compétence qu’il veut, celle qui montre le mieux ce que son personnage est devenu pendant la campagne. Le personnage qui devient gardien ne lance pas de dé.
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
              suite: 'De grands anneaux de pierre flottent autour de la colonne. Le personnage les pousse à leur place, autour du siège. Il a aussi le temps de laisser un cadeau au gardien : un livre, une plante, un air de musique.',
              rate: 'les anneaux finissent par se mettre en place, mais la machine prend quelque chose au personnage.'
            }
          ]}
        />
        <RuleBox title="Ce que la machine prend" label="Règle">
          <p>
            Quand un joueur rate son jet, même d’un seul point, il choisit une de ces trois pertes. Le groupe entier peut prendre chacune deux fois au maximum.
          </p>
          <p>
            <strong>Le navire est abîmé.</strong> La secousse lui arrache des plaques, là-haut. Il perd 1 point de Coque. On ne peut pas choisir cette perte si la Coque est déjà à 0.
          </p>
          <p>
            <strong>Un allié est blessé.</strong> Il se met entre le personnage et un éclair de la machine. Il survit, mais il en garde une infirmité. Le joueur la décrit.
          </p>
          <p>
            <strong>Le personnage oublie son ancre.</strong> Le joueur la raye de sa feuille. Les autres s’en souviendront à sa place.
          </p>
        </RuleBox>

        <BookHeading>Si le groupe détruit le Pylône</BookHeading>
        <p>Demandez qui ferme l’étau sur le fragment, puis lisez.</p>
        <ALire>
          <p>
            Le cristal résiste, puis il cède d’un coup et tombe en poussière bleue. La note de la colonne monte jusqu’à vous faire mal aux dents, puis elle s’arrête. Sur l’image de Nirn, le géant penche. Il se casse à la taille et disparaît dans un nuage de poussière.
          </p>
          <p>
            L’image s’éteint. Le sol se fend sous vos pieds et une lumière bleue sort de la fissure. Elle court sur le mur et elle atteint la voûte. Une première pierre tombe.
          </p>
        </ALire>
        <p>
          La salle va s’écrouler et tout le monde court vers la sortie. Racontez la fuite, mais ne demandez aucun jet. Les personnages ont déjà payé, ils s’en sortent.
        </p>
        <p>
          En haut du puits, il y a une lourde porte ronde en pierre. Jazhira, le fantôme, la retient ouverte à bout de bras. D’habitude, elle ne peut rien toucher, mais le Pylône lui a rendu un peu de force en se réveillant.
        </p>
        <p>
          Quelqu’un lui criera de venir avec eux. Elle secoue la tête. « Jazhira est chez elle. Allez, sortez, la porte est lourde ! » Le groupe ne la reverra pas.
        </p>

        <BookHeading>Si quelqu’un devient gardien</BookHeading>
        <p>
          Si les os de Jazhira sont encore dans le siège, les personnages les posent d’abord à côté, dans son châle. Ensuite, le gardien doit dire à voix haute qu’il accepte. S’il ne le pense pas vraiment, les rayons pâlissent et tout le monde le voit. S’il hésite, attendez-le. Demandez-lui ensuite comment il s’assoit, puis lisez.
        </p>
        <ALire>
          <p>
            Les rayons se replient un par un et viennent se poser sur la personne assise. Elle ferme les yeux. La colonne baisse d’un ton, puis d’un autre, et trouve une note grave qui ne s’arrête plus.
          </p>
          <p>
            Sur l’image de Nirn, le pied du géant se défait au-dessus du village. Les pièces de laiton descendent vers les champs, aussi lentement que des plumes. Les toits sont toujours là. Des gens sortent sur la route et lèvent la tête.
          </p>
        </ALire>
        <p>
          Quand le gardien rouvre les yeux, il voit Nirn d’en haut, comme un oiseau. Demandez à son joueur ce qu’il regarde en premier. Si c’est Irius, racontez-le vous-même : il cherche la fenêtre de l’hospice où travaille sa sœur. Si c’est Vedran, il cherche la maison de sa fille.
        </p>
        <p>
          Laissez ensuite au gardien et à ses compagnons une dernière conversation. Pour les aider, posez-leur deux questions. Qu’est-ce que le gardien veut garder avec lui ? À qui faut-il annoncer la nouvelle, en bas ?
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Il se peut que le groupe refuse de détruire la machine, et que personne ne veuille s’asseoir. Dans ce cas, prévenez calmement les joueurs que l’aube arrive et que c’est la pire des fins. S’ils ne changent pas d’avis, racontez-leur ce qui suit. Si leurs personnages sont repartis en navire sans choisir, ils voient tout depuis le pont. S’ils ne sont jamais allés sur la lune, ils le voient de leurs propres yeux, sur Nirn.
        </p>
        <p>
          La lumière du jour touche la plaine. Le géant repose son pied et le village disparaît. Si le Pylône ne l’a jamais arrêté, dites simplement qu’il n’a pas cessé de marcher. La nuit suivante, il n’y a pas de lune, et le géant marche. Derrière lui, les villes changent de nom, puis de rues, puis d’habitants. Au bout de trois jours, plus personne ne reconnaît le monde.
        </p>
        <p>
          Vous pouvez vous arrêter là et lire « Un rocher sous la pluie », en bas de cette page. Si les personnages sont sur la lune, vous pouvez aussi continuer la partie avec les derniers survivants. Ils sont une poignée là-haut, avec une serre qui leur donne de l’air et un navire à réparer.
        </p>
        <p>
          Des textes écrits en marge des jeux Elder Scrolls racontent une catastrophe de ce genre. Ils l’appellent <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Le voyage de retour">
        <p>
          Il faut maintenant quitter la lune. Regardez la Coque du navire, et jouez une seule des trois scènes qui suivent.
        </p>

        <BookHeading>Si le navire peut voler</BookHeading>
        <p>
          Avec 2 de Coque ou plus, l’Espoir de Cyrodiil décolle. S’il y a un gardien sur Masser, le voyage dure une nuit et tout se passe bien. Le navire se pose dans un pré, à quelques heures de marche du bastion, la forteresse d’où le groupe était parti. Laissez les joueurs regarder la lune s’éloigner, avec un petit point bleu au fond du cratère. C’est la lumière du Pylône.
        </p>
        <p>
          Si le Pylône est détruit, la magie s’affaiblit, et la grosse pierre bleue qui fait voler le navire s’éteint en pleine descente. Il faut planer jusqu’au sol. Tout le groupe fait un jet d’Athlétisme ou de Survie DD 14.
        </p>
        <p>
          Si le jet est réussi, l’Espoir glisse sur un lac et s’arrête dans les roseaux. S’il est raté, il laboure un champ et il ne volera plus jamais. Chaque personnage reçoit 2d6 dégâts, mais personne n’en meurt.
        </p>

        <BookHeading>Si le navire est cassé et qu’il y a un gardien</BookHeading>
        <p>
          Avec 0 ou 1 de Coque, le navire ne décolle pas. Mais le gardien commande la machine, et il peut ouvrir un passage magique vers Nirn. Il ne peut le faire qu’une seule fois. De l’autre côté, on voit un pré mouillé, à quelques heures de marche du bastion, la forteresse où le groupe a construit son navire.
        </p>
        <p>
          Le gardien tient le passage ouvert et regarde ses compagnons partir un par un. Il pourrait très bien se lever et les suivre. Ne dites rien et laissez le silence durer, c’est à lui de décider.
        </p>
        <p>
          L’Espoir reste sur Masser. Si quelqu’un veut revenir un jour, il faudra construire un autre navire.
        </p>

        <BookHeading>Si le navire est cassé et le Pylône détruit</BookHeading>
        <p>
          Avec 0 ou 1 de Coque et sans gardien, personne ne peut ouvrir de passage. Le groupe est coincé sur la lune. Heureusement, il reste l’épave du navire de Vaelion, l’Oiseau du soleil, à une heure de marche vers l’ouest.
        </p>
        <p>
          La serre donne encore de l’air, et c’est là que tout le monde dort. Dehors, on se passe la lanterne magique pour respirer. Avec les morceaux des deux navires, on finit par en refaire un, mais il faut plusieurs mois.
        </p>
        <p>
          Demandez à chaque joueur ce qui a fait tenir son personnage, et avec qui il s’est fâché. Sur Nirn, tout le monde les croyait morts.
        </p>
      </BookSection>

      <BookSection title="Dalia les attend devant le bastion">
        <p>
          Quel que soit leur chemin, les personnages finissent le voyage à pied et arrivent devant le bastion, la forteresse d’où ils étaient partis. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Vous marchez dans l’herbe et vous aviez oublié son odeur. Sur la lune, vous ne pesiez presque rien. Ici, vos jambes sont si lourdes que vous vous arrêtez tous les cent pas. Le jour se lève. Quelqu’un a laissé une lanterne allumée au-dessus de la porte.
          </p>
          <p>
            Une silhouette dort contre le battant, enroulée dans une couverture. Elle vous entend et se lève d’un bond. Ses lèvres bougent. Elle est en train de vous compter.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Les personnages la connaissent depuis la première nuit : elle était soldate dans leur prison, Fort Brisegrès, et c’est elle qui tenait le registre des prisonniers. Avant leur départ, elle avait promis de garder la porte jusqu’à leur retour.
        </p>
        <p>
          Si Dalia est morte pendant la campagne, c’est le caporal Tarn qui les attend. C’est un pêcheur d’Anvil, qui s’est battu à leurs côtés quand la flotte ennemie a attaqué ce port.
        </p>
        <p>
          Elle demande d’abord qui manque. Laissez les joueurs dire les noms. Ensuite, elle doit écrire un rapport à la légate Serena, la générale qui a suivi toute l’affaire, et elle veut savoir ce qu’ils ont fait. Elle répète leur réponse pour être sûre d’avoir bien compris.
        </p>
        <Autrement titre="Si l’armée ennemie entourait le bastion au départ">
          <p>
            Il ne reste que des tentes vides et des feux éteints. Dalia raconte que les Hauts-Elfes ont appris que leur géant ne marchait plus. Ils sont partis en pleine nuit, sans rien ranger.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe est resté des mois sur la lune">
          <p>
            Tout le monde les croyait morts, sauf Dalia. Elle a dormi devant cette porte toutes les nuits. Dans sa réplique, dites « depuis des mois » à la place de « depuis hier ».
          </p>
        </Autrement>
        <p>
          <strong>Si le Pylône est détruit :</strong> « Le colosse est tombé et il ne reviendra pas. Bon. Et nos guérisseurs ratent la moitié de leurs sorts depuis hier, et la mer monte. » Elle lève sa plume. « Vous le saviez, avant de le faire ? » Elle écrit leur réponse mot pour mot.
        </p>
        <p>
          <strong>S’il y a un gardien :</strong> « Il est en morceaux, et il le restera tant qu’il y a quelqu’un là-haut. » Elle dit le nom du gardien et cherche la lune, mais le ciel est déjà trop clair. « Pour toute sa vie ? Alors il faudra y retourner. Je l’écris aussi, sinon ils feront semblant de ne pas y avoir pensé. »
        </p>
        <p>
          Faites une vraie pause à ce moment-là. Servez à boire, et profitez-en pour préparer la suite. Vous allez choisir qui vient voir chaque personnage, et la partie « Qui frappe à la porte » vous explique comment.
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Gardez une heure pour cette partie. Vous racontez d’abord en deux minutes ce que le monde est devenu. Ensuite, vous jouez une petite scène avec chaque personnage, l’un après l’autre.
        </p>

        <BookHeading>Le monde si le Pylône est détruit</BookHeading>
        <p>
          On voit maintenant une longue cicatrice bleue sur Masser. Les Hauts-Elfes ont perdu leur géant et une bonne partie de leur magie. Ils n’ont plus de quoi faire la guerre.
        </p>
        <p>
          La mer monte et descend n’importe comment, et les pêcheurs ne s’y retrouvent plus. Dans les temples, les guérisseurs réapprennent à soigner avec des plantes. En jeu, tous les sorts coûtent le double pendant des années.
        </p>
        <p>
          Presque partout, les gens offrent à boire aux personnages. Mais dans les ports qui ont été noyés, on leur demande s’ils savaient ce qui allait arriver. Donnez le nom d’un de ces ports. Décrivez ensuite les endroits que les joueurs ont protégés pendant la dernière nuit, avec leurs rues sèches et leur linge aux fenêtres.
        </p>

        <BookHeading>Le monde s’il y a un gardien</BookHeading>
        <p>
          Quand la nuit est claire, on voit un point bleu sur Masser. Les enfants lui ont donné le nom du gardien. En Cyrodiil, les paysans trouvent des engrenages dans leurs champs, et ils s’en servent pour caler les portes. Les Hauts-Elfes ont signé une trêve, mais leur armée est intacte.
        </p>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena</Pnj>, la générale de l’Empire, veut déjà envoyer des soldats sur la lune. Son secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj> préférerait que personne ne parle de cette machine. Demandez aux joueurs si quelqu’un leur a rappelé que le gardien a peut-être un avis.
        </p>

        <BookHeading>Une scène pour chaque personnage</BookHeading>
        <p>
          Prenez un joueur. Demandez-lui où est son personnage, un soir, quand il lève les yeux vers Masser, et ce qu’il est devenu.
        </p>
        <p>
          Pour l’aider, relisez-lui vos notes. Au scénario 11, dans une vieille bibliothèque, le fantôme d’un greffier a demandé à chacun ce qu’il voulait réparer dans sa vie. Qu’est-ce que le personnage avait répondu ? Et si Vaelion lui a proposé une autre vie au scénario 14, qu’est-ce qu’il lui a dit ?
        </p>
        <p>
          Ensuite, on frappe à la porte. C’est quelqu’un que le personnage a connu pendant la campagne. Jouez cette visite pendant cinq ou dix minutes, puis passez au joueur suivant.
        </p>
      </BookSection>

      <BookSection title="Qui frappe à la porte">
        <p>
          Il faut un visiteur par joueur, deux au maximum. Vous n’allez donc pas jouer tout ce qui suit. Choisissez pendant la pause, parmi des gens que le groupe a vraiment rencontrés, qui sont vivants et qui sont revenus de la lune.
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
          <strong>Dalia, la sergente de Fort Brisegrès.</strong> Avant le départ, le personnage lui avait donné le nom de quelqu’un à qui écrire s’il ne revenait pas. La lettre était prête, et elle la lui rend. Puis elle ouvre le vieux registre de la prison à la page du personnage et lui tend sa plume. « Corrigez. » Si elle est morte, le caporal Tarn vient à sa place.
        </p>
        <p>
          <strong>
            <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière de la cellule d’en face.
          </strong>{' '}
          Elle tend un petit objet en regardant ses pieds. Elle l’avait volé au personnage au scénario 3, en lui disant au revoir. « S’rifa allait vous le dire. Et puis vous êtes partis sauver le monde, et ce n’était plus le moment. »
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj>, l’homme qui a tout découvert.
          </strong>{' '}
          Il avait volé les papiers des Hauts-Elfes et laissé au groupe la moitié d’un petit bâton en os. Il vient la rechercher et il reste dîner, et les deux moitiés passent la soirée côte à côte sur la nappe. Si le Thalmor, le parti qui gouverne les Hauts-Elfes, l’avait emmené, c’est une lettre qui arrive, avec la liste des prisonniers libérés. Son nom est dessus. Il n’a jamais dit à personne chez qui il avait envoyé le groupe.
        </p>
        <p>
          <strong>Joss, le fils de l’aubergiste de Puits-Maigre.</strong> C’est le village où les personnages se sont cachés après leur évasion. Joss a grandi d’une tête. Il apporte une lettre et une miche de pain écrasée par le voyage. Au village, on demande quand ils repassent.
        </p>
        <p>
          Si le village a sonné la cloche au scénario 3, ou si on s’est battu sur la place, le Thalmor est revenu se venger cet hiver. Keld, le guetteur, avait organisé des tours de garde, et le forgeron Hadring avait distribué ses lances. Le village a tenu bon, et Joss raconte tout ça la bouche pleine.
        </p>
        <p>
          <strong>Nilo, le petit garçon d’Anvil.</strong> Il avait sept ans quand la flotte ennemie a attaqué son port, au scénario 9. À l’époque, il apprenait à compter. Maintenant, il compte jusqu’à mille et il tient à le prouver. Sa grand-mère Odalie l’accompagne. Si elle est morte à Anvil, c’est Dalia ou une voisine qui vient avec lui. Si la mer a noyé le port, ils vivent sur la colline.
        </p>
        <p>
          La veille de l’attaque, un personnage lui racontait leur évasion de Brisegrès. Nilo veut la fin de l’histoire. Laissez les joueurs la lui raconter ensemble.
        </p>

        <BookHeading>Les autres visiteurs</BookHeading>
        <p>
          Ouvrez seulement ceux dont vous avez besoin.
        </p>
        <Autrement titre="Les compagnons de voyage (Irius, Helvion, la fille de Vedran)">
          <p>
            <strong>Irius, le savant.</strong> Il a passé l’année à l’hospice avec sa sœur, et ses manches sentent la tisane. S’il y a un gardien là-haut, il sort de sa poche des calculs pliés en huit. C’est la date du prochain départ pour la lune, et il voudrait que quelqu’un vérifie.
          </p>
          <p>
            <strong>Helvion, l’artificier.</strong> Il pousse les assiettes et déroule le dessin d’un nouveau navire sur la table. « Dites-moi ce qui ne va pas. Les autres disent que c’est très bien. Ils sont gentils. »
          </p>
          <p>
            <strong>La fille de Vedran, l’envoyé des Elfes noirs.</strong> Un personnage avait promis à son père d’écrire la vraie histoire du voyage, avec les erreurs et les morts. Elle vient la chercher. Elle la pose à côté de la version officielle, celle des anciens de son pays, et elle lit debout, sans enlever son manteau.
          </p>
        </Autrement>
        <Autrement titre="Les puissants de la capitale (Serena, Daro, Calara, Silene, Vedran, Tullus)">
          <p>
            Prenez seulement ceux qui avaient passé un accord avec le groupe au scénario 8. Chacun avait aussi dit ce qu’il voulait faire du Pylône. Serena et Silene voulaient le détruire, Calara voulait le garder, et Vedran voulait récupérer les restes du géant. Quoi que le groupe ait choisi, quelqu’un est déçu.
          </p>
          <p>
            Si le groupe lui avait parlé franchement, on discute un peu fort, puis on finit la bouteille ensemble. Si le groupe lui avait menti, le visiteur ne s’assoit même pas, et il a déjà tout raconté à la moitié de la ville.
          </p>
          <p>
            <strong>Serena, la légate.</strong> Elle avait demandé un rapport par semaine. Son secrétaire Caeso apporte le compte exact de ceux qui manquent, et du papier pour les écrire. Il a aussi gardé ceux où le groupe avait menti. Si le groupe a caché une jeune soldate qui avait fui le géant, au scénario 10, Serena vient elle-même. Elle le sait, et elle attend qu’on lui en parle.
          </p>
          <p>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Daro</Pnj>, le vieux conseiller.
            </strong>{' '}
            Il avait gardé en échange de son aide un objet de l’Airain creux, la tablette de métal ou le journal des Dwemers, le peuple disparu qui avait construit cette ruine. Il le rend dans un joli coffret. Si le groupe a parlé de l’affaire partout, il jure qu’il n’est au courant de rien. C’est aussi lui qui avait fait enfermer Ammar à Brisegrès, et un personnage a peut-être envie de lui en parler.
          </p>
          <p>
            <strong>Calara, la magistère.</strong> Ce sont ses trois élèves qui viennent, Aude, Corvus et Tibère. Ils cherchent du travail sur le prochain chantier de navire. Ils apportent le règlement de leur maîtresse, avec un signet à chaque page que le groupe n’a pas respectée. Si le groupe avait truqué l’essai de Calara sur le fragment, au scénario 8, personne ne vient.
          </p>
          <p>
            <strong>Silene, l’espionne.</strong> Quand le personnage rentre chez lui, elle est déjà dans la cuisine et elle a fouillé les tiroirs. Elle avait demandé qu’on n’écrive son nom nulle part. Si quelqu’un l’a fait, elle a retrouvé le papier et elle le brûle devant lui. Sinon, elle reste dîner. Si elle est morte sur la lune, un inconnu vient demander où elle est enterrée.
          </p>
          <p>
            <strong>Vedran, l’envoyé des Elfes noirs.</strong> Le groupe lui avait donné une copie du journal des Dwemers, et sa Maison s’en est servie pour construire une machine. Si le groupe avait enlevé des pages, la machine marche à reculons, et un ancien très digne voudrait comprendre pourquoi.
          </p>
          <p>
            <strong>Tullus, le greffier du palais.</strong> Il vendait des noms au Thalmor pour payer les remèdes de son petit garçon, qui a les poumons malades. Cette fois, c’est le personnage qui va frapper chez lui. Si le groupe a protégé l’enfant comme il l’avait promis, le petit arrive en courant pour ouvrir, et il n’est même pas essoufflé. Si le groupe n’a pas tenu sa promesse, c’est Tullus qui ouvre. Il est seul, et il ne fait entrer personne.
          </p>
        </Autrement>
        <Autrement titre="Les anciens ennemis (Cassian, Larethil, Vaelor, Lucan, Syllandil, Elyndor)">
          <p>
            Vérifiez dans vos notes que celui que vous choisissez n’est ni mort ni en prison.
          </p>
          <p>
            <strong>
              <Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj>, l’ancien mercenaire.
            </strong>{' '}
            Au scénario 7, le Thalmor l’avait payé pour prendre au groupe ce qu’il avait trouvé dans l’Airain creux. Aujourd’hui, il tient une auberge avec ses deux compagnons, Tomas et Linneve. Son épée est accrochée au-dessus du comptoir et on y fait sécher les torchons. Il refuse qu’on paie. Tard le soir, il demande si on lui en veut encore.
          </p>
          <p>
            <strong>Larethil, l’officière qui avait attaqué Brisegrès.</strong> Elle est venue à pied avec ses deux sœurs. Elle veut raconter cette nuit-là devant un tribunal. Si Vaelion a été ramené sur Nirn, ce sera à son procès. Les anciens prisonniers sont les seuls témoins, et elle leur demande de l’accompagner.
          </p>
          <p>
            <strong>
              <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion qui les a suivis pendant toute la campagne.
            </strong>{' '}
            Le personnage reçoit une lettre avec une adresse et rien d’autre. S’il y va, il trouve Vaelor. Il n’a plus de maître et il cherche du travail. Pour montrer ce qu’il sait faire, il offre le carnet où il notait leurs déplacements. Il y a de petits dessins dans les marges.
          </p>
          <p>
            <strong>
              <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>, le saboteur du chantier.
            </strong>{' '}
            Il abîmait leur navire en cachette, au scénario 11. Le personnage attend un papier dans un bureau de la ville. Dans la pièce d’à côté, quelqu’un rassure gentiment une vieille dame, et le personnage reconnaît sa voix. C’est Lucan, mais il y a un autre nom sur la porte.
          </p>
          <p>
            <strong>
              <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, l’inquisiteur du Thalmor.
            </strong>{' '}
            C’est lui qui trouvait des pièces pour construire le géant. Il écrit maintenant une histoire de la guerre. Il envoie au personnage son chapitre sur le groupe, avec un mot très poli, et il demande s’il y a des erreurs. Il y en a une par page, toujours à son avantage.
          </p>
          <p>
            <strong>
              <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait les casiers de Brisegrès.
            </strong>{' '}
            Il est devenu acteur et il joue les princes, en collants. Le personnage est dans la salle. Au milieu de sa grande tirade, Elyndor le reconnaît au troisième rang, et il en oublie son texte.
          </p>
        </Autrement>
        <Autrement titre="Le démon qui vient réclamer son dû (le kynreeve)">
          <p>
            Pendant la traversée vers la lune, un officier des Daedra, les démons de cet univers, est monté à bord. Un personnage a peut-être accepté de lui donner son nom, et donner son nom à un Daedra, c’est lui devoir un service. Il frappe trois coups, baisse la tête pour passer la porte et vient réclamer son dû. Le joueur invente ce qu’il demande.
          </p>
          <p>
            Il a aussi pu graver une marque sur le navire. Si le navire est rentré avec, elle se rallume une nuit, toute seule, dans le hangar.
          </p>
        </Autrement>

        <BookHeading>La chanson de Jazhira</BookHeading>
        <p>
          Cette scène est pour le personnage qui a fait une promesse à Jazhira, le fantôme de la lune. Il y a des siècles, la moitié de son village était partie chercher du grain sur Nirn. Il y avait deux petites filles à bord, Nisha et Zaïra. Le navire n’est jamais revenu, et le personnage a promis de chercher ce qu’ils étaient devenus.
        </p>
        <p>
          Il va donc en Elsweyr, le pays des Khajiits. Il n’a pas d’autre piste que la berceuse, alors il la chante de village en village. Un jour, quelqu’un chante la suite. C’est une très vieille femme qui épluche des fèves devant sa maison. Elle est de la famille de Nisha, née des siècles après elle. Elle a appris cet air de sa grand-mère, qui le tenait de la sienne.
        </p>
        <p>
          « Ça vient de ma famille. Il y a une tante restée dans la lune, et à la fin, deux petites filles descendent du ciel avec du grain plein les poches. On n’a jamais su ce que ça voulait dire. »
        </p>
        <p>
          Les joueurs, eux, le savent. Les deux petites sont arrivées vivantes. S’il y a un gardien, il voit tout depuis son siège, il entend la chanson et il la répète à Jazhira. Si le Pylône est détruit, le personnage peut la chanter en regardant la lune.
        </p>
      </BookSection>

      <BookSection title="Les personnages morts ou restés sur la lune">
        <p>
          Certains personnages ne pourront pas ouvrir leur porte. Leurs joueurs ont droit à une scène comme les autres.
        </p>
        <p>
          <strong>Si un personnage est mort.</strong> Son joueur choisit qui apprend la nouvelle, et il joue cette personne. Un des compagnons vient la lui annoncer. Il reste un moment devant la porte avant de frapper.
        </p>
        <p>
          <strong>Si un personnage a oublié son ancre.</strong> Dans la rue, quelqu’un lui prend les mains et lui demande où il était passé. C’est la personne qu’il a oubliée, ou un voisin de l’endroit qu’il a oublié. Confiez ce rôle à un autre joueur. Le personnage sourit poliment, il cherche et il ne trouve pas. Un compagnon peut s’approcher et lui dire qui c’est.
        </p>
        <p>
          <strong>Si Vedran s’est perdu au-dessus du cratère.</strong> Au scénario 13, avant de disparaître, il a lancé sa bague au groupe pour qu’on la rapporte à sa fille. Quelqu’un va donc la lui porter en Morrowind, le pays des Elfes noirs. Quand elle ouvre, elle voit la bague avant de voir les visages. Elle demande si son père a eu peur.
        </p>

        <BookHeading>La visite au gardien</BookHeading>
        <p>
          S’il y a un gardien, finissez par lui, après toutes les autres visites. Il a gravé un trait par jour sur l’accoudoir du siège, à la suite de ceux de Jazhira. Il voit si bien Nirn qu’il sait à quelle heure on allume les lampes à Anvil. Demandez à son joueur ce qu’il a fait des cadeaux de ses compagnons. Si le gardien est un allié, racontez-le vous-même.
        </p>
        <p>
          Ce jour-là, il entend des pas dans le puits. Quelqu’un a refait le voyage, à bord de l’Espoir ou d’un nouveau navire, plus petit. Demandez à la table qui descend. Le cristal a eu un an pour se remplir, donc on peut changer de gardien. Est-ce que ce visiteur vient dire bonjour, ou prendre la place ? Ensuite, taisez-vous et laissez-les jouer.
        </p>
        <RuleBox title="Une suite après cette campagne" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant qu’on peut quitter Nirn. L’Empire et les Hauts-Elfes redessinent leurs vieux navires. Des Khajiits veulent aller prier sur leurs lunes, qui sont sacrées pour eux. Au Marais noir, les Argoniens, un peuple d’hommes-lézards, font pousser un arbre en forme de coque.
          </p>
          <p>
            Si vous voulez continuer, on peut appeler cette époque l’Âge du Vide. La nouvelle campagne commence le jour où il faut remplacer le gardien, ou réparer la lune.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La dernière scène de la campagne">
        <p>
          La campagne finit là où elle a commencé, dans les cachots de Fort Brisegrès, bien des années plus tard. On a reconstruit la prison. Une jeune prisonnière y passe une mauvaise nuit, et un vieux gardien lui parle des personnages.
        </p>
        <p>
          Avant de lire, remplacez les crochets par les noms de vos personnages. Si le groupe a sauvé Quintus, le jeune soldat coincé sous une poutre au premier scénario, le vieux gardien, c’est lui. Glissez alors son nom dans le texte.
        </p>
        <p>
          Il y a trois textes à lire lentement, l’un après l’autre : le début, la réponse qui correspond au choix du groupe, puis la fin. Voici le début.
        </p>
        <ALire>
          <p>
            Il pleut depuis ce soir et l’eau coule dans les murs. On a reconstruit le fort, mais en bas, les pierres sont restées noires. Une jeune femme est couchée sur la paille. Elle n’arrive pas à dormir. Au-dessus d’elle, quelqu’un marche, un pas lourd et un pas qui traîne. C’est le vieux gardien. Elle le reconnaît déjà.
          </p>
          <p>
            Il descend avec une torche et le pain du soir. « Ici, il y avait [nom], dit-il. Et en face, [nom]. Ils sont partis une nuit comme celle-ci. »
          </p>
        </ALire>

        <BookHeading>La réponse si le Pylône est détruit</BookHeading>
        <ALire>
          <p>« C’est eux qui ont fendu la lune ? »</p>
          <p>
            « C’est eux. Il y avait un colosse qui écrasait tout. Mon frère habitait un port, il ne leur a jamais pardonné. » Le vieux passe le pain entre les barreaux. « Moi, sans eux, je ne serais pas là pour vous apporter à manger. »
          </p>
        </ALire>

        <BookHeading>La réponse s’il y a un gardien sur la lune</BookHeading>
        <ALire>
          <p>« Et le point bleu, sur la lune ? »</p>
          <p>
            « Il y a quelqu’un, là-bas. Au début, c’était [nom du gardien de la lune]. On dit que de là-haut, on nous voit. »
          </p>
          <p>
            D’ici, on ne voit pas le ciel. La jeune femme regarde quand même le plafond. Elle fait un petit signe de la main, au cas où.
          </p>
        </ALire>

        <BookHeading>La fin</BookHeading>
        <p>Dans les deux cas, terminez par ce texte.</p>
        <ALire>
          <p>
            Le vieux accroche la torche près de l’escalier. D’habitude, il la remporte. Ses pas remontent et s’éloignent. Il ne reste que la pluie.
          </p>
          <p>
            Dans la cellule d’à côté, quelqu’un tousse. Il toussait déjà hier, et le jour d’avant. La jeune femme s’assoit et s’approche du mur.
          </p>
          <p>« Hé. Comment vous vous appelez ? »</p>
        </ALire>
        <p>Laissez passer un moment. Votre campagne est terminée.</p>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Cette fin remplace toutes les scènes d’après le retour. Lisez-la seulement si le monde des personnages a disparu. Ça arrive si le groupe n’a rien décidé avant l’aube, s’il a donné le siège à Vaelion, ou s’il a voulu choisir une autre histoire du monde.
        </p>
        <p>
          Dans ce nouveau monde, il n’y a jamais eu d’Empire, et donc jamais de Fort Brisegrès. Les personnages ne se sont jamais rencontrés. Un seul d’entre eux se souvient encore un peu de l’ancien monde. Choisissez lequel en secret, et ne dites pas son nom en lisant.
        </p>
        <ALire>
          <p>
            Il pleut sur un col de montagne où il n’y a jamais eu de fort. L’eau coule entre les pierres. Quelqu’un est assis sous un rocher et n’arrive pas à dormir. Il se rappelle un couloir, une torche, des mains posées sur une grille en face de la sienne. En bas, au village, personne ne sait de quoi il parle.
          </p>
          <p>
            Des pas montent sur le sentier. Quelqu’un tousse dans le noir. Il connaît cette toux. Il se lève.
          </p>
        </ALire>
        <p>
          Si un joueur demande qui était sous le rocher, dites-le-lui. Puis arrêtez-vous là.
        </p>
      </BookSection>

      <BookSection title="Toutes les fins en résumé">
        <p>
          Relisez ce tableau pendant la pause, avant de raconter ce qui se passe un an plus tard. Il vous rappelle ce que le choix du groupe a changé, et dans quelle partie de cette page ça se joue.
        </p>
        <p>
          Si vous voulez rejouer un jour avec les mêmes personnages, chacun gagne +1 dans une compétence dont il s’est servi ce soir, et encore +1 pour la fin de l’acte.
        </p>
        <Bilan
          titre="Ce que les joueurs ont choisi et ce que ça change"
          lignes={[
            { fait: 'Le Pylône est détruit.', change: 'Le géant ne reviendra jamais. Les lunes sont déréglées, des ports sont noyés et la magie coûte le double pendant des années.', quand: 'Un an plus tard' },
            { fait: 'Quelqu’un est resté dans le siège.', change: 'Le géant reste en morceaux tant qu’il y a un gardien. Il faudra remplacer cette personne avant sa mort, et la protéger de ceux qui voudraient sa place.', quand: 'Un an plus tard' },
            { fait: 'Le groupe a promis de venir remplacer le gardien.', change: 'Il doit garder un navire en état de voler. Le gardien l’attend, et il voit tout de là-haut.', quand: 'La visite au gardien' },
            { fait: 'Le groupe a gagné quelques jours avant de détruire le Pylône.', change: 'Les ports étaient vides quand la mer est montée. Les lunes et la magie ont souffert quand même. La personne qui s’était assise a perdu son ancre, ou toute sa mémoire si c’est un allié.', quand: 'Un an plus tard' },
            { fait: 'Vaelion a pris le siège, ou le groupe n’a rien décidé avant l’aube.', change: 'Le monde des personnages a disparu. On ne joue pas ce qui se passe un an plus tard.', quand: 'Un rocher sous la pluie' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
