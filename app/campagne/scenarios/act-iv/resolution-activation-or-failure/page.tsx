import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Prix de l’aube' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="L’essentiel">
        <p>
          Vaelion est battu. Les personnages ont réveillé le Pylône, la vieille machine cachée sous la lune rouge, et elle a figé le Numidium au milieu de Cyrodiil, un pied en l’air. Mais elle ne retiendra ce géant de métal que jusqu’au lever du jour.
        </p>
        <p>
          Il leur reste une nuit pour en finir, et deux façons de le faire. S’ils détruisent le Pylône, le colosse tombe, mais le monde entier le paie pendant des années. S’ils changent son réglage, le colosse se démonte, mais quelqu’un doit rester assis sur la lune jusqu’à la fin de sa vie. Dans ce chapitre, on dit « reconfigurer ».
        </p>
        <p>
          Ce soir, on ne se bat plus. Le groupe décide, puis il rentre. Un an passe, et chacun raconte ce que son personnage est devenu.
        </p>
      </BookSection>

      <BookSection title="La dernière nuit sur la lune rouge">
        <p>
          D’habitude, le colosse s’arrête quand Masser, la lune rouge, brille au-dessus de lui. Ce soir, il n’en reste qu’un croissant trop mince. Le Pylône fait le reste, avec la force du fragment, le petit cristal bleu de l’Airain creux.
        </p>
        <p>
          Au matin, le cristal sera vide, le soleil effacera le croissant et le colosse reposera son pied. La nuit d’après sera sans lune, et plus rien ne pourra l’arrêter.
        </p>
        <p>
          Montrez deux choses aux joueurs. Au pied de la colonne se trouve un vieux siège de pierre, usé par
          quelqu’un qui y a passé sa vie. À sa droite, un étau vient de s’ouvrir dans la roche, avec deux mâchoires larges comme la main.
        </p>
        <p>
          Si quelqu’un s’assoit dans le siège, la machine reste en marche. Si on broie le fragment dans l’étau, elle est détruite.
        </p>
        <p>
          Rappelez aussi que les rayons de la colonne pâlissent quand quelqu’un ment dans cette salle. Un
          personnage qui jure qu’il n’a pas peur ne trompera personne.
        </p>

        <BookHeading>Les promesses emportées sur la lune</BookHeading>
        <p>
          Avant la séance, notez la Coque du vaisseau et les alliés encore en vie sur Masser. Retrouvez aussi
          l’ancre de chaque personnage, le lieu ou la personne qu’il a cherché des yeux en quittant Nirn. Cette nuit, la machine pourrait la lui faire oublier.
        </p>
        <p>
          Relisez enfin ce que le groupe a promis aux puissants de la Cité impériale, et ce qu’il leur a dit
          du Pylône. Ils s’en souviennent très bien.
        </p>
        <RuleBox title="Les heures avant l’aube" label="Règle">
          <p>
            Dessinez une horloge de 6 crans, ou de 4 si tout le groupe est tombé pendant le combat contre
            Vaelion. Se soigner, réparer, enterrer un mort ou parler longtemps coûte 1 cran. Quand les
            personnages se séparent, tout ce qu’ils font en même temps ne coûte qu’un seul cran.
          </p>
          <p>
            <strong>Le débat.</strong> Il est gratuit. Laissez-le durer.
          </p>
          <p>
            <strong>Dernier cran.</strong> Le jour touche presque la plaine. Laissez la table finir sa discussion, puis le groupe doit agir.
          </p>
        </RuleBox>
        <Autrement titre="Si le Pylône n’a jamais arrêté le colosse">
          <p>
            C’est le cas si le fragment a été détruit ou perdu au scénario 14, ou si le groupe a refusé deux fois de partir pour la lune au scénario 10. Allez directement à « L’aube sans réponse ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Veillée sous la coupole">
        <ALire>
          <p>
            Vous êtes encore debout, l’arme à la main, à écouter le puits. Personne ne vient. À côté de
            vous, un compagnon s’est assis par terre et se bat avec une boucle de son armure. Ses doigts
            tremblent trop. Vous vous accroupissez pour l’aider.
          </p>
          <p>
            Au-dessus de la colonne, l’image de Nirn tourne lentement. Un point de laiton brille au milieu
            de la plaine. C’est le colosse, un pied en l’air. Il y a des toits en dessous. Loin à l’est, sur
            la mer, une ligne claire avance.
          </p>
        </ALire>
        <p>Un joueur va demander ce que deviennent les gens du village, sous le pied. Ils ont la nuit pour s’enfuir.</p>
        <p>
          Puis laissez la table souffler. Tant que le Pylône est éveillé, on respire partout, et on peut remonter au dortoir, à la serre ou au vaisseau. Choisissez deux personnages et demandez à leurs joueurs
          ce qu’ils n’ont jamais eu le temps de se dire.
        </p>
        <Choix
          options={[
            {
              quoi: 'Réparer l’Espoir de Cyrodiil',
              test: 'Savoir (Dwemers) DD 14',
              prix: '1 cran',
              suite: 'Le vaisseau regagne 1 point de Coque. Il en faut au moins 2 pour rentrer. Si l’artificier Helvion est là, il s’en charge sans jet.',
              rate: 'la réparation finit par tenir, mais elle prend 1 cran de plus.'
            },
            {
              quoi: 'Étudier la machine',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              prix: '1 cran',
              suite: 'Répondez franchement à une question sur l’une des deux solutions. Tout le groupe aura +2 au moment d’agir.',
              rate: 'vous répondez quand même. Mais la machine montre au personnage ce que deviendrait son ancre en un an, avec la solution qui lui fait le plus peur.'
            }
          ]}
        />
        <Autrement titre="Si les lames tournent encore dans le puits">
          <p>
            Le savant Irius descend du vaisseau et les arrête au passage, avec le volant du premier palier. S’il est mort, la première personne qui remonte doit atteindre ce volant : Athlétisme DD 14, ou 1d10 dégâts.
          </p>
        </Autrement>

        <BookHeading>L’archimage vaincu</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion</Pnj> est assis contre le mur, les mains ouvertes sur les genoux. Il voulait un monde où la guerre ne lui aurait pas pris ses élèves. Il sait qu’il a perdu, et il répond à voix basse quand on lui parle.
        </p>
        <Autrement titre="Si Vaelion est mort">
          <p>
            On trouve un carnet dans sa manche. Il y a glissé la page arrachée, celle qui manquait au livre d’Irius, et elle donne le prix de la machine. Vaelion a recopié ce prix de sa main et n’a rien écrit dessous.
          </p>
        </Autrement>

        <BookHeading>La justicière sans maître</BookHeading>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> attend dans l’observatoire, son épée posée par terre devant elle. C’est
          elle qui menait l’attaque de Fort Brisegrès, la première nuit. Son navire s’est écrasé à une heure de marche. Sa robe
          claire est grise de cendre.
        </p>
        <p>
          « Je voudrais une place à bord. Je sais ce que j’ai fait dans votre fort. J’ai deux sœurs à Alinor
          et elles n’ont que moi. » Quelques mages de son camp attendent dans l’épave et ne demandent qu’à se rendre. En se serrant, tout le monde tient à bord de l’Espoir.
        </p>
        <Autrement titre="Si Larethil s’est battue jusqu’au bout">
          <p>
            Si elle a survécu, elle s’est cachée dans l’épave. Le groupe peut aller l’y chercher pour 1 cran. Il la trouve assise contre la coque, trop fatiguée pour lever son arme.
          </p>
        </Autrement>

        <BookHeading>La dernière habitante de Masser</BookHeading>
        <p>
          Jazhira raccommode ses hamacs dans le dortoir. C’est le fantôme d’une vieille Khajiite. Elle a passé sa vie dans le siège du Pylône pour que les siens aient de l’air, et elle y est morte il y a des siècles. Un joueur lui demandera sans doute si
          elle a regretté.
        </p>
        <p>
          « Certains jours, oui. Surtout quand les petits jouaient en haut et que Jazhira les entendait sans
          les voir. Et puis quelqu’un descendait lui raconter sa journée, et ça allait mieux. » Elle coupe son
          fil avec les dents. « Il ne faut pas laisser la personne toute seule. »
        </p>
      </BookSection>

      <BookSection title="Le secret de la page arrachée">
        <p>
          Jouez cette scène quand il ne reste que deux crans, ou plus tôt si un joueur s’approche du siège ou de l’étau. Elle ne
          coûte rien. Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> et la magistère{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> viennent d’examiner la colonne. Irius a les yeux rouges.
        </p>
        <p>
          « Vous n’allez pas aimer. Le Pylône tient le colosse, et il tient aussi les lunes. Si on le casse,
          tout prend le choc. Le colosse se brise, très bien. Mais les lunes se dérèglent. Et les marées suivent les lunes. Les enfants khajiits aussi, avant de naître. Et une bonne partie de la magie. »
        </p>
        <p>« Longtemps ? » demande Calara.</p>
        <p>« Des années. Je ne sais pas combien, je ne vais pas inventer un chiffre. »</p>
        <p>« J’ai six cents malades à l’hospice de la Cité impériale. Ce sont nos sorts qui les gardent en vie. »</p>
        <p>« Je sais, dit Irius. Ma sœur y travaille. »</p>
        <RuleBox title="Le prix des deux solutions" label="À dire aux joueurs">
          <p>Dites tout, même s’ils ne posent pas la question.</p>
          <p>
            <strong>Détruire le Pylône.</strong> Le Numidium est brisé pour toujours et tout le monde peut rentrer. Le village sous son pied est écrasé. La mer noie des ports. Les lunes décident de la forme des enfants khajiits, et ils naîtront au hasard. La magie s’affaiblit pendant des années et des malades en meurent.
          </p>
          <p>
            <strong>Reconfigurer le Pylône.</strong> Le Numidium se démonte pièce par pièce et Nirn ne sent presque rien. Un
            personnage ou un allié s’assoit dans le siège et y passe sa vie. La machine le nourrit, mais il vieillit. Il voit Nirn de là-haut et il peut parler avec ses visiteurs.
          </p>
          <p>
            <strong>Le siège vide.</strong> Si le gardien se lève ou meurt sans remplaçant, le colosse se rassemble. Quelqu’un devra donc prendre la suite un jour.
          </p>
          <p>
            <strong>Le colosse obéit au siège.</strong> La personne assise peut le garder en morceaux, mais aussi le remettre debout et le faire marcher. Il faut quelqu’un de confiance.
          </p>
        </RuleBox>
        <Autrement titre="Si Irius ou Calara n’est plus là">
          <p>
            S’il en reste un, il parle seul. S’ils manquent tous les deux, le groupe lit la page arrachée, dans le carnet de Vaelion. Si l’archimage est en vie, il tend le carnet lui-même.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a jamais rencontré Jazhira">
          <p>
            Le fantôme d’une vieille Khajiite apparaît à côté du siège. Elle raconte qu’elle y est restée assise pendant des années. Un soir, elle s’est endormie et la machine s’est arrêtée. Depuis, ses mains passent à travers la pierre et elle ne comprend pas pourquoi. Laissez les joueurs deviner.
          </p>
        </Autrement>

        <BookHeading>Les questions qui viendront</BookHeading>
        <p>
          « On ne peut pas casser la machine demain ? » Non. À l’aube, elle aura lâché le colosse. Si on la casse après, on abîme les lunes pour rien et le géant continue à marcher.
        </p>
        <p>
          « Et fondre les morceaux, après ? » Calara y a pensé. Ce géant est fait d’éclats pris dans plusieurs
          histoires du monde. Si on fond une pièce ici, il en reste une ailleurs, et elle reviendra le jour où le siège sera vide.
        </p>
        <p>
          « Alors choisissons une histoire où il n’a jamais existé. » Irius secoue la tête. « Vaelion voulait
          faire ça. Mais c’est tout le monde qui change, avec d’autres gens dedans. Nous n’y serions peut-être pas. »
        </p>
        <p>
          Si les joueurs insistent, leurs personnages se réveillent dans un monde sans Empire, où ils ne se sont jamais croisés. Lisez « Un rocher sous la pluie ».
        </p>
      </BookSection>

      <BookSection title="Conseil au pied du Pylône">
        <p>
          Les alliés donnent leur avis une fois, puis ils se taisent. Vos joueurs vont peut-être se disputer
          pour de bon. Laissez faire, et rappelez seulement les faits oubliés.
        </p>

        <BookHeading>Ceux qui pourraient rester</BookHeading>
        <p>Aucun allié ne se propose de lui-même. Il faut lui poser la question en face.</p>
        <p>
          <strong>Irius</strong> veut reconfigurer. Il accepte le siège beaucoup trop vite. « J’ai toujours rêvé de vivre ici. Je
          ne regretterai rien. » Les rayons pâlissent. « Bon. Ma sœur, un peu. » Il restera quand même.
        </p>
        <p>
          <strong>Calara</strong> veut reconfigurer aussi. Elle restera si on lui promet de veiller sur Aude, Corvus et Tibère,
          ses trois apprentis, qui attendent à bord. Elle fait répéter les prénoms.
        </p>
        <p>
          <strong>
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
          </strong>{' '}
          pense devoir la vie au groupe, qui l’a rattrapé au-dessus du cratère. Il dit oui. « Vous irez prononcer mon nom devant les anciens de ma Maison. Et
          vous expliquerez à ma fille pourquoi je ne suis pas rentré. »
        </p>
        <p>
          <strong>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>
          </strong>{' '}
          a peur et ne le cache pas. « On mange quoi ? On peut bouger les mains ? Et quelqu’un viendrait me remplacer, un jour ?
          Alors d’accord. Normalement, je devrais pouvoir. » Il s’assoira si on lui promet cette relève et si les rayons ne pâlissent pas.
        </p>

        <BookHeading>L’espionne qui veut tout casser</BookHeading>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> a passé sa vie à voler des choses bien gardées. « Si vous laissez cette machine debout, on mettra des soldats autour. Et dans vingt ans, quelqu’un comme moi entrera quand même. »
        </p>
        <p>
          Quand on lui propose le siège, elle rit. « Je tiendrais six mois. Après, j’ouvrirais à n’importe qui pour avoir de la
          compagnie. » Si elle est morte au scénario 14, rappelez vous-même son avis à la table.
        </p>

        <BookHeading>L’offre du vieil archimage</BookHeading>
        <p>
          Vaelion attend que tout le monde ait parlé. « Laissez-moi m’asseoir. Vous rentreriez tous. Je n’ai
          plus personne à retrouver en bas et je connais cette machine mieux que vous. Je la tiendrais bien. »
        </p>
        <p>
          Les rayons ne bougent pas, il dit la vérité. Mais il n’a pas dit qu’il démonterait le colosse. Si on lui pose la question, il répond franchement : « Je finirais ce que j’ai commencé. » Il effacerait
          l’Empire. Si aucun joueur n’y pense, un allié pose la question.
        </p>

        <RuleBox title="S’ils cherchent un autre chemin" label="Conseil">
          <p>Accueillez leurs idées, du moment qu’il reste un prix à payer. En voici deux qui marchent.</p>
          <p>
            <strong>La relève.</strong> Quelqu’un s’assoit et les autres jurent de revenir prendre sa place. Il faudra garder un
            vaisseau en état, et l’Empire connaîtra le chemin des lunes. Si on a dit à Jazhira que les siens ne reviendront pas, elle tiendra compagnie au gardien. Sinon, elle passe ses journées à les attendre.
          </p>
          <p>
            <strong>Quelques jours de plus.</strong> Quelqu’un s’assoit et un compagnon reste avec lui. Les autres rentrent faire évacuer les ports, si le vaisseau peut voler. Ensuite le gardien ouvre un passage vers Nirn, le compagnon ferme l’étau et ils sautent tous les deux.
          </p>
          <p>
            Les lunes et la magie en souffrent comme prévu. Et le siège ne rend pas tout : un personnage y laisse son ancre, un allié toute sa mémoire.
          </p>
        </RuleBox>

        <BookHeading>Une main sur la pierre</BookHeading>
        <p>
          Si la table tourne en rond, demandez à chacun de poser une main sur l’étau ou sur le siège. Tout
          le monde voit qui pense quoi, et la conversation repart. Ce vote n’oblige personne.
        </p>
        <Choix
          titre="Si quelqu’un n’attend pas les autres"
          options={[
            {
              quoi: 'Agir seul',
              test: 'Discours ou Athlétisme, contre le joueur qui veut le retenir',
              suite: 'Le personnage attrape le fragment ou s’assoit avant qu’on le retienne. En cas d’égalité, on le retient. On ne lance qu’une fois.',
              rate: 'la main d’un ami se referme sur son bras.'
            },
            {
              quoi: 'Donner le siège à Vaelion',
              suite: 'Il laisse partir le groupe, et lui ouvre un passage magique si le vaisseau ne vole plus. Puis le colosse se remet en marche et le monde sans Empire remplace le leur. Lisez « Un rocher sous la pluie ».'
            }
          ]}
        />
        <p>
          Il reste à décider du sort de Vaelion. Si on veut le faire juger sur Nirn, il se laisse emmener. Si on le laisse là et qu’on détruit le Pylône, il ne se lève pas et il meurt sous la voûte.
        </p>
        <p>
          S’il y a un gardien, Vaelion peut aussi vieillir près de lui, à l’observatoire. Il ne fera plus de mal à personne.
        </p>
      </BookSection>

      <BookSection title="La dernière heure avant l’aube">
        <p>
          Le groupe réussira ce qu’il a décidé. Les dés disent seulement ce que ça lui coûte. Chaque joueur raconte comment son personnage aide et fait un seul jet, avec la compétence qui montre le mieux ce qu’il est devenu.
        </p>
        <Choix
          titre="Aider à sa façon"
          options={[
            {
              quoi: 'Détourner un rayon de l’étau',
              test: 'Au choix du joueur, DD 15',
              suite: 'Seulement si on détruit le Pylône. Le personnage protège du choc un coin de Nirn. Son joueur nomme un port, un peuple ou les malades d’un hospice.',
              rate: 'la machine lui prend quelque chose.'
            },
            {
              quoi: 'Pousser les anneaux autour du siège',
              test: 'Au choix du joueur, DD 15',
              suite: 'Seulement si on le reconfigure. Le personnage laisse un cadeau au gardien : un livre, une plante, un air de musique.',
              rate: 'la machine lui prend quelque chose.'
            }
          ]}
        />
        <RuleBox title="Ce que la machine prend" label="Règle">
          <p>Après un jet raté, le joueur choisit une de ces trois pertes. Chacune peut servir deux fois au maximum pour tout le groupe.</p>
          <p>
            <strong>Le vaisseau.</strong> La secousse lui arrache des plaques, là-haut. Coque -1. Impossible quand elle est déjà à 0.
          </p>
          <p>
            <strong>Un allié.</strong> Il se met entre le personnage et la décharge. Il survit, avec une infirmité que le joueur
            décrit.
          </p>
          <p>
            <strong>Un souvenir.</strong> Le personnage raye son ancre de sa feuille. Ses compagnons s’en souviendront à sa place.
          </p>
          <p>
            <strong>Le gardien</strong> ne lance pas de dé. Il dit à voix haute qu’il accepte. S’il ne le pense pas, les rayons pâlissent. S’il hésite, attendez-le.
          </p>
        </RuleBox>

        <BookHeading>La nuit où la lune se fendit</BookHeading>
        <p>Le groupe détruit le Pylône. Demandez qui ferme l’étau, puis lisez.</p>
        <ALire>
          <p>
            Le cristal résiste, puis il cède d’un coup et tombe en poussière bleue. La note de la colonne
            monte jusqu’à vous faire mal aux dents, puis elle s’arrête. Sur l’image de Nirn, le colosse penche,
            se casse à la taille et disparaît dans un nuage de poussière.
          </p>
          <p>
            L’image s’éteint. Le sol se fend sous vos pieds et une lumière bleue sort de la fissure. Elle court sur le mur et atteint la voûte. Une première pierre tombe.
          </p>
        </ALire>
        <p>
          Tout le monde court. Ne demandez aucun jet, ils ont déjà payé. En haut du puits, Jazhira retient la
          lourde porte ronde à bout de bras. Le Pylône, en s’éveillant, lui a rendu assez de force pour ça.
          Quelqu’un lui criera de venir. Elle secoue la tête. « Jazhira est chez elle. Allez, sortez, la porte est lourde ! »
        </p>

        <BookHeading>Un gardien pour Masser</BookHeading>
        <p>Le groupe reconfigure le Pylône. Demandez au gardien comment il s’assoit, puis lisez.</p>
        <ALire>
          <p>
            Les rayons se replient un par un et viennent se poser sur la personne assise. Elle ferme les
            yeux. La colonne baisse d’un ton, puis d’un autre, et trouve une note grave qui ne s’arrête
            plus.
          </p>
          <p>
            Sur l’image de Nirn, le pied du colosse se défait au-dessus du village. Les pièces de laiton
            descendent vers les champs, aussi lentement que des plumes. Les toits sont toujours là. Des gens
            sortent sur la route et lèvent la tête.
          </p>
        </ALire>
        <p>
          Le gardien rouvre les yeux et voit Nirn d’en haut, comme un oiseau. Demandez à son joueur ce qu’il regarde en
          premier. Si c’est Irius, il cherche la fenêtre de l’hospice où travaille sa sœur. Si c’est Vedran, la maison de sa fille.
        </p>
        <p>
          Laissez au gardien et à ses compagnons une dernière conversation. Qu’est-ce que le gardien veut garder avec lui ? À qui faut-il
          annoncer la nouvelle ?
        </p>

        <BookHeading>L’aube sans réponse</BookHeading>
        <p>
          Si le groupe refuse de détruire la machine et que personne ne veut s’asseoir, dites calmement que l’aube arrive et que c’est la pire des fins. S’il s’envole sans avoir choisi, il la verra depuis le pont du navire.
        </p>
        <p>
          La ligne du jour touche la plaine. Le colosse repose son pied et le village disparaît. La nuit
          suivante est sans lune. Le géant marche, et derrière lui les villes changent de nom, puis de rues,
          puis d’habitants. Au bout de trois jours, plus personne ne reconnaît le monde.
        </p>
        <p>
          Arrêtez-vous là et lisez « Un rocher sous la pluie », ou continuez la partie avec les derniers survivants. Ils sont une poignée sur la lune, avec une serre qui leur donne de l’air et un vaisseau à réparer. Des textes écrits en marge des jeux appellent cette catastrophe <em>Landfall</em>.
        </p>
      </BookSection>

      <BookSection title="Le long retour vers Nirn">
        <p>
          Pour redescendre, un navire se laisse tomber vers Nirn. Regardez la Coque et jouez la scène qui
          correspond.
        </p>

        <BookHeading>L’Espoir redescend du ciel</BookHeading>
        <p>
          Avec 2 de Coque ou plus, l’Espoir de Cyrodiil décolle. Avec un gardien sur Masser, le voyage dure une
          nuit tranquille. Laissez les joueurs regarder la lune s’éloigner, et le petit point bleu au fond du
          cratère.
        </p>
        <p>
          Si le Pylône est détruit, le cœur du navire s’éteint en pleine descente et il faut planer. C’est un
          jet de groupe, Athlétisme ou Survie DD 14. S’il est réussi, l’Espoir glisse sur un lac et s’arrête
          dans les roseaux. S’il est raté, il laboure un champ et ne volera plus. Chacun reçoit 2d6 dégâts,
          mais personne n’en meurt.
        </p>

        <BookHeading>Une porte ouverte sur un pré</BookHeading>
        <p>
          Avec 0 ou 1 de Coque, le navire ne décolle pas. Mais s’il y a un gardien, il peut ouvrir un passage vers Nirn, une seule fois. De l’autre côté, on voit un pré mouillé, à deux lieues du bastion.
        </p>
        <p>
          Le gardien tient la porte ouverte et regarde ses compagnons passer un par un. Rien ne l’empêche de se lever et de les suivre. Laissez le silence durer. L’Espoir reste sur Masser, et il faudra construire
          un autre navire pour revenir.
        </p>

        <BookHeading>Des mois dans la cendre</BookHeading>
        <p>
          Si la Coque est à 0 ou 1 et que le Pylône est détruit, personne ne peut ouvrir de passage. Il reste l’épave de l’Oiseau du soleil, à une
          heure de marche vers l’ouest. La serre donne encore de l’air, et on y dort. Dehors, on se relaie avec la lanterne. Avec les pièces des deux navires, on finit par en refaire un, au bout
          de plusieurs mois.
        </p>
        <p>Demandez à chacun ce qui l’a fait tenir, et avec qui il s’est fâché. Sur Nirn, on les croyait morts.</p>
      </BookSection>

      <BookSection title="Matin devant le bastion">
        <p>Tous les chemins finissent à pied, devant le bastion d’où ils étaient partis.</p>
        <ALire>
          <p>
            Vous marchez dans l’herbe et vous aviez oublié son odeur. Sur la lune, vous ne pesiez presque
            rien. Ici, vos jambes sont si lourdes que vous vous arrêtez tous les cent pas. Le jour se lève.
            Quelqu’un a laissé une lanterne allumée au-dessus de la porte.
          </p>
          <p>
            Une silhouette dort contre le battant, enroulée dans une couverture. Elle vous entend et se lève
            d’un bond. Ses lèvres bougent. Elle est en train de vous compter.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia</Pnj>, l’ancienne gardienne du registre de Brisegrès. Elle avait promis de garder cette porte. Si elle est morte, le caporal Tarn, le pêcheur d’Anvil, a pris sa place.
        </p>
        <p>
          Elle demande d’abord qui manque. Laissez les joueurs dire les noms. Elle doit ensuite écrire à la
          légate, et elle veut savoir ce qu’ils ont fait. Elle répète leur réponse pour être sûre d’avoir bien compris.
        </p>
        <p>
          <strong>Pylône détruit.</strong> « Le colosse est tombé et il ne reviendra pas. Bon. Et nos guérisseurs ratent la moitié
          de leurs sorts depuis hier, et la mer monte. » Elle lève sa plume. « Vous le saviez, avant de le faire ? »
          Elle écrit la réponse mot pour mot.
        </p>
        <p>
          <strong>Pylône reconfiguré.</strong> « Il est en morceaux, et il le restera tant qu’il y a quelqu’un là-haut. » Elle
          prononce le nom du gardien et cherche la lune, mais le ciel est déjà trop clair. « Pour toute sa vie ? Alors il faudra y
          retourner. Je l’écris aussi, sinon ils feront semblant de ne pas y avoir pensé. »
        </p>
        <p>Faites une vraie pause ici. Servez à boire et choisissez vos visiteurs pour la suite.</p>
      </BookSection>

      <BookSection title="Un an plus tard">
        <p>Gardez une heure. Racontez d’abord le monde en deux minutes, puis prenez un personnage à la fois.</p>

        <BookHeading>Le monde sous la lune fendue</BookHeading>
        <p>
          Masser porte une longue cicatrice bleue. Le Domaine aldmeri a perdu son colosse et une bonne part de
          sa magie. Il n’a plus de quoi faire la guerre. Les pêcheurs ne croient plus leurs tables de marées.
          Dans les temples, les guérisseurs réapprennent les plantes. En jeu, toute magie coûte le double
          pendant des années.
        </p>
        <p>
          Presque partout, on offre à boire aux personnages. Dans les ports noyés, on leur demande s’ils
          savaient. Nommez l’un de ces ports. Décrivez ensuite les endroits que les joueurs ont protégés, où il y a encore du linge aux fenêtres.
        </p>

        <BookHeading>Un point bleu dans la nuit</BookHeading>
        <p>
          Par nuit claire, on voit un point bleu sur Masser. Les enfants lui ont donné le nom du gardien. En
          Cyrodiil, les paysans trouvent des engrenages dans leurs champs et s’en servent pour caler les
          portes. Les Hauts-Elfes ont signé une trêve, mais leur armée est intacte.
        </p>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena</Pnj> veut déjà installer des soldats là-haut. Son secrétaire{' '}
          <Pnj slug="aide-caeso-vibius">Caeso</Pnj> préférerait que personne n’en parle. Quelqu’un devra leur rappeler que le
          gardien a peut-être un avis.
        </p>

        <BookHeading>Quelqu’un frappe à la porte</BookHeading>
        <p>
          Demandez au joueur où est son personnage quand il lève les yeux vers Masser. Rappelez-lui ce qu’il
          avait avoué au greffier fantôme de la bibliothèque, ou ce qu’il avait répondu à l’offre de Vaelion.
        </p>
        <p>
          Puis on frappe. Choisissez un visiteur par joueur, deux au plus. Prenez des gens que le groupe a connus et qui sont encore en vie. Pour un ancien ennemi, vérifiez aussi qu’il est en liberté.
        </p>
      </BookSection>

      <BookSection title="Les visiteurs du soir">
        <BookHeading>Les anciens de Brisegrès</BookHeading>
        <p>
          <strong>Dalia.</strong> Elle rend une lettre, celle qu’elle devait envoyer s’ils ne revenaient pas. Puis elle ouvre le
          vieux registre du fort à la page du personnage et lui tend sa plume. « Corrigez. » Tarn peut venir à sa place.
        </p>
        <p>
          <strong>
            <Pnj slug="srifa">S’rifa</Pnj>.
          </strong>{' '}
          Elle tend un petit objet en regardant ses pieds. Elle l’avait volé au personnage pendant leur fuite. « S’rifa
          allait vous le dire. Et puis vous êtes partis sauver le monde, et ce n’était plus le moment. »
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj>.
          </strong>{' '}
          Il vient rechercher sa moitié du bâtonnet d’os et il reste dîner. Les deux morceaux passent la soirée côte à côte sur la
          nappe. Si le Thalmor l’avait emmené, une lettre arrive avec la liste des prisonniers libérés. Son nom y est. Il n’a
          jamais dit chez qui il avait envoyé le groupe.
        </p>
        <p>
          <strong>Joss.</strong> Le fils de l’aubergiste de Puits-Maigre a grandi d’une tête. Il apporte une lettre et une miche
          écrasée par le voyage. Si la cloche avait sonné au scénario 3, le Thalmor est revenu cet hiver, et les tours de garde de Keld et
          les lances de Hadring ont tenu bon. Au village, on demande quand ils repassent.
        </p>

        <BookHeading>Les amis rencontrés en chemin</BookHeading>
        <p>
          <strong>Nilo.</strong> Le petit garçon d’Anvil compte jusqu’à mille et tient à le prouver. Sa grand-mère Odalie l’accompagne. Si elle est morte à Anvil, c’est Dalia ou une voisine. Si la mer a pris le port, ils vivent sur la colline. Il veut la fin de
          l’histoire de l’évasion. Laissez un joueur la raconter, c’est la meilleure des dernières visites.
        </p>
        <p>
          <strong>
            <Pnj slug="mercenary-captain-cassian-vel">Cassian</Pnj>.
          </strong>{' '}
          L’ancien mercenaire tient une auberge avec Tomas et Linneve. Son épée est au-dessus du comptoir et on y pend les
          torchons. Il refuse qu’on paie. Tard le soir, il demande si on lui en veut encore pour l’Airain creux.
        </p>
        <p>
          <strong>Irius.</strong> Il a passé l’année à l’hospice avec sa sœur, et ses manches sentent la tisane. S’il y a un
          gardien, il sort de sa poche les calculs du prochain départ, pliés en huit. Il voudrait que quelqu’un les vérifie.
        </p>
        <p>
          <strong>Helvion.</strong> Il pousse les assiettes et déroule un nouveau vaisseau sur la table. « Dites-moi ce qui ne va
          pas. Les autres disent que c’est très bien. Ils sont gentils. »
        </p>
        <p>
          <strong>La fille de Vedran.</strong> Un personnage avait promis à son père d’écrire la vraie histoire du voyage. Elle vient la chercher. Elle la pose à côté de la version officielle et lit debout, sans enlever son manteau.
        </p>

        <BookHeading>Les puissants réclament des comptes</BookHeading>
        <p>
          Serena et Silene voulaient détruire le Pylône, Calara voulait le garder et Vedran réclamait les
          restes du colosse. L’un d’eux est forcément déçu.
        </p>
        <p>
          Si le groupe lui avait parlé franchement, on discute un peu fort et on finit la bouteille. Si le groupe lui avait menti, le visiteur ne s’assoit pas, et la moitié de la
          ville est déjà au courant.
        </p>
        <RuleBox title="Les accords de la Cité impériale" label="Aide-mémoire">
          <p>Prenez seulement les accords du scénario 8 qui ont été conclus et tenus.</p>
          <p>
            <strong>Serena.</strong> Caeso apporte le compte exact des rapports qui manquent, et du papier pour les écrire. Si le groupe avait
            caché une déserteuse, Serena vient elle-même et attend qu’on lui en parle.
          </p>
          <p>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Daro</Pnj>.
            </strong>{' '}
            Il rend la tablette ou le journal dwemer qu’on lui avait confié, dans un joli coffret. Si le groupe a ébruité l’affaire, il jure qu’il n’est au courant de rien. Il avait fait enfermer Ammar à Brisegrès, et un personnage a peut-être envie de le lui dire.
          </p>
          <p>
            <strong>Calara.</strong> Aude, Corvus et Tibère cherchent une place sur le prochain chantier. Ils apportent les règles d’atelier de leur maîtresse, avec un signet à chaque page que le groupe n’a pas respectée. Si le groupe avait faussé
            son essai, personne ne vient.
          </p>
          <p>
            <strong>Silene.</strong> Elle est déjà dans la cuisine et elle a fouillé les tiroirs. Si quelqu’un a écrit son nom quelque part, elle a retrouvé le papier et elle le brûle. Sinon, elle reste dîner. Si elle est morte, un inconnu demande où elle est enterrée.
          </p>
          <p>
            <strong>Vedran.</strong> Sa Maison a construit une machine d’après la copie du journal dwemer. S’il manquait des
            pages, elle marche à reculons, et un ancien très digne voudrait comprendre.
          </p>
        </RuleBox>
        <p>
          <strong>Tullus.</strong> Le greffier vendait des noms pour soigner son petit garçon. Cette fois, c’est au personnage d’aller frapper. Si le groupe a protégé l’enfant comme promis, le petit arrive en courant pour ouvrir et n’est même pas essoufflé. Sinon, c’est Tullus. Il est seul et ne fait entrer personne.
        </p>

        <BookHeading>Les ennemis d’hier à la porte</BookHeading>
        <p>
          <strong>Larethil.</strong> Elle est venue à pied avec ses deux sœurs. Elle veut raconter la nuit de Brisegrès devant un
          tribunal, au procès de Vaelion s’il a été ramené. Les anciens prisonniers sont les seuls témoins, et elle leur demande de l’accompagner.
        </p>
        <p>
          <strong>
            <Pnj slug="agent-vaelor">Vaelor</Pnj>.
          </strong>{' '}
          Une lettre arrive, avec une adresse et rien d’autre. L’espion qui les suivait n’a plus de maître et cherche du travail. Il offre
          le carnet où il notait leurs déplacements. Il y a de petits dessins dans les marges.
        </p>
        <p>
          <strong>
            <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj>.
          </strong>{' '}
          Le personnage attend un papier chez un greffier de la ville. Dans la pièce d’à côté, une voix aimable rassure une vieille dame. C’est la voix du saboteur, mais il y a un autre nom sur la porte.
        </p>
        <p>
          <strong>
            <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>.
          </strong>{' '}
          L’inquisiteur écrit une histoire de la guerre. Il envoie son chapitre sur le groupe, avec un mot très poli, et demande
          s’il y a des erreurs. Il y en a une par page, toujours à son avantage.
        </p>
        <p>
          <strong>
            <Pnj slug="operative-elyndor">Elyndor</Pnj>.
          </strong>{' '}
          L’espion qui fouillait les casiers de Brisegrès joue les princes dans une troupe de théâtre, en collants. Au milieu de sa grande tirade, il
          reconnaît le personnage au troisième rang. Il en oublie son texte.
        </p>
        <p>
          <strong>Le kynreeve.</strong> L’officier daedra frappe trois coups et baisse la tête pour passer la porte. Un personnage
          lui a donné son nom pendant la traversée, et il vient réclamer son service. Le joueur invente lequel. Si le navire porte
          encore sa marque, elle se rallume une nuit dans le hangar.
        </p>

        <BookHeading>La berceuse des filles du forgeron</BookHeading>
        <p>
          Un personnage avait promis à Jazhira de chercher les siens, partis prendre du grain sur Nirn avec les deux filles
          du forgeron. Il va en Elsweyr, leur pays. Une très vieille Khajiite y épluche des fèves devant sa maison et chantonne. Le personnage connaît cet air. Jazhira le fredonnait.
        </p>
        <p>
          « Ça vient de ma famille. Il y a une tante restée dans la lune, et à la fin, deux petites filles
          descendent du ciel avec du grain plein les poches. On n’a jamais su ce que ça voulait dire. »
        </p>
        <p>
          Les joueurs le savent. S’il y a un gardien, il entend la chanson depuis son siège et la répète à
          Jazhira. Sinon, le personnage peut la chanter vers la lune fendue.
        </p>
      </BookSection>

      <BookSection title="Ceux qui manquent à l’appel">
        <p>Certains personnages n’ouvriront pas leur porte. Leurs joueurs ont droit à une scène comme les autres.</p>
        <p>
          <strong>Un personnage mort.</strong> Son joueur choisit qui apprend la nouvelle et joue cette personne. Un compagnon vient la lui annoncer, et il reste un moment devant la porte avant de frapper.
        </p>
        <p>
          <strong>Vedran, perdu au-dessus du cratère.</strong> Il avait lancé sa chevalière au groupe, et quelqu’un la rapporte en Morrowind. Sa fille ouvre et voit la bague avant de voir les visages. Elle demande si son père a eu peur.
        </p>
        <p>
          <strong>Une ancre oubliée.</strong> Dans la rue, quelqu’un prend les mains du personnage et lui demande où il était
          passé. Un autre joueur joue ce proche, ou un voisin du lieu oublié. Le personnage sourit poliment, il cherche et il ne
          trouve pas. Un compagnon peut s’approcher et lui dire qui c’est.
        </p>

        <BookHeading>Des pas dans le puits</BookHeading>
        <p>
          S’il y a un gardien, finissez par lui. Il a gravé un trait par jour sur l’accoudoir, à la suite de ceux de
          Jazhira. Il sait à quelle heure on allume les lampes à Anvil. Demandez à son joueur ce qu’il a fait des cadeaux de ses compagnons.
        </p>
        <p>
          Ce jour-là, il entend des pas dans le puits. Quelqu’un a refait le voyage, avec l’Espoir ou avec un
          navire neuf, plus petit. Demandez à la table qui descend, et si c’est pour une visite ou pour
          prendre la place. Puis taisez-vous et laissez-les jouer.
        </p>
        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            Tout le monde sait maintenant qu’on peut quitter Nirn. L’Empire et Alinor redessinent leurs
            vieux navires. Des Khajiits veulent aller prier sur leurs propres lunes. Au Marais noir, les
            Argoniens font pousser un arbre en forme de coque. Une autre campagne peut commencer le jour où il faudra relever le gardien, ou recoudre la lune.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Il pleut sur Fort Brisegrès">
        <p>
          La campagne finit là où elle a commencé, bien des années plus tard. Lisez lentement le début, puis la réponse qui correspond à la fin choisie, puis les derniers mots.
        </p>
        <p>
          Si le groupe a sauvé Quintus, le soldat coincé sous la poutre, le vieux gardien, c’est lui. Glissez son nom dans le texte. À la place des crochets, mettez les noms des personnages.
        </p>
        <ALire>
          <p>
            Il pleut depuis ce soir et l’eau coule dans les murs. On a reconstruit le fort, mais en bas, les
            pierres sont restées noires. Une jeune femme est couchée sur la paille. Elle n’arrive pas à
            dormir. Au-dessus d’elle, quelqu’un marche, un pas lourd et un pas qui traîne. C’est le vieux.
            Elle le reconnaît déjà.
          </p>
          <p>
            Il descend avec une torche et le pain du soir. Il y a pensé. « Ici, il y avait [nom], dit-il. Et
            en face, [nom]. Ils sont partis une nuit comme celle-ci. »
          </p>
        </ALire>

        <BookHeading>Une histoire pour la prisonnière</BookHeading>
        <p>Le Pylône a été détruit.</p>
        <ALire>
          <p>« C’est eux qui ont fendu la lune ? »</p>
          <p>
            « C’est eux. Il y avait un colosse qui écrasait tout. Mon frère habitait un port, il ne leur a
            jamais pardonné. » Le vieux passe le pain entre les barreaux. « Moi, sans eux, je ne serais pas
            là pour vous apporter à manger. »
          </p>
        </ALire>

        <BookHeading>Un signe vers la lune</BookHeading>
        <p>Le Pylône a été reconfiguré.</p>
        <ALire>
          <p>« Et le point bleu, sur la lune ? »</p>
          <p>
            « Il y a quelqu’un, là-bas. Au début, c’était [nom du gardien de Masser]. On dit que de
            là-haut, on nous voit. »
          </p>
          <p>
            D’ici, on ne voit pas le ciel. La jeune femme regarde quand même le plafond. Elle fait un petit
            signe de la main, au cas où.
          </p>
        </ALire>
        <p>Dans les deux cas, terminez par ceci.</p>
        <ALire>
          <p>
            Le vieux accroche la torche près de l’escalier. D’habitude, il la remporte. Ses pas remontent et
            s’éloignent. Il ne reste que la pluie.
          </p>
          <p>
            Dans la cellule d’à côté, quelqu’un tousse. Il toussait déjà hier, et le jour d’avant. La jeune
            femme s’assoit et s’approche du mur.
          </p>
          <p>« Hé. Comment vous vous appelez ? »</p>
        </ALire>

        <BookHeading>Un rocher sous la pluie</BookHeading>
        <p>
          Lisez seulement ce texte quand le monde a été perdu, à l’aube ou par la main de Vaelion. Choisissez
          en secret le personnage assis sous le rocher.
        </p>
        <ALire>
          <p>
            Il pleut sur un col de montagne où il n’y a jamais eu de fort. L’eau coule entre les pierres.
            Quelqu’un est assis sous un rocher et n’arrive pas à dormir. Il se rappelle un couloir, une
            torche, des mains posées sur une grille en face de la sienne. En bas, au village, personne ne
            sait de quoi il parle.
          </p>
          <p>Des pas montent sur le sentier. Quelqu’un tousse dans le noir. Il connaît cette toux. Il se lève.</p>
        </ALire>
        <p>Laissez passer un moment. Votre campagne est terminée.</p>
      </BookSection>

      <BookSection title="Ce que la campagne laisse derrière elle">
        <p>
          Lisez cette liste pendant la pause, avant les épilogues, et choisissez vos visiteurs. Pour rejouer
          un jour ces personnages, donnez à chacun +1 dans une compétence utilisée ce soir, et un autre +1
          pour la fin de l’acte.
        </p>
        <Bilan
          titre="Les derniers choix et leurs conséquences"
          lignes={[
            { fait: 'Le Pylône est détruit.', change: 'Le colosse ne reviendra jamais. Les lunes sont déréglées, des ports sont noyés et la magie coûte le double pendant des années.', quand: 'Un an plus tard' },
            { fait: 'Le Pylône est reconfiguré.', change: 'Le colosse reste en morceaux tant qu’il y a quelqu’un dans le siège. Il faudra remplacer cette personne avant sa mort, et la protéger de ceux qui voudraient le siège.', quand: 'Un an plus tard' },
            { fait: 'Le groupe a promis une relève.', change: 'Il doit garder un vaisseau en état. Le gardien l’attend et voit tout de là-haut.', quand: 'Des pas dans le puits' },
            { fait: 'Le groupe a gagné quelques jours avant de détruire.', change: 'Les ports étaient vides quand la mer est montée. Les lunes et la magie ont souffert quand même, et la personne assise a perdu son ancre ou sa mémoire.', quand: 'Un an plus tard' },
            { fait: 'Vaelion a pris le siège, ou l’aube est venue sans réponse.', change: 'Le monde des personnages a disparu. Il n’y a pas d’épilogue.', quand: 'Un rocher sous la pluie' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
