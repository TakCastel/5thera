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
          Vos joueurs ont fui toute la nuit, et ils arrivent affamés à Puits-Maigre, un village au bord du désert. L’auberge s’appelle le Seau percé. Ils y trouveront un repas, des soins, des armes et des gens qui valent la peine d’être connus.
        </p>
        <p>
          Trois hommes du Thalmor, déguisés en marchands, les y rejoindront dans deux ou trois heures. Chaque halte du groupe rapproche leur arrivée, et les habitants risquent leur vie en cachant des fugitifs. Laissez à vos joueurs le temps de s’attacher à eux, puis faites entendre les chevaux.
        </p>
        <p>
          Avant de repartir, le groupe doit avoir deux choses : la carte volée au Thalmor, et le nom de quelqu’un pour la lire. On lui en donnera deux, dans deux villes. Il en choisira une, et l’acte I finira sur son départ.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le Thalmor, le parti qui gouverne les Hauts-Elfes, a brûlé la prison de Fort Brisegrès pour reprendre un comptable, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, et les trois feuilles qu’il lui avait volées. Ces feuilles sont rangées dans un étui de cuir, « le dossier ». On y trouve une liste de pièces de machines payées très cher, la carte d’une ruine nommée l’Airain creux, et l’ordre de tuer tous ceux qui ont lu les deux autres papiers. Cet ordre est signé Vaelion Sul, un mage haut-elfe, le grand ennemi de la campagne.
        </p>
        <p>
          Les personnages sont donc condamnés, avec ou sans le dossier. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> les a poursuivis jusqu’en Lenclume, mais elle ne peut pas y rester en plein jour : le premier berger venu sonnerait l’alarme. Elle a envoyé un cavalier afficher une prime dans les villages, puis trois hommes sans uniforme pour cueillir le groupe.
        </p>
        <p>
          Les habitants de Lenclume, les Rougegardes, ont été abandonnés par l’Empire il y a soixante ans, quand il a offert une partie de leur pays aux Hauts-Elfes contre la paix. Ils ont chassé l’envahisseur tout seuls. Chaque famille du village y a perdu quelqu’un, et au printemps, on monte repeindre les pierres rouges de la frontière, où les noms des morts sont gravés. On aidera volontiers des ennemis du Thalmor, et on aura peur pour les enfants.
        </p>
      </BookSection>

      <BookSection title="Keld garde l’entrée du village">
        <p>
          Puits-Maigre compte soixante habitants et une seule rue en pente. Elle part d’un gros rocher, en haut, passe devant la forge et finit sur la place du puits, devant l’auberge.
        </p>
        <Plan id="act-i/the-refuge" cle="village" />
        <ALire>
          <p>
            Ça sent le pain. Le sentier contourne un rocher haut comme une maison, et derrière, une rue de terre descend entre des murs jaunes jusqu’à un puits. Il y a un œil bleu peint au-dessus de chaque porte.
          </p>
          <p>
            Une fillette assise sur un seuil vous salue de la main, la bouche pleine. Sa mère sort, la soulève par le col et rentre avec elle, et vous entendez tomber une barre derrière la porte. Alors un homme se lève de son banc, prend sa lance et se plante au milieu de la rue. Il examine vos poignets, puis le sentier derrière vous.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> est le guetteur, comme son père avant lui, et la cloche d’alarme est accrochée à côté de son banc. Les marques des fers lui ont tout dit. Les crimes du groupe ne l’intéressent pas, il veut savoir qui arrive derrière.
        </p>
        <p>
          « Vous venez du fort. » Il se tait longtemps. « On l’a vu brûler. Ma sœur a cru que c’était la forge, elle m’a sorti du lit avec un seau. Alors, ceux qui ont mis le feu, ils sont loin ? »
        </p>
        <p>
          Si les joueurs lui demandent s’il va les chasser, il secoue la tête. « C’est le seul puits à une journée de marche. On ne chasse personne du puits. Moi, je veux juste savoir quand je dois faire rentrer les enfants. »
        </p>
        <p>
          Il demande aussi leurs noms, et les faux passent sans difficulté. Notez ceux qui donnent le vrai : il est peut-être affiché sur la place. Si un joueur s’étonne des yeux bleus, Keld répond sans sourire que le désert est curieux, et qu’il n’ose pas entrer quand on le regarde.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Keld grimace, demande combien ils sont et s’écarte. Il viendra prévenir le groupe si des inconnus arrivent, et les joueurs auront +2 quand ils lui demanderont de sonner la cloche.'
            },
            {
              quoi: 'Nier le danger',
              suite: 'Avec ces poignets et cet incendie, aucun mensonge ne peut marcher, et vous pouvez le dire au beau parleur du groupe. Keld les laisse aller boire, mais il les surveille.'
            },
            {
              quoi: 'Prendre le sentier du nord pour l’éviter',
              suite: 'Il contourne les maisons et mène derrière l’auberge. Une heure plus tard, Keld tombe sur ces inconnus et se met à les surveiller.'
            }
          ]}
        />
        <p>
          Tant que Keld surveille le groupe, ajoutez 2 au DD, le chiffre à atteindre, de ses jets de Furtivité au village. C’est toujours 2, même s’il a plusieurs raisons de se méfier.
        </p>

        <BookHeading>Fenn rentre chez sa mère</BookHeading>
        <p>
          Fenn est le soldat de dix-sept ans que le groupe a trouvé blessé dans les épines, au scénario 2. Il est né ici, et Keld lui avait déconseillé de s’engager. S’il est là, le guetteur le reconnaît de loin et baisse sa lance.
        </p>
        <p>« Ta mère est encore sur le toit. Elle regarde la fumée depuis cette nuit. »</p>
        <p>« Je n’ai plus mes bottes, dit Fenn. Elle va me tuer. »</p>
        <p>
          « Oui. » Keld lui passe un bras sous l’épaule. « On va faire le tour, que tu te laves la figure avant. »
        </p>
        <p>
          Le groupe entre sans autre question. La nouvelle court de porte en porte, et son premier jet de Discours au village a +2. Ce bonus ne s’ajoute pas à celui de la vérité : si Keld est le premier qu’ils essaient de convaincre, comptez +2 en tout.
        </p>
        <Autrement titre="Si le groupe a abandonné Fenn dans la montagne">
          <p>
            Keld les retient encore un instant. « On avait un petit d’ici, au fort. Fenn. Vous l’avez vu ? »
          </p>
          <p>
            S’ils avouent, il pose sa lance contre le mur et part chez la mère sans un mot. Le village leur donnera à boire et à manger, mais ils perdent le +2 de la vérité. S’ils mentent, la mère fait la rue porte après porte, et une heure plus tard, c’est à eux qu’elle demande si quelqu’un a vu son fils.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Deux cents septims pour les retrouver">
        <p>
          La rue débouche sur la place, et le groupe passe devant le panneau d’affichage. Entre une chèvre à vendre et une clé perdue, un cavalier a cloué ce matin une feuille encore blanche. Elle promet deux cents septims, les pièces d’or de Tamriel, contre les « voleurs et incendiaires » de Fort Brisegrès. Personne ici n’a jamais tenu autant d’argent.
        </p>
        <p>
          Demandez un jet de Perception DD 10. Réussi, les personnages voient l’avis les premiers. Raté, un enfant le lit tout haut, très fier de lui, et un muletier de passage s’est arrêté pour écouter.
        </p>
        <p>
          Pour toucher la prime, il faut laisser un mot à l’auberge, à l’attention de « marchands de passage ». L’aubergiste n’en sait rien. Larethil n’a pas mis le nom du Thalmor, on aurait arraché la feuille. Elle a seulement laissé un cachet de cire, trois plumes autour d’un œil, pour que ses hommes reconnaissent l’avis. C’est le même que sur l’étui du dossier. Décrivez-le bien, car il prouve d’où vient la prime.
        </p>
        <p>
          Les portraits sont ressemblants si l’un de ces faits est arrivé dans votre partie.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Au fort, l’espion Elyndor a vu leurs visages dans la salle des casiers.</li>
          <li>Ils ont pris ses clés au gardien Brolin et l’ont abandonné.</li>
          <li>Fenn est tombé aux mains des elfes.</li>
          <li>Le groupe a été capturé pendant la nuit. Larethil affichait alors les portraits pour attirer leurs complices.</li>
        </ul>
        <p>
          Sinon, l’avis décrit des vagabonds quelconques. Il donne aussi leurs vrais noms, sauf si la sergente Dalia les a inscrits parmi les morts, au scénario 1.
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher l’avis',
              suite: 'Le groupe garde la feuille et son cachet. Elle convaincra Keld que les faux marchands viennent du Thalmor, et elle resservira en ville, au scénario 4. Un enfant a tout vu, et le village le saura avant midi.'
            },
            {
              quoi: 'Le laisser en place',
              suite: 'Personne ne remarque les personnages, mais le muletier finira par le lire.'
            },
            {
              quoi: 'Le remplacer par un faux',
              test: 'Vol à la tire DD 12',
              suite: 'Il faut d’abord en parler à Riven Sloane, un faussaire installé à l’auberge. Il écrit un second avis, avec d’autres visages, vus sur la piste du sud. Le jet sert à échanger discrètement les feuilles. Le groupe garde la vraie, et il doit un service à Riven.',
              rate: 'l’échange est fait, mais un habitant réclame dix septims pour ne rien dire aux marchands.'
            }
          ]}
        />
        <RuleBox title="L’horloge du village" label="Règle">
          <p>
            Dès que les joueurs ont vu l’avis, ou au plus tard quand ils entrent à l’auberge, dessinez un cercle divisé en crans d’une demi-heure. Annoncez que quelqu’un viendra chercher la réponse. S’ils ont espionné Larethil au scénario 2, ils savent même que ce seront de faux marchands. Quand le cercle est plein, jouez « Trois marchands sans marchandise ».
          </p>
          <p>
            Le nombre de crans dépend de la Distance, l’avance du groupe à la fin du scénario 2.
          </p>
          <p><strong>Distance 5 :</strong> six crans.</p>
          <p><strong>Distance 3 ou 4 :</strong> cinq crans.</p>
          <p><strong>Distance 1 ou 2, ou capture :</strong> quatre crans.</p>
          <p>
            Un repas à l’auberge, un soin, une visite à la forge ou la recherche d’une mule perdue coûtent 1 cran. Dites le prix d’avance. Le groupe peut se séparer et tout faire en même temps, mais le repas et les armes ne vont qu’aux présents, et trois blessés à soigner coûtent trois crans.
          </p>
          <p>
            Le groupe possède en tout une vingtaine de septims s’il a récupéré ses affaires au fort. Sinon, il paie en travaillant. Oubliez les petites dépenses.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="À table au Seau percé">
        <p>
          La grande salle a cinq tables et un comptoir. Une porte mène à la salle du fond, plus discrète, et une autre à la cour des chariots.
        </p>
        <Plan id="act-i/the-refuge" cle="auberge" />
        <p>
          <Pnj slug="mara-lys">Mara-Lys</Pnj>, la patronne, est une solide Bretonne de quarante ans, veuve d’un caravanier. Elle élève seule son fils Joss, qui répète tout ce qu’il voit. Elle nourrirait n’importe quel affamé, mais ces clients-là sentent la fumée, et elle a peur pour l’enfant.
        </p>
        <p>
          « Asseyez-vous. Pas sur celui-là, je viens de le laver. » Elle les compte du doigt. « Le fort, c’est vous ? »
        </p>
        <p>« Maman, le grand, il saigne sur la chaise. »</p>
        <p>
          « Joss, va chercher de l’eau. » Elle attend que la porte claque. « La soupe est d’hier, et vous en aurez quoi que vous disiez. Mais il dort là-haut, juste au-dessus de vos têtes. Alors dites-moi qui vous cherche. »
        </p>
        <p>
          Si on lui demande pourquoi elle les aide, elle continue à couper son pain. « Quand mon mari est tombé malade, toute la rue lui a porté à manger. Et on n’était même pas d’ici. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Partager un repas',
              prix: '1 cran',
              suite: 'Chaque convive regagne 1d6 de Santé et 2 de Magie.'
            },
            {
              quoi: 'Rassurer Mara-Lys',
              test: 'Discours DD 10',
              suite: 'Elle les installe dans la salle du fond et soulève un tapis. Dessous, une trappe descend à la cave, et un passage ressort dans les buissons, derrière l’enclos des bêtes. « Si vous m’entendez parler fort, vous filez par là. » Aucun jet n’est nécessaire si le groupe a sauvé Quintus, le jeune soldat de l’infirmerie, au scénario 1.',
              rate: 'elle les sert à la table de la fenêtre, en vue de toute la place, et envoie Joss chercher Keld, qui les surveille.'
            },
            {
              quoi: 'Payer d’avance',
              suite: 'Elle leur ouvre la salle du fond, mais elle ne parle pas de la trappe. Il faudra gagner sa confiance.'
            }
          ]}
        />
        <p>
          Trois clients comptent pour la suite. Le Khajiit au pelage couleur de sable, un homme-chat avec une bague à chaque doigt, est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le maître de la caravane. Le Breton de la table du coin, qui lit une lettre sans jamais tourner la page, est <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire. Et la Khajiite endormie sur un banc est <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière évadée avec eux au scénario 1. Une de ses oreilles se tourne vers chaque personne qui parle.
        </p>
        <Autrement titre="Si S’rifa est fâchée avec le groupe">
          <p>
            Elle est fâchée si les personnages l’ont laissée au fort, s’ils l’ont dénoncée à Larethil ou s’ils ont fait crier Fenn comme appât. Le banc est vide : elle a vendu sa copie de la carte à Riven pour deux septims, et elle est repartie.
          </p>
        </Autrement>

        <BookHeading>Le muletier reconnaît quelqu’un</BookHeading>
        <p>
          Au comptoir, le muletier raconte l’incendie pour payer ses verres. Il tient l’histoire de soldats de l’Empire croisés cette nuit. Si le groupe est entré dans l’infirmerie en feu, au scénario 1, on y parle de lui et de Quintus, le garçon coincé sous la poutre.
        </p>
        <p>
          <strong>Quintus sauvé :</strong> on se pousse pour faire de la place aux personnages, et quelqu’un leur paie à boire.
        </p>
        <p>
          <strong>Quintus abandonné :</strong> le village ne les dénoncera pas, mais chaque service leur coûte quelques pièces, ou une corvée et 1 cran de plus.
        </p>
        <p>
          Cet homme est couvert de dettes, et la prime les effacerait toutes. Il reconnaît le groupe au premier cran si le portrait est ressemblant, ou si un vrai nom affiché a été prononcé. Avec un avis vague, il lui en faut trois. Montrez-le alors qui sort derrière les personnages et resserre la sangle de sa mule. Cent pas plus loin, il est encore là, avec la même mule et la même sangle.
        </p>
        <Choix
          options={[
            {
              quoi: 'Acheter son silence',
              prix: '10 septims',
              suite: 'Il empoche les pièces, les yeux baissés, et retourne boire.'
            },
            {
              quoi: 'Lui dire que la prime vient du Thalmor',
              suite: 'Il lâche la sangle. Le nom de son grand-père est sur une des pierres rouges. Il se taira, et il ira cracher sur l’avis.'
            },
            {
              quoi: 'Le menacer ou l’enfermer',
              suite: 'Menacé, il jure de se taire et parle à la première occasion. Enfermé, il tambourine jusqu’à ce qu’on lui ouvre, et Keld surveille le groupe.'
            },
            {
              quoi: 'Le laisser faire',
              suite: 'Il repère leur cachette, et il y conduira les faux marchands.'
            }
          ]}
        />
        <RuleBox title="Joss réclame son histoire" label="Quelque chose cloche">
          <p>
            Joss tire un personnage par la manche. « Tu m’avais promis une histoire. » Si on lui demande quand, il montre un tabouret près du feu. « Ben, hier. Tu étais assis là. »
          </p>
          <p>
            Hier, ce personnage était en prison, et pourtant Joss dit la vérité. Chaque fois que le Thalmor essaie son géant de métal, une autre histoire du monde passe un instant dans la nôtre, et dans celle-là, le personnage a promis. Laissez les joueurs s’interroger jusqu’au scénario 10, et notez son nom, car Joss viendra réclamer son dû au scénario 15.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois habitants peuvent les aider">
        <p>
          Laissez les joueurs se répartir, l’horloge sous les yeux.
        </p>
        <p>
          Un groupe prudent voudra peut-être partir tout de suite. Expliquez-lui ce qui le retient : la caravane de Ra’zzir ne peut pas rouler avant que ses palefreniers tiennent debout, et Riven, l’autre guide possible, attend ce départ pour quitter la place sans être suivi. S’il s’en va quand même, laissez-le attendre sous les palmiers, à la sortie du village.
        </p>

        <BookHeading>Sœur Anara soigne tout le monde</BookHeading>
        <p>
          Le sanctuaire est creusé dans le gros rocher, à l’entrée du village. Il y fait frais, et deux des quatre paillasses sont occupées par les palefreniers de Ra’zzir, brûlants de fièvre.
        </p>
        <Plan id="act-i/the-refuge" cle="sanctuaire" />
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj>, une petite sexagénaire toute ronde, est prêtresse de Mara, la déesse de la compassion. Elle soigne les voleurs comme les saints, pourvu qu’ils laissent leurs armes à la porte. Elle bavarde pour distraire ses blessés de l’aiguille.
        </p>
        <p>
          « Regardez plutôt le mur. Vous voyez la dame à quatre bras ? C’est Morwha, la déesse d’ici. Ils disent qu’il lui en faut quatre pour attraper plus de maris. La mienne n’en a que deux, ils la plaignent un peu. » Elle coupe le fil. « Voilà. Et vous, maintenant que vous êtes dehors, vous allez faire quoi ? Je ne parle pas de ce soir. »
        </p>
        <p>
          Donnez à chacun le temps de répondre. C’est souvent là que les joueurs découvrent leur propre personnage.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se faire soigner',
              prix: '1 cran par blessé',
              suite: 'Anara rend toute sa Santé à un personnage, ou guérit une de ses Blessures. Elle se fait payer de deux seaux d’eau, que sa mauvaise hanche ne peut plus monter du puits.'
            },
            {
              quoi: 'Répondre franchement à sa question',
              suite: '« Je n’en sais rien » lui va très bien, si c’est sincère. Elle pousse la dalle de l’autel et découvre une cachette pour six, en se serrant. « J’en ai recousu, des gens que le Thalmor avait interrogés. Si vous entendez des chevaux, vous venez ici. »'
            }
          ]}
        />

        <BookHeading>Hadring cache des lances sous son charbon</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj>, le forgeron, est un immense Nordique blond aux bras couverts de brûlures. En Bordeciel, son pays, son petit frère priait Talos, un dieu interdit par le Thalmor. Des soldats elfes l’ont emmené un matin, et il n’est jamais revenu. Hadring garde douze lances sous son tas de charbon pour le jour où ils viendront jusqu’ici. Il ne dit rien de son frère, mais si on lui apprend qui poursuit le groupe, il pose son marteau et demande ce qu’il leur faut.
        </p>
        <Choix
          options={[
            {
              quoi: 'Demander des armes',
              prix: '1 cran',
              suite: 'Chaque personnage présent reçoit une arme et une armure légère, contre quelques pièces, ou contre 1 cran de plus au soufflet de la forge. Hadring coupe gratuitement les derniers fers.'
            },
            {
              quoi: 'Lui offrir une cape ou une lame du Thalmor',
              suite: 'Hadring la cloue au-dessus de sa porte et recule de trois pas pour l’admirer. Il équipe tout le groupe, même les absents.'
            },
            {
              quoi: 'Lui lire la liste d’achats du dossier',
              suite: 'Il continue à taper en écoutant, et il s’arrête aux anneaux. « Non, les gros. Relisez les gros. » Il compte sur ses doigts, se trompe et recommence. « Ça, c’est une articulation. Un genou, disons. J’ai fait dix ans de mine et je n’ai jamais vu une machine avec un genou pareil. Elle serait plus haute que votre fort. »'
            }
          ]}
        />
        <p>
          Hadring a raison. Le Thalmor reconstruit le Numidium, un géant de métal capable d’écraser une ville en marchant dessus. Taisez ce nom et laissez vos joueurs imaginer le genou, ils verront le reste au scénario 10.
        </p>

        <BookHeading>Ra’zzir a perdu sa mule</BookHeading>
        <p>
          Pendant l’orage, Perle, la mule grise de Ra’zzir, s’est échappée et a glissé dans une ravine, à un quart d’heure de marche. Il l’adore sincèrement. Il avoue moins volontiers qu’elle portait ses carnets. Ra’zzir fait passer la frontière à des fugitifs, cachés sous ses tapis, et il a noté tous leurs noms.
        </p>
        <p>
          Il aborde donc le groupe avec beaucoup de politesse. Comme S’rifa, il dit son nom au lieu de dire « je ».
        </p>
        <p>
          « Ra’zzir a remarqué vos bottes. Des bottes de grimpeurs. Il y a une demoiselle au fond d’une ravine, elle s’appelle Perle, et Ra’zzir donnerait beaucoup pour la revoir. » Il tourne sa tasse. « Et ses sacoches aussi, tant qu’on y est. »
        </p>
        <p>
          Si on lui demande pourquoi il n’y va pas lui-même, il pose la main sur son petit ventre. « Ra’zzir a essayé ce matin. Il est descendu de quatre pas, et il a fallu une corde et deux enfants pour le remonter. » Pour les sacoches, il répond que ce sont des comptes, et que c’est très ennuyeux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aller chercher Perle',
              test: 'Survie ou Athlétisme DD 10',
              prix: '1 cran',
              suite: 'Perle est coincée sur un rebord, à mi-pente, et elle mord ses sauveteurs. Pour les remercier, Ra’zzir les emmènera gratuitement à Sentinelle. S’ils préfèrent l’autre ville, il leur offre de l’eau et des provisions.',
              rate: 'Perle est sauvée, mais un carnet reste au fond, ouvert à une page de noms. Le reprendre coûte 1 cran de plus.'
            },
            {
              quoi: 'Lui montrer le dessin des trois plumes',
              suite: 'S’il a retrouvé sa mule, il baisse la voix : il a vu ce cachet sur des caisses, dans le port de Sentinelle. Le Thalmor fait donc passer ses achats par une ville qui le déteste.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Quelqu’un connaît deux noms">
        <p>
          Jouez cette scène au premier moment de calme, sans colorier de cran. Le groupe y apprend qui sait lire la carte : Celinne Fairmont, archiviste à Haltevoie, et Salim Jarin, marchand à Sentinelle. Une seule personne le lui dit.
        </p>
        <p><strong>Ammar est là :</strong> c’est lui.</p>
        <p><strong>Ammar est absent :</strong> c’est S’rifa.</p>
        <p><strong>S’rifa est fâchée, absente, ou on lui refuse son prix :</strong> c’est Riven.</p>
        <p>
          Si les faux marchands arrivent trop tôt, gardez cette scène pour les adieux.
        </p>

        <BookHeading>Ammar voulait qu’on le remercie</BookHeading>
        <p>
          Le comptable a les côtes bandées et une heure de sommeil derrière lui. Il tenait les livres d’un marchand de Sentinelle quand il a vu des Hauts-Elfes payer de la ferraille au prix de l’or. Il a porté les preuves à l’Empire, qui l’a enfermé par peur d’une nouvelle guerre.
        </p>
        <p>
          « J’avais mis ma belle veste. Je croyais qu’ils me diraient merci. Pardon, je reprends dans l’ordre. Il vous faut Celinne, aux archives de Haltevoie, ou bien Salim, sur le port de Sentinelle. L’un ou l’autre, ils lisent ces signes comme moi une addition. On s’écrit depuis des années. Je ne sais même pas s’ils sont grands. »
        </p>
        <p>
          Si on lui demande comment être sûr d’eux, il y a réfléchi en prison. « Montrez-leur les trois plumes. S’ils répondent qu’ils n’ont jamais vu ça, sortez, on les surveille. S’ils vont fermer la porte à clé, asseyez-vous. »
        </p>

        <BookHeading>S’rifa a quelque chose à vendre</BookHeading>
        <p>
          S’rifa cesse de faire semblant de dormir et vient s’asseoir à leur table. Autrefois, elle a transporté des caisses marquées de trois plumes, et elle a compris cette nuit à qui elles appartenaient. Elle a attendu pour en parler, car d’habitude elle fait payer ce genre de renseignement.
        </p>
        <p>
          « Il y avait des curieux, à l’époque. Une dame des archives, à Haltevoie, Celinne Fairmont. Et Salim Jarin, un gros monsieur du port de Sentinelle, qui sentait bon. Ils voulaient savoir pour les caisses. Votre carte, ils sauront. » Elle tend la main, paume ouverte. « S’rifa vous a rendu service. Vous lui en devez un. Dites oui tout haut. »
        </p>
        <p>
          Si on lui demande lequel, elle s’intéresse soudain au fond d’un bol. « S’rifa ne sait pas encore. Vous ne finissez pas votre pain ? »
        </p>
        <p>
          Notez la promesse, elle la rappellera au scénario 8. Une seule suffit pour tout ce qu’elle leur donne, y compris au scénario 2. Si les joueurs refusent, elle part bouder près du puits, et Riven se lève.
        </p>

        <BookHeading>Riven veut venger son ami</BookHeading>
        <p>
          Riven Sloane replie sa lettre et s’assoit avec eux. « L’hiver dernier, on m’a payé pour livrer six caisses à Sentinelle. Trois plumes sur le couvercle, interdiction d’ouvrir. Tobin, mon associé, a ouvert. » Il lisse le pli de la lettre. « C’est moi qui ai prévenu sa femme. »
        </p>
        <p>
          Depuis, il cherche son commanditaire. Celinne et Salim enquêtaient sur les mêmes caisses, et il donne leurs noms sans rien demander, dans l’espoir que quelqu’un fasse payer la mort de Tobin. Si on lui demande pourquoi il n’y va pas lui-même, il met un moment à répondre. « Tout le monde sait que Tobin était avec moi. Quand j’entre quelque part, on arrête de parler. Vous, on ne vous connaît pas encore. »
        </p>

        <BookHeading>La carte de S’rifa</BookHeading>
        <p>
          La carte est dans le dossier. Si le groupe ne l’a pas, il lui faut la copie que S’rifa a faite trois semaines avant l’attaque, en croyant à un trésor. Elle la porte cousue dans sa veste, et elle la donne contre la même promesse de service. Elle a lu les deux autres feuilles. De la liste, elle a surtout retenu « des anneaux plus larges que des roues de chariot, qui voudrait acheter ça ? », et leur lieu de livraison, près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Si les joueurs refusent la promesse, Riven traverse la salle, pose deux septims devant S’rifa et pousse la copie vers eux. « Cadeau. Ne la perdez pas. » Si S’rifa est fâchée ou absente, il l’a déjà achetée et la leur donne de la même façon.
        </p>
        <p>
          Prévenez les joueurs : avec cette copie, ils trouveront la ruine, mais seules les vraies feuilles prouveront ce qu’ils racontent.
        </p>

        <BookHeading>Haltevoie ou Sentinelle</BookHeading>
        <p>
          Les deux chemins mènent à la même histoire. Présentez les villes, puis laissez les joueurs en débattre.
        </p>
        <p>
          <strong>Haltevoie</strong>, au nord, appartient à l’Empire. Le Thalmor y circule librement et la garde lui obéit. <Pnj slug="archivist-celinne-fairmont">Celinne</Pnj> y voit passer tous les curieux qui s’intéressent aux machines anciennes. Riven servirait de guide.
        </p>
        <p>
          <strong>Sentinelle</strong>, à l’ouest, est un port de Lenclume. Le Thalmor en est banni, il y envoie donc des espions, et n’importe quel acheteur peut en être un. <Pnj slug="factor-salim-jarin">Salim</Pnj> y retrouvera la trace des caisses. Ra’zzir y emmène sa caravane.
        </p>
      </BookSection>

      <BookSection title="Trois marchands sans marchandise">
        <p>
          L’horloge est pleine. Demandez à chaque joueur où se trouve son personnage, puis lisez ce qu’on voit de la place, par une fenêtre ou entre deux volets. Si le groupe attend déjà sous les palmiers, il aperçoit seulement trois cavaliers au loin, et vous passez aux adieux.
        </p>
        <ALire>
          <p>
            Trois chevaux descendent la rue au pas. Devant le puits, une femme efface vos traces de boue à grands coups de balai, sans lever la tête. Un vieil homme pose la main sur l’œil bleu de sa porte, puis il rentre.
          </p>
          <p>
            Les cavaliers mettent pied à terre devant l’auberge. Leurs manteaux de marchands ont encore les plis du coffre. Le premier, un Haut-Elfe au sourire aimable, demande pardon à la femme pour la poussière. Les deux autres ne disent rien. L’un compte les fenêtres. L’autre marche vers le panneau d’affichage.
          </p>
        </ALire>
        <Plan id="act-i/the-refuge" cle="place" />
        <p>
          Le chef est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, un ancien comédien qui adore se déguiser. C’est lui qui fouillait la salle des casiers au scénario 1, et si le groupe l’y a vu, chacun reconnaît l’autre au premier regard. Deux éclaireurs l’accompagnent, une dague sous le manteau. Ils cherchent le dossier, ou la copie de la carte si Larethil a déjà repris l’étui et vu le cachet recollé.
        </p>
        <p>
          Elyndor a raconté à Keld qu’il avait fui le Thalmor, comme d’autres Hauts-Elfes installés en Lenclume. Si le groupe avait dit la vérité au guetteur, celui-ci n’en croit rien : il fait le tour par la cour et arrive essoufflé auprès des personnages. « Trois marchands. Celui qui parle est un Haut-Elfe. Vous le connaissez ? » Laissez-les répondre avant de continuer.
        </p>
        <p>
          Pendant ce temps, Elyndor s’accoude au comptoir, et la salle du fond entend tout.
        </p>
        <p>
          « Je cherche des amis, madame. Ils dormaient près du fort, la nuit de l’incendie, et je suis mort d’inquiétude. Ils n’auraient pas laissé un mot ? »
        </p>
        <p>« Non ! Des marchands, alors ? Et vous vendez quoi ? » demande Mara-Lys, beaucoup trop fort.</p>
        <p>« Du tissu. »</p>
        <p>« Ça tombe bien, il me faut des rideaux. Montrez-moi ça. »</p>
        <p>
          Elyndor a oublié le tissu. Il se lance dans une longue histoire de brigands et de balles de soie. Demandez aux joueurs ce qu’ils font pendant qu’il parle.
        </p>
        <p>
          Si personne n’intervient, les trois hommes lisent le panneau. Le faux avis de Riven les envoie aussitôt au galop vers le sud, et les personnages n’ont qu’à rester cachés. Sans lui, ils fouillent les maisons une à une, avec des excuses, et le muletier les mène droit à la cachette si on l’a laissé faire. Ils n’attaqueront pas les premiers au milieu de soixante Rougegardes.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’enfuir par la cave de l’auberge',
              suite: 'Possible si Mara-Lys a montré la trappe. Le groupe ressort derrière l’enclos, sans jet, et le muletier ne connaît pas ce passage.'
            },
            {
              quoi: 'Se cacher sous l’autel de sœur Anara',
              suite: 'Possible si elle a montré la dalle. Un éclaireur entre, Anara lui met dans les bras la bassine d’un malade, et il ressort très vite. Si le muletier a suivi le groupe, prévenez les joueurs qu’il arrive avec les elfes : ils doivent sortir et se glisser entre les maisons.'
            },
            {
              quoi: 'Se glisser entre les maisons',
              test: 'Furtivité DD 12, tout le groupe',
              suite: 'Chacun lance le dé. Avec une moitié de réussites, tout le monde quitte le village sans être vu.',
              rate: 'un éclaireur les repère derrière l’enclos et siffle. Ils peuvent se battre, ou courir et s’échapper, mais le Thalmor connaîtra leurs visages.'
            },
            {
              quoi: 'Demander à Keld de sonner la cloche',
              test: 'Discours DD 12',
              suite: 'Il lui faut une preuve que ces hommes sont du Thalmor. L’avis et son cachet suffisent, sans jet. Sans elle, il faut le convaincre. Jouez « Keld sonne la cloche ».',
              rate: 'il ne risquera pas la vie de ses voisins sur un doute. Il retient les marchands cinq minutes, le temps que le groupe disparaisse.'
            },
            {
              quoi: 'Menacer Elyndor de tout dire à Larethil',
              test: 'Discours DD 12',
              suite: 'Possible s’il a marchandé avec eux au fort, car il l’a caché à sa cheffe. Il perd son sourire, annonce à ses hommes que la piste part au sud et les emmène. Il ne décrira personne.',
              rate: 'il fait signe à ses éclaireurs. Jouez « Un combat autour du puits ».'
            },
            {
              quoi: 'Les attaquer',
              suite: 'Jouez « Un combat autour du puits ».'
            }
          ]}
        />
        <Autrement titre="Si les joueurs ont préparé une embuscade avec Keld">
          <p>
            Félicitez-les. Réglez la question de la preuve à l’avance, puis laissez les trois hommes descendre jusqu’au puits avant de faire sonner la cloche. Demandez à chaque joueur où il les attend.
          </p>
        </Autrement>
        <Autrement titre="Si Elyndor est mort au fort">
          <p>
            Un vieux vétéran du Thalmor le remplace, avec les mêmes chiffres. Il a appris son texte par cœur et le récite en regardant ses bottes.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe est à la table de la fenêtre">
          <p>
            Il voit venir les cavaliers, et il a juste le temps de filer par la cour. De là, il peut se glisser entre les maisons ou rejoindre Keld.
          </p>
        </Autrement>

        <BookHeading>Keld sonne la cloche</BookHeading>
        <p>
          Vingt habitants sortent avec des fourches et encerclent les chevaux. Hadring arrive en courant, noir de charbon, et distribue ses douze lances. Elyndor lève les mains en souriant de toutes ses dents, et chacun se tourne vers les personnages, car c’est à eux de dire ce qu’on fait de ces hommes.
        </p>
        <p>« On les garde, dit Hadring. J’ai une cave et j’ai des questions. »</p>
        <p>« On les renvoie, dit Keld. Trois hommes qui ne rentrent pas, il en vient trente pour les chercher. » Il regarde le groupe. « Vous les connaissez mieux que nous. Alors ? »</p>
        <Choix
          options={[
            {
              quoi: 'Les renvoyer',
              suite: 'On les reconduit à pied jusqu’à la frontière, et leurs chevaux restent au village. Ils décriront les personnages à leurs chefs.'
            },
            {
              quoi: 'Les interroger d’abord',
              suite: 'Elyndor préfère parler que rencontrer Hadring dans une cave. Lisez « Si le groupe attrape un des trois hommes », plus bas, puis Keld les renvoie.'
            },
            {
              quoi: 'Les garder prisonniers',
              suite: 'Keld accepte jusqu’au soir, pour laisser au groupe une journée d’avance. Ensuite, il les relâche, et ils raconteront ce qu’ils ont vu.'
            },
            {
              quoi: 'Les tuer',
              suite: 'Keld se met devant eux avec sa lance. « Pas à côté du puits. » Si les joueurs insistent, c’est au groupe seul de le faire, au combat. Les morts ne décriront personne, mais plus une porte ne s’ouvrira pour lui à Puits-Maigre.'
            }
          ]}
        />
        <p>
          Quel que soit leur choix, le Thalmor apprendra que le village a protégé le groupe, et il voudra se venger. Keld organise des tours de garde dès ce soir. Dites-le aux joueurs, et laissez-les lui donner un conseil.
        </p>

        <BookHeading>Un combat autour du puits</BookHeading>
        <p>
          Les femmes emportent leurs seaux, et le groupe reste face aux trois hommes. Chacun fuit dès qu’il a perdu la moitié de sa Santé, et le Thalmor connaîtra les visages du groupe si l’un d’eux s’échappe. Si un joueur pense à détacher leurs chevaux avant de frapper, les fuyards partent à pied et on les rattrape facilement.
        </p>
        <Autrement titre="Si le groupe attrape un des trois hommes">
          <p>
            Il négocie sa vie, et il a peu à vendre. Larethil les envoie récupérer des papiers et leurs lecteurs. Elle-même reçoit ses ordres de Vaelion Sul, un mage dont il prononce le nom très bas. Des machines, il sait seulement qu’on en achète beaucoup. Si le groupe le relâche, il le décrira à ses chefs.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Keld n’attend plus de preuve : on frappe des gens à terre à côté de son puits. Il sonne, le village sort, et les elfes détalent, avec le dossier si un personnage le portait. La copie de S’rifa, elle, tient dans une doublure, et ils ne la trouvent pas.
          </p>
          <p>
            Anara relève les blessés. Un personnage tombé à 0 de Santé garde une Blessure, selon la règle habituelle. Si le groupe n’a plus de carte, ne vous inquiétez pas, il en recevra une aux adieux.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="Les trois faux marchands"
        liste={[
          { nom: 'Espion Elyndor', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Fuit par les toits à la moitié de sa Santé.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Dague sous le manteau. Fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Adieux sous les palmiers">
        <p>
          Le groupe retrouve la caravane de Ra’zzir à la sortie du village, sous trois palmiers, là où la route de Haltevoie quitte celle de Sentinelle. Perle est attelée. Si les joueurs ne l’ont pas sauvée, un voisin y est allé.
        </p>
        <p>
          Si le groupe s’est caché ou enfui, Mara-Lys a fini par « avouer » aux marchands, en se tordant les mains, que les fugitifs filaient vers le sud. Ils y galopent encore.
        </p>
        <p>
          Prévoyez un quart d’heure. C’est la fin de l’acte I, et les joueurs doivent repartir avec les deux noms, une carte et une ville choisie.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Deux palefreniers encore pâles resserrent les sangles des chariots, et une mule grise refuse d’avancer. En haut de la rue, l’homme à la lance a repris sa place sur le banc. Derrière lui, au-dessus des montagnes, la fumée du fort monte toujours.
          </p>
          <p>
            Devant vous, la route se partage. À droite, elle grimpe vers des collines grises. À gauche, elle s’enfonce tout droit dans le sable, et l’air tremble au-dessus. Un marchand khajiit monte sur son siège, ajuste ses bagues et crie que Ra’zzir n’a jamais attendu personne.
          </p>
        </ALire>

        <BookHeading>Personne ne part sans la carte</BookHeading>
        <p>
          Demandez aux joueurs de vous montrer leur carte. S’ils n’en ont pas, ou si on vient de la leur prendre, la copie de S’rifa arrive maintenant. Si elle est encore leur amie, elle découd sa veste et réclame sa promesse de service. S’ils refusent, si elle est fâchée ou si elle n’est pas là, Riven sort la copie de sa cape et la leur donne pour rien.
        </p>
        <p>
          Cette règle n’a pas d’exception. Même un groupe parti sans dire adieu entend un cheval derrière lui, au bout d’une heure, et c’est Riven, avec la carte et les deux noms.
        </p>

        <BookHeading>Pourquoi ne pas simplement se cacher</BookHeading>
        <p>
          Celui ou celle qui a donné les deux noms récapitule, avec sa façon de parler : le Thalmor a brûlé un fort pour trois feuilles, il fait livrer des machines près d’Alinor, il s’intéresse à l’Airain creux, et Vaelion Sul veut la mort des témoins. Laissez les joueurs compléter, vous verrez ce qu’ils ont retenu.
        </p>
        <p>
          Quelqu’un proposera sûrement de disparaître. « Et vous dormirez comment ? Tant que vous êtes les seuls à savoir, il leur suffit de vous tuer. Le jour où tout le monde saura, ça ne leur servira plus à rien. »
        </p>
        <p>
          Quelqu’un d’autre voudra prévenir les Rougegardes. « De quoi ? D’un achat de ferraille ? Allez d’abord voir ce qu’il y a dans cette ruine. »
        </p>

        <BookHeading>Ammar donne la moitié d’un petit bâton en os</BookHeading>
        <p>
          Ammar est trop connu des espions pour passer une porte de ville. Il partira sous les tapis de Ra’zzir et descendra en route, chez des cousins caravaniers. Il cherche quoi dire, ne trouve pas, et tend au personnage le plus proche la moitié d’un petit bâton en os, fendu dans la longueur.
        </p>
        <p>
          « J’ai envoyé l’autre avec ma première lettre. Les caravaniers font comme ça, pour reconnaître les amis de leurs amis. Si les deux bouts s’emboîtent, vous venez de ma part. » Il s’installe sous un tapis, puis il ressort la tête. « Et merci. Pour le fort. J’ai oublié de le dire. »
        </p>
        <p>
          S’il est absent, le groupe a déjà reçu cet objet de lui au scénario 1 ou 2, et S’rifa ou Riven en explique l’usage. En ville, la personne choisie possède l’autre moitié, et ce morceau donnera +2 au premier jet de Discours avec elle.
        </p>

        <BookHeading>S’rifa leur dit au revoir</BookHeading>
        <p>
          Si elle n’est pas fâchée, S’rifa vient les saluer avant de retourner à ses affaires. « Vous avez de l’eau ? Prenez-en plus. Non, plus que ça. » Puis elle les serre tous dans ses bras, l’un après l’autre, ce qu’elle n’avait encore jamais fait.
        </p>
        <p>
          Elle en profite pour voler un petit objet à l’un d’eux. Choisissez lequel, notez-le et gardez le secret, elle le rapportera au scénario 15.
        </p>

        <BookHeading>Dix jours vers Sentinelle</BookHeading>
        <p>
          On roule la nuit, à cause de la chaleur, et on dort le jour sous les chariots. Le soir, les Khajiits mettent du miel dans la soupe. Ra’zzir montre aux personnages le Serpent, la seule constellation qui se promène dans le ciel, et il refuse d’installer le camp dessous. Demandez à chaque joueur sous quelle constellation son personnage est né, et s’il y croit.
        </p>
        <p>
          Le voyage est offert si le groupe a sauvé Perle. Sinon, il monte la garde et décharge les tapis.
        </p>

        <BookHeading>Dix jours vers Haltevoie</BookHeading>
        <p>
          Riven passe par un col où il gèle la nuit, puis par une lande semée de pierres levées, plus vieilles que tous les royaumes. Il les contourne toujours par la gauche et ne sait plus qui le lui a appris. Chaque soir, il fabrique un faux papier et sèche l’encre à la bougie. Il lui faut un métier pour chacun : laissez les joueurs choisir le leur.
        </p>
        <p>
          Ces papiers donneront +2 en Discours face aux gens de la ville. Riven fait demi-tour avant les portes.
        </p>

        <BookHeading>Une lettre de la sergente Dalia</BookHeading>
        <p>
          Au septième jour, si le groupe a aidé Dalia au scénario 1, un cavalier le rattrape. Keld lui a montré la route.
        </p>
        <p>
          « Mon registre vous dit toujours morts. Restez-le. J’ai reçu l’ordre d’écrire que le feu avait pris tout seul. Un homme du Conseil des Anciens est venu lire la liste des prisonniers, deux fois, et il est reparti fâché parce qu’il y manquait un nom. Je ne sais pas lequel. Brûlez ce billet. Dalia. »
        </p>
        <p>
          Il cherchait Ammar. Le conseiller Daro, membre de ce Conseil qui gouverne avec l’empereur, l’avait enfermé en secret et craint maintenant le scandale. Un groupe qui a lu la lettre du capitaine Varo fera le rapprochement. Les autres sauront au moins que l’Empire cache quelque chose, et ils rencontreront Daro au scénario 8.
        </p>
        <p>
          Dans tous les cas, le voyage efface la fatigue et les Blessures : Santé et Magie sont au maximum. Le dixième jour, des remparts apparaissent au bout de la route, avec une longue file d’attente devant la porte, et le scénario 4 commence.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Demandez aux joueurs ce qu’ils comptent faire en arrivant. S’ils ne répondent pas qu’ils cherchent quelqu’un pour lire la carte de l’Airain creux, rappelez-le-leur.
        </p>
        <p>
          Chacun ajoute +1 à une compétence utilisée aujourd’hui, et encore +1 pour la fin de l’acte I. Cochez ensuite les lignes de votre partie. L’Attention est un compteur du scénario 4 : elle mesure à quel point le Thalmor est sur la trace du groupe.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe part pour Haltevoie.', change: 'Son contact est l’archiviste Celinne Fairmont. Les faux papiers de Riven donnent +2 en Discours face aux gens de la ville.', quand: 'Scénario 4' },
            { fait: 'Le groupe part pour Sentinelle.', change: 'Son contact est le marchand Salim Jarin. Ra’zzir lui a peut-être déjà parlé des caisses aux trois plumes.', quand: 'Scénario 4' },
            { fait: 'Le groupe a les trois feuilles du dossier.', change: 'Il a des preuves, et le Thalmor veut les reprendre.', quand: 'Acte II' },
            { fait: 'Le groupe a seulement la copie de la carte.', change: 'Il peut trouver la ruine, sans rien pouvoir prouver. Le Thalmor cherche toujours ceux qui ont lu les feuilles.', quand: 'Acte II' },
            { fait: 'Le groupe a gardé l’avis de recherche.', change: 'Le cachet aux trois plumes aidera à convaincre Celinne ou Salim.', quand: 'Scénario 4' },
            { fait: 'Le portrait était ressemblant, ou un faux marchand a pu décrire le groupe.', change: 'Le Thalmor connaît leurs visages : 1 point d’Attention au départ, même si les deux sont vrais.', quand: 'Scénario 4' },
            { fait: 'L’avis était vague et personne n’a pu les décrire.', change: '0 point d’Attention au départ.', quand: 'Scénario 4' },
            { fait: 'Riven a écrit le faux avis.', change: 'Le groupe lui doit un service. Il voudra le nom du commanditaire des caisses, pour venger Tobin.', quand: 'Fin du scénario 5' },
            { fait: 'Le groupe a promis un service à S’rifa.', change: 'Elle lui demandera de faire disparaître un ordre d’arrestation à son nom.', quand: 'Scénario 8' },
            { fait: 'Ammar est parti avec Ra’zzir.', change: 'Il est à l’abri, et le groupe pourra le revoir.', quand: 'Scénario 15' },
            { fait: 'Keld a sonné la cloche, ou on s’est battu sur la place.', change: 'Le Thalmor viendra se venger du village. Les tours de garde et les lances de Hadring le sauveront.', quand: 'Scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
