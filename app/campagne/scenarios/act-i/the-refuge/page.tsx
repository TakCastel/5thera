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
          Les personnages se sont évadés de prison et ils ont couru toute la nuit dans la montagne. Au matin, ils arrivent enfin quelque part : c’est Puits-Maigre, un petit village avec un puits et une auberge, le Seau percé. Ils vont pouvoir manger, se faire soigner et trouver des armes.
        </p>
        <p>
          Ils ont surtout une question à poser. Leurs ennemis tiennent énormément à une carte que personne dans le groupe ne sait lire. Au village, quelqu’un va leur donner le nom de deux personnes qui savent la lire, et qui habitent deux villes différentes. À la fin de la séance, les joueurs choisissent une des deux villes et partent en voyage.
        </p>
        <p>
          Mais ils ne peuvent pas traîner. Trois ennemis déguisés en marchands arriveront dans deux ou trois heures. Si le groupe reste longtemps, il se fait des amis et il repart en pleine forme. S’il part tôt, il évite les faux marchands. C’est aux joueurs de choisir.
        </p>
      </BookSection>

      <BookSection title="Ce qui s’est passé avant">
        <p>
          Hier soir, des soldats hauts-elfes ont attaqué Fort Brisegrès, la prison où se trouvaient les personnages. Ils obéissent au Thalmor, le parti qui gouverne les Hauts-Elfes. Ils venaient chercher un prisonnier, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. C’est un comptable qui leur avait volé trois feuilles très gênantes.
        </p>
        <p>
          Ces trois feuilles sont rangées dans un étui en cuir qu’on appelle « le dossier ». La première est une longue liste de morceaux de vieilles machines, que les Hauts-Elfes achètent en secret. La deuxième est une carte qui mène à une ruine, l’Airain creux. La troisième est un ordre : il faut faire taire tous ceux qui ont lu les deux autres.
        </p>
        <p>
          Les personnages sont donc des témoins à supprimer, même s’ils n’ont pas le dossier sur eux. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commandait l’attaque, les a poursuivis toute la nuit. Au lever du jour, elle a dû faire demi-tour, parce que le village est en Lenclume, un pays où un soldat du Thalmor risque de se faire tuer. Elle envoie donc des hommes déguisés.
        </p>
      </BookSection>

      <BookSection title="Le village de Puits-Maigre">
        <p>
          Une soixantaine de personnes vivent ici. Il n’y a pas d’autre eau à une journée de marche, alors toutes les caravanes de marchands s’arrêtent au village, et c’est ce qui le fait vivre.
        </p>
        <p>
          Les habitants sont des Rougegardes. Il y a une soixantaine d’années, leurs grands-parents ont chassé les Hauts-Elfes du pays, et beaucoup en sont morts. L’Empire aurait dû les aider et il ne l’a pas fait, donc on n’aime ni les uns ni les autres. Ils aideront quand même les personnages. Mais ils savent que des soldats suivent souvent les fugitifs de près, et il faut qu’on sente leur peur quand vous les jouez.
        </p>
        <p>
          Le village est construit le long d’une seule rue en pente. On arrive par le haut. Il y a d’abord un gros rocher, et dans ce rocher on a creusé un petit sanctuaire, où une prêtresse soigne les malades. La forge est au milieu de la descente.
        </p>
        <p>
          En bas, la rue arrive sur une place avec le puits. L’auberge du Seau percé donne sur cette place. Derrière l’auberge, il y a une cour pour les chariots, puis un enclos pour les bêtes. De l’autre côté de la place, une route sort du village vers l’ouest.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <RuleBox title="Le temps qui reste avant les faux marchands" label="Règle">
          <p>
            Comme au scénario 1, dessinez un cercle et coupez-le en parts. Chaque part s’appelle un cran et représente une demi-heure. C’est l’horloge du village. Quand le groupe passe du temps quelque part, vous coloriez une part.
          </p>
          <p>
            Pour savoir combien de parts dessiner, regardez la Distance que vous avez notée à la fin du scénario 2. C’est l’avance que le groupe avait sur ses poursuivants.
          </p>
          <p><strong>Distance 5 :</strong> six crans.</p>
          <p><strong>Distance 3 ou 4 :</strong> cinq crans.</p>
          <p><strong>Distance 1 ou 2 :</strong> quatre crans. C’est pareil si le groupe a été capturé pendant la nuit.</p>
          <p>
            Quatre choses prennent du temps au village : manger à l’auberge, se faire soigner, passer à la forge et aller chercher une mule perdue. Chacune coûte 1 cran. Dites-le toujours aux joueurs avant qu’ils décident.
          </p>
          <p>
            Le groupe peut se séparer. Si deux personnages vont chez la guérisseuse pendant que les autres sont à la forge, ça ne coûte qu’un seul cran. Mais chacun ne profite que de l’endroit où il est allé.
          </p>
          <p>
            Les joueurs vont demander combien ils ont d’argent. S’ils ont gardé leurs affaires, dites que le groupe a une vingtaine de septims, les pièces d’or du pays. Sinon, ils n’ont rien et ils paient en travaillant. Ne comptez pas les petites dépenses.
          </p>
          <p>
            <strong>Quand tout est colorié,</strong> les faux marchands entrent dans le village. Jouez « Les faux marchands arrivent », plus bas.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Keld garde l’entrée du village">
        <p>
          Quand les joueurs sont prêts, lisez-leur l’arrivée au village.
        </p>
        <ALire>
          <p>
            Ça sent le pain chaud. Vous n’avez rien mangé depuis hier. Le chemin contourne un gros rocher, et derrière vous découvrez une rue de terre qui descend entre des maisons basses aux murs jaunes. Tout en bas, des femmes bavardent autour d’un puits.
          </p>
          <p>
            Une petite fille vous fait bonjour de la main. Sa mère la rattrape par le col et la fait rentrer. Un homme se lève de son banc, prend sa lance et vient se mettre au milieu de la rue. Il regarde vos poignets, puis la route derrière vous.
          </p>
        </ALire>
        <p>
          Cet homme, c’est <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj>, le guetteur du village. Il surveille la route, comme son père avant lui. À côté de son banc, une cloche est accrochée à un poteau. Il la sonne quand il y a un danger, et tous les voisins arrivent.
        </p>
        <p>
          Les personnages ont porté des fers pendant des semaines et ça se voit sur leurs poignets. Keld a donc compris d’où ils sortent. Leur passé ne l’intéresse pas. Il veut seulement savoir si des soldats vont arriver derrière eux.
        </p>
        <p>
          « Vous venez du fort. Ne dites pas non, il n’y a rien d’autre, là-haut. On a vu l’incendie d’ici. Ma sœur m’a tiré du lit, elle croyait que c’était la forge. » Il regarde encore la route. « Ce que vous avez fait avant, c’est votre affaire. Est-ce qu’il y a des soldats derrière vous ? »
        </p>
        <p>
          Il leur demande aussi comment ils s’appellent. C’est là que servent les faux noms choisis à la fin du scénario 2. Si un personnage donne le vrai, notez-le, parce qu’il est peut-être écrit sur une affiche un peu plus bas dans la rue.
        </p>
        <p>
          Si Keld se méfie du groupe, il le surveille toute la matinée. Tant qu’il surveille, le DD des jets de Furtivité au village, c’est-à-dire le chiffre à atteindre, augmente de 2. Ça ne compte qu’une fois, même si les personnages lui donnent plusieurs raisons de se méfier.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Keld fait la grimace, il demande combien il y a de soldats, puis il les laisse passer. Il se souviendra qu’ils ont été honnêtes. Quand les faux marchands seront là, le groupe aura +2 pour lui demander de les chasser.'
            },
            {
              quoi: 'Mentir',
              suite: 'Il n’en croit pas un mot. Il les laisse entrer quand même, mais il va les surveiller.'
            },
            {
              quoi: 'Passer par le sentier du nord pour l’éviter',
              suite: 'Ce petit sentier part avant le rocher, fait le tour des maisons et arrive derrière l’auberge. Keld ne les voit pas tout de suite. Une heure plus tard, il les remarque sur la place et se met à les surveiller.'
            }
          ]}
        />

        <BookHeading>Fenn rentre chez lui</BookHeading>
        <p>
          Au scénario 2, les personnages ont trouvé un jeune soldat blessé dans un buisson d’épines. Il s’appelle Fenn, il a dix-sept ans, et il est né à Puits-Maigre. Keld l’a vu grandir. Si Fenn est avec le groupe, Keld le reconnaît de loin et il baisse sa lance.
        </p>
        <p>« Ta mère te croit mort. Elle a passé la nuit dehors à regarder brûler ce fort. »</p>
        <p>« C’est eux qui m’ont ramené », dit Fenn. Il veut ajouter quelque chose, mais il se met à pleurer.</p>
        <p>
          « Bon. Viens. On va passer par derrière, tu ne vas pas la retrouver comme ça devant tout le monde. »
        </p>
        <p>
          Keld ne pose pas d’autre question et le groupe peut entrer. La nouvelle fait vite le tour des maisons, et tout le monde est content. Le groupe a +2 à son premier jet de Discours au village.
        </p>
        <Autrement titre="Si le groupe a abandonné Fenn dans la montagne">
          <p>
            Keld leur demande : « On a un petit d’ici qui était soldat, là-haut. Fenn. Vous ne l’auriez pas vu ? »
          </p>
          <p>
            Si les personnages avouent qu’ils l’ont laissé, Keld ne répond rien et il va prévenir la mère. Il les laisse quand même boire et manger. Mais ils n’auront pas de +2 pour lui demander de chasser les faux marchands, même s’ils lui ont dit la vérité sur les soldats.
          </p>
          <p>
            S’ils mentent, une femme vient leur poser la même question une heure plus tard, près du puits. C’est la mère de Fenn.
          </p>
        </Autrement>

        <BookHeading>Ce qu’on raconte sur eux au village</BookHeading>
        <p>
          Au scénario 1, un autre soldat, Quintus, était coincé sous une poutre dans l’infirmerie en feu. Si les personnages sont entrés dans cette pièce, des soldats ont vu ce qu’ils ont fait. Pendant la nuit, ces soldats l’ont raconté à un muletier qu’ils ont croisé sur la route, avant la frontière. Un muletier, c’est un marchand qui voyage avec des mules. Il est arrivé à l’auberge ce matin et il répète l’histoire à tout le monde.
        </p>
        <p>
          Si le groupe a sauvé Quintus, on parle des prisonniers qui sont entrés dans le feu pour aider un gamin. Les gens leur sourient dans la rue, et l’aubergiste les aidera sans discuter.
        </p>
        <p>
          S’il l’a abandonné, on parle des évadés qui ont regardé brûler un garçon de dix-neuf ans. Personne ne les dénoncera, mais personne ne leur fera de cadeau. Pour chaque service, il faut d’abord payer quelques pièces, ou faire une corvée qui prend 1 cran de plus.
        </p>
        <p>
          S’il n’est jamais entré dans l’infirmerie, le muletier parle seulement de l’incendie, et ça ne change rien pour le groupe.
        </p>
      </BookSection>

      <BookSection title="Un avis de recherche sur la place">
        <p>
          Les personnages ont faim, ils vont donc sûrement descendre tout droit vers l’auberge. Pour y aller, ils traversent la place et ils passent devant le panneau où l’on accroche les annonces du village. Une des feuilles est toute neuve. C’est un avis de recherche, et c’est d’eux qu’il parle.
        </p>
        <p>
          Demandez un jet de Perception DD 10. S’il est réussi, les personnages voient l’avis avant tout le monde. S’il est raté, un enfant est déjà en train de le lire à voix haute, et le muletier écoute.
        </p>
        <p>
          Voici ce qu’il y a dessus. On offre deux cents septims, une belle somme en pièces d’or, à la personne qui aidera à retrouver des « voleurs et incendiaires ». Pour toucher l’argent, il suffit de laisser un mot à l’auberge pour « des marchands de passage ».
        </p>
        <p>
          C’est Larethil qui a fait écrire l’avis pendant la nuit. Elle a payé un homme du pays pour venir le clouer ici à cheval, au petit matin. Elle s’est bien gardée de le signer du nom du Thalmor, parce que les habitants l’auraient déchiré tout de suite. L’aubergiste, elle, ne sait pas qu’on se sert de son auberge.
        </p>
        <p>
          Il y a quand même un indice. En bas de la feuille, un cachet de cire montre trois plumes autour d’un œil. C’est le même dessin que sur l’étui du dossier. Larethil n’avait que ce cachet sous la main, et elle s’est dit que personne ne le connaîtrait au village. Décrivez bien ce dessin aux joueurs.
        </p>
        <p>
          Regardez ensuite vos notes des deux premiers scénarios pour savoir si leur portrait est ressemblant. Il l’est dans quatre cas :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>L’espion Elyndor a vu leurs visages au fort, quand il volait le dossier dans la salle des casiers.</li>
          <li>Ils ont volé les clés de Brolin, le gardien des cachots, et ils l’ont laissé sur place.</li>
          <li>Ils ont laissé Fenn aux soldats dans la montagne.</li>
          <li>Ils ont été capturés pendant la nuit.</li>
        </ul>
        <p>
          Dans tous les autres cas, l’avis parle seulement de gens en haillons, et ça pourrait être n’importe qui.
        </p>
        <p>
          Leurs vrais noms sont écrits aussi. Il y a une exception : au fort, si le groupe a aidé la sergente Dalia, elle les a inscrits parmi les morts. Dans ce cas, il n’y a aucun nom sur l’avis.
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher l’avis',
              suite: 'Plus personne ne pourra le lire, et le groupe garde la feuille. Elle est utile : grâce au cachet, Keld croira tout de suite que les faux marchands viennent du Thalmor. Elle servira encore en ville, au scénario 4. Par contre, un enfant a vu les personnages l’arracher et il va le raconter à tout le monde.'
            },
            {
              quoi: 'Le laisser en place',
              suite: 'Personne ne remarque les personnages. Mais le muletier finira par lire l’avis, et il a besoin d’argent.'
            },
            {
              quoi: 'Le remplacer par un faux',
              test: 'Vol à la tire DD 12',
              suite: 'Un faussaire, Riven Sloane, est assis à l’auberge. Si les personnages lui parlent de l’avis, il propose d’en écrire un autre pendant qu’ils mangent. Le sien décrit des gens complètement différents, partis vers le sud. Le jet sert à échanger les deux feuilles sans se faire voir. Le groupe garde le vrai avis, et il doit maintenant un service à Riven.',
              rate: 'le faux est en place, mais un habitant a vu l’échange. Il veut dix septims, sinon il racontera tout aux faux marchands.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Un repas à l’auberge du Seau percé">
        <p>
          L’auberge a une grande salle avec cinq tables et un comptoir. Au fond, une porte mène à une petite salle plus tranquille. Une autre porte, au bout du comptoir, donne sur la cour des chariots.
        </p>
        <p>
          Si les personnages mangent ici, ça leur coûte 1 cran, et chacun regagne 1d6 de Santé et 2 de Magie.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          La patronne s’appelle <Pnj slug="mara-lys">Mara-Lys</Pnj>. C’est une femme solide d’une quarantaine d’années. Son mari est mort et elle élève seule son fils Joss, un petit garçon qui dit tout ce qu’il voit. Elle ne refuse jamais une soupe à quelqu’un qui a faim. Mais elle a peur pour Joss, et elle veut savoir quel danger les personnages apportent chez elle.
        </p>
        <p>
          « Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. » Elle les compte du doigt. « Le fort, c’est vous ? »
        </p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>
          « Je vois bien. Va chercher de l’eau. » Elle attend qu’il soit sorti. « J’ai du pain et il me reste de la soupe d’hier. Vous mangerez, de toute façon. Mais mon fils dort juste au-dessus de cette salle. Alors dites-moi qui vous cherche. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Rassurer Mara-Lys',
              test: 'Discours DD 10',
              suite: 'Elle les installe dans la salle du fond, où personne ne peut les voir. Puis elle soulève un tapis et leur montre une trappe. En dessous, il y a une cave, et de la cave un passage mène dehors, dans des buissons derrière l’enclos des bêtes. « Si des gens louches arrivent, vous filez par là. » Si le groupe a sauvé Quintus, elle fait tout ça sans jet.',
              rate: 'elle leur sert à manger, mais à la table de la fenêtre, où toute la place les voit. Et elle envoie Joss prévenir Keld. À partir de maintenant, le guetteur les surveille.'
            },
            {
              quoi: 'Poser quelques pièces sur la table',
              suite: 'Elle regarde les pièces, puis leurs visages, et elle leur ouvre la salle du fond. Elle ne leur parle pas de la trappe. Pour ça, il faut qu’elle leur fasse confiance.'
            }
          ]}
        />
        <p>
          Pendant le repas, présentez les autres clients. Ils vont tous servir dans la suite.
        </p>
        <p>
          Au comptoir, un homme-chat très élégant boit du thé. C’est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand khajiit. Les chariots de la cour sont à lui. À côté de lui, le muletier raconte l’incendie du fort pour la dixième fois.
        </p>
        <p>
          À la table du coin, un homme lit une lettre, mais il ne tourne jamais la page. C’est <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le faussaire. Il gagne sa vie en fabriquant de faux papiers, et il écoute tout ce que disent les personnages.
        </p>
        <p>
          Enfin, quelqu’un dort sur un banc, les bras croisés sur sa veste. C’est <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite qui était dans la cellule d’en face au scénario 1. Elle est arrivée au village un peu avant les personnages, et elle fait semblant de dormir.
        </p>
        <Autrement titre="Si S’rifa est fâchée avec le groupe">
          <p>
            C’est le cas si les personnages sont partis sans elle au scénario 1. C’est aussi le cas si, au scénario 2, ils ont fait crier Fenn pour attirer les soldats, ou s’ils ont donné le nom de S’rifa à Larethil.
          </p>
          <p>
            Elle est déjà passée à l’auberge ce matin et elle n’est pas restée. Le banc est vide. Un peu plus bas, vous verrez que quelqu’un d’autre peut la remplacer.
          </p>
        </Autrement>

        <BookHeading>Le muletier veut toucher la prime</BookHeading>
        <p>
          Le muletier doit de l’argent à la moitié des marchands de la région. Les deux cents septims de l’avis de recherche le sauveraient. S’il a lu l’avis, ou s’il l’a entendu lire, il finira par comprendre que c’est le groupe qu’on cherche.
        </p>
        <p>
          Si le portrait est ressemblant, ou si un personnage se présente avec un vrai nom qui est écrit sur l’avis, il les reconnaît dès le premier cran. Si l’avis est vague, il lui faut trois crans.
        </p>
        <p>
          Montrez aux joueurs qu’il se passe quelque chose. Quand ils sortent de l’auberge, par exemple, le muletier sort juste après eux. Il fait semblant de serrer une sangle sur sa mule, et ça fait cinq minutes qu’il serre la même.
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
              suite: 'Il devient tout pâle. Il ne savait pas que c’étaient les Hauts-Elfes qui payaient, et son grand-père est mort à la guerre contre eux. Il ne dira rien.'
            },
            {
              quoi: 'Le laisser faire',
              suite: 'Il les suit de loin et il repère l’endroit où ils se cachent. Quand les faux marchands arriveront, il le leur montrera.'
            }
          ]}
        />
        <p>
          Si les joueurs préfèrent le menacer, il promet tout ce qu’ils veulent. Mais dès que les faux marchands sont là, il se sent protégé et il parle. S’ils l’enferment quelque part, il ne dira rien, mais quelqu’un du village finira par l’entendre taper et Keld surveillera le groupe.
        </p>
      </BookSection>

      <BookSection title="Trois habitants peuvent les aider">
        <p>
          Au village, les personnages peuvent encore se faire soigner, trouver des armes, ou rendre service à un marchand qui les emmènera en voyage. Chacune de ces visites prend 1 cran. Mettez l’horloge devant les joueurs et laissez-les se répartir.
        </p>

        <BookHeading>Sœur Anara soigne les blessés</BookHeading>
        <p>
          Le sanctuaire est la petite pièce creusée dans le gros rocher, à l’entrée du village. Il y fait frais. Au fond, il y a un autel dédié à Mara, la déesse de la compassion. Quatre paillasses servent de lits. Deux sont occupées par des caravaniers qui ont la fièvre. Ils travaillent pour Ra’zzir, le marchand khajiit de l’auberge.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj> est la prêtresse. C’est une petite femme ronde de soixante ans, et elle soigne tout le monde sans demander ce qu’on a fait. Elle a une seule règle : on laisse ses armes à l’entrée.
        </p>
        <p>
          Pendant qu’elle travaille, elle parle beaucoup, et elle finit par poser une vraie question. « Vous étiez enfermés, vous. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant que vous êtes dehors, vous allez faire quoi ? Je ne parle pas de ce soir. »
        </p>
        <p>
          Laissez les joueurs prendre leur temps pour répondre. Ils n’ont pas arrêté de courir depuis le début, et c’est une bonne occasion de dire qui est leur personnage et ce qu’il veut.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se faire soigner',
              prix: '1 cran',
              suite: 'Anara s’occupe d’un seul personnage à la fois. Elle lui rend toute sa Santé, ou elle guérit une Blessure. En échange, elle demande qu’on lui apporte deux seaux d’eau du puits. Elle a mal à la hanche et elle ne peut plus les monter elle-même.'
            },
            {
              quoi: 'Répondre franchement à sa question',
              suite: 'Même « je n’en sais rien » lui convient, du moment que c’est sincère. Elle hoche la tête et elle pousse une dalle sous l’autel. Il y a un trou en dessous. Six personnes peuvent s’y cacher en se serrant. « Au cas où », dit-elle.'
            }
          ]}
        />

        <BookHeading>Hadring leur donne des armes</BookHeading>
        <p>
          La forge est au milieu de la rue. Le forgeron, <Pnj slug="hadring">Hadring</Pnj>, est un grand gaillard blond aux bras couverts de vieilles brûlures. Il parle peu. Il vient de Bordeciel, un pays froid très au nord.
        </p>
        <p>
          Il déteste le Thalmor, et il a une bonne raison. Son frère priait Talos, un dieu que le Thalmor a fait interdire. Un matin, des soldats elfes sont venus chercher ce frère, et Hadring ne l’a jamais revu. Depuis, il cache douze lances sous son tas de charbon, pour le jour où les elfes viendront ici.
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
              suite: 'Le groupe en a peut-être pris une à un soldat pendant la nuit. Hadring est ravi, il la cloue au-dessus de sa porte. Pour la peine, il donne une arme et une armure légère à tout le monde, même à ceux qui ne sont pas venus.'
            },
            {
              quoi: 'Lui lire la liste d’achats du dossier',
              suite: 'C’est la liste des morceaux de vieilles machines que les Hauts-Elfes achètent en secret. Hadring s’y connaît en métal. Il s’arrête de taper et il fait relire deux fois la taille des anneaux.'
            }
          ]}
        />
        <p>
          Si on lui lit la liste, voici ce qu’il répond. « Non, les gros. Relisez les gros. » Il compte sur ses doigts, il se trompe, il recommence. « Ça, c’est pour une articulation, comme un genou. J’ai travaillé à la mine, j’en ai vu, des machines. Il n’y en a pas une qui aurait besoin de ça. Il faudrait qu’elle soit plus grande que votre fort. »
        </p>
        <p>
          Il a raison. Les Hauts-Elfes reconstruisent un géant de métal, le Numidium, qui peut écraser une ville en marchant dessus. Ne dites pas ce nom aux joueurs. Laissez-les imaginer une machine plus grande qu’un fort. Ils la verront pour de vrai au scénario 10.
        </p>

        <BookHeading>Ra’zzir a perdu sa mule</BookHeading>
        <p>
          Ra’zzir, le marchand khajiit de l’auberge, devrait déjà être reparti avec ses chariots. Mais pendant l’orage de cette nuit, une de ses mules s’est sauvée. Elle s’appelle Perle, et elle est tombée dans une ravine, à un quart d’heure du village. Les deux hommes qui s’occupent des bêtes sont au lit avec la fièvre, chez sœur Anara. Et Ra’zzir n’a plus l’âge de descendre dans une ravine.
        </p>
        <p>
          Il dit à tout le monde qu’il adore cette bête, et c’est vrai. Il ne dit pas qu’elle portait aussi ses carnets. Ra’zzir aide des fugitifs à passer la frontière, cachés dans ses chariots, et tous leurs noms sont écrits dedans. Si quelqu’un d’autre les trouve, ces gens sont en danger.
        </p>
        <p>
          Comme beaucoup de Khajiits, il dit son nom au lieu de dire « je ». « Ra’zzir voit que vous venez des collines. Des gens qui savent grimper, donc. Il y a une mule grise au fond d’une ravine, on l’entend braire d’ici. Elle s’appelle Perle. Ra’zzir donnerait beaucoup pour la revoir. Et les sacoches aussi, tant qu’on y est. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Aller chercher Perle',
              test: 'Survie ou Athlétisme DD 10',
              prix: '1 cran',
              suite: 'La mule est coincée sur un rebord, au milieu de la pente, et elle essaie de mordre ceux qui l’approchent. Une fois Perle ramenée, Ra’zzir propose aux personnages de les emmener dans ses chariots jusqu’à la ville de Sentinelle. S’ils préfèrent aller ailleurs, il leur donne de l’eau et des provisions.',
              rate: 'Perle est sauvée, mais un carnet est resté au fond de la ravine. Il faut 1 cran de plus pour aller le chercher. Et si les personnages voyagent avec Ra’zzir, il leur demandera de monter la garde une nuit.'
            },
            {
              quoi: 'Lui montrer le dessin des trois plumes',
              suite: 'C’est le cachet qu’on voit sur le dossier et sur l’avis de recherche. Si on lui a ramené sa mule, Ra’zzir raconte ce qu’il sait. Il a vu ce dessin sur des caisses, dans le port de Sentinelle. Le Thalmor fait donc passer ses achats en cachette par une ville où tout le monde le déteste.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Quelqu’un leur donne deux noms">
        <p>
          C’est la scène la plus importante du chapitre, parce que toute la suite de l’histoire en dépend. Les personnages ont besoin de quelqu’un qui sache lire la carte du dossier. Ici, ils apprennent que deux personnes en sont capables.
        </p>
        <p>
          Jouez cette conversation dès que le groupe est au calme, par exemple dans la salle du fond ou au sanctuaire. Elle ne prend pas de cran. Si les personnages doivent s’enfuir avant, elle aura lieu à voix basse dans une cachette, ou à la fin du chapitre, au moment des adieux.
        </p>
        <p>
          Une seule personne donne les deux noms, et ça dépend de votre partie. Si Ammar est là, c’est lui. Si Ammar n’est pas là, c’est S’rifa. Si S’rifa est fâchée avec le groupe, c’est Riven Sloane, le faussaire. Lisez seulement le passage qui vous concerne.
        </p>

        <BookHeading>Si Ammar est avec le groupe</BookHeading>
        <p>
          Ammar est le comptable que les personnages ont sauvé au fort. On lui a bandé les côtes, il a dormi une heure, et il est maintenant prêt à tout raconter.
        </p>
        <p>
          Il travaillait à Sentinelle, un grand port, pour un marchand. Dans les comptes, il a vu que des Hauts-Elfes achetaient de la vieille ferraille au prix de l’or. Il a trouvé ça louche, il a volé trois feuilles et il les a portées à l’Empire. L’Empire a eu peur d’une nouvelle guerre, et il a jeté Ammar en prison pour qu’il se taise.
        </p>
        <p>
          « Je croyais qu’ils me diraient merci. J’avais mis ma belle veste. » Il secoue la tête. « Écoutez. Il y a deux personnes à qui je fais confiance. On s’écrivait, je ne les ai jamais vues. Celinne Fairmont travaille aux archives de Haltevoie. Salim Jarin est marchand au port de Sentinelle. Ils savent lire cette carte, tous les deux. »
        </p>
        <p>
          Il ajoute un conseil. « Montrez-leur le dessin des trois plumes. S’ils vous disent qu’ils ne l’ont jamais vu, partez, c’est que quelqu’un les surveille. S’ils ferment la porte derrière vous, vous pouvez rester. »
        </p>

        <BookHeading>Si Ammar n’est pas là</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> ouvre un œil, se lève de son banc et vient s’asseoir avec le groupe. Il y a quelques années, on l’a payée pour transporter des caisses en cachette. Il y avait trois plumes dessinées dessus. Cette nuit, elle a compris que ces caisses étaient au Thalmor. Elle n’en a pas parlé plus tôt, parce qu’un renseignement pareil, d’habitude, elle le vend.
        </p>
        <p>
          « À l’époque, deux personnes posaient des questions sur ces caisses. Une dame des archives à Haltevoie, Celinne Fairmont. Et un gros monsieur du port de Sentinelle, Salim Jarin. Des gens comme ça, ils savent lire une carte. » Elle tend la main, paume ouverte. « S’rifa vous aide, alors vous aiderez S’rifa. Un service, plus tard. Dites oui tout haut. »
        </p>
        <p>
          Si les joueurs acceptent, notez-le. Elle viendra demander ce service au scénario 8. S’ils lui en ont déjà promis un au scénario 2, elle n’en demande pas un deuxième.
        </p>
        <p>
          S’ils refusent, elle se vexe et elle va bouder près du puits. C’est alors Riven Sloane qui prend sa place.
        </p>

        <BookHeading>Si S’rifa est fâchée</BookHeading>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj> pose enfin sa lettre et se lève de la table du coin. « Je peux ? » demande-t-il, mais il est déjà assis. « Les trois plumes, sur l’affiche, je les connais. L’hiver dernier, on m’a payé pour livrer six caisses à Sentinelle sans regarder dedans. Tobin travaillait avec moi. Il a regardé. »
        </p>
        <p>
          Il plie sa lettre en deux, puis en quatre. « Ils l’ont tué. C’est moi qui suis allé le dire à sa femme. Depuis, je cherche les gens qui nous payaient, et je ne suis pas le seul. »
        </p>
        <p>
          Riven donne alors les noms des deux autres personnes qui cherchent : Celinne Fairmont, aux archives de Haltevoie, et Salim Jarin, au port de Sentinelle. Il pense qu’elles sauront lire la carte. Il ne demande rien en échange, parce qu’il veut que quelqu’un fasse payer la mort de son ami.
        </p>

        <BookHeading>Si le groupe n’a pas la carte</BookHeading>
        <p>
          Connaître les deux noms ne sert à rien sans la carte. Demandez-vous donc si le groupe l’a. Elle est dans le dossier, et S’rifa en a aussi une copie, qu’elle a peut-être donnée aux personnages au scénario 2. S’ils n’ont ni l’un ni l’autre, c’est le moment de leur donner la copie.
        </p>
        <p>
          Trois semaines avant l’attaque, S’rifa n’était pas encore prisonnière. Elle se promenait la nuit dans le fort et elle est tombée sur le dossier. Elle a cru que c’était une carte au trésor et elle l’a recopiée. Depuis, la copie est cousue dans sa veste. Un peu gênée, elle défait la couture et pose la feuille sur la table. Là encore, elle veut qu’on lui promette un service. Une seule promesse suffit pour les deux noms et pour la carte.
        </p>
        <p>
          S’rifa a lu les deux autres feuilles et elle s’en souvient bien. La première était une liste interminable de morceaux de machines, avec des anneaux plus larges que des roues de chariot. Tout était livré près d’Alinor, la capitale des Hauts-Elfes. L’autre feuille ordonnait de faire taire tous ceux qui avaient lu ces comptes. Elle était signée Vaelion Sul. Les joueurs ne le connaissent pas encore, mais ce mage haut-elfe est le grand ennemi de la campagne.
        </p>
        <p>
          Expliquez bien une chose aux joueurs. Avec cette copie, ils peuvent trouver la ruine. Mais ils ne peuvent rien prouver, parce que n’importe qui aurait pu la dessiner. Le jour où ils voudront convaincre des gens importants, il leur faudra les vraies feuilles.
        </p>
        <Autrement titre="Si S’rifa est fâchée et que le groupe n’a pas la carte">
          <p>
            S’rifa a vendu sa copie à Riven Sloane pour deux septims, ce matin ou juste après s’être vexée. Elle lui a raconté en même temps ce qu’il y avait sur les deux autres feuilles, et à quoi ressemblait le cachet. Riven a reconnu les trois plumes. Il donne la carte au groupe et lui répète tout ce qu’elle a dit.
          </p>
        </Autrement>

        <BookHeading>Choisir entre Haltevoie et Sentinelle</BookHeading>
        <p>
          Celinne et Salim savent lire la carte aussi bien l’un que l’autre. Les joueurs n’ont donc besoin d’en voir qu’un seul. Présentez-leur les deux villes et laissez-les choisir.
        </p>
        <p>
          <strong>Haltevoie</strong> est au nord, dans une province de l’Empire qui s’appelle Hauteroche. L’Empire est en paix avec les Hauts-Elfes, donc les gens du Thalmor s’y promènent en plein jour et la garde les aide. C’est là que <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> travaille, au milieu des vieux registres. Elle sait qui vient se renseigner sur les vieilles machines. Riven Sloane connaît un chemin pour y aller.
        </p>
        <p>
          <strong>Sentinelle</strong> est un grand port à l’ouest, en Lenclume, comme Puits-Maigre. Le Thalmor n’a pas le droit d’y mettre les pieds, alors ses espions s’y cachent, et on ne sait jamais à qui on parle. <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> y achète et y vend toutes sortes de marchandises. Il pourra retrouver par où sont passées les caisses du Thalmor. On y va avec les chariots de Ra’zzir.
        </p>
      </BookSection>

      <BookSection title="Les faux marchands arrivent">
        <p>
          Jouez cette scène quand l’horloge est entièrement coloriée. Si le groupe a déjà quitté le village, il voit seulement, de loin, trois cavaliers descendre la rue. Dans ce cas, passez directement à « Les adieux sous les palmiers ». Si les personnages se sont séparés, demandez-leur d’abord où ils se retrouvent.
        </p>
        <ALire>
          <p>
            Vous entendez d’abord les chevaux. Ils descendent la rue au pas, et les conversations s’arrêtent l’une après l’autre. Trois hommes s’arrêtent devant l’auberge et attachent leurs bêtes. Ils ont de beaux manteaux de marchands, presque neufs.
          </p>
          <p>
            Le premier est un Haut-Elfe au visage aimable. Il salue les femmes du puits et caresse le cou de son cheval. Les deux autres ne saluent personne. Ils regardent les fenêtres, et l’un d’eux va droit au panneau d’affichage.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          Le chef est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>. Au scénario 1, c’est lui qui fouillait la salle des casiers pour voler le dossier. Si les personnages l’y ont vu, ils le reconnaissent tout de suite, et lui aussi les reconnaîtra. Les deux autres sont des soldats éclaireurs, avec une dague sous le manteau.
        </p>
        <p>
          Elyndor veut reprendre le dossier. Si Larethil l’a déjà récupéré, elle a remarqué que le cachet de cire avait été décollé puis recollé. Elle a compris que quelqu’un avait fait une copie de la carte. Elyndor cherche alors cette copie, et tous les gens qui l’ont vue.
        </p>
        <p>
          Il commence par l’auberge, puisque c’est là qu’on doit laisser un mot pour toucher la prime. Si les personnages sont dans la salle du fond, ils entendent toute la conversation à travers la porte.
        </p>
        <p>
          « Nous cherchons des amis, dit Elyndor en posant une pièce sur le comptoir. Ils étaient près du fort cette nuit, nous sommes inquiets. Personne n’a laissé un mot pour nous ? »
        </p>
        <p>« Non. Vous êtes marchands ? » demande Mara-Lys, un peu trop fort. Elle veut que le groupe l’entende.</p>
        <p>« Tous les trois. »</p>
        <p>« Et vous vendez quoi ? Vos sacoches sont vides. »</p>
        <p>Il met un moment à répondre. « Du tissu. Nous avons presque tout vendu. »</p>
        <p>
          Keld les a laissés passer, parce que des marchands, il en voit tous les jours. Mais ils sont trois et le village compte soixante habitants. Ils n’attaqueront donc pas les premiers. Voici ce qu’ils font ensuite, si personne ne les arrête.
        </p>
        <p>
          Si le groupe a mis le faux avis de Riven sur le panneau, ils le lisent, ils remontent à cheval et ils partent vers le sud. Il suffit que les personnages restent cachés.
        </p>
        <p>
          Sinon, ils fouillent les maisons une par une. Et si le muletier a repéré la cachette du groupe et que personne ne l’a fait taire, il les y conduit tout droit.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’enfuir par la cave de l’auberge',
              suite: 'Il faut que Mara-Lys leur ait montré la trappe de la salle du fond. Le passage ressort dans les buissons, derrière l’enclos des bêtes. Il n’y a pas de jet à faire, et le muletier ne connaît pas ce chemin.'
            },
            {
              quoi: 'Se cacher sous l’autel de sœur Anara',
              suite: 'Il faut qu’Anara leur ait montré la dalle. Un éclaireur entre dans le sanctuaire. Anara lui met dans les mains la bassine d’un malade, et il ressort très vite. Mais si le muletier a suivi le groupe jusque-là, il va montrer la cachette aux elfes. Prévenez les joueurs : ils doivent sortir avant et se glisser entre les maisons.'
            },
            {
              quoi: 'Se glisser entre les maisons',
              test: 'Furtivité DD 12, tout le groupe',
              suite: 'Chaque personnage fait un jet. Si au moins la moitié du groupe réussit, tout le monde sort du village pendant que les elfes fouillent la maison d’à côté.',
              rate: 'un éclaireur les voit derrière l’enclos et il siffle les deux autres. Les personnages peuvent se battre sur place ou partir en courant. S’ils courent, ils s’échappent, mais le Thalmor saura à quoi ils ressemblent.'
            },
            {
              quoi: 'Demander à Keld de sonner la cloche',
              test: 'Discours DD 12',
              suite: 'Keld accepte de rassembler le village, mais il veut d’abord être sûr que ces hommes viennent du Thalmor. Si le groupe lui montre l’avis de recherche, avec le cachet et le rendez-vous à l’auberge, il les croit sans jet. Jouez « Keld sonne la cloche », juste après.',
              rate: 'il n’est pas assez sûr de lui pour mettre ses voisins en danger. Il laisse cinq minutes au groupe pour disparaître.'
            },
            {
              quoi: 'Les attaquer',
              suite: 'Jouez « Un combat sur la place », un peu plus bas.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs ont prévenu Keld avant leur arrivée">
          <p>
            C’est une très bonne idée. Faites tout de suite le jet de Discours pour convaincre Keld, ou passez-vous du jet si le groupe lui montre l’avis. S’il est d’accord, il laisse les trois hommes descendre jusqu’à la place, puis il sonne. Jouez directement « Keld sonne la cloche ».
          </p>
        </Autrement>
        <Autrement titre="Si Elyndor est mort au fort">
          <p>Un vieux soldat du Thalmor prend sa place, avec les mêmes chiffres. Il joue très mal les marchands.</p>
        </Autrement>
        <Autrement titre="Si le groupe est assis à la table de la fenêtre">
          <p>
            Les personnages voient arriver les cavaliers. Ils ont juste le temps de sortir par la porte de la cour, et ils n’entendent pas la conversation. Ils peuvent ensuite se glisser entre les maisons ou aller trouver Keld.
          </p>
        </Autrement>

        <BookHeading>Keld sonne la cloche</BookHeading>
        <p>
          Keld remonte à son poteau et tire sur la corde. Toutes les portes s’ouvrent. Une vingtaine d’habitants sortent avec des fourches. Le forgeron Hadring arrive en courant, noir de charbon, avec ses douze lances dans les bras.
        </p>
        <p>
          Elyndor lève les mains et explique que c’est un malentendu. Personne ne l’écoute. Les habitants ramènent les trois hommes à pied jusqu’à la frontière, et ils gardent leurs chevaux.
        </p>
        <p>
          Laissez les joueurs savourer leur victoire. Ensuite, Keld revient les voir, et il a l’air inquiet. Ces trois hommes vont tout raconter à leurs chefs, et le Thalmor voudra se venger du village. Dès ce soir, les habitants vont monter la garde à tour de rôle.
        </p>

        <BookHeading>Un combat sur la place</BookHeading>
        <p>
          Dès le premier coup, les volets claquent et la place se vide. Les personnages sont seuls avec les trois hommes, autour du puits. Chacun des trois s’enfuit quand il a perdu la moitié de sa Santé.
        </p>
        <p>
          Leurs chevaux sont attachés devant l’auberge. Si un joueur pense à les détacher avant le combat, félicitez-le : ses ennemis devront s’enfuir à pied et seront plus faciles à rattraper. Celui qui s’échappe ira décrire les personnages au Thalmor.
        </p>
        <Autrement titre="Si le groupe attrape un des trois hommes">
          <p>
            Il parle si on lui promet la vie sauve. Larethil l’a envoyé chercher les feuilles, ou la copie de la carte, et tous ceux qui les ont lues. L’ordre vient de plus haut, d’un mage nommé Vaelion Sul, et cet homme-là lui fait peur. Il sait qu’on achète de vieilles machines, mais on ne lui a jamais dit pourquoi. Ensuite, Keld le fait ramener à la frontière, parce que personne ici ne veut garder un elfe en prison. Il décrira donc les personnages à ses chefs.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Keld voit des elfes frapper des gens à terre au milieu de son village. Il sonne la cloche sans rien demander à personne, et les trois hommes s’enfuient.
          </p>
          <p>
            Si un personnage avait le dossier sur lui, ils l’emportent. Par contre, ils ne trouvent pas la copie de la carte. La personne qui la garde l’avait bien cachée, pliée en quatre dans la doublure d’un vêtement. L’aventure peut donc continuer.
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

      <BookSection title="Les adieux sous les palmiers">
        <p>
          Quelle que soit la façon dont les personnages ont quitté le village, tout le monde se retrouve un peu plus loin sur la route de l’ouest. Il y a là quelques palmiers, et la route se sépare en deux : une branche va vers Haltevoie, l’autre vers Sentinelle. Ra’zzir y rassemble ses chariots. Si les joueurs ne sont pas allés chercher sa mule Perle, quelqu’un du village l’a fait à leur place.
        </p>
        <p>
          Si les faux marchands cherchent encore le groupe, on ne risque rien ici. Mara-Lys a fait semblant de craquer et elle leur a « avoué » que les fugitifs étaient partis vers le sud. Ils y sont allés au galop.
        </p>
        <p>
          Gardez un quart d’heure pour cette scène, parce qu’elle termine l’acte I. Si personne n’a encore donné aux joueurs les noms de Celinne et de Salim, c’est maintenant ou jamais. Ils doivent aussi choisir leur ville.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Deux hommes encore pâles serrent les dernières sangles des chariots, et une mule grise refuse d’avancer. Derrière vous, le village a l’air tout petit. En haut de la rue, un homme avec une lance est retourné s’asseoir sur son banc.
          </p>
          <p>
            Plus loin, au-dessus des montagnes, on voit encore la fumée du fort. Hier soir, vous étiez en cellule. Personne ne vous a demandé de rester ensemble. Vous êtes pourtant tous là, avec vos sacs à vos pieds.
          </p>
        </ALire>
        <p>
          La personne qui a donné les deux noms résume la situation, pour que tous les joueurs repartent avec les mêmes informations. Dites-le avec vos mots si vous préférez.
        </p>
        <p>
          « Bon. Le Thalmor a brûlé un fort entier pour trois feuilles de papier. Il construit quelque chose près d’Alinor, sa capitale, et on ne sait pas quoi. Il s’intéresse aussi à une ruine, l’Airain creux, et on ne sait pas pourquoi. Et un certain Vaelion Sul veut faire tuer tous ceux qui ont lu ces feuilles. »
        </p>
        <p>
          Un joueur demandera sûrement s’il ne vaut pas mieux aller se cacher. La même personne lui répond : « Où ça ? L’Empire était au courant, et il a mis en prison l’homme qui l’avait prévenu. Les elfes vous chercheront tant que vous serez les seuls à connaître leur secret. Trouvez ce qu’il y a dans cette ruine et racontez-le à tout le monde. Après, ils n’auront plus de raison de vous faire taire. »
        </p>
        <p>
          Un autre proposera peut-être de tout raconter aux Rougegardes dès maintenant. « Raconter quoi ? Qu’on achète de la ferraille, et qu’il y a une ruine quelque part ? Allez d’abord faire lire cette carte. »
        </p>

        <BookHeading>Ammar donne la moitié d’un petit bâton en os</BookHeading>
        <p>
          Si Ammar est avec le groupe, il ne va pas plus loin. Trop d’espions connaissent son visage, et les personnages se feraient arrêter avec lui aux portes de la ville. Ra’zzir va le cacher sous ses tapis et le déposer chez des cousins, dans une halte de caravanes. En échange, Ammar recopiera ses carnets, que la pluie a trempés.
        </p>
        <p>
          « Je ne sais pas ce qu’on dit dans ces cas-là, murmure-t-il. Vous n’étiez pas obligés de venir me chercher. »
        </p>
        <p>
          Il sort de sa manche la moitié d’un petit bâton en os, fendu dans la longueur, et il la donne au personnage le plus proche. « L’autre moitié est en ville. Je l’avais envoyée avec ma première lettre. Si les deux morceaux s’emboîtent, on saura que vous venez de ma part. »
        </p>
        <p>
          Si Ammar n’est pas là, le groupe a déjà cet objet. Ammar l’a laissé tomber devant les personnages quand les soldats l’ont emmené, et ils ne savaient pas à quoi il servait. Les caravaniers se servent de ces petits bâtons pour se reconnaître entre eux, et S’rifa ou Riven le leur explique.
        </p>
        <p>
          Dites aux joueurs de garder ce morceau précieusement. C’est la personne qu’ils iront voir, Celinne ou Salim, qui a l’autre moitié. S’ils lui montrent la leur, ils auront +2 à leur premier jet de Discours avec elle.
        </p>

        <BookHeading>S’rifa leur dit au revoir</BookHeading>
        <p>
          S’rifa ne part ni avec Ra’zzir ni avec le groupe, parce qu’elle a ses propres affaires à reprendre. « Vous avez de l’eau ? Prenez-en plus. Non, plus que ça. » Elle remplit une gourde elle-même, puis elle serre tout le monde dans ses bras. D’habitude, elle n’est pas du tout comme ça. Si elle est fâchée, elle ne vient pas et vous pouvez sauter ce passage.
        </p>
        <p>
          En fait, elle vient de voler un petit objet à l’un des personnages. N’en dites rien aux joueurs. Choisissez l’objet et notez-le dans un coin. Elle viendra le rendre au scénario 15, tout à la fin de la campagne.
        </p>

        <BookHeading>Dix jours de voyage</BookHeading>
        <p>
          Racontez le voyage en quelques phrases. Il dure dix jours et il ne s’y passe rien de grave. À l’arrivée, tout le monde a retrouvé sa Santé et sa Magie, et les Blessures sont guéries.
        </p>
        <p>
          <strong>S’ils vont à Sentinelle,</strong> ils voyagent avec Ra’zzir et dorment dans ses chariots. S’ils lui ont ramené sa mule, il leur offre le voyage. Sinon, ils le paient en travaillant : ils montent la garde la nuit et ils déchargent les tapis.
        </p>
        <p>
          <strong>S’ils vont à Haltevoie,</strong> Riven Sloane les guide par un petit chemin de montagne. Le soir, il leur fabrique de faux papiers à la lumière d’une bougie. Ces papiers leur donneront +2 en Discours face aux gens de la ville. Il les quitte avant d’arriver aux portes.
        </p>

        <BookHeading>Une lettre de la sergente Dalia</BookHeading>
        <p>
          Cette petite scène se joue seulement si le groupe a aidé la sergente Dalia au scénario 1. C’est la soldate du fort qui a inscrit les personnages sur la liste des morts pour les protéger. Au bout d’une semaine de voyage, un cavalier les rattrape avec un billet d’elle. C’est Keld qui lui a indiqué la route.
        </p>
        <p>
          « Vous êtes toujours morts sur mon registre, comme promis. On nous a ordonné de dire que le fort avait brûlé par accident. Un homme du Conseil des Anciens est venu lire la liste des prisonniers. Il cherchait un nom qui n’y était pas. Faites attention à vous. Dalia. »
        </p>
        <p>
          Le Conseil des Anciens gouverne l’Empire avec l’empereur. L’homme qui est venu cherchait le nom d’Ammar. Il était envoyé par le conseiller Daro, un membre du Conseil. C’est Daro qui avait fait enfermer Ammar en secret, et il a peur que ça se sache.
        </p>
        <p>
          Si les joueurs ont pris la lettre dans le bureau du capitaine Varo, au fort, ils ont déjà vu le nom de Daro et ils peuvent faire le lien. Sinon, ils comprendront au moins que quelqu’un de puissant, dans l’Empire, s’inquiète lui aussi. Ils rencontreront Daro au scénario 8.
        </p>
        <p>
          Que cette lettre arrive ou pas, terminez de la même façon. Le dixième jour, les personnages voient des remparts au bout de la route et une longue file de gens qui attend devant la porte. Le scénario 4 commence là.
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
          Enfin, cochez ce qui s’est passé à votre table. Plusieurs lignes parlent de l’Attention. C’est un compteur que vous utiliserez en ville, et il montre à quel point le Thalmor est sur la trace du groupe.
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
