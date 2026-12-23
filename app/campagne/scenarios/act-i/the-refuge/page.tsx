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
          Lenclume. Il y a de la soupe chaude et des gens qui détestent les Hauts-Elfes. Mais le Thalmor, le parti elfe
          qui a brûlé le fort, n’a pas renoncé. Trois de ses agents sont déjà en route, déguisés en marchands.
        </p>
        <p>
          Le groupe a deux ou trois heures devant lui. En restant longtemps, il repart soigné, armé, et il se fait des
          amis. En partant tôt, il ne croise pas les trois marchands. Les joueurs surveillent l’horloge et décident.
        </p>
        <p>
          Au village, quelqu’un leur donnera aussi deux noms. Ces deux personnes savent lire la carte du dossier, qui mène
          à une ruine. L’une vit à Haltevoie, l’autre à Sentinelle. La soirée se termine sur la route de la ville qu’ils
          auront choisie, et l’acte I avec elle.
        </p>
      </BookSection>

      <BookSection title="Un village autour d’un puits">
        <p>
          Il n’y a pas d’autre eau à une journée de marche. Les caravanes s’arrêtent toutes ici, et une soixantaine de
          personnes vivent de leur passage. Ce sont des Rougegardes, le peuple de Lenclume. Ils ont perdu des milliers des
          leurs pour chasser les Hauts-Elfes du pays, et ils n’ont pas pardonné à l’Empire de les avoir laissés se battre
          seuls.
        </p>
        <p>
          Ils ont déjà vu passer des fugitifs. Ils savent que les ennuis arrivent en général une heure après. Tout le
          monde ici donnera un coup de main aux personnages, et tout le monde aura peur en le faisant.
        </p>
        <p>
          Le village tient dans une rue qui descend. En haut, à l’entrée, un gros rocher abrite le sanctuaire de sœur
          Anara. La forge de Hadring est à mi-pente.
        </p>
        <p>
          En bas, la rue s’ouvre sur la place du puits. L’auberge du Seau percé borde la place, avec une cour pleine de
          chariots et un enclos à bêtes derrière elle. Les routes de Haltevoie et de Sentinelle partent de là.
        </p>
        <RuleBox title="Le temps avant les faux marchands" label="Règle">
          <p>
            Reprenez l’horloge du scénario 1. Cette fois, un cran vaut une demi-heure. Le nombre de crans dépend de la
            Distance à la fin du scénario 2, l’avance que le groupe avait sur ses poursuivants.
          </p>
          <p><strong>Distance 5.</strong> Six crans.</p>
          <p><strong>Distance 3 ou 4.</strong> Cinq crans.</p>
          <p><strong>Distance 1 ou 2, ou groupe capturé pendant la nuit.</strong> Quatre crans.</p>
          <p>
            Le repas, la guérisseuse, la forge et la mule perdue coûtent 1 cran chacun. Annoncez le prix avant. Le groupe
            peut se séparer : deux visites faites en même temps ne coûtent qu’un cran, et seuls les présents en profitent.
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
            Ça sent le pain. Vous n’avez rien mangé depuis hier midi. Vous contournez un gros rocher et vous découvrez une
            rue de terre, des maisons basses aux murs jaunes et, tout en bas, des femmes qui bavardent autour d’un puits.
          </p>
          <p>
            Une petite fille vous fait bonjour. Sa mère la rattrape par le col et un volet se ferme. Un homme sec se lève
            de son banc, prend sa lance et vient se mettre au milieu du chemin. Il regarde vos poignets, puis la route
            derrière vous.
          </p>
        </ALire>
        <p>
          <Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj> surveille cette route depuis la fin de la guerre. Il y a perdu
          deux frères. À côté de son banc, une cloche pend à un poteau. Les fers ont laissé des marques sur les poignets
          des personnages, et il a tout de suite compris.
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
              suite: 'Keld grimace, demande combien ils sont, puis s’écarte. Il s’en souviendra : +2 quand le groupe lui demandera de chasser les faux marchands.'
            },
            {
              quoi: 'Lui mentir',
              suite: 'Il les laisse entrer et n’en croit pas un mot. Il va les tenir à l’œil toute la matinée. +2 au DD de leurs jets de Furtivité au village.'
            },
            {
              quoi: 'L’éviter par le sentier du nord',
              suite: 'Le sentier contourne les maisons et arrive derrière l’auberge. Une heure plus tard, Keld les reconnaît sur la place et les surveille aussi. +2 au DD de Furtivité, une seule fois.'
            }
          ]}
        />

        <BookHeading>Le retour de Fenn</BookHeading>
        <p>
          Fenn est le jeune soldat trouvé dans les épines au scénario 2. Il a dix-sept ans et il est né ici. Keld l’a vu
          grandir. Quand le groupe le ramène, le guetteur le reconnaît de loin et baisse sa lance.
        </p>
        <p>« Ta mère te croit mort. Elle a passé la nuit dehors à regarder brûler ce fort. »</p>
        <p>« C’est eux qui m’ont porté », dit Fenn. Il veut ajouter quelque chose et il se met à pleurer.</p>
        <p>
          « Bon. Viens. On passe par derrière, tu ne vas pas la retrouver comme ça devant tout le monde. » Keld laisse
          entrer le groupe sans poser d’autre question. La nouvelle fait le tour des maisons, et le premier jet de
          Discours au village reçoit +2.
        </p>
        <Autrement titre="Si le groupe a abandonné Fenn">
          <p>
            « On a un petit d’ici qui était soldat, là-haut. Fenn. Vous ne l’auriez pas vu ? » Quand le groupe avoue, Keld
            ne répond rien et part voir la mère. Il les laisse boire et manger, et il ne leur donnera pas son +2.
          </p>
          <p>
            Quand il ment, une femme pose la même question une heure plus tard, au bord du puits. C’est la mère de Fenn.
          </p>
        </Autrement>

        <BookHeading>L’histoire de Quintus</BookHeading>
        <p>
          Quintus, c’est le soldat coincé sous une poutre, au scénario 1. Des hommes du fort ont vu ce que les personnages
          ont fait de lui. Ils l’ont dit à un muletier sur la route, et le muletier le répète depuis ce matin au comptoir
          de l’auberge.
        </p>
        <p>
          Quand le groupe l’a sauvé, tout le village parle des prisonniers qui sont entrés dans le feu pour un gamin. Les
          visages s’ouvrent, et l’aubergiste les aidera sans discuter.
        </p>
        <p>
          Quand il l’a laissé, on parle d’évadés qui ont regardé brûler un garçon de dix-neuf ans. Personne ne les
          dénoncera. Mais chaque service se paie d’avance, avec quelques pièces ou avec une corvée qui prend 1 cran de
          plus.
        </p>
        <p>Un groupe qui n’est jamais entré dans l’infirmerie n’entendra parler que de l’incendie.</p>
      </BookSection>

      <BookSection title="Deux cents septims pour leur tête">
        <p>
          La faim attire tout le monde vers l’auberge. Pour y aller, on traverse la place et on passe devant le panneau
          d’affichage. Une feuille y est plus blanche que les autres. Un jet de Perception DD 10 permet de la voir avant
          les habitants. Sinon, un enfant est déjà en train de la lire tout haut, et le muletier écoute.
        </p>
        <p>
          C’est un avis de recherche. Un particulier promet deux cents septims à qui l’aidera à retrouver des « voleurs et
          incendiaires ». Il suffit de laisser un mot à l’auberge pour « des marchands de passage ». Un cavalier l’a cloué
          là au petit matin, et l’aubergiste ne sait même pas qu’on se sert de sa maison.
        </p>
        <p>
          En bas, un cachet de cire montre trois plumes autour d’un œil. C’est le dessin du dossier. La
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière qui a brûlé le fort, n’avait que ce cachet
          sur elle. Elle a parié que personne ne le connaîtrait ici.
        </p>
        <p>
          Le portrait est très ressemblant quand quelqu’un a vu les personnages de près et l’a raconté au Thalmor. Ça peut
          être l’espion Elyndor, le gardien Brolin laissé au fort ou Fenn abandonné. Une capture pendant la nuit suffit
          aussi. Autrement, l’avis parle vaguement de gens en haillons.
        </p>
        <p>Leurs vrais noms y sont aussi, sauf quand la sergente Dalia les a inscrits parmi les morts.</p>
        <Choix
          options={[
            {
              quoi: 'Arracher l’avis',
              suite: 'Personne d’autre ne le lira, et le groupe tient une preuve : le cachet convaincra Keld tout à l’heure, puis le contact en ville au scénario 4. Un enfant les a vus faire et il en parle à tout le monde.'
            },
            {
              quoi: 'Le laisser en place',
              suite: 'On ne les remarque pas. Mais le muletier finira par le lire.'
            },
            {
              quoi: 'Le remplacer par un faux',
              test: 'Vol à la tire DD 12',
              suite: 'Riven Sloane, un faussaire qui déjeune à l’auberge, propose d’en écrire un autre pendant qu’ils mangent. Il y met des gens différents, partis vers le sud. Personne ne remarque l’échange. Le groupe garde le vrai avis et doit une faveur à Riven.',
              rate: 'le faux est en place, mais un habitant a vu l’échange. Il veut dix septims pour se taire. Sans cela, il racontera tout aux faux marchands.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Une soupe au Seau percé">
        <p>
          La grande salle a cinq tables, un comptoir et une porte au fond. Le repas coûte 1 cran et rend à chacun 1d6 de
          Santé et 2 de Magie. La patronne, <Pnj slug="mara-lys">Mara-Lys</Pnj>, est une Bretonne solide d’une quarantaine
          d’années. Elle élève seule son fils, Joss, un gamin qui dit tout ce qu’il voit.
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
              suite: 'Elle les installe dans la salle du fond, à l’abri des regards, et soulève un tapis. Une trappe descend à la cave, et un passage mène de la cave aux buissons, hors du village. « Si ça tape à la porte, vous filez. » Pas de jet si Quintus est sauvé.',
              rate: 'elle les sert à la table de la fenêtre, où toute la place les voit, et elle envoie Joss prévenir Keld. +2 au DD de Furtivité s’il ne les surveillait pas déjà.'
            },
            {
              quoi: 'Poser quelques pièces sur la table',
              suite: 'Elle les regarde, elle regarde les pièces, et elle ouvre la salle du fond.'
            }
          ]}
        />
        <p>
          Trois clients sont dans la salle. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un Khajiit très élégant, boit
          du thé au comptoir. Les chariots de la cour sont à lui. À côté, le muletier raconte l’incendie pour la dixième
          fois.
        </p>
        <p>
          À la table du coin, <Pnj slug="riven-sloane">Riven Sloane</Pnj> lit une lettre sans jamais tourner la page. Il
          fabrique de faux papiers et il écoute tout ce que disent les personnages.
        </p>
        <p>
          S’rifa est là aussi, sauf quand elle est fâchée avec le groupe. Allongée sur un banc, les bras croisés sur sa
          veste, elle fait semblant de dormir.
        </p>

        <BookHeading>Le muletier aux poches vides</BookHeading>
        <p>
          Le muletier doit de l’argent à la moitié des caravaniers du pays. Deux cents septims, ça le sauverait. Une fois
          qu’il a lu ou entendu l’avis, il reconnaît les personnages dès le premier cran avec un bon portrait, au
          troisième avec un portrait vague.
        </p>
        <p>
          Montrez-le aux joueurs. Ils sortent dans la rue et l’homme du comptoir est derrière eux, en train de resserrer
          la même sangle depuis cinq minutes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Acheter son silence',
              prix: '10 septims',
              suite: 'Il prend l’argent sans les regarder et retourne boire.'
            },
            {
              quoi: 'Lui dire qui offre la prime',
              suite: 'Il pâlit. Il avait un oncle à la guerre. Il ne dira rien.'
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
          Il fait frais, là-dedans. On y trouve un autel à Mara, la déesse de la compassion, et quatre paillasses. Deux
          caravaniers y grelottent de fièvre. <Pnj slug="sister-anara">Sœur Anara</Pnj> s’en occupe seule depuis onze
          jours. C’est une petite femme ronde de soixante ans, qui a soigné des blessés pendant toute la guerre et qui
          confisque les armes à l’entrée.
        </p>
        <p>
          « Vous étiez enfermés, vous. Ne bougez pas, ça va piquer. » Elle serre le bandage. « Et maintenant que vous êtes
          dehors, vous allez faire quoi ? Je ne parle pas de ce soir. »
        </p>
        <p>Elle attend la réponse. Prenez le temps, c’est l’occasion pour les joueurs de dire qui est leur personnage.</p>
        <Choix
          options={[
            {
              quoi: 'Se faire soigner',
              prix: '1 cran',
              suite: 'Un seul personnage par visite. Anara lui rend toute sa Santé ou guérit une Blessure. En échange, quelqu’un lui monte deux seaux d’eau du puits. Sa hanche ne veut plus.'
            },
            {
              quoi: 'Lui répondre franchement',
              suite: '« Je n’en sais rien » est une bonne réponse. Elle hoche la tête et pousse une dalle sous l’autel. Dessous, six personnes tiennent en se serrant. « Au cas où. »'
            }
          ]}
        />

        <BookHeading>Les lances sous le charbon</BookHeading>
        <p>
          <Pnj slug="hadring">Hadring</Pnj> est un grand Nordique aux bras couverts de vieilles brûlures. Chez lui, en
          Bordeciel, son frère priait Talos, un dieu que le Thalmor a fait interdire. Des soldats elfes sont venus le
          chercher un matin. Hadring ne l’a jamais revu. Depuis, il cache douze lances sous son tas de charbon.
        </p>
        <Choix
          options={[
            {
              quoi: 'S’équiper',
              prix: '1 cran',
              suite: 'Une arme et une armure légère par personne présente, contre quelques pièces ou 1 cran de plus à tirer le soufflet. Il ouvre aussi les derniers fers, gratuitement.'
            },
            {
              quoi: 'Lui donner une cape ou une lame du Thalmor',
              suite: 'Il la cloue au-dessus de sa porte et il équipe tout le groupe, même les absents.'
            },
            {
              quoi: 'Lui lire la liste d’achats du dossier',
              suite: 'Il s’arrête de taper et fait relire deux fois la taille des anneaux. Voir ci-dessous.'
            }
          ]}
        />
        <p>
          « Non, les gros. Relisez les gros. » Il compte sur ses doigts et recommence. « Ça, c’est pour une articulation.
          J’ai travaillé à la mine, j’en ai vu, des machines. Il n’y en a pas une qui aurait besoin de ça. Il faudrait
          qu’elle soit plus grande que votre fort. »
        </p>
        <p>Il a raison, c’est le Numidium. Laissez les joueurs avec cette image. Ils verront le géant au scénario 10.</p>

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
              rate: 'la mule remonte et un carnet reste au fond. 1 cran de plus, et il faudra monter la garde une nuit pour voyager avec lui.'
            },
            {
              quoi: 'Lui montrer les trois plumes',
              suite: 'Pour remercier de la mule, Ra’zzir répond. Il a vu ce dessin sur des caisses, le long des quais de Sentinelle. Le Thalmor fait passer ses achats par une ville où tout le monde le déteste.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Deux noms pour percer le secret">
        <p>
          C’est la conversation à ne pas rater, tout l’acte II en sort. Jouez-la dès que le groupe est au calme, dans la
          salle du fond ou au sanctuaire. Elle ne coûte aucun cran. En cas de fuite précipitée, elle aura lieu à voix
          basse dans une cachette, ou plus tard sous les palmiers.
        </p>
        <p>
          Une seule personne parle. Prenez Ammar quand il est là, S’rifa quand il manque, et Riven Sloane en dernier
          recours.
        </p>

        <BookHeading>Le récit d’Ammar</BookHeading>
        <p>
          On a bandé les côtes d’<Pnj slug="ammar-al-rihad">Ammar</Pnj> et il a dormi une heure. Il raconte tout : les
          comptes du marchand de Sentinelle, les Hauts-Elfes qui payaient de la vieille ferraille au prix de l’or, les
          trois feuilles volées et portées à l’Empire.
        </p>
        <p>
          « Je croyais qu’ils me diraient merci. J’avais mis ma belle veste. » Il secoue la tête. « Écoutez. Il y a deux
          personnes à qui je faisais confiance. On s’écrivait, je ne les ai jamais vues. Celinne Fairmont, aux archives de
          Haltevoie. Et Salim Jarin, un courtier du port de Sentinelle. Elles savent lire cette carte. »
        </p>
        <p>
          « Montrez-leur les trois plumes. Si on vous dit qu’on n’a jamais vu ce dessin, partez, on les surveille. Si on
          ferme la porte, restez. »
        </p>

        <BookHeading>Le marché de S’rifa</BookHeading>
        <p>
          Sans Ammar, <Pnj slug="srifa">S’rifa</Pnj> ouvre un œil et vient s’asseoir. Il y a quelques années, elle a
          transporté des caisses marquées de trois plumes. Elle a compris cette nuit à qui elles étaient.
        </p>
        <p>
          « Deux personnes posaient des questions sur ces caisses. Une dame des archives à Haltevoie, Celinne Fairmont. Un
          gros monsieur du port de Sentinelle, Salim Jarin. Des gens comme ça, ils savent lire une carte. » Elle tend la
          main, paume ouverte. « S’rifa vous aide, alors vous aiderez S’rifa. Un service, plus tard. Dites oui tout haut.
          »
        </p>
        <p>
          Une promesse suffit pour tout ce qu’elle donne, même si elle date du scénario 2. S’rifa viendra la réclamer au
          scénario 8. Quand le groupe refuse, elle tourne le dos et s’en va bouder près du puits. Riven prend alors sa
          place.
        </p>

        <BookHeading>Le deuil de Riven Sloane</BookHeading>
        <p>
          Sans Ammar ni S’rifa, l’homme à la lettre se lève de la table du coin. « Je peux ? » Il est déjà assis. « Les
          trois plumes, sur l’affiche, je les connais. L’hiver dernier, on m’a payé pour livrer six caisses à Sentinelle
          sans regarder dedans. Tobin travaillait avec moi. Il a regardé. »
        </p>
        <p>
          Il plie sa lettre en deux, puis en quatre. « C’est moi qui suis allé le dire à sa femme. Depuis, je cherche qui
          nous payait. Deux autres personnes cherchaient aussi. » Il donne les noms de Celinne Fairmont et de Salim Jarin
          et ne demande rien en échange.
        </p>

        <BookHeading>La carte cousue dans la veste</BookHeading>
        <p>
          Vérifiez maintenant les papiers du groupe. S’il n’a ni le dossier ni la copie de S’rifa, c’est le moment de lui
          donner la copie. S’rifa l’avait faite trois semaines avant l’attaque, en croyant à une carte au trésor. Un peu
          gênée, elle défait la doublure de sa veste et pose la feuille sur la table, contre la même promesse.
        </p>
        <p>
          Elle a lu les deux autres feuilles et elle s’en souvient. La première était une liste interminable de pièces de
          machines, avec des anneaux plus larges que des roues de chariot, livrées près d’Alinor, la capitale des
          Hauts-Elfes. La seconde ordonnait de faire taire tous ceux qui avaient lu ces comptes. C’était signé Vaelion
          Sul.
        </p>
        <p>
          Soyez clair avec les joueurs. Cette copie suffit pour trouver la ruine. Elle ne prouve rien, n’importe qui
          aurait pu la dessiner. Les vraies feuilles, elles, convaincront des gens importants plus tard.
        </p>
        <Autrement titre="Si S’rifa est fâchée avec le groupe">
          <p>
            Elle a vendu sa carte deux septims à Riven Sloane, ce matin ou en sortant bouder. Elle lui a raconté les deux
            autres feuilles par-dessus le marché. Riven a reconnu les trois plumes et il donne la carte au groupe.
          </p>
        </Autrement>

        <BookHeading>Deux villes à l’horizon</BookHeading>
        <p>
          La carte est écrite dans le langage des géomètres. Celinne et Salim le lisent aussi bien l’un que l’autre, et
          une seule visite suffit. Aux joueurs de choisir.
        </p>
        <p>
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est à <strong>Haltevoie</strong>, au nord, en
          Hauteroche. La province est à l’Empire, et l’Empire a signé la paix. Le Thalmor s’y promène en plein jour et la
          garde l’aide. Mais Celinne vit au milieu des registres, et elle sait qui s’intéresse aux vieilles machines.
          Riven connaît la piste.
        </p>
        <p>
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est à <strong>Sentinelle</strong>, un grand port à l’ouest,
          toujours en Lenclume. Le Thalmor n’a pas le droit d’y être. Il s’y cache, et on ne sait jamais pour qui
          travaille le voisin. Salim saura par où sont passées les caisses. On y va avec les chariots de Ra’zzir.
        </p>
      </BookSection>

      <BookSection title="Trois cavaliers sur la place">
        <p>
          Jouez cette scène quand l’horloge est pleine. Un groupe déjà parti voit seulement trois cavaliers descendre la
          rue, de loin. Passez alors aux adieux.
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
          Le chef est l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>, l’homme qui fouillait les casiers au scénario
          1. Des prisonniers lui ont échappé et il voudrait bien arranger ça. Il cherche le dossier. Quand Larethil l’a
          déjà repris, elle a vu que le cachet avait été recollé, et il cherche la copie et tous ceux qui l’ont lue.
        </p>
        <p>Il commence par l’auberge. De la salle du fond, on entend tout.</p>
        <p>
          « Nous cherchons des amis, dit-il en posant une pièce sur le comptoir. Ils étaient près du fort cette nuit, nous
          sommes inquiets. Personne n’a laissé un mot pour nous ? »
        </p>
        <p>« Non. Vous êtes marchands ? » demande Mara-Lys, un peu trop fort.</p>
        <p>« Tous les trois. »</p>
        <p>« Et vous vendez quoi ? Vos sacoches sont vides. »</p>
        <p>Il met un moment à répondre. « Du tissu. Nous avons presque tout vendu. »</p>
        <p>
          À trois contre soixante, ils ne sortiront pas l’épée les premiers. Avec le faux avis de Riven sous les yeux, ils
          remontent à cheval et partent vers le sud. Il suffit de ne pas se montrer. Sinon, ils fouillent les maisons une
          par une. Un muletier que personne n’a fait taire les mène droit à la bonne porte.
        </p>
        <Choix
          options={[
            {
              quoi: 'Filer par la cave',
              suite: 'Pour ceux à qui Mara-Lys a montré la trappe. Le passage ressort dans les buissons, derrière l’enclos des bêtes. Pas de jet, et le muletier ne le connaît pas.'
            },
            {
              quoi: 'Se cacher sous l’autel',
              suite: 'Pour ceux à qui Anara a montré la dalle. Un éclaireur entre, et elle lui colle une bassine de malade dans les mains. Il ressort très vite. Si le muletier a parlé, cette cachette est un piège : il faut en sortir avant et passer entre les maisons.'
            },
            {
              quoi: 'Se glisser entre les maisons',
              test: 'Furtivité DD 12, tout le groupe',
              suite: 'La moitié des réussites suffit. Le groupe sort du village pendant qu’on fouille chez le voisin.',
              rate: 'un éclaireur les voit et siffle. Ils se battent derrière l’enclos, ou ils courent et s’en tirent. Dans ce cas, le Thalmor aura leur description.'
            },
            {
              quoi: 'Demander à Keld de sonner la cloche',
              test: 'Discours DD 12',
              suite: 'Keld veut une preuve que ces hommes sont du Thalmor. L’avis de recherche en est une, avec son cachet et son rendez-vous à l’auberge : pas de jet. Voir « La cloche de Puits-Maigre ».',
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
          <p>Il voit arriver les cavaliers et il a juste le temps de sortir par la cour. Il manque la conversation.</p>
        </Autrement>

        <BookHeading>La cloche de Puits-Maigre</BookHeading>
        <p>
          Keld tire sur la corde. Toutes les portes s’ouvrent. Une vingtaine de Rougegardes sortent avec des fourches, et
          Hadring arrive en courant, noir de charbon, ses douze lances dans les bras.
        </p>
        <p>
          Elyndor lève les mains et parle de malentendu. Il en parle encore à la sortie du village. On les raccompagne à
          pied jusqu’à la frontière et on garde les chevaux.
        </p>
        <p>
          Laissez les joueurs savourer. Puis Keld revient vers eux et il ne sourit plus. Ces trois hommes vont rentrer
          chez eux et tout raconter. Le soir même, le village organisera des tours de garde.
        </p>

        <BookHeading>Combat autour du puits</BookHeading>
        <p>
          Les volets claquent et la place se vide. Le vrai danger, c’est qu’un des trois s’échappe. Chacun s’enfuit dès
          qu’il a perdu la moitié de sa Santé, pour aller décrire les personnages. Les chevaux sont attachés devant
          l’auberge. Un joueur malin ira les détacher avant de commencer.
        </p>
        <Autrement titre="Si le groupe se fait battre">
          <p>
            Keld voit des elfes frapper des gens à terre sur sa place. Il sonne la cloche sans rien demander à personne,
            et les trois hommes s’enfuient. Un dossier trouvé sur le groupe part avec eux. Une copie de la carte, cousue
            dans une doublure ou pliée en quatre, leur échappe.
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
          séparent. Ra’zzir y rassemble ses chariots. Quelqu’un a fini par remonter Perle. Gardez un quart d’heure pour
          cette scène, elle ferme l’acte I. Si personne n’a encore donné les deux noms, faites-le maintenant, et laissez
          les joueurs choisir leur ville.
        </p>
        <ALire>
          <p>
            Il fait déjà chaud. Des hommes serrent les dernières sangles et une mule grise refuse d’avancer. Derrière
            vous, le village a l’air tout petit. En haut de la rue, une silhouette avec une lance est retournée s’asseoir
            sur son banc.
          </p>
          <p>
            Plus loin, un filet de fumée monte encore du col. Hier soir, vous étiez en cellule. Personne ne vous a demandé
            de rester ensemble. Vous êtes pourtant tous là, vos sacs à vos pieds.
          </p>
        </ALire>
        <p>La personne qui a donné les deux noms fait le point pour tout le monde. Changez les mots, gardez les idées.</p>
        <p>
          « Bon. Le Thalmor a brûlé un fort entier pour trois feuilles de papier. Il construit quelque chose près
          d’Alinor, on ne sait pas quoi. Il s’intéresse à une ruine, l’Airain creux, on ne sait pas pourquoi. Et un
          certain Vaelion Sul veut la mort de tous ceux qui ont lu ces feuilles. »
        </p>
        <p>
          Un joueur demandera s’il ne vaut pas mieux se cacher. « Où ça ? L’Empire savait, et il a enfermé l’homme qui
          l’avait prévenu. Ils vous chercheront tant que ce sera un secret. Trouvez ce qu’il y a dans cette ruine, et ce
          n’en sera plus un. »
        </p>

        <BookHeading>La moitié d’un bâtonnet d’os</BookHeading>
        <p>
          Ammar s’arrête ici. Trop d’espions connaissent son visage, il ferait arrêter tout le monde aux portes de la
          ville. Ra’zzir le cachera sous ses tapis et le déposera chez des cousins, dans une halte de caravanes. L’eau a
          coulé sur les carnets de Ra’zzir et Ammar sait tenir des comptes. Tout le monde y gagne.
        </p>
        <p>« Je ne sais pas ce qu’on dit dans ces cas-là. Vous n’étiez pas obligés de venir me chercher. »</p>
        <p>
          Il sort de sa manche un petit bâtonnet d’os fendu en deux dans la longueur et le met dans la main la plus
          proche. « L’autre moitié est en ville. Je l’avais envoyée avec ma première lettre. Si les deux morceaux
          s’emboîtent, on saura que vous venez de ma part. »
        </p>
        <p>
          Quand Ammar n’est pas là, le groupe a déjà ce bâtonnet depuis la nuit du fort. S’rifa ou Riven reconnaît
          l’objet, que les caravaniers utilisent entre eux, et explique la même chose. Le montrer donnera +2 au premier
          jet de Discours avec Celinne ou Salim.
        </p>
        <p>
          S’rifa ne part avec personne. Elle a des affaires à reprendre. « Vous avez de l’eau ? Prenez-en plus. Non, plus
          que ça. » Elle remplit une gourde elle-même, puis elle serre tout le monde dans ses bras. Ça ne lui ressemble
          pas.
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
          <strong>Vers Sentinelle</strong>, on dort dans les chariots de Ra’zzir. Le voyage est offert à ceux qui ont
          ramené la mule. Les autres montent la garde la nuit et déchargent les tapis.
        </p>
        <p>
          <strong>Vers Haltevoie</strong>, Riven guide le groupe par une piste à chèvres. Le soir, il leur fabrique de
          faux papiers à la bougie : +2 en Discours face aux gens de la ville. Il les quitte avant les portes.
        </p>
        <p>
          Au bout d’une semaine, un cavalier rattrape ceux que la sergente Dalia a inscrits parmi les morts. Keld lui a
          indiqué la route. Il apporte un billet.
        </p>
        <p>
          « Vous êtes toujours morts sur mon registre, comme promis. On nous a ordonné de dire que le fort avait brûlé par
          accident. Un homme du Conseil des Anciens est venu lire la liste des prisonniers. Il cherchait un nom qui n’y
          était pas. Faites attention à vous. Dalia. »
        </p>
        <p>
          Le Conseil gouverne l’Empire avec l’empereur. L’homme cherchait Ammar, pour le compte du conseiller Daro, qui
          l’avait fait enfermer. Les joueurs qui ont lu la lettre du capitaine Varo connaissent ce nom. Les autres
          comprendront qu’un puissant de leur propre camp a peur de ce dossier. Ils rencontreront Daro au scénario 8.
        </p>
        <p>
          Le dixième jour, des remparts apparaissent au bout de la route, et une longue file de gens attend devant la
          porte. Le scénario 4 commence là.
        </p>
      </BookSection>

      <BookSection title="Ce qu’ils emportent de Puits-Maigre">
        <p>
          Avant de ranger les dés, demandez aux joueurs ce qu’ils vont chercher en ville. La réponse tient en une phrase :
          une personne capable de lire la carte de l’Airain creux, la ruine qui intéresse le Thalmor.
        </p>
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée aujourd’hui, et encore +1 pour la fin de l’acte. Cochez
          ensuite ce qui s’est passé.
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
