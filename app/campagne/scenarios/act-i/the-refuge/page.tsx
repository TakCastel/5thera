import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Refuge au Seau percé' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="L’essentiel">
        <p>
          Les personnages ont couru toute la nuit. Au matin, ils arrivent à Puits-Maigre, un village de caravaniers en
          Lenclume. On y trouve de la soupe chaude et des gens qui détestent les Hauts-Elfes. Mais le Thalmor, le parti
          elfe qui a attaqué le fort, n’a pas renoncé. Trois de ses hommes sont déjà en route, déguisés en marchands.
        </p>
        <p>
          Le groupe a deux ou trois heures devant lui. S’il reste longtemps, il se fait des amis et il repart soigné et
          armé. S’il part tôt, il évite les trois marchands. Les joueurs surveillent l’horloge et décident.
        </p>
        <p>
          Au village, quelqu’un leur donnera aussi deux noms, une archiviste à Haltevoie et un courtier à Sentinelle.
          L’un comme l’autre savent lire la carte du dossier, qui mène à une ruine. Les joueurs choisissent leur ville,
          et l’acte I se termine sur la route.
        </p>
      </BookSection>

      <BookSection title="Un village autour d’un puits">
        <p>
          Il n’y a pas d’autre eau à une journée de marche. Les caravanes s’arrêtent toutes ici, et une soixantaine de
          personnes vivent de leur passage. Ce sont des Rougegardes, le peuple de Lenclume. Leurs
          grands-parents ont chassé les Hauts-Elfes du pays, et des milliers en sont morts. L’Empire les a laissés se
          battre seuls. Personne ici ne le lui a pardonné.
        </p>
        <p>
          Ils ont déjà vu passer des fugitifs, et ils savent que les ennuis arrivent en général une heure après. Ils
          donneront quand même un coup de main aux personnages, la peur au ventre.
        </p>
        <p>
          Le village tient dans une rue qui descend. En haut, à l’entrée, un gros rocher abrite le sanctuaire de sœur
          Anara. La forge de Hadring est à mi-pente.
        </p>
        <p>
          En bas, la rue s’ouvre sur la place du puits. L’auberge du Seau percé donne sur cette place. Derrière, il y a
          une cour pleine de chariots et un enclos pour les bêtes. Les routes de Haltevoie et de Sentinelle partent de
          là.
        </p>
        <RuleBox title="Le temps avant les faux marchands" label="Règle">
          <p>
            Reprenez l’horloge du scénario 1. Cette fois, un cran vaut une demi-heure. Le nombre de crans dépend de la
            Distance, l’avance que le groupe avait sur ses poursuivants à la fin du scénario 2.
          </p>
          <p><strong>Distance 5.</strong> Six crans.</p>
          <p><strong>Distance 3 ou 4.</strong> Cinq crans.</p>
          <p><strong>Distance 1 ou 2, ou groupe capturé pendant la nuit.</strong> Quatre crans.</p>
          <p>
            Le repas, la guérisseuse, la forge et la mule perdue coûtent 1 cran chacun. Annoncez le prix avant. Le
            groupe peut se séparer : deux visites faites en même temps ne coûtent qu’un cran, mais chacun ne profite que
            de la sienne.
          </p>
          <p>
            <strong>Tous les crans sont pleins.</strong> Trois cavaliers entrent dans le village. Allez à « Trois
            cavaliers sur la place ».
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le guetteur au bout du chemin">
        <p>
          Les soldats elfes ont fait demi-tour avant l’aube. En Lenclume, en plein jour, ils se feraient tuer. Pour la
          première fois depuis l’attaque du fort, personne ne court derrière le groupe.
        </p>
        <ALire>
          <p>
            Ça sent le pain. Vous n’avez rien mangé depuis hier midi. Vous contournez un gros rocher et vous découvrez
            une rue de terre, des maisons basses aux murs jaunes et, tout en bas, des femmes qui bavardent autour d’un
            puits.
          </p>
          <p>
            Une petite fille vous fait bonjour. Sa mère la rattrape par le col et un volet se ferme. Un homme sec se
            lève de son banc, prend sa lance et vient se mettre au milieu du chemin. Il regarde vos poignets, puis la
            route derrière vous.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> surveille cette route, comme son père avant lui. La guerre
          contre les Hauts-Elfes lui a pris deux oncles. À côté de son banc, une cloche pend à un poteau. Il a
          vu les marques des fers sur les poignets des personnages, et il a tout de suite compris.
        </p>
        <p>
          « Vous venez du fort. Ne dites pas non, il n’y a rien d’autre, là-haut. On a vu l’incendie d’ici. Ma sœur m’a
          tiré du lit, elle croyait que c’était la forge. » Il regarde encore la route. « Ce que vous avez fait avant,
          c’est votre affaire. Il y a des soldats derrière vous ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Keld grimace, demande combien il y a de soldats, puis s’écarte. Plus tard, le groupe aura +2 pour le convaincre de chasser les faux marchands.'
            },
            {
              quoi: 'Lui mentir',
              suite: 'Il n’en croit pas un mot, mais il les laisse entrer. Il va les tenir à l’œil toute la matinée. +2 au DD de leurs jets de Furtivité au village.'
            },
            {
              quoi: 'L’éviter par le sentier du nord',
              suite: 'Le sentier contourne les maisons et arrive derrière l’auberge. Une heure plus tard, Keld les repère sur la place et se met à les surveiller. +2 au DD de leur prochain jet de Furtivité.'
            }
          ]}
        />

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Fenn est le jeune soldat trouvé dans les épines au scénario 2. Il a dix-sept ans et il est né ici. Keld l’a vu
          grandir. Si le groupe le ramène, le guetteur le reconnaît de loin et baisse sa lance.
        </p>
        <p>« Ta mère te croit mort. Elle a passé la nuit dehors à regarder brûler ce fort. »</p>
        <p>« C’est eux qui m’ont porté », dit Fenn. Il veut ajouter quelque chose, mais il se met à pleurer.</p>
        <p>
          « Bon. Viens. On passe par derrière, tu ne vas pas la retrouver comme ça devant tout le monde. » Keld laisse
          entrer le groupe sans poser d’autre question. La nouvelle fait le tour des maisons, et le groupe a +2 à son
          premier jet de Discours au village.
        </p>
        <Autrement titre="Si le groupe a abandonné Fenn">
          <p>
            « On a un petit d’ici qui était soldat, là-haut. Fenn. Vous ne l’auriez pas vu ? » demande Keld. Si le
            groupe avoue, il ne répond rien et part voir la mère. Il laisse les personnages boire et manger, mais ils
            n’auront pas de +2 quand ils lui demanderont de chasser les faux marchands.
          </p>
          <p>
            Si le groupe ment, une femme lui pose la même question une heure plus tard, au bord du puits. C’est la mère
            de Fenn.
          </p>
        </Autrement>

        <BookHeading>L’histoire de Quintus</BookHeading>
        <p>
          Au scénario 1, le soldat Quintus était coincé sous une poutre. Des hommes du fort ont vu les personnages le
          sauver ou l’abandonner. Ils l’ont raconté à un muletier croisé sur la route, et depuis ce matin le muletier le
          répète au comptoir de l’auberge.
        </p>
        <p>
          Si le groupe a sauvé Quintus, tout le village parle des prisonniers qui sont entrés dans le feu pour un gamin.
          On leur sourit, et l’aubergiste les aidera sans discuter.
        </p>
        <p>
          S’il l’a abandonné, on parle d’évadés qui ont regardé brûler un garçon de dix-neuf ans. Personne ne les
          dénoncera, mais chaque service se paie d’avance, avec quelques pièces ou une corvée qui prend 1 cran de plus.
        </p>
        <p>Si le groupe n’est jamais entré dans l’infirmerie, on ne lui parle que de l’incendie.</p>
      </BookSection>

      <BookSection title="Deux cents septims pour leur tête">
        <p>
          Tout le monde a faim et va droit vers l’auberge. Sur la place, on passe devant un panneau d’affichage où une
          feuille est plus blanche que les autres. Avec un jet de Perception DD 10, les personnages la voient avant les
          habitants. Sinon, un enfant est déjà en train de la lire tout haut, et le muletier écoute.
        </p>
        <p>
          C’est un avis de recherche. Quelqu’un promet deux cents septims pour retrouver des « voleurs et
          incendiaires », sans donner son nom. Il suffit de laisser un mot à l’auberge pour « des marchands de passage ». Un cavalier
          a cloué l’avis au petit matin, et l’aubergiste ne sait même pas qu’on se sert de sa maison.
        </p>
        <p>
          En bas, un cachet de cire montre trois plumes autour d’un œil. C’est le même dessin que sur le dossier. La{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière qui a attaqué le fort, n’avait que ce
          cachet sur elle. Elle a parié que personne ne le connaîtrait ici.
        </p>
        <p>
          Le portrait est très ressemblant si l’espion Elyndor a vu leurs visages au fort, ou si le groupe a été capturé
          pendant la nuit. Il l’est aussi si le groupe a abandonné Fenn, ou le gardien Brolin après lui avoir pris ses
          clés : ils ont tout raconté. Sinon, l’avis parle vaguement de gens en haillons.
        </p>
        <p>Leurs vrais noms y sont aussi, sauf si la sergente Dalia les a inscrits parmi les morts.</p>
        <Choix
          options={[
            {
              quoi: 'Arracher l’avis',
              suite: 'Personne d’autre ne le lira, et le groupe tient une preuve. Le cachet convaincra Keld tout à l’heure, et il servira encore en ville, au scénario 4. Mais un enfant les a vus faire et il en parle à tout le monde.'
            },
            {
              quoi: 'Le laisser en place',
              suite: 'On ne les remarque pas. Mais le muletier finira par le lire.'
            },
            {
              quoi: 'Le remplacer par un faux',
              test: 'Vol à la tire DD 12',
              suite: 'Le faussaire Riven Sloane, attablé à l’auberge, propose d’en écrire un autre pendant qu’ils mangent. Son avis décrit des gens tout à fait différents, partis vers le sud. Personne ne remarque l’échange. Le groupe garde le vrai avis et doit une faveur à Riven.',
              rate: 'le faux est en place, mais un habitant a vu l’échange. Il veut dix septims, sinon il racontera tout aux faux marchands.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Une soupe au Seau percé">
        <p>
          La grande salle a cinq tables, un comptoir et une porte au fond. Le repas coûte 1 cran et rend à chacun 1d6 de
          Santé et 2 de Magie. La patronne, <Pnj slug="mara-lys">Mara-Lys</Pnj>, est une Bretonne solide d’une
          quarantaine d’années. Elle élève seule son fils, Joss, un gamin qui dit tout ce qu’il voit.
        </p>
        <p>
          « Asseyez-vous. Non, pas là, vous allez me mettre de la boue sur le banc. » Elle les compte du doigt. « C’est
          vous, le fort ? »
        </p>
        <p>« Maman, ils ont du sang », dit Joss.</p>
        <p>
          « Je vois bien. Va chercher de l’eau. » Elle attend qu’il soit sorti. « J’ai du pain et il reste de la soupe
          d’hier. Vous mangerez de toute façon. Mais mon fils dort au-dessus de cette salle. Alors dites-moi qui vous
          cherche. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Rassurer Mara-Lys',
              test: 'Discours DD 10',
              suite: 'Elle les installe dans la salle du fond, à l’abri des regards, et soulève un tapis. Dessous, une trappe descend à la cave, et de là un passage ressort dans les buissons, hors du village. « Si ça tape à la porte, vous filez. » Si le groupe a sauvé Quintus, elle fait tout ça sans jet.',
              rate: 'elle les sert à la table de la fenêtre, où toute la place les voit, et elle envoie Joss prévenir Keld. +2 au DD de Furtivité s’il ne les surveillait pas déjà.'
            },
            {
              quoi: 'Poser quelques pièces sur la table',
              suite: 'Elle regarde les pièces, puis leurs visages, et elle ouvre la salle du fond.'
            }
          ]}
        />
        <p>
          Il y a trois voyageurs dans la salle. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un Khajiit très
          élégant, boit du thé au comptoir. Les chariots de la cour sont à lui. À côté, le muletier raconte l’incendie
          pour la dixième fois.
        </p>
        <p>
          À la table du coin, <Pnj slug="riven-sloane">Riven Sloane</Pnj> lit une lettre sans jamais tourner la page. Il
          fabrique de faux papiers et il écoute tout ce que disent les personnages.
        </p>
        <p>
          S’rifa est là aussi, sauf si elle est fâchée avec le groupe. Allongée sur un banc, les bras croisés sur sa
          veste, elle fait semblant de dormir.
        </p>

        <BookHeading>Le muletier aux poches vides</BookHeading>
        <p>
          Le muletier doit de l’argent à la moitié des caravaniers du pays. Deux cents septims, ça le sauverait. S’il a
          lu ou entendu l’avis, il finit par reconnaître les personnages, dès le premier cran si le portrait est
          ressemblant, au troisième s’il est vague.
        </p>
        <p>
          Montrez-le aux joueurs. Quand ils sortent dans la rue, l’homme du comptoir est derrière eux. Il resserre la
          même sangle depuis cinq minutes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Acheter son silence',
              prix: '10 septims',
              suite: 'Il prend l’argent sans les regarder et retourne boire.'
            },
            {
              quoi: 'Lui dire que le Thalmor paie la prime',
              suite: 'Il pâlit. Son grand-père est mort à la guerre contre les Hauts-Elfes. Il ne dira rien.'
            },
            {
              quoi: 'Le laisser faire',
              suite: 'Il les suit de loin et montrera leur cachette aux faux marchands.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="De l’aide au village">
        <p>
          Trois personnes peuvent encore aider le groupe, et chaque visite prend 1 cran. Posez l’horloge devant les
          joueurs et laissez-les se répartir.
        </p>

        <BookHeading>Le sanctuaire dans le rocher</BookHeading>
        <p>
          Il fait frais dans le rocher. Il y a un autel à Mara, la déesse de la compassion, et quatre paillasses. Deux
          caravaniers y grelottent de fièvre.
        </p>
        <p>
          <Pnj slug="sister-anara">Sœur Anara</Pnj> les soigne seule depuis onze
          jours. C’est une petite femme ronde de soixante ans, et elle confisque les armes à l’entrée. Elle a appris le
          métier avec sa mère, qui soignait les blessés pendant la guerre.
        </p>
        <p>
          « Vous étiez enfermés, vous. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant que vous
          êtes dehors, vous allez faire quoi ? Je ne parle pas de ce soir. »
        </p>
        <p>
          Elle attend la réponse. Prenez le temps, c’est l’occasion pour les joueurs de dire qui est leur personnage.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se faire soigner',
              prix: '1 cran',
              suite: 'Un seul personnage par visite. Anara lui rend toute sa Santé ou guérit une Blessure. En échange, quelqu’un lui monte deux seaux d’eau du puits, parce que sa hanche ne veut plus.'
            },
            {
              quoi: 'Lui répondre franchement',
              suite: 'Même « je n’en sais rien » lui convient. Elle hoche la tête et pousse une dalle sous l’autel. Il y a un trou dessous, et six personnes y tiennent en se serrant. « Au cas où. »'
            }
          ]}
        />

        <BookHeading>Les lances sous le charbon</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj> est un grand Nordique aux bras couverts de vieilles brûlures. Chez lui, en
          Bordeciel, son frère priait Talos, un dieu que le Thalmor a fait interdire. Un matin, des soldats elfes ont
          emmené ce frère, et Hadring ne l’a jamais revu. Depuis, il cache douze lances sous son tas de charbon.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’équiper',
              prix: '1 cran',
              suite: 'Chaque personnage présent repart avec une arme et une armure légère. Il paie quelques pièces, ou il passe 1 cran de plus à tirer le soufflet. Hadring ouvre aussi les derniers fers, gratuitement.'
            },
            {
              quoi: 'Lui donner une cape ou une lame du Thalmor',
              suite: 'Il la cloue au-dessus de sa porte et il équipe tout le groupe, même les absents.'
            },
            {
              quoi: 'Lui lire la liste d’achats du dossier',
              suite: 'Il s’arrête de taper et fait relire deux fois la taille des anneaux. Sa réponse est juste en dessous.'
            }
          ]}
        />
        <p>
          « Non, les gros. Relisez les gros. » Il compte sur ses doigts et recommence. « Ça, c’est pour une
          articulation. J’ai travaillé à la mine, j’en ai vu, des machines. Il n’y en a pas une qui aurait besoin de ça.
          Il faudrait qu’elle soit plus grande que votre fort. »
        </p>
        <p>
          Il a raison. Ces pièces sont pour le Numidium, le géant de métal du Thalmor. Gardez ce nom pour vous et
          laissez les joueurs avec cette image. Ils verront le géant au scénario 10.
        </p>

        <BookHeading>Une mule dans la ravine</BookHeading>
        <p>
          Ra’zzir devrait déjà être parti. Pendant l’orage, une de ses mules s’est sauvée et elle est tombée dans une
          ravine, à un quart d’heure d’ici. Il dit à tout le monde qu’il adore cette bête. C’est vrai, mais elle portait
          surtout ses carnets, avec les noms de tous les fugitifs qu’il a fait passer.
        </p>
        <p>
          « Ra’zzir voit que vous venez des collines. Vous n’auriez pas croisé une mule grise ? Elle s’appelle Perle.
          Ra’zzir donnerait beaucoup pour la revoir. Et les sacoches aussi, tant qu’on y est. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Remonter Perle',
              test: 'Survie ou Athlétisme DD 10',
              prix: '1 cran',
              suite: 'Elle est coincée sur un replat et elle essaie de mordre. Ra’zzir offre une place dans ses chariots jusqu’à Sentinelle, ou de l’eau et des vivres pour Haltevoie.',
              rate: 'la mule remonte, mais un carnet reste au fond. Il faut encore 1 cran pour aller le chercher, et Ra’zzir demandera une nuit de garde à ceux qui voyagent avec lui.'
            },
            {
              quoi: 'Lui montrer les trois plumes',
              suite: 'Si on lui a ramené sa mule, Ra’zzir répond. Il a vu ce dessin sur des caisses, le long des quais de Sentinelle. Le Thalmor fait passer ses achats par une ville où tout le monde le déteste.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Deux noms pour percer le secret">
        <p>
          Ne ratez pas cette conversation, tout l’acte II en dépend. Jouez-la dès que le groupe est au calme, dans la
          salle du fond ou au sanctuaire. Elle ne coûte aucun cran. Si le groupe doit fuir avant, elle aura lieu à voix
          basse dans une cachette, ou à la fin, pendant les adieux sous les palmiers.
        </p>
        <p>
          Une seule personne parle. C’est Ammar s’il est là, ou S’rifa s’il manque. Si elle est fâchée avec le groupe,
          c’est Riven Sloane.
        </p>

        <BookHeading>Le récit d’Ammar</BookHeading>
        <p>
          On a bandé les côtes d’<Pnj slug="ammar-al-rihad">Ammar</Pnj> et il a dormi une heure. Il raconte tout. Il
          tenait les comptes d’un marchand de Sentinelle, et il a vu des Hauts-Elfes payer de la vieille ferraille au
          prix de l’or. Alors il a volé trois feuilles et il les a portées à l’Empire.
        </p>
        <p>
          « Je croyais qu’ils me diraient merci. J’avais mis ma belle veste. » Il secoue la tête. « Écoutez. Il y a deux
          personnes à qui je faisais confiance. On s’écrivait, je ne les ai jamais vues. Celinne Fairmont, aux archives
          de Haltevoie. Et Salim Jarin, un courtier du port de Sentinelle. Elles savent lire cette carte. »
        </p>
        <p>
          « Montrez-leur les trois plumes. S’ils vous disent qu’ils n’ont jamais vu ce dessin, partez, c’est qu’on les
          surveille. S’ils ferment la porte derrière vous, restez. »
        </p>

        <BookHeading>Le marché de S’rifa</BookHeading>
        <p>
          Sans Ammar, <Pnj slug="srifa">S’rifa</Pnj> ouvre un œil et vient s’asseoir. Il y a quelques années, elle a
          transporté des caisses marquées de trois plumes. Cette nuit, elle a compris à qui elles étaient.
        </p>
        <p>
          « Deux personnes posaient des questions sur ces caisses. Une dame des archives à Haltevoie, Celinne Fairmont.
          Un gros monsieur du port de Sentinelle, Salim Jarin. Des gens comme ça, ils savent lire une carte. » Elle tend
          la main, paume ouverte. « S’rifa vous aide, alors vous aiderez S’rifa. Un service, plus tard. Dites oui tout
          haut. »
        </p>
        <p>
          Si le groupe lui a déjà promis un service au scénario 2, elle n’en demande pas un deuxième. Elle viendra le
          réclamer au scénario 8. Si le groupe refuse, elle lui tourne le dos et s’en va bouder près du puits. Riven
          prend alors sa place.
        </p>

        <BookHeading>Le deuil de Riven Sloane</BookHeading>
        <p>
          Sans Ammar ni S’rifa, Riven lâche enfin sa lettre et se lève de la table du coin. « Je peux ? » Il est déjà
          assis. « Les trois plumes, sur l’affiche, je les connais. L’hiver dernier, on m’a payé pour livrer six caisses
          à Sentinelle sans regarder dedans. Tobin travaillait avec moi. Il a regardé. »
        </p>
        <p>
          Il ressort sa lettre et la plie en deux, puis en quatre. « Ils l’ont tué. C’est moi qui suis allé le dire à sa
          femme. Depuis, je cherche qui nous payait. Deux autres personnes cherchaient aussi. » Il donne les noms de
          Celinne Fairmont et de Salim Jarin et ne demande rien en échange.
        </p>

        <BookHeading>La carte cousue dans la veste</BookHeading>
        <p>
          Vérifiez maintenant les papiers du groupe. S’il n’a ni le dossier ni la copie de S’rifa, c’est le moment de
          lui donner la copie. S’rifa l’avait faite trois semaines avant l’attaque, en croyant recopier une carte au
          trésor. Un peu gênée, elle défait la doublure de sa veste et pose la feuille sur la table, contre la même
          promesse.
        </p>
        <p>
          Elle a lu les deux autres feuilles et elle s’en souvient. La première était une liste interminable de pièces
          de machines, avec des anneaux plus larges que des roues de chariot, livrées près d’Alinor, la capitale des
          Hauts-Elfes. La seconde ordonnait de faire taire tous ceux qui avaient lu ces comptes. C’était signé Vaelion
          Sul.
        </p>
        <p>
          Soyez clair avec les joueurs. Cette copie suffit pour trouver la ruine, mais elle ne prouve rien, n’importe
          qui aurait pu la dessiner. Plus tard, pour convaincre des gens importants, il faudra les vraies feuilles.
        </p>
        <Autrement titre="Si S’rifa est fâchée avec le groupe">
          <p>
            Ce matin, ou en sortant bouder, elle a vendu sa carte deux septims à Riven Sloane. Par-dessus le marché,
            elle lui a raconté les deux autres feuilles et le cachet. Riven a reconnu les trois plumes, et il donne la
            carte au groupe.
          </p>
        </Autrement>

        <BookHeading>Deux villes à l’horizon</BookHeading>
        <p>
          La carte est écrite dans le langage des géomètres. Celinne et Salim le lisent aussi bien l’un que l’autre, et
          une seule visite suffit. Aux joueurs de choisir.
        </p>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est à <strong>Haltevoie</strong>, au nord, en
          Hauteroche. La province est à l’Empire, qui a signé la paix avec les Hauts-Elfes. Le Thalmor s’y promène donc
          en plein jour et la garde l’aide. Mais Celinne vit au milieu des registres, et elle sait qui s’intéresse aux
          vieilles machines. Riven connaît la piste pour y aller.
        </p>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est à <strong>Sentinelle</strong>, un grand port à l’ouest,
          toujours en Lenclume. Le Thalmor n’a pas le droit d’y être, alors il s’y cache, et on ne sait jamais pour qui
          travaille le voisin. Salim saura par où sont passées les caisses. On y va avec les chariots de Ra’zzir.
        </p>
      </BookSection>

      <BookSection title="Trois cavaliers sur la place">
        <p>
          Jouez cette scène quand l’horloge est pleine. Si le groupe est déjà parti, il voit seulement, de loin, trois
          cavaliers descendre la rue. Passez alors aux adieux.
        </p>
        <ALire>
          <p>
            Vous entendez d’abord les chevaux. Ils descendent la rue au pas, et les conversations s’arrêtent l’une après
            l’autre. Trois hommes mettent pied à terre devant l’auberge. Ils ont de beaux manteaux de marchands, à peine
            poussiéreux.
          </p>
          <p>
            Le premier est un Haut-Elfe au visage aimable. Il salue les femmes du puits et caresse le cou de son cheval.
            Les deux autres regardent les fenêtres et ne saluent personne. L’un d’eux va droit au panneau d’affichage.
          </p>
        </ALire>
        <p>
          Le chef est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, l’homme qui fouillait les casiers au
          scénario 1. Des prisonniers lui ont échappé et il voudrait bien arranger ça. Il cherche le dossier. Si
          Larethil l’a déjà repris, elle a vu que le cachet avait été recollé. Elyndor cherche alors la copie et tous
          les gens qui l’ont lue.
        </p>
        <p>Il commence par l’auberge. De la salle du fond, on entend tout.</p>
        <p>
          « Nous cherchons des amis, dit-il en posant une pièce sur le comptoir. Ils étaient près du fort cette nuit,
          nous sommes inquiets. Personne n’a laissé un mot pour nous ? »
        </p>
        <p>« Non. Vous êtes marchands ? » demande Mara-Lys, un peu trop fort.</p>
        <p>« Tous les trois. »</p>
        <p>« Et vous vendez quoi ? Vos sacoches sont vides. »</p>
        <p>Il met un moment à répondre. « Du tissu. Nous avons presque tout vendu. »</p>
        <p>
          À trois contre soixante, ils ne sortiront pas l’épée les premiers. S’ils lisent le faux avis de Riven, ils
          remontent à cheval et partent vers le sud, à condition que le groupe ne se montre pas. Sinon, ils fouillent
          les maisons une par une. Et si personne n’a fait taire le muletier, il les mène droit à la bonne porte.
        </p>
        <Choix
          options={[
            {
              quoi: 'Filer par la cave',
              suite: 'C’est possible si Mara-Lys leur a montré la trappe. Le passage ressort dans les buissons, derrière l’enclos des bêtes. Il n’y a pas de jet à faire, et le muletier ne connaît pas ce chemin.'
            },
            {
              quoi: 'Se cacher sous l’autel d’Anara',
              suite: 'C’est possible si Anara leur a montré la dalle. Un éclaireur entre, elle lui colle une bassine de malade dans les mains, et il ressort très vite. Mais si le muletier les a suivis jusque-là, la cachette est un piège. Il faut en sortir avant l’arrivée des elfes et passer entre les maisons.'
            },
            {
              quoi: 'Se glisser entre les maisons',
              test: 'Furtivité DD 12, tout le groupe',
              suite: 'Il suffit que la moitié du groupe réussisse. Tout le monde sort du village pendant que les elfes fouillent la maison d’à côté.',
              rate: 'un éclaireur les voit et siffle. Les personnages se battent derrière l’enclos, ou ils partent en courant. S’ils courent, ils s’en tirent, mais le Thalmor aura leur description.'
            },
            {
              quoi: 'Demander à Keld de sonner la cloche',
              test: 'Discours DD 12',
              suite: 'Keld veut être sûr que ces hommes sont du Thalmor. Si le groupe lui montre l’avis de recherche, avec le cachet et le rendez-vous à l’auberge, il le croit sans jet. Voir « La cloche de Puits-Maigre ».',
              rate: 'il n’est pas assez sûr pour risquer la vie de ses voisins. Il leur laisse cinq minutes pour disparaître.'
            },
            {
              quoi: 'Les attaquer',
              suite: 'Voir « Combat autour du puits ».'
            }
          ]}
        />
        <Autrement titre="Si Elyndor est mort au fort">
          <p>Un vétéran du Thalmor prend sa place, avec le même profil. Il joue très mal les marchands.</p>
        </Autrement>
        <Autrement titre="Si le groupe est à la table de la fenêtre">
          <p>
            Il voit arriver les cavaliers et il a juste le temps de sortir par la cour. Il n’entend pas la conversation.
          </p>
        </Autrement>

        <BookHeading>La cloche de Puits-Maigre</BookHeading>
        <p>
          Keld tire sur la corde. Toutes les portes s’ouvrent. Une vingtaine de Rougegardes sortent avec des fourches,
          et Hadring arrive en courant, noir de charbon, ses douze lances dans les bras.
        </p>
        <p>
          Elyndor lève les mains et parle de malentendu. Il en parle encore à la sortie du village. On raccompagne les
          trois hommes à pied jusqu’à la frontière et on garde leurs chevaux.
        </p>
        <p>
          Laissez les joueurs savourer. Puis Keld revient, et il ne sourit plus. Ces trois hommes vont rentrer chez eux
          et tout raconter, et le Thalmor saura qui a sonné la cloche. Le soir même, le village organisera des tours de
          garde.
        </p>

        <BookHeading>Combat autour du puits</BookHeading>
        <p>
          Les volets claquent et la place se vide. Chacun des trois hommes s’enfuit dès qu’il a perdu la moitié de sa
          Santé. S’il s’échappe, il ira décrire les personnages au Thalmor. Leurs chevaux sont attachés devant
          l’auberge. Un joueur malin ira les détacher avant de commencer.
        </p>
        <Autrement titre="Si le groupe se fait battre">
          <p>
            Keld voit des elfes frapper des gens à terre sur sa place. Il sonne la cloche sans rien demander à personne,
            et les trois hommes s’enfuient. Si le groupe avait le dossier, ils l’emportent. Mais ils n’ont pas trouvé la
            copie de la carte, cousue dans une doublure ou pliée en quatre.
          </p>
          <p>Sœur Anara remet tout le monde debout. Les personnages tombés à 0 Santé gardent leur Blessure.</p>
        </Autrement>
      </BookSection>

      <Adversaires
        titre="Les trois faux marchands"
        liste={[
          { nom: 'Espion Elyndor', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Fuit par les toits à la moitié de sa Santé.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Une dague sous le manteau. Fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Adieux sous les palmiers">
        <p>
          Tout le monde se retrouve un peu à l’ouest du village, sous un bouquet de palmiers, là où les deux routes se
          séparent. Ra’zzir y rassemble ses chariots. Si les joueurs n’ont pas remonté la mule Perle, quelqu’un d’autre
          a fini par le faire.
        </p>
        <p>
          Gardez un quart d’heure pour cette scène, elle ferme l’acte I. Si personne n’a encore donné les deux noms,
          faites-le maintenant, et laissez les joueurs choisir leur ville.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Des hommes serrent les dernières sangles et une mule grise refuse d’avancer. Derrière
            vous, le village a l’air tout petit. En haut de la rue, une silhouette avec une lance est retournée
            s’asseoir sur son banc.
          </p>
          <p>
            Plus loin, un filet de fumée monte encore du col. Hier soir, vous étiez en cellule. Personne ne vous a
            demandé de rester ensemble. Vous êtes pourtant tous là, vos sacs à vos pieds.
          </p>
        </ALire>
        <p>
          La personne qui a donné les deux noms fait le point pour tout le monde. Changez les mots, gardez les idées.
        </p>
        <p>
          « Bon. Le Thalmor a brûlé un fort entier pour trois feuilles de papier. Il construit quelque chose près
          d’Alinor, on ne sait pas quoi. Il s’intéresse à une ruine, l’Airain creux, on ne sait pas pourquoi. Et un
          certain Vaelion Sul veut la mort de tous ceux qui ont lu ces feuilles. »
        </p>
        <p>
          Un joueur demandera sans doute s’il ne vaut pas mieux se cacher. La même personne lui répond. « Où ça ?
          L’Empire savait, et il a enfermé l’homme qui l’avait prévenu. Les elfes vous chercheront tant que ce sera un
          secret. Trouvez ce qu’il y a dans cette ruine, et ce n’en sera plus un. »
        </p>

        <BookHeading>La moitié d’un bâtonnet d’os</BookHeading>
        <p>
          Si Ammar est là, il s’arrête ici. Trop d’espions connaissent son visage, et il ferait arrêter tout le monde
          aux portes de la ville. Ra’zzir le cachera sous ses tapis et le déposera chez des cousins, dans une halte de
          caravanes. En échange, Ammar recopiera les carnets de Ra’zzir, que la pluie a trempés.
        </p>
        <p>
          « Je ne sais pas ce qu’on dit dans ces cas-là, murmure-t-il. Vous n’étiez pas obligés de venir me chercher. »
        </p>
        <p>
          Il sort de sa manche un petit bâtonnet d’os fendu en deux dans la longueur et le met dans la main la plus
          proche. « L’autre moitié est en ville. Je l’avais envoyée avec ma première lettre. Si les deux morceaux
          s’emboîtent, on saura que vous venez de ma part. »
        </p>
        <p>
          Si Ammar n’est pas là, le groupe a ramassé ce bâtonnet pendant la nuit. Les caravaniers s’en servent entre
          eux, et S’rifa ou Riven explique comment ça marche. En ville, montrer le bâtonnet donnera +2 au premier jet de
          Discours avec Celinne ou Salim.
        </p>
        <p>
          S’rifa ne part avec personne. Elle a des affaires à reprendre. « Vous avez de l’eau ? Prenez-en plus. Non,
          plus que ça. » Elle remplit une gourde elle-même, puis elle serre tout le monde dans ses bras. Ça ne lui
          ressemble pas.
        </p>
        <p>
          Notez en secret un petit objet qui appartient à l’un des personnages. S’rifa vient de le lui voler. Elle le
          rendra au scénario 15.
        </p>

        <BookHeading>Dix jours sur la route</BookHeading>
        <p>
          Racontez le voyage en quelques phrases. À l’arrivée, tout le monde a récupéré sa Santé et sa Magie, et les
          Blessures sont guéries.
        </p>
        <p>
          <strong>Vers Sentinelle</strong>, on dort dans les chariots de Ra’zzir. Si le groupe a ramené la mule, le
          voyage est offert. Sinon, les personnages montent la garde la nuit et déchargent les tapis.
        </p>
        <p>
          <strong>Vers Haltevoie</strong>, Riven guide le groupe par une piste à chèvres. Le soir, il leur fabrique de
          faux papiers à la bougie : +2 en Discours face aux gens de la ville. Il les quitte avant les portes.
        </p>
        <p>
          Si la sergente Dalia a inscrit les personnages parmi les morts, un cavalier les rattrape au bout d’une
          semaine. Keld lui a indiqué la route. Il apporte un billet.
        </p>
        <p>
          « Vous êtes toujours morts sur mon registre, comme promis. On nous a ordonné de dire que le fort avait brûlé
          par accident. Un homme du Conseil des Anciens est venu lire la liste des prisonniers. Il cherchait un nom qui
          n’y était pas. Faites attention à vous. Dalia. »
        </p>
        <p>
          Le Conseil gouverne l’Empire avec l’empereur. Son homme cherchait le nom d’Ammar. Il venait de la part du
          conseiller Daro, qui avait fait enfermer le comptable.
        </p>
        <p>
          Si les joueurs ont lu la lettre du capitaine Varo, ils
          peuvent faire le lien. Sinon, ils comprendront au moins que quelqu’un de puissant, dans l’Empire, a peur de ce
          dossier. Ils rencontreront Daro au scénario 8.
        </p>
        <p>
          Le dixième jour, des remparts apparaissent au bout de la route, et une longue file de gens attend devant la
          porte. Le scénario 4 commence là.
        </p>
      </BookSection>

      <BookSection title="Ce qu’ils emportent de Puits-Maigre">
        <p>
          Avant de ranger les dés, demandez aux joueurs ce qu’ils vont chercher en ville. La réponse tient en une
          phrase : une personne capable de lire la carte de l’Airain creux, la ruine qui intéresse le Thalmor.
        </p>
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée aujourd’hui, et encore +1 pour la fin de l’acte.
          Cochez ensuite ce qui s’est passé.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe part pour Haltevoie.', change: 'Il va voir l’archiviste Celinne Fairmont. Les faux papiers de Riven donnent +2 en Discours face aux gens de la ville.', quand: 'Scénario 4' },
            { fait: 'Le groupe part pour Sentinelle.', change: 'Il va voir le courtier Salim Jarin. Grâce à Ra’zzir, il sait peut-être déjà que les caisses aux trois plumes passent par les quais.', quand: 'Scénario 4' },
            { fait: 'Le groupe a les trois feuilles du dossier.', change: 'Il peut prouver ce qu’il raconte. Le Thalmor veut les reprendre.', quand: 'Acte II' },
            { fait: 'Le groupe n’a que la copie de S’rifa.', change: 'Il peut trouver la ruine, sans rien prouver. Le Thalmor cherche ceux qui ont lu les papiers.', quand: 'Acte II' },
            { fait: 'Le groupe a gardé l’avis de recherche.', change: 'Le cachet aux trois plumes aidera à convaincre Celinne ou Salim.', quand: 'Scénario 4' },
            { fait: 'Le portrait était ressemblant, ou un faux marchand a vu le groupe et s’en est tiré.', change: 'Le Thalmor connaît leurs visages. Ils commencent avec 1 point d’Attention, un seul même si les deux sont vrais.', quand: 'Scénario 4' },
            { fait: 'L’avis était vague et personne ne les a vus.', change: 'Ils commencent avec 0 point d’Attention.', quand: 'Scénario 4' },
            { fait: 'Riven a écrit le faux avis.', change: 'Le groupe lui doit une faveur. Il voudra savoir qui payait pour les caisses qui ont coûté la vie à Tobin.', quand: 'Fin du scénario 5' },
            { fait: 'Le groupe a promis un service à S’rifa.', change: 'Elle demandera qu’on fasse disparaître la feuille d’arrestation à son nom.', quand: 'Scénario 8' },
            { fait: 'Ammar est parti avec Ra’zzir.', change: 'Il est à l’abri. Il donnera de ses nouvelles et reviendra à la fin.', quand: 'Scénarios 5 et 15' },
            { fait: 'Keld a sonné la cloche, ou on s’est battu sur la place.', change: 'Le Thalmor viendra se venger du village. Les tours de garde et les lances de Hadring lui permettront de tenir.', quand: 'Scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
