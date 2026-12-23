import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Dernier Choix' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="L’essentiel">
        <p>
          La scène se passe dans la salle du Pylône d’Aetherius, au fond d’un puits creusé sous la surface de Masser. Le combat est fini. Les personnages ont vaincu l’archimage Vaelion Sul et mis la machine en marche, ce qui a figé le Numidium, le colosse de métal qui ravageait Nirn. Mais l’effet s’arrête à l’aube. Il leur reste une nuit pour choisir une solution définitive.
        </p>
        <p>
          Il y en a deux. Détruire la machine débarrasse le monde du colosse, mais affaiblit la magie et dérègle les lunes. La reconfigurer ne fait de mal à personne, sauf à celui qui devra rester sur Masser pour toujours. Les joueurs apprennent tout cela, en discutent, choisissent, puis se disent au revoir. La séance se termine par un épilogue pour chaque personnage. C’est la fin de la campagne.
        </p>
      </BookSection>

      <BookSection title="La dernière nuit">
        <p>
          Le Pylône fonctionne, et le Numidium est immobile sur Nirn, un pied en l’air. À l’aube, il se remettra en marche. D’ici là, les personnages doivent décider ce qu’ils font de la machine. Ils peuvent la détruire, et le colosse tombera avec elle, mais les lunes et la magie en souffriront pendant des années. Ils peuvent aussi la reconfigurer, c’est-à-dire changer son réglage pour qu’elle démonte le colosse sans rien abîmer d’autre. Il faut alors que quelqu’un reste assis dans le siège du Pylône, sur Masser, jusqu’à la fin de sa vie. Les deux solutions fonctionnent, et aucune n’est bonne pour tout le monde.
        </p>
        <p>
          Il n’y a plus personne à combattre ce soir. La séance se joue presque entièrement en paroles, avec un seul test par personnage au moment d’agir, après quoi chacun raconte ce qu’il est devenu. Vos joueurs vont peut-être se disputer pour de bon, sur ce qui compte pour leurs personnages, et toute la campagne servait à en arriver là. N’intervenez que pour rappeler un fait qu’ils auraient oublié.
        </p>
        <ALire>
          <p>
            Personne n’essaie plus de vous tuer. Vous restez pourtant debout, l’arme à la main, à guetter des pas
            dans le puits. La poussière du combat flotte encore à hauteur d’épaule. Quelqu’un s’est assis par terre
            et essaie de défaire une boucle avec des doigts qui n’obéissent plus. Vous allez l’aider.
          </p>
          <p>
            Au-dessus des anneaux, l’image de Nirn tourne très lentement. Il fait nuit sur Cyrodiil. On voit le petit point de laiton arrêté au milieu de la plaine et, loin à l’est, sur la mer, une ligne claire qui avance vers lui. C’est le matin qui arrive. Il a encore du chemin à faire. Au pied de la colonne, la pierre s’est ouverte et découvre deux grosses mâchoires de métal, une sorte d’étau, juste à côté du siège usé que vous aviez vu en arrivant.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Préparer cette séance">
        <p>
          Relisez toutes vos notes avant que les joueurs n’arrivent. Il vous faut la Coque du vaisseau, c’est-à-dire ses points de résistance, car il en faut au moins 2 pour rentrer. Il vous faut aussi l’ancre de chacun, le lieu ou la personne que son personnage a cherchés des yeux en quittant Nirn, au scénario 12.
        </p>
        <p>
          Reprenez ensuite ce que le groupe a promis. Au scénario 8, il a passé des accords avec certains puissants de la Cité impériale pour obtenir leur protection. Au scénario 10, pendant une réunion au bastion, il a dit aux alliés ce qu’il comptait faire du Pylône, qu’on appelait alors la Clé. Ces gens vont lui demander des comptes dans les épilogues.
        </p>
        <p>
          Dressez enfin la liste des alliés encore en vie. Tout ce que nous leur faisons dire plus bas n’appartient qu’à eux. Si l’un d’eux est mort, personne ne prend sa place dans la conversation, et vous pouvez rappeler à la table ce qu’il aurait défendu.
        </p>
        <p>
          Rappelez aussi à la table que dans cette salle, chaque mensonge fait pâlir les rayons de lumière qui sortent de la colonne. Les joueurs l’ont vu avec Vaelion. Si un personnage affirme qu’il n’a pas peur, la lumière baissera, et tous les autres sauront qu’il ment.
        </p>
        <RuleBox title="Le temps qu’il reste avant l’aube" label="Règle">
          <p>
            Dessinez une horloge, un cercle coupé en 6 parts qu’on appelle des crans, ou en 4 si tous les personnages étaient tombés pendant le combat du scénario 14. Chaque activité en coche un, qu’il s’agisse de souffler et de se soigner, d’étudier la machine, d’enterrer un mort ou d’avoir une conversation importante. Réparer le vaisseau coûte aussi un cran et rend 1 point de Coque. L’artificier Helvion Sarn sait le faire. Sans lui, il faut un test de Savoir (Dwemers) DD 14. Le débat final ne coûte rien. Quand tous les crans sont cochés, l’aube est là et il faut choisir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Quelques heures ensemble">
        <p>
          Les premiers crans se dépensent librement. Tout le complexe est ouvert et l’on y respire sans lanterne. En remontant le puits, on arrive dans l’observatoire, avec le dortoir de Jazhira d’un côté et la serre de l’autre. Plus haut, un couloir mène à la surface et au vaisseau. Certains iront réparer le navire, d’autres voudront revoir le fantôme de Jazhira ou marcher jusqu’à la serre. Encouragez les scènes à deux, entre personnages, sans intervenir.
        </p>
        <p>
          Si l’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est vivant, il est assis contre le mur et regarde l’image de Nirn. Il a perdu, il le sait, et il répond assez bas quand on lui parle.
        </p>
        <p>
          S’il est mort, on trouve son carnet dans sa manche. Une vieille page y est pliée. C’est celle qui manquait dans les notes d’Irius Quill, l’érudit du groupe, qui se demandait au scénario 10 ce qu’elle disait du prix de la machine. Vaelion l’avait volée. Il a recopié dessous les deux façons d’utiliser le Pylône et ce que chacune coûte, sans ajouter le moindre commentaire.
        </p>

        <BookHeading>Ce que cela coûte</BookHeading>
        <p>
          Avant que le débat commence, la table doit tout savoir. Au scénario 13, Jazhira a déjà donné la première moitié du prix : pour garder le Pylône en marche, quelqu’un doit rester dans le siège. Si le groupe ne lui a pas parlé, elle apparaît maintenant, la main posée sur le dossier du siège. Elle explique qu’elle est la dernière à s’y être assise, qu’elle y est restée jusqu’à sa mort et que la machine s’est arrêtée ce jour-là.
        </p>
        <p>
          La seconde moitié concerne la destruction. Elle vient d’<Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, descendu du vaisseau dès que les tirs ont cessé, ou de la magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, la mage du Synode qui s’occupe des pierres d’éthérium. Tous deux viennent d’examiner la colonne. Si aucun des deux n’a survécu, le carnet de Vaelion dit la même chose.
        </p>
        <p>
          « Il faut que je vous dise quelque chose et vous n’allez pas aimer », commence Irius. Il a les yeux rouges.
          « Si on casse le Pylône, les lunes vont se dérégler. Les marées en dépendent, vous le savez. Les naissances
          des Khajiits aussi. Et la magie, en grande partie. »
        </p>
        <p>« Pendant combien de temps ? » demande Calara.</p>
        <p>« Des années. Je ne sais pas combien, je ne vais pas inventer un chiffre. »</p>
        <p>
          « Il y a six cents malades à l’hospice du Synode qui ne restent en vie que grâce à des sorts. Si la magie s’arrête, ils meurent. »
        </p>
        <p>« Je sais, dit Irius. Ma sœur y travaille. »</p>
        <p>Si l’un des deux est absent, l’autre dit tout cela seul.</p>
        <RuleBox title="Les deux issues, à lire telles quelles" label="Règle">
          <p>
            Ne cachez rien et répondez franchement à toutes les questions. Le choix n’a de valeur que si les joueurs
            en connaissent le prix.
          </p>
          <p>
            Si l’on détruit le Pylône, le Numidium tombe pour toujours et personne ne pourra recommencer. Tous les personnages peuvent repartir. En échange, les lunes se dérèglent. Les marées noieront des ports. Les enfants khajiits, dont la forme dépend des lunes, naîtront sans que nul ne sache à quoi ils ressembleront. La magie faiblira pendant des années, et des malades que l’on guérissait mourront.
          </p>
          <p>
            Si on le reconfigure, le Numidium est défait proprement, pièce par pièce, et Nirn ne sent presque rien. En échange, un personnage ou un allié prend le siège et ne quittera plus Masser. La machine le maintiendra en vie. Il pensera, il verra Nirn de là-haut, il parlera à ceux qui viendront le voir. S’il se lève, les morceaux du colosse se rassembleront de nouveau, et quand il mourra, il faudra le remplacer. Le Pylône existera toujours, et d’autres gens comme Vaelion pourront vouloir s’en emparer.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La discussion">
        <p>
          Vous n’aurez pas besoin des dés pour cette scène. Les alliés donnent leur avis une fois, puis ils se taisent, parce que cette décision revient aux joueurs. Aucun d’eux ne propose de lui-même de prendre le siège, sauf Vaelion, dont nous parlerons plus bas. Si un personnage veut que l’un d’eux reste, il doit le lui demander en face, et la réponse dépend de ce qu’ils ont vécu ensemble.
        </p>
        <p>
          Irius préfère qu’on reconfigure la machine. Si on lui demande de prendre le siège, il accepte beaucoup trop vite. Il dit qu’il a toujours rêvé de vivre ici, ce qui est vrai, puis il jure qu’il ne regrettera rien, et les rayons pâlissent. « Bon, reconnaît-il. Ma sœur, un peu. » Il restera si on le lui demande vraiment.
        </p>
        <p>
          Calara refuse qu’on détruise une chose que personne ne saurait refaire, et elle veut donc aussi la reconfigurer. Elle accepterait de rester si un personnage lui promettait de protéger ses apprentis, qu’elle a laissés sur Nirn au milieu des querelles du Synode, son assemblée de mages. Elle voudrait même qu’on lui répète leurs prénoms, Aude, Corvus et Tibère, pour être sûre qu’on les a retenus.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures, veut au contraire détruire le Pylône. Elle a passé sa vie à voler des choses qu’on croyait bien gardées. « Si vous le laissez debout, on mettra des soldats autour, et puis on signera un traité, et dans vingt ans quelqu’un comme moi entrera quand même et s’en servira. » Quand on lui demande si elle prendrait le siège, elle secoue la tête. « Je tiendrais six mois. Ensuite j’ouvrirais à n’importe qui, pour avoir de la compagnie. Je préfère vous le dire. »
        </p>
        <p>
          L’envoyé redoran <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> accepte de prendre le siège si le groupe l’a rattrapé au scénario 13, quand il s’envolait au-dessus du cratère. Il en parle très simplement. Sans eux, il serait mort ce jour-là, et il estime que tout ce qu’il a vécu depuis lui a été donné en plus. Il demande seulement qu’on aille prononcer son nom devant les anciens de sa Maison. Si personne ne lui a tendu la main et qu’il s’en est tiré autrement, il refuse poliment.
        </p>
        <p>
          L’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> a peur et le dit. Il pose des questions pratiques, il veut savoir ce qu’on mange, si l’on dort, si l’on peut bouger les mains. « Et vous reviendriez ? Quelqu’un viendrait me remplacer, je veux dire, un jour ? Parce que si c’est oui, alors d’accord. Normalement, je devrais pouvoir. » Si on lui promet cette relève sans que les rayons pâlissent, il accepte.
        </p>

        <BookHeading>La proposition de Vaelion</BookHeading>
        <p>
          S’il est encore en vie, l’archimage finit par proposer de prendre le siège lui-même. « Laissez-moi m’en charger, dit-il. Vous rentreriez tous. Je n’ai plus personne à retrouver en bas et je connais cette machine mieux que vous. Je la tiendrais bien. » Les rayons ne bougent pas, puisqu’il dit la vérité. L’offre est très tentante, parce que personne du groupe n’aurait à se sacrifier. C’est aussi un piège, et il faut que les joueurs aient une chance de le voir.
        </p>
        <p>
          En effet, celui qui est assis dans le siège commande aussi le Numidium, et Vaelion n’a pas parlé de le démonter. Un joueur aura peut-être l’idée de lui demander ce qu’il en ferait. « Je finirais ce que j’ai commencé », répond-il après un temps, sans même essayer de le cacher. Il effacerait l’Empire. Si personne ne pose la question, Calara, Irius ou une note dans le carnet de l’archimage préviennent le groupe du danger.
        </p>
        <p>
          Si la table accepte malgré tout, le Numidium se remet en marche sous ses ordres dès que le vaisseau a décollé, et Vaelion obtient le monde qu’il voulait.
        </p>

        <RuleBox title="S’ils cherchent une troisième solution" label="Conseil">
          <p>
            Encouragez-les, du moment qu’il reste un prix à payer. Nous avons prévu deux arrangements possibles.
          </p>
          <p>
            Le premier est une relève. Quelqu’un prend le siège maintenant et les autres jurent de revenir le remplacer. Il leur faudra garder un vaisseau en état, et donc laisser à l’Empire le moyen d’aller sur les lunes, avec tout ce qu’il pourrait en faire. Le fantôme de Jazhira ne peut plus s’occuper du Pylône, mais elle peut tenir compagnie à celui qui reste, si on lui a dit la vérité sur les siens au scénario 13.
          </p>
          <p>
            Le second est de détruire la machine un peu plus tard. Une personne s’assoit dans le siège pendant quelques jours, le temps qu’on prévienne les ports et qu’on les évacue, puis elle se lève et l’on casse tout. Cet effort l’abîme. Si c’est un personnage, il oublie son ancre pour toujours. Si c’est un allié, il perd la mémoire. Le reste du prix ne change pas : les lunes et la magie seront touchées.
          </p>
        </RuleBox>
        <p>
          Si la table est partagée, demandez à chacun d’aller poser une main sur l’étau, s’il veut détruire la machine, ou sur le siège, s’il veut la reconfigurer. Tout le monde voit alors qui pense quoi. Ce vote n’oblige personne à obéir. Un personnage peut agir seul et les autres peuvent essayer de l’en empêcher. S’ils n’arrivent pas à se convaincre, les deux joueurs lancent Discours ou Athlétisme, et en cas d’égalité, celui qui retient l’autre l’emporte.
        </p>
      </BookSection>

      <BookSection title="Passer à l’acte">
        <p>
          Une fois la décision prise, il reste à l’exécuter. Le Pylône est déjà éveillé et il n’y a pas à recommencer les étapes du scénario 14. Chaque joueur raconte comment son personnage aide, avec la compétence de son choix, celle qui montre le mieux qui il est devenu. Il fait un seul test, à DD 15. La décision réussit de toute façon. Le test dit seulement si le personnage gagne quelque chose en plus ou s’il y perd quelque chose.
        </p>
        <RuleBox title="Quand un test est raté" label="Règle">
          <p>
            Le joueur choisit ce qu’il perd parmi trois possibilités, et chacune ne peut servir que deux fois pour tout le groupe.
          </p>
          <p>
            Le vaisseau peut en souffrir. Il perd un point de Coque, et l’on entend des plaques se détacher et tomber là-haut.
          </p>
          <p>
            Un allié peut se placer entre le personnage et la décharge de la machine. Il survit, mais il en gardera une infirmité, que le joueur décrit.
          </p>
          <p>
            Le personnage peut enfin perdre un souvenir. Le joueur raye son ancre de sa feuille. Le lieu ou la personne qui comptait le plus pour lui ne lui dit plus rien, et tous ses compagnons s’en souviennent à sa place.
          </p>
          <p>
            Celui qui prend le siège ne lance rien. Il doit seulement dire qu’il accepte, et le penser, sinon les rayons pâlissent et la machine ne le prend pas. S’il hésite, attendez-le.
          </p>
        </RuleBox>
        <p>
          Si le groupe détruit le Pylône, on glisse le fragment d’éthérium entre les mâchoires de l’étau et on les referme pour le broyer. La note que chantait la colonne monte, devient insupportable, puis s’arrête. Une fissure bleue s’ouvre d’un bout à l’autre de Masser, tout le complexe tremble et il faut courir vers la surface. En haut du puits, le fantôme de Jazhira retient la porte ronde pour qu’elle ne se referme pas sur eux. Quelqu’un lui criera sûrement de venir. « Jazhira est chez elle, répond-elle. Allez, sortez, la porte est lourde ! »
        </p>
        <p>
          Si le groupe reconfigure la machine, celui qui a accepté s’assoit et les rayons se replient l’un après l’autre sur lui. Il ferme les yeux. Quand il les rouvre, il voit Nirn comme s’il la survolait. Demandez au joueur, ou racontez vous-même, ce qu’il aperçoit : un marché qu’on installe, une rue où il pleut. Au milieu de la plaine, le pied de laiton tombe en morceaux, et le village qui se trouvait dessous a encore ses toits. Les gens sortent. Ils regardent en l’air et ils ne peuvent pas savoir que quelqu’un les voit.
        </p>

        <BookHeading>Rentrer</BookHeading>
        <p>
          Accordez une dernière conversation à ceux qui se séparent. Si les joueurs ne savent pas par où commencer,
          demandez à celui qui reste ce qu’il veut garder avec lui, et à qui il faudra apporter la nouvelle.
        </p>
        <p>
          Regardez ensuite la Coque pour savoir comment le groupe rentre. Avec 2 ou plus, l’Espoir de Cyrodiil peut repartir. Si la machine a été reconfigurée, le voyage se passe bien. Si elle a été détruite, l’éthérium faiblit comme toute la magie. Le cœur du navire s’éteint pendant la descente et il faut finir en vol plané, avec un test de groupe d’Athlétisme ou de Survie DD 14. En cas d’échec, chacun encaisse 2d6 dégâts et le vaisseau ne volera plus.
        </p>
        <p>
          Avec 0 ou 1, le navire ne décolle pas. Si le Pylône a été reconfiguré, la personne assise peut ouvrir un passage magique vers Nirn, une fois seulement. Il donne sur un pré, à deux lieues du bastion, la base du groupe. Elle doit le garder ouvert jusqu’à ce que le dernier soit passé, et elle le regardera partir. Rien ne l’empêcherait de se lever pour les suivre, sauf que le colosse reviendrait. Jouez ce moment.
        </p>
        <p>
          Si le Pylône est détruit, il reste l’épave dorée de l’Oiseau du soleil, le navire de Vaelion, à une heure de marche. En prenant ses pièces, les personnages arriveront à réparer un vaisseau, mais ils ne rentreront qu’au bout de plusieurs mois. Demandez aux joueurs comment ils ont tenu tout ce temps, et ce que Nirn est devenue sans nouvelles d’eux.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Aider à détruire le Pylône',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage épargne quelque chose à Nirn. Le joueur nomme un port, un peuple ou un malade, qui sera sauvé.',
            echec: 'Il perd quelque chose au choix : un point de Coque, la santé d’un allié ou son ancre (voir la règle).'
          },
          {
            situation: 'Aider à reconfigurer le Pylône',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage laisse un cadeau à celui qui reste : un livre, un air de musique, une plante, une habitude.',
            echec: 'Il perd quelque chose au choix : un point de Coque, la santé d’un allié ou son ancre (voir la règle).'
          },
          {
            situation: 'Étudier la machine avant de choisir',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'Elle répond à une question précise sur l’une des deux issues. Tous les personnages gagnent +2 à leur test au moment d’agir.',
            echec: 'La réponse vient quand même, avec une vision de la personne que le personnage aime le plus, si l’on choisit l’issue qu’il redoute.'
          },
          {
            situation: 'Réparer le vaisseau à temps',
            competence: 'Savoir (Dwemers), aucun test avec Helvion',
            dd: 14,
            reussite: 'La Coque regagne 1 point.',
            echec: 'La Coque regagne 1 point, mais la réparation prend un cran de plus.'
          },
          {
            situation: 'Poser un navire dont le cœur s’éteint',
            competence: 'Athlétisme ou Survie, test de groupe',
            dd: 14,
            reussite: 'Le vaisseau glisse sur un lac au petit matin et s’arrête dans les roseaux, sans un blessé.',
            echec: 'Chacun encaisse 2d6 dégâts, et l’Espoir de Cyrodiil termine sa carrière dans un champ.'
          }
        ]}
      />

      <BookSection title="Le monde d’après">
        <p>
          Si le Pylône est détruit, le Domaine aldmeri, l’État des Hauts-Elfes, perd son colosse et une grande partie du pouvoir de ses mages, et la guerre s’éteint faute de moyens. Dans les temples, les guérisseurs réapprennent à se servir des plantes. La lune rouge porte une cicatrice bleue et les pêcheurs ne se fient plus à leurs tables de marées. Partout, on remercie les personnages. Dans certains ports noyés par la mer, on leur demande aussi s’ils savaient ce qui allait arriver. En jeu, toute magie coûte le double pendant les années qui suivent.
        </p>
        <p>
          S’il a été reconfiguré, le Numidium se démonte tout seul et les paysans retrouveront des engrenages dans leurs champs pendant un siècle. La guerre s’arrête sur une trêve, avec un Domaine humilié mais dont l’armée est intacte. Par nuit claire, on voit un point bleu sur Masser, la lumière du Pylône, et les enfants lui ont donné un nom. À la Cité impériale, on se dispute déjà à son sujet. La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj>, qui commande la Légion, voudrait installer des soldats là-haut pour le garder. Son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, voudrait que personne n’en parle. Celui qui est assis dans le siège a sûrement un avis, et il faudra penser à le lui demander.
        </p>
        <p>
          Reste le cas où l’aube arrive sans que personne ait choisi. Prévenez clairement la table au dernier cran, car c’est la pire des fins. Le Numidium repose le pied, il reprend sa marche et le monde se défait ville après ville sous les yeux de ceux qui sont sur la lune. La campagne peut continuer. Il reste une poignée de survivants sur Masser, un vaisseau à réparer, la serre pour faire de l’air et tout un monde à reconquérir. Des textes apocryphes, écrits en dehors des jeux, appellent cette catastrophe <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Gardez au moins une heure pour les épilogues. Prenez un personnage à la fois, environ cinq minutes, et racontez un moment de sa vie un an après les événements. Le joueur raconte, et vous jouez les gens qu’il rencontre. Pour l’aider à démarrer, demandez-lui où il se trouve quand il lève les yeux vers Masser. Demandez-lui ensuite qui est venu le voir et ce qu’il cache à cette personne. Il sait des choses que presque personne ne sait, comme la façon d’aller sur les lunes. Demandez-lui donc s’il en a parlé ou s’il a tout gardé pour lui. Puis choisissez dans vos notes une promesse ou une dette de la campagne, et faites venir la personne à qui il la doit. Voici de quoi piocher.
        </p>

        <BookHeading>Ceux qui frappent à la porte</BookHeading>
        <p>
          Un clerc de la Légion vient voir un personnage avec un vieux dossier. C’est celui de son arrestation, avant le premier scénario, quand on l’avait enfermé à Fort Brisegrès. Il lui tend la plume pour qu’il corrige lui-même le motif.
        </p>
        <p>
          S’rifa, la contrebandière khajiite qui s’était évadée avec eux, vient rendre quelque chose qu’elle leur avait volé, si elle a survécu. Elle est affreusement gênée.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> est l’homme qui avait volé le dossier du Thalmor et déclenché toute l’histoire. S’il est libre, il vient rechercher sa moitié de taille d’os, le bâtonnet coupé en deux qui servait de signe de reconnaissance, et il reste dîner. S’il avait été emmené prisonnier à Alinor, une lettre arrive avec la liste des prisonniers libérés, et vous décidez si son nom y figure.
        </p>
        <p>
          Au scénario 12, un personnage a peut-être donné son nom au kynreeve, l’officier daedra qui voulait marquer le vaisseau. Il l’avait laissé passer en échange d’une dette. Un soir, il vient frapper à la porte. Il n’a pas changé. Il demande un service, un seul, et c’est au joueur d’imaginer lequel.
        </p>
        <p>
          Vaelor, l’agent du Thalmor qui les a longtemps fait suivre, n’a plus de maître. S’il est encore libre, il envoie une page blanche avec une simple adresse. Il cherche un nouvel employeur et il propose ses services.
        </p>
        <p>
          Quant à Lucan Meroval, le saboteur du chantier, il est devenu un fonctionnaire apprécié de tous si personne ne l’a jamais pris. Un personnage venu pour une formalité entend, dans le bureau du bout du couloir, une voix aimable qui rassure une vieille dame, et il la reconnaît. À lui de décider ce qu’il en fait.
        </p>
        <p>
          Si Vedran est mort au scénario 13, quelqu’un doit rapporter en Morrowind la chevalière qu’il leur a lancée. C’est sa fille qui ouvre. Elle a son nez, et sa façon de se tenir très droite, et elle demande si son père a eu peur.
        </p>
        <p>
          Le groupe avait peut-être promis à Jazhira de chercher ce qu’étaient devenus les gens partis de Masser avec le navire. On peut aller jusqu’en Elsweyr, le pays des Khajiits. Une très vieille femme y connaît une berceuse qui parle d’une tante partie vivre dans la lune. Elle la tient de sa grand-mère, qui la tenait de la sienne. Le dernier couplet raconte que deux petites filles sont descendues du ciel avec du grain plein les poches, et elle ne l’a jamais bien compris. Les joueurs, eux, peuvent le comprendre : ce sont les filles du forgeron. Le navire a donc bien atteint Nirn, même si aucune archive n’en parle, et les deux petites ont survécu. Si le groupe a encore un moyen de parler à Masser, laissez-lui annoncer la nouvelle à Jazhira.
        </p>
        <RuleBox title="Les engagements du bastion" label="Aide-mémoire">
          <p>
            Pendant la réunion du scénario 10, trois alliés avaient dit ce qu’ils attendaient de la Clé, c’est-à-dire du Pylône. Serena voulait qu’elle soit détruite, Calara la voulait intacte et Vedran réclamait les restes du colosse pour sa Maison. L’un des trois au moins a été déçu. Si le groupe lui avait annoncé franchement son choix, il vient en discuter. Si on lui avait menti, il est en colère et il a déjà raconté ce mensonge à d’autres avant de venir.
          </p>
          <p>
            Au scénario 8, le groupe a pu passer des accords avec cinq puissants. Ne faites revenir que ceux qui ont été conclus.
          </p>
          <p>
            Serena avait demandé un rapport chaque semaine, à remettre à Caeso. Il a compté tous ceux qui manquent, et c’est elle qui décide si elle y voit une faute. Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> avait pris la tablette dwemère en exigeant qu’on évite le scandale. Il la rend si rien ne s’est ébruité. Sinon, il nie l’avoir jamais reçue. Les apprentis de Calara, qui ont aidé à construire le vaisseau, réclament une place sur le prochain chantier.
          </p>
          <p>
            Silene avait interdit qu’on écrive son nom. Un papier le porte pourtant, et elle veut le récupérer ou savoir qui l’a écrit. Enfin, la Maison Redoran avait reçu une copie du journal dwemer. Elle a construit une machine d’après ces pages, et si le groupe avait donné une copie falsifiée, la machine ne marche pas comme prévu.
          </p>
          <p>
            Reste le fils de Tullus Adrio. Ce greffier de la Cité impériale vendait des noms à l’ennemi pour payer les remèdes de son petit garçon, malade des poumons, et le groupe a pu lui promettre de protéger l’enfant. S’il a tenu parole, le garçon va bien. Dans le cas contraire, c’est le père qui ouvre la porte, seul, et il ne les fait pas entrer.
          </p>
        </RuleBox>

        <BookHeading>Ceux qui manquent</BookHeading>
        <p>
          Un joueur dont le personnage est mort a droit lui aussi à son épilogue. Il choisit qui apprend la nouvelle et joue cette personne.
        </p>
        <p>
          Celui qui a perdu son ancre, c’est-à-dire le souvenir de la personne ou du lieu qui comptait le plus pour lui, joue la scène avec un autre joueur. Cet autre joueur incarne la personne oubliée, ou quelqu’un qui habite le lieu oublié. Il reconnaît le personnage tout de suite dans la rue, il lui prend les mains, il lui demande où il était passé. Le personnage est poli, il cherche, et il ne trouve pas.
        </p>
        <p>
          Gardez pour la fin celui qui est resté sur Masser, s’il y en a un. Un an a passé. Il a gravé un trait par jour sur l’accoudoir, à la suite de ceux de Jazhira, et il connaît par cœur les heures où l’on allume les lampes à Anvil. Ce jour-là, il entend des pas dans le puits. Quelqu’un a refait le voyage pour venir le voir. Demandez à la table qui descend, et ne reprenez la parole que lorsqu’ils auront fini.
        </p>
        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant qu’on peut quitter Nirn. L’Empire ressort les archives des Mananautes, ses anciens explorateurs du ciel. Alinor redessine ses Oiseaux du soleil et des Khajiits réclament le droit d’aller en pèlerinage sur leurs propres lunes. Au Marais noir, des Argoniens font pousser une coque. Il faudra un jour prendre la relève sur Masser, ou apprendre à vivre sous une lune fendue.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La dernière image">
        <p>
          Quand tout le monde a parlé, lisez ce dernier passage. Il se passe des années plus tard, à Fort Brisegrès, là où les personnages étaient enfermés au tout début. Puis refermez le livre.
        </p>
        <ALire>
          <p>
            C’est un soir ordinaire, dans la cour d’une petite prison, entre Cyrodiil et Lenclume. Le fort avait brûlé
            et on a fini par le reconstruire, sauf le mur du côté des écuries, où l’on voit encore des pierres noires.
            Un détenu arrivé le matin même regarde la lune par-dessus les remparts et demande au garde pourquoi elle a
            changé depuis son enfance.
          </p>
          <p>
            « Ça, c’est à cause des prisonniers du sous-sol, dit le garde. Ceux qui se sont évadés la nuit de l’incendie. »
          </p>
          <p>« Vous vous moquez de moi. »</p>
          <p>
            « Je vous assure que non. Ils étaient ici, dans votre couloir. » Il vérifie qu’aucun officier ne les
            regarde, il s’assoit sur la marche et il fait de la place à côté de lui. « Il pleuvait, cette nuit-là, à
            ce qu’on m’a raconté. »
          </p>
        </ALire>
      </BookSection>
    </ScenarioPage>
  )
}
