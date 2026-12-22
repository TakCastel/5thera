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
      <BookSection title="La dernière nuit">
        <p>
          Le Pylône est éveillé et le Numidium attend, un pied en l’air, que l’aube le touche. D’ici là, les
          personnages doivent décider ce qu’ils font de la machine. Ils peuvent la détruire, ou bien la reconfigurer
          et laisser quelqu’un sur Masser pour la tenir. Les deux solutions fonctionnent, et aucune n’est bonne pour
          tout le monde.
        </p>
        <p>
          Il n’y a plus personne à combattre ce soir. La séance se joue presque entièrement en paroles, avec un seul
          test par personnage au moment d’agir, après quoi chacun raconte ce qu’il est devenu. Vos joueurs vont
          peut-être se disputer pour de bon, sur ce qui compte pour leurs personnages, et toute la campagne servait
          à en arriver là. N’intervenez que pour rappeler un fait qu’ils auraient oublié.
        </p>
        <ALire>
          <p>
            Personne n’essaie plus de vous tuer. Vous restez pourtant debout, l’arme à la main, à guetter des pas
            dans le puits. La poussière du combat flotte encore à hauteur d’épaule. Quelqu’un s’est assis par terre
            et essaie de défaire une boucle avec des doigts qui n’obéissent plus. Vous allez l’aider.
          </p>
          <p>
            Au-dessus des anneaux, Nirn tourne très lentement. Il fait nuit sur Cyrodiil. On voit le petit point de
            laiton arrêté au milieu de la plaine et, loin à l’est, sur la mer, une ligne claire qui avance vers lui.
            Elle a encore du chemin à faire. Au pied de la colonne, la pierre s’est ouverte pendant l’éveil et
            découvre une sorte d’étau, juste à côté du siège usé que vous aviez vu en arrivant.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Préparer cette séance">
        <p>
          Relisez toutes vos notes avant que les joueurs n’arrivent. Il vous faut la Coque du vaisseau et l’ancre de
          chacun, choisie au scénario 12. Reprenez également les dettes, les accords passés au scénario 8, ainsi que
          ce que le groupe a promis au sujet de la Clé pendant le conseil du scénario 10. Dressez la liste des alliés
          encore en vie. Tout ce que nous leur faisons dire plus bas n’appartient qu’à eux. Si l’un d’eux est mort,
          personne ne prend sa place dans la conversation, et vous pouvez rappeler à la table ce qu’il aurait défendu.
        </p>
        <p>
          Rappelez aussi à la table que dans cette salle, les mensonges font pâlir les rayons. Ils l’ont vu avec
          Vaelion. Quand un personnage dira qu’il n’a pas peur, la lumière baissera, et tous les autres le sauront.
        </p>
        <RuleBox title="Le temps qu’il reste avant l’aube" label="Règle">
          <p>
            Le groupe dispose de 6 crans, ou de 4 si l’éveil a mal tourné. Chaque activité en coûte 1, qu’il s’agisse
            de souffler et de se soigner, d’étudier la machine, d’enterrer un mort ou d’avoir une conversation
            importante. Réparer le vaisseau coûte aussi un cran et rend 1 de Coque, avec l’aide d’Helvion ou en
            testant Savoir (Dwemers) DD 14. Le débat final ne coûte rien. Au dernier cran, il faut choisir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Quelques heures ensemble">
        <p>
          Les premiers crans se dépensent librement. Certains iront réparer le navire,
          d’autres voudront revoir Jazhira ou marcher jusqu’à la serre. Encouragez les scènes à deux, entre
          personnages, sans intervenir.
        </p>
        <p>
          Si <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est vivant, il est assis contre le mur et regarde
          l’image de Nirn. Il répond quand on lui parle, assez bas. S’il est mort, on trouve son carnet dans sa
          manche. Un vieux folio y est plié, celui qu’on avait arraché aux notes d’Irius et qui parlait du prix.
          L’archimage a recopié dessous les deux usages du Pylône sans ajouter le moindre commentaire.
        </p>

        <BookHeading>Ce que cela coûte</BookHeading>
        <p>
          Avant que le débat commence, la table doit tout savoir. Jazhira a déjà donné la première moitié du prix. Si
          le groupe est passé à côté, elle apparaît maintenant, la main posée sur le dossier du siège, et elle raconte
          ce qu’elle y a vécu. La seconde moitié vient d’<Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>,
          descendu du vaisseau dès que les tirs ont cessé, ou de{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>. Si aucun des deux n’a survécu, le carnet de Vaelion
          suffit.
        </p>
        <p>
          « Il faut que je vous dise quelque chose et vous n’allez pas aimer », commence Irius. Il a les yeux rouges.
          « Si on casse le Pylône, les lunes vont se dérégler. Les marées en dépendent, vous le savez. Les naissances
          des Khajiits aussi. Et la magie, en grande partie. »
        </p>
        <p>« Pendant combien de temps ? » demande Calara.</p>
        <p>« Des années. Je ne sais pas combien, je ne vais pas inventer un chiffre. »</p>
        <p>« Il y a six cents malades à l’hospice du Synode qui ne tiennent que par des sorts. »</p>
        <p>« Je sais, dit Irius. Ma sœur y travaille. »</p>
        <p>Si l’un des deux est absent, l’autre dit tout cela seul.</p>
        <RuleBox title="Les deux issues, à lire telles quelles" label="Règle">
          <p>
            Ne cachez rien et répondez franchement à toutes les questions. Le choix n’a de valeur que si les joueurs
            en connaissent le prix.
          </p>
          <p>
            Si l’on détruit le Pylône, le Numidium tombe pour toujours et personne ne pourra recommencer. Tous les
            personnages peuvent repartir. En échange, les lunes se dérèglent. Les marées noieront des ports. Des
            enfants khajiits naîtront sous des formes que nul ne saura prévoir. La magie reculera pendant des années,
            et des malades que l’on guérissait mourront.
          </p>
          <p>
            Si on le reconfigure, le Numidium est défait proprement, pièce par pièce, et Nirn ne sent presque rien. En
            échange, un personnage ou un allié prend le siège et ne quittera plus Masser. Il vivra, il pensera, il
            parlera à ceux qui viendront le voir. S’il se lève, les éclats du colosse se chercheront de nouveau, et un
            jour il faudra le remplacer. Le Pylône existera toujours, avec tous ceux qui voudront s’en emparer.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La discussion">
        <p>
          Vous n’aurez pas besoin des dés pour cette scène. Les alliés donnent leur avis une fois, puis ils se
          taisent, parce que cette décision revient aux joueurs. Aucun d’eux ne se propose de lui-même pour le
          siège. Si un personnage veut que l’un d’eux reste, il doit le lui demander en face, et la réponse dépend
          de ce que la campagne a fait de cette personne.
        </p>
        <p>
          Irius penche pour la reconfiguration. Si on lui demande de prendre le siège, il accepte beaucoup trop vite.
          Il dit qu’il a toujours rêvé de vivre ici, ce qui est vrai, puis il jure qu’il ne regrettera rien, et les
          rayons pâlissent. « Bon, reconnaît-il. Ma sœur, un peu. » Calara refuse qu’on détruise ce qu’on ne saurait
          pas refaire. Elle accepterait de rester si un personnage lui promettait de protéger ses apprentis des
          querelles du Synode, et elle voudrait qu’on lui répète leurs prénoms pour être sûre qu’on les a retenus.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, au contraire, veut tout casser. Elle a passé sa vie
          à voler des choses qu’on croyait bien gardées. « On mettra des soldats autour, et puis un traité, et dans
          vingt ans quelqu’un comme moi entrera par la fenêtre. » Quand on lui demande si elle prendrait le siège,
          elle secoue la tête. « Je tiendrais six mois. Ensuite j’ouvrirais à n’importe qui, pour avoir de la
          compagnie. Je préfère vous le dire. »
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> accepte si le groupe l’a rattrapé au scénario 13.
          Il en parle très simplement, car il estime que tout ce qu’il a vécu depuis lui a été donné en plus, et il
          demande seulement qu’on aille prononcer son nom devant les anciens de sa Maison. Si personne n’a tendu la
          main ce jour-là et qu’il s’en est tiré autrement, il refuse poliment.{' '}
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, lui, a peur et le dit. Il pose des questions
          pratiques, il veut savoir ce qu’on mange, si l’on dort, si l’on peut bouger les mains. « Et vous
          reviendriez ? Quelqu’un viendrait me remplacer, je veux dire, un jour ? Parce que si c’est oui, alors
          d’accord. Normalement, je devrais pouvoir. »
        </p>

        <BookHeading>La proposition de Vaelion</BookHeading>
        <p>
          S’il est encore en vie, l’archimage finit par prendre la parole. « Laissez-moi m’en charger, dit-il. Vous
          rentreriez tous. Je n’ai plus personne à retrouver en bas et je connais cette machine mieux que vous. Je la
          tiendrais bien. » Les rayons ne bougent pas, puisqu’il dit la vérité.
        </p>
        <p>
          Un joueur aura peut-être la présence d’esprit de lui demander ce qu’il ferait du Numidium. « Je finirais ce
          que j’ai commencé », répond-il après un temps, sans même essayer de le cacher. Si personne ne pose la
          question, Calara, Irius ou le carnet de l’archimage préviennent le groupe que celui qui tient le siège tient
          aussi le colosse. Et si la table accepte malgré tout, le Numidium se remet en marche sous ses ordres dès que
          le vaisseau a décollé.
        </p>

        <RuleBox title="S’ils cherchent une troisième solution" label="Conseil">
          <p>
            Encouragez-les, du moment que le prix ne disparaît pas. Une relève est possible. Quelqu’un prend le siège
            maintenant et les autres jurent de revenir, ce qui oblige à garder un vaisseau et donc à laisser à
            l’Empire la route des lunes. Jazhira ne peut plus tenir le Pylône, mais elle peut rester auprès de celui
            qui le tient, si on lui a dit la vérité sur sa caravane.
          </p>
          <p>
            On peut également retenir l’aube quelques jours avant de détruire la machine. Une personne occupe alors le
            siège le temps qu’on évacue les ports. Un personnage y laisse son ancre, un allié y laisse sa mémoire. Le
            reste du prix ne change pas.
          </p>
        </RuleBox>
        <p>
          Si la table est partagée, demandez à chacun d’aller poser une main sur l’étau ou sur le siège. Le vote ne
          contraint personne, un personnage peut agir seul et les autres peuvent essayer de l’en empêcher. S’ils
          n’arrivent pas à se convaincre, les deux joueurs lancent Discours ou Athlétisme, et en cas d’égalité,
          celui qui retient l’autre l’emporte.
        </p>
      </BookSection>

      <BookSection title="Le geste">
        <p>
          La décision est prise et la machine obéit. On ne refait pas l’éveil. Chaque joueur raconte comment son
          personnage aide, avec la compétence de son choix, celle qui montre le mieux qui il est devenu. Il fait un
          seul test, à DD 15. Le résultat ne remet pas la décision en cause et indique seulement ce que l’on perd en
          plus.
        </p>
        <RuleBox title="Quand un test est raté" label="Règle">
          <p>
            Le joueur choisit ce qu’il donne, et chaque prix ne peut servir que deux fois pour tout le groupe. Il peut
            sacrifier un point de Coque, et l’on entend aussitôt des plaques se détacher et tomber là-haut. Il peut
            laisser un allié se placer entre lui et le contrecoup. Cet allié en gardera une infirmité, que le joueur
            décrit. Ou bien il renonce à un souvenir. Il raye son ancre de sa feuille, et son personnage est désormais
            le seul à ne plus savoir de quoi il s’agissait.
          </p>
          <p>
            Celui qui prend le siège ne lance rien. Il doit dire oui sans que les rayons pâlissent. S’il hésite,
            attendez-le.
          </p>
        </RuleBox>
        <p>
          Si le groupe détruit le Pylône, on glisse le fragment dans l’étau et les mâchoires se referment. La note
          monte, devient insupportable, puis s’arrête. Une fissure bleue s’ouvre d’un bout à l’autre de Masser, et il
          faut courir. Jazhira tient la porte ronde pendant que tout le monde passe. Quelqu’un lui criera sûrement de
          venir. « Celle-ci est chez elle, répond-elle. Allez, sortez, la porte est lourde ! »
        </p>
        <p>
          Si le groupe reconfigure la machine, les rayons se replient l’un après l’autre sur la personne assise. Elle
          ferme les yeux. Quand elle les rouvre, demandez au joueur, ou racontez vous-même, ce qu’elle voit de Nirn :
          un marché qu’on installe, une rue où il pleut. Au milieu de la plaine, le pied de laiton tombe en morceaux,
          et le village qui se trouvait dessous a encore ses toits. Les gens sortent. Ils regardent en l’air et ils ne
          peuvent pas savoir que quelqu’un les voit.
        </p>

        <BookHeading>Rentrer</BookHeading>
        <p>
          Accordez une dernière conversation à ceux qui se séparent. Si les joueurs ne savent pas par où commencer,
          demandez à celui qui reste ce qu’il veut garder avec lui, et à qui il faudra apporter la nouvelle.
        </p>
        <p>
          Regardez ensuite la Coque. Avec 2 ou plus, l’Espoir de Cyrodiil peut repartir. Si le Pylône est détruit, son
          cœur s’éteint pendant la descente et l’on termine en vol plané, avec un test de groupe d’Athlétisme ou de
          Survie DD 14. En cas d’échec, chacun encaisse 2d6 dégâts et le vaisseau ne volera plus.
        </p>
        <p>
          Avec 0 ou 1, tout dépend de ce qu’on a choisi. Si le Pylône a été reconfiguré, la personne assise peut
          ouvrir un passage, une fois seulement. Il donne sur un pré, à deux lieues du bastion. Elle doit le tenir
          jusqu’à ce que le dernier soit passé, et rien ne l’empêcherait de se lever pour les suivre. Si le
          Pylône est détruit, il reste l’épave dorée de l’Oiseau du soleil et ce qu’on pourra en tirer. Ils
          rentreront au bout de plusieurs mois. Demandez aux joueurs comment ils ont tenu tout ce temps, et ce que
          Nirn est devenue sans nouvelles d’eux.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Le geste, pour détruire',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage épargne quelque chose à Nirn. Le joueur nomme un port, un peuple ou un malade, qui sera sauvé.',
            echec: 'Il paie avec le vaisseau, un allié ou un souvenir.'
          },
          {
            situation: 'Le geste, pour reconfigurer',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le personnage laisse un cadeau à celui qui reste : un livre, un air de musique, une plante, une habitude.',
            echec: 'Il paie avec le vaisseau, un allié ou un souvenir.'
          },
          {
            situation: 'Étudier la machine avant de choisir',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'Elle répond à une question précise sur l’une des deux issues. Tous les personnages gagnent +2 au geste.',
            echec: 'La réponse vient quand même, avec une vision de la personne que le personnage aime le plus, dans l’issue qu’il redoute.'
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
          Si le Pylône est détruit, le Domaine perd son arme et la moitié de ses mages, et la guerre s’éteint faute de
          moyens. Dans les temples, les guérisseurs réapprennent à se servir des plantes. La lune rouge porte une
          cicatrice bleue et les pêcheurs ne se fient plus à leurs tables de marées. Partout, on remercie les
          personnages. Dans certains ports, on leur demande aussi s’ils savaient ce qui allait arriver. En jeu, toute
          magie coûte le double pendant les années qui suivent.
        </p>
        <p>
          S’il a été reconfiguré, le Numidium se démonte tout seul et les paysans retrouveront des engrenages dans
          leurs champs pendant un siècle. La guerre s’arrête sur une trêve, avec un Domaine intact et humilié. Par
          nuit claire, on voit un point bleu sur Masser et les enfants lui ont donné un nom. La légate{' '}
          <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> voudrait installer une garnison là-haut.{' '}
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> voudrait que personne n’en parle. Celui qui est assis dans
          le siège a sûrement un avis, et il faudra penser à le lui demander.
        </p>
        <p>
          Reste le cas où l’aube arrive sans que personne ait choisi. Prévenez clairement la table au dernier cran,
          car c’est la pire des fins. Le pied de laiton se pose, le Numidium reprend sa marche et Nirn se défait ville
          après ville sous les yeux de ceux qui sont sur la lune. La campagne peut continuer, avec une poignée de
          réfugiés, une serre de sucrelune, un vaisseau à réparer et un monde à reprendre. Des textes apocryphes
          appellent cette catastrophe <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>
          Gardez au moins une heure pour les épilogues. Prenez un personnage à la fois, environ cinq minutes, un an
          après les événements. Le joueur raconte, et vous jouez les gens qu’il rencontre. Pour l’aider à démarrer,
          demandez-lui où il se trouve quand il lève les yeux vers Masser. Demandez-lui ensuite qui est venu le voir
          et ce qu’il cache à cette personne. Finissez par ce qu’il a fait de tout ce qu’il sait du ciel, s’il l’a
          donné, brûlé ou gardé pour lui. Puis choisissez dans vos notes une promesse ou une dette, et faites-la
          entrer.
        </p>

        <BookHeading>Ceux qui frappent à la porte</BookHeading>
        <p>
          Un clerc de la Légion rouvre le dossier d’arrestation d’un personnage, celui de Brisegrès, et lui tend la
          plume pour qu’il corrige le motif. S’rifa, si elle a survécu, vient rendre quelque chose qu’elle avait volé,
          et elle est affreusement gênée. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, s’il est libre, vient
          rechercher sa moitié de taille d’os et reste dîner. S’il avait été emmené à Alinor, une lettre arrive avec
          la liste des prisonniers libérés, et vous décidez si son nom y figure.
        </p>
        <p>
          Celui qui avait donné son nom au kynreeve l’entend un soir frapper à la porte. Le Drémora n’a pas changé.
          Il demande un service, un seul, et c’est au joueur d’imaginer lequel. Vaelor, s’il court encore, envoie
          une page blanche avec une adresse, parce qu’il cherche un employeur. Quant à Lucan Meroval, s’il n’a
          jamais été pris, il est devenu un fonctionnaire apprécié de tous. Un personnage venu pour une formalité
          reconnaît sa voix dans le bureau du bout du couloir, en train de rassurer une vieille dame.
        </p>
        <p>
          Si Vedran est mort, quelqu’un doit porter sa chevalière en Morrowind. C’est sa fille qui ouvre. Elle a son
          nez, et sa façon de se tenir très droite, et elle demande si son père a eu peur. Et pour tenir la promesse
          faite à Jazhira, on peut aller jusqu’en Elsweyr, où une très vieille Khajiite connaît une berceuse qui parle
          d’une tante partie vivre dans la lune. Elle la tient de sa grand-mère, qui la tenait de la sienne. Il y a un
          dernier couplet qu’elle n’a jamais bien compris, à propos de deux petites filles qui descendent du ciel avec
          du grain plein les poches. Si le groupe a encore un moyen de parler à Masser, laissez-lui cette scène.
        </p>
        <RuleBox title="Les engagements du bastion" label="Aide-mémoire">
          <p>
            Au conseil du scénario 10, Serena voulait que la Clé soit détruite, Calara la voulait intacte et Vedran
            réclamait les restes du colosse. L’un des trois au moins a été déçu. S’il a été prévenu en face, il
            viendra s’expliquer avec les personnages. Si on lui a menti, il aura parlé d’eux à d’autres avant de
            venir.
          </p>
          <p>
            Pour les accords du scénario 8, ne faites revenir que ceux qui ont été conclus. Caeso a compté les
            rapports hebdomadaires qui manquent, et c’est Serena qui décide si elle y voit une
            faute. <Pnj slug="councilor-vicentius-daro">Daro</Pnj> rend la tablette si aucun scandale n’a éclaté ;
            sinon, il nie l’avoir jamais reçue. Les apprentis de Calara réclament une place sur le prochain
            chantier. Silene veut récupérer le seul papier qui porte son nom, ou savoir qui l’a écrit, tandis que la
            maison Redoran a construit quelque chose d’après le journal copié, qu’il soit juste ou faux.
          </p>
          <p>
            Reste le fils de Tullus Adrio. Il va bien si les personnages ont tenu la promesse faite au greffier. Dans le cas
            contraire, c’est le père qui ouvre, et il ne les fait pas entrer.
          </p>
        </RuleBox>

        <BookHeading>Ceux qui manquent</BookHeading>
        <p>
          Un joueur dont le personnage est mort a droit lui aussi à son épilogue. Il choisit qui apprend la nouvelle
          et joue cette personne. Celui qui a perdu son ancre ne raconte pas seul. Un autre joueur incarne la personne
          oubliée, ou quelqu’un qui habite le lieu oublié, et le reconnaît tout de suite dans la rue. Il lui prend les
          mains, il lui demande où il était passé. Le personnage est poli, il cherche, et il ne trouve pas.
        </p>
        <p>
          Gardez pour la fin celui qui est resté sur Masser. Un an a passé. Il a gravé ses traits sur l’accoudoir, à
          la suite de ceux de Jazhira, et il connaît par cœur les heures où l’on allume les lampes à Anvil. Ce
          jour-là, il entend des pas dans le puits. Demandez à la table qui descend, et ne reprenez la parole que
          lorsqu’ils auront fini.
        </p>
        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant que le ciel se traverse. L’Empire ressort les archives des Mananautes,
            Alinor redessine ses Oiseaux du soleil et des Khajiits réclament le droit d’aller en pèlerinage sur leurs
            propres lunes. Au Marais noir, des Argoniens font pousser une coque. Il faudra un jour prendre la relève
            sur Masser, ou apprendre à vivre sous une lune fendue.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La dernière image">
        <p>Quand tout le monde a parlé, racontez encore une chose, puis refermez le livre.</p>
        <ALire>
          <p>
            C’est un soir ordinaire, dans la cour d’une petite prison, entre Cyrodiil et Lenclume. Le fort avait brûlé
            et on a fini par le reconstruire, sauf le mur du côté des écuries, où l’on voit encore des pierres noires.
            Un détenu arrivé le matin même regarde la lune par-dessus les remparts et demande au garde pourquoi elle a
            changé depuis son enfance.
          </p>
          <p>« Ça, c’est à cause des gens du sous-sol », dit le garde.</p>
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
