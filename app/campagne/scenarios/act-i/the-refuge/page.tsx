import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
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

export const metadata: Metadata = { title: 'Refuge au Seau percé' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="L’essentiel">
        <p>
          Après une nuit passée à fuir dans la montagne, vos joueurs arrivent à Puits-Maigre, un petit village au bord du désert où une auberge, le Seau percé, vient d’ouvrir ses volets. On va leur donner à manger, les soigner et leur trouver des armes, et quelqu’un va leur demander ce qu’ils comptent faire de leur liberté.
        </p>
        <p>
          Ils auront envie de rester toute la journée, et ils n’ont que deux ou trois heures. Trois hommes du Thalmor, déguisés en marchands, sont déjà en route pour les retrouver. Chaque aide que le groupe accepte au village rapproche leur arrivée, et les habitants risquent gros en cachant des fugitifs. Laissez les joueurs s’attacher à ces gens, puis faites entendre les chevaux.
        </p>
        <p>
          Avant de repartir, ils doivent aussi trouver qui peut les aider à lire la carte volée au Thalmor. Au village, on leur donnera deux noms, dans deux villes différentes. Ils en choisiront une, et l’acte I se terminera sur leur départ.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La nuit dernière, le Thalmor, le parti qui gouverne les Hauts-Elfes, a attaqué Fort Brisegrès, la prison où dormaient les personnages. Il venait reprendre <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, un comptable, ainsi que les trois feuilles que cet homme lui avait volées. Elles sont rangées dans un étui de cuir que toute la campagne appelle « le dossier ».
        </p>
        <p>
          La première feuille est une longue liste de pièces de machines, achetées en secret et payées très cher. La deuxième est une carte qui mène à une ruine, l’Airain creux. La troisième ordonne de faire taire tous ceux qui ont lu les deux autres, et elle est signée Vaelion Sul. Les joueurs ne connaissent encore que ce nom. C’est un mage haut-elfe, et le grand ennemi de la campagne.
        </p>
        <p>
          Cet ordre vise maintenant les personnages, qu’ils aient le dossier sur eux ou qu’ils l’aient perdu. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commandait l’attaque, les a poursuivis jusqu’à la frontière de Lenclume, puis le jour s’est levé et elle a dû s’arrêter. Dans ce pays, un soldat du Thalmor en armure risque de se faire tuer par le premier berger venu. Elle envoie donc au village le plus proche trois hommes habillés en marchands de tissu.
        </p>
      </BookSection>

      <BookSection title="Un puits au bord du désert">
        <p>
          Lenclume est le pays des Rougegardes. Leurs ancêtres vivaient sur un autre continent, Yokuda, et ils sont arrivés ici en bateau quand la mer l’a englouti. Leurs descendants ont appris à vivre dans un pays où l’eau manque presque partout. À Puits-Maigre, on peint un œil bleu au-dessus de chaque porte pour que le désert n’ose pas regarder à l’intérieur.
        </p>
        <p>
          Une soixantaine de personnes habitent là, autour du seul puits qu’on trouve à une journée de marche. Toutes les caravanes s’y arrêtent, et le village vit de ce qu’elles achètent.
        </p>
        <p>
          Il y a soixante ans, l’Empire a cédé une partie de Lenclume aux Hauts-Elfes pour obtenir la paix. Les Rougegardes ont continué la guerre tout seuls et ils ont fini par la gagner, mais chaque famille du village y a perdu quelqu’un. Les noms des morts sont inscrits sur les pierres rouges de la frontière, et on monte les repeindre au printemps. Les habitants n’aiment donc ni l’Empire ni les Hauts-Elfes. Ils aideront volontiers des gens que le Thalmor poursuit, tout en sachant ce qu’il fait aux villages qui cachent des fugitifs. Quand vous les jouez, faites-leur souvent regarder la route.
        </p>
        <p>
          Le village tient dans une seule rue en pente. On arrive par le haut, à côté d’un gros rocher où l’on a creusé un sanctuaire, et une prêtresse y soigne les malades. On passe devant la forge à mi-pente, puis on débouche sur la place du puits.
        </p>
        <p>
          L’auberge du Seau percé donne sur cette place. Elle a derrière elle une cour pour les chariots, puis un enclos pour les bêtes. La route de l’ouest part de l’autre côté de la place.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <RuleBox title="L’horloge du village" label="Règle">
          <p>
            Dessinez un cercle au milieu de la table, comme au scénario 1, et coupez-le en parts. Chaque part est un cran, et cette fois un cran dure une demi-heure. Vous en coloriez un quand le groupe passe du temps quelque part. Une fois le cercle plein, les faux marchands entrent dans le village et vous jouez « Trois marchands sans marchandise », plus bas.
          </p>
          <p>
            Le nombre de crans dépend de la Distance notée à la fin du scénario 2, c’est-à-dire de l’avance que le groupe avait sur les soldats.
          </p>
          <p><strong>Distance 5 :</strong> six crans.</p>
          <p><strong>Distance 3 ou 4 :</strong> cinq crans.</p>
          <p><strong>Distance 1 ou 2, ou groupe capturé pendant la nuit :</strong> quatre crans.</p>
          <p>
            Manger à l’auberge, se faire soigner, passer à la forge et aller chercher une mule perdue coûtent 1 cran chacun. Annoncez toujours ce prix avant que les joueurs se décident.
          </p>
          <p>
            Le groupe peut se séparer. Si deux personnages vont se faire soigner pendant que les autres sont à la forge, vous ne coloriez qu’un seul cran, mais chacun ne profite que de l’endroit où il est allé.
          </p>
          <p>
            Si les personnages ont gardé leurs affaires, ils ont en tout une vingtaine de septims, les pièces d’or de Tamriel. Sinon, ils n’ont rien et ils paient en travaillant. Ne comptez pas les petites dépenses.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Keld garde l’entrée du village">
        <ALire>
          <p>
            Le sentier contourne un rocher haut comme une maison, et une odeur de pain chaud vous arrive en plein visage. De l’autre côté, une rue de terre descend entre des murs jaunes jusqu’à un puits, où des femmes attendent leur tour avec des seaux. Au-dessus de chaque porte, quelqu’un a peint un œil bleu.
          </p>
          <p>
            Une petite fille vous fait bonjour de la main. Sa mère la rattrape par le col, la pousse à l’intérieur, et vous entendez tomber une barre derrière la porte. Un homme se lève alors de son banc, prend sa lance et vient se planter au milieu de la rue. Il regarde vos poignets, puis la route derrière vous.
          </p>
        </ALire>
        <p>
          C’est <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj>, le guetteur du village. Il surveille cette route comme son père avant lui, et il a près de son banc une cloche qui fait sortir tous les voisins quand il la sonne. Il a remarqué la marque des fers sur les poignets des personnages et il sait très bien d’où ils sortent. Leurs crimes ne l’intéressent pas. Il veut savoir combien de temps il lui reste avant de voir arriver des soldats.
        </p>
        <p>
          « Vous venez du fort. » Il attend un moment. « On l’a vu brûler d’ici. Ma sœur m’a tiré du lit, elle croyait que c’était la forge. Alors, ceux qui ont mis le feu, ils sont loin derrière vous ? »
        </p>
        <p>
          Si les joueurs demandent s’il va les chasser, il secoue la tête. « Il n’y a pas d’autre eau à une journée de marche. On ne chasse personne du puits. Moi, je veux juste savoir quand je dois faire rentrer les enfants. »
        </p>
        <p>
          Il leur demande aussi leurs noms. C’est le moment d’utiliser les faux noms choisis à la fin du scénario 2. Si quelqu’un donne le vrai, notez-le, car il est peut-être écrit sur un avis de recherche en bas de la rue.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Keld fait la grimace, demande combien il y a de soldats et s’écarte pour les laisser passer. Il se souviendra de leur honnêteté. Quand les faux marchands seront là, le groupe aura +2 pour le convaincre de les chasser.'
            },
            {
              quoi: 'Mentir',
              suite: 'Il n’en croit pas un mot. Il les laisse entrer parce qu’ils ont soif, mais il les surveille.'
            },
            {
              quoi: 'Prendre le sentier du nord pour l’éviter',
              suite: 'Ce petit sentier fait le tour des maisons et arrive derrière l’auberge. Une heure plus tard, Keld découvre sur la place des inconnus qu’il n’a pas vus entrer, et il se met à les surveiller.'
            }
          ]}
        />
        <p>
          Quand Keld surveille le groupe, le DD des jets de Furtivité au village, c’est-à-dire le chiffre à atteindre, augmente de 2. On ne l’augmente qu’une fois, même s’il a plusieurs raisons de se méfier.
        </p>

        <BookHeading>Fenn rentre chez sa mère</BookHeading>
        <p>
          Au scénario 2, les personnages ont trouvé dans un buisson d’épines un soldat blessé de dix-sept ans, Fenn. Il est né à Puits-Maigre, et Keld lui avait conseillé de ne pas s’engager. S’il est avec le groupe, Keld le reconnaît de loin et baisse sa lance.
        </p>
        <p>« Ta mère te croit mort. Elle a passé la nuit dehors, à regarder brûler ce fort. »</p>
        <p>« C’est eux qui m’ont ramené », dit Fenn. Il veut ajouter quelque chose et il se met à pleurer.</p>
        <p>
          « Bon. Viens. On va passer par derrière. Tu ne vas pas la retrouver comme ça devant tout le monde. »
        </p>
        <p>
          Keld laisse entrer le groupe sans poser d’autre question. La nouvelle court de maison en maison, et les personnages ont +2 à leur premier jet de Discours au village.
        </p>
        <Autrement titre="Si le groupe a abandonné Fenn dans la montagne">
          <p>
            Avant de les laisser passer, Keld pose une dernière question. « On a un petit d’ici qui était soldat, là-haut. Fenn. Vous ne l’auriez pas vu ? »
          </p>
          <p>
            Si les personnages avouent qu’ils l’ont laissé, il ne répond rien et il part prévenir la mère. Ils pourront boire et manger au village, mais ils perdent le +2 qu’ils avaient peut-être gagné en lui disant la vérité sur les soldats.
          </p>
          <p>
            S’ils mentent, une femme vient leur poser la même question une heure plus tard, près du puits. C’est la mère de Fenn, et elle a fait toute la rue porte après porte.
          </p>
        </Autrement>

        <BookHeading>Un muletier raconte la nuit du fort</BookHeading>
        <p>
          Un muletier, un marchand qui voyage avec ses mules, est arrivé à l’auberge ce matin. Cette nuit, il a croisé des soldats de l’Empire qui fuyaient l’incendie, et il répète leur histoire à qui veut l’entendre.
        </p>
        <p>
          Elle parle des personnages s’ils sont entrés dans l’infirmerie en feu, au scénario 1. Un soldat de dix-neuf ans, Quintus, y était coincé sous une poutre.
        </p>
        <p>
          S’ils l’ont sauvé, on se raconte au puits que des prisonniers sont entrés dans le feu pour aider un gamin. Les gens leur sourient dans la rue, et l’aubergiste les aidera sans discuter.
        </p>
        <p>
          S’ils l’ont laissé là, on se raconte que des évadés ont regardé brûler un garçon. Personne ne les dénoncera, mais pour chaque service, on leur demande d’abord quelques pièces, ou une corvée qui coûte 1 cran de plus.
        </p>
      </BookSection>

      <BookSection title="Deux cents septims pour les retrouver">
        <p>
          Pour aller à l’auberge, on traverse la place et on passe devant le panneau où le village accroche ses annonces. Entre une chèvre à vendre et une clé perdue, quelqu’un a cloué une feuille toute neuve. Elle promet deux cents septims, plus d’argent que personne ici n’en a jamais eu dans la main, à celui qui aidera à retrouver les « voleurs et incendiaires » de Fort Brisegrès.
        </p>
        <p>
          Demandez un jet de Perception DD 10. S’il est réussi, les personnages voient l’avis avant tout le monde. S’il est raté, un enfant est déjà en train de le lire à voix haute, et le muletier écoute.
        </p>
        <p>
          Larethil l’a fait écrire pendant la nuit, et un homme du pays, payé pour ça, est venu le clouer à cheval avant l’aube. Le texte ne parle pas du Thalmor, sinon les habitants l’auraient déchiré. Il dit seulement que pour toucher la prime, il faut laisser un mot à l’auberge, au nom de « marchands de passage ». L’aubergiste n’est pas au courant.
        </p>
        <p>
          Décrivez bien aux joueurs le cachet de cire en bas de la feuille. On y voit trois plumes autour d’un œil, le même dessin que sur l’étui du dossier. Larethil a pensé que personne ne le connaîtrait dans un si petit village, et ce cachet peut prouver que l’avis vient du Thalmor.
        </p>
        <p>
          Regardez ensuite vos notes des deux premiers scénarios pour savoir si les portraits sont ressemblants. Ils le sont dans quatre cas.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>L’espion Elyndor a vu les visages des personnages au fort, quand il volait le dossier dans la salle des casiers.</li>
          <li>Ils ont volé les clés de Brolin, le gardien des cachots, et ils l’ont laissé sur place.</li>
          <li>Ils ont laissé Fenn aux soldats dans la montagne.</li>
          <li>Ils ont été capturés pendant la nuit.</li>
        </ul>
        <p>
          Sinon, l’avis décrit vaguement des gens en haillons, et la moitié des voyageurs y ressemble.
        </p>
        <p>
          Leurs vrais noms y figurent aussi, sauf s’ils ont aidé la sergente Dalia au fort. Elle les a inscrits parmi les morts, et le Thalmor n’a donc trouvé aucun nom à recopier.
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher l’avis',
              suite: 'Plus personne ne le lira, et le groupe garde la feuille. Son cachet suffira à prouver à Keld que les faux marchands viennent du Thalmor, et il servira encore en ville, au scénario 4. Mais un enfant a tout vu, et il va le raconter dans toute la rue.'
            },
            {
              quoi: 'Le laisser en place',
              suite: 'Personne ne remarque les personnages. Le muletier finira par lire l’avis, et il a besoin d’argent.'
            },
            {
              quoi: 'Le remplacer par un faux',
              test: 'Vol à la tire DD 12',
              suite: 'Un faussaire, Riven Sloane, est assis à l’auberge. Si les personnages lui parlent de l’avis, il en écrit un autre, qui décrit des gens complètement différents, partis vers le sud. Le jet sert à échanger les deux feuilles sans se faire voir. Le groupe garde le vrai avis, et il doit maintenant un service à Riven.',
              rate: 'le faux est en place, mais un habitant a vu l’échange. Il veut dix septims, sinon il racontera tout aux faux marchands.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="À table au Seau percé">
        <p>
          L’auberge a une grande salle avec cinq tables et un comptoir. Une porte, au fond, mène à une salle plus petite et plus tranquille, et une autre, au bout du comptoir, donne sur la cour des chariots.
        </p>
        <p>
          Un repas coûte 1 cran, et chacun y regagne 1d6 de Santé et 2 de Magie.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          La patronne, <Pnj slug="mara-lys">Mara-Lys</Pnj>, est une Bretonne solide d’une quarantaine d’années. Elle est venue de la province voisine avec un mari caravanier, il est mort de fièvre, et elle élève seule leur petit garçon, Joss. Elle n’a jamais refusé une soupe à quelqu’un qui avait faim. Mais elle voit entrer des gens couverts de boue et de suie, et elle veut savoir quel danger les suit chez elle.
        </p>
        <p>
          « Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. » Elle les compte du doigt. « Le fort, c’est vous ? »
        </p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>
          « Je vois bien. Va chercher de l’eau. » Elle attend qu’il soit sorti. « J’ai du pain et il me reste de la soupe d’hier. Vous mangerez, de toute façon. Mais mon fils dort juste au-dessus de cette salle. Alors dites-moi qui vous cherche. »
        </p>
        <p>
          Si on lui demande pourquoi elle les aide, elle hausse les épaules et continue à couper le pain. « Quand mon mari est tombé malade, toute la rue lui a porté à manger. Et on n’était même pas d’ici. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Rassurer Mara-Lys',
              test: 'Discours DD 10',
              suite: 'Elle les installe dans la salle du fond, où personne ne peut les voir. Puis elle soulève un tapis et leur montre une trappe. Elle descend à une cave, et de là un passage ressort dans des buissons, derrière l’enclos des bêtes. « Si quelqu’un arrive et que je parle fort, vous filez par là. » Si le groupe a sauvé Quintus, elle fait tout ça sans jet.',
              rate: 'elle leur sert à manger à la table de la fenêtre, où toute la place les voit, et elle envoie Joss prévenir Keld, qui se met à les surveiller.'
            },
            {
              quoi: 'Poser quelques pièces sur la table',
              suite: 'Elle regarde les pièces, puis leurs visages, et elle leur ouvre la salle du fond. Elle ne leur parle pas de la trappe. Pour ça, il faut qu’elle leur fasse confiance.'
            }
          ]}
        />
        <p>
          Pendant le repas, présentez les autres clients. Le groupe aura affaire à chacun d’eux.
        </p>
        <p>
          Au comptoir, un homme-chat au pelage couleur de sable boit du thé, une bague à chaque doigt. C’est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand du peuple des Khajiits, et les chariots de la cour sont à lui. À côté de lui, le muletier recommence l’histoire de l’incendie.
        </p>
        <p>
          À la table du coin, un Breton à la barbe bien taillée lit une lettre dont il ne tourne jamais la page. C’est <Pnj slug="riven-sloane">Riven Sloane</Pnj>. Il gagne sa vie en fabriquant de faux papiers, et il écoute tout ce que disent les personnages.
        </p>
        <p>
          Enfin, quelqu’un dort sur un banc, les bras croisés sur sa veste. C’est <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite qui était enfermée en face d’eux au scénario 1. Elle est arrivée un peu avant le groupe. Si vos joueurs l’observent, dites-leur qu’une de ses oreilles se tourne vers celui qui parle.
        </p>
        <Autrement titre="Si S’rifa est fâchée avec le groupe">
          <p>
            Elle est fâchée si les personnages sont partis sans elle au scénario 1. Elle l’est aussi si, au scénario 2, ils ont fait crier Fenn pour attirer les soldats, ou s’ils ont donné son nom à Larethil. Dans ce cas, elle est repartie de l’auberge avant leur arrivée et le banc est vide.
          </p>
        </Autrement>

        <BookHeading>Le muletier veut toucher la prime</BookHeading>
        <p>
          Le muletier doit de l’argent à la moitié des marchands de la région, et deux cents septims effaceraient toutes ses dettes. S’il a lu l’avis, ou s’il l’a entendu lire, il finira par comprendre que c’est le groupe qu’on cherche.
        </p>
        <p>
          Si le portrait est ressemblant, ou si un personnage s’est présenté sous un vrai nom écrit sur l’avis, il les reconnaît dès le premier cran. Si l’avis est vague, il lui faut trois crans.
        </p>
        <p>
          Donnez aux joueurs une chance de s’en apercevoir. Quand ils quittent l’auberge, par exemple, il sort juste derrière eux et s’arrête pour resserrer la sangle de sa mule. S’ils se retournent un peu plus loin, il est encore en train de serrer la même sangle, et il les regarde.
        </p>
        <Choix
          options={[
            {
              quoi: 'Acheter son silence',
              prix: '10 septims',
              suite: 'Il prend l’argent sans oser les regarder et il retourne boire. Il ne dira rien.'
            },
            {
              quoi: 'Lui dire que la prime vient du Thalmor',
              suite: 'Il devient tout pâle. Son grand-père est mort à la guerre contre les Hauts-Elfes, et il ne savait pas que c’étaient eux qui payaient. Il ne dira rien.'
            },
            {
              quoi: 'Le menacer ou l’enfermer',
              suite: 'S’ils le menacent, il promet tout ce qu’ils veulent, puis il parle dès que les faux marchands sont là. S’ils l’enferment, quelqu’un finit par l’entendre taper, et Keld se met à surveiller le groupe.'
            },
            {
              quoi: 'Le laisser faire',
              suite: 'Il les suit de loin et repère l’endroit où ils se cachent. Quand les faux marchands arriveront, il le leur montrera.'
            }
          ]}
        />
        <RuleBox title="Joss attend son histoire" label="Quelque chose cloche">
          <p>
            Joss, le fils de l’aubergiste, tire un personnage par la manche. « Tu m’avais promis une histoire. »
          </p>
          <p>
            Si le joueur demande quand, Joss montre un tabouret près du feu. « Ben, hier. Tu étais assis là. »
          </p>
          <p>
            Hier, ce personnage était en prison. Joss n’en démord pas, jusqu’à ce que sa mère l’envoie chercher du bois. N’expliquez rien aux joueurs et notez le nom du personnage. Au scénario 15, le garçon viendra réclamer son histoire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois habitants peuvent les aider">
        <p>
          Les personnages peuvent encore se faire soigner, trouver des armes, ou rendre service à un marchand qui les emmènera en voyage. Mettez l’horloge devant les joueurs et laissez-les se répartir.
        </p>

        <BookHeading>Sœur Anara soigne tout le monde</BookHeading>
        <p>
          Il fait frais dans le sanctuaire, la petite pièce creusée dans le rocher à l’entrée du village. L’autel est au fond. Deux des quatre paillasses sont occupées par des hommes brûlants de fièvre, qui travaillent pour Ra’zzir, le marchand khajiit de l’auberge.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj>, une petite femme ronde de soixante ans, est prêtresse de Mara, la déesse de la compassion. Les Rougegardes en prient une qui lui ressemble beaucoup, Morwha, et ils la représentent toujours avec quatre bras. Anara soigne n’importe qui sans demander ce qu’il a fait, à condition qu’il laisse ses armes à l’entrée. Elle bavarde pour que ses malades pensent à autre chose qu’à l’aiguille.
        </p>
        <p>
          « Ne regardez pas votre bras. Les gens d’ici trouvent que ma déesse n’a pas assez de mains, vous le saviez ? La leur en a quatre. Ils disent que c’est pour attraper plus de maris. » Elle serre le bandage. « Voilà. Et vous, maintenant que vous êtes dehors, vous allez faire quoi ? Je ne parle pas de ce soir. »
        </p>
        <p>
          Laissez les joueurs prendre leur temps. Leurs personnages courent depuis le début de la campagne, et c’est une bonne occasion de dire qui ils sont et ce qu’ils veulent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se faire soigner',
              prix: '1 cran',
              suite: 'Anara s’occupe d’un seul personnage à la fois. Elle lui rend toute sa Santé, ou elle guérit une Blessure. En échange, elle demande deux seaux d’eau du puits, parce qu’elle a mal à la hanche et qu’elle ne peut plus les monter.'
            },
            {
              quoi: 'Répondre franchement à sa question',
              suite: 'Même « je n’en sais rien » lui convient, du moment que c’est sincère. Elle hoche la tête, pousse une dalle sous l’autel et leur montre un trou où six personnes peuvent se cacher en se serrant. « J’en ai déjà soigné, des gens que le Thalmor avait interrogés. Alors si vous entendez des chevaux, vous venez ici. »'
            }
          ]}
        />

        <BookHeading>Hadring cache des lances sous son charbon</BookHeading>
        <p>
          La forge est au milieu de la rue. Le forgeron, <Pnj slug="hadring">Hadring</Pnj>, est un grand Nordique blond aux bras couverts de vieilles brûlures. Il vient de Bordeciel, un pays froid très au nord, où son petit frère priait Talos malgré l’interdiction du Thalmor. Un matin, des soldats elfes sont venus chercher le garçon, et Hadring ne l’a jamais revu.
        </p>
        <p>
          Depuis, il garde douze lances sous son tas de charbon, pour le jour où ces soldats viendront ici. Il ne parle pas de son frère à des inconnus. Mais si les personnages lui disent qui les poursuit, il pose son marteau et leur demande ce qu’il leur faut.
        </p>
        <Choix
          options={[
            {
              quoi: 'Demander des armes',
              prix: '1 cran',
              suite: 'Chaque personnage présent à la forge repart avec une arme et une armure légère. Il paie quelques pièces, ou il aide Hadring à souffler sur le feu et ça prend 1 cran de plus. Si quelqu’un a encore ses fers aux poignets, Hadring les lui enlève gratuitement.'
            },
            {
              quoi: 'Lui offrir une cape ou une lame du Thalmor',
              suite: 'Le groupe en a peut-être pris une à un soldat pendant la nuit. Hadring la cloue au-dessus de sa porte et recule de trois pas pour mieux la voir. En échange, il donne une arme et une armure légère à tout le monde, même à ceux qui ne sont pas venus.'
            },
            {
              quoi: 'Lui lire la liste d’achats du dossier',
              suite: 'Hadring s’y connaît en métal. Il continue à taper en écoutant, puis on arrive aux anneaux. Il s’arrête et fait relire deux fois leur taille.'
            }
          ]}
        />
        <p>
          « Non, les gros. Relisez les gros. » Il compte sur ses doigts, il se trompe, il recommence. « Ça, c’est pour une articulation. Un genou, par exemple. J’ai travaillé à la mine, j’en ai vu, des machines. Il n’y en a pas une qui aurait besoin de ça. Il faudrait qu’elle soit plus grande que votre fort. »
        </p>
        <p>
          Il a raison. Le Thalmor reconstruit le Numidium, un géant de métal qui peut écraser une ville en marchant dessus. Ne dites pas ce nom aux joueurs et laissez-les imaginer la taille du genou, car ils ne verront la machine qu’au scénario 10.
        </p>

        <BookHeading>Ra’zzir a perdu sa mule</BookHeading>
        <p>
          Ra’zzir, le marchand khajiit, devrait déjà être loin avec ses chariots. Mais pendant l’orage de cette nuit, sa mule Perle s’est sauvée et elle est tombée dans une ravine, à un quart d’heure du village. Les deux hommes qui s’occupent des bêtes sont couchés chez sœur Anara avec la fièvre.
        </p>
        <p>
          Il dit à tout le monde qu’il adore cette bête, et c’est vrai. Il ajoute moins volontiers qu’elle portait ses carnets. Ra’zzir fait passer la frontière à des fugitifs, cachés sous ses tapis, et il a noté tous leurs noms. Si quelqu’un d’autre trouve ces carnets, ces gens sont en danger.
        </p>
        <p>
          Il s’approche donc des personnages. Comme S’rifa, il dit son nom au lieu de dire « je ».
        </p>
        <p>
          « Ra’zzir voit que vous venez des collines. Des gens qui savent grimper, donc. Il y a une mule grise au fond d’une ravine. Elle s’appelle Perle, et Ra’zzir donnerait beaucoup pour la revoir. » Il tourne sa tasse. « Et les sacoches aussi, tant qu’on y est. »
        </p>
        <p>
          Si on lui demande pourquoi il n’y va pas lui-même, il pose la main sur son petit ventre. « Ra’zzir a essayé ce matin. Il est descendu de quatre pas, et il a fallu une corde et deux enfants pour le remonter. » Si on lui demande ce qu’il y a dans les sacoches, il répond que ce sont des comptes, et que c’est très ennuyeux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aller chercher Perle',
              test: 'Survie ou Athlétisme DD 10',
              prix: '1 cran',
              suite: 'La mule est coincée sur un rebord, au milieu de la pente, et elle essaie de mordre ceux qui l’approchent. Quand elle est de retour, Ra’zzir propose aux personnages de les emmener dans ses chariots jusqu’à la ville de Sentinelle. S’ils préfèrent aller ailleurs, il leur donne de l’eau et des provisions.',
              rate: 'Perle est sauvée, mais un carnet est resté au fond de la ravine. Il faut 1 cran de plus pour aller le chercher.'
            },
            {
              quoi: 'Lui montrer le dessin des trois plumes',
              suite: 'Si on lui a ramené sa mule, Ra’zzir raconte ce qu’il sait de ce cachet. Il l’a vu sur des caisses, dans le port de Sentinelle. Le Thalmor fait donc passer ses achats en cachette par une ville où tout le monde le déteste.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Quelqu’un connaît deux noms">
        <p>
          C’est la scène à ne pas manquer. La carte du dossier est couverte de signes que personne ne comprend au village, et les personnages apprennent ici que deux personnes savent les lire.
        </p>
        <p>
          Jouez cette conversation dès que le groupe est au calme, par exemple dans la salle du fond ou au sanctuaire. Elle ne prend pas de cran. Si les personnages doivent s’enfuir avant, gardez-la pour les adieux, à la fin du chapitre.
        </p>
        <p>
          Une seule personne donne les deux noms. C’est Ammar s’il est là, et S’rifa s’il n’est pas là. Si elle est fâchée avec le groupe, c’est Riven Sloane, le faussaire. Lisez seulement le passage qui vous concerne.
        </p>

        <BookHeading>Si Ammar est avec le groupe</BookHeading>
        <p>
          Ammar est le comptable que les personnages ont sauvé au fort. On lui a bandé les côtes, il a dormi une heure, et il peut enfin raconter son histoire.
        </p>
        <p>
          Il tenait les comptes d’un marchand à Sentinelle, un grand port de Lenclume, quand il a vu que des Hauts-Elfes achetaient de la vieille ferraille au prix de l’or. Il a volé trois feuilles qui le prouvaient et les a portées à l’Empire. L’Empire a eu peur d’une nouvelle guerre, et il a enfermé Ammar pour qu’il se taise.
        </p>
        <p>
          « Je croyais qu’ils me diraient merci. J’avais mis ma belle veste. Pardon, je reprends. Il y a deux personnes à qui je fais confiance. On s’écrivait, je ne les ai jamais vues. Celinne Fairmont travaille aux archives de Haltevoie. Salim Jarin est marchand au port de Sentinelle. Ils savent lire cette carte, tous les deux. »
        </p>
        <p>
          Si les joueurs demandent comment être sûrs d’eux, il a réfléchi à la question en prison. « Montrez-leur le dessin des trois plumes. S’ils vous disent qu’ils ne l’ont jamais vu, partez, c’est que quelqu’un les surveille. S’ils ferment la porte derrière vous, vous pouvez rester. »
        </p>

        <BookHeading>Si S’rifa a quelque chose à vendre</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> ouvre un œil, se lève de son banc et vient s’asseoir avec le groupe. Il y a quelques années, on l’a payée pour transporter en cachette des caisses marquées de trois plumes, et elle a compris cette nuit qu’elles étaient au Thalmor. Elle n’en a rien dit jusqu’ici, parce qu’elle a l’habitude de vendre ce genre de renseignement.
        </p>
        <p>
          « À l’époque, deux personnes posaient des questions sur ces caisses. Une dame des archives à Haltevoie, Celinne Fairmont. Et un gros monsieur du port de Sentinelle, Salim Jarin. Des gens comme ça, ils savent lire une carte. » Elle tend la main, paume ouverte. « S’rifa vous aide, alors vous aiderez S’rifa. Un service, plus tard. Dites oui tout haut. »
        </p>
        <p>
          Si on lui demande quel service, elle s’intéresse soudain au fond de son bol. « S’rifa ne sait pas encore. Vous ne finissez pas votre pain ? »
        </p>
        <p>
          Si les joueurs acceptent, notez-le, car elle viendra réclamer ce service au scénario 8. S’ils lui en ont déjà promis un au scénario 2, elle n’en demande pas un deuxième. S’ils refusent, elle se vexe et va bouder près du puits, et Riven Sloane prend sa place.
        </p>

        <BookHeading>Si S’rifa est fâchée et que Riven s’en mêle</BookHeading>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj> plie enfin sa lettre et quitte la table du coin. « Je peux ? » demande-t-il en s’asseyant. « Les trois plumes, sur l’avis, je les connais. L’hiver dernier, on m’a payé pour livrer six caisses à Sentinelle sans regarder dedans. Tobin travaillait avec moi. Il a regardé. »
        </p>
        <p>
          Il replie sa lettre une deuxième fois. « Ils l’ont tué. C’est moi qui suis allé le dire à sa femme. »
        </p>
        <p>
          Depuis, Riven cherche qui les payait, et il a découvert que deux autres personnes posaient les mêmes questions : Celinne Fairmont, aux archives de Haltevoie, et Salim Jarin, au port de Sentinelle. Il pense qu’elles sauront lire la carte. Il donne leurs noms sans rien demander en échange, parce qu’il veut que quelqu’un fasse payer la mort de son ami.
        </p>
        <p>
          Si les joueurs lui demandent pourquoi il ne va pas les voir lui-même, il répond après un silence. « Tout le monde sait que Tobin était avec moi. Quand j’entre quelque part, les gens arrêtent de parler. Vous, ils ne vous connaissent pas encore. »
        </p>

        <BookHeading>Si le groupe n’a pas la carte</BookHeading>
        <p>
          Les deux noms ne servent à rien sans la carte, alors vérifiez que le groupe l’a. Elle est dans le dossier, et S’rifa en a aussi une copie, qu’elle a peut-être donnée aux personnages au scénario 2. S’ils n’ont ni l’un ni l’autre, elle la leur donne maintenant.
        </p>
        <p>
          Trois semaines avant l’attaque, S’rifa se promenait la nuit dans le fort et elle est tombée sur le dossier. Elle a cru que la carte menait à un trésor, elle l’a recopiée, et elle porte la copie cousue dans sa veste depuis ce jour-là. Un peu gênée, elle défait la couture d’un coup de griffe et pose la feuille sur la table. Elle veut là aussi qu’on lui promette un service, mais une seule promesse suffit pour les deux noms et pour la carte.
        </p>
        <p>
          Elle a lu les deux autres feuilles et elle peut les raconter. La première était une liste interminable de morceaux de machines, avec des anneaux plus larges que des roues de chariot, à livrer près d’Alinor, la capitale des Hauts-Elfes. L’autre ordonnait de faire taire tous ceux qui avaient lu ces comptes, et elle était signée Vaelion Sul.
        </p>
        <p>
          Dites clairement aux joueurs que cette copie permet de trouver la ruine, mais que n’importe qui aurait pu la dessiner. Pour convaincre des gens importants, il leur faudra les vraies feuilles.
        </p>
        <Autrement titre="Si S’rifa est fâchée et que le groupe n’a pas la carte">
          <p>
            S’rifa a vendu sa copie à Riven Sloane pour deux septims, et elle lui a raconté ce qu’il y avait sur les deux autres feuilles. Riven donne la carte au groupe et lui répète tout ce qu’elle a dit.
          </p>
        </Autrement>

        <BookHeading>Haltevoie ou Sentinelle</BookHeading>
        <p>
          Celinne et Salim lisent la carte aussi bien l’un que l’autre, et les joueurs n’ont besoin d’en voir qu’un. Présentez-leur les deux villes, puis laissez-les en discuter entre eux.
        </p>
        <p>
          <strong>Haltevoie</strong> est au nord, en Hauteroche, une province de l’Empire. Comme l’Empire est en paix avec les Hauts-Elfes, le Thalmor s’y promène en plein jour et la garde est obligée de l’aider. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> y travaille au milieu des vieux registres, et elle voit passer tous ceux qui se renseignent sur les machines anciennes. Riven Sloane connaît un chemin pour y aller.
        </p>
        <p>
          <strong>Sentinelle</strong> est un grand port à l’ouest, en Lenclume. Le Thalmor n’a pas le droit d’y mettre les pieds, alors il y envoie des espions, et on ne sait jamais à qui on parle. <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> y achète et y vend toutes sortes de marchandises, et il pourra retrouver par où sont passées les caisses aux trois plumes. On y va avec les chariots de Ra’zzir.
        </p>
      </BookSection>

      <BookSection title="Trois marchands sans marchandise">
        <p>
          Jouez cette scène quand l’horloge est pleine. Si les personnages se sont séparés, demandez-leur d’abord où ils se retrouvent. Si le groupe a déjà quitté le village, il voit seulement, de loin, trois cavaliers descendre la rue, et vous passez aux « Adieux sous les palmiers ».
        </p>
        <ALire>
          <p>
            Vous entendez d’abord les chevaux. Ils descendent la rue au pas, et les conversations s’arrêtent sur leur passage. Au puits, une femme cesse de tirer sur sa corde, et son seau reste pendu à mi-hauteur. Trois hommes en manteaux presque neufs attachent leurs bêtes devant l’auberge.
          </p>
          <p>
            Le premier est un Haut-Elfe au visage aimable. Il salue les femmes, il s’excuse pour la poussière, il caresse le cou de son cheval. Les deux autres ne saluent personne. L’un surveille les fenêtres. L’autre marche droit vers le panneau d’affichage.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          Le chef est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, qui fouillait la salle des casiers au scénario 1 pour voler le dossier. Si les personnages l’y ont rencontré, ils se reconnaissent tout de suite. Il a fait du théâtre dans sa jeunesse et il adore se déguiser. Les deux autres sont des éclaireurs du Thalmor, avec une dague sous le manteau.
        </p>
        <p>
          Keld les a laissés passer. Quelques Hauts-Elfes ont fui le Thalmor et vivent du commerce en Lenclume, et Elyndor lui a juré qu’il était l’un d’eux.
        </p>
        <p>
          Elyndor doit reprendre le dossier. Si Larethil l’a déjà récupéré, elle a remarqué que le cachet de cire avait été recollé, et elle a compris que quelqu’un avait copié la carte. Il cherche alors cette copie et tous ceux qui l’ont vue. Il commence par l’auberge, où l’on devait laisser un mot pour toucher la prime. Depuis la salle du fond, on entend toute la conversation.
        </p>
        <p>
          « Nous cherchons des amis, dit Elyndor en posant une pièce sur le comptoir. Ils étaient près du fort quand il a brûlé, et nous sommes très inquiets. On n’aurait pas laissé un mot pour nous ? »
        </p>
        <p>« Non. Vous êtes marchands ? » demande Mara-Lys beaucoup trop fort, pour que le groupe l’entende.</p>
        <p>« De tissu, madame. »</p>
        <p>« Ça tombe bien, il me faut des rideaux. Montrez-moi ça. »</p>
        <p>
          Les sacoches d’Elyndor sont vides, et il se met à expliquer longuement qu’il a tout vendu en route. Pendant qu’il parle, les personnages doivent décider de ce qu’ils font.
        </p>
        <p>
          Les trois hommes n’attaqueront pas les premiers dans un village de soixante habitants. Si le faux avis de Riven est sur le panneau, ils le lisent, remontent à cheval et partent vers le sud. Il suffit alors que les personnages restent cachés.
        </p>
        <p>
          Sinon, ils fouillent les maisons une par une, en souriant et en s’excusant. Si le muletier a repéré la cachette du groupe et que personne ne l’a fait taire, il les y conduit tout droit.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’enfuir par la cave de l’auberge',
              suite: 'Il faut que Mara-Lys leur ait montré la trappe de la salle du fond. Le passage ressort dans les buissons, derrière l’enclos des bêtes. Il n’y a pas de jet à faire, et le muletier ne connaît pas ce chemin.'
            },
            {
              quoi: 'Se cacher sous l’autel de sœur Anara',
              suite: 'Il faut qu’Anara leur ait montré la dalle. Un éclaireur entre dans le sanctuaire, elle lui met dans les mains la bassine d’un malade, et il ressort très vite. Mais si le muletier a suivi le groupe, il va montrer la cachette aux trois hommes. Prévenez alors les joueurs qu’ils doivent sortir avant et se glisser entre les maisons.'
            },
            {
              quoi: 'Se glisser entre les maisons',
              test: 'Furtivité DD 12, tout le groupe',
              suite: 'Chaque personnage fait un jet. Si au moins la moitié du groupe réussit, tout le monde sort du village pendant que les trois hommes fouillent la maison d’à côté.',
              rate: 'un éclaireur les voit derrière l’enclos et il siffle les deux autres. Les personnages peuvent se battre sur place ou partir en courant. S’ils courent, ils s’échappent, mais le Thalmor saura à quoi ils ressemblent.'
            },
            {
              quoi: 'Demander à Keld de sonner la cloche',
              test: 'Discours DD 12',
              suite: 'Keld accepte de rassembler le village, mais il veut d’abord être sûr que ces hommes viennent du Thalmor. Si le groupe lui montre l’avis de recherche et son cachet, il le croit sans jet. Jouez « Keld sonne la cloche », juste après.',
              rate: 'il n’est pas assez sûr de lui pour mettre ses voisins en danger. Il laisse cinq minutes au groupe pour disparaître.'
            },
            {
              quoi: 'Les attaquer',
              suite: 'Jouez « Un combat autour du puits », un peu plus bas.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs ont prévenu Keld avant leur arrivée">
          <p>
            C’est une très bonne idée. Faites tout de suite le jet de Discours, ou passez-vous-en si le groupe montre l’avis à Keld. S’il est d’accord, il laisse les trois hommes descendre jusqu’à la place, puis il sonne. Jouez directement « Keld sonne la cloche ».
          </p>
        </Autrement>
        <Autrement titre="Si Elyndor est mort au fort">
          <p>
            Un vieux soldat du Thalmor prend sa place, avec les mêmes chiffres. Il a appris son texte par cœur, et il le récite en regardant ses bottes.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe est assis à la table de la fenêtre">
          <p>
            Les personnages voient arriver les cavaliers et ils ont juste le temps de sortir par la porte de la cour. Ils peuvent ensuite se glisser entre les maisons ou aller trouver Keld.
          </p>
        </Autrement>

        <BookHeading>Keld sonne la cloche</BookHeading>
        <p>
          Keld remonte à son poteau et tire sur la corde. Les portes s’ouvrent tout le long de la rue, et une vingtaine d’habitants sortent avec des fourches. Hadring arrive en courant, noir de charbon, ses douze lances dans les bras, et il les distribue aux premiers qui passent.
        </p>
        <p>
          Elyndor lève les mains et explique que c’est un malentendu. Personne ne l’écoute. Les habitants ramènent les trois hommes à pied jusqu’à la frontière et ils gardent leurs chevaux.
        </p>
        <p>
          Laissez les joueurs savourer leur victoire. Puis Keld revient les voir, et il a l’air inquiet. Ces trois hommes vont tout raconter à leurs chefs, et le Thalmor voudra se venger du village. Dès ce soir, les habitants monteront la garde à tour de rôle.
        </p>

        <BookHeading>Un combat autour du puits</BookHeading>
        <p>
          Au premier coup, les volets claquent et la place se vide. Les personnages se retrouvent seuls face aux trois hommes. Chacun d’eux s’enfuit quand il a perdu la moitié de sa Santé, et celui qui s’échappe ira décrire les personnages au Thalmor.
        </p>
        <p>
          Leurs chevaux sont attachés devant l’auberge. Si un joueur pense à les détacher avant le combat, les ennemis devront s’enfuir à pied et seront plus faciles à rattraper.
        </p>
        <Autrement titre="Si le groupe attrape un des trois hommes">
          <p>
            Il parle si on lui promet la vie sauve. Larethil l’a envoyé chercher les feuilles, ou la copie de la carte, et tous ceux qui les ont lues. L’ordre vient de plus haut, d’un mage nommé Vaelion Sul, et cet homme-là lui fait peur. Il sait qu’on achète de vieilles machines, mais on ne lui a jamais dit pourquoi. Ensuite, Keld le fait ramener à la frontière, et il décrira les personnages à ses chefs.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Keld voit des elfes frapper des gens à terre au milieu de son village. Il sonne la cloche sans rien demander à personne, et les trois hommes s’enfuient.
          </p>
          <p>
            Si un personnage avait le dossier sur lui, ils l’emportent. Mais ils ne trouvent pas la copie de la carte, bien cachée dans la doublure d’un vêtement, et l’aventure peut continuer.
          </p>
          <p>
            Sœur Anara remet tout le monde debout. Les personnages qui sont tombés à 0 Santé ont quand même une Blessure, comme d’habitude.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="Les trois faux marchands"
        liste={[
          { nom: 'Espion Elyndor', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'S’enfuit par les toits quand il a perdu la moitié de sa Santé.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il a une dague sous son manteau. S’enfuit quand il a perdu la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Adieux sous les palmiers">
        <p>
          Tout le monde se retrouve un peu plus loin sur la route de l’ouest, sous quelques palmiers, là où le chemin de Haltevoie se sépare de celui de Sentinelle. Ra’zzir y rassemble ses chariots. Si les joueurs ne sont pas allés chercher sa mule Perle, quelqu’un du village l’a fait à leur place.
        </p>
        <p>
          On ne risque plus rien ici, même si les faux marchands cherchent encore le groupe. Mara-Lys a fait semblant de craquer et leur a « avoué » que les fugitifs étaient partis vers le sud, et ils y sont allés au galop.
        </p>
        <p>
          Gardez un quart d’heure pour cette scène, qui termine l’acte I. Les joueurs doivent y choisir leur ville. Si personne ne leur a encore donné les noms de Celinne et de Salim, faites-le maintenant.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Deux hommes encore pâles serrent les dernières sangles des chariots, et une mule grise refuse d’avancer. Derrière vous, le village tient tout entier entre deux collines. En haut de la rue, un homme avec une lance est retourné s’asseoir sur son banc.
          </p>
          <p>
            Plus loin, au-dessus des montagnes, la fumée du fort monte encore. Hier soir, vous étiez enfermés là-haut. Ce matin, vous avez vos sacs à vos pieds, deux routes devant vous, et personne pour vous dire laquelle prendre.
          </p>
        </ALire>
        <p>
          La personne qui a donné les deux noms résume la situation, pour que tous les joueurs repartent avec les mêmes informations. Adaptez ces répliques à sa façon de parler.
        </p>
        <p>
          « Le Thalmor a brûlé un fort entier pour trois feuilles de papier. Il construit quelque chose près d’Alinor, sa capitale, et on ne sait pas quoi. Il s’intéresse aussi à une ruine, l’Airain creux, et on ne sait pas pourquoi. Et un certain Vaelion Sul veut faire tuer tous ceux qui ont lu ces feuilles. »
        </p>
        <p>
          Un joueur demandera sûrement s’il ne vaut pas mieux aller se cacher. « Où ça ? L’Empire était au courant, et il a mis en prison l’homme qui l’avait prévenu. Les elfes vous chercheront tant que vous serez les seuls à connaître leur secret. Trouvez ce qu’il y a dans cette ruine et racontez-le à tout le monde. Après, ils n’auront plus de raison de vous faire taire. »
        </p>
        <p>
          Un autre proposera peut-être de tout raconter aux Rougegardes dès maintenant. « Raconter quoi ? Qu’on achète de la ferraille, et qu’il y a une ruine quelque part ? Allez d’abord faire lire cette carte. »
        </p>

        <BookHeading>Ammar donne la moitié d’un petit bâton en os</BookHeading>
        <p>
          Si Ammar est avec le groupe, il s’arrête ici. Trop d’espions connaissent son visage, et les personnages se feraient arrêter avec lui aux portes de la ville. Ra’zzir va le cacher sous ses tapis et le déposer chez des cousins, dans une halte de caravanes.
        </p>
        <p>
          « Je ne sais pas ce qu’on dit dans ces cas-là, murmure-t-il. Vous n’étiez pas obligés de venir me chercher. »
        </p>
        <p>
          Il sort de sa manche la moitié d’un petit bâton en os, fendu dans la longueur, et il la donne au personnage le plus proche. Les caravaniers se servent de ces bâtons pour reconnaître les amis de leurs amis. « L’autre moitié est en ville. Je l’avais envoyée avec ma première lettre. Si les deux morceaux s’emboîtent, on saura que vous venez de ma part. »
        </p>
        <p>
          Si Ammar n’est pas là, le groupe a déjà cet objet, parce qu’Ammar l’a laissé tomber devant les personnages quand les soldats l’ont emmené. S’rifa ou Riven leur explique alors à quoi il sert.
        </p>
        <p>
          Dites aux joueurs de garder ce morceau précieusement. Celinne ou Salim, selon la ville qu’ils choisissent, a l’autre moitié. S’ils lui montrent la leur, ils auront +2 à leur premier jet de Discours avec elle ou lui.
        </p>

        <BookHeading>S’rifa leur dit au revoir</BookHeading>
        <p>
          S’rifa a ses propres affaires à reprendre et elle part de son côté. « Vous avez de l’eau ? Prenez-en plus. Non, plus que ça. » Elle remplit une gourde elle-même, puis elle serre tout le monde dans ses bras, ce qu’elle n’avait encore jamais fait. Si elle est fâchée, elle ne vient pas et vous sautez ce passage.
        </p>
        <p>
          En serrant tout le monde, elle a volé un petit objet à l’un des personnages. N’en dites rien aux joueurs, choisissez l’objet et notez-le. Elle viendra le rendre au scénario 15, tout à la fin de la campagne.
        </p>

        <BookHeading>Dix jours de voyage</BookHeading>
        <p>
          Il ne se passe rien de grave en chemin, et vous pouvez raconter le voyage en quelques phrases. À l’arrivée, tout le monde a retrouvé sa Santé et sa Magie, et les Blessures sont guéries.
        </p>
        <p>
          <strong>S’ils vont à Sentinelle,</strong> ils voyagent avec Ra’zzir et dorment dans ses chariots. S’ils lui ont ramené sa mule, il leur offre le voyage. Sinon, ils le paient en montant la garde la nuit et en déchargeant les tapis.
        </p>
        <p>
          <strong>S’ils vont à Haltevoie,</strong> Riven Sloane les guide par un petit chemin de montagne. Le soir, il leur fabrique de faux papiers à la lumière d’une bougie, et ces papiers leur donneront +2 en Discours face aux gens de la ville. Il les quitte avant d’arriver aux portes.
        </p>

        <BookHeading>Une lettre de la sergente Dalia</BookHeading>
        <p>
          Jouez cette petite scène seulement si le groupe a aidé la sergente Dalia au scénario 1. C’est la soldate du fort qui a inscrit les personnages sur la liste des morts pour les protéger. Au bout d’une semaine de voyage, un cavalier les rattrape avec un billet d’elle. C’est Keld qui lui a indiqué la route.
        </p>
        <p>
          « Vous êtes toujours morts sur mon registre, comme promis. On nous a ordonné de dire que le fort avait brûlé par accident. Un homme du Conseil des Anciens est venu lire la liste des prisonniers. Il cherchait un nom qui n’y était pas. Faites attention à vous. Dalia. »
        </p>
        <p>
          Le Conseil des Anciens gouverne l’Empire avec l’empereur. L’homme cherchait le nom d’Ammar. Il venait de la part du conseiller Daro, qui avait fait enfermer Ammar en secret et qui a peur que ça se sache.
        </p>
        <p>
          Si les joueurs ont pris la lettre dans le bureau du capitaine Varo, au fort, ils connaissent déjà le nom de Daro et ils peuvent faire le lien. Sinon, ils comprendront au moins que quelqu’un de puissant s’inquiète aussi dans l’Empire. Ils rencontreront Daro au scénario 8.
        </p>

        <BookHeading>Les remparts au bout de la route</BookHeading>
        <p>
          Que cette lettre arrive ou non, terminez de la même façon. Le dixième jour, les personnages voient des remparts au bout de la route, et une longue file de gens qui attend devant la porte. Le scénario 4 commence là.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Avant de ranger les dés, demandez aux joueurs ce que leurs personnages vont faire en ville. Ils devraient répondre qu’ils cherchent une personne capable de lire la carte de l’Airain creux, la ruine qui intéresse le Thalmor. S’ils hésitent, rappelez-le-leur.
        </p>
        <p>
          Donnez ensuite les récompenses. Chaque personnage gagne +1 dans une compétence dont il s’est servi aujourd’hui, et encore +1 parce que l’acte I est fini.
        </p>
        <p>
          Enfin, cochez ce qui s’est passé à votre table. Plusieurs lignes parlent de l’Attention, un compteur que vous utiliserez en ville et qui montre à quel point le Thalmor est sur la trace du groupe.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe part pour Haltevoie.', change: 'Il va voir l’archiviste Celinne Fairmont. Les faux papiers de Riven donnent +2 en Discours face aux gens de la ville.', quand: 'Scénario 4' },
            { fait: 'Le groupe part pour Sentinelle.', change: 'Il va voir le marchand Salim Jarin. S’il a ramené la mule de Ra’zzir, il sait peut-être déjà que les caisses aux trois plumes passent par le port.', quand: 'Scénario 4' },
            { fait: 'Le groupe a les trois feuilles du dossier.', change: 'Il peut prouver ce qu’il raconte, et le Thalmor veut les lui reprendre.', quand: 'Acte II' },
            { fait: 'Le groupe a seulement la copie de la carte.', change: 'Il peut trouver la ruine, mais il ne peut rien prouver. Le Thalmor cherche tous ceux qui ont lu les feuilles.', quand: 'Acte II' },
            { fait: 'Le groupe a gardé l’avis de recherche.', change: 'Le cachet aux trois plumes l’aidera à convaincre Celinne ou Salim.', quand: 'Scénario 4' },
            { fait: 'Le portrait était ressemblant, ou un faux marchand a vu le groupe et a pu le raconter.', change: 'Le Thalmor connaît leurs visages. Ils commencent avec 1 point d’Attention. Si les deux sont vrais, ça ne fait quand même qu’un seul point.', quand: 'Scénario 4' },
            { fait: 'L’avis était vague et aucun faux marchand ne les a vus.', change: 'Ils commencent avec 0 point d’Attention.', quand: 'Scénario 4' },
            { fait: 'Riven a écrit le faux avis.', change: 'Le groupe lui doit un service. Riven voudra connaître le nom de l’homme qui payait pour les caisses, parce que son ami Tobin en est mort.', quand: 'Fin du scénario 5' },
            { fait: 'Le groupe a promis un service à S’rifa.', change: 'Il existe un ordre d’arrestation à son nom. Elle demandera au groupe de le faire disparaître.', quand: 'Scénario 8' },
            { fait: 'Ammar est parti avec Ra’zzir.', change: 'Il est à l’abri. Il donnera de ses nouvelles, et on le reverra à la fin.', quand: 'Scénarios 5 et 15' },
            { fait: 'Keld a sonné la cloche, ou on s’est battu sur la place.', change: 'Le Thalmor viendra se venger du village. Les habitants tiendront bon, grâce à leurs tours de garde et aux lances de Hadring.', quand: 'Scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
