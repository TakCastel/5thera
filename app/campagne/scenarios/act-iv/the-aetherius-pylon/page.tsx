import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Pylône d’Aetherius' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont sur Masser, la lune rouge. Ils viennent d’ouvrir la porte d’un puits, sous un vieil observatoire, et le Pylône d’Aetherius est au fond. Cette machine peut immobiliser le Numidium, le colosse de métal qui ravage Nirn. Pour la mettre en marche, ils ont le fragment d’éthérium trouvé dans l’Airain creux, qui sert de clé. Mais l’archimage Vaelion Sul, celui qui a fait reconstruire le colosse, arrive derrière eux et veut la machine pour lui.
        </p>
        <p>
          La séance se passe presque entièrement dans une seule salle. Les personnages commencent à travailler sur le Pylône, Vaelion entre et essaie de les convaincre de le laisser faire, puis on se bat pendant que quelques-uns continuent de manœuvrer la machine. S’ils obtiennent six réussites avant d’être vaincus, le colosse se fige. Ils n’ont pas encore gagné, puisque l’effet s’arrêtera à l’aube, et il leur restera à choisir au scénario 15 ce qu’ils font du Pylône.
        </p>
      </BookSection>

      <BookSection title="Deux façons de sauver le monde">
        <p>
          Dans ce scénario, « éveiller » le Pylône veut dire le mettre en marche. Les personnages veulent l’éveiller pour figer le Numidium. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> veut s’en servir pour effacer l’Empire de l’histoire.
        </p>
        <p>
          Il faut que vous compreniez cet homme avant de le jouer. Vaelion est un Haut-Elfe qui enseignait la magie à Alinor, la capitale de son peuple. Il y a plusieurs décennies, pendant la Grande Guerre entre les Hauts-Elfes et l’Empire, on lui a demandé ses meilleurs élèves pour l’armée qui se battait en Cyrodiil. Il en a choisi soixante lui-même, et cette armée a été anéantie sous les murs de la Cité impériale. Quatre sont rentrés.
        </p>
        <p>
          Il a longtemps cherché qui était responsable. Il a d’abord accusé les généraux, puis l’Empire, puis il est remonté jusqu’à Tiber Septim, le fondateur de cet Empire, qui avait soumis les Hauts-Elfes des siècles plus tôt en lâchant sur eux le Numidium, le même colosse de métal. Il en est arrivé à une conclusion très simple. Si l’Empire n’avait jamais existé, il n’y aurait eu ni colosse ni guerre, et ses élèves seraient vivants.
        </p>
        <p>
          Or le Pylône maintient le monde dans une seule histoire, et celui qui le commande peut en choisir une autre. Vaelion veut celle où personne n’a fondé l’Empire. Il déteste le Numidium. S’il l’a reconstruit, c’est parce que chaque pas du colosse mélange plusieurs versions du monde et rend l’histoire plus facile à changer. Des villes ont été détruites et il le sait. Il se dit qu’elles seront de nouveau debout dans l’autre histoire, avec leurs habitants. Son erreur, et les joueurs peuvent la lui montrer, c’est qu’il ne compte pas tous les gens qui n’existeraient plus : ceux qui sont nés, se sont rencontrés ou ont eu des enfants grâce à l’Empire tel qu’il a été.
        </p>
      </BookSection>

      <BookSection title="Combien de temps avant lui ?">
        <p>
          Les personnages arrivent les premiers dans la salle du Pylône. Calculez avant la séance combien de tours ils ont devant eux pour travailler sur la machine avant l’entrée de l’archimage. Un tour, c’est une action par personnage.
        </p>
        <p>
          La base est de 1. Ajoutez 1 si le groupe est entré dans le puits sans retourner dormir, au scénario 13. Ajoutez encore 1 s’il a aligné les anneaux de la porte ronde, en haut du puits, et la referme derrière lui. Ajoutez 1 si Lucan Meroval, le saboteur du chantier, a été pris au scénario 11. Il avait révélé que son maître viendrait, et les personnages ont eu l’idée de bloquer le puits avec des gravats.
        </p>
        <p>
          Retirez 1 si le glyphe du kynreeve est resté sur le vaisseau. C’est la marque qu’un officier daedra a pu graver sur une porte du navire pendant la traversée, au scénario 12. Elle se voit de loin, et Vaelion l’a suivie. Si le total tombe à 0, l’archimage descend dans le puits juste derrière les personnages et ils n’ont aucun tour d’avance.
        </p>
        <p>
          Vérifiez aussi deux choses dans vos notes. D’abord, est-ce que Vaelion est bien préparé ? C’est le cas si le groupe a allumé la porte du cratère avec le fragment d’éthérium au scénario 13, car il a vu la lumière du ciel. C’est aussi le cas si le Thalmor a obtenu la tablette de l’Airain creux ou une copie au scénario 7, car elle contient la route et le plan des lieux. Il suffit de l’un des deux. Quand le combat commencera, l’archimage et ses gardes agiront alors avant tout le monde au premier tour.
        </p>
        <p>
          Ensuite, est-ce que le Domaine aldmeri, l’État des Hauts-Elfes, a emporté des plaques de verre de garde au scénario 11 ? Si oui, elles protègent l’Oiseau du soleil, le navire de Vaelion, qui pourra rester plus longtemps au-dessus du cratère. Il tirera deux fois sur la salle au lieu d’une.
        </p>
        <RuleBox title="Ce que les alliés peuvent faire" label="Règle">
          <p>
            Chaque allié présent agit une seule fois dans la scène, quand un joueur le lui demande. La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> offre une réussite à l’étape où il faut accorder le cristal, et l’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> une réussite à celle où il faut pousser les anneaux (les étapes sont expliquées plus bas). L’envoyé redoran <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> occupe un garde jusqu’à la fin du combat. L’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> surveille les bords de la salle et réagira la première quand des renforts ennemis essaieront d’entrer. Quant à l’érudit <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, il est resté au vaisseau, mais on entend sa voix à travers le fragment, qui résonne avec la pierre du navire. Il donne +2 à un test de Sang-froid.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au fond du puits">
        <p>
          Le puits commence juste derrière la porte ronde de l’observatoire. C’est un trou rond d’une dizaine de mètres de large et d’une quarantaine de mètres de profondeur, avec trois paliers de pierre accrochés à la paroi, l’un au-dessous de l’autre. On descend en sautant de palier en palier, car on tombe lentement sur Masser. Du troisième, une arche donne directement dans la salle du Pylône.
        </p>
        <p>
          Entre le premier palier et le dernier, de grandes lames de pierre peuvent balayer le puits. C’était la défense des bâtisseurs. Elles sont à l’arrêt, sauf si le groupe s’est battu contre les gardes du couloir au scénario 13. Dans ce cas elles tournent, et chacun teste son Athlétisme DD 14 pour passer entre elles ou encaisse 1d10 dégâts.
        </p>
        <p>
          Un volant de pierre, sur le premier palier, commande ces lames. Il est dur à manœuvrer et demande un test de Crochetage DD 15. En cas d’échec, le personnage prend un coup de manivelle, 1d6 dégâts, et rien ne change. Si l’on arrête les lames, la descente et la remontée se feront tranquillement. Si on les met en marche une fois que tout le monde est passé, Vaelion y perdra l’un de ses gardes, mais il faudra repasser entre elles pour ressortir.
        </p>
        <p>
          Une phrase est gravée sur l’arche du dernier palier : « Ici, ce que vous dites est entendu. » C’est un avertissement à prendre au pied de la lettre, et vous pouvez l’expliquer aux joueurs dès qu’ils la lisent. Quand quelqu’un ment dans la salle du Pylône, les rayons de lumière qui sortent de la colonne pâlissent un instant et tout le monde le voit. Vaelion le sait aussi. Cette règle servira pendant la conversation avec lui, puis au scénario 15.
        </p>
        <ALire>
          <p>
            Le puits s’ouvre sur une salle ronde dont vous ne voyez pas le plafond. Au milieu monte une colonne, plus
            grosse qu’une tour de garde, faite d’un cristal pâle et d’un métal que vous ne connaissez pas, si bien
            mêlés qu’on ne trouve pas la limite entre les deux. Trois larges anneaux de pierre l’entourent et flottent
            à hauteur d’épaule. De fins rayons de lumière partent de la colonne et vont toucher les murs, où des
            inscriptions s’éclairent puis s’éteignent après leur passage.
          </p>
          <p>
            Il y a un siège au pied de la colonne, à moitié pris dans la pierre. Il est usé aux accoudoirs. Quelqu’un
            y a gravé des traits par paquets de sept, des centaines de paquets, qui font le tour du dossier et
            continuent par terre. L’un des rayons s’arrête sur vous. Il vous parcourt le visage lentement, il passe à
            votre voisin, et la colonne se met à bourdonner.
          </p>
        </ALire>
        <p>
          Montrez le plan de la salle aux joueurs et aidez-les à comprendre la machine, sans leur demander de test. La salle est ronde et mesure une trentaine de mètres. On y entre par l’arche, au sud. La colonne est au centre, et le siège se trouve à son pied, tourné vers l’entrée. Les trois anneaux de pierre entourent la colonne et on les fait tourner en les poussant à l’épaule. Si on les lâche brusquement, on s’envole avec l’élan. Les rayons dessinent sur les murs les phases des lunes, et ce dessin indique jusqu’où il faut tourner chaque anneau.
        </p>
        <p>
          Du côté droit de la colonne, à l’est, il y a une encoche de la taille d’un pouce. Le fragment d’éthérium vibre plus fort quand on s’en approche, parce que c’est là qu’il s’emboîte. L’endroit est dégagé, sans rien pour s’abriter, et celui qui y travaille sera une cible facile.
        </p>
        <p>
          Prévenez-les enfin que les rayons brûlent. Traverser l’un d’eux inflige 1d10 dégâts. Ils sortent de lentilles de cristal fixées sur la colonne, et si l’on en casse une, son rayon change de direction. Les joueurs peuvent s’en servir contre l’ennemi.
        </p>
        <RuleBox title="Éveiller le Pylône" label="Règle">
          <p>
            Pour éveiller la machine, il faut franchir trois étapes. Chacune demande deux réussites à DD 15, donc six en tout. Tenez le compte devant les joueurs.
          </p>
          <p>
            L’étape mécanique consiste à pousser les anneaux jusqu’aux positions dessinées sur les murs, avec Athlétisme ou Crochetage. L’étape de résonance consiste à poser le fragment dans l’encoche et à l’accorder, comme une corde d’instrument, avec Savoir (ciel ou Dwemers) ou Altération. On peut mener ces deux-là dans l’ordre qu’on veut, ou en même temps. La troisième, l’étape de l’esprit, n’est possible que lorsque les deux autres sont terminées. Quelqu’un pose la main sur la colonne et garde en tête l’image d’un seul monde, le sien, avec un test de Sang-froid.
          </p>
          <p>
            Tenter l’un de ces tests prend toute l’action du personnage. La machine n’accepte qu’une réussite par tour. On peut donc s’y mettre à deux ou trois dans le même tour pour être sûr d’en obtenir une, pendant que les autres se battent. En revanche, la réussite offerte par un allié s’ajoute à celle du tour, tout comme celle que donne le morceau de tissu pris sur un garde (voir le combat).
          </p>
          <p>
            Rater de 1 à 4 points compte comme une réussite, mais le personnage prend 1d6 dégâts ou perd un objet. S’il rate de 5 points ou plus, l’anneau revient en arrière d’un coup ou le fragment saute, et le personnage dérive en l’air jusqu’à son prochain tour. Les réussites déjà acquises ne se perdent jamais.
          </p>
          <p>
            Pensez aux avantages gagnés plus tôt. Celui qui a terminé la mesure de l’observatoire au scénario 13 a +2 pour accorder le fragment. Celui qui a dit la vérité au greffier fantôme de la bibliothèque, au scénario 11, a +2 à un test de Sang-froid. Enfin, on peut relancer un test de Sang-froid si Jazhira a montré son geste au scénario 13, et un autre si le groupe a sauvé Livia, la courrière dont il gardait deux souvenirs contraires au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La conversation">
        <p>
          Quand les tours d’avance sont écoulés, on entend des pas dans le puits, réguliers, sans hâte. Vaelion Sul entre par l’arche avec trois gardes. Il est grand et mince, avec des cheveux blancs attachés dans le cou et le visage marqué d’un homme qui a beaucoup travaillé ces derniers temps. Sa robe est cousue de protections contre le froid du Vide et l’ourlet en est gris de cendre. Il s’arrête, il regarde la colonne, et pendant un instant il ne s’occupe pas du tout du groupe.
        </p>
        <p>
          Si <Pnj slug="justiciar-larethil">Larethil</Pnj> a survécu, elle remplace l’un des trois gardes. C’est la justicière qui avait attaqué Fort Brisegrès au scénario 1, et que le groupe a revue au Marais noir, au scénario 11, sous un masque de cuivre. Elle vient cette fois à visage découvert et les joueurs la reconnaissent tout de suite.
        </p>
        <p>
          « J’ai étudié ce lieu pendant onze ans, dit-il enfin. Je ne pensais pas qu’il serait si beau. » Il se tourne
          vers les personnages et lève une main pour que ses gardes n’avancent pas. « Vous êtes arrivés avant moi. Je
          vous dois au moins une explication. Est-ce que vous voulez bien m’écouter ? »
        </p>
        <p>
          Jouez cette scène comme un vrai débat. Commencez par lui faire dire clairement ce qu’il veut. « Cette machine peut choisir l’histoire du monde. Je vais choisir celle où Tiber Septim n’a jamais fondé l’Empire. Il n’y aura pas eu de guerre. Mes élèves seront en vie, et beaucoup de gens que vous avez perdus aussi. »
        </p>
        <p>
          Ensuite, laissez parler les joueurs. Il écoute, il reconnaît quand un argument est bon, et il a réfléchi à presque tout ce qu’on peut lui dire. Si on lui reproche les villes que le Numidium a détruites, il ne nie pas. « Des villes, oui, et beaucoup de villages. Je connais leurs noms. Dans une heure, si vous me laissez faire, elles seront debout et personne n’y aura jamais eu peur. Tous leurs habitants seront chez eux, vous comprenez ? Tous, même ceux dont on n’a rien retrouvé. »
        </p>
        <p>
          Si on lui demande de quel droit il décide pour tout le monde, il répond par une question. « Vous avez tous perdu quelqu’un à cause de cette guerre, ou de la précédente. Si l’on vous donnait le moyen de le retrouver, est-ce que vous iriez demander la permission ? »
        </p>
        <p>
          Et si un joueur pense aux enfants nés depuis, aux couples qui ne se seraient jamais rencontrés, il a trouvé le point faible du projet. Vaelion met du temps à répondre. « J’y ai pensé, finit-il par dire. Ces gens-là ne mourront pas. Ils ne souffriront pas. Ils n’auront jamais existé. »
        </p>
        <p>« Vous vous entendez parler ? » demande Calara, si elle est présente.</p>
        <p>« Oui, magistère. J’ai eu soixante élèves, et eux ont souffert. »</p>
        <p>
          Il finit par faire une offre à l’un des personnages. Choisissez celui dont vous connaissez le mieux la vie d’avant. Si un joueur vous a décrit sa vision dans la serre, au scénario 13, reprenez-la mot pour mot. Sinon, servez-vous de la raison pour laquelle on l’avait mis en prison au début de la campagne. « Il existe une histoire où personne n’est jamais venu vous arrêter. Vous habitez toujours la même maison, vous avez vieilli dedans, et vous ne savez pas qui je suis. Je peux choisir celle-là. Il suffit que vous vous écartiez. »
        </p>
        <p>
          Il dit vrai, et les rayons ne pâlissent pas, ce qui le prouve à toute la table. Attendez la réponse du joueur avant d’enchaîner, même si les autres ont déjà la leur.
        </p>
        <p>
          En temps de jeu, cette conversation dure un tour. Pendant que l’un parle, les autres peuvent continuer à travailler sur la machine, sous les yeux de Vaelion. Il s’en aperçoit, bien entendu, et il incline la tête pour montrer qu’il l’a vu, mais il préfère finir de s’expliquer. Un test de Discours DD 16 le retient un deuxième tour.
        </p>
        <p>
          Un joueur peut aussi essayer de lui enlever Larethil, si elle est là. Il suffit de lui demander si elle existera encore dans ce nouveau monde. Elle est née longtemps après la fondation de l’Empire, et rien ne dit qu’elle serait née sans lui. Elle n’a jamais osé poser la question à son maître, et elle se tourne vers lui pour qu’il réponde.
        </p>
        <p>
          « Bien sûr », répond-il, et tous les rayons pâlissent en même temps. Il vient de mentir, et elle l’a vu.
        </p>
        <p>« Et mes sœurs ? » demande Larethil.</p>
        <p>
          Cette fois, il ne dit rien. Un personnage peut alors la convaincre de quitter la salle avec un test de Discours DD 15, et elle ne se battra pas. Si le test est raté, ou si personne ne lui parle, elle reste, parce qu’elle doit toute sa carrière à cet homme et qu’elle a trop fait en son nom pour s’arrêter là. C’est même elle qui frappera la première.
        </p>
        <p>
          Quant aux joueurs qui préfèrent attaquer sans discuter, ils ne peuvent pas surprendre Vaelion, qui s’y attend. Ils choisissent simplement leur première cible, et le combat commence.
        </p>
      </BookSection>

      <BookSection title="Se battre et travailler en même temps">
        <p>
          Une fois la conversation finie, Vaelion essaie d’arrêter l’éveil et de prendre la machine. Le groupe doit donc faire deux choses en même temps : obtenir les six réussites et tenir l’ennemi à distance. Vaelion vise d’abord celui qui touche à la machine. Un personnage blessé pendant qu’il y travaille doit réussir un test d’Athlétisme DD 13, sinon il lâche prise et son travail de ce tour est perdu. Dites-le dès le premier tour, afin que les joueurs puissent décider qui protège qui. Comptez les tours à partir de maintenant, car deux événements arrivent à un tour précis, le deuxième et le quatrième. Le combat s’arrête à la sixième réussite.
        </p>
        <p>
          Les gardes ne sont pas des fanatiques. Ils ont suivi l’archimage jusqu’ici parce qu’il les a presque tous instruits, et ils ont aussi peur que les personnages.
        </p>
        <p>
          Ils transportent aussi quelque chose d’utile. Pour éveiller le Pylône, Vaelion a retrouvé dans de vieux livres un motif, une suite de signes qui indique les bons gestes. Par prudence, il l’a découpé et en a fait coudre un morceau dans la manche de chaque garde, au cas où il mourrait avant d’avoir fini. Quand le premier garde tombe, sa manche se déchire et laisse voir le tissu couvert de signes. Un personnage peut passer une action à le ramasser et à le lire. Le groupe gagne aussitôt une réussite à l’étape de son choix, et les joueurs comprendront que les autres gardes en portent un aussi.
        </p>
        <p>
          Au deuxième tour du combat, quand vient le moment d’agir pour Vaelion, des renforts essaient d’arriver. Les mages restés à bord de l’Oiseau du soleil ouvrent un portail contre le mur nord, derrière la colonne, pour faire passer des soldats. L’air se met à trembler à cet endroit. Si Silene est là, elle a déjà traversé la moitié de la pièce avant que les autres comprennent ce qu’ils regardent. « Occupez-vous de la machine ! crie-t-elle. Je m’en charge, allez ! » Elle attrape le bord du passage à mains nues pour le refermer.
        </p>
        <p>
          Un personnage peut l’aider avec un test d’Athlétisme, d’Altération ou de Conjuration DD 15. Elle en revient alors couverte de givre, elle claque des dents et elle jure comme un docker. Si personne ne l’aide, elle réussit quand même, mais le portail se referme sur elle et elle meurt. Si Silene n’est pas dans la salle, c’est à un personnage de fermer le portail, avec le même test, faute de quoi un soldat du Thalmor de plus rejoint le combat.
        </p>
        <p>
          Au quatrième tour, l’Oiseau du soleil attaque lui-même. Il plonge vers le cratère pour tirer sur la salle à travers la roche. Dans le fragment, on entend la voix de la personne qui tient la barre de l’Espoir de Cyrodiil, Irius ou l’un des mages, hachée par les parasites. « Il va vous tirer dessus ! Je peux nous mettre entre vous et lui, mais il faut me le dire maintenant ! » On entend aussi, derrière, les gens de l’équipage qui courent sur le pont. Ils savent très bien ce qu’ils risquent.
        </p>
        <p>
          Si les joueurs acceptent, leur vaisseau s’interpose et prend le tir à leur place. Il perd 2 points de Coque, et rappelez-leur qu’il en faut au moins 2 pour rentrer sur Nirn. S’ils refusent, ou si le navire est couché dans la cendre et ne peut pas décoller, le plafond de la salle s’effondre en partie. Chacun doit réussir un test d’Athlétisme DD 15 ou subir 1d10 dégâts. Si le Domaine a obtenu du verre de garde, l’Oiseau du soleil revient au sixième tour et la même question se pose de nouveau.
        </p>
        <p>
          Quand Vaelion a perdu la moitié de sa Santé, il perd aussi son calme. Il cesse de se protéger et il ne parle plus aux personnages. Il appelle ses élèves morts par leurs prénoms, l’un après l’autre, sur le ton d’un professeur qui fait l’appel, et il marche droit sur le fragment pour l’arracher de son encoche. Sa Garde tombe à 13 et son Attaque monte à 18.
        </p>
        <p>
          S’il tient le fragment au début de son tour, l’éveil s’arrête et plus personne ne peut marquer de réussite tant qu’on ne le lui a pas repris. Ses gardes reprennent courage et agissent désormais avant les personnages. Tant qu’il n’y est pas arrivé, ceux qui sont encore debout cessent de se battre. Ils le regardent faire, et ils ont de la peine pour lui.
        </p>
        <RuleBox title="Un second colosse" label="Option, invention de campagne">
          <p>
            Si votre table aime les textes les plus étranges de l’univers, une masse de laiton peut surgir dans le ciel au quatrième tour et percuter l’Oiseau du soleil. C’est Akulakhan, un second colosse resté inachevé en Morrowind, relevé et piloté par le Nérévarine, le héros légendaire de cette province. Personne ne le voit de près. On sent un choc énorme dans la pierre, puis plus rien, et ni le vaisseau ni la salle ne subissent de tir. Dans les jeux, le Nérévarine a mis fin au projet Akulakhan. Son rôle de pilote vient d’un texte apocryphe, <em>Landfall: Day One</em>. Si vous n’utilisez pas cette option, c’est l’Espoir de Cyrodiil qui s’interpose, comme expliqué plus haut.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="L’éveil">
        <p>
          Pour la dernière étape, celle de l’esprit, le personnage qui touche la colonne doit penser très fort au vrai monde. Demandez donc à chaque joueur de décrire un détail de Nirn, un endroit ou un geste qu’il a vu pendant la campagne. Quelqu’un parlera peut-être de Puits-Maigre, le village où ils s’étaient cachés, ou du port d’Anvil au petit matin. C’est aussi leur réponse à Vaelion : ils tiennent à ce monde-ci, avec ce qu’il a d’abîmé.
        </p>
        <p>À la sixième réussite, arrêtez tout, même au milieu d’un échange de coups, et lisez ceci.</p>
        <ALire>
          <p>
            Le bourdonnement que vous entendiez depuis votre arrivée se change en une note, très claire, et les rayons
            s’immobilisent tous ensemble. Vous la sentez dans vos dents et dans le manche de vos armes. Puis Nirn
            apparaît au-dessus des anneaux, si nette que vous reconnaissez les fleuves.
          </p>
          <p>
            Vous cherchez le colosse et vous le trouvez dans la plaine. Il s’est arrêté au milieu d’un pas. Son pied
            est levé au-dessus d’un village, et l’ombre recouvre les toits, l’enclos, la route. Des gens minuscules
            courent encore dans tous les sens. L’un d’eux ralentit. Il se retourne, il lève la tête, et les autres
            s’arrêtent à leur tour.
          </p>
        </ALire>
        <p>
          Le combat est terminé. Si Vaelion est toujours debout, la machine éveillée éteint les protections de sa robe (Garde 12), et les gardes qui lui restent baissent leurs armes. Lui ne se rendra pas. À 0 de Santé, il est à terre et respire encore, et les personnages décident s’ils l’achèvent, le soignent ou le laissent là.
        </p>
        <p>
          Si quelqu’un s’approche, il parle d’une de ses soixante élèves. « Il y avait une fille, Ilmiril, murmure-t-il. Elle ne voulait pas partir à la guerre. Elle est venue me le dire dans mon bureau, et je l’ai laissée sur la liste. » Elle n’est pas revenue. S’il survit, il proposera au scénario 15 de s’asseoir lui-même dans le siège du Pylône.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Pousser un anneau',
            competence: 'Athlétisme ou Crochetage',
            dd: 15,
            reussite: 'L’anneau s’enclenche. Comptez une réussite à l’étape mécanique.',
            echec: 'Il revient d’un coup. Le personnage s’envole vers les rayons, et un compagnon peut le rattraper.'
          },
          {
            situation: 'Accorder le fragment',
            competence: 'Savoir (ciel ou Dwemers) ou Altération',
            dd: 15,
            reussite: 'Le Pylône change de note. Comptez une réussite à l’étape de résonance.',
            echec: 'Le fragment saute de son encoche et flotte dans la salle, à portée de l’ennemi le plus proche.'
          },
          {
            situation: 'Tenir l’image d’un seul monde',
            competence: 'Sang-froid',
            dd: 15,
            reussite: 'Le joueur décrit un détail vrai de Nirn. Comptez une réussite à l’étape de l’esprit.',
            echec: 'Il voit deux versions de ce détail et ne sait plus laquelle est la sienne. Il subit -2 à tous ses jets jusqu’à ce qu’un allié dise son ancre, le lieu ou la personne qu’il a cherchés des yeux en quittant Nirn.'
          },
          {
            situation: 'Pousser un ennemi dans un rayon',
            competence: 'Combat au contact ou Athlétisme, contre sa Garde',
            dd: '12 à 15, selon la cible',
            reussite: 'Il subit 1d10 dégâts sans que son armure compte, puis il dérive et perd un tour.',
            echec: 'Le personnage se retrouve entre l’ennemi et le rayon. Il sera la prochaine cible.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour, à distance ou au contact, contre deux cibles différentes s’il le peut.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux avec Larethil', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Soldat du Thalmor. Porte dans sa manche un morceau du motif, qui donne une réussite pour l’éveil.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle n’est là que si elle a survécu au scénario 11.' }
        ]}
      />

      <BookSection title="Quelques heures de répit">
        <p>
          Le Pylône est éveillé et le Numidium est figé, mais une inscription s’allume sur la colonne, que tout le monde peut lire : « Tenu jusqu’à l’aube ». Expliquez bien ce que cela veut dire. Le Pylône agit sur le colosse à travers la lune Masser, et seulement tant qu’elle est dans le ciel au-dessus de lui. Un joueur demandera peut-être pourquoi il a fallu la machine, puisque Masser suffisait jusqu’ici à arrêter le géant. C’est que la nouvelle lune approche. Il ne reste de Masser qu’un croissant très mince, trop faible pour le retenir sans aide. Sur l’image de Nirn, on voit la ligne du jour avancer vers la plaine où il se trouve. Quand elle l’atteindra, Masser se couchera là-bas et il se remettra en marche. Demain, ce sera la nouvelle lune, et il n’y aura plus rien pour l’arrêter. Le groupe a donc une nuit pour choisir une solution définitive.
        </p>
        <p>
          C’est une bonne dernière image pour la séance. Notez aussi que l’Oiseau du soleil, privé de son maître, est tombé dans la cendre à une heure de marche du cratère. Il ne volera plus, et les mages qui restent à bord n’ont plus envie de se battre. Son épave pourra servir à ceux qui n’ont plus de vaisseau.
        </p>
        <p>
          Si tous les personnages sont tombés pendant le combat, l’histoire continue quand même. Le Pylône se sert de l’un d’eux pour terminer l’éveil tout seul, et le choc terrasse Vaelion au moment où il touchait la colonne. Ce personnage se réveille avec une Blessure, et il entend la machine penser. Au scénario 15, le groupe aura moins de temps avant l’aube : 4 crans au lieu de 6.
        </p>
        <p>
          Il se peut enfin que les joueurs acceptent l’offre de Vaelion, ou qu’ils s’enfuient et le laissent maître de la machine. Il change alors l’histoire. Les personnages se réveillent chez eux, dans un monde où l’Empire n’a jamais existé, et ils ne se connaissent plus. Un seul d’entre eux se souvient des autres. C’est une fin très triste et un excellent début de campagne, si la table a envie de la jouer.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
