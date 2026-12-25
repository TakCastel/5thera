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

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="Introduction">
        <p>
          Les personnages viennent de s’évader de Fort Brisegrès. Il fait nuit, et les soldats du Thalmor les poursuivent dans la montagne. Les personnages doivent passer la frontière de Lenclume et garder leur avance jusqu’au lever du soleil. Une fois le jour levé, ils pourront marcher jusqu’à Puits-Maigre, le premier village de l’autre côté.
        </p>
        <p>
          Il reste quatre heures avant l’aube. En chemin, les personnages trouvent Fenn, un jeune soldat blessé. Ils doivent décider s’ils prennent le temps de l’aider. Si les elfes les capturent, la campagne ne s’arrête pas. Ils perdent leurs documents, puis ils essaient de s’évader au petit matin.
        </p>

        <BookHeading>Contexte</BookHeading>
        <p>
          La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>, qui a dirigé l’attaque du fort, mène elle-même la poursuite. Elle était venue reprendre le dossier, c’est-à-dire les trois documents volés par le comptable <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Ces documents prouvent que le Thalmor achète en secret de vieilles machines. Selon ce qui s’est passé au scénario 1, Larethil a récupéré le dossier, ou bien les personnages l’ont encore.
        </p>
        <p>
          Dans les deux cas, Larethil a changé ses ordres. Elle veut toujours éliminer les témoins. Mais avant, elle veut savoir ce qu’ils ont lu et à qui ils en ont parlé. Ses soldats doivent donc capturer les personnages vivants.
        </p>
        <p>
          Lenclume est le pays des Rougegardes. Il y a une soixantaine d’années, l’Empire a signé la paix avec les Hauts-Elfes. Les Rougegardes ont refusé ce traité. Ils se sont battus seuls pendant cinq ans et ont fini par chasser les Hauts-Elfes de chez eux. Ils les détestent encore aujourd’hui. Si une troupe d’elfes était vue en plein jour sur leurs terres, elle risquerait de se faire massacrer. Larethil accepte donc de passer la frontière de nuit, mais elle devra repartir avant l’aube.
        </p>
      </BookSection>

      <BookSection title="Préparer la partie">
        <p>
          Reprenez vos notes du scénario 1. Il vous faut quatre informations. Par où le groupe est-il sorti du fort ? Qui l’accompagne ? Qui a le dossier ? Et le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, qui commandait le fort, croit-il que les personnages sont innocents ?
        </p>
        <p>
          Les personnages marchent vers l’ouest. Il leur faut deux heures pour atteindre la frontière (zone 2). Ils mettent ensuite une heure à traverser un champ de hautes herbes (zones 3 et 4). Au bout du champ, une falaise leur barre la route. À pied, on ne peut la franchir que par un couloir étroit, le goulet (zone 5). De l’autre côté, un creux abrité du vent leur permet d’attendre le jour (zone 6).
        </p>
        <Plan id="act-i/the-pursuit" cle="collines" />

        <RuleBox title="La Distance" label="Règle">
          <p>
            La Distance mesure l’avance du groupe sur ses poursuivants. Elle va de 0 à 5. Notez-la sur une feuille que tout le monde peut voir, et changez-la au fil de la partie. Les soldats communiquent avec des sifflets. Quand la Distance diminue, décrivez des coups de sifflet plus proches. Quand elle augmente, décrivez-les plus lointains.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li><strong>Valeur de départ.</strong> Si le groupe est sorti par les remparts, la Distance est de 2. S’il est sorti par l’égout ou par la porte du nord, elle est de 3. Si Varo croit à l’innocence des personnages, ajoutez 1, car il a envoyé ses hommes sur une fausse piste.</li>
            <li><strong>Maximum.</strong> Avant le goulet (zone 5), la Distance ne peut pas dépasser 4. Si le groupe gagne un point alors qu’il est déjà à 4, ce point est perdu, mais chaque personnage récupère 1d6 points de Santé. À partir du goulet, la Distance peut atteindre 5.</li>
            <li><strong>Distance 0.</strong> Les soldats rattrapent aussitôt le groupe. Passez à « Si les soldats rattrapent le groupe ». Lisez cette section avant la partie.</li>
          </ul>
        </RuleBox>
        <RuleBox title="Réussites et échecs" label="Règle">
          <p>
            Sauf indication contraire, un seul joueur lance le dé pour tout le groupe. Un jet est un échec s’il manque au moins 5 points pour atteindre le DD. S’il manque de 1 à 4 points, l’action réussit, mais la Distance n’augmente pas. Le groupe subit aussi une petite complication, comme une botte perdue dans la boue. Le détail se trouve dans <Link href="/regles">les règles</Link>.
          </p>
        </RuleBox>
        <RuleBox title="Avantages et entraves" label="Règle">
          <p>
            Si S’rifa accompagne les personnages, elle peut les aider une fois pendant la nuit. Quand ils le lui demandent, elle leur donne un bonus de +2 à un jet. S’ils ont volé la carte des collines à Varo, ils ont aussi un bonus de +2 au premier jet du scénario (zone 1). Ces deux bonus ne se cumulent pas.
          </p>
          <p>
            Si un personnage porte encore des fers, ou si le groupe soutient Ammar, tout le groupe a un malus de -2 aux jets d’Athlétisme. Ce malus reste de -2, même si les deux cas se présentent. S’rifa sait crocheter les fers, mais il lui faut dix minutes par personne. Le groupe n’a pas ce temps avant l’aube.
          </p>
        </RuleBox>

        <BookHeading>Les compagnons du groupe</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite des cachots, est là si elle s’est évadée avec les personnages. Elle a souvent traversé ces collines la nuit avec ses marchandises. Elle veut arriver à Puits-Maigre le plus vite possible.
        </p>
        <p>
          Ammar est là si les personnages l’ont délivré. Il a deux côtes cassées, et quelqu’un doit le soutenir pour qu’il puisse marcher. Il refuse qu’on le porte, et il s’excuse de ralentir tout le monde.
        </p>
        <p>
          Quintus, le jeune soldat de l’infirmerie, et <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, quittent le groupe dès le début de la nuit. Quintus veut rejoindre ses parents, qui habitent dans la vallée, du côté de l’Empire. Brolin propose de l’accompagner. En réalité, il veut surtout s’éloigner de S’rifa, qu’il a dénoncée. S’il est seul, il part dans la même direction. Les elfes ne fouillent pas la vallée, et les deux hommes arrivent sains et saufs.
        </p>
      </BookSection>

      <BookSection title="1. La descente">
        <p>
          Le scénario commence là où le précédent s’est arrêté, derrière les rochers, tout près du fort. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le fort brûle encore, et les nuages sont orange au-dessus de lui. Il ne pleut plus. Une colonne de torches avance vers vous. Vous entendez un coup de sifflet, puis un autre qui lui répond. La colonne se sépare en trois groupes.
          </p>
          <p>
            Trois chemins descendent dans le noir. À gauche, une crête de rochers, où rien ne peut vous cacher. Au centre, une ravine envahie par les ronces. À droite, une rivière à sec, dont le sable pâle s’éloigne en grandes courbes.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="chemins" />
        <p>
          Rappelez leur but aux joueurs. Leurs personnages doivent passer en Lenclume et garder leur avance jusqu’au lever du soleil. À ce moment-là, les elfes devront repartir. Les trois chemins mènent à la frontière (zone 2), et le groupe doit en choisir un.
        </p>
        <p>
          Si S’rifa est là, elle décrit les avantages et les dangers de chaque chemin. Si on lui demande son avis, elle conseille la ravine. Si elle n’est pas là, donnez vous-même ces informations aux joueurs.
        </p>

        <BookHeading>La crête</BookHeading>
        <p>
          La crête est le chemin le plus rapide, mais aussi le plus dangereux, car tout le monde peut y voir les personnages. Pour la suivre, il faut réussir un jet d’Athlétisme DD 12. En cas de réussite, la Distance augmente de 2. En cas d’échec, une flèche touche le dernier personnage de la file et lui inflige 1d8 dégâts. La Distance diminue de 1.
        </p>
        <p>
          Dans les deux cas, les soldats ont aperçu le groupe et savent où chercher. Plus tard, il sera plus difficile de se cacher dans les hautes herbes (zone 3). Le DD de ce jet passe de 12 à 13.
        </p>

        <BookHeading>La ravine</BookHeading>
        <p>
          Dans la ravine, les personnages sont bien cachés, mais les épines les gênent pour avancer. Il faut réussir un jet de Furtivité DD 12. En cas de réussite, la Distance augmente de 1. À mi-chemin, les personnages entendent aussi Larethil parler avec son espion, sur un rocher au-dessus d’eux. Passez à « La conversation de Larethil » (zone 3).
        </p>
        <p>
          En cas d’échec, la terre s’éboule sous leurs pieds. Un de leurs sacs reste accroché aux ronces, et les soldats le trouvent. La Distance diminue de 1.
        </p>

        <BookHeading>La rivière asséchée</BookHeading>
        <p>
          Au fond de la rivière à sec, le terrain est plat, et le sable étouffe le bruit des pas. Mais ce chemin fait un long détour. Il faut réussir un jet de Survie DD 10. En cas de réussite, la Distance augmente de 1. En cas d’échec, le groupe entre dans un bras sans issue et doit revenir en arrière. La Distance diminue de 1.
        </p>
        <p>
          Dans les deux cas, le groupe a perdu beaucoup de temps. D’habitude, les personnages peuvent se reposer dix minutes après un combat. Ils ne pourront pas le faire avant l’aube.
        </p>
      </BookSection>

      <BookSection title="2. Les pierres rouges">
        <p>
          Une longue rangée de pierres rouges marque la frontière entre l’Empire et Lenclume. Sur chaque pierre est gravé le nom d’un Rougegarde tué pendant la guerre contre les Hauts-Elfes. Au printemps, les familles des villages voisins repeignent les pierres. Elles disent que leurs morts surveillent la montagne.
        </p>
        <p>
          Juste avant les pierres, quelqu’un rattrape le groupe. Si Varo croit les personnages coupables, ou s’ils ne l’ont jamais rencontré, ce sont ses soldats qui arrivent : jouez « Les soldats de Varo ». Si Varo les croit innocents, jouez « Les éclaireurs du Thalmor ».
        </p>

        <BookHeading>Les soldats de Varo</BookHeading>
        <p>
          Quatre soldats impériaux épuisés descendent la pente en courant. Leur chef est le caporal Decius. Dans l’escalier des cachots, près des cellules ouvertes, il a trouvé le corps de son ami Marcus. Il croit que les personnages l’ont tué, et il veut les ramener au fort. « Vous avez tué Marcus ! Il vous apportait vos repas. Qu’est-ce qu’il vous avait fait ? »
        </p>
        <p>
          En réalité, c’est le mage elfe qui a tué Marcus. La brûlure bleue sur sa poitrine le prouve. Decius l’a vue, mais il n’a pas compris qu’elle venait d’un sort. Laissez d’abord aux joueurs le temps de se souvenir de cette brûlure. S’ils ne trouvent pas, rappelez-la-leur.
        </p>
        <p>
          Un personnage peut convaincre Decius avec un jet de Discours DD 12. Si un joueur parle de la brûlure, aucun jet n’est nécessaire. Decius fait alors demi-tour avec ses hommes pour attaquer les elfes. Ce combat retarde les poursuivants, et la Distance augmente de 1.
        </p>
        <p>
          En cas d’échec, Decius crie si fort que les elfes l’entendent. La Distance diminue de 1, et le groupe doit se réfugier en Lenclume.
        </p>
        <p>
          Les personnages peuvent aussi courir jusqu’aux pierres. Aucun jet n’est nécessaire, et la Distance ne change pas. Les soldats impériaux n’ont pas le droit d’entrer en Lenclume. Decius s’arrête donc à la frontière et jure qu’il les retrouvera.
        </p>
        <p>
          Si les personnages attaquent les soldats, les elfes entendent le bruit du combat. La Distance diminue de 1. Dès qu’un des quatre soldats est vaincu, les autres se rendent.
        </p>

        <BookHeading>Les éclaireurs du Thalmor</BookHeading>
        <p>
          Varo a envoyé ses hommes sur une fausse piste. Mais deux éclaireurs elfes sont partis devant leur troupe pour chercher les traces du groupe. Ils approchent, et ils n’ont pas encore vu les personnages. Ils n’hésiteront pas à passer la frontière. Prévenez les joueurs : si leurs personnages partent en courant, les éclaireurs donneront l’alerte, et la Distance diminuera de 1.
        </p>
        <p>
          Les personnages peuvent envoyer les éclaireurs dans une autre direction. Ils peuvent lancer une pierre au loin, laisser une fausse trace ou créer un bruit magique. Il faut réussir un jet d’Athlétisme, de Furtivité ou d’Illusion DD 10, selon leur idée. En cas de réussite, la Distance augmente de 1. En cas d’échec, un éclaireur trouve leur cachette et siffle. La Distance diminue de 1.
        </p>
        <p>
          Les personnages peuvent aussi tendre une embuscade aux éclaireurs. Le combat leur prend du temps, et la Distance diminue de 1. Mais l’un des éclaireurs porte une cape elfique de grande valeur. À Puits-Maigre, le forgeron l’échangera contre des armes. Si la Distance est déjà de 1, prévenez les joueurs que le reste de la troupe arrivera juste après le combat.
        </p>
      </BookSection>

      <BookSection title="3. Les hautes herbes">
        <p>
          Le groupe est maintenant en Lenclume, et il reste deux heures avant l’aube. Larethil a placé ses soldats en deux lignes, de chaque côté d’un grand champ. Les deux lignes avancent l’une vers l’autre et fouillent les herbes.
        </p>
        <ALire>
          <p>
            Vous êtes au milieu d’un champ d’herbes mouillées, qui vous arrivent à la taille. D’un coup, les grillons se taisent. À gauche, cinq torches s’allument au bord du champ. À droite, cinq autres torches s’allument en face.
          </p>
          <p>
            Les deux lignes avancent lentement. De temps en temps, une torche descend vers le sol, puis remonte. Les soldats écartent les herbes avec la pointe de leurs épées. Le bruit se rapproche des deux côtés.
          </p>
        </ALire>
        <Plan id="act-i/the-pursuit" cle="herbes" />
        <p>
          Les personnages sont encerclés, et ils ne peuvent plus s’enfuir en courant. Dites clairement aux joueurs qu’il y a dix soldats, en plus de Larethil. Le groupe ne peut pas gagner ce combat.
        </p>

        <BookHeading>Se cacher</BookHeading>
        <p>
          Demandez à chaque joueur où son personnage se cache. Faites ensuite un jet de groupe de Furtivité ou de Survie DD 12. Si le groupe est passé par la crête, le DD est de 13. Un personnage peut aussi distraire les soldats, par exemple avec un caillou ou un sort. Il donne alors un bonus de +2 au compagnon de son choix.
        </p>
        <p>
          Chaque joueur lance le dé. Si au moins la moitié des personnages réussissent, les soldats passent sans les voir, et la Distance augmente de 1.
        </p>
        <p>
          Si moins de la moitié réussissent, comptez aussi les jets auxquels il ne manque que 1 à 4 points. Si vous arrivez ainsi à la moitié, personne n’est découvert, mais la Distance ne change pas.
        </p>
        <p>
          Si vous n’arrivez toujours pas à la moitié, un éclaireur marche sur la main d’un personnage. Le groupe a deux tours pour l’assommer. Après ces deux tours, l’éclaireur donne l’alerte, et la Distance diminue de 1.
        </p>

        <BookHeading>Suivre Larethil</BookHeading>
        <p>
          Larethil traverse le champ sans se presser, et son espion marche à côté d’elle. Les personnages peuvent ramper derrière eux pour écouter ce qu’ils disent. Dans ce cas, ils ne font pas le jet de groupe, et aucun autre jet n’est nécessaire. Mais ce détour diminue la Distance de 1. Si la Distance est déjà de 1, prévenez les joueurs que les soldats les rattraperont juste après.
        </p>

        <BookHeading>La conversation de Larethil</BookHeading>
        <p>
          Les personnages peuvent entendre cette conversation dans la ravine (zone 1) ou dans les hautes herbes. Larethil donne ses ordres à <Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait la salle des casiers au fort. C’est un ancien comédien, et il adore se déguiser. S’il est mort au scénario 1, un officier le remplace.
        </p>
        <p>
          Avant l’aube, un cavalier ira poser des avis de recherche dans les villages voisins. C’est un Breton payé par le Thalmor, et personne ne se méfiera de lui en Lenclume. Larethil interdit d’écrire le nom du Thalmor sur les avis, car les Rougegardes les arracheraient.
        </p>
        <p>
          Si personne ne dénonce les fugitifs, Elyndor ira les capturer avec deux hommes. Ils se déguiseront tous les trois en marchands. Elyndor est ravi. Il a déjà choisi son rôle : il sera marchand de tissu. Si un officier le remplace, oubliez ce détail. Larethil lui rappelle qu’elle veut interroger les témoins avant leur mort.
        </p>
        <p>
          La suite dépend du scénario 1. Si Larethil a récupéré le dossier, elle a vu que quelqu’un avait ouvert le cachet, puis l’avait recollé. Elle pense donc qu’il existe une copie des documents, et elle ordonne à Elyndor de la trouver. C’est S’rifa qui a fait cette copie. Si elle est avec le groupe, elle resserre sa veste, mais elle n’avoue rien.
        </p>
        <p>
          Si Larethil n’a pas récupéré le dossier, elle exige qu’on le lui rapporte sans le lire.
        </p>
        <p>
          Si Elyndor a rencontré les personnages au fort, il décrit leurs visages avec beaucoup de détails. Larethil s’en étonne. Il prétend qu’il les a seulement observés de loin. S’il a négocié avec eux, il le lui cache. Dans ce cas, les personnages pourront se servir de ce mensonge au scénario 3.
        </p>
        <p>
          La fin de la conversation ne s’entend que dans les hautes herbes. Elyndor demande qui va annoncer à l’archimage que des témoins se sont enfuis. Larethil répond qu’elle s’en chargera, et on entend qu’elle a peur. « Vaelion Sul n’élève jamais la voix. C’est bien ce qui m’inquiète. » L’archimage Vaelion Sul est l’adversaire principal de la campagne.
        </p>
        <p>
          Si le groupe a déjà entendu la conversation dans la ravine, ne la répétez pas. Larethil passe simplement à un mètre des personnages cachés. S’ils la suivent quand même, ils n’entendent que la fin, au sujet de Vaelion Sul.
        </p>
      </BookSection>

      <BookSection title="4. Le buisson d’épines">
        <p>
          Les deux lignes de soldats se croisent, puis elles s’éloignent vers les bords du champ. Les personnages peuvent repartir. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Vous passez près d’un gros buisson d’épines. Quelqu’un respire vite à l’intérieur. Entre les branches, vous voyez un garçon maigre, au visage couvert de griffures. Il porte une tunique de soldat impérial beaucoup trop grande pour lui.
          </p>
          <p>
            Son pied gauche est tordu. Il mord son poing pour ne pas gémir, et il se recroqueville quand vous approchez. Il serre une petite clé dans son autre main.
          </p>
        </ALire>
        <p>
          Le garçon s’appelle Fenn. Il a dix-sept ans et il vient de Puits-Maigre. Au printemps, il s’est engagé dans l’armée impériale pour gagner sa vie, et on l’a envoyé à Fort Brisegrès. Là-bas, il est devenu ami avec un prisonnier. C’est l’homme à l’oreille mutilée que les personnages ont vu dans les cachots.
        </p>
        <p>
          Pendant l’attaque, Fenn a voulu le libérer. Mais il s’est trompé de clé, et il a pris un double de celle qui ouvre les fers. En haut de l’escalier, il a eu peur, et il s’est enfui.
        </p>
        <p>
          Fenn voit les marques des fers sur les poignets des personnages, et il les reconnaît. « Vous étiez dans les cachots ! Et le grand, celui à l’oreille abîmée, il a pu sortir ? » Les personnages peuvent lui dire la vérité ou lui mentir. Si Fenn croit que son ami est libre, il se détend. S’il apprend que les personnages ont abandonné son ami, il baisse la tête et avoue qu’il n’a pas fait mieux.
        </p>
        <p>
          À ce moment, un coup de sifflet retentit à deux cents pas. Une des lignes de torches revient vers le buisson. Dites aux joueurs ce qu’ils risquent. S’ils soignent la cheville de Fenn, ils y passeront plusieurs minutes, et Fenn risque de crier. S’ils prennent sa clé et partent tout de suite, la Distance augmente de 1. Laissez-les en discuter. S’ils prennent trop de temps, rapprochez les torches.
        </p>

        <BookHeading>Secourir Fenn</BookHeading>
        <p>
          Pour remettre la cheville en place, il faut réussir un jet de Guérison ou de Survie DD 10. En cas d’échec, Fenn hurle, les soldats l’entendent, et la Distance diminue de 1. Dans les deux cas, il peut de nouveau marcher. Il ouvre les fers de tous les personnages, puis il les guide jusqu’au goulet (zone 5). À Puits-Maigre, les habitants seront reconnaissants envers ceux qui l’auront ramené.
        </p>

        <BookHeading>Abandonner Fenn</BookHeading>
        <p>
          Si les personnages prennent la clé et s’en vont, Fenn les supplie de rester. Ils enlèvent leurs fers en marchant, et la Distance augmente de 1. S’ils lui laissent la clé, la Distance ne change pas.
        </p>
        <p>
          Dans les deux cas, les elfes trouvent Fenn. La ligne de soldats qui revient fouille cette fois chaque buisson. Fenn a tellement peur qu’il leur décrit les personnages. Les portraits des avis de recherche seront donc ressemblants.
        </p>
        <p>
          Les personnages peuvent aussi se servir de Fenn comme appât. Ne proposez pas cette idée aux joueurs. S’ils le font crier, tous les soldats courent vers lui, et la Distance augmente de 2. Les elfes capturent Fenn, qui leur décrit les personnages. Là aussi, les portraits seront ressemblants. S’rifa a elle-même été livrée à des soldats, et elle ne supporte pas ce qu’elle vient de voir. Elle quitte le groupe sans un mot et ne lui pardonne pas.
        </p>
      </BookSection>

      <BookSection title="5. Le goulet">
        <p>
          Le groupe arrive au pied de la falaise une heure avant l’aube. Deux grands rochers, penchés l’un vers l’autre, forment l’entrée du goulet. C’est un couloir de vingt pas de long, où l’on doit marcher l’un derrière l’autre. Juste au-dessus de l’entrée, un bloc de pierre gros comme une charrette tient à peine en équilibre. À côté se dresse une vieille tour de guet en ruine. De là-haut, les personnages voient tout le champ et les torches qui approchent.
        </p>
        <Plan id="act-i/the-pursuit" cle="goulet" />
        <p>
          Il existe une autre route, qui contourne la falaise par le nord. Un cavalier met deux heures à la parcourir au galop, mais une troupe à pied met toute la matinée. Si les personnages retardent les elfes ici, le soleil se lèvera donc avant que les elfes n’arrivent de l’autre côté. Si S’rifa est là, elle leur montre le bloc en équilibre. Cela fait dix ans qu’elle passe dessous en courant.
        </p>

        <BookHeading>Retarder les poursuivants</BookHeading>
        <p>
          Le groupe choisit un seul plan et fait un seul jet DD 12. En cas de réussite, la Distance augmente de 2. En cas d’échec, elle diminue de 1, et le personnage qui exécute le plan subit 1d6 dégâts. Voici les trois plans les plus évidents. Si les joueurs ont une autre bonne idée, gardez le même DD et les mêmes effets.
        </p>
        <p>
          <strong>Faire tomber le bloc (Athlétisme).</strong> Les autres entrent dans le couloir. Pendant ce temps, un personnage grimpe et pousse le bloc, puis il saute dans le passage. Le bloc tombe et bouche l’entrée derrière lui. En cas d’échec, le bloc part trop tôt, renverse le personnage et roule jusqu’en bas de la pente.
        </p>
        <p>
          <strong>Laisser une fausse piste (Survie).</strong> Un personnage laisse des traces le long de la falaise, puis il revient en marchant sur les pierres. Les soldats suivent ces traces vers le nord. En cas d’échec, il glisse sur des cailloux, et les soldats l’entendent tomber.
        </p>
        <p>
          <strong>Créer de faux fugitifs (Illusion).</strong> Un personnage fait apparaître des silhouettes qui s’enfuient sur une crête voisine. Les soldats courent derrière elles. En cas d’échec, les silhouettes disparaissent trop vite, et un archer blesse le lanceur du sort.
        </p>

        <BookHeading>Défendre l’entrée</BookHeading>
        <p>
          Un vétéran du Thalmor arrive avant le reste de sa troupe. Un personnage peut l’affronter en duel devant l’entrée, pendant que les autres préparent leur plan. S’il tient trois tours, le groupe a un bonus de +2 au jet du plan. S’il tombe à 0 point de Santé, ses compagnons le tirent à l’abri. Il survit, mais il reçoit une Blessure.
        </p>

        <BookHeading>Quitter le goulet</BookHeading>
        <p>
          Quel que soit le résultat du plan, le groupe a le temps de traverser le couloir. Si la Distance est d’au moins 1, la poursuite est finie, et les personnages arrivent dans le creux abrité (zone 6). Si elle est de 0, jouez la section suivante.
        </p>
      </BookSection>

      <BookSection title="Si les soldats rattrapent le groupe">
        <p>
          Jouez cette rencontre dès que la Distance tombe à 0, où que se trouvent les personnages. Un vétéran du Thalmor les attaque avec deux éclaireurs, ou trois si le groupe compte cinq joueurs. Au premier tour, il siffle pour appeler des renforts. Deux autres éclaireurs arrivent au quatrième tour.
        </p>
        <p>
          Les elfes ont apporté des cordes. Ils essaient d’attraper les personnages sans les tuer. Décrivez-le clairement, pour que les joueurs comprennent que Larethil les veut vivants.
        </p>
        <p>
          Pour gagner, les personnages doivent vaincre leurs adversaires en trois tours, avant l’arrivée des renforts. Dans ce cas, ils peuvent prendre une cape elfique, que le forgeron de Puits-Maigre échangera contre des armes.
        </p>
        <p>
          Ils peuvent aussi s’enfuir. Il faut réussir un jet de groupe d’Athlétisme ou de Furtivité DD 13. En cas d’échec, le combat continue, et ils peuvent réessayer au tour suivant.
        </p>
        <p>
          Si les personnages gagnent ou s’enfuient, la Distance passe à 2. Reprenez la scène là où elle s’était arrêtée. Ne refaites pas le jet qui avait échoué. Si les personnages sont vaincus ou se rendent, passez à « Si le groupe est capturé ».
        </p>
      </BookSection>

      <BookSection title="Si le groupe est capturé">
        <p>
          Jouez cette section si les personnages ont été vaincus ou se sont rendus. Elle remplace la suite de la nuit. Tous les personnages sont vivants. Les elfes les ramènent du côté impérial des pierres rouges et les enchaînent. Si S’rifa et Fenn étaient avec eux, ils se sont cachés dans les herbes à la première alerte, et les elfes ne les ont pas vus.
        </p>
        <p>
          Larethil fouille elle-même les sacs. Elle prend le dossier et la lettre du capitaine Varo, dans laquelle le conseiller Daro lui ordonnait de cacher Ammar. Le groupe ne pourra pas récupérer ces documents.
        </p>
        <p>
          Si Ammar est avec le groupe, deux soldats l’emmènent vers un navire qui attend sur la côte. En passant, il laisse tomber près des personnages la moitié d’un petit bâton en os. Un de ses amis, en ville, possède l’autre moitié. Si les personnages avaient déjà ce bâton depuis le scénario 1, le soldat qui les fouille le leur laisse. Il pense que cet objet ne vaut rien.
        </p>

        <BookHeading>L’interrogatoire</BookHeading>
        <p>
          Larethil sait que quelqu’un a ouvert le dossier au fort, et elle veut savoir qui. Les personnages étaient dans les cachots. Elle leur demande donc un nom. S’ils lui en donnent un, elle promet que personne ne les touchera avant l’aube. S’ils refusent, elle leur laisse jusqu’à l’aube pour réfléchir.
        </p>
        <p>
          Larethil tient toujours parole, mais à la lettre. Si un joueur lui demande ce qui se passera après l’aube, elle le félicite seulement d’avoir bien écouté.
        </p>
        <p>
          C’est S’rifa qui a ouvert le dossier. Si elle voyageait avec le groupe, elle est cachée dans l’herbe, à dix pas, et elle entend tout. Avant que les joueurs ne répondent, dites-leur qu’ils aperçoivent le bout d’une oreille grise. S’ils la dénoncent, elle s’enfuit et ne viendra pas les aider. S’ils se taisent ou s’ils mentent, elle s’en souviendra aussi.
        </p>
        <p>
          Larethil a décidé de faire tuer les prisonniers au lever du soleil. Elle pense donc qu’ils ne parleront plus à personne, et elle donne ses ordres devant eux. Un cavalier breton, payé par le Thalmor, posera des avis dans les villages, avec leurs portraits et une prime. Des soldats déguisés en marchands arrêteront ensuite tous ceux qui viendront réclamer la prime, car Larethil les soupçonne d’être les complices des personnages.
        </p>

        <BookHeading>L’évasion</BookHeading>
        <p>
          Peu avant l’aube, les elfes lèvent le camp et vont attendre plus haut sur la pente, à portée de sifflet. Un seul garde reste avec les prisonniers. Il doit les tuer au lever du soleil et cacher leurs corps.
        </p>
        <p>
          Si les personnages ont aidé Fenn, il revient en rampant avec sa clé. Si Fenn n’est pas là, S’rifa vient crocheter les fers, à condition qu’elle ait voyagé avec les personnages et qu’ils ne l’aient pas dénoncée. Un personnage qui a échappé aux elfes peut aussi venir libérer les autres.
        </p>
        <p>
          La serrure grince. Demandez à chaque joueur ce que fait son personnage pour couvrir le bruit ou pour occuper le garde. Il peut tousser, par exemple, ou se disputer avec un autre prisonnier. Aucun jet n’est nécessaire, et toute idée raisonnable réussit.
        </p>
        <p>
          Une fois libres, les personnages peuvent assommer le garde, reprendre leurs sacs et s’enfuir. Précisez aux joueurs qu’ils ne peuvent pas reprendre le dossier ni la lettre. Larethil les garde avec elle, au milieu de ses soldats.
        </p>
        <p>
          Si personne ne vient les aider, un personnage peut ouvrir les fers avec une longue épine. Il faut réussir un jet de Crochetage DD 12, pendant que les autres occupent le garde. En cas d’échec, la serrure s’ouvre, mais le garde se retourne. Les personnages doivent l’assommer avant qu’il ne siffle. S’il donne l’alerte, les elfes tirent des flèches. Chaque personnage subit 1d6 dégâts et doit abandonner ses armes et son sac.
        </p>

        <BookHeading>Développement</BookHeading>
        <p>
          Du haut de la pente, les elfes voient les fugitifs et leur courent après. Aux pierres rouges, Larethil leur ordonne de s’arrêter. Il fait déjà jour, et un berger regarde les soldats depuis l’autre côté de la frontière. Larethil a eu le temps de bien voir les visages des personnages. Les portraits seront donc ressemblants.
        </p>
        <p>
          Le groupe traverse ensuite le champ et le goulet sans danger. S’il n’avait pas encore rencontré Fenn, il le trouve à ce moment-là. Jouez la zone 4 sans les soldats et sans changer la Distance. Les personnages peuvent soigner Fenn sans prendre de risque. Ils arrivent ensuite au creux abrité (zone 6) en plein jour. Ne lisez pas le texte d’introduction de cette zone.
        </p>
      </BookSection>

      <BookSection title="6. Le creux abrité">
        <p>
          Derrière la falaise, un creux protège les personnages du vent. Ils peuvent enfin souffler. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Un coup de sifflet retentit derrière la falaise. Un autre lui répond, de très loin. Vous attendez, mais il n’y en a pas de troisième. Dans les rochers, un oiseau se met à chanter.
          </p>
          <p>
            Le ciel blanchit, puis devient rose. Entre les nuages, vous voyez encore les deux lunes, la grande, qui est rouge, et la petite, qui est blanche. Il fait assez clair pour vous regarder les uns les autres. Vous êtes couverts de boue et de griffures.
          </p>
        </ALire>
        <p>
          Les personnages peuvent se reposer et discuter. Demandez aux joueurs qui monte la garde et qui s’endort. Proposez ensuite à chaque joueur de poser une question au personnage de son voisin. Si certains portent encore des fers, S’rifa en profite pour les crocheter. Si elle n’est pas là, ils doivent les cacher sous leurs manches jusqu’à la forge du village.
        </p>

        <BookHeading>Examiner le dossier</BookHeading>
        <p>
          Si les personnages ont encore le dossier, ils peuvent le lire. Il contient trois documents. Le premier est une liste de machines achetées très cher et livrées près d’Alinor, la capitale des Hauts-Elfes. Le deuxième est la carte d’une ruine appelée l’Airain creux, couverte de notes qu’ils ne comprennent pas. Le troisième est un ordre de Vaelion Sul. Il condamne à mort tous ceux qui ont lu ces documents.
        </p>
        <p>
          Les personnages comprennent alors pourquoi on les poursuit. En revanche, ils ne savent pas à quoi servent les machines. Elles servent à reconstruire le Numidium, un géant de métal capable de raser une ville. Ne le dites pas aux joueurs, car ils le découvriront au scénario 10. Si Ammar est là, il a trop de mal à respirer pour parler longtemps. Il promet de tout expliquer au village, quand on l’aura soigné.
        </p>

        <BookHeading>La copie de S’rifa</BookHeading>
        <p>
          Jouez cette scène si le groupe n’a pas le dossier et si S’rifa est encore avec lui. Elle a une copie de la carte, cousue dans la doublure de sa veste. Elle voudrait la montrer aux personnages, mais elle a peur qu’ils la trahissent. Avec un jet de Perception DD 12, un personnage remarque qu’elle touche toujours la même couture.
        </p>
        <p>
          Si les personnages insistent un peu, S’rifa sort la copie et raconte son histoire. Trois semaines plus tôt, avant son arrestation, elle a trouvé le dossier au fort. Elle a cru que la carte menait à un trésor. Elle l’a recopiée, puis elle a recollé le cachet. Elle se souvient aussi des deux autres documents : une liste de machines, et un ordre signé Vaelion Sul, qui condamne à mort ceux qui les ont lus.
        </p>
        <p>
          S’rifa donne la carte aux personnages s’ils promettent, à voix haute, de lui rendre un service plus tard. Elle ne sait pas encore lequel. Notez cette promesse, car S’rifa la leur rappellera au scénario 8. Si les personnages refusent, ou s’ils n’ont rien remarqué, ils pourront avoir la copie à l’auberge, au scénario 3.
        </p>

        <RuleBox title="Les lunes des Khajiits" label="Légende">
          <p>
            Si S’rifa est là, elle peut raconter cette légende de son peuple en regardant les lunes disparaître. Sinon, gardez la légende pour une autre occasion.
          </p>
          <p>
            Les Khajiits appellent la grande lune Jode et la petite lune Jone. À la naissance, tous leurs enfants se ressemblent, et ils tiennent dans deux mains. Mais la position des lunes a déjà décidé de ce qu’ils deviendront. Certains seront plus grands qu’un cheval. La sœur de S’rifa, elle, est restée petite comme un chat. Elle dormait dans une botte de leur père, et personne n’osait l’en sortir.
          </p>
        </RuleBox>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Siffle au premier tour. Deux éclaireurs le rejoignent au quatrième.' },
          { nom: 'Éclaireur du Thalmor', nombre: '2, ou 3 avec cinq joueurs', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Cherche à capturer ses adversaires. Fuit à la moitié de sa Santé.' },
          { nom: 'Soldat impérial', nombre: '4, sauf si Varo est un allié', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Ne franchit pas la frontière. Se rend dès qu’un des siens est vaincu. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Conclusion">
        <p>
          Les personnages finissent par avoir faim et soif, et ils reprennent la route. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Le soleil passe au-dessus de la falaise, et les pierres se réchauffent. Un sentier descend entre des collines jaunes. Une chèvre vous regarde passer, perchée sur un rocher. Très loin devant vous, une bande claire annonce le désert.
          </p>
          <p>
            Plus bas, le sentier tourne autour d’une butte. Derrière, un mince filet de fumée monte tout droit. Il n’y a pas un souffle de vent.
          </p>
        </ALire>
        <p>
          La fumée vient de Puits-Maigre. Si S’rifa est là, elle part devant pour vérifier que personne n’attend le groupe au village. Elle donne trois conseils aux personnages : lui laisser un peu d’avance, demander l’auberge du Seau percé, et s’inventer des noms, car les habitants posent des questions à tous les inconnus.
        </p>
        <p>
          Si S’rifa n’est pas là, Fenn leur indique le village et l’auberge, et Ammar leur conseille de cacher leur identité. Si les personnages sont seuls, montrez-leur la fumée. Demandez ensuite à chaque joueur quel nom son personnage va donner.
        </p>
        <p>
          Les personnages peuvent demander à S’rifa ce que les elfes vont faire maintenant. S’ils n’ont pas entendu la conversation de Larethil, S’rifa ne sait pas grand-chose. Elle pense que les elfes enverront quelqu’un sans armure. Seuls les personnages qui ont entendu les ordres de Larethil peuvent se préparer à l’arrivée des faux marchands. Dans le cas contraire, n’en parlez pas aux joueurs.
        </p>
        <p>
          Le scénario se termine quand chaque joueur a choisi un faux nom. Le scénario 3 commence un peu moins d’une heure plus tard. Les personnages arrivent à l’entrée du village, devant un guetteur armé d’une lance.
        </p>

        <RuleBox title="Une trace de botte" label="Événement étrange">
          <p>
            Un personnage de votre choix remarque une vieille empreinte de botte, durcie dans la terre du sentier. Elle correspond exactement à sa propre semelle. Le même clou manque au talon. Pourtant, le personnage n’est jamais venu ici.
          </p>
          <p>
            Comme la vision du fort au scénario 1, cette empreinte est un effet du Numidium. Chaque fois que le Thalmor l’active, on aperçoit un instant le monde tel qu’il aurait pu être. Dans cet autre monde, le personnage est déjà passé par ce sentier. N’expliquez rien aux joueurs, car ils le découvriront au scénario 10.
          </p>
        </RuleBox>

        <BookHeading>Progression</BookHeading>
        <p>
          Chaque personnage gagne +1 dans une compétence qu’il a utilisée pendant ce scénario.
        </p>

        <BookHeading>Conséquences</BookHeading>
        <p>
          Notez la Distance à la fin du scénario. Au scénario 3, elle détermine combien de temps il reste au groupe avant l’arrivée des faux marchands. Ce temps se mesure en crans d’une demi-heure. Le tableau suivant indique ce que les autres événements changent dans la suite de la campagne.
        </p>
        <Bilan
          lignes={[
            { fait: 'La Distance finale est de 5.', change: 'Les soldats ont perdu la trace du groupe, qui dispose de six crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finale est de 3 ou 4.', change: 'Les éclaireurs connaissent la direction du groupe, qui dispose de cinq crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finale est de 1 ou 2, ou le groupe a été capturé.', change: 'Les Hauts-Elfes connaissent la destination du groupe, qui dispose de quatre crans au village.', quand: 'Scénario 3' },
            { fait: 'Fenn accompagne le groupe.', change: 'Keld, le guetteur du village, le connaît depuis l’enfance et laisse entrer les personnages. Leur premier jet de Discours à Puits-Maigre bénéficie d’un bonus de +2.', quand: 'Scénario 3' },
            { fait: 'Fenn a été abandonné aux Hauts-Elfes, ou le groupe a été capturé.', change: 'Les portraits des avis de recherche sont ressemblants, et le Thalmor reconnaît plus facilement les personnages en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe possède une cape elfique.', change: 'Le forgeron Hadring l’échange contre une arme et une armure légère par personnage.', quand: 'Scénario 3' },
            { fait: 'Le groupe a conservé le dossier.', change: 'Il détient la carte de la ruine et la preuve des achats secrets du Thalmor.', quand: 'Scénarios 3 et 4' },
            { fait: 'S’rifa a donné sa copie au groupe.', change: 'Il possède la carte, sans la preuve des achats, et doit un service à S’rifa.', quand: 'Acte II et scénario 8' },
            { fait: 'Fenn a servi d’appât, ou S’rifa a été dénoncée à Larethil.', change: 'S’rifa se fâche avec le groupe. Elle gagne seule le village et vend sa copie de la carte à Riven Sloane, un faussaire.', quand: 'Scénario 3' },
            { fait: 'Le groupe n’a ni le dossier ni la copie.', change: 'Il peut obtenir la copie de la carte à l’auberge.', quand: 'Scénario 3' },
            { fait: 'Ammar est avec le groupe à l’aube.', change: 'Une fois soigné, il révèle toute l’affaire et donne les noms de deux personnes capables de lire la carte.', quand: 'Scénario 3' },
            { fait: 'Ammar a été repris pendant la nuit.', change: 'Le groupe possède la moitié d’un petit bâton en os, qu’un ami d’Ammar reconnaîtra en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Larethil a confisqué la lettre de Varo.', change: 'Le groupe perd le bonus de +2 qu’elle donnait face au conseiller Daro ou à la légate Serena.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
