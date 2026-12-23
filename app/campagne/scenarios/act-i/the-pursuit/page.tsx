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

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de s’évader d’une prison de montagne, Fort Brisegrès. Des soldats hauts-elfes ont attaqué le fort cette nuit et ils ont l’ordre de ne laisser aucun témoin. Ils descendent maintenant la montagne pour rattraper les évadés.
        </p>
        <p>
          Il reste quatre heures de nuit. En bas, il y a la frontière d’un autre pays, Lenclume, où les Hauts-Elfes sont détestés. Les soldats peuvent s’y glisser dans le noir, mais ils devront faire demi-tour au lever du soleil. Le groupe doit donc leur échapper jusqu’au matin. Ensuite, il pourra marcher tranquillement jusqu’à Puits-Maigre, le premier village de l’autre côté.
        </p>
        <p>
          En chemin, les personnages vont trouver Fenn, un soldat de dix-sept ans qui s’est enfui du fort et qui s’est démis la cheville. S’ils s’arrêtent pour l’aider, ils risquent de perdre du temps. S’ils le laissent là, les soldats le trouveront.
        </p>
        <p>
          Si la fuite tourne mal, la campagne ne s’arrête pas. Les personnages sont capturés, on leur reprend le dossier s’ils l’avaient, et ils s’évadent juste avant l’aube.
        </p>
      </BookSection>

      <BookSection title="Qui poursuit le groupe">
        <p>
          Les soldats obéissent à <Pnj slug="justiciar-larethil">Larethil</Pnj>, une Haute-Elfe très polie et très dangereuse. Elle est justicière du Thalmor, le parti qui gouverne les Hauts-Elfes. C’est elle qui commandait l’attaque du fort.
        </p>
        <p>
          Elle y cherchait trois feuilles rangées dans un étui en cuir, qu’on appelle « le dossier ». Elles prouvent que le Thalmor achète en secret de vieilles machines. Un prisonnier du fort, <Pnj slug="ammar-al-rihad">Ammar</Pnj>, les avait volées. Selon ce qui s’est passé au scénario 1, c’est le groupe qui a le dossier, ou c’est Larethil qui l’a repris.
        </p>
        <p>
          Dans les deux cas, elle veut attraper les évadés vivants. Elle doit savoir ce qu’ils ont lu et à qui ils en ont parlé. Après, elle les fera taire pour de bon.
        </p>

        <BookHeading>Pourquoi elle s’arrêtera au matin</BookHeading>
        <p>
          Les habitants de Lenclume, les Rougegardes, ont fait la guerre aux Hauts-Elfes pour les chasser de chez eux. Un soldat du Thalmor qui se promènerait là-bas en plein jour se ferait tuer. La nuit, Larethil veut bien prendre le risque, mais elle sera repartie avant que le premier berger se lève.
        </p>
        <p>
          Dites-le tôt aux joueurs, parce que ça change leur façon de jouer. Ils n’ont pas besoin de battre les soldats. Il leur suffit de tenir jusqu’au matin.
        </p>

        <BookHeading>Le chemin jusqu’au village</BookHeading>
        <p>
          Le groupe part du fort et descend toute la nuit vers l’ouest. Il arrive d’abord à la frontière, qui est marquée par une rangée de pierres peintes en rouge. Juste après, il traverse un grand champ de hautes herbes.
        </p>
        <p>
          Ensuite, une longue falaise lui barre la route. On ne peut la traverser à pied qu’à un seul endroit, un couloir étroit entre les rochers, qu’on appelle le goulet. De l’autre côté, il y a un creux dans le terrain où on peut attendre le jour à l’abri du vent. Le village est une petite heure plus bas.
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />
      </BookSection>

      <BookSection title="Avant de partir">
        <p>
          Reprenez ce que vous avez noté à la fin du scénario 1. Il vous faut trois choses : qui marche avec le groupe, qui lui en veut, et où est le dossier.
        </p>

        <BookHeading>Qui marche avec le groupe</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> est une contrebandière khajiite, donc une femme-chat, qui était dans la cellule d’en face. Elle parle d’elle en disant « S’rifa » au lieu de « je ». Pendant l’attaque, sa grille est tombée, et elle a proposé aux personnages d’ouvrir la leur s’ils l’emmenaient. S’ils ont accepté, elle est là. Sinon, elle est partie de son côté. Elle est passée des dizaines de fois dans ces collines avec sa marchandise sur le dos, alors elle peut les guider. Une seule fois dans la nuit, quand les joueurs le demandent, ses conseils donnent +2 à un jet.
        </p>
        <p>
          Ammar est là si les personnages l’ont sauvé dans la cour du fort. Il a deux côtes cassées et il ne peut pas marcher seul. Un personnage doit donc le soutenir, et ça le ralentit. Ammar ne veut pas qu’on le porte, et il s’excuse chaque fois qu’il trébuche.
        </p>
        <Autrement titre="Si le gardien Brolin ou le soldat Quintus sont sortis avec le groupe">
          <p>
            Brolin gardait les cachots du fort, et Quintus est le jeune soldat qui était coincé sous une poutre. Ils quittent le groupe tout de suite.
          </p>
          <p>
            Quintus a la jambe abîmée et sa famille habite dans la vallée, du côté de l’Empire. Brolin, lui, n’a aucune envie de passer la nuit à côté de S’rifa, parce que c’est lui qui l’a fait mettre en prison. Il propose donc de raccompagner Quintus. Les elfes cherchent vers l’ouest et ils ne les trouveront pas.
          </p>
        </Autrement>

        <BookHeading>Ce qui les ralentit</BookHeading>
        <p>
          Demandez aux joueurs si certains ont encore leurs fers de prisonnier aux poignets. Il faudrait dix minutes par personne pour les ouvrir, même à S’rifa avec son épingle, et les soldats arrivent. Elle le fera au matin, sauf si le groupe trouve une clé avant.
        </p>
        <p>
          Les fers donnent -2 aux jets d’Athlétisme, et soutenir Ammar aussi. Quand il faut courir tous ensemble, le groupe va à la vitesse du plus lent. Si un seul personnage est gêné, le jet se fait avec -2, même si c’est un autre qui lance le dé. Mais on ne retire jamais plus de 2, même s’ils sont plusieurs à être gênés.
        </p>

        <BookHeading>Les coups de sifflet</BookHeading>
        <p>
          Les elfes ne crient pas. Pour se parler de loin, ils donnent de petits coups de sifflet. Faites-les entendre dès le début, puis revenez-y toute la nuit, un peu plus près ou un peu plus loin selon ce qui se passe. Au bout d’une heure, vos joueurs tendront l’oreille tout seuls.
        </p>

        <RuleBox title="La Distance entre le groupe et les soldats" label="Règle">
          <p>
            La Distance est un chiffre de 0 à 5 qui montre l’avance du groupe sur les soldats. Plus elle est haute, mieux c’est. Écrivez-la en gros sur une feuille au milieu de la table, et changez-la devant tout le monde.
          </p>
          <p>
            <strong>Au départ,</strong> elle dépend de la sortie choisie à la fin du scénario 1. Elle vaut 2 si le groupe est passé par les remparts, et 3 s’il est passé par l’égout ou par la porte du nord. Ajoutez 1 si le capitaine Varo, qui commandait le fort, est devenu leur allié. Il a envoyé ses hommes chercher au mauvais endroit.
          </p>
          <p>
            <strong>Pour les jets,</strong> un seul personnage lance le dé au nom de tout le monde. Il y a une exception, le jet de groupe. Dans ce cas, chacun lance le dé, et ça marche si au moins la moitié des joueurs réussissent. Ceux à qui il manque 4 points ou moins comptent parmi ceux qui réussissent.
          </p>
          <p>
            <strong>S’il manque 4 points ou moins,</strong> le groupe s’en sort comme si c’était réussi, mais la Distance ne bouge pas. Ajoutez un petit ennui, comme une botte perdue dans la boue. S’il manque 5 points ou plus, appliquez ce qui est écrit après « Raté ».
          </p>
          <p>
            <strong>Avant le goulet,</strong> la Distance ne peut pas dépasser 4. Si elle devait monter plus haut, chacun regagne 1d6 de Santé à la place.
          </p>
          <p>
            <strong>À 0,</strong> les soldats rattrapent le groupe. Arrêtez ce que vous étiez en train de jouer et passez à « La patrouille rattrape le groupe ». Lisez cette scène avant la partie, parce qu’elle peut tomber n’importe quand.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois chemins pour descendre">
        <p>
          À la fin du scénario 1, le groupe était caché derrière les premiers rochers et des soldats sortaient du fort avec des torches. Il repart en courant. Un peu plus bas, il doit choisir par où descendre jusqu’à la frontière.
        </p>
        <ALire>
          <p>
            Vous dévalez la pente dans la boue et vous vous arrêtez quand vos côtes n’en peuvent plus. La pluie a cessé. Là-haut, le fort brûle encore et le bas des nuages est orange. Une longue ligne de torches descend vers vous.
          </p>
          <p>
            En bas, il fait presque noir. Sur la gauche, vous devinez une crête de pierre. Juste en dessous, au milieu, il y a une ravine pleine de ronces. À droite, une bande de sable clair part dans la nuit. C’est sans doute une rivière à sec.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Si S’rifa est là, elle s’accroupit et montre les chemins du doigt, l’un après l’autre. Elle a peur et elle voudrait qu’ils se décident vite.
        </p>
        <p>
          « La crête, on y va vite, mais on vous verra de partout. La ravine, personne ne vous voit, mais il y a des épines jusque-là. » Elle pose la main sur son ventre. « La rivière, c’est plat, c’est facile, mais ça fait tout le tour. Alors ? Vite, s’il vous plaît. S’rifa entend déjà les sifflets. »
        </p>
        <p>
          Si elle n’est pas là, expliquez vous-même les trois chemins aux joueurs.
        </p>
        <p>
          Si le groupe a volé la carte des collines dans le bureau du capitaine Varo, elle lui donne +2 à ce jet. Elle dit la même chose que S’rifa, donc les deux bonus ne s’ajoutent pas. Conseillez aux joueurs de garder celui de S’rifa pour plus tard.
        </p>
        <Choix
          titre="Un seul chemin à prendre"
          options={[
            {
              quoi: 'Courir sur la crête',
              test: 'Athlétisme DD 12',
              suite: 'Le groupe va vite et la Distance monte de 2. Mais les soldats ont aperçu des silhouettes sur le ciel. Ils chercheront mieux tout à l’heure, et il sera un peu plus dur de se cacher dans les hautes herbes.',
              rate: 'les soldats les voient, et une flèche touche le dernier de la file. Il reçoit 1d8 dégâts et la Distance baisse de 1. Là aussi, il sera plus dur de se cacher tout à l’heure.'
            },
            {
              quoi: 'Se glisser dans la ravine',
              test: 'Furtivité DD 12',
              suite: 'Personne ne les voit et la Distance monte de 1. En plus, la ravine passe au pied d’un rocher où Larethil s’est arrêtée pour parler à son espion. Les personnages entendent tout. Jouez tout de suite « Ce que Larethil dit à son espion », un peu plus bas dans la page.',
              rate: 'un morceau de talus s’écroule et un de leurs sacs reste accroché dans les épines. Les soldats le trouvent et la Distance baisse de 1.'
            },
            {
              quoi: 'Suivre la rivière à sec',
              test: 'Survie DD 10',
              prix: 'Plus de repos cette nuit',
              suite: 'On marche bien sur le sable et la Distance monte de 1. Mais le détour est long. Jusqu’à l’aube, le groupe n’aura plus le temps de souffler dix minutes après un combat pour récupérer.',
              rate: 'le groupe suit le mauvais bras de la rivière et arrive devant un mur de rocher. Il doit faire demi-tour et la Distance baisse de 1.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Les pierres rouges de la frontière">
        <p>
          Les trois chemins arrivent au même endroit, à mi-pente. À cent pas devant eux, les personnages voient une rangée de pierres rouges plantées dans l’herbe. C’est la frontière. De l’autre côté, ils seront en Lenclume.
        </p>
        <p>
          À ce moment-là, des cailloux roulent derrière eux. Quelqu’un a couru plus vite que les autres soldats et les a rattrapés.
        </p>
        <p>
          Ce qui arrive dépend du <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>. S’il n’est pas l’allié du groupe, jouez « Un caporal qui veut venger son ami ». S’il est leur allié, il a envoyé ses soldats ailleurs. Jouez alors « Deux éclaireurs entre les rochers ».
        </p>

        <BookHeading>Un caporal qui veut venger son ami</BookHeading>
        <p>
          Quatre soldats de l’Empire arrivent en glissant dans la boue. Ils travaillaient à la prison. Leur chef est le caporal Decius, et il est furieux.
        </p>
        <p>
          Pendant l’attaque, il a retrouvé son ami Marcus mort au pied de l’escalier des cachots, juste devant les cellules ouvertes. Ce sont les elfes qui l’ont tué. Mais Decius n’a rien vu, et il croit que ce sont les prisonniers.
        </p>
        <p>« Arrêtez-vous ! Revenez avec nous et on ne vous fera rien ! »</p>
        <p>« Ah bon ? » dit le plus jeune de ses soldats.</p>
        <p>
          « Tais-toi. » Decius se plie en deux, les mains sur les genoux, pour reprendre son souffle. « Marcus jouait aux dés avec moi hier soir. Il ne vous avait rien fait. Il vous descendait votre soupe ! »
        </p>
        <Choix
          options={[
            {
              quoi: 'Courir jusqu’aux pierres rouges',
              suite: 'C’est le choix le plus sûr. Ça marche sans jet, mais le groupe ne gagne pas d’avance et la Distance ne change pas. Un soldat de l’Empire n’a pas le droit d’entrer en Lenclume, donc Decius s’arrête à la frontière et les regarde partir. Puis il voit les torches des elfes et il remmène ses hommes.'
            },
            {
              quoi: 'Lui dire la vérité',
              test: 'Discours DD 12',
              suite: 'Decius a vu les éclairs bleus du mage elfe dans la cour du fort. Il se retourne vers les torches et il comprend qui a tué Marcus. Il remonte la pente avec ses hommes pour se battre contre les elfes. Ça les occupe un moment, et la Distance monte de 1. Tous ces soldats ne rentreront pas chez eux.',
              rate: 'il se met à hurler et les elfes l’entendent. La Distance baisse de 1. Le groupe s’enfuit de l’autre côté des pierres, où Decius n’a pas le droit de le suivre.'
            },
            {
              quoi: 'Se battre',
              prix: 'Distance -1',
              suite: 'Les quatre hommes sont épuisés et se rendent vite. Mais le bruit attire les elfes, et c’est pour ça que la Distance baisse.'
            }
          ]}
        />

        <BookHeading>Deux éclaireurs entre les rochers</BookHeading>
        <p>
          Deux soldats elfes sont partis devant les autres pour chercher des traces. Ils avancent entre les rochers et s’arrêtent souvent pour écouter. Ils n’ont pas encore vu le groupe.
        </p>
        <p>
          Prévenez les joueurs que ces deux-là ne s’arrêteront pas à la frontière. Si le groupe se met simplement à courir, ils l’entendent, ils sifflent pour appeler les autres, et la Distance baisse de 1.
        </p>
        <Choix
          options={[
            {
              quoi: 'Les envoyer ailleurs',
              test: 'Athlétisme, Furtivité ou Illusion DD 10',
              suite: 'Le groupe peut lancer une pierre au loin, bien se cacher, ou faire un bruit avec un sort. Les elfes s’éloignent et la Distance monte de 1.',
              rate: 'ils comprennent la ruse et ils sifflent pour appeler les autres. La Distance baisse de 1.'
            },
            {
              quoi: 'Leur tendre une embuscade',
              prix: 'Distance -1',
              suite: 'Le combat fait perdre du temps, mais le groupe récupère une cape elfique. Demain, le forgeron du village l’acceptera pour payer des armes. Si la Distance n’est plus que de 1, prévenez les joueurs avant qu’ils attaquent : elle tombera à 0, et le reste des soldats arrivera juste après.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Cachés dans les hautes herbes">
        <p>
          Il reste deux heures de nuit. Le groupe a passé les pierres rouges et il marche dans une herbe qui lui arrive à la taille. Larethil a passé la frontière, elle aussi. Elle a coupé sa troupe en deux, et les deux moitiés avancent l’une vers l’autre en fouillant chaque buisson. Les personnages sont au milieu.
        </p>
        <ALire>
          <p>
            Les sifflets se sont tus. Vous mettez un moment à vous en rendre compte. Puis vous voyez des torches à gauche, au bout de l’herbe, et d’autres torches à droite.
          </p>
          <p>
            Elles viennent lentement vers vous. De temps en temps, l’une d’elles se baisse, éclaire un buisson et se relève. Vous n’avez plus le temps de courir. Il ne vous reste que l’herbe. Elle est haute et elle est trempée.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          Demandez à chaque joueur où son personnage se couche, et contre qui il est serré. Dites-leur aussi franchement que ce serait une folie d’attaquer ici. Larethil a une dizaine de soldats autour d’elle. Si quelqu’un veut plutôt les attirer ailleurs, avec une pierre ou un sort, un joueur de son choix aura +2 au jet qui suit.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se coucher et ne plus bouger',
              test: 'Jet de groupe, Furtivité ou Survie DD 12 (DD 13 si le groupe est passé par la crête)',
              suite: 'Un soldat s’arrête si près qu’ils sentent la chaleur de sa torche. Il regarde l’herbe un moment, puis il repart. La Distance monte de 1.',
              rate: 'un éclaireur marche sur la main de quelqu’un. Le groupe a deux tours pour le mettre hors de combat. Si l’éclaireur est encore debout après ça, il donne l’alerte et la Distance baisse de 1.'
            },
            {
              quoi: 'Rester pour écouter Larethil jusqu’au bout',
              prix: 'Distance -1',
              suite: 'Larethil parle avec son espion à quelques pas de là. Les personnages la suivent en rampant et personne ne les voit, donc il n’y a pas de jet à faire. Mais ils perdent du temps. Si la Distance n’est plus que de 1, prévenez-les que la patrouille les rattrapera juste après. Jouez « Ce que Larethil dit à son espion », juste après. Comme il reste plus longtemps, le groupe l’entend aussi parler d’un mage puissant, Vaelion Sul. C’est son chef, et elle va devoir lui expliquer ce qui s’est passé. Elle n’a pas l’air pressée de le revoir.'
            }
          ]}
        />

        <BookHeading>Ce que Larethil dit à son espion</BookHeading>
        <p>
          Cette conversation annonce aux joueurs ce qui les attend au village. Ils l’entendent dans la ravine, au début de la nuit, ou bien ici, s’ils restent écouter.
        </p>
        <p>
          Larethil passe à quelques pas d’eux avec <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait le fort pour elle. S’il est mort au scénario 1, c’est un autre officier qui l’accompagne. Ils parlent à voix basse, mais on entend tout.
        </p>
        <p>
          « Avant le lever du jour, je veux que tout le monde soit rentré côté Empire. Où en est l’avis de recherche ? » demande Larethil.
        </p>
        <p>
          « Le cavalier attend. C’est un homme du pays, je l’ai payé. L’avis sera affiché dans les villages avant le marché. »
        </p>
        <p>« Écrivez que ce sont des voleurs. Et surtout, ne parlez pas de nous. »</p>
        <p>« Et si ça ne donne rien ? »</p>
        <p>
          « Alors vous irez les chercher vous-même, avec deux hommes, habillés en marchands. Je les veux vivants. Je veux savoir qui d’autre a lu ces feuilles. »
        </p>
        <p>
          Si le groupe a le dossier, elle ajoute : « Et rapportez-moi les trois feuilles. »
        </p>
        <p>
          Si c’est elle qui a le dossier, elle dit plutôt : « Quelqu’un avait ouvert l’étui avant nous. Le cachet de cire a été recollé. Il y a sûrement une copie quelque part, trouvez-la. » Elle a raison. C’est S’rifa qui a recopié une des feuilles, et elle ne l’a encore dit à personne. Si elle est avec le groupe, décrivez-la en train de rentrer la tête dans les épaules.
        </p>
        <p>
          Si Elyndor a croisé les personnages au fort, il décrit leurs visages un par un. Par contre, il se garde bien de dire à Larethil qu’il leur a parlé et qu’il les a laissés partir.
        </p>
        <Autrement titre="Si le groupe a déjà entendu cette conversation dans la ravine">
          <p>
            Ne la rejouez pas. Larethil traverse les herbes sans parler. Les personnages sont couchés par terre et ils voient le bas de sa robe claire passer à un mètre de leur nez. Si les joueurs choisissent quand même de rester écouter, ils entendent seulement ce qu’elle dit de son chef, Vaelion Sul.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un garçon blessé dans un buisson">
        <p>
          Les soldats s’éloignent et le groupe peut repartir. Un peu plus loin, il tombe sur quelqu’un qui se cache, lui aussi.
        </p>
        <ALire>
          <p>
            Vous repartez à quatre pattes. Les sifflets ont repris, un peu plus loin. Vous alliez contourner un gros buisson d’épines quand vous entendez respirer à l’intérieur.
          </p>
          <p>
            C’est un garçon maigre, dans une tunique de soldat trop grande pour lui. Il a le visage griffé, et sa cheville est tournée du mauvais côté. Il se mord le poing pour ne pas crier. Quand il vous voit, il secoue la tête très vite. Dans l’autre main, il tient une petite clé.
          </p>
        </ALire>
        <p>
          C’est Fenn. Il a dix-sept ans et il est né à Puits-Maigre, le village où va le groupe. Au printemps, il s’est engagé dans l’armée de l’Empire parce qu’on y touche une paye et une paire de bottes, et on l’a envoyé à Fort Brisegrès.
        </p>
        <p>
          Il s’était fait un ami parmi les prisonniers. Pendant l’attaque, il a décroché une clé et il a voulu aller le délivrer. Dans la panique, il s’est même trompé de clé : la sienne ouvre les fers, pas les cellules. Arrivé en haut de l’escalier des cachots, il a eu trop peur pour descendre. Il s’est enfui, et il a honte.
        </p>
        <p>
          « Vous étiez en bas, vous aussi ? » Il regarde leurs poignets. « Il y avait un grand, avec une oreille abîmée. C’est mon ami. Il est sorti ? »
        </p>
        <p>
          Cet ami était dans une cellule voisine de celles des personnages. Au scénario 1, ils ont pu le libérer avec trois autres prisonniers, ou le laisser enfermé. Laissez-les choisir ce qu’ils répondent, ils peuvent aussi mentir.
        </p>
        <p>
          Si Fenn apprend que son ami est sorti, il se détend d’un coup. « Il court vite, vous savez. » S’il apprend qu’on l’a laissé en bas, il baisse les yeux. « Moi non plus, je ne suis pas descendu. » Personne ne sait ce que ce grand gaillard est devenu, et on ne le reverra pas.
        </p>
        <p>
          Ensuite, faites entendre un sifflet à deux cents pas, puis un deuxième qui lui répond. Les soldats reviennent et il faut se décider.
        </p>
        <Choix
          options={[
            {
              quoi: 'Emmener Fenn',
              test: 'Guérison ou Survie DD 10',
              suite: 'Quelqu’un lui remet la cheville en place et il peut marcher. Sa clé ouvre les fers de tout le monde, et il leur montre le chemin jusqu’au goulet. Demain, les gens de son village accueilleront bien le groupe.',
              rate: 'il marchera quand même et il aidera de la même façon, mais il a crié pendant qu’on le soignait. La Distance baisse de 1.'
            },
            {
              quoi: 'Prendre la clé et partir',
              suite: 'Le groupe repart tout de suite, sans fers aux poignets, et la Distance monte de 1. Quelques minutes plus tard, les soldats trouvent Fenn. Il a très peur et il leur décrit tout le monde. Sur les avis de recherche, les portraits seront ressemblants.'
            },
            {
              quoi: 'Passer leur chemin',
              suite: 'La Distance ne change pas et Fenn garde sa clé. Même si le groupe le cache mieux avant de partir, les soldats fouillent chaque buisson. Ils le trouvent et lui font décrire tout le monde. Là aussi, les portraits seront ressemblants.'
            },
            {
              quoi: 'Le faire crier pour attirer les soldats',
              suite: 'Tous les elfes courent vers lui et la Distance monte de 2. Le groupe l’entend crier longtemps. Il décrira tout le monde, et les portraits seront ressemblants. Si S’rifa est là, elle s’en va dans le noir sans dire un mot. Elle aussi, on l’a déjà livrée à des soldats. Elle est maintenant fâchée avec le groupe.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Ralentir les soldats au goulet">
        <p>
          Une heure avant l’aube, le groupe arrive devant la falaise. Le chemin s’enfonce entre deux grands rochers penchés l’un vers l’autre. Ça fait un couloir de vingt pas de long, si étroit qu’on y passe un par un. C’est le goulet.
        </p>
        <p>
          Les soldats vont devoir passer par là, eux aussi. Il existe bien une route pour les chevaux, mais elle fait tout le tour par le nord et il leur faudrait des heures. Le groupe a donc une dernière chance de les ralentir ici.
        </p>
        <p>
          Au-dessus de l’entrée du couloir, un bloc de pierre gros comme une charrette tient à peine en équilibre. Juste à côté, il y a une vieille tour écroulée. Si quelqu’un grimpe dessus, il voit les torches arriver et il peut les compter.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          Si S’rifa est là, elle regarde le bloc avec beaucoup d’intérêt. « S’rifa passe sous ce caillou depuis des années. Elle s’est toujours demandé ce que ça ferait, s’il tombait. »
        </p>
        <p>
          Les joueurs choisissent ensemble un seul plan et font un seul jet. À partir de maintenant, la Distance peut monter jusqu’à 5. S’ils ont une autre idée et qu’elle tient debout, acceptez-la, avec le même DD et les mêmes effets.
        </p>
        <Choix
          titre="Un plan pour le goulet"
          options={[
            {
              quoi: 'Faire tomber le bloc',
              test: 'Athlétisme DD 12',
              suite: 'Le groupe traverse d’abord, puis il pousse le bloc. Le couloir est bouché, et on entend les soldats jurer en elfique de l’autre côté. La Distance monte de 2.',
              rate: 'le bloc part trop tôt et roule dans la pente sans rien boucher. Celui qui poussait reçoit 1d6 dégâts et la Distance baisse de 1.'
            },
            {
              quoi: 'Laisser une fausse piste',
              test: 'Survie DD 12',
              suite: 'Un personnage laisse des traces bien visibles le long de la falaise, puis il revient. Les soldats suivent ces traces au lieu de prendre le couloir. La Distance monte de 2.',
              rate: 'il glisse dans les cailloux et on entend sa chute de loin. Il reçoit 1d6 dégâts et la Distance baisse de 1.'
            },
            {
              quoi: 'Faire apparaître de faux fuyards',
              test: 'Illusion DD 12',
              suite: 'Grâce à un sort, des silhouettes courent sur la crête d’à côté. Toutes les torches partent derrière elles. La Distance monte de 2.',
              rate: 'les silhouettes disparaissent d’un coup, et une flèche touche le lanceur du sort. Il reçoit 1d6 dégâts et la Distance baisse de 1.'
            }
          ]}
        />
        <p>
          Avant ce jet, un volontaire peut aussi gagner du temps en se plaçant à l’entrée du couloir. Il affronte tout seul un vétéran du Thalmor, un soldat solide, pendant que ses amis préparent le plan.
        </p>
        <p>
          S’il est encore debout après trois tours de combat, le groupe a +2 à son jet. S’il tombe à 0 Santé avant, ses amis le tirent dans le couloir par les bras. Il survit, mais il garde une Blessure.
        </p>
        <p>
          Même si le plan rate, le groupe traverse le goulet. S’il lui reste au moins 1 de Distance, il est tiré d’affaire et vous passez à « Le soleil se lève enfin ». Si la Distance est tombée à 0, jouez la scène suivante.
        </p>
      </BookSection>

      <BookSection title="La patrouille rattrape le groupe">
        <p>
          Jouez cette scène dès que la Distance tombe à 0, où que soit le groupe. Un vétéran du Thalmor surgit du noir avec deux éclaireurs, ou trois si vous avez cinq joueurs. Au premier tour, le vétéran siffle pour appeler les autres.
        </p>
        <p>
          Ils ont l’ordre de prendre tout le monde vivant. Décrivez-les en train de plaquer les gens au sol et de sortir des cordes pour leur attacher les mains.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se battre',
              suite: 'Le groupe a trois tours pour gagner, parce que deux éclaireurs de plus arrivent au quatrième. S’il gagne, il peut emporter une cape elfique. Le forgeron du village l’acceptera pour payer des armes.'
            },
            {
              quoi: 'S’enfuir',
              test: 'Jet de groupe, Athlétisme ou Furtivité DD 13',
              suite: 'Tout le monde s’échappe dans le noir.',
              rate: 'personne n’arrive à se dégager et le combat continue. On peut réessayer au tour suivant.'
            },
            {
              quoi: 'Se rendre',
              suite: 'Les soldats attachent tout le monde. Passez à « Le groupe est capturé ». C’est la même chose si le groupe perd le combat.'
            }
          ]}
        />
        <p>
          Si le groupe gagne ou s’enfuit, la Distance remonte à 2. Reprenez l’histoire à l’endroit où elle s’était arrêtée. Ne faites pas refaire le jet qui avait été raté.
        </p>
      </BookSection>

      <Adversaires
        titre="Les soldats"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il siffle au premier tour, et deux éclaireurs de plus arrivent au quatrième.' },
          { nom: 'Éclaireur', nombre: '2, ou 3 avec cinq joueurs', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il essaie de capturer sa cible. Il s’enfuit à la moitié de sa Santé.' },
          { nom: 'Soldat de l’Empire', nombre: '4, sauf si Varo est un allié', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il s’arrête aux pierres rouges et il se rend facilement. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Le groupe est capturé">
        <p>
          Jouez cette scène seulement si le groupe a perdu contre la patrouille ou s’est rendu. Elle remplace tout le reste de la nuit, et aucun personnage n’y meurt. Si le groupe n’a pas été capturé, passez directement à « Le soleil se lève enfin ».
        </p>
        <p>
          Les soldats ramènent leurs prisonniers aux pierres rouges de la frontière, du côté de l’Empire. Ils leur mettent des fers et jettent leurs sacs et leurs armes en tas. Larethil fouille le tas elle-même. Si le groupe avait le dossier, elle le garde sur elle et il est perdu. S’il avait la lettre du bureau de Varo, celle où un certain conseiller Daro ordonne de cacher Ammar, elle la prend aussi.
        </p>
        <p>
          S’rifa et Fenn, s’ils étaient là, se sont jetés dans les buissons dès le début du combat. Personne ne les a cherchés.
        </p>
        <p>
          Si Ammar était avec le groupe, deux soldats l’emmènent tout de suite vers la côte, où un bateau l’attend. En passant, il laisse tomber la moitié d’un petit bâton en os et la pousse du pied vers les personnages. Ils apprendront au scénario 3 à quoi elle sert.
        </p>
        <p>
          S’ils avaient déjà ramassé cette moitié de bâton au fort, ils la gardent. Le soldat qui les fouille la prend pour un déchet.
        </p>

        <BookHeading>Larethil pose ses questions</BookHeading>
        <p>
          Larethil veut savoir si quelqu’un d’autre est au courant pour ses achats de machines. Elle s’accroupit devant les prisonniers et elle reste très polie.
        </p>
        <p>
          « Vous étiez au mauvais endroit cette nuit, je le sais bien. Dites-moi seulement ce que vous avez lu. Et qui d’autre l’a lu. »
        </p>
        <p>
          Laissez chaque joueur répondre, mentir ou se taire. Larethil ne les libérera pas, quoi qu’ils disent. Mais si S’rifa voyageait avec eux, elle est cachée dans un buisson et elle écoute. Si quelqu’un donne son nom, elle ne viendra pas les aider.
        </p>
        <p>
          Larethil se relève et donne ses ordres devant eux, sans baisser la voix. Un cavalier va quand même afficher leurs portraits dans les villages, avec une prime. Elle espère que des gens à qui ils ont parlé viendront la réclamer. Des soldats déguisés en marchands passeront ensuite les cueillir. Puis elle s’éloigne pour rassembler ses hommes.
        </p>

        <BookHeading>S’évader avant l’aube</BookHeading>
        <p>
          Le ciel commence à s’éclaircir et les soldats rangent leurs affaires pour rentrer. Un seul homme garde les prisonniers, et il dort debout. C’est là que quelqu’un arrive en rampant derrière eux.
        </p>
        <p>
          Si le groupe a aidé Fenn, c’est lui. Il est revenu en boitant avec sa clé. Il tremble tellement qu’il s’y reprend à trois fois pour trouver la serrure.
        </p>
        <p>
          Sinon, c’est S’rifa, avec l’épingle qui lui sert à ouvrir les serrures. Elle vient si elle était encore avec eux et si personne n’a donné son nom. Et si un personnage a échappé aux soldats, il peut aussi venir délivrer ses amis.
        </p>
        <p>
          Dans tous ces cas, il n’y a pas de jet à faire. Le garde dort toujours, et leur sauveur lui a déjà volé son arme. Les personnages ramassent leurs affaires en partant. Il n’y manque que le dossier et la lettre, et Larethil est au milieu de ses hommes. Dites franchement aux joueurs qu’on ne pourra pas les lui reprendre ce matin.
        </p>
        <Autrement titre="Si personne ne vient les aider">
          <p>
            Un personnage peut ramasser une longue épine par terre et s’en servir pour ouvrir les fers, avec un jet de Crochetage DD 12. S’il rate, il finit par y arriver, mais le garde se réveille. Il faut l’assommer avant qu’il siffle.
          </p>
          <p>
            Si le garde a le temps de siffler, les archers tirent pendant que tout le monde s’enfuit. Chaque personnage reçoit 1d6 dégâts, et personne n’a le temps de ramasser les sacs ni les armes.
          </p>
        </Autrement>
        <p>
          Les personnages repassent la frontière en courant. Ils traversent les hautes herbes et le goulet, et ils arrivent dans le creux abrité en même temps que le soleil. Il fait trop clair pour que Larethil les suive. Ses faux marchands, eux, ont maintenant des fugitifs à rattraper. Et comme elle a eu le temps de bien les regarder, les portraits des avis de recherche seront ressemblants.
        </p>
        <Autrement titre="Si le groupe a été capturé avant de rencontrer Fenn">
          <p>
            Il le trouve maintenant, en retraversant les hautes herbes. Jouez « Un garçon blessé dans un buisson », sans les sifflets et sans changer la Distance. Les soldats sont repartis, donc emmener Fenn ne coûte plus rien.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le soleil se lève enfin">
        <p>
          Le groupe a traversé la falaise et il s’est assis dans le creux abrité, juste derrière. La nuit est finie.
        </p>
        <ALire>
          <p>
            Vous entendez un coup de sifflet, très loin derrière les falaises. Un autre lui répond, plus loin encore. Vous attendez le suivant. Il ne vient pas.
          </p>
          <p>
            Le ciel devient gris, puis rose. De la fumée monte encore à l’endroit du fort. Vous êtes assis par terre, dans un creux à l’abri du vent. Vous vous êtes tirés par le bras toute la nuit, et vous voyez enfin la tête des autres.
          </p>
        </ALire>
        <p>
          Ne vous pressez pas, c’est la première fois que les personnages peuvent se parler. Proposez à chaque joueur de poser une question au personnage de son voisin. Demandez aussi qui monte la garde, et qui s’endort assis.
        </p>
        <p>
          Si des personnages ont encore leurs fers, S’rifa les ouvre avec son épingle. Si elle n’est pas là, ils devront les cacher sous leurs manches jusqu’à la forge du village.
        </p>

        <BookHeading>Lire le dossier</BookHeading>
        <p>
          Si le groupe a encore le dossier, il peut enfin l’ouvrir tranquillement. Il y trouve trois feuilles. La première est une longue liste de vieilles machines, payées très cher. La deuxième est une carte, mais elle est couverte de signes que personne ne sait lire. La troisième est un ordre de faire taire tous ceux qui ont vu ces papiers, signé Vaelion Sul.
        </p>
        <p>
          Les personnages savent maintenant pourquoi on les poursuit. Ils ne savent toujours pas ce que les elfes veulent construire, et c’est normal. Ils l’apprendront beaucoup plus tard.
        </p>
        <p>
          Si Ammar est là, il en sait plus, mais il a du mal à respirer et il parle par petits bouts. Il promet de tout raconter au village, quand on aura soigné ses côtes.
        </p>

        <BookHeading>S’rifa cache une copie de la carte</BookHeading>
        <p>
          Jouez cette scène si le groupe n’a pas le dossier et s’il s’entend encore bien avec S’rifa.
        </p>
        <p>
          Trois semaines avant l’attaque, S’rifa n’était pas encore prisonnière. Elle se promenait la nuit dans le fort et elle est tombée sur le dossier. Elle a cru que la carte menait à un trésor. Elle l’a recopiée, puis elle a recollé le cachet de cire pour que ça ne se voie pas. La copie est cousue dans sa veste. Elle voudrait bien en parler au groupe, mais elle n’ose pas.
        </p>
        <p>
          Demandez un jet de Perception DD 12. Si quelqu’un réussit, il remarque qu’elle touche sans arrêt la doublure de sa veste.
        </p>
        <p>« Quoi ? S’rifa a froid, c’est tout. »</p>
        <p>
          Si on insiste un peu, elle soupire. Elle défait la couture avec une griffe et elle sort un papier plié, mais elle le garde dans sa main.
        </p>
        <p>
          « Bon. Le dossier des elfes, S’rifa l’avait déjà ouvert. Il y a trois semaines. Elle a cru que c’était un trésor, alors elle a recopié la carte. Elle allait vous le dire. Elle attendait de voir si vous étiez du genre à la vendre aux soldats. »
        </p>
        <p>
          Elle a lu les deux autres feuilles et elle peut raconter ce qu’il y avait dessus : la liste de machines, et l’ordre signé Vaelion Sul. Elle veut bien donner la carte, mais en échange, le groupe devra lui rendre un service plus tard. Elle demande qu’on le lui promette à voix haute.
        </p>
        <p>
          Notez cette promesse. S’rifa viendra la réclamer au scénario 8.
        </p>
        <Autrement titre="Si S’rifa ne donne pas la carte ce matin">
          <p>
            Il se peut que personne n’ait rien remarqué, que S’rifa soit fâchée ou qu’elle ne soit pas là. Ce n’est pas grave. Le groupe pourra encore trouver cette copie à l’auberge du village, au scénario 3.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Repartir vers le village">
        <p>
          Gardez dix minutes pour finir. Il n’y a rien à boire ni à manger dans le creux, alors le groupe se remet en route.
        </p>
        <ALire>
          <p>
            Le soleil passe par-dessus les falaises et vous chauffe le dos. Devant vous, un sentier descend entre des collines jaunes et tourne derrière une bosse. Une petite fumée monte de l’autre côté. Quelqu’un vient d’allumer son feu.
          </p>
          <p>
            Vous vous levez en grimaçant. Vos vêtements ont séché sur vous et la boue craque aux genoux. Vous avez faim, et vous vous rendez compte que vous ne chuchotez plus.
          </p>
        </ALire>
        <p>
          S’rifa renoue sa ceinture. Avant de partir, elle leur explique ce qui va se passer maintenant.
        </p>
        <p>
          « Les elfes sont rentrés, mais ils ne vont pas vous oublier. D’abord, ils vont faire coller vos portraits partout. Ensuite, ils enverront leurs faux marchands. Ça vous laisse deux ou trois heures. Alors on descend au village, vous mangez, on vous soigne, et vous trouvez quelqu’un pour vous expliquer cette histoire de machines. »
        </p>
        <p>
          « S’rifa passe devant, pour voir si la place est tranquille. Comptez jusqu’à mille et venez à l’auberge, elle s’appelle le Seau percé. Et trouvez-vous des noms ! Des noms ordinaires. On va vous demander qui vous êtes, et il ne faudra pas réfléchir. »
        </p>
        <p>
          Demandez à chaque joueur de choisir un faux nom, puis arrêtez la partie. Le scénario 3 commence une petite heure plus tard, à l’entrée de Puits-Maigre. Un homme avec une lance y surveille la route, et il les regarde arriver.
        </p>
        <Autrement titre="Si S’rifa est partie ou ne leur parle plus">
          <p>
            Fenn ou Ammar peut leur dire la même chose. Si le groupe est tout seul, résumez vous-même la situation aux joueurs : les portraits, les faux marchands, et les deux ou trois heures qu’il leur reste. Demandez-leur ensuite ce qu’ils répondront si on leur pose des questions à l’entrée du village.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi cette nuit.
        </p>
        <p>
          Ensuite, regardez la Distance. Plus le groupe a d’avance, plus il aura de temps au village avant l’arrivée des faux marchands. Ce temps se compte en crans, comme sur l’horloge du scénario 1, mais cette fois un cran vaut une demi-heure.
        </p>
        <p>
          Cochez enfin ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'La Distance finit à 5.', change: 'Les soldats ont complètement perdu leur trace. Le groupe aura six crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finit à 3 ou 4.', change: 'Les éclaireurs ont vu dans quelle direction ils partaient. Le groupe aura cinq crans.', quand: 'Scénario 3' },
            { fait: 'La Distance finit à 1 ou 2, ou le groupe a été capturé.', change: 'Les soldats savent très bien où ils vont. Le groupe aura quatre crans.', quand: 'Scénario 3' },
            { fait: 'Le groupe a aidé Fenn.', change: 'Fenn rentre au village avec eux. Keld, l’homme qui surveille la route, l’a vu grandir et les laisse entrer. Le groupe a +2 à son premier jet de Discours au village.', quand: 'Scénario 3' },
            { fait: 'Fenn a été laissé aux soldats, ou le groupe a été capturé.', change: 'Les portraits des avis de recherche seront ressemblants. En ville aussi, le Thalmor les reconnaîtra plus facilement.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe a une cape elfique.', change: 'Hadring, le forgeron du village, l’échangera contre une arme et une armure légère pour chacun.', quand: 'Scénario 3' },
            { fait: 'Le groupe a toujours le dossier.', change: 'Il a la carte de la ruine, et il peut prouver ce que prépare le Thalmor.', quand: 'Scénarios 3 et 4' },
            { fait: 'S’rifa a donné sa copie de la carte.', change: 'Le groupe a la carte, mais il n’a pas de preuves. Il doit aussi un service à S’rifa.', quand: 'Acte II et scénario 8' },
            { fait: 'Le groupe a fait crier Fenn, ou il a donné le nom de S’rifa à Larethil.', change: 'S’rifa est fâchée. Elle part au village sans le groupe et vend sa copie de la carte à un faussaire.', quand: 'Scénario 3' },
            { fait: 'Le groupe n’a ni le dossier ni la copie.', change: 'Il trouvera la copie de la carte à l’auberge du village.', quand: 'Scénario 3' },
            { fait: 'Ammar est resté avec le groupe jusqu’au matin.', change: 'Une fois soigné, il racontera toute l’histoire et donnera le nom de deux personnes qui savent lire la carte.', quand: 'Scénario 3' },
            { fait: 'Les soldats ont repris Ammar cette nuit.', change: 'Le groupe a la moitié d’un petit bâton en os. En ville, un ami d’Ammar la reconnaîtra.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe a été capturé alors qu’il avait la lettre prise chez Varo.', change: 'La lettre est perdue. Le groupe n’aura pas le +2 qu’elle devait lui donner pour convaincre le conseiller Daro ou la légate Serena.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
