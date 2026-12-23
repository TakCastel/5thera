import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Lumière du Pylône' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont sur Masser, la grande lune rouge. Ils viennent d’ouvrir une porte ronde sous un observatoire abandonné, et derrière cette porte un puits descend jusqu’au Pylône d’Aetherius. C’est une machine très ancienne, qui commande les lunes. Elle peut arrêter le Numidium, le colosse de métal que le Thalmor, le parti qui gouverne les Hauts-Elfes, a lâché contre l’Empire. Pour la mettre en marche, le groupe possède la clé : le fragment d’éthérium, un petit cristal bleu trouvé au scénario 6 dans la ruine de l’Airain creux.
        </p>
        <p>
          L’archimage Vaelion Sul, qui a fait reconstruire le colosse, arrive derrière eux. Lui aussi a besoin du Pylône, et il n’a pas de clé. Il vient donc prendre la leur. Il essaiera d’abord de les convaincre, puis il se battra.
        </p>
        <p>
          Les joueurs doivent obtenir six réussites sur la machine. À chaque tour, chacun choisit entre la faire avancer et protéger ceux qui y travaillent, et tout le scénario repose sur ce choix. À la sixième réussite, le colosse se fige et le combat s’arrête, même si Vaelion est encore debout. Le groupe n’aura pourtant gagné qu’une nuit. Le colosse s’immobilise quand on voit Masser dans le ciel de Nirn, le monde des personnages, et le Pylône ne fait que renforcer cette prise. Le fragment, dans son encoche, donne à la machine une nuit de force. Au lever du jour, cette force sera épuisée, le soleil effacera la lune et le colosse repartira. Le scénario 15 racontera ce qu’il fait de cette nuit.
        </p>
      </BookSection>

      <BookSection title="L’archimage et ses soixante élèves">
        <p>
          Vous allez jouer <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> pendant toute la séance, et les joueurs ne l’ont encore jamais eu en face d’eux. Ils ont lu son nom au bas de l’ordre trouvé au scénario 1, celui qui demandait de faire taire tous les lecteurs du dossier volé. Ils ont entendu sa voix pendant la bataille d’Anvil, au scénario 9. Prenez le temps de comprendre ce qu’il veut.
        </p>
        <p>
          Vaelion est un Haut-Elfe qui enseignait la magie à Alinor, la capitale de son peuple. Il y a des années, pendant la Grande Guerre entre les Hauts-Elfes et l’Empire, on lui a demandé ses meilleurs élèves pour l’armée. Il en a choisi soixante lui-même. Cette armée a été écrasée sous les murs de la Cité impériale, la capitale de l’Empire, et quatre élèves seulement sont rentrés.
        </p>
        <p>
          Il a longtemps cherché qui était responsable. Il a accusé les généraux, puis l’Empire, puis Tiber Septim, l’homme qui avait fondé cet Empire des siècles plus tôt et soumis les Hauts-Elfes en lâchant sur eux le Numidium, le même colosse que Vaelion a reconstruit depuis. Il en a conclu que si l’Empire n’avait jamais existé, cette guerre n’aurait pas eu lieu et ses élèves seraient vivants.
        </p>
        <p>
          Il existe un moyen de changer cela. Les deux lunes obligent le monde à n’avoir qu’une seule histoire, un peu comme une corde retient un bateau au quai. C’est pour cela que la vue de Masser arrête le Numidium, qui n’existe que là où plusieurs histoires se mélangent. Or le Pylône commande les lunes. Celui qui commande le Pylône peut donc leur faire tenir une autre histoire. Vaelion veut celle où personne n’a fondé l’Empire. Il a reconstruit le Numidium, qu’il déteste, parce que chaque pas du colosse mélange plusieurs versions du monde et rend l’histoire plus facile à changer. Il l’a lancé vers la Cité impériale, et le colosse suit cet ordre pendant que son maître est sur la lune.
        </p>
        <p>
          Des villes ont été écrasées et il le sait. Il se dit qu’elles seront de nouveau debout dans l’autre histoire. Son erreur est de ne pas compter ceux qui n’y seront plus du tout, tous les gens qui sont nés ou se sont rencontrés parce que l’Empire a existé. Les joueurs peuvent la lui montrer.
        </p>
        <p>
          Il vient cette nuit parce qu’il n’a pas le choix de la date. La route de la lune ne s’ouvre que le soir où les deux lunes s’alignent. Il est donc parti le même soir que le groupe, quelques heures après lui. Cet alignement tombe juste avant une nouvelle lune, quand Masser s’efface et que le monde est le moins bien tenu, et il attendait une occasion pareille depuis onze ans. Quant à la clé, il l’a fait chercher à l’Airain creux, puis il a compris qu’elle était partie avec les personnages.
        </p>
        <RuleBox title="Les mots de cette séance" label="À lire avant de jouer">
          <p>
            Éveiller le Pylône, c’est le mettre en marche. Il faut pour cela six réussites, c’est-à-dire six tests réussis par le groupe, répartis en trois étapes que nous détaillons plus loin. Dessinez six cases sur une feuille et remplissez-les devant les joueurs.
          </p>
          <p>
            Un tour, c’est le temps qu’il faut à chaque personnage pour se déplacer et faire une action, comme dans n’importe quel combat. Les tours d’avance sont ceux que le groupe passe sur la machine avant l’arrivée de Vaelion, sans que personne ne l’attaque. Ils se jouent avant le combat, dont les tours se comptent ensuite à partir de 1.
          </p>
          <p>
            L’ancre d’un personnage est le lieu ou la personne que son joueur a choisi au scénario 12, quand le vaisseau quittait Nirn, leur monde, et que chacun cherchait des yeux quelque chose en bas. Le joueur l’a notée sur sa feuille. Quand la machine trouble l’esprit d’un personnage et lui donne un malus, il suffit qu’un compagnon prononce son ancre à voix haute pour que ce malus disparaisse, et cela ne coûte pas d’action. Si un joueur n’en a pas, demandez-lui maintenant à qui ou à quoi son personnage pense quand il veut rentrer chez lui.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Une course jusqu’au fond du puits">
        <p>
          Les personnages arrivent les premiers, mais l’ennemi est tout près. Avant la séance, reprenez vos notes des scénarios précédents et répondez à trois questions : combien de temps ils ont devant eux, si Vaelion connaissait la route, et qui est descendu avec eux.
        </p>

        <BookHeading>Les tours gagnés sur Vaelion</BookHeading>
        <p>
          Le groupe a toujours 1 tour d’avance au départ, puisqu’il est entré le premier. Il en gagne 1 s’il est descendu tout de suite au scénario 13, sans retourner au vaisseau pour dormir ou pour recharger sa lanterne d’air. Il en gagne 1 autre s’il a réussi à aligner les anneaux de la porte ronde, en haut du puits, parce qu’il peut alors la refermer au nez de l’ennemi.
        </p>
        <p>
          Il en gagne encore 1 s’il a dressé une barricade en haut du puits. Pour cela, il devait avoir pris Lucan Meroval, le saboteur du chantier, au scénario 11. Cet homme ou ses papiers avaient annoncé que l’archimage viendrait sur la lune, et le groupe avait emporté des câbles. Vaelion devra dégager ces câbles et les pierres entassées dessus avant de descendre. Tous ces tours s’ajoutent les uns aux autres.
        </p>
        <p>
          Retirez 1 tour si le glyphe est resté sur le vaisseau. C’est une marque magique qu’un officier des Daedra, les démons qui ont attaqué le navire, a pu graver sur une porte du navire, pendant la traversée du scénario 12. Elle brille de loin et Vaelion s’est guidé dessus. Le total va donc de 0 à 4, et il ne descend jamais plus bas. À 0, l’archimage descend dans le puits juste derrière les personnages, et la scène où il leur parle commence dès qu’ils ont découvert la salle.
        </p>

        <BookHeading>Un ennemi qui connaît la route</BookHeading>
        <p>
          Vaelion est préparé si, à un moment de la campagne, il a pu savoir exactement où se poser. Il y a trois façons d’en arriver là, et une seule suffit. Le groupe a pu ouvrir la porte de l’observatoire avec le fragment, au scénario 13, et l’archimage a vu cette lumière depuis le ciel. Le Thalmor a pu obtenir, au scénario 7, la tablette de l’Airain creux qui indique la route de Masser, ou une copie de cette tablette. Enfin, une espionne du Thalmor a pu la recopier au scénario 8, dans la cachette du groupe. S’il est préparé, tous les ennemis agiront avant les personnages au premier tour du combat. Sinon, il a dû chercher les traces du vaisseau dans la cendre et il n’a pas cet avantage.
        </p>
        <p>
          Regardez enfin si le Thalmor a emporté des plaques de verre de garde au scénario 11. Ce verre enchanté garde l’air et protège du Vide. Si l’Oiseau du soleil, le navire volant de Vaelion, en a reçu, il pourra rester plus longtemps au-dessus du cratère et tirera deux fois sur la salle au lieu d’une.
        </p>

        <RuleBox title="Les alliés dans la bataille" label="Règle">
          <p>
            Quatre alliés ont pu descendre dans le puits. Ne comptez que ceux qui sont encore en vie et que le groupe a emmenés au scénario 13. Chacun agit une seule fois, quand un joueur le lui demande, et se tient à l’abri le reste du temps. L’ennemi ne s’occupe pas d’eux.
          </p>
          <p>
            La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, qui dirige les mages du bord, offre une réussite pour accorder le fragment. L’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, qui a construit le vaisseau, en offre une pour pousser les anneaux de pierre. L’envoyé redoran <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un noble elfe noir qui sait se battre, occupe un garde jusqu’à la fin du combat. L’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> surveille les murs, et elle interviendra au deuxième tour du combat.
          </p>
          <p>
            Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est resté au vaisseau, mais on entend sa voix dans le fragment, qui vibre en même temps que la grosse pierre du navire. S’il est en vie, il rassure un personnage et lui donne +2 à un test de Sang-froid, une seule fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La descente entre les lames">
        <p>
          La séance commence en haut du puits, juste après l’ouverture de la porte ronde. De l’air circule de nouveau et l’on n’a plus besoin de lanterne. Les personnages ont devant eux un trou rond, large de dix mètres et profond de quarante. Trois paliers de pierre sont accrochés à la paroi, l’un au-dessous de l’autre. Comme on tombe lentement sur Masser, on descend en sautant de palier en palier. Du dernier, une arche donne directement dans la salle du Pylône.
        </p>
        <p>
          Entre le premier palier et le dernier, quatre grandes lames de pierre sortent de la paroi. Les bâtisseurs s’en servaient pour défendre le puits, et elles peuvent le balayer d’un bord à l’autre. D’habitude, elles sont immobiles. Elles tournent si le groupe s’est battu au scénario 13 contre les gardes morts du couloir, car ce combat a réveillé les défenses. Chaque personnage doit alors réussir un test d’Athlétisme DD 14 pour passer, ou il encaisse 1d10 dégâts.
        </p>
        <p>
          Un volant de pierre, sur le premier palier, commande les lames. On peut l’actionner avant de descendre, avec un test de Crochetage DD 15. S’il est raté de 5 points ou plus, le personnage reçoit un coup de manivelle, 1d6 dégâts, et rien ne change. Arrêter les lames permet à tout le monde de descendre et de remonter sans danger.
        </p>
        <p>
          Les joueurs peuvent aussi vouloir les faire tourner contre l’ennemi. Le groupe descend d’abord, puis le personnage resté au volant met les lames en marche et passe le dernier, avec le test d’Athlétisme. Si elles tournent quand Vaelion arrive, il perd l’un de ses gardes dans le puits et il entrera avec un soldat de moins. En échange, il faudra repasser entre elles pour ressortir. Annoncez ce prix avant que les joueurs choisissent.
        </p>
        <p>
          Sur l’arche du dernier palier, une phrase est gravée : « Ici, ce que vous dites est entendu. » Expliquez-la aux joueurs dès qu’ils la lisent. Quand quelqu’un ment dans la salle, la lumière de la machine pâlit un instant et tout le monde le voit. Cette règle comptera pendant la discussion avec Vaelion, puis au scénario 15.
        </p>
      </BookSection>

      <BookSection title="La machine qui commande les lunes">
        <p>
          Le groupe franchit l’arche et découvre enfin la machine pour laquelle il a traversé le ciel. Lisez ce texte, puis montrez le plan aux joueurs.
        </p>
        <ALire>
          <p>
            Vous entrez dans une salle ronde dont vous ne voyez pas le plafond. Une colonne se dresse au milieu, plus large qu’une tour de garde. Elle est faite d’un cristal pâle et d’un métal que vous ne connaissez pas, si bien mêlés qu’on ne trouve pas la limite entre les deux. Trois grands anneaux de pierre l’entourent et flottent à hauteur d’épaule, sans rien pour les tenir. De fins rayons dorés partent de la colonne et vont toucher les murs, où des dessins de lunes s’allument puis s’éteignent.
          </p>
          <p>
            Un siège est taillé au pied de la colonne et ses accoudoirs sont usés. Un bout d’étoffe tombe en poussière sur le dossier. Quelqu’un a gravé autour des petits traits par paquets de sept, et il y en a tellement qu’ils continuent sur le sol. Pendant que vous les regardez, une lueur blanche sort de la colonne et passe doucement sur vos visages, l’un après l’autre. Elle s’éteint, et la machine se met à bourdonner.
          </p>
        </ALire>
        <p>
          Le siège est celui de Jazhira, une pilote du peuple des Khajiits, les hommes-félins, dont le groupe a pu rencontrer le fantôme au scénario 13. Elle y a passé la fin de sa vie pour garder la machine éveillée, et elle comptait les semaines. S’y asseoir ne fait rien tant que la machine dort. Le fragment suffit à la faire marcher une nuit, mais il lui faudra ensuite une personne assise. Ce siège comptera donc au scénario 15, quand le groupe cherchera comment retenir le colosse après l’aube.
        </p>
        <p>
          Aidez ensuite les joueurs à comprendre la salle, sans leur demander de test. Elle mesure une trentaine de mètres de large et l’arche, au sud, en est la seule entrée. On fait tourner les anneaux en les poussant à l’épaule, et les dessins sur les murs montrent jusqu’où il faut les amener. À l’est de la colonne, il y a une encoche de la taille d’un pouce. Le fragment vibre de plus en plus fort quand on l’en approche, parce que c’est sa serrure. Rien n’abrite cet endroit, et celui qui y travaille fera une cible facile.
        </p>
        <p>
          Prévenez-les enfin que les rayons dorés brûlent. On passe dessous sans danger en se baissant, mais celui qu’on pousse dedans subit 1d10 dégâts, sans que son armure compte. Ces rayons sortent de six lentilles de cristal fixées sur la colonne. En brisant une lentille à distance ou au contact, avec un test d’attaque DD 15, on fait dévier son rayon sur un ennemi de son choix, qui subit ces 1d10 dégâts. Chaque lentille ne sert qu’une fois.
        </p>
        <RuleBox title="Éveiller le Pylône" label="Règle">
          <p>
            L’éveil se fait en trois étapes, et chacune demande deux réussites à DD 15.
          </p>
          <p>
            La première étape est celle des anneaux. On les pousse jusqu’à la bonne position avec Athlétisme ou Crochetage. La deuxième est celle du fragment. On le pose dans l’encoche et on l’accorde comme une corde d’instrument, avec Altération ou avec Savoir, si l’on connaît le ciel ou les Dwemers, le peuple d’ingénieurs disparu qui a bâti l’Airain creux. Ces deux étapes se font dans l’ordre que l’on veut, ou en même temps.
          </p>
          <p>
            La troisième est celle de l’esprit, et elle ne s’ouvre qu’après les deux autres. Quelqu’un pose la main sur la colonne et garde en tête l’image d’un seul monde, le sien, avec un test de Sang-froid. C’est à ce moment que la machine apprend quelle histoire elle doit retenir.
          </p>
          <p>
            Chaque test prend toute l’action du personnage. Plusieurs peuvent essayer dans le même tour, mais la machine n’accepte qu’une réussite par tour, étapes confondues. Les réussites offertes par Calara, par Helvion ou par le tissu d’un garde, dont nous parlerons pendant le combat, s’ajoutent à celle du tour. Elles remplissent leur case tout de suite et l’ennemi ne peut pas les faire perdre.
          </p>
          <p>
            Si le test est raté de 1 à 4 points, il compte quand même comme une réussite, et le personnage le paie de 1d6 dégâts ou d’un objet perdu. Exceptionnellement, cela vaut aussi pour le Sang-froid de la troisième étape. S’il est raté de 5 points ou plus, il n’y a pas de réussite et la machine se défend, comme l’indique la partie « En jeu ». Les cases déjà remplies ne se vident jamais.
          </p>
          <p>
            Dès que les deux premières étapes sont finies, le Pylône se met à chanter si fort qu’on l’entend jusqu’à la surface. Si Vaelion n’est pas encore là, il fait sauter d’un seul sort tout ce qui barrait le puits et il entre aussitôt, même s’il restait des tours d’avance. S’il est déjà en train de parler avec le groupe, il finit sa phrase et la conversation continue. La troisième étape se jouera donc toujours sous ses yeux.
          </p>
        </RuleBox>

        <BookHeading>Au travail avant l’orage</BookHeading>
        <p>
          Jouez maintenant les tours d’avance, un par un. Demandez à chaque joueur ce que fait son personnage. Un ou deux travaillent sur la machine, et les autres peuvent les aider, ce qui donne +2 à un test, ou choisir où ils se placeront quand l’ennemi viendra. À la fin de chaque tour, remplissez une case si quelqu’un a réussi, puis décrivez un bruit dans le puits, qui se rapproche.
        </p>
        <p>
          C’est aussi le moment de rappeler les avantages gagnés plus tôt. Celui que la table a choisi après la mesure de l’observatoire, au scénario 13, a +2 à un test pour accorder le fragment. Celui qui a dit la vérité au greffier fantôme de la bibliothèque, au scénario 11, a +2 à un test de Sang-froid. Jazhira a peut-être montré un geste qui calme l’esprit, au scénario 13, et ce geste permet de relancer un test de Sang-froid raté. Livia, la courrière que le groupe a pu sauver au scénario 10 en gardant son souvenir plutôt que celui de sa mort, en permet une autre. Sur un même test, on utilise au plus un de ces +2 et une relance. L’aide d’un compagnon s’y ajoute normalement.
        </p>
        <p>
          Le groupe doit avoir le fragment. S’il l’a laissé au vaisseau malgré les conseils d’Irius, Corvus, le plus jeune des mages du bord, arrive essoufflé avec le coffret dans les bras. Retirez alors un tour d’avance, puis renvoyez le garçon à l’abri dans l’observatoire.
        </p>
      </BookSection>

      <BookSection title="Face à face avec Vaelion Sul">
        <p>
          L’archimage arrive quand les tours d’avance sont écoulés, ou plus tôt si le Pylône s’est mis à chanter. Il pourrait attaquer tout de suite. Il préfère parler, parce qu’il est épuisé d’avoir porté son navire par sa seule magie et parce qu’il croit sincèrement avoir raison. Il a aussi un calcul en tête. Tant que les personnages poussent les anneaux ou accordent le fragment, ils préparent la machine pour lui. Il ne craint qu’une chose, la troisième étape, puisque celui qui pose la main sur la colonne décide de l’histoire que les lunes vont garder.
        </p>
        <p>
          On entend des pas dans le puits, puis Vaelion Sul passe sous l’arche avec trois gardes. Il est très grand et mince, avec des cheveux blancs attachés dans le cou et les joues creuses d’un homme qui dort mal. Sa robe ivoire est cousue de protections contre le froid du Vide, l’espace noir qui sépare Nirn des lunes, et l’ourlet en est gris de cendre. Il s’arrête, il lève les yeux vers la colonne, et pendant un moment il oublie qu’il n’est pas seul.
        </p>
        <p>
          Si la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> a survécu au scénario 11 et qu’elle n’a pas été faite prisonnière, elle remplace l’un des trois gardes. Les joueurs la reconnaissent aussitôt. C’est l’officière qui a attaqué Fort Brisegrès la nuit de leur évasion, et ils l’ont retrouvée dans le Marais noir, où elle cherchait du verre pour ce voyage. Vaelion est le seul de ses chefs à lui avoir gardé une place.
        </p>
        <p>
          « J’étudie ce lieu depuis onze ans, dit l’archimage. Je ne pensais pas qu’il serait si beau. » Il lève une main pour que ses gardes n’avancent pas, puis il aperçoit le fragment. « C’est la clé que je cherchais. Vous me l’avez prise, et vous me l’avez apportée jusqu’ici. Je vous assure que je ne l’avais pas prévu. Est-ce que vous voulez bien m’écouter avant qu’on fasse une bêtise ? »
        </p>

        <BookHeading>Le rêve de l’archimage</BookHeading>
        <p>
          Jouez cette scène comme un vrai débat. Commencez par lui faire dire clairement ce qu’il veut, pour que toute la table le sache. « Cette machine peut choisir l’histoire du monde. Je vais choisir celle où Tiber Septim n’a jamais fondé l’Empire. Il n’y aura pas eu de guerre. Mes élèves seront en vie, et beaucoup de gens que vous avez perdus aussi. »
        </p>
        <p>
          Laissez ensuite parler les joueurs. Vaelion écoute et reconnaît un bon argument quand il en entend un. Si on lui reproche les villes que le Numidium a écrasées, il ne nie pas. « Oui, et beaucoup de villages. Je connais leurs noms. Si vous me laissez faire, ils seront debout avant la fin de la nuit, et leurs habitants seront chez eux. Tous, même ceux qu’on n’a pas retrouvés. »
        </p>
        <p>
          Si on lui demande de quel droit il décide pour tout le monde, il pose une question à son tour. « Vous avez sûrement perdu quelqu’un à cause de cette guerre ou de la précédente. Si l’on vous donnait le moyen de le retrouver, est-ce que vous iriez demander la permission ? »
        </p>
        <p>
          Un joueur pensera peut-être aux enfants nés depuis, et aux couples qui ne se seraient jamais rencontrés sans l’Empire. C’est le point faible du projet, et Vaelion met du temps à répondre. « J’y ai pensé, finit-il par dire. Ces gens-là ne mourront pas et ils ne souffriront pas, puisqu’ils n’auront jamais existé. »
        </p>
        <p>« Vous vous entendez parler ? » demande Calara, la magistère, si elle est descendue avec le groupe.</p>
        <p>« Oui, magistère. J’ai eu soixante élèves, et eux ont souffert. »</p>
        <p>
          En temps de jeu, cette conversation dure un tour. Pendant qu’un personnage parle, les autres peuvent continuer à travailler sur les anneaux et sur le fragment, et une réussite remplit sa case comme pendant les tours d’avance. Vaelion le voit très bien et les laisse faire, pour la raison que vous connaissez. Pour le retenir un deuxième tour, celui qui lui parle doit réussir un test de Discours DD 16. Donnez-lui +2 s’il a parlé des gens qui n’existeraient plus.
        </p>

        <BookHeading>La vie qu’on vous a volée</BookHeading>
        <p>
          Avant la fin de la discussion, Vaelion fait une offre à l’un des personnages. Si un joueur vous a décrit une vision au scénario 13, dans la serre où les cristaux de sucrelune font rêver, adressez-vous à lui et reprenez sa description mot pour mot. C’était la vie qu’il aurait eue si on ne l’avait jamais arrêté. Sinon, choisissez le personnage dont vous connaissez le mieux le passé et servez-vous de la raison qui l’avait conduit en prison au scénario 1.
        </p>
        <p>
          « Il existe une histoire où personne n’est jamais venu vous arrêter, lui dit Vaelion. Vous habitez toujours la même maison, vous y avez vieilli, et vous ne savez pas qui je suis. Je peux choisir celle-là. Il suffit que vous me laissiez la clé et que vous vous écartiez. »
        </p>
        <p>
          La lumière ne pâlit pas, ce qui prouve à toute la table qu’il dit la vérité. Attendez la réponse de ce joueur avant d’enchaîner, même si les autres ont déjà la leur. S’il refuse, le débat reprend jusqu’à la fin du tour de conversation, puis le combat commence. S’il est tenté alors que les autres refusent, laissez les joueurs en parler entre eux sans lancer de dé. Vaelion a besoin que tout le groupe s’écarte, donc le combat aura lieu quand même, et c’est au joueur de dire si son personnage y prend part. Si tout le groupe accepte, passez à « Le matin d’un autre monde », plus loin dans cette page.
        </p>

        <BookHeading>Le doute de Larethil</BookHeading>
        <p>
          Cette scène n’existe que si Larethil est dans la salle. Un joueur peut essayer de la détacher de son maître en lui demandant si elle existera encore dans ce nouveau monde. Elle est née bien après la fondation de l’Empire, et rien ne dit qu’elle serait née sans lui. Elle n’a jamais osé poser la question. Elle se tourne vers Vaelion pour qu’il réponde à sa place.
        </p>
        <p>
          « Bien sûr », dit-il, et toute la lumière de la salle pâlit. Il vient de mentir, et Larethil l’a vu aussi bien que les personnages.
        </p>
        <p>« Et mes sœurs ? » demande-t-elle. Elle en a deux, à Alinor, qui vivent de sa solde.</p>
        <p>
          Cette fois, Vaelion se tait. Un personnage peut alors utiliser son action pour la convaincre de partir, avec un test de Discours DD 15. S’il réussit, elle rengaine son épée et remonte attendre dans l’observatoire. Vaelion se battra avec un soldat de moins, et elle demandera au scénario 15 qu’on la ramène sur Nirn. Si le test est raté de 5 points ou plus, elle reste auprès de l’homme à qui elle doit toute sa carrière, et c’est elle qui frappera la première. Si personne ne pense à lui parler pendant la discussion, on peut encore lui poser la question au milieu du combat.
        </p>

        <BookHeading>Les armes à la main</BookHeading>
        <p>
          La discussion s’arrête à la fin du tour de conversation, ou à la fin du deuxième si un personnage a réussi à retenir Vaelion. Vaelion a compris que le groupe ne lui laissera pas la dernière étape. « Je regrette, dit-il. J’aurais aimé que vous veniez me voir il y a trente ans, dans ma classe. Écartez-vous de cette colonne. » Il fait signe à ses gardes et le combat commence.
        </p>
        <p>
          Il commence plus tôt si un personnage pose la main sur la colonne pour la troisième étape. Vaelion cesse aussitôt de parler et attaque. Il commence aussi plus tôt si les joueurs préfèrent frapper sans discuter. Vaelion s’y attend et on ne peut pas le surprendre, donc ils n’y gagnent que le choix de leur première cible.
        </p>
      </BookSection>

      <BookSection title="Bataille au pied de la colonne">
        <p>
          À partir d’ici, Vaelion veut chasser les personnages de la machine et garder le fragment pour finir l’éveil à sa façon. Le groupe doit donc faire deux choses à la fois : remplir les cases qui restent et empêcher l’ennemi d’approcher. Dites-le aux joueurs avec ces mots, pour qu’ils se répartissent les rôles avant de lancer les dés.
        </p>
        <p>
          Préparez la table avant le premier tour. Posez le plan au milieu, avec Vaelion et ses gardes devant l’arche, au sud. Demandez à chaque joueur où se tient son personnage. Mettez à la vue de tous la feuille aux six cases, dont certaines sont déjà remplies, ainsi que la Coque du vaisseau, c’est-à-dire ses points de résistance. Prenez enfin un dé à six faces pour compter les tours, car un portail ennemi s’ouvrira au deuxième et le navire de Vaelion tirera au quatrième. Le premier tour du combat porte le numéro 1, même si le groupe a déjà travaillé sur la machine avant. Si les six cases sont remplies plus vite que prévu, ces événements n’ont pas lieu, et c’est la récompense d’un groupe qui s’est bien organisé.
        </p>
        <p>
          Chaque joueur teste ensuite Perception DD 12, comme au début de tout combat. Ceux qui réussissent agiront avant l’ennemi à chaque tour, et les autres après lui. Si Vaelion est préparé, l’ennemi passe avant tout le monde, au premier tour seulement.
        </p>

        <RuleBox title="Un tour de bataille pas à pas" label="Règle">
          <p>
            Commencez par annoncer le numéro du tour et ce que l’ennemi a l’air de préparer. Les joueurs les plus rapides agissent alors dans l’ordre qu’ils veulent. Chacun se déplace, puis il choisit une action. Il peut travailler sur la machine, attaquer, soigner un compagnon ou l’aider, ce qui donne +2 à son test. Demander à un allié d’intervenir ne lui coûte pas d’action. Quand quelqu’un réussit un test sur la machine, posez un jeton à côté de la prochaine case, sans la remplir.
          </p>
          <p>
            C’est ensuite à l’ennemi. Vaelion attaque, puis ses gardes, puis l’événement du tour se produit s’il y en a un. Les joueurs se défendent comme d’habitude, contre l’Attaque de celui qui les vise.
          </p>
          <p>
            Un personnage peut couvrir celui qui travaille s’il a terminé son déplacement à côté de lui. Une fois par tour, il se défend à sa place et prend les dégâts s’il échoue. Cela ne lui coûte pas d’action.
          </p>
          <p>
            Si celui qui travaille est blessé malgré tout, il teste Athlétisme DD 13 pour rester accroché. S’il rate, même d’un point, il lâche prise et vous retirez le jeton. Vous le retirez aussi, sans test, s’il tombe à 0 de Santé. Les dégâts qu’il a subis comme prix de sa réussite ne l’obligent pas à faire ce test, puisque seuls les coups de l’ennemi peuvent l’arracher à la machine.
          </p>
          <p>
            Les joueurs les plus lents agissent en dernier. Comme l’ennemi a déjà frappé, personne ne peut plus interrompre leur travail pendant ce tour. Ils peuvent donc rattraper une réussite que l’on vient de perdre.
          </p>
          <p>
            Terminez le tour en regardant le jeton. S’il est toujours là, remplissez la case. Dites combien il en reste, puis passez au tour suivant. Si c’était la sixième, le combat est fini et vous passez à « Le souvenir qui retient le monde ».
          </p>
        </RuleBox>

        <BookHeading>La colère d’un professeur</BookHeading>
        <p>
          Vaelion attaque deux fois par tour, avec des éclairs de magie qui portent dans toute la salle. Sa première attaque vise celui qui touche à la machine, ou celui qui y a touché au tour précédent si personne n’y est encore. Il dirige la seconde vers quelqu’un d’autre. Il reste d’abord près de l’arche et laisse ses gardes avancer. Si on le pousse dans un rayon, il perd son tour suivant la première fois. Il s’en méfie ensuite, et une nouvelle poussée le brûle sans lui faire perdre de tour. Il ne vise jamais la colonne, dont il a besoin. Il n’essaie pas non plus de faire la dernière étape lui-même pendant le combat, car elle demande de penser à une seule chose, et c’est impossible quand on se bat.
        </p>

        <BookHeading>Trois gardes loin de chez eux</BookHeading>
        <p>
          Les gardes sont des soldats du Thalmor que Vaelion a presque tous instruits. Ils ont suivi leur ancien professeur jusque sur la lune et ils ont aussi peur que les personnages. L’un d’eux va droit vers la machine pour en éloigner celui qui y travaille. Les autres se battent contre ceux qui le protègent. La justicière Larethil, si elle est restée, frappe deux fois et cherche le personnage le plus dangereux.
        </p>
        <p>
          Chacun de ces gardes porte, sans que personne le sache, une partie de ce qui manque au groupe. Vaelion a retrouvé dans de vieux livres un motif, c’est-à-dire une suite de signes qui montre les bons gestes pour éveiller le Pylône. Il l’a découpé et en a fait coudre un morceau dans la manche de chaque garde, afin que ses soldats puissent finir le travail s’il mourait.
        </p>
        <p>
          Quand le premier garde tombe, sa manche se déchire et laisse voir le tissu couvert de signes. Décrivez-le sans attendre qu’on le demande. Un personnage peut passer son action à le ramasser et à le lire, et il remplit aussitôt une case pour les anneaux ou pour le fragment, au choix. Si ces deux étapes sont déjà finies, le tissu donne +2 au prochain test de l’esprit. Les joueurs comprendront que les autres gardes en portent un aussi, et chaque morceau donne le même avantage. On peut aussi le demander à un garde qui a baissé son arme. Il le donne sans discuter, et celui qui le lit y passe son action. Larethil n’en a pas.
        </p>

        <BookHeading>Un tour joué à votre table</BookHeading>
        <p>
          Voici comment se passe un premier tour. Nadia joue Iszara, une guerrière au bouclier. Bastien joue Dro’zhan, un archer khajiit. Chloé joue Oriane, une mage sans armure. Leurs tours d’avance leur ont permis de finir les anneaux et de commencer à accorder le fragment, donc trois cases sur six sont remplies. Ils ont Vedran avec eux, et l’elfe noir retient déjà l’un des trois gardes. Nadia et Chloé ont réussi leur test de Perception, tandis que Bastien a raté le sien. Vaelion n’est pas préparé.
        </p>
        <p>
          « Tour 1, annonce le MJ. Vaelion regarde l’encoche, et deux gardes courent vers vous. » Chloé commence. Oriane accorde le fragment avec Altération. Elle ne lance pas de sort, donc elle ne dépense pas de Magie. Elle fait 5 au dé, plus 8, soit 13 contre un DD de 15. Il lui manque 2 points, donc c’est une réussite avec un prix, et la vibration lui coûte 3 points de Santé. Le MJ pose un jeton à côté de la quatrième case. Nadia place ensuite Iszara à côté de la mage pour la couvrir et frappe le garde le plus proche. Elle fait 10, plus 9, soit 19 contre une Garde de 12. Elle lance 6 dégâts et il lui reste 6 points de Santé.
        </p>
        <p>
          C’est à l’ennemi. Vaelion lance un éclair sur Oriane. « Je suis à côté d’elle, je me mets devant ! » dit Nadia. Elle fait 9, plus 8 en Défense et 1 pour le bouclier, soit 18 contre une Attaque de 16, et l’éclair glisse sur l’acier. La seconde attaque vise Dro’zhan. Bastien fait 6, plus 7 en Athlétisme, soit 13 contre une Attaque de 16. Il est touché, et l’éclair lui prend 5 points de Santé. Le garde blessé frappe Iszara, qui pare. Mais l’autre atteint Oriane, qu’Iszara ne peut plus couvrir puisqu’elle l’a déjà fait ce tour-ci. Chloé rate sa défense et perd 4 points de Santé. Elle teste alors Athlétisme DD 13 pour rester accrochée, fait 12, plus 2, soit 14. Le jeton reste sur la table.
        </p>
        <p>
          Bastien joue le dernier. Il tire sur le garde blessé, fait 11, plus 9, soit 20, et lance 7 dégâts. L’homme s’écroule et sa manche se déchire sur un tissu couvert de signes. Le tour est fini, alors le MJ remplit la quatrième case. Le fragment est accordé et le Pylône se met à chanter. « Il en reste deux, dit-il, et maintenant quelqu’un doit poser la main sur la colonne. » Au tour suivant, un joueur pourra ramasser le tissu pour gagner +2 à ce test. Le MJ se prépare de son côté, car la cinquième case changera la conduite de Vaelion, comme vous le verrez avec l’appel des élèves morts.
        </p>

        <BookHeading>Le portail de givre</BookHeading>
        <p>
          Au deuxième tour, après les attaques de l’ennemi, des renforts essaient d’entrer. Quelques mages sont restés à bord de l’Oiseau du soleil, qui flotte au-dessus du cratère. L’archimage voulait les ménager, parce qu’ils l’aident à porter le navire. Puisque le groupe résiste, il les appelle, et ils ouvrent un portail magique contre le mur nord, derrière la colonne, pour faire passer un soldat. L’air se met à trembler à cet endroit et du givre couvre la pierre.
        </p>
        <p>
          Silene Noct, l’espionne, comprend la première si elle est dans la salle. Elle a suivi Vaelion pendant trois mois, autrefois, et elle l’a déjà vu utiliser ce moyen. Elle sait que des soldats de plus suffiraient à tout perdre. « Il fait venir du monde ! crie-t-elle. Restez sur la machine, je le ferme ! » Elle court au mur et attrape le bord du passage à mains nues.
        </p>
        <p>
          Dites aux joueurs qu’elle n’y arrivera pas seule sans y laisser la vie. Un personnage a jusqu’à la prochaine action de l’ennemi pour l’aider, avec un test d’Athlétisme, d’Altération ou de Conjuration DD 15. Les joueurs les plus lents peuvent donc essayer à la fin de ce deuxième tour, et les plus rapides au début du troisième. S’il réussit, le portail se ferme et Silene en revient couverte de givre, en claquant des dents et en jurant comme un docker. S’il échoue de 5 points ou plus, un autre peut essayer tant qu’il reste du temps. Si personne ne l’aide à temps, elle ferme quand même le portail, mais il se referme sur elle et elle meurt.
        </p>
        <p>
          Si Silene n’est pas là, c’est à un personnage de fermer le portail avec le même test et dans le même délai. S’il n’y parvient pas, un garde de plus rejoint l’ennemi au troisième tour, puis le passage s’éteint. Ce soldat n’a pas de tissu dans sa manche. Si le Pylône s’éveille avant ce moment, le portail disparaît tout seul et Silene est sauve.
        </p>

        <BookHeading>Sous le feu de l’Oiseau du soleil</BookHeading>
        <p>
          Au quatrième tour, le navire de Vaelion attaque lui-même. Ses mages voient la lumière du Pylône monter du cratère, et leur maître leur a laissé un ordre. Si la machine répond à quelqu’un d’autre que lui, ils doivent faire tomber le plafond sur la salle, même s’il s’y trouve. La colonne a résisté pendant des millénaires et n’en souffrira pas.
        </p>
        <p>
          Au début du tour, une voix sort du fragment. C’est celle de la personne qui tient la barre de l’Espoir de Cyrodiil, le vaisseau du groupe. Prenez Irius s’il est en vie, ou Aude, l’une des jeunes mages du bord. « Leur navire descend sur vous, il va tirer ! Je peux nous mettre en travers, mais il faut me le dire maintenant ! » On entend courir l’équipage derrière elle. Ils savent ce qu’ils risquent, et ils attendent la réponse des personnages.
        </p>
        <p>
          Si les joueurs acceptent, leur vaisseau reçoit le tir à leur place et perd 2 points de Coque. La Coque mesure la solidité du navire, et il faut qu’il en garde au moins 2 points pour rentrer sur Nirn. Rappelez cette limite aux joueurs, avec le chiffre actuel, avant qu’ils répondent. S’ils refusent, l’Oiseau du soleil tire après les attaques de l’ennemi et une partie du plafond s’effondre. Chaque personnage réussit un test d’Athlétisme DD 15 ou subit 1d10 dégâts. Il arrive la même chose si leur vaisseau s’est écrasé à l’atterrissage, avec 0 ou 1 de Coque, puisqu’il ne peut plus décoller. La voix les prévient seulement de se mettre à l’abri.
        </p>
        <p>
          Si le Thalmor a obtenu du verre de garde au scénario 11, le navire ennemi revient au sixième tour et la même question se pose une seconde fois.
        </p>
        <RuleBox title="Un second colosse dans le ciel" label="Option, invention de campagne">
          <p>
            Si votre table aime les textes les plus étranges de l’univers, une masse de laiton peut surgir au quatrième tour et percuter l’Oiseau du soleil avant qu’il tire. C’est Akulakhan, un second colosse resté inachevé en Morrowind, relevé et piloté par le Nérévarine, le héros légendaire de cette province. Depuis la salle, on sent seulement un choc énorme dans la pierre, et le tir ne vient jamais. Dans les jeux, le Nérévarine a mis fin au projet Akulakhan. Son rôle de pilote vient d’un texte apocryphe, <em>Landfall: Day One</em>. Sans cette option, jouez la scène telle qu’elle est racontée plus haut.
          </p>
        </RuleBox>

        <BookHeading>L’appel des élèves morts</BookHeading>
        <p>
          Vaelion change de comportement quand il ne lui reste que 24 de Santé ou moins, ou quand la cinquième case est remplie. Prenez ce qui arrive en premier. Il comprend qu’il peut échouer, et avec lui la seule chance de revoir ses élèves. Il cesse de se protéger et ne parle plus aux personnages. Il appelle ses morts par leurs prénoms, comme un professeur qui fait l’appel, et il marche vers le fragment pour l’arracher. Sa Garde tombe à 13 et son Attaque monte à 18.
        </p>
        <p>
          Les gardes encore debout cessent alors de se battre, et Larethil fait comme eux si elle est là. Ils entendent les noms de leurs anciens camarades, ils regardent leur maître, et ils ont de la peine pour lui.
        </p>
        <p>
          À chaque tour, Vaelion garde sa première attaque, toujours dirigée contre celui qui touche à la machine, et remplace la seconde par une tentative pour prendre le fragment. Si un personnage se tient près de l’encoche, ou s’il porte encore le fragment sur lui, il teste Combat au contact, Défense ou Athlétisme contre l’Attaque de Vaelion, qui est de 18. S’il réussit, il le repousse. S’il rate, ou si personne ne garde l’encoche, Vaelion s’empare du cristal.
        </p>
        <p>
          Prévenez alors les joueurs qu’ils ont un tour pour réagir. La machine garde son élan pendant ce temps et l’on peut encore marquer une réussite. Pour reprendre le fragment, on dépense une action et l’on teste Combat au contact, Athlétisme ou Vol à la tire contre la Garde de Vaelion, qui est de 13. Celui qui réussit le remet dans l’encoche dans le même mouvement. Si Vaelion le tient encore quand revient son tour, l’éveil s’arrête, et personne ne peut plus marquer de réussite tant qu’on ne le lui a pas repris. Ses gardes croient de nouveau à la victoire et ils reprennent le combat, en agissant désormais avant tous les personnages.
        </p>
      </BookSection>

      <BookSection title="Le souvenir qui retient le monde">
        <p>
          La troisième étape décide de l’histoire que les lunes vont garder. Celui qui pose la main sur la colonne doit penser très fort au vrai monde, celui qu’il connaît, avec ses défauts. Avant chaque test de Sang-froid, demandez au joueur un détail de Nirn que son personnage a vu pendant la campagne. Demandez-en un aussi à un compagnon, même s’il est en train de se battre, parce que la colonne entend ce qu’on dit autour d’elle.
        </p>
        <p>
          Si les joueurs hésitent, rappelez-leur Puits-Maigre, le village de Lenclume où ils se sont réfugiés après l’évasion, avec l’auberge de Mara-Lys et la forge de Hadring. Ils peuvent aussi penser au port d’Anvil un matin de marché, ou à leur ancre. C’est leur réponse à Vaelion : ils tiennent à ce monde-ci, même abîmé.
        </p>
        <p>
          Quand la sixième case est remplie, arrêtez le combat au milieu des coups. Les personnages à terre n’ont plus de test à faire, puisque leurs compagnons ont maintenant le temps de les soigner. Lisez ensuite ce texte, qui montre aux joueurs ce que leur réussite vient de changer sur Nirn.
        </p>
        <ALire>
          <p>
            Le chant de la colonne devient une seule note, très claire, et vous la sentez jusque dans vos dents. Les rayons s’immobilisent tous ensemble. Au-dessus des anneaux, une image de Nirn apparaît, grande comme la salle. Il fait nuit sur Cyrodiil, et vous reconnaissez pourtant le fleuve et les montagnes.
          </p>
          <p>
            Vous cherchez le colosse et vous le trouvez dans la plaine. Il s’est arrêté au milieu d’un pas. Son pied est levé au-dessus d’un village, plus large que la place et toutes les maisons autour. Des gens courent dans les rues avec des lanternes. L’un d’eux ralentit. Il se retourne et il lève sa lumière vers la masse de métal qui ne descend plus. Les autres s’arrêtent à leur tour, et ils restent là, à regarder en l’air.
          </p>
        </ALire>

        <BookHeading>Les dernières forces de Vaelion</BookHeading>
        <p>
          Si Vaelion est encore debout, il voit la même image que les personnages et il sait qu’il a perdu. La machine a éteint les protections de sa robe, donc sa Garde est maintenant de 12. Ses gardes baissent leurs armes. Lui refuse de se rendre. Il n’attaque plus personne, mais il marche vers la colonne pour y poser la main et tout recommencer.
        </p>
        <p>
          Demandez au joueur le plus proche ce qu’il fait. Il peut le retenir, lui parler ou le frapper, et cela suffit, sans test. L’archimage tombe à genoux, à bout de forces. S’il avait déjà été mis à 0 de Santé pendant le combat, il est couché au pied de la colonne et respire encore, même si le dernier coup semblait mortel. Dans les deux cas, le groupe décide s’il l’achève, s’il le soigne ou s’il le laisse là.
        </p>
        <p>
          Il parle à celui qui s’approche, parce qu’il ne veut pas mourir sans l’avoir dit à quelqu’un. « Parmi mes soixante élèves, il y avait une fille, Ilmiril, murmure-t-il. Elle ne voulait pas partir à la guerre. Elle est venue me le dire dans mon bureau, et je l’ai laissée sur la liste. » Elle n’est pas revenue. S’il survit, il proposera au scénario 15 de s’asseoir lui-même dans le siège du Pylône.
        </p>

        <BookHeading>Un maître vaincu trop tôt</BookHeading>
        <p>
          Les joueurs peuvent mettre Vaelion à 0 de Santé avant la sixième réussite. Ses gardes se rendent aussitôt, Larethil comprise, et l’un d’eux envoie au navire le signal de ne plus tirer. S’il n’y a plus de garde pour le faire, le navire ne tire pas non plus, parce que la magie de l’archimage le portait et qu’il commence à tomber. Plus rien ne presse le groupe, donc ne demandez plus de tests. Laissez-le remplir les cases qui manquent en racontant chaque étape, avec les souvenirs de Nirn pour la dernière, puis lisez le texte qui montre le colosse arrêté au-dessus du village.
        </p>

        <BookHeading>Quand plus personne ne tient debout</BookHeading>
        <p>
          Il peut arriver au contraire que tous les personnages soient à terre. L’histoire continue quand même. Vaelion enjambe les corps, finit de préparer la machine et pose enfin la main sur la colonne. Mais il pense à ses élèves, et il les voit à la fois morts et vivants. Le Pylône ne peut rien faire d’une image double. Il cherche dans la salle quelqu’un qui sache quel monde est le sien, et il retrouve un des visages que sa lueur blanche avait examinés à l’arrivée du groupe. Demandez à un joueur à quoi pense son personnage, étendu par terre. La machine garde cette image, et le choc jette Vaelion au sol, à 0 de Santé.
        </p>
        <p>
          Lisez alors le texte qui montre le colosse arrêté au-dessus du village. Les gardes, effrayés, ont lâché leurs armes et relèvent les blessés. Dès que le dernier personnage tombe, on arrête les tests des blessés, et tous ceux qui étaient encore en vie se réveillent avec 1 point de Santé. Celui que la machine a choisi garde une Blessure de plus, sans que cela puisse le tuer, et il entendra le Pylône penser jusqu’à la fin de la campagne. Il s’est écoulé des heures, et il restera moins de temps avant l’aube au scénario 15. L’horloge de cette dernière nuit, un cercle découpé en crans que l’on remplit à mesure que les heures passent, aura 4 crans au lieu de 6.
        </p>

        <BookHeading>Un refuge dans l’observatoire</BookHeading>
        <p>
          Des joueurs en difficulté voudront peut-être remonter le puits. S’ils emportent le fragment, Vaelion a encore besoin d’eux. Il garde la salle, puisqu’ils devront bien y revenir, et ils peuvent souffler dix minutes dans l’observatoire, en haut du puits. Quand ils redescendent, les cases remplies le sont toujours, le combat reprend au tour où il s’était arrêté et l’ennemi agit le premier. Prévenez-les qu’ils ne pourront le faire qu’une fois, car la nuit avance et le colosse aussi. S’ils laissent le fragment derrière eux, Vaelion a tout ce qu’il lui faut et vous passez à la partie suivante.
        </p>

        <BookHeading>Le cristal réduit en poussière</BookHeading>
        <p>
          Un joueur aura peut-être l’idée de briser le fragment, ou d’aller le jeter au fond du cratère, pour que Vaelion ne l’ait jamais. Prévenez-le que plus personne ne pourra alors réveiller la machine, eux compris. S’il le fait quand même avant la sixième réussite, l’archimage a perdu lui aussi. Il s’assoit au pied de la colonne et ses gardes baissent leurs armes, puisqu’il n’y a plus rien à prendre. Rien ne retiendra plus le colosse quand Masser aura disparu du ciel. Passez au scénario 15, à la scène où l’aube se lève sans que le groupe ait de réponse.
        </p>

        <BookHeading>Le matin d’un autre monde</BookHeading>
        <p>
          Vaelion a proposé aux personnages une histoire où ils n’ont jamais été arrêtés, en échange de la clé. Si tout le groupe accepte, ou s’il lui abandonne la machine et la clé, l’archimage a le temps de rassembler ses souvenirs et de choisir son histoire. Dites clairement aux joueurs que ce sera la fin de la campagne, et laissez-leur une chance de changer d’avis. S’ils confirment, racontez la suite. Les personnages se réveillent chez eux, dans un monde où l’Empire n’a jamais existé, et ils ne se connaissent plus. Un seul se souvient des autres. C’est une fin très triste, et un excellent début pour une nouvelle campagne si la table a envie de la jouer. Le scénario 15 n’a alors pas lieu.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Pousser un anneau',
            competence: 'Athlétisme ou Crochetage',
            dd: 15,
            reussite: 'L’anneau s’enclenche. Comptez une réussite pour la première étape.',
            echec: 'L’anneau revient d’un coup et envoie le personnage en l’air, vers un rayon. Un compagnon proche le rattrape sans test s’il lui reste son déplacement. Sinon, le personnage subit 1d10 dégâts.'
          },
          {
            situation: 'Accorder le fragment',
            competence: 'Savoir (ciel ou Dwemers) ou Altération',
            dd: 15,
            reussite: 'Le Pylône change de note. Comptez une réussite pour la deuxième étape.',
            echec: 'Le fragment saute de son encoche et flotte dans la salle. Le prochain qui agit peut l’attraper en se déplaçant. Si c’est un garde, il faut le lui reprendre avec Combat au contact, Athlétisme ou Vol à la tire, contre sa Garde.'
          },
          {
            situation: 'Tenir l’image d’un seul monde',
            competence: 'Sang-froid',
            dd: 15,
            reussite: 'Le joueur décrit un détail vrai de Nirn. Comptez une réussite pour la troisième étape.',
            echec: 'Le personnage voit deux versions de ce détail et ne sait plus laquelle est la sienne. Il subit -2 à tous ses jets, jusqu’à ce qu’un compagnon prononce son ancre à voix haute.'
          },
          {
            situation: 'Fermer le portail du mur nord',
            competence: 'Athlétisme, Altération ou Conjuration',
            dd: 15,
            reussite: 'Le passage se referme sans laisser entrer personne. Si l’espionne Silene Noct le tenait, elle est sauvée.',
            echec: 'Le froid repousse le personnage. Il faut recommencer avant la prochaine action de l’ennemi, sinon Silene meurt en le fermant, ou un garde passe si elle n’est pas là.'
          },
          {
            situation: 'Pousser un ennemi dans un rayon',
            competence: 'Combat au contact ou Athlétisme, contre sa Garde',
            dd: '12 à 15, selon la cible',
            reussite: 'Il subit 1d10 dégâts sans que son armure compte, puis il dérive en l’air et perd son prochain tour. Vaelion ne perd un tour de cette façon qu’une seule fois.',
            echec: 'Le personnage se retrouve entre l’ennemi et le rayon. Il sera la prochaine cible.'
          }
        ]}
      >
        <p>
          Pour les trois étapes de l’éveil et pour le portail, la ligne « Échec » s’applique quand le test est raté de 5 points ou plus. S’il manque de 1 à 4 points, le personnage réussit et le paie, le plus souvent de 1d6 dégâts. Pousser un ennemi est une attaque, donc on réussit ou on rate.
        </p>
      </EnJeu>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour, à distance ou au contact, contre deux cibles différentes s’il le peut. À 24 de Santé ou moins, ou dès la cinquième réussite : Garde 13, Attaque 18, et il cherche à prendre le fragment. Une fois le Pylône éveillé : Garde 12, et il n’attaque plus.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux avec Larethil', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Soldat du Thalmor. Retirez-en un si les lames du puits tournaient à son passage. Il porte dans sa manche un morceau du motif.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle n’est là que si elle est sortie libre du scénario 11.' }
        ]}
      />

      <BookSection title="Une seule nuit avant l’aube">
        <p>
          Le combat est fini et le Numidium ne bouge plus. Gardez un quart d’heure pour cette dernière scène, parce que les joueurs vont croire qu’ils ont gagné la campagne et qu’ils doivent apprendre ce soir que ce répit est court.
        </p>
        <ALire>
          <p>
            Vous n’entendez plus que la note de la colonne et votre propre souffle. La poussière retombe lentement, comme tout le reste sur cette lune. Un choc sourd arrive par la roche, assez loin, et un peu de sable glisse du plafond. Le navire doré vient de tomber quelque part dans la cendre.
          </p>
          <p>
            L’image de Nirn tourne toujours au-dessus de vous. Une ligne claire est apparue au bord de la mer, à l’est, et elle avance vers la plaine où le colosse attend. En même temps, des lettres s’allument une par une sur le cristal, dans une écriture que vous arrivez à lire : « Tenu jusqu’à l’aube. »
          </p>
        </ALire>
        <p>
          Le navire qui vient de tomber est l’Oiseau du soleil. C’était la magie de Vaelion qui le portait, et l’archimage n’en a plus la force. L’épave se trouve à une heure de marche du cratère. Les mages qui en sortent n’ont plus envie de se battre. Si Larethil est vivante et que personne ne l’a fait changer de camp, elle a profité de ce que tout le monde regardait l’image pour remonter le puits, et elle part se réfugier dans cette épave.
        </p>
        <p>
          Laissez maintenant quelqu’un expliquer l’inscription à voix haute. Si Irius est en vie, c’est lui, puisqu’il a passé des années à étudier cette machine et qu’on l’entend toujours dans le fragment.
        </p>
        <p>
          « Vous l’avez arrêté, dit-il. Le fragment ne chante plus pareil, je l’entends d’ici. Vous l’avez vraiment arrêté. » Il se tait un moment, et quand il reprend, il parle moins vite. « Mais ça ne durera pas. Le colosse s’arrête quand on voit Masser dans le ciel, vous vous rappelez ? Ce soir, il n’en reste qu’un croissant, trop mince pour le tenir tout seul. Le Pylône l’aide, et votre cristal lui donne de la force pour une nuit. Quand le jour se lèvera là-bas, cette force sera épuisée, le soleil effacera le croissant et le colosse repartira. »
        </p>
        <p>
          « Et la nuit suivante ? » demandera sûrement un joueur.
        </p>
        <p>
          « Ce sera la nouvelle lune. Il n’y aura plus de croissant du tout. Il marchera trois nuits et trois jours sans s’arrêter, et le monde ne s’en remettra pas. Il faut donc décider avant l’aube de ce qu’on fait de cette machine. Asseyez-vous, soignez-vous. Je descends vous rejoindre. »
        </p>
        <p>
          Si Irius est mort, donnez ces explications à Calara ou à Helvion. S’ils ne sont pas là non plus et que Vaelion est vivant, c’est l’archimage qui les donne, assis contre le mur, et la lumière ne pâlit pas. En dernier recours, dites-les vous-même aux joueurs en leur montrant sur l’image la ligne du jour qui avance.
        </p>
        <p>
          Voilà où ils en sont. Ils tiennent le Pylône, l’ennemi est vaincu et le colosse est figé pour quelques heures. Il leur reste une nuit pour trouver une solution qui dure, et ils ne savent pas encore tout ce qu’elle va coûter. Le scénario 15 commence dans cette salle, quelques minutes plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il reste de la bataille">
        <p>
          Gardez les lignes qui correspondent à votre partie, car presque toutes serviront dès la prochaine séance. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
        <Bilan
          lignes={[
            {
              fait: 'Le groupe a éveillé le Pylône et au moins un personnage est resté debout.',
              change: 'Le Numidium est figé jusqu’à l’aube. L’horloge de la dernière nuit, qui compte le temps avant l’aube, aura 6 crans.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Tous les personnages sont tombés pendant le combat.',
              change: 'La machine a fini l’éveil grâce au souvenir de l’un d’eux, mais des heures ont passé. L’horloge de la dernière nuit n’aura que 4 crans.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Vaelion Sul est vivant.',
              change: 'Il est vaincu et ne se battra plus. Il proposera de s’asseoir dans le siège du Pylône, et cette offre cache un danger.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Vaelion Sul est mort.',
              change: 'Le groupe trouvera sur lui un carnet où il avait noté ce que coûte l’usage de la machine.',
              quand: 'Scénario 15'
            },
            {
              fait: 'La justicière Larethil a quitté la salle avant la fin du combat.',
              change: 'Elle attend dans l’observatoire, sans arme. Le navire qui l’a amenée est détruit, et elle demandera une place à bord de celui du groupe.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Larethil est restée fidèle à Vaelion et elle a survécu.',
              change: 'Elle s’est enfuie vers l’épave de l’Oiseau du soleil. Elle ne reviendra pas se battre.',
              quand: 'Scénario 15'
            },
            {
              fait: 'L’espionne Silene Noct est morte en fermant le portail.',
              change: 'Personne ne prendra sa place dans la discussion finale, où elle aurait demandé qu’on détruise la machine.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Le fragment a été détruit ou jeté avant la fin de l’éveil.',
              change: 'La machine ne se réveillera plus et rien n’arrêtera le colosse. Le scénario 15 commence par la fin du monde que le groupe connaissait.',
              quand: 'Scénario 15'
            },
            {
              fait: 'L’Espoir de Cyrodiil a pris le tir à la place du groupe.',
              change: 'Il a perdu 2 points de Coque à chaque tir. Il lui en faut au moins 2 pour rentrer sur Nirn, et une réparation prendra une partie de la nuit.',
              quand: 'Scénario 15'
            },
            {
              fait: 'L’Oiseau du soleil s’est écrasé.',
              change: 'Il ne volera plus, mais ses pièces peuvent servir à réparer un autre vaisseau. Son épave est à une heure de marche du cratère.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Les lames tournent toujours dans le puits.',
              change: 'Il faut réussir un test d’Athlétisme DD 14 ou subir 1d10 dégâts pour remonter, jusqu’à ce que quelqu’un atteigne le volant du premier palier et les arrête.',
              quand: 'Scénario 15'
            },
            {
              fait: 'Un personnage a refusé la vie que Vaelion lui offrait.',
              change: 'Notez ce qu’il a répondu. Ce refus peut inspirer le joueur quand il racontera ce que son personnage est devenu.',
              quand: 'Épilogue'
            }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
