import type { Metadata } from 'next'
import Link from 'next/link'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Lumière du Pylône' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="Introduction">
        <p>
          Ce scénario contient la bataille finale de la campagne. Les personnages descendent au fond d’un puits creusé dans Masser, la grande lune rouge, pour réveiller le Pylône d’Aetherius. Cette machine très ancienne est la seule force capable d’arrêter le Numidium, le géant de métal qui traverse l’Empire en rasant les villes sur son passage.
        </p>
        <p>
          Le groupe possède la clé du Pylône, le cristal bleu trouvé au scénario 6 et appelé <strong>le fragment</strong>. Pour réveiller la machine, il doit accomplir trois gestes, chacun deux fois, et remplir ainsi six cases. Son ennemi le rejoint pendant ce travail. Les personnages doivent alors se partager entre la machine et la défense de ceux qui la règlent. La victoire dépend des six cases, et il n’est pas nécessaire de tuer l’adversaire pour l’obtenir.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, le Haut-Elfe qui a reconstruit le Numidium, enseignait autrefois la magie à Alinor, la capitale de son peuple. Il y a une soixantaine d’années, pendant la guerre contre l’Empire, l’armée lui a réclamé ses meilleurs élèves. Il a dressé lui-même une liste de soixante noms, et quatre d’entre eux seulement sont revenus. Depuis, Vaelion cherche un monde où cette guerre n’a jamais eu lieu. Il l’a trouvé dans une histoire où Tiber Septim, le fondateur de l’Empire actuel, n’a pas pris le pouvoir.
        </p>
        <p>
          Les Khajiits, le peuple des hommes-chats, affirment que les lunes tiennent le monde, et ils ont raison. Plusieurs histoires du monde pourraient exister à la fois, et les lunes l’attachent à une seule. Le Numidium affaiblit ce lien à chaque pas. Le Pylône, lui, commande les lunes. Une fois réveillé, il resserre le lien et immobilise le géant. Il permet aussi de choisir l’histoire à laquelle le monde est attaché, et c’est pour cette raison que Vaelion le convoite. Comme il n’a pas le fragment, il tente d’abord de convaincre les personnages de le lui céder.
        </p>
        <p>
          Pour l’instant, le géant s’arrête encore lorsque Masser brille dans le ciel. Mais la nouvelle lune tombe le lendemain, et le Numidium marchera alors sans entrave. Le Pylône doit être réveillé cette nuit.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Reprenez vos notes des scénarios 10 à 13. Elles déterminent l’avance du groupe sur Vaelion, les alliés présents et les bonus dont disposent les personnages. Relevez aussi la Coque de l’Espoir de Cyrodiil, le navire volant du groupe, qui mesure sa solidité depuis le scénario 11. Notez enfin l’<strong>ancre</strong> de chaque personnage, c’est-à-dire le lieu ou la personne qu’il a cherché des yeux au décollage, au scénario 12. S’il vous manque une ancre, demandez au joueur ce qui donne à son personnage l’envie de rentrer.
        </p>

        <RuleBox title="L’avance du groupe" label="Règle">
          <p>
            Les personnages atteignent la salle du Pylône avant Vaelion et disposent de quelques tours pour travailler sans ennemi. Comme en combat, chaque personnage a un déplacement et une action par tour. L’avance est de <strong>1 tour</strong>, modifiée comme suit.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+1</strong> si le groupe est descendu dès l’ouverture du puits, sans dormir, s’attarder dans l’observatoire ni retourner au navire.</li>
            <li><strong>+1</strong> s’il a aligné les anneaux de la porte du puits. Il a pu la refermer derrière lui, et Vaelion doit la forcer.</li>
            <li><strong>+1</strong> s’il a barré le puits avec les câbles emportés au scénario 11, ce qui suppose la capture du saboteur Lucan. Vaelion doit dégager le passage.</li>
            <li><strong>-1</strong> si la marque gravée par le démon au scénario 12 brille toujours sur la porte du cœur, à bord du navire. Vaelion a suivi sa lueur et arrive un tour plus tôt.</li>
          </ul>
          <p>
            Si l’avance est de 0 ou moins, Vaelion arrive dès que vous avez décrit la salle (zone 2).
          </p>
        </RuleBox>
        <RuleBox title="Les bonus acquis" label="Règle">
          <p>
            Notez chacun de ces bonus sur un papier. Au début de la partie, remettez-le au joueur concerné, ou au groupe entier s’il s’agit d’une relance. Chaque papier sert une seule fois. Un même jet peut recevoir au plus un bonus de +2 et une relance, sans compter l’aide d’un compagnon.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>+2 pour accorder le fragment,</strong> au personnage désigné devant l’instrument de l’observatoire, au scénario 13.</li>
            <li><strong>+2 à un jet de Sang-froid,</strong> au personnage qui a dit la vérité au fantôme de la bibliothèque, au scénario 11, s’il ne l’a pas encore utilisé.</li>
            <li><strong>Une relance d’un jet de Sang-froid,</strong> si le fantôme de Jazhira a enseigné au groupe son geste contre la peur, au scénario 13.</li>
            <li><strong>Une seconde relance d’un jet de Sang-froid,</strong> si le groupe a sauvé Livia, la messagère impériale, au scénario 10.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Dans ce scénario, un jet n’est un échec que s’il manque au moins 5 points pour atteindre le DD. S’il en manque de 1 à 4, l’action réussit avec une complication mineure. Les attaques et les jets de Défense suivent la règle habituelle et échouent dès qu’il manque 1 point. Les autres exceptions sont signalées dans le texte. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="1. Le puits">
        <p>
          Le scénario commence au bord du puits, sous l’observatoire. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Un souffle glacé monte d’un puits circulaire, assez large pour y loger une maison. Aucun escalier n’y descend. Trois paliers de pierre s’étagent le long de la paroi, séparés par quatre immenses lames de pierre qui sortent des murs. Au fond, très loin, une lueur pâle grandit et décroît avec lenteur.
          </p>
        </ALire>
        <Plan id="act-iv/the-aetherius-pylon" cle="puits" />
        <p>
          L’air du puits est respirable, et les personnages n’ont plus besoin de leur lanterne magique. Le fond se trouve à quarante mètres, mais on tombe très lentement sur la lune, et il suffit de sauter d’un palier à l’autre.
        </p>

        <BookHeading>Les lames</BookHeading>
        <p>
          Les lames forment un piège contre les voleurs, commandé par un volant de pierre situé sur le premier palier. Elles tournent si l’alarme a été donnée au scénario 13, lors du combat contre les deux gardes morts du couloir. Décrivez alors leur mouvement aux joueurs avant que leurs personnages ne sautent. Dans le cas contraire, elles sont immobiles et la descente ne demande aucun jet.
        </p>
        <p>
          Pour franchir les lames en mouvement, chaque personnage effectue un jet d’Athlétisme DD 14. En cas d’échec, il est fauché en plein saut, subit 1d10 dégâts et termine la descente en roulant.
        </p>
        <p>
          Un personnage peut aussi bloquer le mécanisme pour de bon en manœuvrant le volant, avec un jet de Crochetage DD 15. Une fois arrêtées, les lames laissent passer tout le monde, y compris Vaelion. En cas d’échec, le volant repart en arrière et heurte le personnage, qui subit 1d6 dégâts, et les lames continuent de tourner.
        </p>
        <p>
          Le groupe peut au contraire tourner le piège contre ses poursuivants. Un personnage retient le volant, ce qui immobilise les lames pendant que ses compagnons descendent. Il le lâche ensuite et saute le dernier, avec un jet d’Athlétisme DD 14. En cas d’échec, il subit 1d10 dégâts, mais atteint le fond et le piège fonctionne. Rappelez aux joueurs que le puits est la seule issue. Si les lames tournent au passage de Vaelion, elles tuent l’un de ses gardes.
        </p>

        <BookHeading>L’arche</BookHeading>
        <p>
          Le dernier palier donne sur une arche où sont gravés ces mots : « Ici, ce que vous dites est entendu. » Expliquez-en le sens aux joueurs. Dans la salle du Pylône, la lumière pâlit à chaque mensonge, et toutes les personnes présentes le voient.
        </p>
      </BookSection>

      <BookSection title="2. La salle du Pylône">
        <ALire>
          <p>
            L’arche s’ouvre sur une salle si haute que son plafond se perd dans l’obscurité. En son centre s’élève une colonne de cristal et de métal, entourée de trois anneaux de pierre qui flottent à hauteur d’épaule. Six rayons dorés en jaillissent. Le long des murs, des lunes gravées s’éclairent tour à tour.
          </p>
          <p>
            Un siège de pierre est placé au pied de la colonne. Un squelette de Khajiite, à peine plus grand que celui d’un enfant, y est assis sous un châle bleu. Autour de lui, la pierre est couverte de petits traits, groupés par sept.
          </p>
          <p>
            Un bourdonnement emplit la salle et une clarté blanche effleure vos visages. Peu à peu, le bruit devient une chanson.
          </p>
        </ALire>
        <p>
          Demandez à chaque joueur quelle chanson entend son personnage. Le Pylône fait entendre à chacun un air de son pays, et les joueurs s’en aperçoivent en comparant leurs réponses.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="salle" />
        <p>
          La salle mesure trente mètres de large, et l’arche, au sud, en est la seule issue. Présentez aux joueurs les éléments suivants, qui serviront pendant la bataille.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Les anneaux.</strong> On se baisse pour passer dessous et atteindre la colonne. Un anneau se pousse à l’épaule et doit être arrêté face à la lune gravée qui lui correspond. L’un des trois est déjà à sa place, et il reste à régler les deux autres.</li>
          <li><strong>L’encoche.</strong> Creusée du côté est de la colonne et large comme un pouce, elle reçoit le fragment. Le personnage qui y travaille est à découvert.</li>
          <li><strong>Les six rayons.</strong> Chacun sort d’une lentille de verre fixée à la colonne. On passe dessous en se baissant, sans jet, mais une créature poussée dans un rayon subit 1d10 dégâts, que son armure ne réduit pas.</li>
          <li><strong>Le siège.</strong> Il ne sert pas pendant ce scénario, mais il est au centre du suivant.</li>
        </ul>

        <BookHeading>La gardienne</BookHeading>
        <p>
          Le squelette est celui de Jazhira, une pilote khajiite qui a passé sa vie dans ce siège à maintenir la machine éveillée. Elle gravait un trait par jour. Les personnages qui ont rencontré son fantôme dans l’observatoire reconnaissent son châle. Si l’un d’eux a emporté la couverture qu’elle leur conseillait de prendre, il peut la poser sur les genoux du squelette sans dépenser d’action.
        </p>

        <BookHeading>Réveiller le Pylône</BookHeading>
        <p>
          Dessinez six cases sur une feuille placée au centre de la table, deux pour chacun des trois gestes : les anneaux, le fragment et l’esprit. Expliquez ensuite la règle suivante aux joueurs.
        </p>
        <RuleBox title="Les six cases" label="Règle">
          <p>
            Le Pylône se réveille lorsque les six cases sont remplies. Tenter un geste coûte une action, et un geste réussi remplit une case. Les deux cases des anneaux et les deux cases du fragment se remplissent dans l’ordre de votre choix. Les deux cases de l’esprit ne sont accessibles que lorsque ces quatre premières sont pleines.
          </p>
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Geste</th>
                  <th>Cases</th>
                  <th>Jet</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Pousser un anneau</td><td>2</td><td>Athlétisme ou Crochetage DD 15</td></tr>
                <tr><td>Accorder le fragment</td><td>2</td><td>Altération ou Savoir (ciel ou Dwemers) DD 15</td></tr>
                <tr><td>L’esprit</td><td>2</td><td>Sang-froid DD 15</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Une case par tour.</strong> Plusieurs personnages peuvent tenter un geste pendant le même tour, mais une seule réussite est retenue. Les cases offertes par un allié ou par un objet s’y ajoutent et se remplissent aussitôt.
          </p>
          <p>
            <strong>Résultat du jet.</strong> S’il manque de 1 à 4 points, le geste réussit, mais le personnage perd 1d6 points de Santé ou un objet. S’il manque au moins 5 points, la case reste vide et le personnage subit l’effet décrit plus bas pour ce geste. Une case pleine n’est jamais perdue.
          </p>
          <p>
            <strong>Le chant du Pylône.</strong> Lorsque la quatrième case est remplie, la colonne se met à chanter, et ce chant s’entend jusqu’à la surface. Si Vaelion n’est pas encore arrivé, il balaie tous les obstacles et entre aussitôt, même s’il restait des tours d’avance au groupe.
          </p>
        </RuleBox>
        <p>
          <strong>Pousser un anneau.</strong> L’anneau pivote en grondant et se bloque face à sa lune. En cas d’échec, il revient brusquement en arrière et projette le personnage dans un rayon, ce qui lui inflige 1d10 dégâts. Un compagnon placé à côté de lui peut le retenir et lui éviter ces dégâts, à condition de ne pas avoir encore utilisé son déplacement du tour.
        </p>
        <p>
          <strong>Accorder le fragment.</strong> Le personnage fait tourner le cristal dans l’encoche, comme on accorde un luth, jusqu’à ce que la note de la colonne change. En cas d’échec, le cristal jaillit de l’encoche et flotte dans la salle. La première créature qui agit ensuite, alliée ou ennemie, peut s’en saisir avec son déplacement. Pour le reprendre à un garde, il faut réussir un jet de Combat au contact, d’Athlétisme ou de Vol à la tire contre la Garde de celui-ci.
        </p>
        <p>
          <strong>L’esprit.</strong> Le personnage pose la main sur la colonne et pense au monde qu’il veut conserver. Son joueur décrit un détail de Nirn, le monde des personnages, vu pendant la campagne, et le Pylône attache le monde à cette histoire. En cas d’échec, deux versions du souvenir se superposent et le personnage ne distingue plus la vraie. Il subit un malus de -2 à tous ses jets jusqu’à ce qu’un compagnon lui crie le nom de son ancre, ce qui ne coûte pas d’action.
        </p>

        <BookHeading>Les alliés</BookHeading>
        <p>
          Les alliés que le groupe a emmenés au scénario 13 sont présents dans la salle. Chacun apporte son aide une seule fois, avant ou pendant la bataille, lorsqu’un joueur la demande. Cette aide ne coûte pas d’action. Le reste du temps, les alliés se tiennent à l’abri et les ennemis ne s’en prennent pas à eux.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>,</strong> une mage spécialiste des cristaux bleus, remplit une case du fragment.</li>
          <li><strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>,</strong> l’artisan qui a construit le navire, remplit une case des anneaux.</li>
          <li><strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>,</strong> un envoyé des Elfes noirs et un guerrier aguerri, retient un garde jusqu’à la fin du combat.</li>
          <li><strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>,</strong> le vieux savant à l’origine du voyage, est resté au navire et parle à travers le fragment. S’il est vivant, ses conseils donnent un bonus de +2 à un jet de Sang-froid.</li>
          <li><strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,</strong> une espionne, surveille les murs. Elle intervient lorsque le portail s’ouvre (zone 4).</li>
        </ul>

        <BookHeading>Les tours d’avance</BookHeading>
        <p>
          Jouez l’avance du groupe tour par tour. Les personnages accomplissent des gestes, s’entraident pour obtenir un bonus de +2 ou prennent position en vue de la bataille. À la fin de chaque tour, remplissez la case gagnée, puis signalez l’approche de l’ennemi. Des pierres roulent d’abord en haut du puits. Plus tard, des voix elfiques se répondent d’un palier à l’autre.
        </p>
        <p>
          Si le groupe avait laissé le fragment au navire, il a dû l’attendre au bord du puits avant de descendre et perd 1 tour d’avance. Corvus, un jeune mage du bord, le lui a apporté dans son coffret de plomb. S’il est mort au scénario 13, sa camarade Aude s’en est chargée.
        </p>
      </BookSection>

      <BookSection title="3. L’offre de Vaelion">
        <p>
          Vaelion entre lorsque l’avance du groupe est épuisée ou que la quatrième case est remplie. Les personnages ont pu lire son nom la nuit de leur évasion et ont entendu sa voix au-dessus du port d’Anvil, mais ils ne l’ont encore jamais vu. Si le fragment n’a pas quitté son coffret, remplacez dans le texte suivant le cristal bleu par le coffret.
        </p>
        <ALire>
          <p>
            Des pas se rapprochent dans le puits. Sous l’arche paraît un Haut-Elfe âgé, si grand qu’il doit courber la tête. Il est maigre, ses cheveux blancs sont noués sur la nuque et la cendre a noirci l’ourlet de sa robe ivoire. Des gardes le suivent et se déploient devant la sortie.
          </p>
          <p>
            Il contemple d’abord la colonne, du pied jusqu’à l’endroit où elle disparaît dans le noir, une main appuyée au mur. Son regard descend ensuite vers le cristal bleu. D’un geste, il arrête ses gardes.
          </p>
        </ALire>
        <p>
          Vaelion étudie cet endroit depuis onze ans et a fait rechercher le fragment partout. Il remercie les personnages de le lui avoir apporté et leur propose de discuter. Son offre est sincère, et il est épuisé d’avoir porté son navire par sa seule magie.
        </p>
        <p>
          La conversation sert également ses intérêts. Les anneaux et le fragment doivent être réglés avant l’esprit, et le groupe accomplit donc une partie du travail à sa place. Il se réserve en revanche le dernier geste, qui décide de l’histoire du monde, et attaque quiconque pose la main sur la colonne.
        </p>

        <BookHeading>L’escorte</BookHeading>
        <p>
          Trois gardes accompagnent l’archimage. Ce sont d’anciens élèves revenus de la guerre. Le quatrième survivant est resté à bord de leur navire, l’Oiseau du soleil, qu’il maintient en l’air. Si les lames du puits tournaient, elles ont tué une garde nommée Nirya, et la manche de Vaelion est tachée de sang. L’archimage tient à ce que les personnages connaissent le nom de la morte. « Elle s’appelait Nirya. Elle était revenue de la guerre, elle. »
        </p>
        <p>
          Si la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commandait l’assaut de Fort Brisegrès au scénario 1, est repartie libre du marais au scénario 11, elle remplace l’un des gardes, qui attend au navire. Les personnages la reconnaissent à sa manière d’ajuster ses gants en les observant.
        </p>

        <BookHeading>La discussion</BookHeading>
        <p>
          La discussion se joue sans jet, à l’exception de ceux indiqués plus bas. Vaelion annonce d’emblée son but : un monde où Tiber Septim meurt inconnu, où l’Empire n’existe pas et où la guerre n’a jamais éclaté. Ses élèves y seraient vivants, et peut-être aussi les morts que pleurent les personnages. Il écoute chaque argument avec l’attention d’un professeur et y répond avec franchise.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><strong>Les villes détruites.</strong> Il reconnaît les avoir fait écraser, ainsi que de nombreux villages. Il affirme que tous seront intacts dans le nouveau monde, où personne n’aura entendu parler de lui.</li>
          <li><strong>Un Empire en paix.</strong> Il n’y croit pas. Tiber Septim a pris Alinor en moins d’une heure avec ce même géant, et Vaelion refuse de se fier à ses héritiers.</li>
          <li><strong>Le droit de décider pour tous.</strong> Il répond par une question. « Si vous pouviez revoir ce soir quelqu’un que vous avez perdu, à qui demanderiez-vous la permission ? »</li>
          <li><strong>Les gens qui ne naîtront pas.</strong> Il sait que des millions de parents ne se rencontreraient jamais sans l’Empire. Il répond que ces gens ne souffriront pas, puisqu’ils n’auront jamais existé.</li>
          <li><strong>La naissance de ses soixante élèves.</strong> Il évite cette question depuis onze ans et ne trouve d’abord rien à dire. Il finit par admettre qu’il ignore si ses élèves naîtront. La lumière reste claire, et ses gardes se tournent vers lui.</li>
        </ul>
        <p>
          Quelle que soit sa durée autour de la table, toute cette scène n’occupe qu’un seul tour, y compris l’offre et les doutes de Larethil décrits ci-dessous. Un personnage mène la conversation pendant que chacun des autres dispose de son action. Ils peuvent continuer à régler les anneaux et le fragment selon les règles habituelles. Vaelion le remarque et les laisse faire. Si le Pylône se met à chanter, il sourit et achève sa phrase.
        </p>
        <p>
          Le personnage qui parle peut prolonger la discussion en réussissant un jet de Discours DD 16, ce qui donne au groupe un tour supplémentaire. Il bénéficie d’un bonus de +2 s’il a évoqué les gens qui ne naîtront pas, ou s’il menace sérieusement de briser le fragment. S’il bluffe, la lumière pâlit et le bonus est perdu. En cas d’échec, Vaelion s’impatiente et le combat commence à la fin du tour.
        </p>
        <p>
          Si un personnage pose la main sur la colonne, Vaelion s’interrompt et le combat commence immédiatement. Il commence aussi si le groupe attaque le premier. Vaelion s’y attendait : personne n’est surpris, et les personnages perdent ce tour de travail.
        </p>

        <BookHeading>Une autre vie</BookHeading>
        <p>
          Vaelion s’adresse ensuite au personnage qui a le plus à regagner. Choisissez celui qui a eu une vision dans la serre, au scénario 13, et décrivez la maison avec les mots de son joueur. Si personne n’a eu de vision, prenez un personnage dont le passé est bien établi et imaginez sa vie sans la prison.
        </p>
        <p>
          La clarté blanche se pose sur le visage de ce personnage, et une image visible de tous se forme au-dessus des anneaux. On y voit sa maison, une table dressée et sa famille réunie autour de lui. Il y est un peu plus âgé qu’aujourd’hui. Vaelion lui explique que, dans ce monde, personne n’est jamais venu l’arrêter. « Remettez-moi la clé et reculez. Vous dormirez chez vous cette nuit. »
        </p>
        <p>
          Précisez aux joueurs que la lumière reste claire et que Vaelion dit donc la vérité. Si le personnage demande s’il naîtra dans un monde sans Empire, l’archimage lui montre la place qu’il occupe à table. Seul le joueur concerné répond à cette offre. Notez sa réponse mot pour mot, car vous la lui relirez à la fin de la campagne.
        </p>
        <p>
          Si le personnage est tenté, laissez le groupe en débattre sans jet. Vaelion a besoin d’une salle vide, et un seul refus suffit à provoquer le combat. Le personnage tenté choisit alors son camp ou reste à l’écart.
        </p>
        <p>
          Si tous acceptent, prévenez les joueurs que cette décision met fin à la campagne et demandez-leur de la confirmer. S’ils la maintiennent, Vaelion achève les réglages et pose la main sur la colonne. Chaque personnage se réveille chez lui, dans un monde sans Empire où le groupe n’a jamais existé. Un seul se souvient des autres. Les joueurs décident ensemble duquel il s’agit, et son joueur raconte sa première matinée. La campagne s’achève ainsi, et le scénario 15 n’est pas joué.
        </p>

        <BookHeading>Les doutes de Larethil</BookHeading>
        <p>
          Si Larethil est présente, les personnages peuvent la détacher de son maître. Elle doit sa carrière à Vaelion et l’a suivi sans lui avouer sa crainte. L’Empire existait bien avant sa naissance, et elle ignore si un monde sans lui aurait une place pour elle ou pour ses deux sœurs, qui vivent à Alinor de sa solde.
        </p>
        <p>
          Elle n’aborde pas le sujet d’elle-même, mais elle ajuste ses gants dès qu’il est question des gens qui ne naîtront pas. Si un personnage lui en parle, elle se tourne vers Vaelion. « Et moi, archimage ? Est-ce que j’existerai, dans votre monde ? » Il lui assure que oui, et la lumière pâlit dans toute la salle. « Et mes sœurs ? » demande-t-elle. Il garde le silence.
        </p>
        <p>
          Un personnage peut dès lors la convaincre de partir en dépensant une action et en réussissant un jet de Discours DD 15. Elle rengaine son épée et remonte dans l’observatoire sans un regard pour l’archimage. En cas d’échec, elle reste par loyauté et, lorsque le combat commence, frappe avant les autres ennemis. Ce jet peut encore être tenté pendant la bataille.
        </p>

        <BookHeading>La fin de la discussion</BookHeading>
        <p>
          Vaelion met un terme à l’échange lorsqu’il comprend que le groupe ne lui cédera pas la colonne. Il exprime ses regrets, demande aux personnages de s’écarter de la machine et leur laisse le temps de reculer. Il lève ensuite la main, et ses gardes avancent.
        </p>
      </BookSection>

      <BookSection title="4. La bataille du Pylône">
        <p>
          Rappelez aux joueurs que leur but est de remplir les cases restantes en protégeant ceux qui travaillent. Placez les personnages là où ils se trouvaient à la fin de la discussion. Vaelion et ses gardes partent de l’arche.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="bataille" />
        <RuleBox title="Le déroulement d’un tour" label="Règle">
          <p>
            Au début du combat, chaque joueur effectue comme d’habitude un jet de Perception DD 12. Les personnages qui réussissent sont rapides et agissent avant les ennemis. Les autres sont lents et agissent après eux. Cet ordre vaut pour tout le combat. Comptez les tours avec un dé posé près de la feuille des six cases. Chaque tour comprend cinq étapes.
          </p>
          <ol className="mb-4 list-decimal space-y-2 pl-6">
            <li><strong>Annonce.</strong> Vous annoncez le numéro du tour et les intentions visibles des ennemis.</li>
            <li><strong>Personnages rapides.</strong> Chacun dispose d’un déplacement et d’une action. Si un geste réussit, posez un jeton à côté de sa case.</li>
            <li><strong>Ennemis.</strong> Vaelion agit le premier, puis ses gardes. Les événements du tour, s’il y en a, se produisent selon le tableau « Les événements de la bataille ».</li>
            <li><strong>Personnages lents.</strong> Ils agissent à leur tour et peuvent eux aussi gagner le jeton.</li>
            <li><strong>Fin du tour.</strong> Si le jeton est toujours en place, la case est remplie. La sixième case met fin au combat.</li>
          </ol>
        </RuleBox>
        <RuleBox title="Protéger ceux qui travaillent" label="Règle">
          <p>
            Un personnage blessé après avoir réussi un geste risque de lâcher la machine avant la fin du tour. Il effectue un jet d’Athlétisme DD 13, qui échoue dès qu’il manque 1 point. En cas d’échec, retirez le jeton. Un personnage réduit à 0 point de Santé lâche la machine sans jet.
          </p>
          <p>
            Un compagnon placé à côté du personnage qui travaille peut le couvrir une fois par tour, sans dépenser d’action. Il effectue alors le jet de Défense à sa place et, en cas d’échec, subit lui-même les dégâts.
          </p>
        </RuleBox>
        <RuleBox title="Les événements de la bataille" label="Règle">
          <div className="table-wrap">
            <table className="stat-table">
              <thead>
                <tr>
                  <th>Tour</th>
                  <th>Événement</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>2</td><td>Un portail s’ouvre juste après les attaques des ennemis.</td></tr>
                <tr><td>4</td><td>Irius demande une décision au début du tour. L’Oiseau du soleil tire après les attaques des ennemis.</td></tr>
                <tr><td>6</td><td>Un second tir a lieu dans les mêmes conditions, deux tours après le premier, si le Thalmor a obtenu du verre de garde au scénario 11.</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Bataille courte.</strong> Si les quatre premières cases sont déjà pleines au début du combat, le portail s’ouvre au tour 1 et le premier tir a lieu au tour 2.
          </p>
          <p>
            <strong>Ennemis préparés.</strong> Si Vaelion savait où se poser, ses gardes et lui agissent avant tous les personnages au premier tour. Il le savait si le groupe a utilisé le fragment pour ouvrir la porte enterrée, au scénario 13, car la lumière était visible de très loin. Il le savait aussi si le Thalmor, la faction qui gouverne les Hauts-Elfes, a volé ou recopié la tablette de l’Airain creux, sur laquelle la route est gravée.
          </p>
        </RuleBox>
        <p>
          Un personnage lent travaille sans danger, puisque les ennemis ont déjà agi lorsque vient son tour. Cette tactique est valable. Pour que le choix reste difficile, donnez aux personnages lents d’autres urgences, comme un compagnon à terre ou le portail, qui s’ouvre juste avant leur tour.
        </p>

        <RuleBox title="Un tour de bataille" label="Exemple">
          <p>
            Trois cases sont pleines, et la quatrième est une case du fragment. Nadia joue Iszara, une guerrière à bouclier, et Chloé joue Oriane, une mage sans armure. Toutes deux sont rapides. Bastien joue l’archer Dro’zhan, qui est lent. Leur allié Vedran retient l’un des trois gardes.
          </p>
          <p>
            <strong>Annonce.</strong> Le MJ annonce le tour 1. Vaelion regarde l’encoche, et deux gardes courent vers la machine.
          </p>
          <p>
            <strong>Personnages rapides.</strong> Oriane accorde le fragment. Chloé obtient 5 sur le dé et ajoute 8, soit 13 contre un DD de 15. Il manque 2 points : le geste réussit, Oriane perd 3 points de Santé et le MJ pose un jeton. Iszara se place à côté d’elle et frappe le premier garde qui accourt. Son résultat de 19 dépasse la Garde de 12, et elle inflige 6 dégâts.
          </p>
          <p>
            <strong>Ennemis.</strong> Vaelion lance son premier éclair sur Oriane. Iszara la couvre et obtient 18 en Défense contre une Attaque de 16, ce qui dévie l’éclair. Le second touche Dro’zhan, qui perd 5 points de Santé. Un garde attaque Iszara, qui pare son coup. L’autre frappe Oriane et lui inflige 4 dégâts. Iszara l’a déjà couverte pendant ce tour et ne peut plus intervenir. Chloé effectue donc un jet d’Athlétisme DD 13, obtient 14, et Oriane ne lâche pas le cristal.
          </p>
          <p>
            <strong>Personnages lents.</strong> Dro’zhan tire sur le garde blessé. Il obtient 20 contre une Garde de 12 et inflige 7 dégâts, qui le mettent hors de combat.
          </p>
          <p>
            <strong>Fin du tour.</strong> Le jeton est toujours en place. La quatrième case est remplie, le Pylône se met à chanter, et les cases de l’esprit deviennent accessibles.
          </p>
        </RuleBox>

        <BookHeading>Tactique de Vaelion</BookHeading>
        <p>
          Vaelion veut éloigner les personnages de la colonne. Changer l’histoire du monde exige du temps et du calme, et il doit donc vider la salle avant d’y poser la main. Ses gardes achèveront les réglages si nécessaire. Il reste près de l’arche et lance deux éclairs par tour, à n’importe quelle distance, sur deux cibles différentes. Le premier vise le personnage qui travaille ou, à défaut, le dernier à avoir touché la machine. Il prend toujours soin d’épargner la colonne.
        </p>

        <BookHeading>Tactique des gardes</BookHeading>
        <p>
          Les gardes se battent avec courage malgré leur peur, car Vaelion leur a promis le retour de leurs camarades. À chaque tour, l’un d’eux se précipite vers la machine pendant que les autres attaquent ceux qui la défendent. Larethil affronte l’adversaire le plus dangereux.
        </p>
        <p>
          Chaque garde porte, cousu dans sa manche, un morceau de tissu où figure une partie des gestes, afin de pouvoir terminer le travail si l’archimage mourait. Larethil n’en possède pas. Lorsque le premier garde tombe, sa manche se déchire et révèle le tissu couvert de signes.
        </p>
        <p>
          Lire un morceau coûte une action et remplit aussitôt une case des anneaux ou du fragment, en plus de celle du tour. Si ces quatre cases sont pleines, le tissu donne un bonus de +2 au prochain jet de l’esprit. Chaque morceau ne sert qu’une fois.
        </p>

        <BookHeading>Utiliser les rayons</BookHeading>
        <p>
          Un personnage peut pousser un ennemi dans un rayon avec un jet de Combat au contact ou d’Athlétisme contre sa Garde. La cible subit 1d10 dégâts, que son armure ne réduit pas, et perd son prochain tour. Vaelion ne peut perdre un tour de cette manière qu’une seule fois. En cas d’échec, le personnage se retrouve coincé entre l’ennemi et le rayon, et devient la prochaine cible de cet ennemi.
        </p>
        <p>
          Il est aussi possible de briser une lentille avec un jet d’Archerie, de Destruction ou de Combat au contact DD 15. Le rayon dévié frappe un ennemi choisi par le joueur et lui inflige 1d10 dégâts, puis s’éteint définitivement.
        </p>

        <BookHeading>Le portail</BookHeading>
        <p>
          Au tour 2, les mages de l’Oiseau du soleil tentent d’envoyer un soldat en renfort. L’air tremble contre le mur nord, la pierre se couvre de givre et un portail commence à s’ouvrir. Silene, qui a espionné Vaelion pendant trois mois, reconnaît ce givre. Elle prévient le groupe et saisit le bord du portail à mains nues pour le refermer.
        </p>
        <p>
          Annoncez clairement le danger aux joueurs. Si personne n’aide Silene avant les prochaines attaques des ennemis, elle ferme le portail seule et meurt de froid. Les personnages lents peuvent la rejoindre immédiatement, et les personnages rapides au début du tour suivant.
        </p>
        <p>
          Fermer le portail coûte une action et demande un jet d’Athlétisme, d’Altération ou de Conjuration DD 15. En cas de réussite, Silene retourne à l’abri, les mains couvertes de givre. En cas d’échec, le froid repousse le personnage, mais les autres peuvent encore essayer dans le même délai.
        </p>
        <p>
          En l’absence de Silene, le même jet permet de fermer le portail. Si personne n’y parvient, le soldat en sort au tour suivant. Il a le profil d’un garde de l’archimage, mais aucun tissu dans la manche.
        </p>

        <BookHeading>Le tir de l’Oiseau du soleil</BookHeading>
        <p>
          Le navire de Vaelion flotte au-dessus de l’observatoire. Au tour 4, ses mages essaient de percer la roche jusqu’à la salle pour secourir leur maître. Au début du tour, Irius avertit le groupe à travers le fragment et propose de placer l’Espoir de Cyrodiil sur la trajectoire. S’il est mort, la jeune mage Aude parle à sa place. Rappelez aux joueurs la Coque de leur navire et précisez qu’il lui en faut au moins 2 points pour rentrer.
        </p>
        <p>
          Si le groupe accepte, l’Espoir perd 2 points de Coque. Un choc retentit au-dessus de la salle et un peu de poussière tombe, sans blesser personne.
        </p>
        <p>
          Si le groupe refuse, le tir frappe la roche après les attaques des ennemis. Vaelion crie à ses mages d’épargner la colonne, mais ils sont trop loin pour l’entendre. Le plafond résiste, mais des blocs s’en détachent. Chaque personnage doit réussir un jet d’Athlétisme DD 15 ou subir 1d10 dégâts.
        </p>
        <p>
          Avec 0 ou 1 point de Coque, l’Espoir ne peut pas décoller et le tir atteint la roche. Si le Thalmor a emporté au scénario 11 au moins une plaque de verre de garde, le verre qui protège les navires volants, l’Oiseau du soleil tire une seconde fois deux tours plus tard. Irius pose alors de nouveau la question.
        </p>
        <RuleBox title="Le second géant" label="Option">
          <p>
            Cette option s’adresse aux joueurs qui connaissent le jeu Morrowind. Son héros, le Nérévarine, y affronte un autre géant de laiton nommé Akulakhan. Au moment du tir, le Nérévarine peut surgir aux commandes de ce géant et percuter l’Oiseau du soleil. Le choc fait trembler la salle et empêche le tir.
          </p>
          <p>
            Il s’agit d’une invention de cette campagne. Akulakhan est détruit dans le jeu, et le Nérévarine ne le pilote que dans un texte non officiel, <em>Landfall: Day One</em>.
          </p>
        </RuleBox>

        <BookHeading>L’appel</BookHeading>
        <p>
          Lorsque la cinquième case est remplie, ou dès que Vaelion n’a plus que 24 points de Santé, il décide d’arracher le fragment. Il quitte l’arche et marche vers l’encoche sans se protéger, en récitant un à un les prénoms de ses anciens élèves. Sa Garde n’est plus que de 13, mais son Attaque atteint 18. Ses gardes, qui répondaient autrefois à cet appel, baissent leurs armes pour l’écouter, de même que Larethil.
        </p>
        <p>
          À chacun de ses tours, Vaelion lance un seul éclair sur le personnage qui travaille, puis tend la main vers le cristal. Demandez aux joueurs qui défend l’encoche. Il doit s’agir d’un autre personnage que celui qui travaille.
        </p>
        <p>
          Le défenseur effectue un unique jet de Combat au contact, de Défense ou d’Athlétisme DD 18, sans dépenser son action. S’il manque de 1 à 4 points, il tient bon mais perd 1d6 points de Santé. En cas d’échec, Vaelion s’empare du cristal. Il s’en empare sans jet si personne ne garde l’encoche.
        </p>
        <p>
          Reprendre le cristal coûte une action et demande un jet de Combat au contact, d’Athlétisme ou de Vol à la tire DD 13. Comme pour une attaque, ce jet échoue dès qu’il manque 1 point. En cas de réussite, le personnage replace aussitôt le cristal dans l’encoche.
        </p>
        <p>
          La machine fonctionne encore un tour sans le cristal, ce qui permet d’y gagner une case. Si Vaelion détient toujours le cristal à son tour suivant, elle s’arrête, et aucune case ne peut plus être remplie tant que les personnages ne l’ont pas repris. Les gardes retrouvent alors espoir, reprennent le combat et agissent désormais avant tous les personnages.
        </p>

        <BookHeading>Si Vaelion tombe avant la sixième case</BookHeading>
        <p>
          Laissez le joueur qui l’a vaincu décrire sa chute. Vaelion s’effondre au pied de la colonne, mais il respire encore. Ses gardes, Larethil et l’Oiseau du soleil cessent aussitôt le combat. Les cases vides se remplissent sans jet : chaque joueur raconte comment son personnage accomplit l’un des gestes restants, avec un souvenir de Nirn pour ceux de l’esprit. Lisez ensuite le texte de la zone 5 et reprenez à « L’élève ».
        </p>

        <BookHeading>Si le groupe s’enfuit</BookHeading>
        <p>
          Vaelion laisse passer un groupe qui s’enfuit par le puits avec le fragment. Il préfère l’attendre près de la machine, car le géant ne peut être arrêté que cette nuit et les personnages devront revenir avec leur clé. Ils peuvent se reposer dix minutes dans l’observatoire, une seule fois. À leur retour, le combat reprend au même tour, avec les mêmes cases remplies, et les ennemis agissent les premiers.
        </p>
        <p>
          Un groupe qui abandonne le fragment laisse Vaelion choisir l’histoire du monde. Avertissez les joueurs que la campagne s’arrêterait là. S’ils partent malgré tout, jouez la fin décrite dans « Une autre vie » (zone 3) pour un groupe qui accepte l’offre.
        </p>

        <BookHeading>Si un personnage veut détruire le fragment</BookHeading>
        <p>
          Avertissez son joueur que le Pylône resterait endormi pour toujours et que plus rien n’arrêterait le géant. S’il confirme son choix, le cristal éclate. Vaelion et ses gardes s’assoient, car plus personne n’a de raison de se battre. Le scénario 15 commence alors directement à « L’aube sans réponse ».
        </p>

        <BookHeading>En cas de défaite</BookHeading>
        <p>
          Si tous les personnages sont à terre, Vaelion termine les réglages et touche la colonne. Il veut penser à ses élèves, mais il entend respirer les blessés derrière lui, et le Pylône ne comprend plus son souhait. La clarté blanche le quitte et se pose sur un personnage de votre choix.
        </p>
        <p>
          Demandez à son joueur quel est le dernier souvenir du personnage avant qu’il ne perde connaissance. Le Pylône attache le monde à ce souvenir, et le choc réduit Vaelion à 0 point de Santé. Lisez le texte de la zone 5 : le personnage choisi perçoit cette scène à travers le Pylône, malgré son évanouissement. Les gardes, qui ont lâché leurs armes, raniment ensuite les survivants. Ceux-ci reprennent conscience avec 1 point de Santé. Poursuivez à « L’élève » (zone 5).
        </p>
        <p>
          Le personnage choisi reçoit une Blessure, qui ne peut pas le tuer, et entendra les pensées du Pylône jusqu’à la fin de la campagne. Le groupe est resté inconscient pendant des heures : l’horloge du scénario 15 compte 4 crans au lieu de 6.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Lance deux éclairs par tour, à toute distance, sur deux cibles différentes. À 24 points de Santé ou à la cinquième case, sa Garde passe à 13, son Attaque à 18, et il ne lance plus qu’un éclair par tour.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux si Larethil est présente', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Un de moins si les lames du puits tournaient. Chacun porte un morceau de tissu dans la manche.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Présente si elle est sortie libre du scénario 11.' }
        ]}
      />

      <BookSection title="5. Le réveil du Pylône">
        <p>
          Pour chacune des deux cases de l’esprit, demandez au joueur de raconter le souvenir de son personnage avant le jet. Demandez aussi un souvenir à l’un de ses compagnons, car la colonne entend toute la salle. Si les joueurs manquent d’idées, proposez-leur l’auberge de Mara-Lys ou la forge de Hadring, au village de Puits-Maigre, un matin de marché au port d’Anvil, ou l’ancre du personnage.
        </p>
        <p>
          Dès que la sixième case est remplie, le combat s’arrête et les personnages à terre sont sauvés. Si Vaelion tenait encore le cristal, celui-ci lui échappe, et un personnage le replace dans l’encoche sans jet. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le chant de la colonne se réduit à une note unique, si pure qu’elle vibre jusque dans vos os. Une image de Nirn se déploie au-dessus des anneaux et emplit la salle. Il fait nuit sur Cyrodiil, et le grand fleuve y dessine une ligne sombre.
          </p>
          <p>
            Dans la plaine, un géant de métal est figé, un pied suspendu au-dessus des toits d’un village. De minuscules lanternes s’agitent dans les rues. L’une d’elles s’immobilise et s’élève vers le ciel. Les autres s’arrêtent à leur tour.
          </p>
        </ALire>

        <BookHeading>Le dernier geste de Vaelion</BookHeading>
        <p>
          Les gardes ont lâché leurs armes, mais Vaelion n’a pas renoncé. À trois pas de la colonne, il poursuit son appel et lève la main pour tout recommencer. Demandez aux joueurs ce qu’ils font. Le premier personnage qui intervient réussit sans jet, et son joueur décrit la scène jusqu’au moment où l’archimage cesse de lutter.
        </p>
        <p>
          Si le personnage le retient, Vaelion se débat à peine et continue l’appel dans ses bras, d’une voix de plus en plus faible. S’il le frappe, le vieil homme ne se défend pas et tombe à genoux, une main toujours tendue vers la colonne. S’il lui parle, Vaelion avance encore, s’arrête à un pouce du cristal pour l’écouter et finit par s’asseoir à terre, quels que soient les mots employés. Si personne ne s’interpose, il touche la colonne sans aucun effet, car le Pylône a déjà choisi le monde des personnages, puis ses jambes se dérobent.
        </p>

        <BookHeading>L’élève</BookHeading>
        <p>
          L’appel de Vaelion s’est arrêté sur le prénom d’Ilmiril, qu’il répète sans passer au suivant. Si un personnage l’interroge, il explique qu’elle était l’une de ses élèves et qu’elle ne voulait pas partir à la guerre. Elle est venue le lui dire la veille du départ. « Je lui ai répondu que la liste était déjà envoyée. Elle était encore sur ma table. » La lumière ne pâlit pas pendant cet aveu.
        </p>

        <BookHeading>Le sort de Vaelion</BookHeading>
        <p>
          Le groupe décide du sort de l’archimage. Demandez l’avis de chaque joueur avant d’appliquer la décision, puis notez-la pour le scénario 15.
        </p>
        <p>
          Si les personnages choisissent de l’achever, l’un de ses gardes demande à lui tenir la main, ce qu’ils peuvent accepter ou refuser. Le joueur dont le personnage porte le coup décrit la scène. S’ils le soignent, Vaelion demande pourquoi à celui qui le panse et attend une réponse sincère. S’ils le laissent où il est, il se traîne jusqu’au mur et s’y adosse. Ses anciens élèves s’assoient près de lui sans lui adresser la parole.
        </p>
      </BookSection>

      <BookSection title="Conclusion">
        <p>
          Lorsque le sort de Vaelion est réglé, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            La poussière se dépose, et la note de la colonne résonne toujours. Quelque part au-dessus de vous, un choc fait trembler la roche. Un second lui succède, plus sourd, et quelques cailloux dégringolent dans le puits.
          </p>
          <p>
            L’image de Nirn pivote avec lenteur. À l’est, une mince ligne claire borde la mer. Des lettres s’éclairent l’une après l’autre dans le cristal de la colonne : « Tenu jusqu’à l’aube. »
          </p>
        </ALire>
        <p>
          Le choc vient de l’Oiseau du soleil. Le quatrième élève, qui le portait depuis des heures, était à bout de forces. Le navire a dérivé, puis s’est posé brutalement dans la cendre, à une heure de marche. L’élève a survécu, mais l’Oiseau du soleil ne volera plus.
        </p>
        <p>
          Irius, qui a tout suivi à travers le fragment, félicite les personnages avec émotion et leur demande de lui lire l’inscription. S’ils l’interrogent sur son sens, il leur explique que le fragment ne dispose de force que pour une nuit. À l’aube, le cristal sera vide et le géant achèvera son pas. La nuit suivante est celle de la nouvelle lune, et Masser disparaîtra pendant trois nuits. Le Numidium marchera donc trois jours et trois nuits, et il ne restera presque rien à sauver.
        </p>
        <p>
          Malgré sa cheville blessée, Irius prend la seconde lanterne pour rejoindre le groupe. Il conseille aux personnages de se soigner et de se reposer en l’attendant, car ils ont jusqu’à l’aube pour trouver une autre solution. S’il est mort, Calara ou Helvion donne ces explications. Si aucun des deux n’est là, Vaelion s’en charge, sans faire pâlir la lumière. S’il est mort lui aussi, fournissez vous-même ces informations aux joueurs.
        </p>
        <p>
          Si Larethil est restée avec Vaelion jusqu’à la fin du combat, elle a remonté le puits pendant que tous regardaient l’image de Nirn. Elle retrouve dans l’épave de l’Oiseau du soleil les mages du bord, qui ont eux aussi renoncé au combat.
        </p>
        <p>
          Le scénario s’achève sur l’image du village, où les habitants commencent à charger leurs charrettes sous le pied du géant. Le scénario 15 débute dans la même salle, quelques minutes plus tard.
        </p>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez les événements qui se sont produits pendant la partie. Le tableau suivant indique leurs effets sur le dernier scénario.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le Pylône est réveillé et au moins un personnage est resté debout.', change: 'Le géant est immobile jusqu’à l’aube. L’horloge de la nuit compte 6 crans.', quand: 'Scénario 15' },
            { fait: 'Tous les personnages sont tombés.', change: 'Le Pylône s’est attaché au souvenir de l’un d’eux, mais une partie de la nuit est passée. L’horloge ne compte que 4 crans.', quand: 'Scénario 15' },
            { fait: 'Vaelion est vivant.', change: 'Il ne se bat plus. Il propose d’occuper lui-même le siège du Pylône. Cette offre est un piège, car la personne assise commande aussi le géant.', quand: 'Scénario 15' },
            { fait: 'Vaelion est mort.', change: 'Le groupe trouve dans sa manche un carnet qui révèle le prix exigé par la machine.', quand: 'Scénario 15' },
            { fait: 'Larethil a quitté la salle avant la fin du combat.', change: 'Elle attend dans l’observatoire, son épée posée devant elle, et demande une place à bord.', quand: 'Scénario 15' },
            { fait: 'Larethil est restée avec Vaelion et a survécu.', change: 'Elle se cache dans l’épave de l’Oiseau du soleil et ne se bat plus.', quand: 'Scénario 15' },
            { fait: 'Silene est morte en fermant le portail.', change: 'Elle voulait détruire la machine. Présentez son avis à sa place pendant la discussion finale.', quand: 'Scénario 15' },
            { fait: 'Le fragment est détruit ou perdu.', change: 'Le Pylône reste endormi et le géant continue sa marche.', quand: 'Scénario 15' },
            { fait: 'L’Espoir de Cyrodiil s’est interposé.', change: 'Il a perdu 2 points de Coque par tir. S’il lui en reste moins de 2, il faut prendre le temps de le réparer.', quand: 'Scénario 15' },
            { fait: 'L’Oiseau du soleil s’est écrasé.', change: 'Son épave se trouve à une heure de marche, et ses pièces peuvent servir à réparer l’Espoir.', quand: 'Scénario 15' },
            { fait: 'Les lames tournent encore dans le puits.', change: 'Atteindre le volant demande un jet d’Athlétisme DD 14. En cas d’échec, une lame inflige 1d10 dégâts.', quand: 'Scénario 15' },
            { fait: 'Un personnage a refusé l’autre vie offerte par Vaelion.', change: 'Sa réponse, conservée mot pour mot, aide son joueur à raconter l’avenir du personnage.', quand: 'Épilogues du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
