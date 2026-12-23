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
          Les personnages font construire un navire volant pour aller sur la lune. Il leur manquait une grosse pierre magique pour le faire voler, et ils viennent de la trouver à Anvil, un port de l’ouest. Ils la rapportent maintenant à leur forteresse, qu’on appelle « le bastion ».
        </p>
        <p>
          Un soir, devant une auberge, ils voient passer un géant de métal plus haut que les collines. Le lendemain matin, ils ne sont plus d’accord sur ce qui s’est passé ensuite. La moitié du groupe a vu mourir une femme pendant la nuit. L’autre moitié a joué aux cartes avec elle jusqu’à l’aube.
        </p>
        <p>
          Au bastion, ils vont mener une petite enquête et découvrir que le géant s’arrête dès qu’on voit Masser, la grande lune rouge. C’est une bonne nouvelle, mais dans trois semaines, Masser disparaîtra du ciel pendant trois jours. Il faudra être sur la lune avant.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le géant s’appelle le Numidium. Il a été fabriqué il y a très longtemps par les Dwemers, un peuple d’ingénieurs qui a disparu depuis. C’est une arme de guerre, et aucune armée ne peut l’arrêter.
        </p>
        <p>
          Il a aussi un défaut très étrange. Partout où il marche, la même journée peut se passer de plusieurs façons à la fois. Il y a deux siècles, quelqu’un l’a réveillé dans l’ouest, et plusieurs royaumes ennemis ont tous gagné la même guerre. Les historiens s’en arrachent encore les cheveux.
        </p>
        <p>
          Le géant a été détruit cette année-là, et ses morceaux se sont éparpillés dans toutes ces versions de l’histoire. Le Thalmor, le parti qui gouverne les Hauts-Elfes, les a tous ramassés. Il a remonté le géant en secret sur un chantier d’Alinor, sa capitale. La dernière pièce a été posée il y a trois jours. Pendant les travaux, on en voyait déjà des bouts apparaître très loin de là. Au scénario 8, on racontait au groupe qu’une patrouille avait aperçu un bras de métal dans la brume.
        </p>
        <p>
          Comme il est fait de morceaux de plusieurs histoires, il les traîne toutes avec lui. Quand on se trouve près de lui, on peut donc vivre deux nuits différentes en même temps. Dans la campagne, on appelle ça une distorsion. Au bout de quelques heures, le monde garde une des deux nuits et oublie l’autre.
        </p>
        <RuleBox title="Qui a envoyé le géant" label="Pour vous seul">
          <p>
            C’est l’archimage Vaelion Sul, un mage du Thalmor. Les joueurs ont lu son nom au scénario 1, et ils ont entendu sa voix au scénario 9. C’est le grand ennemi de la campagne.
          </p>
          <p>
            Il a envoyé le Numidium vers la Cité impériale, la capitale de l’Empire. Personne ne le conduit. Il marche, il disparaît, il réapparaît ailleurs, et il mettra des semaines à arriver.
          </p>
          <p>
            Vaelion ne veut pas seulement écraser la capitale. Il rêve d’un monde où l’Empire n’a jamais existé. Pour l’obtenir, il a besoin du géant, et aussi d’une très vieille machine cachée sur Masser. Les joueurs commenceront à s’en douter ce soir. Ils comprendront tout aux scénarios 11 et 13.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Ressortez vos notes du scénario 8. Ce jour-là, à la capitale, cinq personnes puissantes ont proposé leur aide pour construire le navire : la légate Serena, le conseiller Daro, la magistère Calara, l’espionne Silene et l’envoyé Vedran. Regardez avec qui le groupe a conclu un accord. Ces alliés-là vont parler pendant ce scénario, et on vous redira qui ils sont le moment venu.
        </p>
        <Autrement titre="Si le groupe avait refusé tout le monde">
          <p>
            Au scénario 8, les joueurs vous ont dit lequel des cinq ils préféraient, et celui-là les aide en cachette. Il est venu seul au bastion, de nuit, sans prévenir son camp. Quand on parle des « alliés » dans ce chapitre, c’est donc de lui qu’il s’agit.
          </p>
        </Autrement>
        <p>
          Il vous faut aussi un compteur. Le Thalmor sait qu’un navire se construit quelque part en Cyrodiil, la province où se trouve le bastion. Son armée fouille la région pour le trouver.
        </p>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            Dessinez un cercle sur une feuille, coupez-le en huit cases et posez-le au milieu de la table. C’est l’horloge de l’armée. Quand le groupe perd du temps ou laisse des traces derrière lui, vous cochez une case. Gardez bien la feuille, elle servira encore au scénario 11.
          </p>
          <p>
            Si les huit cases sont cochées, l’armée a trouvé le bastion, et le navire devra décoller sous ses flèches.
          </p>
          <p>
            Certaines actions font reculer l’armée. Dans ce cas, vous effacez une case. S’il n’y a encore rien à effacer, retenez-le : la prochaine case à cocher ne comptera pas.
          </p>
          <p>
            Pendant ce scénario, ne cochez jamais plus de deux cases. Les voyages du scénario 11 en prendront déjà cinq, il faut leur laisser de la place.
          </p>
          <p>
            Si vous deviez en cocher une troisième, laissez l’horloge comme elle est. Ce sont les ouvriers du bastion qui paient : ils s’épuisent à rattraper le retard. Au scénario 11, le groupe aura -2 à son premier jet pour repérer un sabotage. Cette pénalité ne compte qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Sur la route on parle d’un géant">
        <p>
          La bataille d’Anvil a eu lieu il y a trois jours. La flotte des Hauts-Elfes a attaqué le port, et le groupe est reparti avec la grosse pierre dans son chariot. Il voyage vers l’est.
        </p>
        <p>
          Sur la route, tout le monde parle d’un géant. Un soldat l’a vu au sud et un berger l’a vu au nord, le même soir et à la même heure. Plus loin, une femme pleure parce que le géant a écrasé sa grange. Son mari la regarde sans comprendre. Il a dormi dans cette grange la nuit dernière, et elle allait très bien.
        </p>
        <p>
          Personne ne ment. Tous ces gens ont vraiment vu ce qu’ils racontent, à cause de la distorsion. Faites-les parler comme des gens fatigués, qui ne cherchent pas à convaincre. Si les joueurs n’y croient pas, tant mieux. Ils y croiront ce soir.
        </p>
      </BookSection>

      <BookSection title="Une soirée à l’auberge du pont">
        <p>
          Le soir du troisième jour, le groupe traverse un fleuve, la Strid, sur un vieux pont de pierre. Il y a une auberge juste de l’autre côté, et tout le monde s’y arrête pour dormir. Il pleut depuis des jours. Le fleuve passe à dix pas des murs, et on l’entend gronder depuis la salle.
        </p>

        <BookHeading>Une partie de cartes avec Livia</BookHeading>
        <p>
          Avant la fin de la soupe, une femme vient s’asseoir à leur table sans demander la permission. Elle s’appelle Livia Cento. C’est une grande rousse de vingt-huit ans, avec de la boue jusqu’aux genoux. Elle porte le courrier de la Légion, l’armée de l’Empire, et elle ne quitte jamais sa sacoche, même pour manger. Elle adore les cartes et elle joue comme un pied.
        </p>
        <p>
          Livia propose une partie et elle bavarde en distribuant.
        </p>
        <p>« Vous avez des enfants, vous ? »</p>
        <p>« Vous venez de vous donner cinq cartes », dit son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi, j’ai une fille, Junia. Elle a quatre ans. C’est ma mère qui la garde, à Skingrad. La dernière fois que je suis rentrée, la petite a demandé qui j’étais. »
        </p>
        <p>
          Elle tape sur sa sacoche. « J’ai une lettre à livrer là-bas demain soir. Si elle arrive à l’heure, ils me donnent un poste en ville et je ne repars plus. Ils ont promis. »
        </p>
        <p>
          Prenez votre temps, c’est important. Demain, les joueurs devront décider si Livia vit ou si elle meurt, et il faut qu’ils l’aiment bien. Elle perd, elle triche mal, elle demande à chacun d’où il vient.
        </p>
        <p>
          Quand vous sentez que les joueurs se sont attachés à elle, un grand coup sourd monte du sol. Sur la table, tous les verres glissent du même côté.
        </p>

        <BookHeading>Le géant au-dessus du pont</BookHeading>
        <p>Tout le monde se lève et court dehors, Livia aussi. Lisez ce texte.</p>
        <ALire>
          <p>
            La pluie s’est arrêtée et il y a de la brume partout. Sur le pont, une famille avance vers vous avec sa charrette. Le sol tremble encore une fois et la charrette saute sur les pierres.
          </p>
          <p>
            Dans le fleuve, juste à côté du pont, il y a une masse de métal grande comme une maison. C’est un pied. Vous levez la tête. Très haut, la brume s’ouvre et vous voyez un genou, gros comme un clocher. L’eau du fleuve coule entre ses plaques.
          </p>
          <p>
            Le genou commence à se plier. Au même moment, à l’ouest, les nuages s’écartent et un croissant de lune rouge apparaît. Le genou s’arrête. Livia vous serre le bras. Puis un nuage repasse devant la lune, et le genou recommence à se plier.
          </p>
        </ALire>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="pont" />
        <p>
          Les joueurs viennent de voir ce qui arrête le géant : c’est la lune. Ne le leur faites pas remarquer. Ils chercheront la réponse au bastion, et vous pourrez leur relire ce passage à ce moment-là.
        </p>
        <Choix
          options={[
            {
              quoi: 'Rester devant l’auberge',
              suite: 'La brume se referme sur le géant et on ne voit plus rien à trois pas. Quand elle se lèvera, il sera parti.'
            },
            {
              quoi: 'Courir aider la famille sur le pont',
              suite: 'C’est l’idée la plus naturelle, et Livia l’a en même temps. Ne demandez pas de jet. Le personnage s’élance, la brume l’avale, et vous vous arrêtez là. Vous raconterez la suite dans un instant, à part.'
            },
            {
              quoi: 'S’approcher du géant',
              test: 'Sang-froid DD 15 à chaque tour',
              suite: 'Le personnage arrive tout près du pied. Il sent le froid du métal et il entend l’eau tomber de très haut. Puis la brume se referme et il n’y a plus rien.',
              rate: 'le personnage passe pendant un moment dans une autre version de la nuit. Ses compagnons ne le voient plus et ne l’entendent plus. Il revient quand l’un d’eux l’appelle par son nom.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'La flèche ou le sort part droit sur lui et ne traverse que de la brume. Le géant est déjà un peu plus loin. Rien ne peut le blesser, c’est pour ça que vous ne trouverez pas ses chiffres dans ce chapitre.'
            }
          ]}
        />

        <BookHeading>Deux groupes et deux nuits</BookHeading>
        <p>
          Arrêtez la scène ici et séparez vos joueurs en deux groupes. Emmenez chaque groupe dans une autre pièce et racontez-lui la fin de sa nuit. Les deux histoires sont différentes, mais ne le dites à personne. Ils vont s’en rendre compte tout seuls.
        </p>
        <p>
          Au premier groupe, racontez la nuit du fleuve.
        </p>
        <ALire>
          <p>
            Le pont se fend et la famille est coincée au milieu. Livia sort une lettre de sa sacoche et la fourre dans la main de l’un de vous. « Gardez-moi ça au sec, je reviens. » Elle court sur le pont et ramène les deux enfants sous ses bras. Puis elle retourne chercher la mère.
          </p>
          <p>
            La mère a le temps de passer. Le pont s’écroule juste derrière elle, et Livia est encore dessus. Vous longez la rive avec des lanternes jusqu’au matin. Vous ne retrouvez qu’une botte.
          </p>
        </ALire>
        <p>
          Choisissez qui a reçu la lettre et dites-lui de la noter sur sa fiche. Au deuxième groupe, racontez la nuit des cartes.
        </p>
        <ALire>
          <p>
            Le pont s’écroule tout de suite, mais la famille a eu le temps de reculer. De l’autre rive, elle vous fait signe avec une lanterne. Tout le monde va bien.
          </p>
          <p>
            Vous rentrez vous sécher près du feu, et Livia redistribue les cartes. Elle perd jusqu’à l’aube.
          </p>
        </ALire>
        <p>
          Si un personnage avait couru vers le pont, ajoutez-le dans l’histoire de son groupe. La nuit du fleuve, il a porté un des enfants pendant que Livia prenait l’autre. La nuit des cartes, c’est lui qui a crié à la famille de reculer. La fin ne change pas.
        </p>
      </BookSection>

      <BookSection title="Le petit déjeuner où Livia revient">
        <p>
          Réunissez toute la table. C’est le matin, et les personnages prennent leur petit déjeuner dans la salle de l’auberge. Demandez-leur de quoi ils parlent, puis taisez-vous. Très vite, les uns vont dire que Livia est morte, et les autres qu’elle est montée se coucher.
        </p>
        <p>
          Laissez-les se disputer deux minutes. S’ils vont chercher des preuves, ils en trouvent pour les deux nuits. La mère et ses enfants dorment à l’étage, et on les voit aussi sur l’autre rive, en train de réparer leur charrette. Demandez ensuite à celui qui avait reçu la lettre de regarder dans sa poche. Elle est là, et le papier est encore mouillé.
        </p>
        <p>
          À ce moment-là, l’escalier grince et Livia descend en bâillant. « Qui a pris ma lettre ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »
        </p>
        <p>
          C’est un choc pour tout le monde. Chaque personnage fait un jet de Sang-froid DD 13. S’il le rate, il se met à trembler et il a -2 à tous ses jets. Ça s’arrête quand un compagnon le calme en lui rappelant un souvenir qu’ils ont en commun, comme leur évasion de prison au tout début de la campagne. Redemandez ce jet chaque fois que les personnages vivent une distorsion.
        </p>
        <p>
          Montrez ensuite que les deux nuits ne peuvent pas exister ensemble. Livia tend la main vers la lettre, et l’encre s’efface. Elle recule, et les mots reviennent. Si quelqu’un lit la lettre à voix haute, c’est Livia qui commence à s’effacer. On voit la rampe de l’escalier à travers son épaule.
        </p>
        <p>
          Elle regarde ses mains et elle comprend. « Je suis tombée dans l’eau, c’est ça ? » Elle s’assoit. « Je ne me rappelle pas l’eau. Je me rappelle les cartes. Dites-moi que c’était les cartes. »
        </p>

        <BookHeading>Choisir quelle nuit est la vraie</BookHeading>
        <p>
          Expliquez maintenant la règle aux joueurs, sans rien cacher. Les deux nuits ont eu lieu, mais le monde ne va en garder qu’une. Il gardera celle que tous les personnages raconteront ensemble, à voix haute. Dans la première, Livia est morte et sa lettre existe. Dans la deuxième, Livia est vivante et sa lettre n’existe plus.
        </p>
        <p>
          La lettre est précieuse. C’est le rapport d’un éclaireur de la Légion, et il y a noté quelles routes l’armée du Thalmor va fouiller. Livia ne l’a jamais ouverte. Dites aux joueurs ce qu’elle contient avant qu’ils choisissent.
        </p>
        <Choix
          titre="Quelle nuit racontent-ils ?"
          options={[
            {
              quoi: 'Raconter la nuit du fleuve',
              prix: 'Livia disparaît',
              suite: 'La chaise de Livia est vide. L’aubergiste enlève l’assiette de trop et dit que c’est bien triste, cette petite du courrier qui s’est noyée. Il l’a cherchée toute la nuit avec eux, il s’en souvient. Les personnages gardent la lettre. Comme ils savent où l’armée va chercher, ils peuvent laisser de fausses traces sur ces routes. Ajoutez une neuvième case à l’horloge.'
            },
            {
              quoi: 'Raconter la nuit des cartes',
              prix: 'La lettre s’efface',
              suite: 'La feuille devient blanche. Livia est vivante, et elle rit et pleure en même temps. Elle s’arrête à Skingrad pour embrasser sa fille, puis elle rejoint le groupe au bastion. Penser à elle donne du courage : une fois par scénario, un personnage qui rate un jet de Sang-froid face à une distorsion peut le relancer.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs veulent garder Livia et la lettre">
          <p>
            Ils vont sûrement essayer de recopier la lettre, ou de l’apprendre par cœur. Ça ne marche pas. Si la lettre n’a jamais existé, la copie s’efface avec elle, et personne ne se rappelle ce qu’il a lu. Ils ne peuvent pas non plus inventer une troisième nuit où tout finit bien. Le monde ne garde que ce que quelqu’un a vraiment vécu.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe choisit le fleuve et va voir Junia">
          <p>
            Junia, c’est la fille de Livia. Sa grand-mère ouvre la porte avec la petite sur le bras. Elle a mis un couvert de plus pour ce soir. Personne ne l’a encore prévenue, et elle demande aux personnages s’ils ont croisé sa fille sur la route.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs n’arrivent pas à se mettre d’accord">
          <p>
            À midi, le monde choisit tout seul. La lettre s’efface dans tous les cas, et vous lancez un dé pour savoir ce que devient Livia.
          </p>
          <p>
            Si le résultat est pair, elle disparaît au milieu d’une phrase, et tout le monde se souvient de l’avoir vue se noyer. S’il est impair, elle reste en vie, mais elle se souvient de s’être noyée. Elle rentre chez elle sans se retourner et ne rejoint pas le bastion. Le groupe ne gagne donc ni la neuvième case ni la possibilité de relancer un jet.
          </p>
        </Autrement>
        <p>
          Retenez bien cette scène. Les personnages viennent de choisir, tous ensemble, laquelle de deux histoires devient vraie. La machine cachée sur Masser fait exactement la même chose, pour le monde entier. On en reparlera à la fin du chapitre.
        </p>
      </BookSection>

      <BookSection title="Trois espions sur la route de Skingrad">
        <p>
          Skingrad est une ville entourée de vignes, à une journée de l’auberge. Après, il reste encore quatre jours de route jusqu’au bastion.
        </p>
        <p>
          Depuis ce matin, trois personnes suivent le groupe en se relayant : un colporteur, une nonne et un garçon d’écurie. Ils sont payés par l’<Pnj slug="agent-vaelor">espion Vaelor</Pnj>, un Haut-Elfe qui travaille pour le Thalmor. Il court après les personnages depuis l’acte II, et il voudrait savoir où se cache leur chantier.
        </p>
        <Autrement titre="Si Vaelor est mort à l’acte II">
          <p>
            Le Thalmor a envoyé un autre espion, qui a repris son nom, son carnet et son travail. Il est aussi poli que le premier. Dans toute la suite de la campagne, c’est lui que vous jouez quand on parle de Vaelor.
          </p>
        </Autrement>
        <Choix
          titre="Est-ce que le groupe les remarque ?"
          options={[
            {
              quoi: 'Surveiller la route',
              test: 'Perception DD 13',
              suite: 'Le groupe s’aperçoit qu’il croise la même nonne pour la troisième fois. Il repère vite les deux autres, et il peut décider quoi faire d’eux. Si l’espionne Silene est son alliée depuis le scénario 8, elle lui avait décrit les gens de Vaelor, et il a +2 à ce jet.',
              rate: 'personne ne remarque rien. Les trois espions suivent le groupe jusqu’au bout. Vaelor sait maintenant où est le bastion, et vous cochez 1 case. Passez directement à l’arrivée au bastion.'
            }
          ]}
        />
        <Choix
          titre="Que faire des trois espions ?"
          options={[
            {
              quoi: 'Les semer dans les vignes',
              suite: 'Les vignes sont hautes, et les vendangeurs n’aiment pas les curieux. Le groupe disparaît entre les rangs, sans faire de jet.'
            },
            {
              quoi: 'Les emmener vers une fausse cachette',
              test: 'Discours ou Illusion DD 13',
              suite: 'Le groupe s’installe dans un vieux fort abandonné, et un personnage crie des ordres à des ouvriers qui n’existent pas. Les espions y croient et l’armée ira fouiller là-bas. Effacez une case.',
              rate: 'les espions n’y croient pas une seconde. Pour les perdre, il faut faire un détour de deux jours. Cochez 1 case.'
            },
            {
              quoi: 'Attraper le colporteur',
              suite: 'Les deux autres s’enfuient et on ne les reverra pas. Le colporteur vend des rubans, il avait besoin d’argent et il raconte tout ce qu’il sait. Il n’a jamais vu son patron. Il doit écrire où se trouve le groupe sur un petit papier, et le glisser ce soir dans le tronc à offrandes d’une chapelle de Skingrad. Quelqu’un viendra le prendre pendant la nuit. Si le colporteur est mort dans une bagarre, le papier est dans sa poche, avec le nom de la chapelle.'
            }
          ]}
        />
        <p>
          Si les joueurs connaissent la chapelle, ils ont deux idées possibles. Ils peuvent glisser un faux message dans le tronc. Vaelor le croira et il cherchera leur chantier dans le nord pendant des semaines. L’horloge ne change pas. Ils peuvent aussi se cacher dans la chapelle et attendre de voir qui vient. Dans ce cas, jouez la scène qui suit. Sinon, passez à l’arrivée au bastion.
        </p>

        <BookHeading>Un marché dans la chapelle</BookHeading>
        <p>
          La chapelle est petite et elle n’a qu’une porte. Deux rangées de bancs mènent à l’autel, et le tronc à offrandes est juste à côté. Sur les bords, derrière les colonnes, il fait assez noir pour s’asseoir sans être vu.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="chapelle" />
        <p>
          Au milieu de la nuit, Vaelor entre seul. Il est mince et très poli, et on le prendrait pour un fils de marchand. Il va jusqu’au tronc et il l’ouvre. C’est là qu’il aperçoit le groupe. Il ne sursaute pas. Il finit de compter les pièces des fidèles, il les remet à leur place, puis il s’assoit sur un banc.
        </p>
        <p>
          Il est venu chercher un papier, mais il a mieux à proposer.
        </p>
        <p>
          « Vous avez marché vite, je vous croyais encore à deux jours d’ici. Bon. Dites-moi où vous construisez votre navire, et moi, je vous dis quelles routes l’armée va fermer ce mois-ci. Il y en a deux, et je crois bien que vos chariots devaient en prendre une. »
        </p>
        <p>
          Il sourit. « Vous pouvez refuser, je ne me vexerai pas. Je finirai par trouver. Ce sera juste plus long. »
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
              suite: 'Vaelor s’enfuit dès le premier coup reçu, et il laisse tomber sa sacoche. Dedans, il y a un billet sans signature, d’une écriture qui penche à gauche : « J’ai la place. On m’emmène au chantier cette semaine, dans un chariot bâché. Je ne verrai pas la route. » Vaelor a donc un complice parmi les gens que Caeso vient d’engager. Au scénario 11, cet indice donnera +2 au premier jet pour repérer un sabotage.',
              rate: 'Vaelor les a vus venir, et ses deux soldats sont déjà à la porte. Il faut se battre. Vaelor s’enfuit quand même au premier coup reçu, et il laisse sa sacoche.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs bloquent la porte">
          <p>
            C’est la seule sortie, donc Vaelor est coincé et il se bat jusqu’au bout. Le groupe peut le tuer, ou l’assommer et le remettre aux gardes de la ville. Il ne dira rien, mais il a sa sacoche sur lui. Le Thalmor enverra un autre espion, qui reprendra son nom et son travail. Tout ce que le premier savait, le deuxième le sait aussi.
          </p>
        </Autrement>
        <RuleBox title="Vaelor ne dit pas tout à l’armée" label="Pour vous seul">
          <p>
            Écrivez dans vos notes si Vaelor sait où est le bastion. Il le sait si personne n’a remarqué ses trois espions, ou si le groupe le lui a dit. Dans tous les autres cas, il cherche encore.
          </p>
          <p>
            Même s’il l’apprend, il ne le dit pas aux généraux du Thalmor. Il leur indique seulement la bonne région. L’armée ne saura où aller que le jour où l’horloge sera pleine.
          </p>
          <p>
            Il obéit à son maître, l’archimage Vaelion, qui a une idée derrière la tête. Le groupe possède un petit cristal, et ce cristal est la clé de la machine de Masser. Il l’a fait chercher partout, sans réussir à le reprendre. Alors il préfère que le groupe le lui apporte là-haut, et il faut donc que leur navire parte. Il voudrait seulement qu’il parte trop vite, mal réparé, et qu’il ne puisse pas revenir.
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
          Quatre jours plus tard, le groupe arrive chez lui. Le bastion est la forteresse où se construit le navire. Les joueurs l’ont vue au scénario 8 et ils lui ont inventé un nom et des détails. Ressortez-les, ça leur fera plaisir.
        </p>
        <p>
          On entre par la porte du sud, dans une grande cour. La forge et l’écurie sont à gauche. La cuisine est à droite, avec les chambres au-dessus. Au fond, contre la falaise, il y a la salle commune, avec deux petites pièces à côté. Le sol de la cour est en partie fait de grands panneaux de bois, parce que le navire est juste en dessous, dans une cave immense qu’on appelle la cale.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="bastion" />
        <p>
          La dernière fois, tout était vide. Aujourd’hui, il y a des ouvriers partout, et des gens que les personnages n’ont jamais vus les saluent par leur nom.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> les attend à la porte avec une liste à la main. C’est le secrétaire de la légate Serena, une générale de l’Empire. Il s’est installé au bastion après la bataille d’Anvil, et il s’occupe de trouver les ouvriers et la nourriture. Il est impatient de leur montrer quelque chose.
        </p>
        <p>
          « Descendez voir ! Vous vous rappelez la vieille carcasse du lac Rumare, celle qui dormait dans un hangar de l’Empire ? » Il est tellement content qu’il en a oublié sa liste. « Eh bien, c’est votre navire. »
        </p>
        <p>
          On descend à la cale par un escalier, au fond de la salle commune. En bas, une vieille coque de métal est suspendue à des chaînes. Elle est trouée et couverte de vase sèche. Ce sont les Dwemers qui l’ont construite.
        </p>
        <p>
          Au scénario 6, le groupe avait trouvé les plans d’un navire volant dans une ruine dwemer, l’Airain creux. En les lisant, les artisans ont reconnu la carcasse que l’Empire gardait depuis deux siècles sans savoir ce que c’était. Il n’y a donc plus qu’à la réparer. Jusqu’ici, le navire n’était qu’un dessin. Laissez les joueurs en faire le tour.
        </p>
        <RuleBox title="La grosse pierre et le petit cristal" label="Pour s’y retrouver">
          <p>
            Le groupe a deux pierres bleues, et tout le monde les confond. Profitez de cette visite pour les ranger.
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
            Ce sont les deux compagnons de Cassian, le capitaine mercenaire que le groupe a rencontré au scénario 7. Au scénario 9, les joueurs ont pu leur offrir une place ici. Ils sont arrivés avec Caeso. Montrez-les en passant, à l’écurie, avec du foin dans les cheveux.
          </p>
        </Autrement>

        <BookHeading>Le savant qui les croit</BookHeading>
        <p>
          Caeso a engagé quelqu’un pour diriger le chantier. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est un grand savant maigre et mal rasé, avec des lunettes rayées. Il étudie les Mananautes, des explorateurs que l’Empire envoyait autrefois vers les lunes. Ça fait vingt ans que ses collègues se moquent de lui. Il a installé son bureau à l’étage, au-dessus de la salle commune, et il l’a déjà rempli de livres.
        </p>
        <p>
          Les personnages vont sûrement lui raconter ce qui s’est passé à l’auberge. Irius ne rit pas. Il va chercher deux vieux livres de comptes et les ouvre côte à côte sur la table.
        </p>
        <p>
          « Regardez. C’est un marchand de Sentinelle, il y a deux siècles. Même homme, même mois. Dans ce livre-ci, il est ruiné. Dans celui-là, il est riche et il marie sa fille. J’ai vérifié l’encre et le papier. Les deux sont vrais. »
        </p>
        <p>
          « Cette année-là, un géant de métal a marché là-bas. On l’appelait le Numidium. C’est son genou que vous avez vu. » Il enlève ses lunettes. « Vous n’êtes pas fous. Pardon, j’aurais dû commencer par ça. »
        </p>
        <p>
          Laissez les joueurs respirer, puis aidez-les à faire un lien. La toute première nuit de la campagne, dans leur prison de Fort Brisegrès, il y avait un dossier que le Thalmor voulait à tout prix. On y trouvait une liste d’achats : des centaines de morceaux de vieilles machines, livrés à Alinor. Les soldats du fort sont morts à cause de cette liste. Maintenant, on sait à quoi servaient ces morceaux. C’étaient ceux du géant.
        </p>
      </BookSection>

      <BookSection title="Trois témoins qui ont vu le géant">
        <p>
          Irius a une idée sur ce qui peut arrêter le Numidium, mais il veut en être sûr. En rentrant d’Anvil, Caeso a recueilli sur la route trois personnes qui ont vu le géant de près. Irius demande au groupe de les interroger à sa place. « Allez-y, vous. Moi, je leur ferais dire ce que j’ai envie d’entendre. »
        </p>
        <p>
          Les joueurs vont donc mener une petite enquête. Les trois témoins ont vu la même chose sans s’en rendre compte : quand la lune rouge est dans le ciel, le géant ne bouge plus.
        </p>
        <p>
          Deux des témoins, un vieux guetteur et une soldate, attendent dans deux petites pièces à côté de la salle commune. Le mur qui les sépare est très mince, et chacun entend ce qui se dit chez l’autre. Le troisième se chauffe devant la cheminée de la salle commune.
        </p>
        <Plan id="act-iii/the-rumor-of-walk-brass" cle="salle" />
        <p>
          Le guetteur et la soldate ont encore peur. Pour qu’ils racontent tout, il faut les mettre en confiance. Faites faire ce jet une fois pour chacun, avant de lire ce qu’ils racontent.
        </p>
        <Choix
          titre="Avec le guetteur et avec la soldate"
          options={[
            {
              quoi: 'Les aider à raconter leur histoire',
              test: 'Discours ou Guérison DD 12',
              suite: 'Le témoin raconte tout, y compris ce que faisait la lune.',
              rate: 'le témoin commence son histoire, puis il fond en larmes. Arrêtez de lire juste avant le passage où il parle de la lune. Il n’en dira pas plus aujourd’hui, mais les autres témoins suffisent pour trouver.'
            }
          ]}
        />

        <BookHeading>Le vieux guetteur</BookHeading>
        <p>
          C’est un vieil homme qui tourne son bonnet entre ses mains. Pendant quarante ans, il a surveillé la mer du haut d’une tour, sur la côte. Le soir où le groupe était à l’auberge, il a vu le géant lui aussi, à la même heure, debout dans la mer à plusieurs jours de marche de là.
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
          Elle a aussi quelque chose à avouer. Après ça, elle s’est enfuie au lieu de rejoindre l’armée, et la Légion punit durement les déserteurs. « Ne dites rien à monsieur Caeso. S’il vous plaît. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder son secret',
              suite: 'La soldate change de nom et reste au bastion, où elle épluche les légumes à la cuisine. La légate Serena finira par l’apprendre. Elle en parlera au groupe au scénario 15.'
            },
            {
              quoi: 'La dénoncer à Caeso',
              suite: 'Deux soldats viennent la chercher. De l’autre côté du mur, le vieux guetteur a tout entendu, et lui aussi a abandonné son poste. S’il n’a pas encore parlé, il ne dira plus un mot.'
            }
          ]}
        />

        <BookHeading>Ra’zzir et sa prière</BookHeading>
        <p>
          Les personnages connaissent le troisième témoin. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est un marchand qui voyage avec sa caravane, et ils l’ont rencontré au village de Puits-Maigre, à l’acte I. C’est un Khajiit, un homme-chat. Les Khajiits parlent souvent d’eux-mêmes par leur prénom, et ils prient les deux lunes.
        </p>
        <p>
          Lui n’a pas besoin qu’on le rassure. Il raconte son histoire à qui veut l’entendre, sans faire de jet. Un soir, il faisait sa prière à genoux au bord d’une plaine, et le géant était debout devant lui.
        </p>
        <p>
          « Ra’zzir avait très envie de courir. Mais une prière commencée, on la finit. Quand il était petit et qu’il s’arrêtait au milieu, sa mère lui tirait les oreilles. Alors Ra’zzir a prié longtemps, et le géant n’a pas bougé. Et puis Masser s’est couchée derrière la montagne. » Il pose sa tasse. « Et le géant a reposé son pied. »
        </p>
        <Autrement titre="Si Ra’zzir ne peut pas être là">
          <p>
            Sa nièce Zahrasha, ou un autre marchand de la caravane, a vécu la même chose. Changez seulement le nom dans la réplique.
          </p>
        </Autrement>
        <Autrement titre="Si Ra’zzir a perdu une caisse au scénario 5">
          <p>
            Il n’a pas oublié. Avant de parler du géant, il rappelle au groupe combien elle valait.
          </p>
        </Autrement>

        <BookHeading>Laissez les joueurs trouver</BookHeading>
        <p>
          La réponse est donc celle-ci : le géant se fige quand on voit Masser, et il repart quand elle se couche ou quand un nuage la cache. Laissez les joueurs comparer les trois histoires avec ce qu’ils ont vu devant l’auberge. S’ils veulent réentendre la description du géant sur le pont, relisez-la-leur.
        </p>
        <p>
          Surtout, ne donnez pas la réponse. L’un d’eux finira par la dire tout haut, et ce sera le meilleur moment de la soirée.
        </p>
        <Autrement titre="Si personne ne trouve">
          <p>
            Irius finit par donner son idée lui-même. Mais il ne veut pas envoyer des gens sur la lune sans être sûr de lui, et il passe deux jours à vérifier ses dates. Cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Irius explique ce qu’il faut faire">
        <p>
          Quand le groupe a la réponse, il remonte dans le bureau d’Irius. « La lune, dit-il tout bas. C’est ce que je pensais. » Pour leur expliquer, il prend un bout de ficelle et attache son encrier au pied de la lampe.
        </p>
        <p>
          « L’encrier, c’est notre monde. La lampe, ce sont les lunes. Elles le tiennent en laisse, elles l’obligent à n’avoir qu’une seule histoire. Votre géant, il en a plusieurs. » Il tire sur la ficelle. « Alors, quand la grande lune le voit, elle tire. Et il ne peut plus bouger. »
        </p>
        <p>
          Il ouvre son almanach pour vérifier une date, et il ne dit plus rien pendant un moment. « Dans trois semaines, c’est la nouvelle lune. On ne verra plus Masser pendant trois jours. »
        </p>
        <p>
          Les joueurs comprennent tout de suite le problème. Pendant ces trois jours, plus rien n’arrêtera le géant.
        </p>

        <BookHeading>La machine qui dort sur Masser</BookHeading>
        <p>
          Le groupe voulait déjà aller sur Masser. Il sait que le Thalmor y cherche quelque chose et il veut y être avant lui, mais il ne sait pas ce qu’il y a là-haut. Irius, lui, en a une idée. Il ferme la porte de son bureau et sort d’une caisse un carnet tout moisi. C’est le journal de bord d’un Mananaute, un de ces explorateurs qui sont allés sur la lune.
        </p>
        <p>
          « Ils ont trouvé une machine. Plus vieille que les Dwemers. Plus vieille que tout. » Il montre la ficelle, qui est restée sur la table. « C’est elle qui tire là-dessus. Pour l’instant, elle dort. Si on la réveille, elle tiendra le géant même les nuits sans lune. Il tombera peut-être même en morceaux. »
        </p>
        <p>
          Dans le carnet, cette machine s’appelle la Clé du Treillis. À la table, dites plutôt « la machine ». Il y a déjà une clé dans l’histoire, c’est le petit cristal, et les joueurs s’y perdraient.
        </p>
        <p>
          Justement, Irius demande à voir ce cristal dans son coffret de plomb, et il le compare avec un dessin du carnet. C’est bien lui. Le petit cristal sert à réveiller la machine de Masser.
        </p>

        <BookHeading>Une page manque dans le carnet</BookHeading>
        <p>
          Irius a une dernière chose à dire, et il en a un peu honte. Il manque une page.
        </p>
        <p>
          « La page d’avant s’arrête sur “quant au prix”. Donc cette machine coûte quelque chose à celui qui s’en sert, et je ne sais pas quoi. Je voulais vous le dire avant que vous disiez oui. » Il passe le doigt sur le bord du papier. « La déchirure est récente. Aux archives, il y a quelqu’un qui emprunte les mêmes livres que moi, toujours une semaine avant. »
        </p>
        <p>
          Ce quelqu’un, c’est l’archimage Vaelion. Les joueurs peuvent le deviner, mais personne au bastion ne pourra le prouver. Ils découvriront le prix sur la lune.
        </p>

        <BookHeading>Où se poser sur la lune</BookHeading>
        <p>
          Avec le carnet, on peut calculer où se trouve la machine. Irius a essayé trois fois et il a trouvé trois endroits différents, assez proches les uns des autres. Il aimerait bien que quelqu’un vérifie avec lui.
        </p>
        <p>
          Pour ça, on compare ses calculs avec la route de la lune. Elle est gravée sur une tablette dwemer que le groupe a trouvée à l’Airain creux, au scénario 6. Une copie de la tablette marche aussi. Si le groupe n’a ni la tablette ni une copie, ou si un coin de la tablette est cassé, c’est plus difficile et le DD monte à 16.
        </p>
        <p>
          Si un personnage veut l’aider, lancez le dé à sa place et ne montrez pas le résultat. Sinon, le joueur saurait tout de suite s’il s’est trompé.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer la nuit à vérifier avec lui',
              test: 'Savoir DD 14',
              suite: 'On sait exactement où se poser. Au scénario 12, le pilote aura +2 à son premier jet. Si le conseiller Daro est un allié du groupe, il a envoyé de vieilles cartes, et elles donnent +2 à ce jet de Savoir.',
              rate: 'il reste une petite erreur, même si le jet est raté d’un seul point. Dites que tout a l’air juste et notez-le pour vous. Le navire se posera loin de la machine. Au scénario 13, où l’on compte l’air qui reste, le groupe commencera avec 5 d’air au lieu de 6.'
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
          C’est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> qui dirige la réunion. Elle commande la Légion dans la région, elle a l’habitude de donner des ordres, et personne ne lui a rien demandé. Si le groupe n’a pas d’accord avec elle, elle n’est pas venue. Son secrétaire Caeso lit une lettre d’elle et parle à sa place.
        </p>
        <p>
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj>, un homme puissant de la capitale, a seulement écrit. Il a peur des émeutes et il voudrait qu’on cache au peuple l’existence du géant. Quelqu’un pose une chope sur sa lettre et on passe à la suite.
        </p>

        <BookHeading>Faut-il vraiment aller sur la lune</BookHeading>
        <p>
          Serena est une militaire et elle cherche d’abord une solution militaire. Jouez cette discussion entre Irius et elle. Elle répond à toutes les questions que vos joueurs pourraient se poser.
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
          Il faut donc partir avant la nouvelle lune. D’après un journal dwemer que le groupe a rapporté de l’Airain creux, la route de Masser s’ouvre un seul soir par mois, quand la petite lune passe devant la grande. Le prochain soir tombe dans un peu moins de trois semaines, deux jours avant la nouvelle lune. Le mois suivant, il n’y aura plus rien à sauver. La date du départ est donc fixée, et on ne peut pas la changer.
        </p>
        <p>
          Serena regarde les personnages, puis Irius. « D’accord. Et pourquoi eux ? »
        </p>
        <p>
          Taisez-vous et regardez vos joueurs. Faites un tour de table et laissez chacun répondre pour son personnage. Vous savez tous qu’ils vont y aller, sinon la campagne s’arrête. Cette scène sert à entendre pourquoi.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre les alliés de les laisser partir',
              test: 'Discours DD 14',
              suite: 'Tous les alliés restent, et ils reconnaissent que le navire appartient aux personnages.',
              rate: 'un allié menace de partir avec ses ouvriers. Il reste si le groupe lui promet de faire ce qu’il veut de la machine (voir « Ce que chaque allié veut faire de la machine », un peu plus bas). Si le groupe refuse, l’allié s’en va et vous cochez 1 case.'
            },
            {
              quoi: 'Envoyer la flotte de Serena attaquer Alinor',
              prix: 'Des centaines de marins',
              suite: 'Serena est d’accord, puisque l’idée vient d’elle. Si elle n’est pas là, Caeso lui envoie un cavalier. Avant que les joueurs décident, dites-leur que ces marins ne reviendront pas. En échange, l’armée ennemie rentrera défendre sa capitale, et personne ne tirera sur le navire au départ. Il faut du temps pour préparer la flotte, alors cochez des cases jusqu’à ce qu’il y en ait deux. S’il y en avait déjà deux, des artisans du bastion partent avec la flotte. Il manquera des bras, et le navire aura une avarie au scénario 11.'
            }
          ]}
        />
        <Autrement titre="Si l’allié qui s’en va est celui qui prête le bastion">
          <p>
            Il laisse les murs au groupe, mais ses ouvriers font leurs bagages. Ne cochez pas la case ce soir. Vous la cocherez au début du scénario 11.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs refusent d’aller sur la lune">
          <p>
            Serena envoie ses troupes contre le géant. Deux jours plus tard, un cavalier vient raconter la bataille. Les soldats ont chargé dans la brume toute la matinée sans rien toucher. La moitié d’entre eux jurent qu’ils sont morts écrasés, et pourtant ils sont là pour le dire. Cochez une case et reprenez le conseil.
          </p>
          <p>
            S’ils refusent encore, prévenez-les que la campagne va s’arrêter là, puis respectez leur choix. La nouvelle lune arrive et plus rien n’arrête le géant. Allez au scénario 15, à la fin qui s’appelle « L’aube sans réponse ».
          </p>
        </Autrement>

        <BookHeading>Que faire de la machine après la victoire</BookHeading>
        <p>
          Pendant que les autres parlent, Irius réfléchit tout haut. « À l’auberge, vous avez choisi laquelle des deux nuits resterait. Cette machine fait pareil, en plus grand. Alors, celui qui s’en sert pourrait choisir pour tout le monde. » Il lève la tête. Plus personne ne mange.
        </p>
        <p>
          Avec cette machine, on pourrait changer l’histoire du monde. Chaque allié a tout de suite un avis sur ce qu’il faudra en faire une fois le géant arrêté. Faites parler ceux qui sont là. Les absents donneront leur avis plus tard.
        </p>
        <RuleBox title="Ce que chaque allié veut faire de la machine" label="Pour le MJ">
          <p>
            <strong>La légate Serena</strong> veut la détruire. Elle ne voit pas à qui on pourrait confier une chose pareille. Si elle est absente, Caeso le dit pour elle.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong> est une savante du Synode, une grande assemblée de mages. Elle veut garder la machine intacte pour l’étudier.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> est une espionne du Collège des Murmures, l’assemblée de mages rivale. Elle veut qu’on détruise la machine et que personne n’en rapporte les plans.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong> représente une grande famille d’Elfes noirs. La machine ne l’intéresse pas beaucoup. Il voudrait les restes du géant pour son pays, Morrowind.
          </p>
        </RuleBox>
        <p>
          Le groupe peut dire oui à l’un d’eux, dire oui à tout le monde, ou répondre qu’il décidera seul. Écrivez ses mots exacts. Au dernier scénario, on les lui rappellera.
        </p>

        <BookHeading>Calara propose une trêve à Silene</BookHeading>
        <p>
          Ces deux femmes se détestent, parce que leurs deux assemblées de mages sont rivales. Au scénario 8, Calara menaçait même de partir si elle croisait un mage des Murmures. Mais elle vient d’apprendre ce que fait le géant, et elle est toute pâle.
        </p>
        <p>
          « Je propose une trêve à Silene, le temps du voyage. Je ne lui demande pas de m’aimer. »
        </p>
        <p>
          Silene accepte. Si Calara n’est pas là, elle a écrit la même chose et Caeso lit sa lettre. À partir du scénario 11, elles travailleront toutes les deux au bastion.
        </p>

        <BookHeading>Les alliés réclament ce qu’on leur a promis</BookHeading>
        <p>
          Avant de se lever, certains alliés rappellent au groupe les promesses du scénario 8. Regardez vos notes et ne jouez que ce qui concerne votre table.
        </p>
        <Autrement titre="Si Serena attend un rapport par semaine">
          <p>
            Caeso demande celui de cette semaine. Un joueur doit le dicter en trois phrases. S’il cache quelque chose à la légate, ou s’il refuse, notez-le. Elle s’en souviendra au scénario 15.
          </p>
        </Autrement>
        <Autrement titre="Si Vedran a reçu un journal incomplet">
          <p>
            Vedran voulait une copie du journal dwemer trouvé à l’Airain creux, et le groupe a retiré des pages avant de la lui donner. Il a compté, et il demande devant tout le monde où elles sont passées. Si le groupe les lui donne, on n’en parle plus. Sinon, il rompt l’accord et repart avec ses savants. Cochez une case.
          </p>
        </Autrement>
        <Autrement titre="Si un allié a aidé le groupe contre un service">
          <p>
            Il réclame ce service ce soir. Il a par exemple un neveu à faire embaucher, ou il veut voir le petit cristal. Si le groupe refuse, l’allié s’en va et vous cochez une case.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une lettre de menace">
        <p>
          Pendant qu’on range les bancs, Irius apporte une lettre qui vient d’être trouvée. Elle est signée Vaelor, l’espion du Thalmor qui suit le groupe depuis l’acte II. Il n’y a qu’une ligne : « Votre prochain voyage sera plus court que vous ne l’espérez. »
        </p>
        <p>
          Vaelor veut leur faire peur, parce que des gens qui ont peur travaillent mal. La façon dont la lettre est arrivée change selon ce qu’il sait. Regardez dans vos notes s’il a appris où est le bastion, et jouez la bonne version.
        </p>

        <BookHeading>Si Vaelor sait où est le bastion</BookHeading>
        <p>
          Irius a trouvé l’enveloppe dans son bureau, posée sur ses calculs. Il avait pourtant fermé la porte à clé, et la serrure n’est pas abîmée. Quelqu’un du bastion a donc un double de la clé.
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
              suite: 'Les hommes de Vaelor restent dans les collines et notent chaque départ. Au scénario 11, le groupe devra aller au Marais noir, et deux soldats le suivront jusque là-bas.'
            }
          ]}
        />

        <BookHeading>Si Vaelor cherche encore le bastion</BookHeading>
        <p>
          La lettre est arrivée à la capitale, et le courrier de Caeso l’a apportée avec le reste. Elle est adressée au faux nom que le groupe utilise en voyage. Les personnages croyaient que personne ne le connaissait. Vaelor sait donc comment leur écrire, mais il ne sait pas où ils dorment. Il n’y a rien à décider, c’est juste inquiétant.
        </p>

        <BookHeading>Un nouveau venu trop serviable</BookHeading>
        <p>
          Montrez encore quelqu’un, dans les deux cas. Quand le groupe traverse la cour, un homme bien coiffé s’arrête devant une caisse. Il sort sa plume, corrige une faute sur l’étiquette, puis il tient la porte aux personnages avec un sourire. N’en dites pas plus. Si on vous demande qui c’est, répondez que c’est un nouveau.
        </p>
        <RuleBox title="Qui est cet homme" label="Pour vous seul">
          <p>
            Il s’appelle Lucan Meroval et il travaille pour Vaelor. C’est le traître du chantier, et les joueurs devront le démasquer au scénario 11. Caeso l’a engagé à la capitale, avant de partir pour Anvil, pour contrôler les pièces du navire. Il est arrivé cette semaine dans un chariot bâché, sans voir la route. C’est pour ça qu’il n’a pas pu dire à Vaelor où est le bastion.
          </p>
          <p>
            Certains joueurs vont peut-être sursauter. Au scénario 8, ils ont pu interroger Tullus, un greffier du palais qui vendait des noms à un inconnu. Tullus racontait que cet inconnu lui rendait ses feuilles avec les fautes corrigées. L’inconnu, c’était Lucan. Si un joueur fait le lien, laissez-le se méfier.
          </p>
          <p>
            Ils voudront peut-être l’accuser dès ce soir. Ses papiers sont en règle, et il écrit devant eux d’une belle écriture droite. Caeso a besoin de lui et refuse de l’enfermer sans preuve. Ils le surveilleront au scénario 11.
          </p>
          <p>
            Si la lettre était dans le bureau d’Irius, c’est Lucan qui l’a posée. Il lit aussi le courrier de Caeso. Il ne sait pas, en revanche, ce qu’Irius raconte aux personnages de vive voix. Ça comptera au scénario 11, quand Irius leur parlera du Marais noir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La veillée dans la cale">
        <p>
          Gardez vingt minutes pour cette dernière scène. Les joueurs ont appris beaucoup de choses ce soir, et elle sert à tout remettre en ordre. Irius n’arrive pas à dormir. Il demande aux personnages de descendre avec lui voir le navire.
        </p>
        <ALire>
          <p>
            Les ouvriers sont montés dîner. Ils ont laissé une lampe au pied des échafaudages. La vieille coque est suspendue au-dessus de vous, longue comme une église. Quelqu’un a commencé à gratter la vase, et dessous, le métal a la couleur du miel.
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
          Laissez un joueur résumer l’histoire avec ses mots, et les autres compléter. Irius n’intervient que s’ils oublient quelque chose. Voici ce qu’il faut que tout le monde ait compris en partant.
        </p>
        <RuleBox title="Les questions que vos joueurs vont poser" label="Conseil">
          <p>
            <strong>C’est quoi, ce géant ?</strong> Une vieille machine de guerre dwemer. Le Thalmor l’a remontée et l’envoie écraser la capitale de l’Empire.
          </p>
          <p>
            <strong>Pourquoi on a vécu deux nuits ?</strong> Le géant est fait de morceaux de plusieurs histoires. Près de lui, on peut en vivre deux à la fois.
          </p>
          <p>
            <strong>Qu’est-ce qui l’arrête ?</strong> Il ne peut plus bouger quand on voit Masser, la grande lune rouge.
          </p>
          <p>
            <strong>Pourquoi aller là-haut ?</strong> Il y a une machine qui dort sur Masser. Si on la réveille, elle arrêtera le géant même quand on ne voit plus la lune.
          </p>
          <p>
            <strong>Pourquoi maintenant ?</strong> Dans trois semaines, on ne verra plus Masser pendant trois jours. Le géant marchera sans s’arrêter et le monde ne s’en remettra pas. La route de la lune s’ouvre un seul soir, deux jours avant.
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
            Les personnages ne se sont pas mis d’accord ce matin-là. Irius dit plutôt : « Vous avez essayé une fois, au petit déjeuner. Il faudra y arriver, là-haut. »
          </p>
        </Autrement>
        <p>
          Puis il sort une liste. Il manque trois pièces pour que le navire vole et garde son air, et elles se trouvent dans trois endroits dangereux. Le premier est un dépôt de l’Empire, et Caeso écrit ce soir au gardien. Irius ne veut pas parler des deux autres ici, n’importe qui pourrait entendre. Il le fera au scénario 11.
        </p>
        <p>
          Terminez avec la lune. Pendant qu’on discute, elle descend derrière le mur de la cour. Sa lumière rouge remonte lentement le long de la coque, touche les chaînes et disparaît. Il ne reste que la lampe.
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
          Notez ensuite combien de cases sont cochées sur l’horloge. Il y en a deux au maximum. Puis cochez ce qui s’est passé à votre table.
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
