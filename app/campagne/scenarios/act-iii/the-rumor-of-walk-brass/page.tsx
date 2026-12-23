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
          Un géant de métal marche dans l’ouest de l’Empire, et ce soir, vos joueurs vont lever la tête et voir son genou dans la brume.
        </p>
        <p>
          Ils rentrent d’Anvil, le port qu’ils ont défendu contre les Hauts-Elfes, avec une pierre magique grosse comme une tête. Elle fera voler le navire qu’on leur construit en secret pour atteindre Masser, la grande lune rouge. Avant de la rapporter à leur forteresse, le bastion, ils passent une nuit dans une auberge au bord d’un fleuve. Le lendemain matin, la moitié du groupe a vu une femme se noyer, et l’autre moitié a joué aux cartes avec elle jusqu’à l’aube. Personne ne se trompe. Le monde hésite entre les deux nuits, et les joueurs vont choisir celle qu’il gardera.
        </p>
        <p>
          Au bastion, trois rescapés leur permettent ensuite de découvrir le point faible du géant : il se fige dès que Masser brille au-dessus de lui. Seulement, elle va bientôt disparaître pendant trois jours, et il faudra décoller avant. La soirée s’achève au pied du navire, quand les personnages acceptent le voyage.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Ce géant est le Numidium, une arme millénaire des Dwemers, un peuple d’ingénieurs mystérieusement disparu. Longtemps après eux, Tiber Septim, qui tenait déjà presque tout le continent, l’a relevé pour soumettre son dernier adversaire, le pays des Hauts-Elfes. Alinor, leur capitale, est tombée en moins d’une heure. Tiber Septim a fondé l’Empire, et après sa mort, son peuple en a fait un dieu, Talos.
        </p>
        <p>
          Le Thalmor, le parti au pouvoir chez les Hauts-Elfes, interdit aujourd’hui de prier ce dieu. Il vient pourtant de reconstruire son arme, pièce par pièce, devant la ville qu’elle avait vaincue. L’archimage Vaelion Sul, le grand ennemi de la campagne, a dirigé les travaux. La dernière pièce a été posée il y a trois jours, pendant la bataille d’Anvil, et le Numidium marche maintenant tout seul vers la Cité impériale, la capitale de l’Empire. Il avance, disparaît, reparaît ailleurs, et mettra des semaines à arriver.
        </p>
        <p>
          Partout où il passe, une même journée peut se dérouler de plusieurs façons à la fois. On appelle cela une distorsion. La dernière remonte à deux siècles : le géant s’est réveillé près de la baie d’Iliaque, dans l’ouest, et plusieurs royaumes ennemis ont gagné la même guerre. Il en est sorti en morceaux, chacun dans une version différente de l’histoire. Le Thalmor les a rassemblés, et les distorsions sont revenues avec eux.
        </p>
        <p>
          Vaelion compte sur ce désordre pour remplacer notre histoire par une autre, sans Empire. Il lui faudra aussi une très vieille machine cachée sur Masser. Les joueurs apprendront son existence ce soir, et le plan complet au scénario 13.
        </p>
      </BookSection>

      <BookSection title="Une soirée à l’auberge du pont">
        <p>
          Le groupe a quitté Anvil depuis trois jours, avec la grosse pierre bleue sous une bâche. Des familles entières fuient la côte, leurs poules attachées au-dessus des matelas. Au bord de la route, une femme pleure sa grange, piétinée par un géant avec les deux vaches. Son mari la console, un seau de lait tiède à la main. Il vient de les traire.
        </p>
        <p>
          Laissez les joueurs interroger ce couple, ou s’en moquer, avant la tombée du jour. Le chariot traverse ensuite un vieux pont de pierre, au-dessus d’un fleuve gonflé par la pluie, et s’arrête à l’auberge de l’autre rive.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Une grande rousse crottée jusqu’aux genoux s’invite à leur table avant la fin de la soupe. Livia Cento, vingt-huit ans, est messagère de la Légion, l’armée de l’Empire. Comme elle change d’auberge tous les soirs, elle se fait des amis très vite, et elle a toujours un jeu de cartes dans sa sacoche. Elle distribue sans demander si quelqu’un veut jouer.
        </p>
        <p>« Vous avez des enfants, vous ? »</p>
        <p>« Vous avez pris cinq cartes », remarque un marchand de laine, assis à côté d’elle.</p>
        <p>
          « Ah bon ? Pardon. » Elle en rend une, la plus mauvaise. « La mienne s’appelle Junia. Quatre ans. Elle vit chez ma mère, à Skingrad. À ma dernière visite, elle s’est cachée derrière le buffet, et elle a demandé qui était la dame. »
        </p>
        <p>
          Elle tapote sa sacoche. « Demain soir, je livre une lettre là-bas. Si j’arrive à l’heure, ils me donnent un bureau en ville, et je rentre dormir chez moi tous les soirs. » Elle se tourne vers un personnage. « Vous croyez qu’à quatre ans, on s’habitue vite aux gens ? »
        </p>
        <p>
          Laissez le joueur répondre. Si vous avez un jeu de cartes, sortez-le et jouez vraiment deux ou trois tours. Livia triche mal, réclame sa revanche et veut savoir d’où vient chacun. Prenez tout le temps nécessaire, car la suite ne fonctionne que si les joueurs l’aiment bien.
        </p>
        <p>
          Au milieu d’un tour, un grand coup monte du sol. Les verres glissent tous du même côté de la table, et la salle entière se précipite dehors.
        </p>
        <ALire>
          <p>
            La pluie a cessé. Une brume épaisse couvre le fleuve, et sur le pont, une famille pousse sa charrette vers vous. Un deuxième coup secoue la rive. Les roues décollent des pavés.
          </p>
          <p>
            Juste à côté du pont, le courant se brise contre une masse de métal aussi grande que l’auberge. Elle a des orteils. Vous levez les yeux, et très haut, dans une déchirure de la brume, il y a un genou gros comme un clocher.
          </p>
          <p>
            Le genou se plie. À l’ouest, les nuages s’ouvrent sur un croissant de lune rouge, et tout s’arrête. On n’entend plus que l’eau tomber de là-haut. Un nuage passe devant la lune. Le métal se remet à grincer.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          La lune vient d’arrêter le géant sous les yeux des joueurs. N’insistez pas dessus, cet indice leur servira au bastion. Demandez à chacun sa réaction.
        </p>
        <Choix
          options={[
            {
              quoi: 'Courir vers la famille',
              suite: 'Livia s’élance aussi. Ne demandez aucun jet. La brume avale les coureurs, et vous coupez la scène sur eux.'
            },
            {
              quoi: 'S’approcher du géant',
              test: 'Sang-froid DD 15 à chaque tour',
              suite: 'Le personnage touche le pied. Le métal est si froid que sa manche y reste collée, et une couche de glace s’étend déjà sur l’eau. Puis la brume revient, et sa main ne touche plus rien.',
              rate: 'il se retrouve seul, sur une rive sans pont ni auberge, dans une autre version de la nuit. Il revient dès qu’un compagnon crie son nom.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'La flèche ou le sort traverse la brume et se perd de l’autre côté. Le géant a déjà reparu plus loin. Aucune arme ne peut le blesser, et il n’a donc pas de chiffres de combat.'
            },
            {
              quoi: 'Rester devant l’auberge',
              suite: 'La brume se referme. On entend des cris, des pierres qui se fendent, et un dernier pas, beaucoup plus loin que le précédent.'
            }
          ]}
        />

        <BookHeading>Deux groupes et deux nuits</BookHeading>
        <p>
          Coupez ici et séparez vos joueurs en deux. Pendant que vous emmenez les premiers dans une autre pièce, les seconds continuent la partie de cartes à votre table, pour de vrai. Au bout de cinq minutes, échangez les groupes. Demandez seulement à chacun de garder sa soirée pour lui jusqu’au petit déjeuner.
        </p>
        <p>
          Aux premiers, racontez la nuit du fleuve.
        </p>
        <ALire>
          <p>
            Le pont craque, et la famille est coincée au milieu. Livia fourre une lettre dans la main de l’un de vous. « Au sec, hein ? Je reviens. » Elle ramène un enfant sous chaque bras, y retourne, pousse la mère vers la rive, et le pont s’effondre sous elle.
          </p>
          <p>
            Vous longez l’eau avec des lanternes, en criant son nom. Au milieu de la nuit, derrière vous, les fenêtres de l’auberge s’allument. Quelqu’un rit, quelqu’un abat une carte sur une table. Vous poussez la porte. La salle est vide, et le feu est éteint depuis longtemps.
          </p>
        </ALire>
        <p>
          Choisissez le personnage qui a reçu la lettre, et faites-la noter sur sa fiche. Demandez aux autres comment ils ont poursuivi les recherches. À l’aube, ils retrouvent une botte dans les roseaux.
        </p>
        <p>
          Aux seconds, racontez la nuit des cartes.
        </p>
        <ALire>
          <p>
            Le pont s’effondre d’un seul coup, mais la famille a reculé à temps. Sur l’autre rive, une lanterne se balance pour vous rassurer. Livia avait couru jusqu’au bord. Elle revient trempée, sa sacoche ouverte, commande du vin chaud et redistribue les cartes.
          </p>
          <p>
            Au milieu de la nuit, des voix montent du fleuve. Elles appellent Livia. Elle ouvre la fenêtre. « Je suis là ! » Personne ne répond, et aucune lumière ne bouge dehors. Les voix s’éloignent le long de l’eau. Ce sont celles de vos compagnons, qui dorment à l’étage.
          </p>
        </ALire>
        <p>
          Si quelqu’un monte vérifier, les compagnons ronflent dans leurs lits. Demandez à ces joueurs qui a gagné le plus, et une chose que Livia leur a racontée sur sa fille. Elle perd jusqu’à l’aube, puis va se coucher en leur devant quatre septims, les pièces d’or de l’Empire.
        </p>
        <p>
          Un personnage qui avait couru vers le pont a sa place dans les deux récits. La nuit du fleuve, il a porté un des enfants. La nuit des cartes, son cri a fait reculer la famille.
        </p>
      </BookSection>

      <BookSection title="Le petit déjeuner où Livia revient">
        <p>
          Rassemblez toute la table. C’est le matin, l’aubergiste sert la bouillie, et les personnages se retrouvent. Demandez-leur de quoi ils parlent, puis ne dites plus rien. L’un d’eux va plaindre la pauvre Livia, un autre va répondre qu’elle dort encore, et tôt ou tard, quelqu’un parlera des voix dehors ou des rires dans la salle vide.
        </p>
        <p>
          Laissez-les se disputer. S’ils cherchent des preuves, chacun trouve les siennes. La mère et les enfants dorment dans la chambre du haut, et par la fenêtre, on les voit aussi réparer leur charrette sur l’autre rive. Tout le monde s’accorde seulement sur le géant. Son pied a laissé dans la berge un trou grand comme un étang, où l’eau tourne encore, et une arche du pont est prise dans un bloc de glace.
        </p>
        <p>
          Demandez alors au porteur de la lettre de fouiller sa poche. Le papier est là, humide. Au même instant, l’escalier grince, et Livia descend en bâillant.
        </p>
        <p>
          « Lequel de vous a pris ma lettre ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »
        </p>
        <p>
          Chaque personnage fait un jet de Sang-froid DD 13. En cas d’échec, il tremble et subit -2 à tous ses jets, jusqu’à ce qu’un compagnon le calme avec un souvenir commun, l’évasion de Brisegrès par exemple. Ce jet reviendra à chaque nouvelle distorsion.
        </p>
        <p>
          Livia tend la main vers la lettre, et l’encre pâlit. Elle recule, et les mots reviennent. Si un personnage lit le texte à voix haute, c’est elle qui pâlit, au point qu’on distingue la rampe de l’escalier à travers son épaule. Elle regarde ses doigts, puis les visages de ceux qui l’ont cherchée toute la nuit.
        </p>
        <p>
          « C’était moi, que vous appeliez ? » Elle s’assoit. « J’ai répondu, pourtant. Je suis tombée dans l’eau, c’est ça ? Moi, je me rappelle les cartes. Dites-moi que c’était les cartes. »
        </p>

        <BookHeading>Choisir la vraie nuit</BookHeading>
        <p>
          Donnez maintenant la règle aux joueurs. Les deux nuits ont eu lieu, et le monde gardera celle que tout le groupe racontera d’une seule voix. Dans l’une, le fleuve a emporté Livia, et un personnage a sauvé sa lettre. Dans l’autre, Livia est vivante, et la lettre a glissé de la sacoche ouverte quand elle courait sur la berge.
        </p>
        <p>
          Révélez aussi le contenu de cette lettre, que Livia découvre avec eux. Une armée du Thalmor a débarqué en Cyrodiil, la province où se cache le bastion, et elle cherche leur navire. Un éclaireur a relevé les routes qu’elle va fouiller. Il a donné le papier à Livia, il est mort dans ses bras, et personne d’autre ne connaît ces routes.
        </p>
        <p>
          Dessinez alors l’horloge ci-dessous devant les joueurs, pour qu’ils mesurent la valeur du papier. S’ils demandent à Livia son avis, elle répond aussitôt. « Je veux voir ma fille ce soir. » Puis elle relit la liste des routes par-dessus leur épaule. « Vous êtes nombreux, dans votre cachette ? »
        </p>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            Dessinez un cercle de huit cases et laissez-le sur la table. Chaque retard et chaque trace laissée à l’ennemi coûte une case, que vous cochez. À la huitième, l’armée trouve le bastion, et le navire décollera sous les flèches.
          </p>
          <p>
            Une bonne ruse efface une case. Si l’horloge est vide, elle annulera la prochaine.
          </p>
          <p>
            Cochez deux cases au maximum dans ce scénario, car le suivant en demande au moins cinq. À la troisième, laissez l’horloge tranquille et notez « ouvriers épuisés ». Le groupe subira -2 à son premier jet contre le sabotage, au scénario 11. Cette pénalité ne s’ajoute pas à elle-même.
          </p>
        </RuleBox>
        <Choix
          titre="Quelle nuit racontent-ils ?"
          options={[
            {
              quoi: 'Raconter la nuit du fleuve',
              prix: 'Livia disparaît',
              suite: 'La chaise est vide. L’aubergiste débarrasse un bol de trop et soupire. Pauvre petite messagère, il l’a cherchée avec eux jusqu’au matin, il en a encore mal aux jambes. Grâce à la lettre, le groupe sèmera de fausses traces sur le chemin de l’armée. Ajoutez une neuvième case à l’horloge.'
            },
            {
              quoi: 'Raconter la nuit des cartes',
              prix: 'La lettre s’efface',
              suite: 'Il ne reste qu’une feuille blanche. Livia rit et pleure en même temps, et paie ses quatre septims. Elle a perdu son bureau en ville, mais elle file embrasser Junia, et elle viendra travailler au bastion au scénario 11. Sa présence donne du courage : une fois par scénario, un personnage peut relancer un jet de Sang-froid raté face à une distorsion.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs veulent garder Livia et la lettre">
          <p>
            Une copie pâlit en même temps que l’original, et les routes apprises par cœur s’embrouillent dès que Livia reprend des couleurs. Une troisième nuit inventée, où tout s’arrange, ne prend pas non plus, puisque personne ne l’a vécue. Laissez-les essayer deux ou trois idées avant de réclamer leur choix.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs n’arrivent pas à se mettre d’accord">
          <p>
            À midi, le monde tranche sans eux. La lettre s’efface, et vous lancez un dé pour Livia. Sur un nombre pair, elle disparaît au milieu d’une phrase, et tous se rappellent sa noyade. Sur un nombre impair, elle survit avec le souvenir de l’eau dans la gorge. Elle rentre à Skingrad sans leur dire au revoir et ne viendra pas au bastion. Le groupe ne gagne ni la case ni la relance.
          </p>
        </Autrement>
        <Autrement titre="Si Livia est morte et que le groupe va voir Junia">
          <p>
            La petite ouvre la porte elle-même. Derrière elle, sa grand-mère a mis trois couverts, et demande aux personnages s’ils n’ont pas croisé une grande rousse sur la route.
          </p>
        </Autrement>
        <RuleBox title="Les petites choses qui clochaient" label="Pour vous seul">
          <p>
            Vous avez peut-être semé des étrangetés depuis le premier scénario : Brisegrès intact au milieu de l’incendie, une empreinte de botte, l’histoire promise à Joss, la farine sur les pièces du barbier, un bol au poisson bleu. À chaque essai du géant, une autre histoire du monde traversait la nôtre. Si un joueur fait le rapprochement, laissez-le l’expliquer aux autres, et ne confirmez qu’avec un sourire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois espions sur la route de Skingrad">
        <p>
          La route monte vers Skingrad, à une journée de l’auberge, entre des collines couvertes de vignes. On y boit le vin des frères Surilie ou celui de Tamika, et depuis deux siècles, les familles qui ont choisi l’un refusent de servir l’autre. Le bastion est à quatre jours de là.
        </p>
        <p>
          Le groupe n’est pas seul sur cette route. L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un jeune Haut-Elfe très poli, le poursuit pour le Thalmor depuis l’acte II. Cette fois, il a payé un colporteur, une nonne et un garçon d’écurie, qui se relaient depuis le matin derrière le chariot. Si personne ne les remarque, ils le suivront jusqu’à la porte du bastion.
        </p>
        <Autrement titre="Si Vaelor est mort à l’acte II">
          <p>
            Un collègue a hérité de son nom, de son carnet et de ses bonnes manières. Jouez-le de la même façon jusqu’à la fin de la campagne.
          </p>
        </Autrement>
        <Choix
          titre="Est-ce que le groupe les remarque ?"
          options={[
            {
              quoi: 'Surveiller la route',
              test: 'Perception DD 13',
              suite: 'C’est la troisième fois que la même nonne les dépasse, et elle n’a toujours pas de poussière sur sa robe. En la surveillant, ils repèrent les deux autres. Une alliance avec l’espionne Silene donne +2, car elle connaît les habitudes de Vaelor.',
              rate: 'les espions suivent le chariot jusqu’au bout. Vaelor connaît désormais le bastion. Cochez 1 case, et reprenez à l’arrivée au bastion.'
            }
          ]}
        />
        <Choix
          titre="Que faire des trois espions ?"
          options={[
            {
              quoi: 'Les semer dans les vignes',
              suite: 'Aucun jet. Un vigneron cache le chariot dans son pressoir et lâche ses chiens sur les trois inconnus. Le groupe est tranquille, mais il ignore qui les payait, et Vaelor reste libre de ses mouvements.'
            },
            {
              quoi: 'Les emmener vers une fausse cachette',
              test: 'Discours ou Illusion DD 13',
              suite: 'Dans un fort en ruine, un personnage engueule des charpentiers imaginaires. Les espions notent tout, et l’armée viendra fouiller les orties. Effacez une case.',
              rate: 'la nonne éclate de rire. Il faut deux jours de détour pour les perdre. Cochez 1 case.'
            },
            {
              quoi: 'Attraper le colporteur',
              suite: 'Ses complices s’enfuient. Lui a surtout des dettes, et il avoue vite. Il doit déposer ce soir un billet sur la position du groupe dans le tronc d’une chapelle de Skingrad, et son employeur viendra le chercher dans la nuit. S’il est mort pendant la bagarre, on trouve sur lui le billet et le nom de la chapelle.'
            }
          ]}
        />
        <p>
          Les joueurs qui connaissent la chapelle ont une belle occasion. Un faux billet dans le tronc enverra Vaelor chercher dans le nord pendant des semaines, sans effet sur l’horloge. Ils peuvent aussi l’attendre dans le noir.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          La petite chapelle de Zénithar, le dieu du travail et du commerce, sent la cire et le raisin écrasé. Avant chaque vendange, les vignerons glissent une pièce dans le tronc, près de l’autel, pour tenir la grêle à distance. Une seule porte, deux rangées de bancs, et des colonnes assez larges pour cacher tout le groupe.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          Après minuit, Vaelor entre seul et ouvre le tronc pour y prendre son billet. Il aperçoit alors les personnages, et prend le temps de remettre les pièces des vignerons à leur place. Puis il s’assoit sur un banc, les mains sur les genoux.
        </p>
        <p>
          « Bonsoir. Je vous croyais encore à deux jours d’ici. Je vous propose un échange. Vous me dites où dort votre navire. Moi, je vous dis quelles routes l’armée ferme ce mois-ci. Il y en a deux, et vos chariots de bois passent sur l’une d’elles. »
        </p>
        <p>
          Les joueurs vont lui demander pourquoi il trahirait son camp. « Les généraux veulent brûler votre navire. Mon maître à moi m’a seulement demandé où il est. Je vous assure que ce n’est pas la même chose. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire où est le bastion',
              prix: 'Vaelor connaît le bastion',
              suite: 'Il note l’adresse, remercie et donne les deux routes. Tout est exact, et les chariots passeront ailleurs. Effacez une case.'
            },
            {
              quoi: 'Lui donner une fausse adresse',
              test: 'Discours DD 15',
              suite: 'Il donne ses deux routes en échange, et il lui faudra des semaines pour comprendre. Effacez une case.',
              rate: 'il range son carnet sans avoir rien écrit. « Vous mentez mieux que la moyenne, vous savez. » Il repart avec ses renseignements.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il referme son manteau, leur souhaite bonne route et sort.'
            },
            {
              quoi: 'L’attaquer par surprise',
              test: 'Furtivité DD 14',
              suite: 'Au premier coup reçu, il s’enfuit en abandonnant sa sacoche. Elle contient un billet anonyme, d’une écriture penchée à gauche : « J’ai la place. On m’emmène au chantier cette semaine, dans un chariot bâché. Je ne verrai pas la route. » Le groupe sait donc qu’un complice de Vaelor arrive au bastion, et il aura +2 à son premier jet contre le sabotage, au scénario 11.',
              rate: 'il les a entendus respirer, et ses deux soldats bloquent déjà la rue. Le combat commence. Vaelor s’enfuit là aussi au premier coup reçu, sans sa sacoche.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs bloquent la porte">
          <p>
            Privé de sortie, Vaelor se bat jusqu’au bout. Mort ou livré aux gardes de Skingrad, il garde ses secrets, mais le groupe récupère sa sacoche. Le Thalmor le remplacera par un autre espion du même nom, aussi bien renseigné que lui.
          </p>
        </Autrement>
        <RuleBox title="L’espion trompe sa propre armée" label="Pour vous seul">
          <p>
            Notez si Vaelor connaît le bastion, par ses trois espions ou par le groupe lui-même. Cela changera la fin de ce scénario.
          </p>
          <p>
            Même renseigné, il n’envoie aux généraux que des indications vagues, sur ordre de l’archimage Vaelion. Le groupe transporte le petit cristal qui commande la machine de Masser. L’archimage préfère le laisser voyager jusqu’à la lune avec ses porteurs et le leur prendre là-haut. Il souhaite seulement un navire bâclé, incapable de revenir.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        titre="Si l’on se bat contre Vaelor et ses hommes"
        liste={[
          { nom: 'Espion Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Il fuit au premier coup reçu, si la porte est libre.' },
          { nom: 'Les trois espions de la route', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Le colporteur, la nonne et le garçon d’écurie. Ils fuient à la moitié de leur Santé.' },
          { nom: 'Soldat du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Postés dans la rue. Après une attaque surprise réussie, ils n’arrivent qu’au troisième tour, et seulement si le combat est bruyant.' }
        ]}
      />

      <BookSection title="L’arrivée au bastion">
        <p>
          Quatre jours plus tard, les personnages rentrent chez eux. Ils ont laissé une cour vide et des volets fermés. Aujourd’hui, la forge fume, une mule refuse d’avancer, et des inconnus couverts de sciure les saluent par leur nom. Rappelez aux joueurs le nom qu’ils ont donné à la forteresse et les détails inventés au scénario 8, puis montrez-leur les changements sur le plan.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, a devancé le groupe pour embaucher les ouvriers. D’ordinaire, il commence toutes ses phrases par une excuse. Cette fois, il attrape le premier personnage par la manche et l’entraîne au fond de la salle commune, vers l’escalier de la cave.
        </p>
        <p>
          « Vous vous souvenez de la ferraille du lac Rumare ? Les artificiers ont tout mesuré, deux fois. C’est elle. C’est votre navire ! On l’a descendu en pièces, de nuit, j’ai compté chaque rivet. Attention, la troisième marche est pourrie, pardon. »
        </p>
        <p>
          La cave s’appelle la cale. La vieille coque dwemer y pend au bout de ses chaînes, trouée, sous une croûte de vase. Les ouvriers ont posé leurs outils et attendent l’avis des propriétaires. Demandez à chaque joueur ce que son personnage va toucher en premier.
        </p>
        <p>
          On descend ensuite les deux pierres bleues du groupe, que tout le monde confond. La grosse, celle d’Anvil, ira au centre du navire pour le faire voler. Le petit cristal, trouvé dans la ruine du scénario 6, ouvre quelque chose sur Masser, et personne ne sait encore quoi. On l’appelle le fragment. Caeso le range dans un coffret de plomb et ferme lui-même à clé la niche du fond.
        </p>
        <Autrement titre="Si Tomas et Linneve ont été invités au bastion">
          <p>
            Les deux compagnons du mercenaire Cassian sont arrivés avec Caeso. Tomas parle à la mule, Linneve la pousse. Si un seul a survécu, montrez-le à l’écurie avec elle.
          </p>
        </Autrement>

        <BookHeading>Un savant qui les croit</BookHeading>
        <p>
          Au-dessus de la salle commune, un grand maigre mal rasé vide des caisses de livres. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> dirige le chantier depuis quelques jours. Il étudie les Mananautes, les anciens explorateurs lunaires de l’Empire, et ses collègues se moquent de lui depuis vingt ans. Il écoute donc les histoires incroyables jusqu’au bout.
        </p>
        <p>
          Laissez les joueurs lui raconter leur nuit. Quand ils ont fini, il pose devant eux deux registres ouverts.
        </p>
        <p>
          « Comparez. Un marchand de Sentinelle, il y a deux siècles, le même mois. »
        </p>
        <p>
          Dans le premier, l’homme est ruiné et vend son lit. Dans le second, il est riche et marie sa fille. Les deux sont écrits de sa main, avec la même encre et la même tache de vin sur la couverture.
        </p>
        <p>
          « Les prêtres appellent ça une Cassure du Dragon. Moi, je dis que ce marchand a vécu deux mois en un seul. Cette année-là, un géant de métal marchait dans sa région, le Numidium. Vous venez de voir son genou. » Irius retire ses lunettes pour les essuyer. « Vous n’êtes pas fous. J’aurais dû commencer par là, pardon. »
        </p>
        <p>
          Aidez maintenant les joueurs à relier cette nuit à la toute première. À Fort Brisegrès, le Thalmor avait massacré une garnison pour reprendre un dossier, avec une liste de pièces dwemers livrées à Alinor par centaines. C’étaient les morceaux du géant.
        </p>
      </BookSection>

      <BookSection title="Trois témoins qui ont vu le géant">
        <p>
          Le géant existe, et rien ne le blesse. Irius croit pourtant avoir deviné comment on l’arrête. Il refuse de le dire, par peur d’influencer les autres. Ces derniers jours, les chariots de Caeso ont ramassé des fugitifs sur les routes, et trois d’entre eux ont vu le Numidium de près. « Interrogez-les, vous. Moi, je leur soufflerais mes réponses. »
        </p>
        <p>
          La solution est la grande lune rouge. Le géant se fige dès que Masser l’éclaire, et repart dès qu’elle se couche ou se cache. Chaque témoin en détient un morceau sans le savoir. Un guetteur et une soldate attendent dans deux petites pièces voisines, séparées par une cloison si mince qu’on entend tout de l’une à l’autre. Le troisième se chauffe devant la cheminée de la salle commune.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <Choix
          titre="Avec le guetteur et avec la soldate"
          options={[
            {
              quoi: 'Les mettre en confiance',
              test: 'Discours ou Guérison DD 12, un jet par témoin',
              suite: 'Il raconte son histoire jusqu’au bout.',
              rate: 'il s’effondre avant la fin. Arrêtez-vous à la barre oblique « / » dans sa réplique. Les autres témoins et le souvenir de l’auberge suffisent pour trouver.'
            }
          ]}
        />

        <BookHeading>Le vieux guetteur</BookHeading>
        <p>
          Il a gardé une tour sur la côte pendant quarante ans, et il pétrit son bonnet comme une boule de pain. Il a vu le géant debout dans la mer, le même soir et à la même heure que le groupe, à plusieurs jours de marche de l’auberge.
        </p>
        <p>
          « La mer fumait autour de lui. À chaque pas, ma vaisselle tombait de l’étagère. J’ai compté, il lui en restait dix avant ma tour. / D’un coup, l’eau est devenue rouge. Je voyais mes mains, je voyais mes boutons. J’ai fermé les yeux pour le pas suivant. J’attends toujours. »
        </p>

        <BookHeading>La soldate qui s’est enfuie</BookHeading>
        <p>
          Elle a vingt-deux ans, une main bandée, et elle s’est assise dos au mur, face à la porte. Sa patrouille a rencontré le géant sous un ciel couvert.
        </p>
        <p>
          « Il y a eu une lumière. Moi, je gelais. Rufio, à côté de moi, hurlait qu’il brûlait. Je me suis réveillée le lendemain soir, entre les deux pieds. / Les nuages étaient partis, la lune éclairait bien, alors j’ai rampé. Ça m’a pris une heure. Il aurait pu m’écraser cent fois. »
        </p>
        <p>
          Puis elle baisse la voix. Elle n’a jamais rejoint son régiment, et la Légion pend les déserteurs. « Le monsieur en gris m’a demandé mon nom, et il l’a écrit. Vous pourriez lui dire que j’ai menti ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder son secret',
              suite: 'Elle prend un faux nom et une place à la cuisine, devant une montagne de navets. La légate Serena finira par l’apprendre, au scénario 15.'
            },
            {
              quoi: 'La dénoncer à Caeso',
              suite: 'Deux légionnaires l’emmènent. Le guetteur a tout entendu à travers la cloison, et lui aussi a quitté son poste sans ordre. S’il n’avait pas encore parlé, il se taira.'
            }
          ]}
        />

        <BookHeading>Ra’zzir et sa prière</BookHeading>
        <p>
          Le troisième témoin est un vieil ami. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le marchand khajiit rencontré à Puits-Maigre, à l’acte I, a perdu un chariot et retrouvé son public. Les Khajiits, le peuple des hommes-chats, adorent les deux lunes, qui décident même de la taille et de la forme de leurs enfants. Il y a un siècle, elles ont disparu du ciel pendant deux ans, et la famille de Ra’zzir a continué à prier chaque soir dans le noir. Il le raconte toujours avant de commencer.
        </p>
        <p>
          « Vous comprenez, dans la famille de Ra’zzir, une prière commencée, on la finit. Donc Ra’zzir est à genoux dans l’herbe. Il ouvre un œil, et il y a ce géant, juste là. Ra’zzir a très envie de courir. Mais sa mère lui tirait les oreilles pour moins que ça. Alors il prie Masser, longtemps, longtemps, et le géant ne bouge pas. Puis Masser se couche derrière la montagne. » Il finit sa tasse. « Et le géant pose son pied. »
        </p>
        <Autrement titre="Si Ra’zzir est mort ou fâché">
          <p>
            Sa nièce Zahrasha a vécu la même prière, et raconte la même histoire en se moquant davantage des oreilles.
          </p>
        </Autrement>

        <BookHeading>Laissez les joueurs trouver</BookHeading>
        <p>
          Les joueurs ont maintenant trois récits et leur propre souvenir. S’ils le demandent, relisez-leur le texte du pont. Laissez-les tâtonner aussi longtemps qu’ils s’amusent, et confirmez seulement quand l’un d’eux parle de la lune.
        </p>
        <Autrement titre="Si personne ne trouve">
          <p>
            Irius livre son idée, puis passe deux jours à la vérifier avant de risquer des vies dessus. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une ficelle entre le monde et la lune">
        <p>
          Dans son bureau, Irius fait répéter la réponse au joueur qui l’a trouvée, pour le plaisir de l’entendre dans une autre bouche. Puis il noue une ficelle autour de son encrier et tend l’autre bout à ce personnage.
        </p>
        <p>
          « Vous êtes la lune. L’encrier, c’est le monde. Vous le tenez, et il n’a droit qu’à une seule histoire. Votre géant en traîne plusieurs. Tirez, pour voir. » L’encrier racle la table. « Voilà ce qu’elle lui fait, chaque fois qu’elle le voit. Maintenant, lâchez. »
        </p>
        <p>
          Il cherche les prochaines nuits de lune dans son almanach, tout content, et son doigt s’arrête au milieu d’une page. Dans trois semaines, à la nouvelle lune, Masser sera invisible pendant trois jours. Demandez aux joueurs ce qui arrivera pendant ces trois jours.
        </p>
        <Autrement titre="Si un joueur parle des deux ans sans lunes">
          <p>
            Ra’zzir en a parlé, et les amateurs d’Elder Scrolls connaissent ces Nuits du Vide. Pourquoi le monde n’a-t-il pas perdu son histoire à ce moment-là ? « Parce que le géant était en morceaux, dit Irius. Personne ne tirait de l’autre côté. »
          </p>
        </Autrement>

        <BookHeading>La machine qui dort sur Masser</BookHeading>
        <p>
          Irius ferme la porte à clé et tire d’une botte un carnet moisi, le journal d’un Mananaute revenu de Masser. L’explorateur y décrit une machine enfouie sous la cendre, plus vieille que les Dwemers. Elle commande les lunes. Endormie, elle les laisse tenir la ficelle toutes seules. Réveillée, elle immobiliserait le géant par n’importe quelle nuit, et le briserait peut-être.
        </p>
        <p>
          Il tourne la page vers les joueurs. L’explorateur a dessiné la clé de sa machine, grandeur nature. Laissez-les reconnaître leur petit cristal, le fragment, et envoyez quelqu’un le chercher à la cave. Il recouvre exactement le dessin.
        </p>
        <p>
          Le carnet appelle cette machine la Clé du Treillis. À votre table, dites « la machine », pour éviter de confondre deux clés.
        </p>
        <p>
          Irius montre enfin le bord d’une page arrachée. « La page d’avant finit sur “quant au prix”, et la suite a disparu. On ne s’en sert donc pas gratuitement. La déchirure est toute fraîche, et quelqu’un, aux archives, emprunte mes livres une semaine avant moi. Je préfère que vous le sachiez avant de dire oui. »
        </p>
        <p>
          Le voleur est l’archimage Vaelion, par l’intermédiaire de ses espions. Personne au bastion ne peut le prouver, et le groupe ne connaîtra le prix que sur la lune.
        </p>

        <BookHeading>Trois calculs et trois cratères</BookHeading>
        <p>
          Le carnet permet de situer la machine. Irius a refait le calcul trois fois et trouvé trois cratères, dont un au milieu d’une mer. Il cherche un volontaire pour tout reprendre avec lui jusqu’au matin, à l’aide de la route gravée sur la tablette dwemer du scénario 6. Une copie suffit. Avec une tablette ébréchée, ou sans tablette, le DD passe à 16.
        </p>
        <p>
          Lancez le dé vous-même et cachez le résultat, car une erreur ne se verra qu’à l’arrivée.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer la nuit à vérifier avec lui',
              test: 'Savoir DD 14',
              suite: 'Ils tombent enfin deux fois sur le même cratère. Au scénario 12, le pilote aura +2 à son premier jet. Si le conseiller Daro est un allié, ses vieilles cartes donnent +2 à ce jet de Savoir.',
              rate: 'même d’un seul point, une erreur se glisse dans la colonne des dizaines. Annoncez que tout paraît juste, et notez-le pour vous. Le navire se posera trop loin, et le groupe commencera le scénario 13 avec 5 d’air au lieu de 6.'
            },
            {
              quoi: 'Faire confiance à Irius',
              suite: 'Il choisit le deuxième cratère, parce que c’est le plus joli. Appliquez l’échec ci-dessus.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le conseil dans la salle commune">
        <p>
          Le lendemain soir, les alliés du groupe s’installent autour de la grande table, devant le ragoût du bastion. Ressortez la liste des accords conclus au scénario 8. Seuls ces alliés sont présents, et ils ont payé le bois, les clous et les ouvriers. Ils veulent maintenant savoir à qui ils confient le navire.
        </p>
        <Autrement titre="Si le groupe avait refusé tout le monde">
          <p>
            L’allié préféré des joueurs, celui qui les aide en cachette, est venu seul. Il pose les questions de la légate et réclame les mêmes garanties.
          </p>
        </Autrement>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, générale de la Légion, s’est assise en bout de table. Si elle n’est pas l’alliée du groupe, elle a envoyé une liste de questions, et Caeso les lit en rougissant. Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> a seulement écrit, pour demander qu’on cache l’existence du géant au peuple. Un charpentier a déjà posé sa chope sur la lettre.
        </p>

        <BookHeading>Serena interroge le groupe</BookHeading>
        <p>
          Serena s’adresse aux personnages, une question à la fois, et attend leurs réponses. Ils ont tout découvert eux-mêmes, laissez-les briller. S’ils hésitent, Irius leur souffle un mot derrière sa cuillère.
        </p>
        <p>
          <strong>« Et si ma flotte brûle le chantier d’Alinor ? »</strong> Il est vide, le géant l’a quitté.
        </p>
        <p>
          <strong>« La lune revient toujours. Pourquoi ne pas attendre ? »</strong> En trois jours et trois nuits de marche, le géant multipliera la nuit de l’auberge par mille, et la lune ne saura plus quelle histoire retenir. Si on lui objecte que la lune manquait aussi le jour d’Anvil, Irius répond lui-même. « Il venait de naître, madame. Ces nuits-là, il apparaissait et il disparaissait. Maintenant, il tient debout. »
        </p>
        <p>
          <strong>« Quand partez-vous ? »</strong> Le journal des ingénieurs dwemers donne la réponse, et Irius a vérifié la date. La route de Masser s’ouvre un seul soir par mois, quand la petite lune blanche passe devant la grande. Ce mois-ci, cela tombe deux jours avant la nouvelle lune, dans un peu moins de trois semaines.
        </p>
        <p>
          Serena repousse son assiette. « Bien. Je mettrai un de mes officiers à la barre. Vous avez du courage, mes soldats d’Anvil me l’ont raconté. Mais si ce navire se perd, je perds l’Empire avec, et je dois le confier à des gens qui obéissent. Donnez-moi une raison de choisir plutôt des évadés. »
        </p>
        <p>
          Faites un tour de table, et laissez chaque joueur donner la raison de son personnage. Lancez les dés seulement après.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder le commandement du navire',
              test: 'Discours DD 14',
              suite: 'Serena se lève et leur tend la main, ou Caeso le fait pour elle. Tous les alliés restent, et le navire appartient désormais aux personnages.',
              rate: 'l’allié le plus inquiet menace de rappeler ses ouvriers. Il cède si le groupe lui promet le sort qu’il souhaite pour la machine, détaillé un peu plus bas. Sinon, il s’en va, et vous cochez 1 case.'
            },
            {
              quoi: 'Envoyer la flotte de Serena attaquer Alinor',
              prix: 'Des centaines de marins',
              suite: 'Prévenez les joueurs avant leur décision : ces marins ne rentreront pas. En échange, l’armée ennemie repartira défendre sa capitale, et personne ne tirera sur le navire au décollage. En l’absence de Serena, un cavalier lui porte la demande. Les préparatifs prennent du temps, alors cochez l’horloge jusqu’à deux cases. Si elle y était déjà, des artisans du bastion embarquent avec la flotte, et le navire commencera le scénario 11 avec une avarie.'
            }
          ]}
        />
        <Autrement titre="Si l’allié qui s’en va est le propriétaire du bastion">
          <p>
            Il laisse les murs au groupe et emmène ses ouvriers. Attendez le début du scénario 11 pour cocher sa case.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs refusent d’aller sur la lune">
          <p>
            Serena jette ses légions contre le géant. Deux jours plus tard, un cavalier revient, hébété. Les soldats ont frappé la brume toute une matinée, et la moitié des survivants se rappellent être morts. Cochez une case et rouvrez la discussion.
          </p>
          <p>
            Après un second refus, prévenez les joueurs que la campagne s’arrête ici, et respectez leur décision. La fin « L’aube sans réponse », au scénario 15, est écrite pour eux.
          </p>
        </Autrement>

        <BookHeading>Que faire de la machine après la victoire</BookHeading>
        <p>
          Irius a continué à réfléchir, la bouche pleine. « À l’auberge, vous avez choisi entre deux nuits. Avec cette machine, on choisirait pour le monde entier. » Il s’aperçoit que toutes les cuillères se sont arrêtées.
        </p>
        <p>
          Aussitôt, chacun des alliés présents se tourne vers les personnages pour obtenir une promesse. Faites-les parler tous en même temps.
        </p>
        <RuleBox title="Ce que réclame chaque allié" label="Pour vous seul">
          <p>
            <strong>Serena</strong> exige qu’on détruise la machine. Elle ne la confierait à personne, pas même à l’empereur. Caeso peut parler en son nom.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, la savante du Synode, une école de mages, la veut intacte. Elle a quarante ans de questions à lui poser.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, l’espionne du Collège des Murmures, l’école rivale, veut la voir en miettes, et les plans au feu, surtout ceux que Calara voudrait rapporter.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, l’envoyé des Elfes noirs de Morrowind, laisse la machine aux autres. Il demande les restes du géant, forgé autrefois sous les montagnes de son pays.
          </p>
        </RuleBox>
        <p>
          Les joueurs peuvent s’engager auprès d’un seul, tout promettre à tout le monde ou réserver leur réponse. Recopiez leurs paroles exactes, car on les leur citera au dernier scénario.
        </p>

        <BookHeading>Calara et Silene signent une trêve</BookHeading>
        <p>
          Au scénario 8, Calara jurait de claquer la porte au premier mage des Murmures. Ce soir, elle a écouté l’histoire de Livia sans toucher à son pain. Elle s’adresse au personnage assis entre elle et Silene.
        </p>
        <p>« Dites à cette femme que je propose une trêve, le temps du voyage. »</p>
        <p>« Dites-lui que j’accepte, répond Silene. Et qu’elle a son bonnet à l’envers. »</p>
        <p>
          Si l’une des deux manque ce soir, l’échange se fait par lettres, et le personnage les lit à voix haute. Elles travailleront ensemble au bastion à partir du scénario 11.
        </p>

        <BookHeading>Les vieilles dettes du scénario 8</BookHeading>
        <p>
          Avant le dessert, les créanciers se manifestent. Reprenez vos notes et jouez seulement les promesses faites à votre table.
        </p>
        <Autrement titre="Si Serena attend un rapport par semaine">
          <p>
            Caeso sort sa plume et réclame le premier. Un joueur le lui dicte en trois phrases. Notez tout mensonge et tout refus, la légate s’en souviendra au scénario 15.
          </p>
        </Autrement>
        <Autrement titre="Si Vedran a reçu un journal incomplet">
          <p>
            Vedran a numéroté les pages de sa copie du journal dwemer. Il demande poliment, devant toute la table, où sont passées les autres. S’il les obtient, l’affaire est close. Sinon, il rompt l’accord et repart avec ses savants. Cochez une case.
          </p>
        </Autrement>
        <Autrement titre="Si un allié avait ajouté une condition">
          <p>
            Il la rappelle ce soir. Il impose son neveu sur le chantier, par exemple, ou réclame une heure seul avec le fragment. S’il essuie un refus, il quitte le bastion, et vous cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une lettre de menace">
        <p>
          On empile les bols quand Irius revient, tout pâle, une enveloppe à la main. « Votre prochain voyage sera plus court que vous ne l’espérez. Vaelor. » L’espion compte sur la peur pour faire bâcler le travail. L’endroit où l’on a trouvé sa lettre dépend de ce qu’il sait.
        </p>

        <BookHeading>Si Vaelor connaît le bastion</BookHeading>
        <p>
          L’enveloppe était posée sur les calculs d’Irius, dans son bureau fermé à clé. La serrure est intacte. Caeso court vérifier le tiroir aux doubles et revient en comptant sur ses doigts, car il en manque un. Trente ouvriers sont arrivés cette semaine, et chacun a pu passer devant ce tiroir. Les joueurs démasqueront le traître au scénario 11.
        </p>
        <Choix
          options={[
            {
              quoi: 'Déménager une partie du chantier',
              prix: '1 case',
              suite: 'On emporte de nuit les pièces les plus précieuses dans une grange voisine. Les guetteurs de Vaelor, postés sur les collines, surveillent désormais une cour presque vide.'
            },
            {
              quoi: 'Ne rien changer',
              suite: 'Les guetteurs notent chaque départ. Au scénario 11, deux soldats suivront le groupe jusqu’au Marais noir.'
            }
          ]}
        />

        <BookHeading>Si Vaelor cherche encore le bastion</BookHeading>
        <p>
          La lettre est arrivée à la capitale, puis ici avec le courrier de Caeso. Sur l’enveloppe, Vaelor a écrit le faux nom que le groupe utilise en voyage. Il connaît donc leur déguisement, et il ignore encore leur adresse. Demandez aux joueurs à qui ils ont donné ce nom dernièrement.
        </p>

        <BookHeading>Trois nouveaux visages dans la cour</BookHeading>
        <p>
          Les joueurs vont dévisager tout le monde en traversant la cour. Montrez-leur trois ouvriers, l’un après l’autre et sur le même ton. Une charpentière aux bras de lutteur marche pieds nus sur les copeaux et chante faux. Un apprenti compte des clous, s’embrouille et recommence. Un homme bien coiffé corrige une faute sur l’étiquette d’une caisse, puis leur tient la porte. Tous trois ont été embauchés cette semaine.
        </p>
        <RuleBox title="L’homme bien coiffé" label="Pour vous seul">
          <p>
            Lucan Meroval contrôle les pièces du navire pour Caeso, et sabote le chantier pour Vaelor. Il a voyagé sous une bâche, donc il ne peut pas indiquer la route à son maître. Si la lettre était dans le bureau, c’est lui qui l’y a déposée.
          </p>
          <p>
            Au scénario 8, l’acheteur de Tullus, le greffier du palais, corrigeait lui aussi les fautes. Un joueur attentif peut faire le lien et se méfier dès maintenant. Mais les papiers de Lucan sont en règle, son écriture est bien droite, et Caeso refuse d’enfermer sans preuve un employé aussi soigneux.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La veillée dans la cale">
        <p>
          Réservez vingt minutes à cette dernière scène. Tard dans la nuit, Irius frappe à la porte des personnages, en chaussettes. Il n’arrive pas à dormir et voudrait de la compagnie pour aller voir le navire.
        </p>
        <ALire>
          <p>
            En bas, il ne reste qu’une lampe allumée au pied des échafaudages. Au-dessus de vous, la coque remplit toute la cave. Quelqu’un a gratté un carré de vase avant d’aller se coucher, et dessous, le métal est couleur de miel.
          </p>
          <p>
            Un panneau du plafond est resté ouvert sur le ciel. Une demi-lune rouge passe au bord du trou, et sa lumière glisse le long du navire. Au fond, Irius a dessiné une lune à la craie. Il ajoute à côté un trait pour chaque nuit avant le départ, et il recompte.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="cale" />
        <p>
          « Racontez-moi tout depuis le début, demande-t-il. Comme si j’étais un marchand de poisson. Si ça tient debout pour lui, je pourrai peut-être dormir. »
        </p>
        <p>
          Un joueur commence, les autres le corrigent. Irius joue le poissonnier et pose les questions qui manquent. Vérifiez qu’ils ont retenu quatre choses.
        </p>
        <RuleBox title="Ce que tout le monde doit savoir en partant" label="Conseil">
          <ul>
            <li>Le Thalmor envoie le Numidium écraser la capitale, et ce géant fait vivre plusieurs nuits à la fois.</li>
            <li>Masser le fige, sauf quand elle est cachée ou couchée.</li>
            <li>Une machine l’arrêtera pour de bon, sur la lune, et le petit cristal du groupe en est la clé.</li>
            <li>Le navire partira deux jours avant la nouvelle lune, le seul soir possible.</li>
          </ul>
        </RuleBox>
        <p>
          Irius pose enfin sa craie. « Il y a autre chose dans le carnet. Pour réveiller la machine, il faut garder un seul monde en tête pendant que tous les autres essaient d’entrer. Je me suis entraîné, vous savez. Je n’arrive même pas à garder un seul livre. Vous, vous l’avez fait au petit déjeuner. »
        </p>
        <Autrement titre="Si le monde a tranché sans eux à l’auberge">
          <p>
            Irius termine autrement. « Vous, vous avez déjà essayé. Personne d’autre ici ne peut en dire autant. »
          </p>
        </Autrement>
        <p>
          Il manque aussi trois pièces au navire, dans trois endroits dangereux. Caeso écrit cette nuit au gardien du premier, un dépôt de l’Empire. Irius taira les deux autres jusqu’au scénario 11, car depuis la lettre, il parle moins fort.
        </p>
        <p>
          Pendant la conversation, la lune descend derrière le mur de la cour. La lumière rouge remonte le long de la coque, passe sur les chaînes et disparaît. Décrivez-le lentement, puis laissez un silence, le temps qu’un joueur comprenne que le géant vient de se remettre en marche.
        </p>
        <p>
          Arrêtez la partie sur cette image. Le scénario 11 commence quatre jours plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir. Relevez les cases cochées sur l’horloge, puis les lignes vraies à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a raconté la nuit du fleuve.', change: 'Livia s’est noyée. Sa lettre égare l’armée, et l’horloge compte neuf cases.', quand: 'Scénario 11' },
            { fait: 'Le groupe a raconté la nuit des cartes.', change: 'Livia rejoint le bastion au premier retour de voyage. Une fois par scénario, un jet de Sang-froid raté face à une distorsion peut être relancé.', quand: 'Scénarios 11 à 15' },
            { fait: 'Vaelor connaît le bastion et le chantier n’a pas bougé.', change: 'Deux soldats suivront le groupe jusqu’au Marais noir.', quand: 'Scénario 11' },
            { fait: 'Le groupe a la sacoche de Vaelor.', change: 'Le billet du traître révèle son écriture penchée. +2 au premier jet contre le sabotage.', quand: 'Scénario 11' },
            { fait: 'Vous avez renoncé à cocher une troisième case.', change: 'Les ouvriers épuisés surveillent mal. -2 au premier jet contre le sabotage.', quand: 'Scénario 11' },
            { fait: 'Les calculs vérifiés sont justes.', change: 'Le pilote a +2 à son premier jet.', quand: 'Scénario 12' },
            { fait: 'Les calculs sont faux ou n’ont pas été vérifiés.', change: 'Le navire se pose trop loin. Le groupe commence avec 5 d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La flotte de Serena attaque Alinor.', change: 'L’armée rentre chez elle. Même avec une horloge pleine, personne ne tire au décollage.', quand: 'Scénarios 11 et 12' },
            { fait: 'La flotte est partie avec des artisans du bastion.', change: 'L’horloge avait déjà deux cases, et le navire a une avarie de plus.', quand: 'Scénario 11' },
            { fait: 'Le groupe a protégé la déserteuse.', change: 'Serena l’apprend et vient en parler aux personnages.', quand: 'Scénario 15' },
            { fait: 'Le groupe a promis le sort de la machine.', change: 'Les alliés citeront ses paroles exactes.', quand: 'Scénario 15' },
            { fait: 'Le rapport à Serena était faux ou absent.', change: 'Caeso l’a consigné, et la légate demandera des comptes.', quand: 'Scénario 15' },
            { fait: 'Un allié est parti fâché.', change: 'Le chantier perd ses ouvriers. Pour le propriétaire du bastion, cochez une case au début du scénario 11. Si c’est Vedran, il ne montera pas à bord.', quand: 'Scénarios 11 et 12' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
