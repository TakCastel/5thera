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

export const metadata: Metadata = { title: 'La Marche du colosse d’airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="L’essentiel">
        <p>
          Depuis trois jours, sur les routes de l’ouest, des gens jurent qu’ils ont vu marcher un géant de métal plus haut que les collines. Ce soir, vos joueurs vont le voir à leur tour.
        </p>
        <p>
          Les personnages reviennent d’Anvil, un grand port de l’Empire, où ils se sont battus pour une pierre magique de la taille d’une tête. Elle fera voler le navire qu’ils font construire en secret pour aller sur Masser, la plus grande des deux lunes, celle qui est rouge. Ils la rapportent à leur forteresse, qu’on appelle « le bastion ». En chemin, ils s’arrêtent dans une auberge au bord d’un fleuve, et le géant passe au-dessus d’eux dans la brume.
        </p>
        <p>
          Le lendemain matin, la moitié du groupe a vu une femme se noyer pendant la nuit, et l’autre moitié a joué aux cartes avec elle jusqu’à l’aube. Ils ont tous raison. Les deux nuits ont vraiment eu lieu, le monde ne peut en garder qu’une, et ce sont vos joueurs qui vont décider si cette femme est morte.
        </p>
        <p>
          Au bastion, une petite enquête leur apprend ensuite que le géant se fige dès que Masser se montre dans le ciel. Pour la première fois, ils savent comment l’arrêter. Mais dans trois semaines, Masser disparaîtra pendant trois jours, et il faudra être sur la lune avant.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le géant s’appelle le Numidium. Il a été construit il y a des milliers d’années par les Dwemers, un peuple d’ingénieurs qui a disparu tout entier, et personne ne sait comment. Bien plus tard, un général du nom de Tiber Septim l’a remis debout pour conquérir le continent et fonder l’Empire. Les Hauts-Elfes n’avaient jamais perdu Alinor, leur capitale. Quand le géant est arrivé devant ses murs, elle s’est rendue en moins d’une heure.
        </p>
        <p>
          Partout où il marche, la même journée peut se passer de plusieurs façons à la fois. Il y a deux siècles, quelqu’un l’a réveillé dans l’ouest, au bord de la baie d’Iliaque, et plusieurs royaumes ennemis ont tous gagné la même guerre. Le géant a été détruit cette année-là, et ses morceaux se sont éparpillés dans toutes ces versions de l’histoire.
        </p>
        <p>
          Le Thalmor, le parti qui gouverne aujourd’hui les Hauts-Elfes, les a ramassés un par un. Il a remonté le géant en secret près d’Alinor et il a posé la dernière pièce il y a trois jours. Pendant les travaux, on en voyait déjà des bouts apparaître à l’autre bout du continent, comme ce bras de métal aperçu dans la brume au scénario 8.
        </p>
        <p>
          Comme le Numidium est fait de morceaux de plusieurs histoires, il les traîne toutes derrière lui, et ceux qui le croisent peuvent vivre deux nuits différentes en même temps. Dans la campagne, on appelle ça une distorsion. Au bout de quelques heures, le monde garde une des deux nuits et oublie l’autre.
        </p>
        <RuleBox title="Celui qui a envoyé le géant" label="Pour vous seul">
          <p>
            C’est Vaelion Sul, un archimage du Thalmor et le grand ennemi de la campagne. Les joueurs ont lu son nom au scénario 1 et ils ont entendu sa voix au scénario 9.
          </p>
          <p>
            Il a envoyé le Numidium vers la Cité impériale, la capitale de l’Empire. Personne ne conduit le géant. Il marche, il disparaît, il reparaît plus loin, et il mettra des semaines à arriver.
          </p>
          <p>
            Vaelion veut bien plus que raser une ville. Il veut un monde où l’Empire n’a jamais existé, et pour l’obtenir, il lui faut le géant et une très vieille machine cachée sur Masser. Les joueurs le comprendront peu à peu, d’ici au scénario 13.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Ressortez vos notes du scénario 8. Ce jour-là, à la capitale, cinq personnes puissantes ont proposé leur aide pour construire le navire : la légate Serena, le conseiller Daro, la magistère Calara, l’espionne Silene et l’envoyé Vedran. Regardez avec qui le groupe a conclu un accord, car ces gens-là vont se réunir au bastion avant la fin du chapitre. On vous redira qui ils sont quand ils prendront la parole.
        </p>
        <Autrement titre="Si le groupe avait refusé tout le monde">
          <p>
            Au scénario 8, les joueurs vous ont dit lequel des cinq ils préféraient. Celui-là les aide en cachette, et il est venu seul au bastion sans prévenir son camp. Quand ce chapitre parle des « alliés », c’est donc de lui qu’il s’agit.
          </p>
        </Autrement>
        <p>
          Prenez aussi une feuille et un crayon. Le Thalmor a appris qu’un navire se construit quelque part en Cyrodiil, la province où se trouve le bastion, et il a envoyé une armée fouiller la région. Vous allez dessiner sa progression, et tout le monde doit pouvoir la suivre des yeux.
        </p>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            Dessinez un cercle, coupez-le en huit cases et posez-le au milieu de la table. C’est l’horloge de l’armée. Quand le groupe perd du temps ou laisse des traces derrière lui, vous cochez une case. Gardez bien la feuille pour le scénario 11.
          </p>
          <p>
            Si les huit cases sont cochées, l’armée a trouvé le bastion, et le navire devra décoller sous ses flèches.
          </p>
          <p>
            Certaines actions font reculer l’armée, et vous effacez alors une case. S’il n’y a rien à effacer, la prochaine case à cocher ne comptera pas.
          </p>
          <p>
            Pendant ce scénario, ne cochez jamais plus de deux cases, parce que les voyages du scénario 11 en prendront déjà cinq. Si vous deviez en cocher une troisième, laissez l’horloge comme elle est. Ce sont les ouvriers du bastion qui s’épuisent à rattraper le retard, et au scénario 11, le groupe aura -2 à son premier jet pour repérer un sabotage. Cette pénalité ne compte qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Sur la route on parle d’un géant">
        <p>
          Il y a trois jours, la flotte des Hauts-Elfes attaquait Anvil. Le groupe est reparti vers l’est avec la grosse pierre bleue dans son chariot, et il n’est pas seul sur la route. Des familles s’éloignent de la côte avec leurs matelas et leurs poules, et à chaque halte, on ne parle que d’une chose.
        </p>
        <p>
          Un soldat a vu un géant au sud. Un berger l’a vu au nord, le même soir et à la même heure, et ils sont près d’en venir aux mains. Plus loin, une femme pleure parce que le géant a écrasé sa grange avec les deux vaches. Son mari lui répète qu’il vient de les traire.
        </p>
        <p>
          Personne ne ment. À cause de la distorsion, tous ces gens ont vraiment vu ce qu’ils racontent. Si un joueur leur demande des preuves, le mari montre le seau de lait, encore tiède, et la femme montre la poussière de la grange dans ses cheveux. Laissez vos joueurs se moquer d’eux s’ils en ont envie, car demain matin, ils seront à leur place.
        </p>
      </BookSection>

      <BookSection title="Une soirée à l’auberge du pont">
        <p>
          Le soir, le groupe arrive au bord de la Strid, un fleuve gonflé par des jours de pluie, et le traverse sur un vieux pont de pierre. Il y a une auberge juste de l’autre côté, et tous les voyageurs s’y arrêtent pour dormir. L’eau passe à dix pas des murs. Depuis la salle, on l’entend gronder.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Avant la fin de la soupe, une femme vient s’asseoir à leur table sans demander la permission. Livia Cento est une grande rousse de vingt-huit ans, avec de la boue jusqu’aux genoux. Elle porte le courrier de la Légion, l’armée de l’Empire, et elle garde sa sacoche contre elle, même pour manger. Elle dort chaque nuit dans une auberge différente, alors elle s’est habituée à se faire des amis en une soirée. Elle sort ses cartes, qu’elle adore et auxquelles elle joue très mal.
        </p>
        <p>
          « Vous avez des enfants, vous ? » demande-t-elle en distribuant.
        </p>
        <p>
          « Vous venez de vous donner cinq cartes », dit son voisin, un marchand qui aimerait bien gagner proprement.
        </p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi, j’ai une fille, Junia. Elle a quatre ans. C’est ma mère qui la garde, à Skingrad. La dernière fois que je suis rentrée, la petite lui a demandé qui j’étais. »
        </p>
        <p>
          Elle tape sur sa sacoche. « J’ai une lettre à livrer là-bas demain soir. Si elle arrive à l’heure, on me donne un poste en ville et je ne repars plus. C’est promis. » Elle regarde le personnage le plus proche. « Vous croyez qu’à cet âge-là, ça revient vite ? De reconnaître les gens ? »
        </p>
        <p>
          Laissez-le répondre et prenez votre temps. Demain, les joueurs vont décider si Livia vit ou si elle meurt, et il faut qu’ils l’aiment bien. Si vous avez un jeu de cartes, sortez-le et distribuez pour de vrai. Livia triche, elle se fait prendre à chaque fois, et elle demande à chacun d’où il vient.
        </p>
        <p>
          Quand vous sentez qu’ils se sont attachés à elle, un grand coup sourd monte du sol, et tous les verres glissent du même côté de la table.
        </p>

        <BookHeading>Le géant au-dessus du pont</BookHeading>
        <p>Toute la salle se lève et court dehors, Livia aussi. Lisez ce texte.</p>
        <ALire>
          <p>
            La pluie s’est arrêtée et la brume recouvre le fleuve. Sur le pont, une famille avance vers vous avec sa charrette. Un deuxième coup fait trembler la rive, et la charrette saute sur les pierres.
          </p>
          <p>
            À côté du pont, il y a dans l’eau une masse de métal grande comme une maison, et le courant se casse dessus. C’est un pied. Très haut, la brume s’ouvre sur un genou gros comme un clocher, d’où l’eau du fleuve retombe en cascade.
          </p>
          <p>
            Le genou se plie. À l’ouest, les nuages s’écartent, un croissant de lune rouge apparaît, et le genou s’arrête. Livia attrape la manche de son voisin. Un nuage repasse devant la lune, et là-haut, le métal recommence à grincer.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          Les joueurs viennent de voir la lune arrêter le géant. Ne le leur faites pas remarquer, ils auront besoin de ce souvenir au bastion. Demandez-leur ce qu’ils font.
        </p>
        <Choix
          options={[
            {
              quoi: 'Rester devant l’auberge',
              suite: 'La brume se referme sur le géant et on ne voit plus rien à trois pas. Quand elle se lèvera, il sera parti.'
            },
            {
              quoi: 'Courir aider la famille sur le pont',
              suite: 'Livia s’élance en même temps. Ne demandez pas de jet. La brume avale le personnage, et vous vous arrêtez là. Vous raconterez la suite dans un instant.'
            },
            {
              quoi: 'S’approcher du géant',
              test: 'Sang-froid DD 15 à chaque tour',
              suite: 'Le personnage arrive tout près du pied. Le métal est si froid que la brume gèle dessus, et l’eau tombe de très haut autour de lui. Puis la brume se referme et il n’y a plus rien.',
              rate: 'le personnage passe un moment dans une autre version de la nuit, et ses compagnons ne le voient plus. Il revient quand l’un d’eux l’appelle par son nom.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'La flèche ou le sort part droit sur lui et ne traverse que de la brume. Le géant est déjà un peu plus loin. Rien ne peut le blesser, donc ne cherchez pas ses chiffres dans ce chapitre.'
            }
          ]}
        />

        <BookHeading>Deux groupes et deux nuits</BookHeading>
        <p>
          Arrêtez la scène ici et séparez vos joueurs en deux groupes. Emmenez-les l’un après l’autre dans une autre pièce et racontez à chacun la fin de sa nuit. Les deux histoires sont différentes. Ne prévenez personne, dites seulement que vous avez besoin de les voir à part, et demandez-leur de ne rien raconter avant que tout le monde soit revenu à table.
        </p>
        <p>
          Au premier groupe, racontez la nuit du fleuve.
        </p>
        <ALire>
          <p>
            Le pont se fend, et la famille est coincée au milieu. Livia sort une lettre de sa sacoche et la fourre dans la main de l’un de vous. « Gardez-moi ça au sec, je reviens. » Elle court sur le pont et ramène les deux enfants sous ses bras, puis elle repart chercher la mère.
          </p>
          <p>
            La mère a le temps de passer. Derrière elle, les pierres s’en vont d’un seul coup, avec Livia dessus. Vous longez la rive avec des lanternes jusqu’au matin, en l’appelant. L’aubergiste retrouve une botte dans les roseaux.
          </p>
        </ALire>
        <p>
          Choisissez qui a reçu la lettre et dites-lui de la noter sur sa fiche. Demandez aux autres ce qu’ils ont fait pour la chercher, puis passez au deuxième groupe et racontez-lui la nuit des cartes.
        </p>
        <ALire>
          <p>
            Le pont s’écroule tout de suite, mais la famille a eu le temps de reculer. Livia court jusqu’au bord de l’eau en criant, la sacoche ouverte sur la hanche. Sur l’autre rive, une lanterne s’allume et se balance. Tout le monde va bien.
          </p>
          <p>
            Vous rentrez vous sécher près du feu. L’aubergiste offre du vin chaud, et Livia redistribue les cartes. Elle perd jusqu’à l’aube, puis elle monte se coucher en vous devant quatre septims, les pièces d’or de l’Empire.
          </p>
        </ALire>
        <p>
          Demandez à ce groupe-là qui a gagné le plus, et ce que Livia leur a raconté de sa fille pendant la nuit. Chaque souvenir qu’ils inventent comptera au petit déjeuner.
        </p>
        <p>
          Si un personnage avait couru vers le pont, ajoutez-le dans l’histoire de son groupe. La nuit du fleuve, il a porté un des enfants. La nuit des cartes, c’est lui qui a crié à la famille de reculer. La fin ne change pas.
        </p>
      </BookSection>

      <BookSection title="Le petit déjeuner où Livia revient">
        <p>
          Réunissez toute la table. C’est le matin, et les personnages mangent leur bouillie dans la salle de l’auberge. Demandez-leur de quoi ils parlent, puis taisez-vous. Très vite, les uns vont dire que Livia est morte, et les autres qu’elle dort à l’étage.
        </p>
        <p>
          Laissez-les se disputer deux minutes. S’ils cherchent des preuves, ils en trouvent pour les deux nuits. La mère et ses enfants dorment dans une chambre de l’auberge, et par la fenêtre, on les voit aussi sur l’autre rive, en train de réparer leur charrette. Demandez ensuite à celui qui avait reçu la lettre de regarder dans sa poche. Elle est là, et le papier est encore mouillé.
        </p>
        <p>
          À ce moment-là, l’escalier grince et Livia descend en bâillant. « Qui a pris ma lettre ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »
        </p>
        <p>
          Le choc secoue tout le monde, et chaque personnage fait un jet de Sang-froid DD 13. S’il le rate, il se met à trembler et il a -2 à tous ses jets, jusqu’à ce qu’un compagnon le calme en lui rappelant un souvenir commun, comme leur évasion de prison. Redemandez ce jet chaque fois que les personnages vivent une distorsion.
        </p>
        <p>
          Montrez ensuite que les deux nuits ne peuvent pas tenir ensemble. Livia tend la main vers la lettre, et l’encre s’efface. Elle recule, et les mots reviennent. Si quelqu’un lit la lettre à voix haute, c’est Livia qui s’efface, et on voit la rampe de l’escalier à travers son épaule.
        </p>
        <p>
          Elle regarde ses mains et elle comprend. « Je suis tombée dans l’eau, c’est ça ? » Elle s’assoit. « Je ne me rappelle pas l’eau. Je me rappelle les cartes. Dites-moi que c’était les cartes. »
        </p>

        <BookHeading>Choisir quelle nuit est la vraie</BookHeading>
        <p>
          Expliquez maintenant la règle aux joueurs, sans rien cacher. Le monde va garder la nuit que tous les personnages raconteront ensemble, à voix haute. La nuit du fleuve, l’eau a emporté Livia, et sa lettre est dans la poche d’un personnage. La nuit des cartes, la lettre est tombée de la sacoche ouverte pendant que Livia courait sur la rive, et c’est la lettre que l’eau a emportée. Ils garderont donc l’une ou l’autre.
        </p>
        <p>
          Dites-leur aussi ce que contient la lettre. C’est le rapport d’un éclaireur de la Légion, qui a noté quelles routes l’armée du Thalmor va fouiller. Avec lui, le groupe peut protéger tous ceux qui travaillent au bastion. Livia ne l’avait jamais ouverte, et elle écoute avec eux.
        </p>
        <p>
          Si un joueur lui demande ce qu’elle veut, elle répond tout de suite. « Moi ? Je veux être à Skingrad ce soir. Même sans la lettre. » Puis elle regarde le papier mouillé. « Il y a beaucoup de monde, dans votre forteresse ? »
        </p>
        <Choix
          titre="Quelle nuit racontent-ils ?"
          options={[
            {
              quoi: 'Raconter la nuit du fleuve',
              prix: 'Livia disparaît',
              suite: 'La chaise de Livia est vide. L’aubergiste enlève l’assiette de trop et dit que c’est bien triste, cette petite du courrier qui s’est noyée. Il se souvient de l’avoir cherchée toute la nuit avec eux. Les personnages gardent la lettre, et elle leur permet de laisser de fausses traces là où l’armée va chercher. Ajoutez une neuvième case à l’horloge.'
            },
            {
              quoi: 'Raconter la nuit des cartes',
              prix: 'La lettre s’efface',
              suite: 'Dans la poche du personnage, la feuille devient blanche. Livia est vivante, et elle rit et pleure en même temps. Sans la lettre, elle n’aura pas le poste promis, alors elle va embrasser sa fille, puis elle rejoint le groupe au bastion. Penser à elle donne du courage : une fois par scénario, un personnage qui rate un jet de Sang-froid face à une distorsion peut le relancer.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs veulent garder Livia et la lettre">
          <p>
            Ils vont sûrement essayer de recopier la lettre, ou de l’apprendre par cœur. Ça ne marche pas. Si elle est partie dans le fleuve avant d’être lue, la copie s’efface et personne ne se rappelle ce qu’il a lu. Ils ne peuvent pas non plus inventer une troisième nuit où tout finit bien, parce que le monde ne garde que ce que quelqu’un a vraiment vécu.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe choisit le fleuve et va voir Junia">
          <p>
            Junia, la fille de Livia, habite à Skingrad, la prochaine ville sur leur route. Sa grand-mère ouvre la porte avec la petite sur le bras. Elle a mis un couvert de plus pour ce soir, et elle demande aux personnages s’ils ont croisé sa fille en chemin.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs n’arrivent pas à se mettre d’accord">
          <p>
            À midi, le monde choisit tout seul. La lettre s’efface dans tous les cas, et vous lancez un dé pour Livia.
          </p>
          <p>
            Si le résultat est pair, elle disparaît au milieu d’une phrase, et tout le monde se souvient de l’avoir vue se noyer. S’il est impair, elle reste en vie, mais elle se souvient de s’être noyée, et elle rentre chez elle sans se retourner. Dans les deux cas, le groupe ne gagne ni la neuvième case ni la possibilité de relancer un jet.
          </p>
        </Autrement>
        <RuleBox title="Les petites choses qui clochaient" label="Pour vous seul">
          <p>
            Depuis le premier scénario, vous avez peut-être glissé de petites étrangetés dans la partie : le fort intact au milieu de l’incendie, l’empreinte de botte, l’histoire promise à Joss, la farine sur les pièces du barbier, le bol au poisson bleu. C’était déjà le géant. Chaque fois que le Thalmor l’essayait, un morceau d’une autre histoire passait à travers la nôtre.
          </p>
          <p>
            Ne le dites pas. Si un joueur s’en souvient tout seul, laissez-le raconter aux autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois espions sur la route de Skingrad">
        <p>
          Skingrad est à une journée de l’auberge, au milieu des vignes. Depuis deux siècles, ses habitants se disputent pour savoir si le meilleur vin de Cyrodiil est celui des frères Surilie ou celui de la vieille Tamika, et ils posent la question à tous les voyageurs. Une fois la ville passée, il reste quatre jours de route jusqu’au bastion.
        </p>
        <p>
          Depuis ce matin, trois personnes suivent le groupe en se relayant : un colporteur, une nonne et un garçon d’écurie. Ils sont payés par l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe au service du Thalmor, qui court après les personnages depuis l’acte II. Il cherche l’endroit où se construit leur navire. Si on le laisse faire, ses trois espions marcheront derrière le groupe jusqu’à la porte.
        </p>
        <Autrement titre="Si Vaelor est mort à l’acte II">
          <p>
            Le Thalmor a envoyé un autre espion, qui a repris son nom, son carnet et son travail. Il est aussi poli que le premier. Dans toute la suite de la campagne, quand on parle de Vaelor, c’est lui.
          </p>
        </Autrement>
        <Choix
          titre="Est-ce que le groupe les remarque ?"
          options={[
            {
              quoi: 'Surveiller la route',
              test: 'Perception DD 13',
              suite: 'Le groupe s’aperçoit qu’il croise la même nonne pour la troisième fois. Il repère vite les deux autres, et il peut décider quoi faire d’eux. Si l’espionne Silene est son alliée, elle lui avait décrit les gens de Vaelor, et il a +2 à ce jet.',
              rate: 'les trois espions suivent le groupe jusqu’au bout. Vaelor sait maintenant où est le bastion, et vous cochez 1 case. Passez directement à l’arrivée au bastion.'
            }
          ]}
        />
        <Choix
          titre="Que faire des trois espions ?"
          options={[
            {
              quoi: 'Les semer dans les vignes',
              suite: 'Les vignes sont hautes, et les vignerons lâchent leurs chiens sur les gens qui traînent entre les rangs. Le groupe demande la permission de passer et disparaît, sans jet.'
            },
            {
              quoi: 'Les emmener vers une fausse cachette',
              test: 'Discours ou Illusion DD 13',
              suite: 'Dans un vieux fort abandonné, un personnage crie des ordres à des ouvriers qui n’existent pas. Les espions y croient et l’armée ira fouiller là-bas. Effacez une case.',
              rate: 'les espions n’y croient pas. Pour les perdre, il faut faire un détour de deux jours. Cochez 1 case.'
            },
            {
              quoi: 'Attraper le colporteur',
              suite: 'Les deux autres s’enfuient. Le colporteur avait juste besoin d’argent, et il raconte tout. Il doit écrire où se trouve le groupe sur un petit papier, et le glisser ce soir dans le tronc à offrandes d’une chapelle de Skingrad. Quelqu’un viendra le prendre pendant la nuit. Si le colporteur est mort dans la bagarre, le papier est dans sa poche, avec le nom de la chapelle.'
            }
          ]}
        />
        <p>
          Si les joueurs connaissent la chapelle, ils peuvent glisser un faux message dans le tronc. Vaelor le croira et il cherchera leur chantier dans le nord pendant des semaines, sans que l’horloge change. Ils peuvent aussi se cacher dans la chapelle pour voir qui vient. Dans ce cas, jouez la scène qui suit. Sinon, passez à l’arrivée au bastion.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          C’est une petite chapelle de Zénithar, le dieu des marchands et des gens qui travaillent. Les vignerons y laissent une pièce avant chaque récolte. Deux rangées de bancs mènent à l’autel, avec le tronc à offrandes juste à côté, et il n’y a qu’une porte. Derrière les colonnes, il fait assez noir pour attendre sans être vu.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          Au milieu de la nuit, Vaelor entre seul. Il est mince, bien habillé, et on le prendrait pour un fils de marchand. Il ouvre le tronc pour y prendre son papier, et c’est là qu’il aperçoit le groupe. Il remet une par une les pièces des vignerons à leur place, referme le couvercle et s’assoit sur un banc, les mains bien en vue.
        </p>
        <p>
          « Vous avez marché vite, je vous croyais encore à deux jours d’ici. Puisque vous êtes là, dites-moi où vous construisez votre navire, et moi, je vous dis quelles routes l’armée va fermer ce mois-ci. Il y en a deux, et je crois bien que vos chariots devaient en prendre une. »
        </p>
        <p>
          Si les joueurs lui demandent pourquoi il trahirait sa propre armée, il a l’air un peu surpris. « Les généraux veulent vous arrêter. On m’a seulement demandé de vous trouver. » Et s’ils refusent, il hoche la tête. « Je vous trouverai quand même, vous savez. Ce sera plus long, et j’aurai froid aux pieds. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire où est le bastion',
              prix: 'Vaelor connaît le bastion',
              suite: 'Il tient parole, et ce qu’il dit sur les deux routes est vrai. Les chariots du groupe passeront ailleurs. Effacez une case.'
            },
            {
              quoi: 'Lui donner une fausse adresse',
              test: 'Discours DD 15',
              suite: 'Il les croit et il leur donne les deux routes. Effacez une case. Il cherchera longtemps au mauvais endroit.',
              rate: 'il écoute jusqu’au bout, très poliment. « C’est joliment raconté. » Il se lève et il s’en va sans rien dire des routes.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il les salue et il s’en va les mains vides.'
            },
            {
              quoi: 'L’attaquer par surprise',
              test: 'Furtivité DD 14',
              suite: 'Vaelor s’enfuit au premier coup reçu et laisse tomber sa sacoche. Dedans, il y a un billet sans signature, d’une écriture qui penche à gauche : « J’ai la place. On m’emmène au chantier cette semaine, dans un chariot bâché. Je ne verrai pas la route. » Vaelor a donc un complice parmi les nouveaux ouvriers. Au scénario 11, cet indice donnera +2 au premier jet pour repérer un sabotage.',
              rate: 'Vaelor les a vus venir, et ses deux soldats sont déjà à la porte. Il faut se battre. Lui s’enfuit quand même au premier coup reçu et laisse tomber sa sacoche.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs bloquent la porte">
          <p>
            C’est la seule sortie, donc Vaelor est coincé et il se bat jusqu’au bout. Le groupe peut le tuer, ou l’assommer et le remettre aux gardes de la ville. Il ne dira rien, mais il a sa sacoche sur lui. Le Thalmor enverra un autre espion, qui reprendra son nom et saura tout ce que le premier savait.
          </p>
        </Autrement>
        <RuleBox title="Vaelor ne dit pas tout à l’armée" label="Pour vous seul">
          <p>
            Notez si Vaelor sait où est le bastion. Il le sait si personne n’a remarqué ses trois espions, ou si le groupe le lui a dit. Dans tous les autres cas, il cherche encore.
          </p>
          <p>
            Même s’il l’apprend, il indique seulement la bonne région aux généraux du Thalmor. L’armée ne saura où aller que le jour où l’horloge sera pleine.
          </p>
          <p>
            C’est son maître, l’archimage Vaelion, qui le veut ainsi. Le groupe possède un petit cristal bleu, la clé de la machine de Masser, et Vaelion n’a jamais réussi à le lui reprendre. Il préfère donc que les personnages le lui apportent eux-mêmes là-haut, et pour ça, il faut que leur navire parte. Il voudrait seulement qu’il parte trop vite, mal réparé, et qu’il ne puisse pas revenir.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        titre="Si l’on se bat contre Vaelor et ses hommes"
        liste={[
          { nom: 'Espion Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. S’enfuit dès qu’il est touché, sauf si la porte est bloquée.' },
          { nom: 'Les trois espions de la route', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Le colporteur, la nonne et le garçon d’écurie. Ils fuient à la moitié de leur Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Ils attendent Vaelor dans la rue. Si la surprise a réussi, ils arrivent au troisième tour, et seulement si le combat fait du bruit.' }
        ]}
      />

      <BookSection title="L’arrivée au bastion">
        <p>
          Quatre jours plus tard, le groupe arrive chez lui. Le bastion est la vieille forteresse où se construit le navire. Au scénario 8, les joueurs lui ont inventé un nom et des détails, alors ressortez-les et remettez-les sous leurs yeux.
        </p>
        <p>
          On entre par la porte du sud, dans une grande cour. La forge et l’écurie sont à gauche. La cuisine est à droite, avec les chambres au-dessus. Au fond, contre la falaise, il y a la salle commune, avec deux petites pièces à côté. De grands panneaux de bois ferment une partie du sol de la cour. Le navire est juste en dessous, dans une cave immense qu’on appelle la cale.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          La dernière fois, tout était vide. Aujourd’hui, la forge fume, quelqu’un se dispute avec une mule, et des ouvriers que les personnages n’ont jamais vus les saluent par leur nom.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> les attend à la porte, une liste à la main. C’est le secrétaire de la légate Serena, une générale de l’Empire. Il s’est installé au bastion après la bataille d’Anvil, et il s’occupe des ouvriers et de la nourriture. D’habitude, il commence par s’excuser. Aujourd’hui, il a quelque chose à leur montrer.
        </p>
        <p>
          « Descendez voir ! Vous vous rappelez la vieille carcasse du lac Rumare, celle qui dormait dans un hangar de l’Empire ? Eh bien, c’est votre navire. » Il est déjà dans l’escalier, au fond de la salle commune, et il a oublié sa liste sur une caisse. « Pardon, attention à la marche. »
        </p>
        <p>
          En bas, une vieille coque de métal est suspendue à des chaînes, trouée et couverte de vase sèche. Ce sont les Dwemers qui l’ont construite. Au scénario 6, le groupe avait trouvé les plans d’un navire volant dans une de leurs ruines, l’Airain creux. En les lisant, les artisans ont reconnu la carcasse que l’Empire gardait depuis deux siècles sans savoir ce que c’était. Il n’y a plus qu’à la réparer.
        </p>
        <p>
          Laissez les joueurs en faire le tour et passer la main dans les trous. Demandez à chacun ce que son personnage va regarder en premier.
        </p>
        <RuleBox title="La grosse pierre et le petit cristal" label="Pour s’y retrouver">
          <p>
            Le groupe a deux pierres bleues, et tout le monde les confond. Profitez de cette visite pour rappeler laquelle fait quoi.
          </p>
          <p>
            <strong>La grosse pierre</strong> vient d’Anvil. On va l’installer au centre du navire, et c’est elle qui le fera voler.
          </p>
          <p>
            <strong>Le petit cristal</strong> vient de l’Airain creux. On l’appelle aussi le fragment. Le groupe sait qu’il ouvre quelque chose sur Masser, sans savoir quoi. Caeso l’enferme dans un coffret de plomb, dans une niche fermée à clé au fond de la cale.
          </p>
        </RuleBox>
        <Autrement titre="Si Tomas et Linneve ont été invités au bastion">
          <p>
            Ce sont les deux compagnons de Cassian, le capitaine mercenaire du scénario 7. Au scénario 9, les joueurs ont pu leur offrir une place ici, et ils sont arrivés avec Caeso. Montrez-les en passant, à l’écurie, avec du foin dans les cheveux. S’il n’en reste qu’un, montrez celui-là.
          </p>
        </Autrement>

        <BookHeading>Le savant qui les croit</BookHeading>
        <p>
          Caeso a engagé quelqu’un pour diriger le chantier. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est un grand savant maigre et mal rasé, avec des lunettes rayées. Il étudie les Mananautes, des explorateurs que l’Empire envoyait autrefois vers les lunes, et ça fait vingt ans que ses collègues se moquent de lui. Il a rempli de livres le bureau qu’on lui a donné, à l’étage, au-dessus de la salle commune.
        </p>
        <p>
          Les personnages vont sûrement lui raconter leur nuit à l’auberge. Irius les laisse finir, va chercher deux vieux livres de comptes et les ouvre côte à côte sur la table.
        </p>
        <p>
          « Regardez. C’est un marchand de Sentinelle, il y a deux siècles. Même homme, même mois. Dans ce livre-ci, il est ruiné. Dans celui-là, il est riche et il marie sa fille. J’ai vérifié l’encre et le papier. Les deux sont vrais. »
        </p>
        <p>
          « Cette année-là, un géant de métal a marché là-bas. On l’appelait le Numidium. C’est son genou que vous avez vu. » Il enlève ses lunettes. « Vous n’êtes pas fous. Pardon, j’aurais dû commencer par ça. »
        </p>
        <p>
          Laissez les joueurs respirer, puis aidez-les à faire un lien. La toute première nuit de la campagne, à Fort Brisegrès, le Thalmor a massacré une garnison pour reprendre un dossier. On y trouvait une liste d’achats, des centaines de morceaux de vieilles machines livrés à Alinor. Maintenant, on sait qu’ils servaient à remonter le géant.
        </p>
      </BookSection>

      <BookSection title="Trois témoins qui ont vu le géant">
        <p>
          Irius croit savoir ce qui arrête le Numidium, mais il s’est déjà trompé devant tout le monde et il veut en être sûr. Ces derniers jours, les chariots de Caeso ont ramassé sur les routes des gens qui fuyaient le géant, et trois d’entre eux l’ont vu de près. Irius demande au groupe de les interroger à sa place. « Allez-y, vous. Moi, je leur ferais dire ce que j’ai envie d’entendre. »
        </p>
        <p>
          Dans leurs trois histoires, le géant s’immobilise quand la lune rouge est dans le ciel, et aucun des trois ne s’en est rendu compte. Gardez-le pour vous, c’est aux joueurs de le trouver.
        </p>
        <p>
          Un vieux guetteur et une soldate attendent dans les deux petites pièces à côté de la salle commune. Le mur qui les sépare est très mince, et chacun entend ce qui se dit chez l’autre. Le troisième témoin se chauffe devant la cheminée de la salle commune.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <p>
          Le guetteur et la soldate ont encore peur, et il faut les mettre en confiance. Faites faire ce jet une fois pour chacun, avant de lire ce qu’ils racontent.
        </p>
        <Choix
          titre="Avec le guetteur et avec la soldate"
          options={[
            {
              quoi: 'Les aider à raconter leur histoire',
              test: 'Discours ou Guérison DD 12',
              suite: 'Le témoin raconte tout, y compris ce que faisait la lune.',
              rate: 'le témoin commence son histoire, puis il fond en larmes. Arrêtez de lire juste avant qu’il parle de la lune. Les autres témoins suffisent pour trouver.'
            }
          ]}
        />

        <BookHeading>Le vieux guetteur</BookHeading>
        <p>
          C’est un vieil homme qui tourne son bonnet entre ses mains. Pendant quarante ans, il a surveillé la mer du haut d’une tour, sur la côte. Le soir où le groupe était à l’auberge, il a vu le géant lui aussi, à la même heure et à plusieurs jours de marche de là, debout dans la mer.
        </p>
        <p>
          « L’eau bouillait autour de ses jambes. Et puis elle est devenue dure, on aurait dit du verre. Il venait vers ma tour. Un pas, et encore un. » Il s’arrête pour reprendre son souffle. « Là, les nuages se sont ouverts et j’ai vu la lune, la rouge. Juste un croissant. Et lui, il est resté le pied en l’air. Alors j’ai couru. »
        </p>

        <BookHeading>La soldate qui s’est enfuie</BookHeading>
        <p>
          Elle a vingt-deux ans et une main bandée. Sa troupe a croisé le géant un jour où le ciel était couvert de nuages.
        </p>
        <p>
          « Il nous a envoyé une espèce de lumière. Moi, j’étais gelée. Rufio, juste à côté de moi, criait que ça brûlait. Après, je ne sais plus. Je me suis réveillée le lendemain soir, couchée entre ses pieds. Le ciel était dégagé, il y avait la lune rouge au-dessus des arbres. J’ai rampé pendant une heure pour m’éloigner. Il n’a pas bougé une seule fois. »
        </p>
        <p>
          Elle a aussi quelque chose à demander. Au lieu de rejoindre l’armée, elle s’est enfuie, et la Légion punit durement les déserteurs. « Ne dites rien à monsieur Caeso. S’il vous plaît. Il note tout. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder son secret',
              suite: 'La soldate change de nom et reste au bastion, où elle épluche les légumes à la cuisine. La légate Serena l’apprendra, et elle en parlera au scénario 15.'
            },
            {
              quoi: 'La dénoncer à Caeso',
              suite: 'Deux soldats viennent la chercher. De l’autre côté du mur, le vieux guetteur a tout entendu, et lui aussi a abandonné son poste. S’il n’a pas encore parlé, il ne dira plus un mot.'
            }
          ]}
        />

        <BookHeading>Ra’zzir et sa prière</BookHeading>
        <p>
          Les personnages connaissent le troisième témoin. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est un marchand à la tête d’une caravane, rencontré au village de Puits-Maigre, à l’acte I. C’est un Khajiit, un homme-chat, et comme beaucoup des siens, il parle de lui par son prénom. Les Khajiits prient les deux lunes. Selon la forme qu’elles ont le soir de sa naissance, un petit deviendra grand comme un tigre, ou marchera debout comme Ra’zzir, ou ne sera jamais plus gros qu’un chat de cuisine.
        </p>
        <p>
          Lui raconte son histoire à qui veut l’entendre, sans jet. Un soir, il faisait sa prière à genoux au bord d’une plaine, et le géant était debout devant lui.
        </p>
        <p>
          « Ra’zzir avait très envie de courir. Mais une prière commencée, on la finit. Quand il était petit et qu’il s’arrêtait au milieu, sa mère lui tirait les oreilles. Alors Ra’zzir a prié longtemps, et le géant n’a pas bougé. Et puis Masser s’est couchée derrière la montagne. » Il pose sa tasse. « Et le géant a reposé son pied. »
        </p>
        <Autrement titre="Si Ra’zzir ne peut pas être là">
          <p>
            Sa nièce Zahrasha, ou un autre marchand de la caravane, a vécu la même chose. Changez seulement le nom dans la réplique.
          </p>
        </Autrement>

        <BookHeading>Laissez les joueurs trouver</BookHeading>
        <p>
          Laissez les joueurs comparer les trois histoires avec ce qu’ils ont vu devant l’auberge. S’ils veulent réentendre la description du géant sur le pont, relisez-la-leur. La réponse complète est celle-ci : le géant se fige quand on voit Masser, et il repart quand elle se couche ou quand un nuage la cache.
        </p>
        <p>
          Ne la donnez pas, même s’ils tournent autour pendant dix minutes. L’un d’eux finira par la dire tout haut, et c’est lui qui montera l’annoncer à Irius.
        </p>
        <Autrement titre="Si personne ne trouve">
          <p>
            Irius finit par donner son idée lui-même. Mais il passe deux jours à vérifier ses dates avant d’oser envoyer des gens sur la lune. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Irius explique ce qu’il faut faire">
        <p>
          Quand le groupe lui apporte la réponse dans son bureau, Irius reste un moment sans parler. « La lune, dit-il tout bas. C’est ce que je pensais. » Il prend un bout de ficelle et attache son encrier au pied de la lampe.
        </p>
        <p>
          « L’encrier, c’est notre monde. La lampe, ce sont les lunes. Elles le tiennent en laisse, elles l’obligent à n’avoir qu’une seule histoire. Votre géant, il en a plusieurs. » Il tire sur la ficelle. « Alors, quand la grande lune le voit, elle tire. Et il ne peut plus bouger. »
        </p>
        <p>
          Il est tellement heureux d’avoir raison qu’il ouvre tout de suite son almanach pour chercher les prochaines nuits de lune. Son doigt descend la page et s’arrête. « Dans trois semaines, c’est la nouvelle lune. On ne verra plus Masser pendant trois jours. »
        </p>
        <p>
          Pendant ces trois jours, plus rien n’arrêtera le géant. Laissez les joueurs le comprendre et demander ce qu’on peut faire, car Irius a une réponse.
        </p>

        <BookHeading>La machine qui dort sur Masser</BookHeading>
        <p>
          Le groupe voulait déjà aller sur Masser, parce que le Thalmor y cherche quelque chose. Irius croit savoir quoi. Il ferme la porte et sort d’une caisse un carnet tout moisi, le journal de bord d’un Mananaute qui a marché là-haut.
        </p>
        <p>
          « Ils ont trouvé une machine. Plus vieille que les Dwemers. Plus vieille que tout. » Il montre la ficelle, qui est restée sur la table. « C’est elle qui tire là-dessus. Pour l’instant, elle dort. Si on la réveille, elle tiendra le géant même les nuits sans lune. Il tombera peut-être même en morceaux. »
        </p>
        <p>
          Dans le carnet, cette machine s’appelle la Clé du Treillis. À la table, dites plutôt « la machine », parce qu’il y a déjà une clé dans l’histoire et que les joueurs s’y perdraient.
        </p>
        <p>
          Justement, Irius demande à voir le petit cristal bleu et le pose à côté d’un dessin du carnet. Ils ont la même forme, au trait près. C’est avec ce cristal qu’on réveille la machine de Masser.
        </p>

        <BookHeading>Une page manque dans le carnet</BookHeading>
        <p>
          Irius pourrait s’arrêter là, et tout le monde irait dîner content. Mais il tourne encore une page et leur montre une déchirure.
        </p>
        <p>
          « La page d’avant s’arrête sur “quant au prix”. Donc cette machine coûte quelque chose à celui qui s’en sert, et je ne sais pas quoi. Je voulais vous le dire avant que vous disiez oui. » Il passe le doigt sur le bord du papier. « La déchirure est récente. Aux archives, quelqu’un emprunte les mêmes livres que moi, toujours une semaine avant. »
        </p>
        <p>
          Ce quelqu’un, c’est l’archimage Vaelion. Les joueurs peuvent le deviner, mais personne au bastion ne pourra le prouver. Ils découvriront le prix sur la lune.
        </p>

        <BookHeading>Où se poser sur la lune</BookHeading>
        <p>
          Avec le carnet, on peut calculer où se trouve la machine. Irius a essayé trois fois et il a trouvé trois endroits différents. Il aimerait bien que quelqu’un vérifie avec lui.
        </p>
        <p>
          Pour ça, on compare ses calculs avec la route de la lune, gravée sur une tablette dwemer que le groupe a trouvée au scénario 6. Une copie marche aussi. Si le groupe n’a ni l’une ni l’autre, ou si un coin de la tablette est cassé, le DD monte à 16.
        </p>
        <p>
          Lancez le dé à la place du joueur et ne montrez pas le résultat. Sinon, il saurait tout de suite s’il s’est trompé.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer la nuit à vérifier avec lui',
              test: 'Savoir DD 14',
              suite: 'On sait exactement où se poser. Au scénario 12, le pilote aura +2 à son premier jet. Si le conseiller Daro est un allié du groupe, il a envoyé de vieilles cartes, et elles donnent +2 à ce jet de Savoir.',
              rate: 'même raté d’un seul point, il reste une petite erreur. Dites que tout a l’air juste et notez-le pour vous. Le navire se posera loin de la machine. Au scénario 13, où l’on compte l’air qui reste, le groupe commencera avec 5 d’air au lieu de 6.'
            },
            {
              quoi: 'Faire confiance à Irius',
              suite: 'Il s’est trompé, et personne ne le sait. Faites comme si le jet était raté.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le conseil dans la salle commune">
        <p>
          Le lendemain, en fin d’après-midi, tous les alliés du groupe se réunissent autour de la grande table de la salle commune. Il faut décider si on part pour la lune, et quand.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande la Légion dans la région, s’est assise en bout de table et dirige la réunion, alors que personne ne le lui a demandé. Elle a l’habitude qu’on se taise quand elle parle, et elle va d’abord chercher une solution militaire. Si le groupe n’a pas d’accord avec elle, elle n’est pas venue. Son secrétaire Caeso lit une lettre d’elle et parle à sa place.
        </p>
        <p>
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj>, un homme puissant de la capitale, a seulement écrit. Il a peur des émeutes et il voudrait qu’on cache l’existence du géant. Quelqu’un pose une chope sur sa lettre et on passe à la suite.
        </p>

        <BookHeading>Faut-il vraiment aller sur la lune</BookHeading>
        <p>
          Commencez par cette discussion entre Serena et Irius, elle répond aux questions que vos joueurs pourraient se poser.
        </p>
        <p>
          « Et si ma flotte rasait leur chantier d’Alinor ? » demande Serena.
        </p>
        <p>
          « Il est vide, madame, répond Irius. Le géant est déjà dehors. »
        </p>
        <p>
          « Alors attendons. La lune s’en va trois jours et elle revient. Elle l’a déjà fait le jour de la bataille d’Anvil, et nous sommes toujours là. »
        </p>
        <p>
          « Le jour d’Anvil, ils n’avaient pas fini de le monter. Cette fois, il marchera trois jours et trois nuits sans s’arrêter. » Irius se tourne vers les personnages. « À l’auberge, vous avez vécu deux nuits à la fois. Imaginez-en mille, pour tout le monde. Quand la lune reviendra, elle ne saura plus laquelle garder. »
        </p>
        <p>
          Il faut donc partir avant la nouvelle lune. D’après un journal dwemer rapporté de l’Airain creux, la route de Masser s’ouvre un seul soir par mois, quand la petite lune passe devant la grande. Le prochain soir tombe dans un peu moins de trois semaines, deux jours avant la nouvelle lune. Le mois suivant, il n’y aura plus rien à sauver. On ne peut donc pas changer la date du départ.
        </p>
        <p>
          Serena regarde les personnages, puis Irius. « D’accord. Et pourquoi eux ? »
        </p>
        <p>
          Irius ne répond pas, et vous non plus. Faites un tour de table et laissez chacun répondre pour son personnage. Vous savez tous qu’ils vont y aller, mais ils n’ont encore jamais eu à dire pourquoi.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre les alliés de les laisser partir',
              test: 'Discours DD 14',
              suite: 'Tous les alliés restent, et ils reconnaissent que le navire appartient aux personnages.',
              rate: 'un allié menace de partir avec ses ouvriers. Il reste si le groupe lui promet de faire ce qu’il veut de la machine (la liste est un peu plus bas). Si le groupe refuse, l’allié s’en va et vous cochez 1 case.'
            },
            {
              quoi: 'Envoyer la flotte de Serena attaquer Alinor',
              prix: 'Des centaines de marins',
              suite: 'Avant que les joueurs décident, dites-leur que ces marins ne reviendront pas. En échange, l’armée ennemie rentrera défendre sa capitale, et personne ne tirera sur le navire au départ. Si Serena n’est pas là, Caeso lui envoie un cavalier. Préparer la flotte prend du temps, alors cochez des cases jusqu’à ce qu’il y en ait deux. S’il y en avait déjà deux, des artisans du bastion partent avec elle, et le navire aura une avarie au scénario 11.'
            }
          ]}
        />
        <Autrement titre="Si l’allié qui s’en va est celui qui prête le bastion">
          <p>
            Il laisse les murs au groupe, mais ses ouvriers font leurs bagages. Ne cochez cette case qu’au début du scénario 11.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs refusent d’aller sur la lune">
          <p>
            Serena envoie ses troupes contre le géant. Deux jours plus tard, un cavalier vient raconter la bataille. Les soldats ont chargé dans la brume toute la matinée sans rien toucher. La moitié d’entre eux jurent qu’ils sont morts écrasés, et pourtant ils sont là pour le raconter. Cochez une case et reprenez le conseil.
          </p>
          <p>
            S’ils refusent encore, prévenez-les que la campagne va s’arrêter là, puis respectez leur choix. Allez au scénario 15, à la fin qui s’appelle « L’aube sans réponse ».
          </p>
        </Autrement>

        <BookHeading>Que faire de la machine après la victoire</BookHeading>
        <p>
          Pendant qu’on fait passer le pain, Irius réfléchit tout haut. « À l’auberge, vous avez choisi laquelle des deux nuits resterait. Cette machine fait pareil, en plus grand. Alors, celui qui s’en sert pourrait choisir pour tout le monde. » Il lève la tête. Plus personne ne mange.
        </p>
        <p>
          Chaque allié veut aussitôt que le groupe lui promette ce qu’il fera de cette machine une fois le géant arrêté. Faites parler ceux qui sont là, et laissez-les se couper la parole. Les absents donneront leur avis plus tard.
        </p>
        <RuleBox title="Ce que chaque allié veut faire de la machine" label="Pour vous seul">
          <p>
            <strong>La légate Serena</strong> veut la détruire. Elle ne voit pas à qui on pourrait confier une chose pareille, même dans l’Empire. Si elle est absente, Caeso le dit pour elle.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong> est une savante du Synode, une grande assemblée de mages. Elle veut garder la machine intacte pour l’étudier.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> est une espionne du Collège des Murmures, l’assemblée de mages rivale. Elle veut qu’on détruise la machine et que personne n’en rapporte les plans.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong> représente une grande famille d’Elfes noirs. La machine ne l’intéresse pas beaucoup. Il voudrait les restes du géant pour son pays, Morrowind, où les Dwemers l’ont construit.
          </p>
        </RuleBox>
        <p>
          Le groupe peut dire oui à l’un d’eux, dire oui à tout le monde, ou répondre qu’il décidera seul. Écrivez ses mots exacts. Au dernier scénario, on les lui rappellera.
        </p>

        <BookHeading>Calara propose une trêve à Silene</BookHeading>
        <p>
          Ces deux femmes se détestent depuis des années. Au scénario 8, Calara menaçait même de partir si elle croisait un mage des Murmures. Mais elle vient d’apprendre ce que fait le géant, et elle est toute pâle. Elle parle au groupe, en regardant le mur au-dessus de Silene.
        </p>
        <p>
          « Je propose une trêve à Silene, le temps du voyage. Je ne lui demande pas de m’aimer. »
        </p>
        <p>
          « Dites-lui que j’accepte », répond Silene, assise à deux chaises de là.
        </p>
        <p>
          Si Calara n’est pas là, Caeso lit la même proposition dans une lettre d’elle. Si c’est Silene qui manque, elle envoie sa réponse le lendemain. À partir du scénario 11, elles travailleront toutes les deux au bastion.
        </p>

        <BookHeading>Les alliés réclament ce qu’on leur a promis</BookHeading>
        <p>
          Avant de se lever, certains alliés rappellent au groupe les promesses du scénario 8. Regardez vos notes et ne jouez que ce qui concerne votre table.
        </p>
        <Autrement titre="Si Serena attend un rapport par semaine">
          <p>
            Caeso demande celui de cette semaine. Un joueur doit le dicter en trois phrases. S’il cache quelque chose à la légate, ou s’il refuse, notez-le pour le scénario 15.
          </p>
        </Autrement>
        <Autrement titre="Si Vedran a reçu un journal incomplet">
          <p>
            Vedran voulait une copie du journal dwemer trouvé à l’Airain creux, et le groupe en a retiré des pages. Il a compté, et il demande devant tout le monde où elles sont passées. Si le groupe les lui donne, on n’en parle plus. Sinon, il rompt l’accord et repart avec ses savants. Cochez une case.
          </p>
        </Autrement>
        <Autrement titre="Si un allié a aidé le groupe contre un service">
          <p>
            Il réclame ce service ce soir. Il a par exemple un neveu à faire embaucher, ou il veut voir le petit cristal. Si le groupe refuse, il s’en va et vous cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une lettre de menace">
        <p>
          Pendant qu’on range les bancs, Irius apporte une lettre qui vient d’être trouvée. Elle est signée Vaelor, l’espion du Thalmor, et elle ne fait qu’une ligne : « Votre prochain voyage sera plus court que vous ne l’espérez. »
        </p>
        <p>
          Vaelor veut leur faire peur, parce que des gens qui ont peur travaillent mal. Regardez dans vos notes s’il a appris où est le bastion, et jouez la bonne version.
        </p>

        <BookHeading>Si Vaelor sait où est le bastion</BookHeading>
        <p>
          Irius a trouvé l’enveloppe dans son bureau, posée sur ses calculs. Il avait pourtant fermé la porte à clé, et la serrure n’est pas abîmée. Quelqu’un au bastion a donc un double.
        </p>
        <p>
          Les joueurs vont vouloir chercher qui. Caeso gardait les doubles dans un tiroir, et une trentaine d’ouvriers sont arrivés cette semaine. Ce soir, on ne trouvera pas. L’enquête aura lieu au scénario 11.
        </p>
        <Choix
          options={[
            {
              quoi: 'Déménager une partie du chantier',
              prix: '1 case',
              suite: 'Des hommes de Vaelor surveillaient le bastion depuis les collines. Ils perdent la trace du groupe.'
            },
            {
              quoi: 'Ne rien changer',
              suite: 'Les hommes de Vaelor restent dans les collines et notent chaque départ. Au scénario 11, deux soldats suivront le groupe jusqu’au Marais noir.'
            }
          ]}
        />

        <BookHeading>Si Vaelor cherche encore le bastion</BookHeading>
        <p>
          La lettre est arrivée à la capitale, et le courrier de Caeso l’a apportée avec le reste. Elle est adressée au faux nom que le groupe utilise en voyage, et que personne n’était censé connaître. Vaelor sait donc comment leur écrire, mais il ne sait pas où ils dorment. Les joueurs n’ont rien à décider ici, laissez-les seulement se demander qui a donné ce nom.
        </p>

        <BookHeading>Un nouveau venu trop serviable</BookHeading>
        <p>
          Montrez encore quelqu’un, dans les deux cas. Quand le groupe traverse la cour, un homme bien coiffé s’arrête devant une caisse. Il sort sa plume, corrige une faute sur l’étiquette, puis il tient la porte aux personnages avec un sourire. Si on vous demande qui c’est, répondez que c’est un nouveau.
        </p>
        <RuleBox title="Qui est cet homme" label="Pour vous seul">
          <p>
            Il s’appelle Lucan Meroval et il travaille pour Vaelor. C’est le traître du chantier, et les joueurs devront le démasquer au scénario 11. Caeso l’a engagé à la capitale pour contrôler les pièces du navire. Il est arrivé cette semaine dans un chariot bâché, sans voir la route, donc il n’a pas pu dire à Vaelor où est le bastion. Si la lettre était dans le bureau d’Irius, c’est lui qui l’a posée.
          </p>
          <p>
            Certains joueurs vont peut-être sursauter. Au scénario 8, Tullus, un greffier du palais, vendait des noms à un inconnu qui lui rendait ses feuilles avec les fautes corrigées. L’inconnu, c’était Lucan. Si un joueur fait le lien, laissez-le se méfier.
          </p>
          <p>
            S’ils veulent l’accuser dès ce soir, ses papiers sont en règle, et il écrit devant eux d’une belle écriture droite. Caeso a besoin de lui et refuse de l’enfermer sans preuve.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La veillée dans la cale">
        <p>
          Gardez vingt minutes pour cette dernière scène. Les joueurs ont beaucoup appris ce soir, et ils vont tout remettre en ordre avec leurs mots. Irius n’arrive pas à dormir, et il demande aux personnages de descendre avec lui voir le navire.
        </p>
        <ALire>
          <p>
            Les ouvriers sont montés dîner. Ils ont laissé une lampe au pied des échafaudages, et une odeur d’huile chaude et de vase. La vieille coque est suspendue au-dessus de vous, longue comme une église. Quelqu’un a commencé à la gratter, et dessous, le métal a la couleur du miel.
          </p>
          <p>
            En haut, un des panneaux de la cour est resté ouvert. Une moitié de lune rouge brille au bord du trou, et sa lumière descend jusqu’à la coque. Irius a dessiné une lune à la craie sur le mur du fond. Il trace à côté un trait pour chaque nuit qui reste.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="cale" />
        <p>
          « Racontez-moi tout, dans l’ordre, demande Irius. J’ai besoin de l’entendre de quelqu’un d’autre. »
        </p>
        <p>
          Laissez un joueur résumer l’histoire avec ses mots, et les autres compléter. Irius n’intervient que s’ils oublient quelque chose. Voici ce que tout le monde doit avoir compris en partant.
        </p>
        <RuleBox title="Les questions que vos joueurs vont poser" label="Conseil">
          <p>
            <strong>C’est quoi, ce géant ?</strong> Une vieille machine de guerre dwemer que le Thalmor envoie écraser la capitale de l’Empire.
          </p>
          <p>
            <strong>Pourquoi on a vécu deux nuits ?</strong> Le géant est fait de morceaux de plusieurs histoires. Près de lui, on peut en vivre deux à la fois.
          </p>
          <p>
            <strong>Qu’est-ce qui l’arrête ?</strong> Il ne peut plus bouger quand on voit Masser, la grande lune rouge.
          </p>
          <p>
            <strong>Pourquoi aller là-haut ?</strong> Une machine dort sur Masser. Si on la réveille, elle arrêtera le géant même quand on ne voit plus la lune.
          </p>
          <p>
            <strong>Pourquoi maintenant ?</strong> Dans trois semaines, on ne verra plus Masser pendant trois jours, et le monde ne s’en remettra pas. La route de la lune s’ouvre un seul soir, deux jours avant.
          </p>
          <p>
            <strong>Pourquoi nous ?</strong> Le groupe a la clé de la machine, c’est le petit cristal. Et il a déjà réussi à choisir entre deux nuits.
          </p>
        </RuleBox>
        <p>
          Sur ce dernier point, Irius a gardé quelque chose pour la fin. « Les Mananautes l’ont écrit. Pour réveiller la machine, il faut garder un seul monde dans sa tête pendant que tous les autres essaient d’y entrer. » Il regarde sa craie. « Moi, je n’y arriverais pas. Vous, vous l’avez fait au petit déjeuner. »
        </p>
        <Autrement titre="Si le monde a choisi tout seul à l’auberge">
          <p>
            Irius dit plutôt : « Vous avez essayé une fois, au petit déjeuner. Il faudra y arriver, là-haut. »
          </p>
        </Autrement>
        <p>
          Puis il sort une liste. Il manque trois pièces au navire, et elles se trouvent dans trois endroits dangereux. Le premier est un dépôt de l’Empire, et Caeso écrit ce soir au gardien. Irius ne veut pas parler des deux autres ici, où n’importe qui pourrait entendre. Il le fera au scénario 11.
        </p>
        <p>
          Terminez avec la lune. Pendant que les personnages discutent, elle descend derrière le mur de la cour. Sa lumière rouge remonte le long de la coque, touche les chaînes et disparaît, et il ne reste que la lampe.
        </p>
        <p>
          Laissez un silence. Quelqu’un à la table va comprendre que la lune vient de se coucher, et que le géant, quelque part dans l’ouest, s’est remis à marcher. Arrêtez la partie ici. Le scénario 11 reprend quatre jours plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir.
        </p>
        <p>
          Notez ensuite combien de cases sont cochées sur l’horloge, puis cochez ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a raconté la nuit du fleuve.', change: 'Livia est morte dans le fleuve. Sa lettre permet d’égarer l’armée, et l’horloge a neuf cases.', quand: 'Scénario 11' },
            { fait: 'Le groupe a raconté la nuit des cartes.', change: 'Livia est vivante, au bastion. Une fois par scénario, on peut relancer un jet de Sang-froid raté face à une distorsion.', quand: 'Scénarios 11 à 15' },
            { fait: 'Vaelor connaît le bastion et le chantier n’a pas bougé.', change: 'Deux soldats suivent le groupe jusqu’au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a la sacoche de Vaelor.', change: 'Il a un billet du traître et il connaît son écriture penchée. +2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
            { fait: 'Il aurait fallu cocher une troisième case.', change: 'Les ouvriers sont épuisés. -2 au premier jet pour repérer un sabotage.', quand: 'Scénario 11' },
            { fait: 'Les calculs d’Irius ont été vérifiés et ils sont bons.', change: 'Le pilote a +2 à son premier jet.', quand: 'Scénario 12' },
            { fait: 'Les calculs d’Irius sont faux, ou personne ne les a vérifiés.', change: 'Le navire se posera loin de la machine. Le groupe commence avec 5 d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La flotte de Serena attaque Alinor.', change: 'Personne ne tire sur le navire au départ, même si l’horloge est pleine.', quand: 'Scénarios 11 et 12' },
            { fait: 'La flotte est partie alors que deux cases étaient déjà cochées.', change: 'Il manque des artisans. Le navire a une avarie de plus.', quand: 'Scénario 11' },
            { fait: 'Le groupe a gardé le secret de la soldate.', change: 'La légate Serena l’apprendra et viendra leur en parler.', quand: 'Scénario 15' },
            { fait: 'Le groupe a promis quelque chose au sujet de la machine.', change: 'Ses alliés se souviennent des mots exacts.', quand: 'Scénario 15' },
            { fait: 'Le groupe a menti dans son rapport à Serena, ou ne l’a pas rendu.', change: 'Caeso a gardé le papier. La légate demandera des comptes.', quand: 'Scénario 15' },
            { fait: 'Un allié est parti fâché.', change: 'Son aide et ses ouvriers sont perdus. S’il prêtait le bastion, cochez une case au début du scénario 11. Si c’est Vedran, il ne montera pas à bord du navire.', quand: 'Scénarios 11 et 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
