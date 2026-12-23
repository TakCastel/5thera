import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'La Marche du colosse d’airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="L’essentiel">
        <p>
          Les personnages quittent Anvil, le port attaqué par les Hauts-Elfes au scénario 9, et rapportent à
          leur bastion la pierre d’éthérium qui fera voler leur vaisseau. Le bastion est la forteresse où des
          alliés construisent ce navire. Sur la route, tout le monde parle d’un géant de laiton apparu dans la
          brume, et le groupe finit par le croiser. C’est le Numidium, une machine de guerre que le Thalmor, le
          gouvernement des Hauts-Elfes, vient de remettre en marche. Voilà ce qu’il construisait en secret
          depuis le début de la campagne.
        </p>
        <p>
          Ce géant est impossible à blesser, et il dérègle le monde : après son passage, une même nuit peut
          s’être déroulée de deux façons différentes, toutes les deux vraies. En interrogeant des témoins, les
          joueurs vont découvrir son point faible. Il s’arrête chaque fois que Masser, la grande lune rouge, est
          dans le ciel. Ils apprennent aussi qu’il existe sur cette lune une machine ancienne capable de
          l’arrêter pour de bon.
        </p>
        <p>
          Le but est de comprendre cela, puis de convaincre les alliés d’envoyer le vaisseau là-haut. Il faut
          faire vite, car dans trois semaines ce sera la nouvelle lune. Masser disparaîtra du ciel, et plus rien
          n’arrêtera le géant.
        </p>
      </BookSection>

      <BookSection title="Ce que racontent les soldats">
        <p>
          Sur la route du retour, les personnages croisent des réfugiés et des soldats, et chacun raconte une
          histoire différente. Le géant serait apparu au sud, ou bien à l’est, hier, ou la semaine d’avant. Les
          gens se fâchent quand on les contredit, car chacun est certain de ce qu’il a vu. Ils ont pourtant tous
          raison, et c’est ce qu’il y a de plus difficile à admettre.
        </p>
        <p>
          Le Numidium a été construit il y a très longtemps par les Dwemers, le peuple d’ingénieurs aujourd’hui
          disparu. Tiber Septim, le premier empereur, s’en est servi pour conquérir tout le continent. On
          l’appelle aussi Marche-Airain. Il marche par à-coups, il disparaît, puis il reparaît ailleurs. Là où
          il est passé, les événements se dédoublent. Un pont peut être tombé et tenir encore debout, une
          personne peut être morte et vivante. Ce trouble s’appelle une distorsion. Au bout de quelques heures,
          une seule des deux versions reste vraie. Les personnages vont vivre cela eux-mêmes dès la première
          scène.
        </p>
        <RuleBox title="Pourquoi le colosse est revenu" label="Canon et invention de campagne">
          <p>
            Voici ce que disent les jeux. En l’an 417 de la Troisième Ère, il y a environ deux siècles,
            quelqu’un a réveillé le Numidium dans l’ouest du continent. Le temps s’est alors brisé, ce qu’on
            appelle une Cassure du Dragon. Plusieurs royaumes ennemis ont tous gagné la même guerre, chacun de
            son côté. Puis ces versions se sont mélangées pour n’en faire qu’une. On nomme cet événement la
            Distorsion de l’Ouest.
          </p>
          <p>
            Voici ce que la campagne ajoute. Dans chacune de ces versions, il est resté des morceaux du
            Numidium. Le Thalmor les a tous cherchés, puis assemblés sur son chantier de la côte d’Alinor. Comme
            ces pièces viennent de plusieurs versions du monde, elles tiennent mal ensemble. C’est pour cela que
            le géant n’existe que par moments.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant la nouvelle lune">
        <p>
          Il reste environ trois semaines avant la nouvelle lune. Pour montrer le temps qui passe, dessinez une
          horloge, c’est-à-dire un cercle coupé en huit parts, et posez-la sur la table. Quand le groupe perd du
          temps, vous cochez une part, qu’on appelle une case. Si les huit cases sont cochées avant que le
          vaisseau soit prêt, il devra décoller sous les tirs de l’ennemi.
        </p>
        <p>
          Cette horloge servira surtout au scénario suivant, où trois voyages indispensables prendront cinq
          cases à eux seuls. C’est pourquoi, pendant celui-ci, vous n’en cochez jamais plus de deux en tout. Une
          fois cette limite atteinte, faites payer les nouveaux retards autrement, avec un ouvrier qui quitte le
          chantier ou une promesse de plus à tenir.
        </p>
        <p>
          Relisez aussi vos notes du scénario 8, où cinq personnes puissantes avaient proposé leur aide au
          groupe : la légate Serena, le conseiller Daro, la magistère Calara, l’espionne Silene et l’envoyé
          Vedran. Toutes celles avec qui il a passé un accord l’attendent au bastion ou y ont écrit, y compris
          celles à qui il a menti.
        </p>
        <p>
          Un nouveau personnage s’y trouve
          également. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est un savant qui étudie les
          Mananautes, ces explorateurs que l’Empire envoyait autrefois vers les lunes. Il a entendu parler du
          vaisseau et il est arrivé un soir avec une malle de livres et plus un sou en poche. Il est là même si
          les personnages ont refusé tous les commanditaires et travaillent en cachette.
        </p>
      </BookSection>

      <BookSection title="L’auberge du pont">
        <p>
          À mi-chemin entre Anvil et le bastion, le groupe s’arrête pour la nuit dans une auberge au bord de la
          Strid, un grand fleuve. La salle est basse et il y fait bon. Un pont passe juste devant la porte, et
          le fleuve en crue coule à dix pas. Il pleut depuis des jours.
        </p>
        <p>
          Livia Cento dîne à la table voisine et finit vite par s’installer à celle du groupe. C’est une
          messagère de la Légion, une grande fille rousse de vingt-huit ans, crottée jusqu’aux genoux. Elle doit
          porter une lettre urgente, une dépêche, à Skingrad, la ville suivante. Elle la garde dans une sacoche
          qu’elle ne quitte pas, même en mangeant. Elle adore les cartes et elle y joue très mal.
        </p>
        <p>« Vous avez des enfants, vous ? » demande-t-elle en distribuant.</p>
        <p>« Vous venez de vous donner cinq cartes », remarque son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi j’ai une fille, Junia. Quatre ans. C’est ma mère
          qui la garde, et la dernière fois que je suis rentrée, la petite lui a demandé qui j’étais. Alors j’ai
          demandé un poste fixe à Skingrad. Si cette dépêche arrive à l’heure, dit-elle en tapant sur la sacoche, ils me
          le donnent. »
        </p>
        <p>
          Prenez le temps de jouer ce repas avec toute la table. Dans un instant, les joueurs devront choisir
          entre Livia et sa dépêche, et ce choix n’a d’intérêt que s’ils l’aiment bien. Arrêtez-vous au premier
          coup sourd dans le sol, quand les verres glissent tous du même côté. C’est le pas du géant.
        </p>
        <ALire>
          <p>
            Vous êtes tous sortis. La pluie a cessé d’un coup et la brume est posée sur la rivière, si épaisse que
            vous devinez à peine le pont. Le sol tremble encore une fois. Puis la brume s’ouvre, très haut au-dessus
            de vous, et il vous faut un moment pour comprendre ce que vous regardez. C’est un genou. Il est en
            laiton, il a la taille d’un beffroi, et l’eau de la rivière en coule par toutes les jointures.
          </p>
          <p>
            Il se plie lentement. Quelque part au-dessus, le reste doit suivre, mais vous ne le voyez pas. Livia a
            pris le bras de la personne la plus proche et elle serre très fort. À ce moment-là, le bord de la lune
            rouge passe au-dessus des collines et le métal prend sa couleur. Le genou s’arrête net. Vous clignez des
            yeux.
          </p>
        </ALire>
        <p>
          Le Numidium vient de passer, et la nuit s’est dédoublée. À partir de cet instant, il y a deux versions
          de ce qui suit. Séparez les joueurs en deux moitiés, emmenez-les à l’écart l’une après l’autre et
          racontez à chacune sa version, en lui laissant croire que c’est la seule.
        </p>
        <p>
          À la première moitié, dites ceci. Le pont a encore tenu quelques minutes. Une famille était en train
          de traverser, et Livia a couru tenir la corde qui servait de rambarde pour l’aider. Avant d’y aller,
          elle a donné sa dépêche à l’un des personnages. Puis le pont s’est effondré et le fleuve a emporté
          Livia. Elle est morte.
        </p>
        <p>
          À la seconde moitié, dites cela. Quand la brume s’est ouverte, le pont était déjà tombé. Personne n’a
          pu traverser. Livia est restée au sec avec eux, ils ont joué aux cartes jusqu’à l’aube, et la dépêche
          n’a pas quitté sa sacoche.
        </p>
        <p>
          Réunissez ensuite tout le monde au petit déjeuner et laissez les joueurs se contredire. Ne dites pas
          qui a raison. Au bout de quelques minutes, donnez une preuve de chaque version. La dépêche est bien
          dans la poche du personnage à qui Livia l’a confiée avant de mourir, et elle est encore humide. Et
          Livia descend l’escalier en bâillant, vivante.
        </p>
        <p>« Qui a pris ma sacoche ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »</p>
        <p>
          Chaque personnage fait alors un test de Sang-froid, DD 13, pour supporter ce qu’il voit. Expliquez
          ensuite la situation aux joueurs. Les deux nuits ont eu lieu, mais le monde ne peut pas en garder
          deux. Une seule restera, et c’est au groupe de choisir laquelle.
        </p>
        <p>
          Cela se voit d’ailleurs à l’œil nu. Quand Livia s’approche du papier, l’encre s’efface. Quand
          quelqu’un se met à lire la dépêche, c’est Livia qui devient pâle, puis transparente. Elle s’en
          aperçoit en regardant ses mains, et elle a très peur. Garder la dépêche, cela veut dire que Livia est
          morte dans le fleuve. Garder Livia, cela veut dire qu’on n’a jamais lu la dépêche. Pour choisir, il
          suffit que tous les personnages se mettent d’accord à voix haute sur ce qui s’est passé cette nuit-là.
        </p>
        <p>
          S’ils choisissent la dépêche, Livia disparaît, et plus personne ne se souvient d’elle en dehors du
          groupe. L’aubergiste trouve une assiette de trop sur la table, essaie de se rappeler pour qui il
          l’avait mise, puis la remporte en cuisine. En échange, les personnages peuvent lire la lettre. C’est la liste des routes que l’armée du Thalmor va bloquer, avec les lieux et les dates. Ils sauront lesquelles
          éviter et gagneront du temps, alors ajoutez une neuvième case à l’horloge.
        </p>
        <p>
          S’ils choisissent Livia, elle reste en vie et la dépêche devient une feuille blanche. Elle a donc
          échoué dans sa mission, et on ne lui donnera pas le poste à Skingrad, près de sa fille, qu’on lui
          avait promis en échange. Elle comprend ce que le groupe a fait pour elle. Encore secouée, elle
          l’accompagne jusqu’au bastion. Une fois dans la suite de la campagne, un personnage qui rate un test
          de Sang-froid face à une distorsion pourra le relancer en pensant à elle.
        </p>
        <p>
          S’ils refusent de choisir, le monde s’en charge à midi. Lancez un dé. Sur un chiffre pair, la dépêche
          reste et Livia disparaît. Sur un chiffre impair, c’est l’inverse. Tout le monde se souviendra des deux
          nuits, mais le groupe n’obtient ni la case en plus, ni la relance.
        </p>
      </BookSection>

      <BookSection title="Un colporteur, une nonne et un garçon d’écurie">
        <p>
          Après l’auberge, la route passe par Skingrad, une ville entourée de vignes, avant d’arriver au
          bastion. Sur cette dernière partie du trajet, trois personnes suivent le groupe à tour de rôle : un
          colporteur, une nonne et un garçon d’écurie. Elles sont payées
          par <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’agent du Thalmor qui surveille les personnages depuis
          l’acte II. Il ne sait pas où se trouve leur bastion et il compte sur ces espions pour le découvrir. Un test de Perception DD 13 permet de les remarquer. S’il est raté, cochez une case. Les espions suivent le groupe jusqu’au bastion et préviennent Vaelor. </p>
        <p>
          Si le test est réussi, les joueurs ont le choix. Ils peuvent semer leurs suiveurs dans les vignes,
          sans autre test. Ils peuvent attraper le colporteur, un pauvre homme qui ne connaît pas le nom de son
          patron. Il sait seulement où il dépose ses messages, et il le dira.
        </p>
        <p>
          Ils peuvent aussi conduire les espions vers un fort abandonné, pour leur faire croire que c’est leur
          base. Il faut un volontaire pour jouer la comédie et un test de Discours ou d’Illusion DD 13. En cas
          de réussite, Vaelor cherchera au mauvais endroit. En cas d’échec, le groupe a perdu une journée et
          vous cochez une case.
        </p>
        <p>
          Les espions laissent leurs messages dans le tronc d’une chapelle de Skingrad, la boîte où les fidèles
          glissent leurs aumônes. Vaelor vient les prendre lui-même à la nuit tombée. C’est la seule fois de
          l’acte où l’on peut le rencontrer. S’il est mort à l’acte II, l’agent qui a pris son nom vient à sa
          place. Quand les personnages l’abordent, il finit de compter les pièces du tronc, les y remet et
          s’assoit sur un banc. Il n’a pas l’intention de se battre, il veut proposer un échange.
        </p>
        <p>« Vous avez dû marcher longtemps, dit-il. Je vous croyais encore à deux jours d’ici. »</p>
        <p>« Qu’est-ce que vous voulez ? »</p>
        <p>
          « Savoir où vous logez, où vous construisez votre navire. En échange, je vous dirai quelles routes
          notre armée va fermer ce mois-ci. Il y en a deux, et je crois que vous comptiez en prendre une. Vous
          pouvez refuser, bien sûr, je trouverai autrement, cela me prendra simplement plus de temps. »
        </p>
        <p>
          S’ils acceptent, il dit la vérité au sujet des routes. Le groupe gagne du temps, et vous effacez une case cochée sur l’horloge. Si aucune ne l’est encore, vous ne cocherez pas la prochaine. Mais Vaelor sait désormais où se trouve le bastion. Vous verrez à la fin du
          scénario ce qu’il en fait.
        </p>
        <p>
          Les personnages peuvent aussi l’attaquer par surprise, avec un test de Furtivité DD 14 avant le
          combat. Il s’enfuit au premier coup reçu et abandonne sa sacoche. Elle contient un laissez-passer pour
          le bastion, déjà signé, où il ne manque que l’adresse. Vaelor a donc un complice parmi les gens qui
          préparent les papiers du chantier. L’écriture penche vers la gauche, comme celle de beaucoup de
          gauchers. Grâce à cet indice, le groupe aura +2 au premier test du scénario 11 pour trouver ce
          complice, qui sera alors en train de saboter le vaisseau.
        </p>
        <p>
          La troisième possibilité est la plus discrète, et ne demande pas de rencontrer Vaelor. Si le
          colporteur a parlé, le groupe peut aller à la chapelle avant la nuit, prendre dans le tronc le message
          des espions et le remplacer par un faux, sans aucun test. Vaelor n’apprendra pas où se trouve le
          bastion, même si ses espions avaient réussi à suivre le groupe jusque-là.
        </p>
      </BookSection>

      <BookSection title="Les témoins d’Irius">
        <p>
          Le groupe arrive enfin au bastion. Reprenez le nom et tous les détails que les joueurs ont inventés au
          scénario 8. Rappelez-leur aussi la disposition des lieux, avec la porte au sud, la forge et l’écurie à
          gauche de la cour, la cuisine et les chambres à droite. Au fond, contre la falaise, se trouve le
          bâtiment principal, d’où un escalier descend à la cale sèche, l’immense cave creusée sous la cour.
        </p>
        <p>
          Pendant leur absence, leurs alliés y ont transporté la grande carcasse de métal que le groupe avait vue dans l’atelier de l’Airain creux, au scénario 6. C’est la coque d’un navire volant dwemer jamais terminé, et ils vont s’en servir pour fabriquer le vaisseau. Des ouvriers que les personnages n’ont jamais vus les
          saluent par leur nom.
        </p>
        <p>
          Irius Quill les attend à l’étage du bâtiment principal, dans une pièce encombrée de livres. C’est un
          Impérial d’une quarantaine d’années, long et voûté, mal rasé, avec des lunettes rayées. Pendant vingt
          ans, ses collègues se sont moqués de ses recherches sur les voyages vers les lunes. Il a déjà vu des
          événements se dédoubler dans de vieux documents, et il veut leur montrer qu’ils ne sont pas fous.
        </p>
        <p>
          « Regardez, c’est le même homme, dit-il en ouvrant deux livres de comptes. Un marchand de Sentinelle,
          en 417, l’année où le géant a marché pour la dernière fois. Le même mois. Ici, il est ruiné, et là, il
          est riche et il marie sa fille. J’ai vérifié l’encre, j’ai vérifié le papier. Aucun des deux n’est un
          faux. Il lui est arrivé les deux choses. Comme à vous, à l’auberge. Pardon, je commence par la fin. »
        </p>
        <p>
          Irius a trouvé trois personnes qui ont vu le Numidium de près, et elles attendent dans le bâtiment. Il
          a déjà une idée de ce qui arrête le géant, mais il craint de souffler la réponse aux témoins, alors il
          demande au groupe de les interroger à sa place. Faites entrer les témoins l’un après l’autre.
        </p>
        <p>
          Le premier est un vieux guetteur, qui surveillait la mer depuis une tour de la côte. Il a eu si peur
          qu’il s’est enfui, et on l’a ramassé sur la route à trois jours de là. Il a vu le géant debout dans la
          baie. Autour de lui, la mer s’est mise à bouillir, puis elle a durci jusqu’à devenir du verre. « Et
          après, il y a eu la lune qui est sortie, la rouge, raconte-t-il. Elle éclairait toute la baie. Et le
          géant s’est arrêté là, d’un coup, voilà, je ne sais pas quoi vous dire de plus. »
        </p>
        <p>
          Le deuxième témoin est une soldate de la Légion. Le géant a projeté un rayon de lumière sur son unité.
          Elle dit que ce rayon était glacé, alors que son camarade, touché en même temps qu’elle, a été brûlé.
          Elle s’est évanouie, et quand elle a repris conscience, une nuit entière était passée. Masser était
          très haut dans le ciel, et le géant ne bougeait plus.
        </p>
        <p>
          Seulement, elle n’est jamais retournée à son poste. La Légion la recherche pour désertion, et elle
          supplie le groupe de ne rien dire. S’il la protège, la légate Serena sera fâchée, si elle est une
          alliée. S’il la livre, le vieux guetteur entend tout depuis la pièce d’à côté. Il a lui aussi quitté
          son poste, il prend peur, et il refuse de dire un mot de plus. Si on ne l’a pas encore interrogé, son
          témoignage est perdu.
        </p>
        <p>
          Le dernier est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, le caravanier khajiit rencontré à
          l’acte I, s’il est encore en vie. Sinon, prenez un autre caravanier khajiit, et mettez son nom dans
          les répliques. Les Khajiits, le peuple félin d’Elsweyr, vénèrent les lunes. Il était en train de les
          prier au bord d’une plaine quand il a vu le colosse, debout et immobile. « Ra’zzir avait envie de
          courir, dit-il. Mais une prière commencée, on la termine, la mère de Ra’zzir lui aurait tiré les
          oreilles. Alors Ra’zzir a prié jusqu’au bout, avec Masser juste au-dessus de lui. Et le géant n’a pas
          bougé, pas une fois. »
        </p>
        <p>
          Les trois récits ont un point commun. Chaque fois que Masser, la lune rouge, est dans le ciel, le
          Numidium s’arrête. C’était déjà le cas à l’auberge, où le genou s’est figé quand le bord de la lune
          est apparu. C’est la grande découverte de l’acte, et vos joueurs seront fiers de la faire seuls, alors
          ne la leur soufflez pas. S’ils ne trouvent pas, Irius passera une nuit de calculs à le démontrer, et
          vous cocherez une case.
        </p>
        <p>
          Laissez-les ensuite en tirer la conséquence. Dans trois semaines, à la nouvelle lune, Masser sera
          invisible. Plus rien n’arrêtera le géant.
        </p>

        <BookHeading>La Clé du Treillis</BookHeading>
        <p>
          Irius a une solution. Les Khajiits racontent que les deux lunes, Masser et Secunda, forment un
          Treillis, une sorte de grille invisible qui protège le monde du Vide, l’espace qui l’entoure. Les
          Mananautes ont découvert que c’était vrai. Dans leurs notes, ils parlent d’une très vieille machine
          bâtie sur Masser, qui commande ce Treillis, et ils la nomment la Clé du Treillis. Irius pense que les lunes obligent le monde à ne garder qu’une seule version des événements, et que c’est pour cela que le géant s’arrête quand Masser se lève. La machine ferait la même chose en beaucoup plus fort. Or le Numidium est fait de
          morceaux de plusieurs versions. Si la machine fonctionne, il ne tiendra plus debout.
        </p>
        <p>
          Irius possède la page du carnet des Mananautes qui indique où se trouve cette machine sur la lune.
          Mais une autre page a été arrachée, et il préfère le dire lui-même, en rougissant un peu. « Elle
          parlait du prix à payer pour s’en servir. Je le sais parce que la page d’avant finit par “quant au
          prix”. Je n’ai pas la suite. J’ignore ce que cela vous coûtera. Je voulais que vous le sachiez avant
          de dire oui. »
        </p>
        <p>
          La page indique une position, et Irius n’est pas sûr de l’avoir bien comprise. Un personnage peut
          refaire ses calculs, avec un test de Savoir DD 14, en les comparant à la route gravée sur la tablette
          dwemer trouvée au scénario 6. Si le groupe a perdu cette tablette, ou s’il lui manque le coin où
          figure la route, il n’y a rien pour vérifier et le test passe à DD 16. En cas d’erreur, le vaisseau se
          posera au mauvais endroit.
        </p>
      </BookSection>

      <BookSection title="Tout le monde à la même table">
        <p>
          Le soir, tous les alliés présents se réunissent dans la salle commune pour décider quoi faire contre
          le Numidium, et chacun a son idée. La <Pnj slug="legate-serena-aquilios">légate Serena</Pnj> veut
          envoyer la flotte de l’Empire attaquer Alinor, d’où le géant est parti. Si elle n’est pas une alliée
          du groupe, c’est l’officier chargé de la garde du bastion qui défend cette idée.
          Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> a écrit une longue lettre. Il demande de
          cacher à la population que le géant existe, de peur qu’elle ne se révolte. Irius veut envoyer le
          vaisseau sur Masser, pour mettre en marche la Clé du Treillis.
        </p>
        <p>« La lune, répète Serena. Vous me demandez d’envoyer mes meilleurs éléments sur la lune. »</p>
        <p>
          « Sur la grande, précise Irius. Masser. Pas sur Secunda, Secunda ne sert à rien, enfin, pas à nous. »
        </p>
        <p>« Et pendant que vous serez là-haut, qui empêchera ce géant d’arriver jusqu’ici ? »</p>
        <p>
          « Masser aussi. Il s’arrêtera chaque fois qu’elle se lèvera. Pendant trois semaines, jusqu’à la
          nouvelle lune. J’ai fait un tableau. » Il cherche le tableau et ne le trouve pas. « Votre flotte peut
          l’attaquer, madame, je ne dis pas le contraire. Mais la moitié du temps, il n’est pas là. Vos soldats
          tireront dans le vide. »
        </p>
        <p>
          « J’ai des villages entiers qui dorment dans les bois tellement ils ont peur. Il me faut une réponse
          que je puisse leur donner. »
        </p>
        <p>
          Elle se tourne alors vers les personnages. Demandez aux joueurs de défendre leur choix à voix haute,
          chacun leur tour. Pour la suite de la campagne, il faut aller sur Masser, et Irius a raison.
        </p>
        <p>
          Ils peuvent aussi décider qu’on attaquera Alinor pendant que le vaisseau se prépare, pour faire
          diversion. Beaucoup de soldats y mourront, et l’organiser prend du temps : l’horloge passe aussitôt à
          deux cases cochées, quel que soit le compte du moment. En échange, l’ennemi gardera ses navires et ses
          archers chez lui pour se défendre. Personne ne tirera sur le vaisseau le jour du départ, même si
          l’horloge est pleine. Notez cette décision, elle comptera aux scénarios 11 et 12.
        </p>
        <p>
          Vient ensuite une question plus délicate. Si le groupe trouve la Clé du Treillis, que faudra-t-il en
          faire, une fois le Numidium vaincu ? Une machine capable de changer l’histoire du monde intéresse tout
          le monde. Serena veut qu’on la détruise, car elle ne connaît personne à qui elle oserait la confier.
          La <Pnj slug="magister-calara-vorian">magistère Calara</Pnj>, du Synode, l’assemblée officielle des
          mages, tient à la conserver pour l’étudier.
          L’espionne <Pnj slug="whisper-agent-silene-noct">Silene</Pnj> demande que personne ne rapporte de
          plans permettant d’en construire une autre. Et <Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj>,
          l’envoyé des Elfes noirs, réclame autre chose, les restes du géant, pour les emporter dans son pays.
        </p>
        <p>
          Le groupe peut promettre à l’un d’eux ce qu’il demande, mentir, ou exiger de décider seul. Écrivez les
          mots exacts des joueurs. Au scénario 15, ils devront vraiment faire ce choix, et ces alliés se
          souviendront de ce qu’on leur avait dit.
        </p>
        <p>
          Il reste peut-être un vieux compte à régler. Au scénario 8, Vedran avait demandé une copie du journal
          dwemer. Si les personnages lui en ont donné une à laquelle il manquait des pages, il a fini par s’en
          apercevoir. Il demande, devant tout le monde, ce que disaient ces pages. Soit ils les lui donnent,
          soit il rappelle ses spécialistes du chantier, et vous cochez une case.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Supporter deux souvenirs de la même nuit',
            competence: 'Sang-froid',
            dd: 13,
            reussite: 'Le personnage garde la tête froide et remarque le premier que l’encre et le visage de Livia pâlissent tour à tour.',
            echec: 'Il subit -2 à tous ses jets, jusqu’à ce qu’un compagnon évoque avec lui un vieux souvenir dont ils ont tous les deux la même version.'
          },
          {
            situation: 'Remarquer les espions sur la route',
            competence: 'Perception',
            dd: 13,
            reussite: 'Le groupe les repère sans être vu et choisit ce qu’il fait d’eux.',
            echec: 'Cochez une case. Les espions suivent le groupe jusqu’au bout et Vaelor saura où est le bastion, sauf si l’on remplace leur message dans le tronc de la chapelle.'
          },
          {
            situation: 'Faire parler les témoins',
            competence: 'Discours ou Guérison',
            dd: 12,
            reussite: 'Le témoin se souvient que la lune rouge était levée quand le géant s’est arrêté.',
            echec: 'Il fond en larmes avant d’avoir parlé de la lune. Les joueurs devront deviner avec le récit des deux autres.'
          },
          {
            situation: 'Vérifier les notes des Mananautes',
            competence: 'Savoir (ciel et étoiles, Dwemers ou histoire)',
            dd: '14 (16 sans la route de la tablette)',
            reussite: 'La position est sûre : +2 au premier test de celui qui pilotera le vaisseau au scénario 12.',
            echec: 'Il y a une petite erreur que personne ne voit. Le vaisseau se posera loin du cratère où se trouve la machine, et le groupe commencera le scénario 13 avec une réserve d’air plus faible, 5 au lieu de 6.'
          },
          {
            situation: 'Mettre d’accord les alliés pendant le conseil',
            competence: 'Discours',
            dd: 14,
            reussite: 'Tous restent et acceptent que les personnages commandent le navire.',
            echec: 'L’un d’eux se retire avec ses ouvriers. Cochez une case, à moins que le groupe ne cède sur sa demande.'
          }
        ]}
      >
        <p>
          Après chaque passage du Numidium, tout le monde fait un test de Sang-froid. Un personnage qui le
          réussit peut aussitôt aider un compagnon qui l’a raté, comme l’explique le premier test.
        </p>
      </EnJeu>

      <Adversaires
        titre="Si l’on se bat contre Vaelor et ses espions"
        liste={[
          { nom: 'Agent Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques. Se retire dès qu’il est touché.' },
          { nom: 'Guetteur de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit dès qu’il est blessé à moitié. Porte toujours une fausse lettre de recommandation.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Deux soldats attendent Vaelor sur la route. Ils arrivent au troisième tour si le combat fait du bruit.' }
        ]}
      />
      <RuleBox title="Combattre le Numidium" label="Règle du scénario">
        <p>
          Il n’a pas de profil, parce qu’on ne peut pas le blesser. Quand un coup l’atteint, il n’est déjà plus
          à cet endroit. Un personnage qui s’approche de lui doit réussir un test de Sang-froid DD 15 à chaque
          tour. S’il le rate, il se met à vivre une autre version des événements que ses compagnons, qui ne le
          voient et ne l’entendent plus. Prévoyez toujours un moyen de s’en tirer. La lune rouge se lève et le
          géant s’arrête, on trouve un ravin où se jeter, ou bien un ami ramène l’égaré en l’appelant par son
          nom.
        </p>
      </RuleBox>

      <BookSection title="La lettre du soir">
        <p>
          La décision est prise, le groupe ira sur Masser. Irius est à la fois soulagé et terrifié. Il dresse la
          liste de ce qui manque encore au vaisseau. Il y a trois pièces à trouver, dans trois endroits
          différents, et ce sera le sujet du scénario suivant.
        </p>
        <p>
          Terminez la soirée par une lettre de menace de Vaelor : « Votre prochain voyage sera plus court que
          vous ne l’espérez. » La façon dont elle arrive dépend de ce qu’il sait.
        </p>
        <p>
          S’il a découvert où se trouve le bastion, on trouve l’enveloppe sur le bureau d’Irius, dans une pièce
          fermée à clé dont la serrure est intacte. Quelqu’un est donc entré jusque-là. Les personnages peuvent
          transporter une partie du chantier ailleurs pour lui échapper, ce qui coche une case. S’ils restent,
          ses espions noteront leurs départs, et au scénario 11 deux soldats de plus les attendront au Marais
          noir, l’une des trois destinations.
        </p>
        <p>
          S’il ne connaît pas le bastion, la lettre arrive par la poste, adressée à un faux nom que le groupe
          croyait sûr. Vaelor ne pourra pas surveiller les départs, et il n’y aura pas de soldats en plus.
        </p>
        <p>
          Dans les deux cas, son complice est arrivé sur le chantier. Décrivez, parmi les nouveaux employés de
          la semaine, un homme serviable qui s’arrête devant une caisse pour corriger une étiquette mal écrite,
          puis passez à autre chose. C’est Lucan Meroval, le saboteur du scénario 11, qui vient d’être embauché.
          Cette habitude de corriger les fautes est un indice pour les joueurs qui ont interrogé le greffier
          Tullus Adrio au scénario 8, puisque l’acheteur de ses listes faisait la même chose.
        </p>
        <p>
          Si le groupe a promis à chacun ce qu’il voulait entendre, tout le monde est ravi et le chantier avance
          très vite. Les ennuis viendront au scénario 15, quand il ne pourra pas tenir toutes ces promesses à la
          fois.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
