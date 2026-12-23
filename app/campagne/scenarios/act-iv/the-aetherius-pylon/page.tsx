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

export const metadata: Metadata = { title: 'La Lumière du Pylône' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="L’essentiel">
        <p>
          La grande bataille de la campagne se joue ce soir, au fond d’un puits, sur la lune. Loin en dessous, un géant de métal nommé le Numidium traverse l’Empire en écrasant les villes sur son passage, et aucune armée ne peut le battre. Seule une très vieille machine le peut, le Pylône d’Aetherius, endormi depuis des siècles sous la cendre de Masser, la grande lune rouge.
        </p>
        <p>
          Vos joueurs ont construit un navire volant pour venir le réveiller. Ils viennent d’ouvrir le puits qui y descend, et ils ont sa clé, un petit cristal bleu trouvé au scénario 6, que toute la campagne appelle « le fragment ».
        </p>
        <p>
          Leur ennemi les suit de près. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, un Haut-Elfe, a reconstruit le géant, et il lui faut le Pylône pour donner au monde une autre histoire. Comme la clé lui manque, il essaiera d’abord de convaincre vos joueurs de la lui laisser. S’ils refusent, il se battra.
        </p>
        <p>
          On peut gagner sans le tuer. Il faut réussir six gestes sur la machine, et chacun remplit une case sur une feuille. À la sixième, le géant s’arrête. À chaque tour, la table décidera donc qui travaille et qui le protège.
        </p>
        <p>
          Le temps presse, car seule la lumière de la lune rouge immobilise encore le géant, et demain, c’est la nouvelle lune. Il marchera alors librement.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut préparer avant la séance">
        <p>
          Le groupe arrive au Pylône avant Vaelion et peut travailler sans ennemi pendant quelques tours. Comme en combat, chaque joueur a une action par tour. Calculez cette avance avec vos notes des scénarios 11 à 13. Recopiez aussi sur des petits papiers les bonus gagnés par vos joueurs, dont la liste est plus bas, et distribuez-les au début de la séance.
        </p>
        <RuleBox title="Combien de tours avant l’arrivée de Vaelion" label="Règle">
          <p>
            Le groupe a <strong>1 tour</strong> d’avance, plus ou moins ceci.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+1</strong> s’il est descendu dès l’ouverture du puits, sans dormir, ni traîner dans l’observatoire, ni repasser par le navire ;</li>
            <li><strong>+1</strong> s’il a aligné les anneaux de la porte du puits. Il a pu la refermer, et Vaelion doit la forcer ;</li>
            <li><strong>+1</strong> s’il a barré le puits avec les câbles emportés du scénario 11, ce qui demande d’avoir capturé le saboteur Lucan ;</li>
            <li><strong>-1</strong> si la marque du démon brille encore sur une porte du navire depuis le scénario 12. Sa lueur a guidé Vaelion.</li>
          </ul>
          <p>
            À 0, Vaelion entre juste après la description de la salle.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La descente dans le puits">
        <ALire>
          <p>
            Vous êtes au bord du puits, sous le vieil observatoire. Un courant d’air froid en remonte et vous souffle au visage. C’est un trou rond, large comme une cour de ferme, et vous n’en voyez pas le fond. Il n’y a pas d’escalier. Trois paliers de pierre dépassent de la paroi, l’un sous l’autre, et entre eux, quatre lames de pierre plus longues qu’une charrette sortent des murs. Tout en bas, une lumière pâle s’allume et s’éteint.
          </p>
        </ALire>
        <Plan id="act-iv/the-aetherius-pylon" cle="puits" />
        <p>
          On respire dans le puits, donc les joueurs peuvent ranger leur lanterne magique. Il descend à quarante mètres, mais sur la lune on tombe très lentement, et il suffit de sauter d’un palier à l’autre.
        </p>
        <p>
          Les lames sont un piège contre les voleurs, commandé par un volant de pierre sur le premier palier. Si le groupe s’est battu contre les deux soldats morts du couloir, au scénario 13, l’alarme a sonné et les lames tournent. Sinon, elles sont immobiles, et tout le monde descend sans jet. Un joueur voudra peut-être les lancer contre Vaelion, et le troisième choix est là pour lui.
        </p>
        <Choix
          options={[
            {
              quoi: 'Sauter entre les lames',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage attend que la lame soit passée et saute juste derrière elle. Chacun fait son jet. Les lames restent en marche, et Vaelion y perdra un garde.',
              rate: 'la lame le fauche en plein saut. Il reçoit 1d10 dégâts et finit la descente en roulant.'
            },
            {
              quoi: 'Arrêter les lames avec le volant',
              test: 'Crochetage DD 15',
              suite: 'Les lames ralentissent, puis se figent. Le passage est libre dans les deux sens.',
              rate: 'le volant repart en arrière et frappe le personnage aux côtes. Il reçoit 1d6 dégâts, et les lames tournent toujours.'
            },
            {
              quoi: 'Lancer les lames derrière soi',
              test: 'Athlétisme DD 14 pour le dernier',
              suite: 'Un personnage retient le volant, laisse descendre les autres, puis le lâche et saute à son tour. Vaelion y perdra un garde. Rappelez aux joueurs qu’il n’y a pas d’autre sortie.',
              rate: 'le dernier prend une lame et 1d10 dégâts, mais il arrive en bas et le piège fonctionne.'
            }
          ]}
        />
        <p>
          Le troisième palier mène à une arche, où il est gravé : « Ici, ce que vous dites est entendu. » Expliquez-le aux joueurs, car ils s’en serviront contre Vaelion. Dans la salle du Pylône, chaque mensonge fait pâlir la lumière, sous les yeux de tous.
        </p>
      </BookSection>

      <BookSection title="La salle du Pylône">
        <ALire>
          <p>
            Vos pas résonnent dans une salle immense. Au milieu, une colonne de cristal et de métal monte jusque dans le noir. Trois anneaux de pierre flottent autour d’elle, à hauteur d’épaule. Des rayons dorés en partent, et sur les murs, des lunes gravées s’allument l’une après l’autre.
          </p>
          <p>
            Au pied de la colonne, un tout petit squelette de Khajiite est assis dans un siège de pierre, un châle bleu sur les épaules. Des petits traits sont gravés tout autour, par paquets de sept.
          </p>
          <p>
            La colonne se met à bourdonner. Une lueur blanche passe sur vos visages, et dans le bruit, vous entendez une chanson.
          </p>
        </ALire>
        <p>
          Demandez à chaque joueur, l’un après l’autre, quelle chanson entend son personnage. La machine joue à chacun un air de chez lui, et la table va le découvrir en comparant ses réponses. Montrez ensuite le plan, car la bataille aura lieu ici.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="salle" />
        <p>
          La colonne est le Pylône. La salle fait trente mètres de large, et l’arche, au sud, est sa seule issue. Décrivez aux joueurs ces quatre éléments.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Les trois anneaux</strong> se poussent à l’épaule. Chacun doit s’arrêter en face de sa lune, gravée au mur.
          </li>
          <li>
            <strong>L’encoche,</strong> du côté est de la colonne, a la taille d’un pouce et reçoit le fragment. Celui qui l’accorde y travaille à découvert.
          </li>
          <li>
            <strong>Les six rayons</strong> brûlent. On se baisse pour passer dessous, sans jet, mais toute personne poussée dedans reçoit 1d10 dégâts malgré son armure.
          </li>
          <li>
            <strong>Le siège</strong> est inutile ce soir, mais toute la fin de la campagne tournera autour de lui.
          </li>
        </ul>
        <p>
          La morte est Jazhira, une pilote khajiite, du peuple des hommes-chats. Elle a passé sa vie dans ce siège pour garder la machine éveillée, en gravant un trait par jour. Si les joueurs ont parlé à son fantôme dans l’observatoire, ils reconnaîtront le châle, et l’un d’eux a peut-être emporté la couverture qu’elle leur a conseillée. S’il veut la poser sur ses genoux, laissez-le faire, sans compter d’action.
        </p>
      </BookSection>

      <BookSection title="Comment réveiller le Pylône">
        <p>
          Les Khajiits disent que les lunes tiennent le monde, et ils ont raison. Sans elles, le monde aurait plusieurs histoires à la fois. Elles l’attachent à une seule, comme une corde attache un bateau au quai. Le géant avance en secouant le bateau. Le Pylône, lui, commande les lunes : une fois réveillé, il tend la corde, et le géant est bloqué.
        </p>
        <p>
          Dessinez six cases sur une feuille au milieu de la table, puis expliquez la règle.
        </p>
        <RuleBox title="Les six cases à remplir" label="Règle">
          <p>
            <strong>Trois gestes, deux fois chacun.</strong> Il faut pousser les anneaux, accorder le fragment, puis penser au vrai monde. Ce dernier geste s’appelle « l’esprit ».
          </p>
          <p>
            <strong>L’ordre.</strong> Anneaux et fragment se jouent dans n’importe quel ordre. L’esprit attend que leurs quatre cases soient pleines.
          </p>
          <p>
            <strong>Le prix.</strong> Un geste coûte une action. On travaille ou on attaque, il faut choisir.
          </p>
          <p>
            <strong>Une seule case par tour.</strong> Plusieurs personnages peuvent tenter leur chance, mais une seule réussite compte. Les cases offertes par les alliés s’ajoutent, et vous les remplissez aussitôt.
          </p>
          <p>
            <strong>Raté de 1 à 4 points,</strong> le geste réussit quand même, et le personnage perd 1d6 de Santé ou un objet.
          </p>
          <p>
            <strong>Raté de 5 points ou plus,</strong> la case reste vide, et vous appliquez la ligne « Raté » du geste. On ne perd jamais une case déjà pleine.
          </p>
          <p>
            <strong>À la quatrième case, le Pylône chante,</strong> et on l’entend jusqu’à la surface. Si Vaelion n’est pas encore là, il fait sauter tous les obstacles et entre aussitôt, même s’il restait des tours d’avance.
          </p>
        </RuleBox>
        <Choix
          titre="Les trois gestes"
          options={[
            {
              quoi: 'Pousser un anneau',
              test: 'Athlétisme ou Crochetage DD 15',
              suite: 'L’anneau tourne en grondant et se bloque en face de sa lune.',
              rate: 'l’anneau revient d’un coup et jette le personnage dans un rayon, pour 1d10 dégâts. Un compagnon à côté de lui peut le rattraper, s’il a encore son déplacement de ce tour.'
            },
            {
              quoi: 'Accorder le fragment',
              test: 'Altération ou Savoir (ciel ou Dwemers) DD 15',
              suite: 'Le personnage tourne doucement le cristal, comme la cheville d’un luth, et la colonne change de note.',
              rate: 'le cristal saute de l’encoche et flotte dans la salle. Le premier à agir, ami ou ennemi, l’attrape avec son déplacement. Pour l’arracher à un garde, il faut un jet de Combat au contact, d’Athlétisme ou de Vol à la tire contre sa Garde.'
            },
            {
              quoi: 'Penser au vrai monde (l’esprit)',
              test: 'Sang-froid DD 15',
              suite: 'Le personnage pose la main sur la colonne, et son joueur raconte un détail de Nirn, leur monde, vu pendant la campagne. Le Pylône attache la corde à cette histoire-là.',
              rate: 'le personnage voit deux versions de son souvenir et ne reconnaît plus la vraie. Il a -2 à tous ses jets, jusqu’à ce qu’un compagnon lui crie le nom de son ancre, sans dépenser d’action.'
            }
          ]}
        />
        <p>
          L’ancre d’un personnage est le lieu ou la personne qu’il a cherché des yeux au décollage, au scénario 12. S’il vous en manque une, demandez au joueur ce qui donne envie à son personnage de rentrer.
        </p>

        <BookHeading>L’aide des alliés et les bonus déjà gagnés</BookHeading>
        <p>
          Les alliés choisis au scénario 13 sont dans la salle. Chacun aide le groupe une fois, avant ou pendant la bataille, dès qu’un joueur le lui demande et sans dépenser d’action. Autrement, ils restent à l’abri, et l’ennemi les ignore.
        </p>
        <RuleBox title="Ce que chaque allié peut faire" label="Règle">
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>,</strong> mage et spécialiste des cristaux bleus, remplit une case du fragment.
          </p>
          <p>
            <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>,</strong> l’artisan du navire, remplit une case des anneaux.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>,</strong> envoyé des Elfes noirs et bon guerrier, occupe un garde jusqu’à la fin du combat.
          </p>
          <p>
            <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>,</strong> le vieux savant, parle à travers le fragment depuis le navire. Ses conseils donnent +2 à un jet de Sang-froid.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,</strong> l’espionne, surveille les murs. Son tour viendra avec le portail.
          </p>
        </RuleBox>
        <RuleBox title="Les papiers à distribuer" label="Vos notes">
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+2 pour accorder le fragment,</strong> au personnage choisi devant l’instrument de l’observatoire, au scénario 13.</li>
            <li><strong>+2 à un jet de Sang-froid,</strong> au personnage qui a dit la vérité au fantôme de la bibliothèque, au scénario 11, s’il ne l’a pas dépensé.</li>
            <li><strong>Une relance de Sang-froid,</strong> si Jazhira a montré au groupe son geste contre la peur.</li>
            <li><strong>Une autre relance de Sang-froid,</strong> si le groupe a sauvé Livia, la messagère de l’Empire, au scénario 10.</li>
          </ul>
          <p>
            Chaque papier sert une fois, puis le joueur vous le rend. Pour un même jet, on accepte au plus un +2 et une relance, sans compter l’aide d’un compagnon.
          </p>
        </RuleBox>

        <BookHeading>Les premiers tours sans ennemi</BookHeading>
        <p>
          Jouez l’avance du groupe tour par tour. Les personnages poussent, accordent, s’entraident pour +2 ou choisissent leur place pour la bataille. À la fin du tour, remplissez la case gagnée, puis faites entendre l’ennemi. Des pierres roulent d’abord en haut du puits. Au tour suivant, des voix elfiques se répondent sur les paliers.
        </p>
        <Autrement titre="Si le fragment est resté au navire">
          <p>
            Corvus, un jeune mage du bord, l’apporte en courant, serré contre lui dans son coffret. S’il est mort au scénario 13, sa camarade Aude le remplace. L’attente a coûté un tour d’avance.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Vaelion Sul arrive et veut discuter">
        <p>
          Vaelion était professeur de magie à Alinor, la capitale des Hauts-Elfes. Pendant la guerre contre l’Empire, il y a une soixantaine d’années, l’armée a réclamé ses meilleurs élèves. Il a dressé lui-même une liste de soixante noms, et quatre élèves sont rentrés. Depuis, il cherche un monde où cette guerre n’a pas eu lieu, et il a trouvé celui où Tiber Septim, le fondateur de l’Empire actuel, n’a jamais pris le pouvoir.
        </p>
        <p>
          Vos joueurs ont lu son nom la nuit de leur évasion et entendu sa voix au-dessus du port d’Anvil. Ce soir, ils découvrent son visage. À la fin de leur avance, lisez ce texte.
        </p>
        <ALire>
          <p>
            Des pas descendent dans le puits. Un très grand Haut-Elfe se baisse pour passer sous l’arche. Il est vieux et maigre, ses cheveux blancs sont attachés dans le cou, et le bas de sa robe ivoire est gris de cendre. Ses gardes entrent derrière lui et se placent devant la sortie.
          </p>
          <p>
            Il ne vous a pas encore regardés. Il lève la tête vers la colonne, il cherche où elle s’arrête, et sa main se pose sur le mur pour garder l’équilibre. Puis il voit votre cristal bleu, et il fait signe à ses gardes de ne pas bouger.
          </p>
        </ALire>
        <p>
          « Onze ans que j’étudie cet endroit. Je l’imaginais plus petit. » Les joueurs reconnaissent la voix d’Anvil. « J’ai fait chercher ce cristal partout, et c’est vous qui me l’apportez. Parlons un peu, voulez-vous ? Avant de faire une bêtise. »
        </p>
        <p>
          Il est sincère, et épuisé d’avoir porté son navire par sa seule magie. Il a aussi intérêt à bavarder, parce que les anneaux et le fragment doivent être réglés avant l’esprit, et que le groupe travaille pour lui. Le dernier geste, par contre, il se le réserve, puisque la main posée sur la colonne choisit l’histoire du monde. Si un personnage essaie, il attaque.
        </p>

        <BookHeading>Les gardes qui l’accompagnent</BookHeading>
        <p>
          Ses trois gardes sont d’anciens élèves rentrés de la guerre. Le quatrième survivant est resté à bord, où il maintient leur navire en l’air. Si les lames tournaient, elles ont tué une garde, et Vaelion a du sang sur sa manche. « Elle s’appelait Nirya, dit-il. Elle était revenue de la guerre, elle. »
        </p>
        <p>
          Si la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> est sortie libre du scénario 11, elle prend la place d’un garde, qui attend au navire. Elle commandait l’attaque de la prison, au scénario 1. Elle ajuste ses gants en regardant les personnages, et les joueurs la reconnaissent à ce geste.
        </p>

        <BookHeading>Ce que Vaelion répond aux joueurs</BookHeading>
        <p>
          Jouez cette discussion sans dé. Vaelion écoute chaque argument comme il écoutait ses élèves, il répond franchement, et il annonce tout de suite son but.
        </p>
        <p>
          « Je veux un monde où Tiber Septim meurt inconnu. Pas d’Empire, donc pas de guerre. Mes élèves sont chez eux ce soir, et vos morts à vous aussi, peut-être. »
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>
            <strong>Et les villes écrasées ?</strong> « Oui. Des villages aussi, beaucoup. Quand j’aurai fini, ils seront debout, et personne n’y aura jamais entendu parler de moi. »
          </li>
          <li>
            <strong>Pourquoi pas un Empire en paix ?</strong> « Tiber Septim a pris Alinor en moins d’une heure, avec ce même géant. Je ne fais plus confiance à ses héritiers. »
          </li>
          <li>
            <strong>De quel droit ?</strong> « Vous avez perdu quelqu’un, vous aussi. Si vous pouviez le revoir ce soir, vous demanderiez la permission à qui ? »
          </li>
          <li>
            <strong>Et les gens qui ne naîtront pas ?</strong> Sans l’Empire, des millions de parents ne se seraient jamais rencontrés, et il le sait. « Ils ne souffriront pas. Ils n’auront jamais existé. »
          </li>
          <li>
            <strong>Et vos soixante élèves, ils naîtront ?</strong> Il ouvre la bouche et ne trouve rien à dire. Il a étudié pendant onze ans en évitant cette question. « Je ne sais pas », finit-il par répondre. La lumière ne pâlit pas, et ses gardes se tournent vers lui.
          </li>
        </ul>
        <p>
          À la table, prenez un quart d’heure si vous voulez. Dans la salle, il s’écoule un seul tour, offre de Vaelion et doutes de Larethil compris. Un personnage parle, et tous les autres ont leur action.
        </p>
        <Choix
          titre="Pendant que Vaelion parle"
          options={[
            {
              quoi: 'Continuer à travailler sur la machine',
              suite: 'Les anneaux et le fragment se jouent comme avant. Vaelion le voit très bien et laisse faire. Si le Pylône se met à chanter, il sourit et termine sa phrase.'
            },
            {
              quoi: 'Faire durer la discussion',
              test: 'Discours DD 16',
              suite: 'Le groupe gagne un tour de plus. Le personnage a +2 s’il a parlé à Vaelion des gens qui ne naîtront pas, ou s’il menace sérieusement de casser le fragment. S’il bluffe, la lumière pâlit et il n’a pas le bonus.',
              rate: 'Vaelion perd patience, et le combat commence à la fin du tour.'
            },
            {
              quoi: 'Poser la main sur la colonne',
              suite: 'Vaelion s’arrête au milieu d’un mot et attaque. Le combat commence.'
            },
            {
              quoi: 'Attaquer les premiers',
              suite: 'Vaelion s’y attendait, donc personne n’est surpris. Le combat commence, et le groupe perd ce tour de travail tranquille.'
            }
          ]}
        />

        <BookHeading>Vaelion propose une autre vie à un personnage</BookHeading>
        <p>
          Vaelion sait que les idées ne suffiront pas, et il cherche des yeux la personne qui a le plus à regagner. Prenez le personnage qui a eu une vision dans la serre, au scénario 13, et décrivez la maison avec les mots de son joueur. Si personne n’en a eu, choisissez un personnage au passé bien connu, et imaginez sa vie sans la prison.
        </p>
        <p>
          La lueur blanche se pose sur son visage. Une image apparaît au-dessus des anneaux, et toute la salle voit sa maison, sa table mise et sa famille autour. Il est assis avec elle, un peu plus vieux.
        </p>
        <p>
          « Dans mon monde, on n’est jamais venu vous arrêter, lui dit Vaelion. Vous dînez, il fait nuit, et mon nom ne vous dit rien. Donnez-moi la clé, écartez-vous, et vous rentrez ce soir. »
        </p>
        <p>
          Dites aux joueurs que la lumière reste claire : il ne ment pas. Si le personnage demande s’il naîtra sans l’Empire, Vaelion lui montre sa place à table. Puis attendez la réponse de ce joueur, et de lui seul. Écrivez-la mot pour mot, car vous la lui relirez à la fin de la campagne.
        </p>
        <Autrement titre="Si ce personnage a envie d’accepter">
          <p>
            Rangez les dés et laissez la table en débattre. Il suffit d’un refus pour que le combat ait lieu, parce que Vaelion a besoin d’une salle vide. Le joueur tenté choisit alors son camp, ou reste à l’écart.
          </p>
        </Autrement>
        <Autrement titre="Si tout le groupe accepte">
          <p>
            Annoncez que cette réponse termine la campagne, et demandez une dernière fois si tout le monde est d’accord. Si oui, Vaelion pose la main sur la colonne. Les personnages se réveillent chez eux, dans un monde sans Empire où ils ne se sont jamais rencontrés. Un seul se souvient des autres. La table choisit lequel, son joueur raconte sa première matinée, et vous vous arrêtez là, sans jouer le scénario 15.
          </p>
        </Autrement>

        <BookHeading>Larethil commence à douter</BookHeading>
        <p>
          Cette scène demande la présence de Larethil. Elle doit sa carrière à Vaelion, et elle l’a suivi jusqu’ici sans lui avouer sa peur. L’Empire existait déjà depuis longtemps à sa naissance, et elle ignore si un monde sans lui aurait une place pour elle.
        </p>
        <p>
          Elle n’en parlera pas la première. Si un joueur aborde le sujet, ses doigts s’arrêtent sur son gant et elle regarde son maître. « Est-ce que j’y serai ? »
        </p>
        <p>
          « Bien sûr », dit Vaelion, et la lumière pâlit dans toute la salle.
        </p>
        <p>
          « Et mes sœurs ? » Elle en a deux à Alinor, qui vivent de sa paie. Il ne dit plus rien, et c’est aux joueurs de lui parler.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre Larethil de partir',
              test: 'Discours DD 15',
              prix: 'une action',
              suite: 'Elle range son épée et remonte dans l’observatoire, sans un regard pour Vaelion. On peut encore tenter ce jet pendant le combat.',
              rate: 'elle doit tout à cet homme, et elle reste. Elle frappera la première.'
            }
          ]}
        />

        <BookHeading>Vaelion arrête de parler et attaque</BookHeading>
        <p>
          La discussion s’arrête quand Vaelion a compris qu’on ne lui laissera pas la colonne. « Dommage. J’aurais aimé vous avoir dans ma classe. Écartez-vous de cette machine. » Il laisse à chacun le temps de reculer. Puis il lève la main, et ses gardes avancent.
        </p>
      </BookSection>

      <BookSection title="La bataille autour du Pylône">
        <p>
          Rappelez d’abord aux joueurs leur but : remplir les dernières cases en protégeant ceux qui travaillent. Laissez-les se répartir les rôles, puis placez tout le monde.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="bataille" />
        <RuleBox title="Comment se passe un tour" label="Règle">
          <p>
            Mettez un dé à côté de la feuille aux six cases pour compter les tours. L’ennemi part de l’arche.
          </p>
          <p>
            Chaque joueur fait un jet de Perception DD 12, comme dans tout combat. Les joueurs qui réussissent sont rapides et agissent avant l’ennemi. Les autres sont lents et agissent après lui, jusqu’à la fin du combat.
          </p>
          <p>
            <strong>1. Vous annoncez</strong> le tour et les intentions visibles de l’ennemi.
          </p>
          <p>
            <strong>2. Les joueurs rapides agissent.</strong> Chacun a un déplacement et une action. Un geste réussi sur la machine pose un jeton à côté de sa case.
          </p>
          <p>
            <strong>3. L’ennemi agit,</strong> Vaelion d’abord, ses gardes ensuite. Au deuxième tour, un portail s’ouvre juste après. Au quatrième, le navire ennemi tire.
          </p>
          <p>
            <strong>4. Les joueurs lents agissent.</strong> Eux aussi peuvent gagner un jeton.
          </p>
          <p>
            <strong>5. Le jeton encore en place</strong> devient une case pleine. La sixième termine le combat.
          </p>
        </RuleBox>
        <RuleBox title="Deux vérifications avant le premier tour" label="Vos notes">
          <p>
            <strong>Vaelion savait-il où se poser ?</strong> C’est le cas si le groupe a ouvert la porte enterrée avec le fragment au scénario 13, car la lumière s’est vue de loin. C’est aussi le cas si le Thalmor, son parti, a volé ou recopié la tablette de l’Airain creux, où la route est gravée. Ses gardes et lui agissent alors avant tous les joueurs au premier tour.
          </p>
          <p>
            <strong>Les quatre premières cases sont-elles déjà pleines ?</strong> Le combat sera court. Ouvrez le portail dès le premier tour et faites tirer le navire au deuxième.
          </p>
        </RuleBox>
        <RuleBox title="Protéger ceux qui travaillent" label="Règle">
          <p>
            <strong>Un coup peut faire lâcher la machine.</strong> Le personnage blessé pendant son travail fait un jet d’Athlétisme DD 13. S’il manque un seul point, il lâche, et vous retirez le jeton. À 0 de Santé, il lâche sans jet.
          </p>
          <p>
            <strong>Un compagnon peut le couvrir.</strong> S’il est à côté de lui, il fait le jet de Défense à sa place, une fois par tour et sans dépenser d’action. En cas d’échec, il prend le coup lui-même.
          </p>
        </RuleBox>
        <p>
          Les joueurs lents travaillent sans danger, puisque l’ennemi a déjà frappé. Une table maligne le remarquera, et c’est une bonne idée de sa part. Donnez alors envie aux lents d’agir ailleurs : le portail s’ouvre juste avant leur tour, et un ami à terre attend qu’on le relève.
        </p>

        <BookHeading>Un exemple de tour joué</BookHeading>
        <p>
          La table a déjà trois cases pleines, et la quatrième demande une réussite sur le fragment. Nadia joue Iszara, une guerrière à bouclier, et Chloé joue Oriane, une mage sans armure. Toutes les deux sont rapides. Bastien, qui joue l’archer Dro’zhan, est lent. Vedran, leur allié, retient l’un des trois gardes.
        </p>
        <p>
          « Tour 1, dit le MJ. Vaelion fixe l’encoche, et deux gardes vous foncent dessus. » Oriane accorde le fragment. Chloé obtient 5 au dé, ajoute 8 et arrive à 13 pour un DD de 15. Il manque 2 points, donc le geste réussit, au prix de 3 points de Santé. Le MJ pose un jeton.
        </p>
        <p>
          Iszara vient se placer contre Oriane et attaque un garde. Avec 19 contre 12 en Garde, elle lui enlève 6 points de Santé.
        </p>
        <p>
          L’ennemi joue. Le premier éclair de Vaelion part vers Oriane, à cause du cristal. « Je me mets devant ! » crie Nadia. Son 18 en Défense bat l’Attaque de 16, et le bouclier dévie l’éclair. Le second touche Dro’zhan, qui perd 5 points.
        </p>
        <p>
          Puis un garde blesse Oriane de 4 points. Iszara l’a déjà couverte une fois, elle ne peut plus rien pour elle. Chloé lance donc l’Athlétisme contre 13, fait 14, et Oriane garde les doigts sur le cristal.
        </p>
        <p>
          Bastien termine. Il fait 20 contre 12, et sa flèche enlève 7 points au garde blessé, qui tombe. Le jeton a tenu, la quatrième case est pleine, et la colonne se met à chanter. « Plus que deux, dit le MJ. Qui pose la main dessus ? »
        </p>

        <BookHeading>Comment jouer Vaelion</BookHeading>
        <p>
          Tant qu’on parlait, le groupe travaillait pour lui. Maintenant, il veut l’éloigner de la colonne, et ses gardes finiront les réglages s’il le faut. Lui-même ne peut pas simplement poser la main dessus, car il faut longtemps, et du calme, pour changer l’histoire du monde. Il doit d’abord vider la salle.
        </p>
        <p>
          Il reste donc près de l’arche et lance deux éclairs par tour, à n’importe quelle distance, sur deux personnes différentes. Le premier est pour celui qui travaille, ou pour le dernier à avoir touché la machine. Il évite toujours la colonne.
        </p>

        <BookHeading>Comment jouer ses gardes</BookHeading>
        <p>
          Vaelion a promis à ses gardes le retour de leurs camarades. Ils se battent bien, et ils ont peur. À chaque tour, l’un d’eux fonce vers la machine pendant que les autres attaquent ses défenseurs. Larethil choisit l’adversaire le plus dangereux.
        </p>
        <p>
          Chaque garde porte dans sa manche un morceau de tissu cousu, avec une partie du dessin des gestes, pour terminer le travail si leur maître mourait. Larethil n’en a pas. Quand le premier garde tombe, sa manche se déchire, et vous montrez aux joueurs ce tissu couvert de signes.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent aussi faire pendant le combat"
          options={[
            {
              quoi: 'Lire le tissu d’un garde',
              prix: 'une action',
              suite: 'Une case des anneaux ou du fragment se remplit aussitôt, en plus de celle du tour. Si ces quatre cases sont pleines, le tissu donne +2 au prochain jet de l’esprit. Chaque morceau sert une fois.'
            },
            {
              quoi: 'Pousser un ennemi dans un rayon',
              test: 'Combat au contact ou Athlétisme contre sa Garde',
              suite: 'Il reçoit 1d10 dégâts malgré son armure, s’envole et perd son prochain tour. Pour Vaelion, cette perte ne marche qu’une fois.',
              rate: 'le personnage se coince entre l’ennemi et le rayon, et devient sa prochaine cible.'
            },
            {
              quoi: 'Casser une lentille',
              test: 'Archerie, Destruction ou Combat au contact DD 15',
              suite: 'Les six rayons sortent chacun d’une lentille de verre, sur la colonne. La lentille brisée envoie son rayon de travers, sur l’ennemi au choix du joueur, pour 1d10 dégâts, puis s’éteint.'
            }
          ]}
        />

        <BookHeading>Un portail s’ouvre au deuxième tour</BookHeading>
        <p>
          À bord du navire ennemi, des mages veulent envoyer un soldat de plus à leur maître. Juste après les attaques de l’ennemi, l’air tremble contre le mur nord, le givre couvre la pierre, et un portail commence à s’ouvrir.
        </p>
        <p>
          Silene a espionné Vaelion pendant trois mois, et elle connaît ce givre. « Il fait venir du monde ! Ne lâchez pas la machine, je m’en occupe ! » Elle saisit le bord du portail à mains nues, et le givre lui monte aux coudes.
        </p>
        <p>
          Annoncez clairement le danger : sans aide avant les prochaines attaques de l’ennemi, elle le fermera, et elle en mourra. Les joueurs lents peuvent la rejoindre tout de suite, les rapides au début du tour suivant.
        </p>
        <Choix
          options={[
            {
              quoi: 'Fermer le portail',
              test: 'Athlétisme, Altération ou Conjuration DD 15',
              prix: 'une action',
              suite: 'Le portail claque. Silene recule en jurant, les mains blanches de givre, et retourne se mettre à l’abri.',
              rate: 'le froid repousse le personnage. Il reste une chance aux autres avant les prochaines attaques.'
            },
            {
              quoi: 'Rester sur la machine',
              suite: 'Silene ferme le portail toute seule, et le froid la tue.'
            }
          ]}
        />
        <Autrement titre="Si Silene n’est pas là">
          <p>
            Le même jet ferme le portail. Si personne n’y arrive, un garde sans tissu dans la manche en sort au tour suivant.
          </p>
        </Autrement>

        <BookHeading>Le navire ennemi tire au quatrième tour</BookHeading>
        <p>
          L’Oiseau du soleil, le navire de Vaelion, flotte au-dessus de l’observatoire. Ses mages entendent la bataille et veulent percer un trou jusqu’à la salle pour secourir leur maître. L’Espoir de Cyrodiil, le navire du groupe, peut leur barrer la route. Au début du tour, Irius appelle à travers le fragment. S’il est mort, donnez sa réplique à la jeune mage Aude.
        </p>
        <p>
          « Ils vont tirer sur votre plafond ! Je peux mettre l’Espoir devant, mais il va prendre cher. Oui ou non ? Vite ! »
        </p>
        <p>
          Rappelez aux joueurs la Coque de leur navire, c’est-à-dire sa solidité, comptée depuis le scénario 11. Pour rentrer, il lui faut au moins 2 points.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui à l’équipage',
              prix: '2 points de Coque',
              suite: 'Un choc énorme résonne très loin au-dessus. Il tombe un peu de poussière, et personne n’est blessé.'
            },
            {
              quoi: 'Dire non',
              suite: 'Après les attaques de l’ennemi, le tir ébranle la salle. « Pas la colonne ! » hurle Vaelion vers le plafond. La roche résiste, mais des blocs s’en détachent. Chaque personnage qui rate un jet d’Athlétisme DD 15 reçoit 1d10 dégâts.'
            }
          ]}
        />
        <p>
          Avec 0 ou 1 point de Coque, l’Espoir ne peut pas décoller, et le tir passe. Si le Thalmor a emporté au scénario 11 au moins une plaque de verre de garde, le verre protecteur des navires volants, l’Oiseau du soleil tire une seconde fois deux tours plus tard, et Irius repose sa question.
        </p>
        <Autrement titre="Un second géant pour les amateurs de Morrowind">
          <p>
            Dans le jeu Morrowind, le héros, appelé le Nérévarine, affronte un autre géant de laiton, Akulakhan. Si vos joueurs l’aiment, il peut arriver au moment du tir, aux commandes de ce géant, et percuter l’Oiseau du soleil. La salle tremble, et le tir n’a pas lieu.
          </p>
          <p>
            C’est une invention de campagne. Dans le jeu, Akulakhan est détruit, et le Nérévarine ne le pilote que dans un texte non officiel, <em>Landfall: Day One</em>.
          </p>
        </Autrement>

        <BookHeading>Vaelion essaie d’arracher le cristal</BookHeading>
        <p>
          À la cinquième case, ou dès qu’il descend à 24 points de Santé, Vaelion comprend que les joueurs vont choisir à sa place. Il lui reste un moyen de les arrêter : ôter la clé. Il quitte l’arche et marche vers l’encoche sans se protéger, en faisant l’appel de sa classe, un prénom après l’autre. Sa Garde passe à 13 et son Attaque à 18.
        </p>
        <p>
          Ses gardes répondaient autrefois à cet appel. Ils baissent leurs armes pour l’écouter, et Larethil aussi. À chaque tour, Vaelion lance un seul éclair sur celui qui travaille, puis il tend la main vers le cristal. Demandez aux joueurs qui se met devant l’encoche. Il faut quelqu’un d’autre que la personne au travail, et vous ne demandez qu’un jet par tour.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder l’encoche',
              test: 'Combat au contact, Défense ou Athlétisme contre 18',
              suite: 'Le personnage repousse Vaelion, sans dépenser son action. S’il manque de 1 à 4 points, il tient bon et perd 1d6 de Santé.',
              rate: 's’il manque 5 points ou plus, Vaelion arrache le cristal. Il l’arrache aussi, sans jet, si l’encoche est sans gardien.'
            },
            {
              quoi: 'Reprendre le cristal à Vaelion',
              test: 'Combat au contact, Athlétisme ou Vol à la tire contre 13',
              prix: 'une action',
              suite: 'Le personnage le lui arrache et le remet aussitôt dans l’encoche.',
              rate: 'Vaelion serre le cristal contre lui. Comme pour une attaque, un seul point manquant suffit à rater.'
            }
          ]}
        />
        <p>
          La machine tourne encore un tour sans son cristal, et on peut donc y gagner une case. Si Vaelion l’a toujours à son tour suivant, elle s’arrête, et les cases sont bloquées jusqu’à ce qu’on le lui reprenne. Les gardes y croient de nouveau, reprennent le combat et agissent désormais avant tous les joueurs.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Deux éclairs par tour, à toute distance, sur deux cibles différentes. À 24 de Santé ou à la cinquième case, il a 13 en Garde, 18 en Attaque et un seul éclair par tour.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux si Larethil est là', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Un de moins si les lames du puits tournaient. Chacun a un morceau de tissu dans la manche.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Présente si elle est sortie libre du scénario 11.' }
        ]}
      />

      <BookSection title="Le Pylône se réveille">
        <p>
          Pour chacune des deux cases de l’esprit, faites raconter le souvenir avant le jet. Demandez-en aussi un à un compagnon, car la colonne entend toute la salle. Si l’inspiration manque, proposez l’auberge de Mara-Lys et la forge de Hadring, dans le village de Puits-Maigre, un matin de marché au port d’Anvil, ou l’ancre du personnage.
        </p>
        <p>
          La sixième case arrête tout, même un coup déjà parti, et les personnages à terre sont sauvés. Lisez ce texte.
        </p>
        <ALire>
          <p>
            La colonne ne chante plus qu’une seule note, si claire que vous la sentez dans vos dents. Au-dessus des anneaux apparaît Nirn, votre monde, aussi large que la salle. C’est la nuit sur Cyrodiil, et vous reconnaissez le fleuve.
          </p>
          <p>
            Un géant de métal se tient au milieu de la plaine, un pied levé au-dessus d’un village. Dans les rues, de petites lanternes courent en tous sens. L’une ralentit, puis s’arrête et se lève vers le ciel. Bientôt, plus aucune ne bouge.
          </p>
        </ALire>

        <BookHeading>Vaelion tend la main vers la colonne</BookHeading>
        <p>
          Laissez les joueurs crier de joie, puis baissez la voix. Les gardes ont lâché leurs armes, mais Vaelion marche toujours. Il continue l’appel, il est à trois pas de la colonne, et il lève la main pour tout recommencer. Dites-le aux joueurs, demandez-leur ce qu’ils font, et taisez-vous.
        </p>
        <p>
          Le premier à répondre agit et réussit, sans jet. Demandez-lui de raconter son geste jusqu’au bout : où il attrape Vaelion, ce qu’il lui dit, comment le vieil homme finit à genoux. Aidez-le seulement avec la réaction de Vaelion.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le retenir',
              suite: 'Vaelion se débat à peine. Il pèse moins lourd qu’un enfant, et il continue l’appel dans les bras du personnage, de plus en plus bas.'
            },
            {
              quoi: 'Le frapper',
              suite: 'Il ne lève même pas le bras pour se défendre. Il tombe à genoux et cherche encore la colonne des doigts.'
            },
            {
              quoi: 'Lui parler',
              suite: 'Sa main s’arrête à un pouce du cristal, et il attend la suite. Laissez le joueur trouver ses mots. Quels qu’ils soient, Vaelion s’assoit par terre à la fin.'
            },
            {
              quoi: 'Le laisser faire',
              suite: 'Il pose la main sur la colonne, et rien ne change. Le Pylône a déjà choisi le monde des joueurs. Vaelion garde la main posée un long moment, puis ses jambes le lâchent.'
            }
          ]}
        />
        <p>
          Son appel s’est arrêté sur un prénom, Ilmiril, et il le répète sans passer au suivant. Attendez qu’un joueur lui demande qui c’est. « Une élève. Elle ne voulait pas partir. Elle est venue me voir dans mon bureau, la veille. » Il regarde ce joueur. « Je lui ai dit que la liste était déjà envoyée. Elle était encore sur ma table. » La lumière ne pâlit pas.
        </p>
        <p>
          Son sort appartient maintenant à toute la table. Faites parler chaque joueur avant d’appliquer la décision, et notez-la pour le scénario 15.
        </p>
        <Choix
          titre="Le sort de Vaelion"
          options={[
            {
              quoi: 'L’achever',
              suite: 'Un de ses gardes demande à lui tenir la main. Les joueurs acceptent ou non, puis celui qui porte le coup le raconte.'
            },
            {
              quoi: 'Le soigner',
              suite: 'Il regarde le bandage, puis la personne qui le serre. « Pourquoi ? » Il attend une vraie réponse.'
            },
            {
              quoi: 'Le laisser là',
              suite: 'Il se traîne jusqu’au mur et s’y adosse. Ses anciens élèves s’assoient près de lui, sans lui parler.'
            }
          ]}
        />

        <Autrement titre="Si Vaelion tombe avant la sixième case">
          <p>
            L’auteur du coup décrit la chute. Vaelion respire encore, au pied de la colonne. Gardes, Larethil et navire cessent le combat. Chaque joueur raconte ensuite comment son personnage remplit une des cases vides, avec un souvenir de Nirn pour les dernières, sans jet. Lisez le texte du géant, puis passez au prénom d’Ilmiril.
          </p>
        </Autrement>
        <Autrement titre="Si tous les personnages sont à terre">
          <p>
            Vaelion passe entre les corps, termine les réglages et touche la colonne. Il voudrait penser à ses élèves, mais il entend respirer les blessés derrière lui, et le Pylône ne comprend plus son souhait. La lueur blanche le quitte et cherche un autre visage.
          </p>
          <p>
            Elle s’arrête sur un personnage de votre choix. Demandez à son joueur son dernier souvenir avant de fermer les yeux. Le Pylône attache le monde à ce souvenir, et le choc fait tomber Vaelion à 0 de Santé. Lisez le texte du géant. Les gardes, désarmés, réveillent les survivants, qui ont chacun 1 point de Santé.
          </p>
          <p>
            Le personnage choisi gagne une Blessure, qui ne peut pas le tuer, et il entendra les pensées du Pylône jusqu’à la fin de la campagne. Le groupe est resté évanoui des heures, donc l’horloge du scénario 15 aura 4 crans au lieu de 6.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe s’enfuit par le puits">
          <p>
            Avec le fragment, il peut souffler dix minutes dans l’observatoire, une seule fois, car Vaelion préfère l’attendre près de la machine. Au retour, on reprend au même tour avec les mêmes cases pleines, et l’ennemi joue en premier.
          </p>
          <p>
            Sans le fragment, il laisse Vaelion libre de choisir son histoire. Avertissez les joueurs que ce serait la fin de la campagne. S’ils partent malgré tout, jouez la fin prévue pour un groupe d’accord avec Vaelion.
          </p>
        </Autrement>
        <Autrement titre="Si quelqu’un veut détruire le fragment">
          <p>
            Avertissez le joueur : le Pylône dormirait pour toujours, et le géant marcherait jusqu’au bout. S’il insiste, le cristal éclate. Vaelion s’assoit, ses gardes aussi, et plus personne n’a de raison de se battre. Le scénario 15 commence alors directement à « L’aube sans réponse ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le géant est arrêté pour une nuit seulement">
        <p>
          Il vous faut un quart d’heure pour finir. Laissez vos joueurs savourer leur victoire, puis apprenez-leur, ou rappelez-leur, que le fragment n’a de force que pour une nuit.
        </p>
        <ALire>
          <p>
            La poussière retombe, et la colonne tient toujours sa note. Un choc lointain secoue la roche, puis un autre, plus faible. Un dernier caillou roule dans le puits.
          </p>
          <p>
            Au-dessus de vous, Nirn tourne lentement. Une ligne claire est apparue à l’est, au bord de la mer. Sur le cristal de la colonne, des lettres s’allument une par une : « Tenu jusqu’à l’aube. »
          </p>
        </ALire>
        <p>
          Le choc vient de l’Oiseau du soleil. Le quatrième élève le portait depuis des heures, et il l’a posé brutalement dans la cendre, à bout de forces. Il est vivant, mais le navire ne volera plus.
        </p>
        <p>
          Irius a tout écouté à travers le fragment. « Il s’est arrêté. Vous l’avez vraiment arrêté. » On l’entend se moucher. « Et la colonne ? Elle dit quelque chose ? Lisez-moi ça, je ne vois rien d’ici. »
        </p>
        <p>
          Faites lire l’inscription par un joueur, et attendez qu’il demande ce qu’elle veut dire. « Ce que je craignais. Votre cristal suffit pour une nuit. Au matin il sera vide, et le géant finira son pas. »
        </p>
        <p>
          Et la nuit d’après ? « Nouvelle lune. Trois nuits sans Masser. Trois jours et trois nuits de marche, donc, et il ne restera plus grand-chose à sauver. Bon. Soignez-vous, asseyez-vous. Je prends la deuxième lanterne et j’arrive. Sur un pied, mais j’arrive. On a jusqu’à l’aube pour trouver mieux. »
        </p>
        <p>
          Montrez une dernière fois le village, sous le pied du géant. Les habitants sortent leurs charrettes et commencent à les charger. Arrêtez-vous sur cette image. Le scénario 15 commence dans la même salle, quelques minutes après.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Confiez ses explications à Calara ou à Helvion. En leur absence, Vaelion les donne lui-même, sans faire pâlir la lumière. S’il est mort aussi, c’est à vous de les donner.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est restée jusqu’au bout avec Vaelion">
          <p>
            Elle a profité de l’image pour remonter le puits. Elle rejoint l’épave de l’Oiseau du soleil et les mages du bord, qui ne veulent plus se battre.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir. Cochez ensuite les faits de votre partie, car le scénario 15 en dépend.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le Pylône est réveillé, et au moins un personnage est resté debout.', change: 'Le géant est immobile jusqu’à l’aube. L’horloge de la dernière nuit a 6 crans.', quand: 'Scénario 15' },
            { fait: 'Tous les personnages sont tombés.', change: 'Le Pylône a choisi le souvenir de l’un d’eux, mais la nuit est bien entamée. L’horloge n’a que 4 crans.', quand: 'Scénario 15' },
            { fait: 'Vaelion est vivant.', change: 'Il ne se bat plus. Il proposera de prendre lui-même le siège du Pylône, et c’est un piège, parce que la personne assise commande aussi le géant.', quand: 'Scénario 15' },
            { fait: 'Vaelion est mort.', change: 'Le groupe trouvera dans sa manche un carnet, avec le prix que demande la machine.', quand: 'Scénario 15' },
            { fait: 'Larethil a quitté la salle avant la fin du combat.', change: 'Elle attend dans l’observatoire, son épée posée devant elle, et demandera une place à bord.', quand: 'Scénario 15' },
            { fait: 'Larethil est restée avec Vaelion et a survécu.', change: 'Elle se cache dans l’épave du navire ennemi et ne se battra plus.', quand: 'Scénario 15' },
            { fait: 'Silene est morte en fermant le portail.', change: 'Elle voulait détruire la machine. Vous donnerez son avis à sa place pendant la discussion finale.', quand: 'Scénario 15' },
            { fait: 'Le fragment est détruit ou perdu.', change: 'Le Pylône reste endormi, et le géant marche toujours.', quand: 'Scénario 15' },
            { fait: 'L’Espoir de Cyrodiil a barré la route au tir.', change: 'Il a perdu 2 points de Coque à chaque tir. S’il lui en reste moins de 2, il faudra du temps pour le réparer.', quand: 'Scénario 15' },
            { fait: 'L’Oiseau du soleil s’est écrasé.', change: 'Son épave est à une heure de marche, et ses pièces peuvent réparer l’Espoir.', quand: 'Scénario 15' },
            { fait: 'Les lames tournent encore dans le puits.', change: 'Pour atteindre le volant, il faudra un jet d’Athlétisme DD 14. En cas d’échec, une lame inflige 1d10 dégâts.', quand: 'Scénario 15' },
            { fait: 'Un personnage a refusé l’autre vie offerte par Vaelion.', change: 'Gardez sa réponse mot pour mot. Elle aidera le joueur à raconter l’avenir de son personnage.', quand: 'Épilogues du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
