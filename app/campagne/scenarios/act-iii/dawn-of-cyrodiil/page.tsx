import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="Un vaisseau dans une cave">
        <p>
          Le Numidium marche, et plus personne au bastion ne demande s’il faut partir. On demande seulement si le
          vaisseau sera prêt. Les alliés du groupe ont installé dans la cale sèche la carcasse d’un vieux dirigeable
          dwemer, et une quarantaine d’ouvriers travaillent dessus jour et nuit pour en faire un navire capable de
          quitter Nirn. Un bureau de la Cité impériale l’a baptisé l’Espoir de Cyrodiil. Les charpentiers ont trouvé
          cela ridicule pendant deux jours, puis ils ont pris l’habitude, et maintenant ils disent « l’Espoir » en
          parlant de lui, sans y penser.
        </p>
        <p>
          Il manque encore trois pièces, que les personnages doivent aller chercher avant la nouvelle lune. Chacune
          donne lieu à une petite expédition, et ce sont les joueurs qui choisissent l’ordre. Entre deux voyages, ils
          rentrent au chantier et constatent que quelque chose s’est abîmé en leur absence. L’un des hommes qui
          travaillent là, en effet, est payé pour que le navire se perde. Ce scénario est donc une course et une
          enquête en même temps. Dites-vous bien que le vaisseau partira quoi qu’il arrive : ce que les joueurs
          décident ici, c’est dans quel état, et avec qui à bord.
        </p>
      </BookSection>

      <BookSection title="Ce que le groupe a laissé derrière lui">
        <p>
          Le bastion est celui que les joueurs ont choisi et nommé au scénario 8, alors ressortez les détails qu’ils
          avaient inventés. S’ils ont refusé tous les commanditaires, le chantier est clandestin et compte déjà une
          avarie. Le Synode et le Collège des Murmures y ont quand même envoyé du monde, car avec la guerre, plus
          personne ne pense à l’ordre de saisie.
        </p>
        <p>
          Le cœur du vaisseau est la pierre d’éthérium prise au port d’Anvil, au scénario 9. Si elle s’est fêlée dans
          l’aventure, comptez une avarie. Si elle a été perdue, le Synode cède un cœur plus petit, et cela coûte
          également une avarie. Le fragment de l’Airain creux, lui, voyage à part dans un coffret plombé, parce qu’il
          doit servir de clé sur Masser. Trouvez une occasion de rapprocher les deux pierres devant les joueurs :
          elles se mettent à chanter l’une vers l’autre, et il est bon qu’ils l’aient entendu avant le scénario 14.
          Enfin, si la tablette dwemer a disparu ou s’il lui manque un coin, ne vous inquiétez pas pour la route, le
          schéma céleste de la bibliothèque comblera le trou.
        </p>
        <RuleBox title="Le temps qui reste et l’état du navire" label="Règle">
          <p>
            Reprenez l’horloge de la nouvelle lune où le scénario 10 l’a laissée, avec deux cases cochées au plus.
            Elle en compte huit, ou neuf si le groupe a gardé la dépêche de Livia. Aller à Vilverin prend une case,
            la bibliothèque aussi, et le Marais noir en prend trois. Le groupe a donc au moins une case d’avance, et
            davantage s’il a bien mené ses affaires au scénario 10. Une nuit de repos en trop, un détour ou une
            fouille supplémentaire du chantier en coûte une. Quand l’horloge est pleine, le vaisseau doit décoller
            sous les tirs du Domaine et subit une avarie, sauf si les personnages ont lancé une attaque de diversion
            sur Alinor au scénario 10. Dans ce cas, il n’y a ni tirs ni avarie.
          </p>
          <p>
            La Coque part de 6 et perd 1 point par avarie, sans jamais descendre sous 2 au moment du décollage.
            Écrivez ce chiffre là où tout le monde le voit, car il servira jusqu’à la dernière séance.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le chantier">
        <ALire>
          <p>
            On vous avait prévenus que la cale était grande. Il faut tout de même lever la tête deux fois pour voir
            le navire en entier. Il pend au bout de ses chaînes, au-dessus des échafaudages, avec sa vieille coque
            dwemer couleur de miel sombre et, par endroits, des plaques toutes neuves que les forgerons de la Légion
            ont rivetées là où il y avait des trous. Une quarantaine de personnes travaillent dessus. On cogne, on
            s’engueule en trois langues, et l’odeur de l’huile chaude vous prend à la gorge dès l’escalier.
          </p>
          <p>
            Au centre de la coque, par une trappe ouverte, passe une lumière bleue. C’est la pierre que vous avez
            rapportée d’Anvil. Elle bourdonne doucement dans un berceau de pinces, et les ouvriers font un détour
            pour ne pas passer trop près. Sur le mur du fond, quelqu’un a peint une lune et compte les jours à la
            craie. Il n’en reste pas beaucoup.
          </p>
        </ALire>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> descend à la rencontre du groupe avec un rouleau
          de plans sous chaque bras. Il dirige les travaux depuis qu’on s’est aperçu qu’il était le seul à avoir tout
          lu. Il n’a jamais commandé personne et cela se voit, mais les ouvriers l’aiment bien, parce qu’il les
          remercie.
        </p>
        <p>
          « Vous voilà. Bon. Il tiendra, je crois qu’il tiendra, seulement il me manque trois choses. » Il cherche où
          poser ses rouleaux et finit par les donner au personnage le plus proche. « Une bride pour calmer le cœur,
          sinon il s’emballera dès que nous monterons. Il y en a une à Vilverin, dans un dépôt de l’Empire. Ensuite un
          schéma céleste, parce que je sais où est Masser vue d’ici, mais une fois en haut, je ne saurai plus. Et puis
          du verre de garde, six plaques, pour que nous puissions rester sur le pont sans mourir. Celles-là sont au
          Marais noir. Je suis désolé, c’est très loin. »
        </p>

        <BookHeading>Trois personnes à surveiller</BookHeading>
        <p>
          Profitez de cette première visite pour présenter trois personnes, assez longuement pour que les joueurs s’y
          attachent ou s’en méfient. L’une d’elles est coupable. La première est le maître artificier,{' '}
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, un homme bourru qui revient seul la nuit
          démonter ce que ses ouvriers ont monté le jour. Il refuse de s’en expliquer. En réalité, il corrige de
          vraies erreurs, et il a honte de ne plus réussir à faire confiance à personne. Glissez quelque part qu’il
          est droitier, par exemple en le faisant signer.
        </p>
        <p>
          La deuxième est <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, du Collège des Murmures, que l’on
          croise dans la cale à des heures où elle n’a rien à y faire et qui ne signe jamais le registre. Elle sait
          qu’il y a une fuite et elle mène sa propre enquête. Elle n’en parlera que si on l’accuse en face. Le dernier
          est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, le contrôleur des pièces, un Impérial d’une
          quarantaine d’années toujours prêt à rendre service. Il est propre et bien coiffé au milieu de gens couverts
          d’huile, ce qui fait un peu rire, et il connaît le prénom de tout le monde. Il signe ses bons de la main
          droite. Si on lui lance un outil, il l’attrape de la gauche. Tullus Adrio, le greffier du scénario 8,
          reconnaîtrait en lui l’acheteur de ses listes.
        </p>
        <p>
          « Vous arrivez de loin, leur dit Lucan, vous devez être épuisés. J’ai fait mettre des draps propres dans
          vos chambres. Attendez, donnez-moi cette caisse, je vais l’inscrire tout de suite et vous n’aurez plus à
          vous en occuper. » Derrière lui, Helvion grogne qu’il voudrait bien la voir, cette caisse, avant qu’on
          l’inscrive. « Bien sûr, maître Sarn, répond Lucan. Je vous la mets de côté ? » Helvion hausse les épaules
          et s’en va. Il a l’air injuste et désagréable, et c’est exactement ce que vous voulez que les joueurs
          retiennent.
        </p>
      </BookSection>

      <BookSection title="Vilverin, ou le gardien qui avait deux ordres">
        <p>
          Vilverin est une ruine ayléide au bord du lac Rumare, à une journée du bastion. L’Empire a installé un dépôt
          dans l’annexe, au temps où la route était sûre, puis il y a rangé tout ce qui l’embarrassait et n’y a
          plus pensé. <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> le garde depuis dix-neuf ans avec
          deux recrues. C’est un homme de soixante ans, droit et lent, qui tient son registre avec un soin extrême, et
          ce matin il est très malheureux.
        </p>
        <p>
          « Vous venez pour la caisse quarante et un, dit-il. J’ai deux courriers à ce sujet. » Il fait asseoir le
          groupe devant une petite table et y pose deux lettres, bien alignées. « Celle-ci me demande de vous
          ouvrir. Celle-là me demande de relever vos noms et de vous renvoyer. Elles sont arrivées à trois jours
          d’intervalle et elles ont toutes les deux un sceau. J’ai relu le règlement hier soir, il ne prévoit pas ce
          cas. Qu’est-ce que vous feriez, vous, à ma place ? »
        </p>
        <p>
          La question est sincère. Le deuxième sceau est un faux, fabriqué par Vaelor, et si les personnages le
          prouvent, ou s’ils parviennent simplement à convaincre Hestor, il ouvre la grille avec soulagement. Il
          montre même la page de la veille. Un visiteur muni d’un laissez-passer du bastion est déjà venu regarder la
          caisse, et sa signature penche à gauche. On peut aussi se passer de lui et entrer par une galerie noyée.
          C’est plus rapide, mais Hestor s’en apercevra et inscrira leurs noms, car il n’a jamais rien écrit de faux
          dans ce registre et il ne commencera pas pour eux. Vaelor finira par lire la page. Le Domaine enverra alors
          deux soldats de plus au Marais noir, à moins qu’ils n’y soient déjà à cause du scénario 10.
        </p>
        <p>
          La bride se trouve au fond de l’annexe, dans un coffret dwemer relié aux pierres de Welkynd qui éclairent
          la salle. Des morts sont couchés dans les niches, le long des murs, et ils ne bougent pas tant que la
          lumière brille. Arracher le coffret éteint tout, et ils se lèvent. On peut le débrancher proprement avec
          un test de Savoir (Ayléides ou Dwemers) ou d’Altération DD 14, ou bien laisser à sa place une lumière
          magique, ce qui coûte 3 de Magie et donne dix minutes pour ressortir.
        </p>
      </BookSection>

      <BookSection title="La bibliothèque sous la ville">
        <p>
          Le schéma céleste est rangé sous la Cité impériale, au bout d’un escalier que les archivistes ne
          descendent plus. Il y a là des kilomètres de rayonnages et un comptoir de consultation, et derrière le
          comptoir se tient encore le greffier, un petit homme au col boutonné, mort depuis des siècles. Il lève sa
          plume en entendant des pas, avec un empressement un peu triste, car il n’a pas eu de lecteurs depuis très
          longtemps.
        </p>
        <p>
          « Votre nom, je vous prie, et votre métier. » Il écrit, puis il attend, la tête penchée. « Et qu’est-ce que
          vous êtes venu réparer ? C’est la troisième ligne du formulaire, je ne peux pas la laisser en blanc. »
        </p>
        <p>
          Posez vraiment la question à chaque joueur. Après dix séances, ils ont tous quelque chose à répondre, et
          ces réponses vous serviront à l’épilogue. La serrure du rayon ne s’ouvre qu’avec ce qui a été inscrit.
          Celui qui dit la vérité figure au registre pour toujours et gagnera +2 à un test de Sang-froid de son
          choix sur Masser. On peut mentir, avec un test de Discours DD 14. Le rayon s’ouvre quand même en cas
          d’échec, mais le greffier garde la voix du menteur jusqu’au lendemain. Et si le groupe préfère forcer le
          rayon, un mort gardien par personnage sort des allées et le schéma se déchire dans un coin, de sorte que
          le test de cap du scénario 12 passera à DD 16.
        </p>
      </BookSection>

      <BookSection title="Le Marais noir">
        <ALire>
          <p>
            Cela fait six jours que vous avez les pieds mouillés. Tout est vert et noir, l’eau est tiède, et des
            insectes gros comme le pouce se posent sur vous dès que vous arrêtez de marcher. Votre guide vous fait
            signe de vous baisser. Entre les roseaux, vous apercevez un village sur pilotis, une vingtaine de maisons
            de jonc reliées par des passerelles. Aucune fumée n’en sort, alors que c’est l’heure du repas.
          </p>
          <p>
            Les habitants sont un peu plus loin. Ils font la chaîne dans la tourbe, avec de l’eau jusqu’à la taille,
            les vieux comme les jeunes, et ils se passent des caisses qui sortent d’une bouche de pierre à moitié
            enfoncée dans la boue. Des soldats en armure dorée les surveillent depuis les planches. L’un d’eux, qui
            s’ennuie, jette des cailloux dans l’eau.
          </p>
        </ALire>
        <p>
          C’est le plus long des trois voyages et le seul où l’ennemi est déjà sur place. Le Synode avait caché ses
          plaques dans ce petit bunker, sans rien dire aux pêcheurs argoniens qui vivent à côté. Une unité du
          Domaine l’a découvert avant le groupe, et ce sont eux qui le vident depuis deux jours.
        </p>
        <p>
          L’officière qui commande porte un masque de cuivre contre les insectes. Elle donne deux ou trois ordres
          d’une voix égale, elle ajuste ses gants, et les joueurs la reconnaîtront sans doute avant que vous ne la
          nommiez. C’est <Pnj slug="justiciar-larethil">Larethil</Pnj>, la femme de la cour de Brisegrès. L’affaire
          du dossier lui a coûté cher, on l’a envoyée ici chercher du verre dans la boue, et elle doit rapporter ces
          plaques pour protéger le vaisseau de l’archimage Vaelion Sul.
        </p>
        <p>
          « Je me demandais si ce serait vous, dit-elle en voyant arriver les personnages. J’ai lu tellement de
          rapports à votre sujet. » Elle regarde les pêcheurs, puis l’eau noire. « Il y a six plaques. J’en ai
          besoin, vous aussi. J’ai deux sœurs à Alinor qui vivent de ma solde et je n’ai aucune envie de mourir ici.
          Trois pour vous, trois pour moi. Réfléchissez, mais décidez avant la pluie. »
        </p>
        <p>
          Elle est sincère et elle tiendra parole. Si les joueurs acceptent, leur vaisseau partira avec une avarie et
          celui de l’archimage sera mieux protégé. S’ils se battent, elle ordonne le repli dès qu’elle a perdu la
          moitié de sa Santé et emporte ce qu’elle peut. Certains voudront attendre dans les roseaux que les soldats
          aient tout porté et frapper dans les derniers pas. C’est une bonne idée, qui permet une attaque surprise,
          mais les plaques se trouveront alors au beau milieu de la mêlée.
        </p>
        <p>
          On peut enfin commencer par délivrer les pêcheurs. Ils connaissent chaque trou d’eau et chargeront les
          plaques bien à plat sur leurs pirogues. Leur doyenne, Wuleen, a tout de même une question. « Et nous, quand
          vous serez partis ? Ils reviendront. » Elle a raison, car le Domaine brûlera le village si personne ne le
          fait évacuer, ce qui prend une case d’horloge. Quelle que soit la méthode, si une ou plusieurs plaques sont
          perdues ou fêlées, le vaisseau subit une avarie, et une seule.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un abîme le navire">
        <p>
          Chaque fois que le groupe rapporte une pièce, on la monte devant lui et quelque chose cloche. Racontez le
          retour et les nouvelles du front, puis demandez un test de Perception. S’il est raté, personne n’a rien
          vu. Vous cochez une avarie en secret et vous la révélerez au décollage. Le premier de ces tests a un bonus
          de +2 si les personnages ont pris la sacoche de Vaelor au scénario 10.
        </p>
        <p>
          La première fois (DD 12), un compas pend à l’envers au tableau d’outils, rangé par une personne qui se sert
          de sa main gauche, et l’une des pinces du berceau est fendue. La deuxième (DD 13), une ligne du registre a
          été réécrite et l’encre a bavé, comme il arrive aux gauchers dont la main passe sur ce qu’ils viennent
          d’écrire. Une plaque du schéma est décalée d’un cheveu. La troisième (DD 14), un glyphe de garde a été tracé
          à l’envers et le tonique des mages est coupé d’eau. Deux indices suffisent pour chercher un gaucher.
        </p>
        <p>
          Vos joueurs se tromperont peut-être de coupable. S’ils accusent Helvion ou Silene, l’erreur leur coûte une
          case d’horloge et de vraies excuses. Helvion pose ses outils, devient tout rouge et finit par avouer à
          voix basse pourquoi il revient la nuit : une pompe de mine qu’il avait signée sans la vérifier, à
          Cheydinhal, et les deux hommes qui se trouvaient dessous.
        </p>
        <p>
          Quand le nom de Lucan tombe enfin, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> fait fermer les portes
          de la cale. C’est lui qui l’avait embauché.
        </p>
        <p>
          « Je vous ai demandé vos références, dit-il. J’ai écrit à Skingrad pour vérifier. J’ai écrit deux fois. »
        </p>
        <p>
          « Je sais, dit Lucan. C’est moi qui vous ai répondu. Je le regrette, Caeso, vous avez toujours été correct
          avec moi. »
        </p>
        <p>
          Il ne crie pas et ne cherche pas à nier. Enfant, il a vécu le sac de la Cité impériale, et il en a gardé la
          conviction que chaque fois que l’Empire résiste, ce sont les gens des rues qui paient. Il pense que le
          Numidium suivra le vaisseau jusque dans le ciel et que Tamriel sera tranquille. « Il ira où vous irez,
          explique-t-il aux personnages. Quarante personnes là-haut, ou des villes entières ici. Dites-moi que vous
          n’y avez jamais pensé. » Vaelor lui a fourni les papiers et l’argent, mais personne n’a eu à le convaincre.
        </p>
        <p>
          Si on le capture, le groupe répare une avarie, et ses papiers révèlent qu’un Oiseau du soleil est prêt à
          quitter Alinor. S’il s’enfuit, il disparaîtra dans les bureaux de l’Empire et on le retrouvera à l’épilogue.
        </p>

        <BookHeading>Le dernier essai</BookHeading>
        <p>
          Les trois pièces sont montées et Irius demande qu’on allume le cœur pour de bon. Pendant une minute, tout se
          passe si bien que les ouvriers commencent à applaudir. Puis une conduite cède. La lumière déborde du
          berceau, et Irius, qui se trouve à côté, y plonge les deux mains pour maintenir le motif en place, parce que
          sans cela la cale entière brûlerait.
        </p>
        <p>
          « Ne me touchez pas ! crie-t-il. Je le tiens, je le tiens. Est-ce que quelqu’un peut… Non, je ne crois pas
          que je le tienne. »
        </p>
        <p>
          Les joueurs n’ont qu’un instant, et vous leur donnez clairement les trois possibilités. On peut tirer Irius
          en arrière, avec un test d’Athlétisme DD 14. Il survit alors avec des brûlures et un tremblement des mains
          qui reviendra chaque fois que la coque chantera. En cas d’échec, il meurt, et le cœur est sauvé. On peut
          aussi prendre la décharge à sa place, sans aucun test, en encaissant 2d6 dégâts. Ou bien on coupe le cœur
          d’un coup, ce qui sauve Irius et inflige une avarie au vaisseau.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Convaincre Hestor d’ouvrir le dépôt',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il ouvre la grille, montre son registre et prête sa seconde clé.',
            echec: 'Il accepte à condition d’accompagner le groupe. Il faudra le ramener vivant.'
          },
          {
            situation: 'Prouver que le second ordre est un faux',
            competence: 'Savoir (politique) ou Perception',
            dd: 13,
            reussite: 'Hestor se range aussitôt du côté du groupe et garde la lettre comme preuve contre Vaelor.',
            echec: 'Il hésite et envoie l’une de ses recrues vérifier à la Cité. Cela coûte une case d’horloge.'
          },
          {
            situation: 'Sortir les plaques à travers la tourbe',
            competence: 'Survie ou Athlétisme, test de groupe',
            dd: 14,
            reussite: 'Les six plaques arrivent intactes. Avec les pirogues argoniennes, ce test est inutile.',
            echec: 'L’une d’elles se fêle pendant le trajet, et le vaisseau subit une avarie.'
          },
          {
            situation: 'Approcher le bunker sans réveiller les gardes magiques',
            competence: 'Furtivité',
            dd: 14,
            reussite: 'Le groupe peut attaquer par surprise ou rejoindre les pêcheurs prisonniers sans être vu.',
            echec: 'Quelqu’un accroche un fil enchanté. Les insectes montent en nuage et tout le monde subit -2 en Archerie.'
          },
          {
            situation: 'Faire parler Lucan',
            competence: 'Discours',
            dd: 15,
            reussite: 'Il décrit l’Oiseau du soleil et prévient que son maître sera sur Masser peu de temps après le groupe.',
            echec: 'Il se contente de répéter la phrase qu’on lui a apprise : « Le ciel n’attend pas les empires. »'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage, à Vilverin ou à la bibliothèque', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'La Guérison lui inflige +1d6. Il ne quitte pas sa salle.' },
          { nom: 'Soldat du Thalmor', nombre: 'trois, cinq si le Domaine est prévenu', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il vise celui qui porte les plaques.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle se replie quand elle tombe à 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'On le combat au milieu des échafaudages. Un sort raté contre lui touche une conduite et inflige 1d6 à tous ceux qui sont près du cœur.' }
        ]}
      />

      <BookSection title="La veille du départ">
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> vient elle-même donner l’ordre de
          mission, dans la cale, devant les ouvriers. Il faut atteindre Masser et y trouver la Clé du Treillis, ce
          Pylône d’Aetherius que cherchaient déjà les Mananautes. Il faut s’en servir avant que le Numidium ne
          détruise une autre ville. Elle voudrait ajouter quelque chose, elle regarde le navire, et elle finit par
          leur demander s’ils ont assez de couvertures.
        </p>
        <p>
          Irius embarque s’il a survécu, avec Helvion, Silene et la
          magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>. Ces deux dernières sont du voyage même
          si le groupe n’a passé aucun accord avec elles, car Serena refuse de laisser partir le navire sans mages.
          L’envoyé redoran <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> les accompagne s’il s’est
          rallié. Les autres restent. Accordez à chaque personnage une dernière soirée et demandez à qui il va dire
          au revoir. Si la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> est encore en vie, elle
          leur annonce qu’elle gardera la porte du bastion jusqu’à leur retour, puis elle demande au personnage
          qu’elle connaît le mieux à qui il faudra écrire s’ils ne reviennent pas.
        </p>
        <p>
          Avant de ranger, reportez la Coque et la liste des personnages inscrits au registre de la bibliothèque. Si
          Lucan a été pris, le groupe sait que Vaelion Sul viendra et pourra préparer la salle au scénario 14. S’il
          n’a jamais été découvert, c’est Helvion qui comprendra tout au premier choc, trop tard pour réparer. Si
          Larethil est en fuite, elle se trouvera sur Masser dans la garde de l’archimage ; si elle est morte, un
          soldat prend sa place. Enfin, si le Domaine est reparti avec du verre de garde, notez que l’Oiseau du soleil
          tirera deux fois au scénario 14.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
