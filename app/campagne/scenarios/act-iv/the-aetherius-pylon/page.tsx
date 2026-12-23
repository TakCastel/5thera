import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Lumière du Pylône' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont sur Masser, la grande lune rouge. Ils viennent d’ouvrir une porte ronde, et derrière, un
          puits descend jusqu’au Pylône d’Aetherius. Cette très vieille machine commande les lunes. Une fois réveillée,
          elle peut arrêter le Numidium, le géant de métal qui marche sur l’Empire.
        </p>
        <p>
          Il faut une clé pour la réveiller, et le groupe l’a déjà : un petit cristal bleu ramassé au scénario 6, qu’on
          appelle le fragment.
        </p>
        <p>
          L’archimage Vaelion Sul arrive juste derrière eux. Il a reconstruit le géant et il veut aussi la machine, mais
          il lui manque la clé. Il essaiera d’abord de convaincre le groupe. Si ça ne marche pas, il se battra.
        </p>
        <p>
          Il faut six réussites pour réveiller le Pylône. À chaque tour, les joueurs choisissent entre faire avancer la
          machine et protéger ceux qui y travaillent. À la sixième, le géant se fige et le combat s’arrête, même si
          Vaelion est encore debout. Le groupe aura gagné une nuit.
        </p>
      </BookSection>

      <BookSection title="L’archimage et ses soixante élèves">
        <p>
          Les joueurs ont lu le nom de <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> au bas d’un ordre, la nuit de
          leur évasion. Ils ont entendu sa voix pendant la bataille d’Anvil. Ce soir, ils le rencontrent, et vous allez
          le jouer jusqu’à la fin de la séance.
        </p>
        <p>
          Vaelion est un Haut-Elfe. Il enseignait la magie à Alinor, la capitale de son peuple. Pendant la Grande Guerre
          contre l’Empire, du temps des grands-parents de vos personnages, l’armée lui a demandé ses meilleurs élèves.
          Il en a choisi soixante lui-même. Quatre sont rentrés.
        </p>
        <p>
          Il a cherché un coupable pendant des années. Il en a voulu aux généraux, puis à Tiber Septim, l’homme qui a
          fondé l’Empire il y a des siècles. Et un jour, il s’est dit que sans Empire, il n’y aurait pas eu de guerre et
          que ses élèves seraient vivants.
        </p>
        <p>
          Le Pylône peut lui donner ce monde-là. Les deux lunes obligent le monde à n’avoir qu’une seule histoire, un
          peu comme une corde retient un bateau au quai. Avec la machine, on peut attacher la corde à une autre
          histoire. Vaelion a choisi la sienne, où personne n’a fondé l’Empire.
        </p>
        <p>
          Le Numidium lui sert à desserrer le nœud. Là où le géant passe, plusieurs histoires du monde se mélangent et
          la vraie devient plus facile à changer. Le géant ne s’arrête que si Masser brille au-dessus de lui. Cette
          nuit, il ne reste qu’un croissant de lune, et demain il n’y aura plus rien.
        </p>
        <p>
          Le géant a déjà écrasé des villes. Vaelion connaît leurs noms, mais il se dit qu’elles seront debout dans
          l’autre histoire. Il pense moins aux gens qui n’y seront pas, tous ceux qui sont nés ou se sont rencontrés
          grâce à l’Empire. Les joueurs peuvent le lui dire en face.
        </p>
        <RuleBox title="Les ancres des personnages" label="À préparer">
          <p>
            Au départ du vaisseau, au scénario 12, chaque joueur a noté un lieu ou une personne que son personnage
            cherchait des yeux en bas. C’est son ancre. Elle servira ce soir, si la machine lui embrouille l’esprit.
          </p>
          <p>
            Si un joueur n’en a pas, posez-lui la question maintenant : à qui ou à quoi pense ton personnage quand il
            veut rentrer chez lui ?
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Une course jusqu’au fond du puits">
        <p>
          Les personnages arrivent les premiers. Pendant quelques tours, ils vont pouvoir travailler sur la machine sans
          que personne les attaque. Reprenez vos notes et comptez ces tours d’avance.
        </p>
        <RuleBox title="Les tours gagnés sur Vaelion" label="Règle">
          <p><strong>1 tour</strong> dans tous les cas.</p>
          <p>
            <strong>+1 tour</strong> si le groupe est descendu tout de suite, sans dormir ni repasser par le vaisseau.
          </p>
          <p>
            <strong>+1 tour</strong> si le groupe a aligné les anneaux de la porte ronde. Il l’a refermée derrière lui
            et Vaelion doit la forcer.
          </p>
          <p>
            <strong>+1 tour</strong> si une barricade de câbles barre le haut du puits. Pour ça, il fallait avoir pris
            le saboteur Lucan Meroval vivant au scénario 11.
          </p>
          <p>
            <strong>-1 tour</strong> si la marque du démon brille encore sur le vaisseau depuis le scénario 12. Vaelion
            a suivi sa lueur.
          </p>
          <p>Si le total tombe à 0, l’archimage entre dès que le groupe a découvert la salle.</p>
        </RuleBox>

        <BookHeading>Un ennemi qui connaît la route</BookHeading>
        <p>
          Vaelion savait peut-être où se poser. Si le groupe a ouvert l’observatoire avec le fragment, l’archimage a vu
          la lumière de loin. Si le Thalmor a volé ou recopié la tablette de l’Airain creux, aux scénarios 7 et 8, il
          connaissait déjà la route.
        </p>
        <p>
          Dans un cas comme dans l’autre, ses gardes et lui agiront avant
          tout le monde au premier tour du combat.
        </p>
        <p>
          Regardez aussi si le Thalmor a emporté du verre de garde au scénario 11. Ce verre protège les navires du Vide.
          Si Vaelion en a, le sien, l’Oiseau du soleil, pourra tirer deux fois sur la salle au lieu d’une.
        </p>

        <RuleBox title="Les alliés dans la bataille" label="Règle">
          <p>
            Les alliés descendus avec le groupe aident une fois chacun, quand un joueur le leur demande. Ça ne coûte pas
            d’action. Le reste du temps, ils s’abritent et l’ennemi les oublie.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>.</strong> La magistère offre une réussite
            pour accorder le fragment.
          </p>
          <p>
            <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>.</strong> L’artificier offre une
            réussite sur les anneaux.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>.</strong> L’envoyé des Elfes noirs occupe
            un garde jusqu’à la fin du combat.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.</strong> L’espionne surveille les murs. Son
            moment viendra au deuxième tour.
          </p>
          <p>
            <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>.</strong> Le savant est resté au vaisseau,
            mais on entend sa voix dans le fragment. Il donne +2 à un jet de Sang-froid.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La descente entre les lames">
        <p>
          La séance commence en haut du puits. L’air est revenu et on peut ranger la lanterne. Le trou fait dix mètres
          de large et quarante de profondeur, avec trois paliers accrochés à la paroi. Sur Masser, on tombe lentement,
          alors on descend en sautant d’un palier à l’autre.
        </p>
        <p>
          Entre le premier palier et le dernier, quatre grandes lames de pierre sortent des murs. Les bâtisseurs les ont
          mises là contre les intrus.
        </p>
        <p>
          D’habitude, elles dorment et on descend sans jet. Mais si le groupe s’est battu contre les gardes morts du
          scénario 13, le bruit les a réveillées et elles balaient tout le puits. Un volant de pierre les commande, sur
          le premier palier.
        </p>
        <Choix
          options={[
            {
              quoi: 'Sauter entre les lames',
              test: 'Athlétisme DD 14',
              suite: 'Chacun fait son jet. On regarde passer la pierre, on compte et on saute.',
              rate: 'une lame frappe le personnage au passage, 1d10 dégâts. Il atterrit quand même en bas.'
            },
            {
              quoi: 'Arrêter les lames',
              test: 'Crochetage DD 15',
              suite: 'Le volant se bloque. Tout le monde descend sans danger, et la remontée sera sans danger aussi.',
              rate: 'le volant repart en arrière et cogne le personnage dans les côtes, 1d6 dégâts. Les lames tournent toujours.'
            },
            {
              quoi: 'Les laisser tourner pour Vaelion',
              suite: 'Un personnage reste au volant pendant que les autres descendent. Il met ensuite les lames en marche et saute le dernier, avec un jet d’Athlétisme DD 14. Vaelion y perdra un garde. Prévenez les joueurs qu’il faudra repasser par là pour ressortir.'
            }
          ]}
        />
        <p>
          Le dernier palier s’ouvre sur une arche. Une phrase est gravée dessus : « Ici, ce que vous dites est entendu.
          » Expliquez-la tout de suite aux joueurs : quand quelqu’un ment dans la salle, la lumière de la machine pâlit
          et tout le monde le voit.
        </p>
      </BookSection>

      <BookSection title="La machine qui commande les lunes">
        <ALire>
          <p>
            Vous entrez dans une salle ronde, si haute que vous n’en voyez pas le plafond. Au milieu se dresse une
            colonne de cristal et de métal, plus large qu’une tour de garde. Trois anneaux de pierre flottent autour, à
            hauteur d’épaule. Des rayons dorés partent de la colonne et vont toucher les murs, où des lunes gravées
            s’allument puis s’éteignent.
          </p>
          <p>
            Il y a un vieux siège au pied de la colonne. Quelqu’un a gravé des traits tout autour, par paquets de sept,
            jusque sur le sol. Une lueur blanche passe sur vos visages, l’un après l’autre, et la machine se met à
            bourdonner.
          </p>
        </ALire>
        <p>Montrez le plan. La salle fait trente mètres de large et on n’y entre que par l’arche, au sud.</p>
        <p>
          On pousse les anneaux avec l’épaule, et les dessins des murs montrent où les arrêter. À l’est de la colonne,
          il y a une encoche grande comme un pouce. C’est la place du fragment, et il vibre quand on l’en approche. Pour
          l’accorder, un personnage devra rester là, à découvert.
        </p>
        <p>
          Les rayons brûlent, mais on passe dessous en se baissant. Si on pousse quelqu’un dedans, ami ou ennemi, il
          prend 1d10 dégâts et son armure n’y change rien.
        </p>
        <p>
          Le siège est celui de Jazhira, la pilote khajiite dont le fantôme habite là-haut. Elle y a passé la fin de sa
          vie à garder la machine éveillée, et elle gravait un trait par jour. Le siège ne sert à rien ce soir, mais il
          comptera beaucoup au scénario 15.
        </p>

        <RuleBox title="Éveiller le Pylône" label="Règle">
          <p>
            Dessinez six cases sur une feuille et posez-la au milieu de la table. Chaque réussite en remplit une. Il y a
            trois étapes, les anneaux, le fragment et l’esprit, et chacune prend deux cases.
          </p>
          <p>
            <strong>Les anneaux et le fragment.</strong> Les joueurs font ces deux étapes dans l’ordre qu’ils veulent,
            ou en même temps.
          </p>
          <p>
            <strong>L’esprit.</strong> On ne peut commencer cette étape qu’une fois les quatre premières cases remplies.
          </p>
          <p>
            <strong>Une seule case par tour.</strong> Un essai prend toute l’action. Plusieurs personnages peuvent
            tenter leur chance dans le même tour, mais une seule réussite compte. Celles que donnent les alliés viennent
            en plus.
          </p>
          <p>
            <strong>Le prix.</strong> Un jet raté de moins de 5 points remplit quand même la case, mais le personnage y
            laisse 1d6 de Santé ou un objet. S’il rate de 5 points ou plus, la case reste vide et vous appliquez la
            ligne « Raté » ci-dessous.
          </p>
          <p>
            <strong>Le chant.</strong> À la quatrième case, le Pylône chante si fort qu’on l’entend à la surface. Si
            Vaelion n’est pas encore là, il fait sauter tout ce qui le retient et entre aussitôt, même s’il restait des
            tours d’avance.
          </p>
        </RuleBox>
        <Choix
          titre="Les gestes qui réveillent la machine"
          options={[
            {
              quoi: 'Pousser un anneau',
              test: 'Athlétisme ou Crochetage DD 15',
              suite: 'La pierre s’enclenche avec un bruit de porte de château.',
              rate: 'l’anneau revient d’un coup et jette le personnage dans un rayon, 1d10 dégâts. Un compagnon tout proche peut le rattraper, à condition de ne pas s’être encore déplacé ce tour-ci.'
            },
            {
              quoi: 'Accorder le fragment',
              test: 'Altération ou Savoir (ciel ou Dwemers) DD 15',
              suite: 'On tourne le cristal dans l’encoche, comme la cheville d’un luth, et la colonne change de note.',
              rate: 'le cristal saute et part flotter dans la salle. Le prochain qui agit, ami ou ennemi, peut l’attraper en se déplaçant. Si un garde l’a pris, il faut le lui arracher avec un jet de Combat au contact, d’Athlétisme ou de Vol à la tire contre sa Garde.'
            },
            {
              quoi: 'Penser au vrai monde',
              test: 'Sang-froid DD 15',
              suite: 'Le personnage pose la main sur la colonne. Son joueur raconte un détail de Nirn qu’il a vu pendant la campagne.',
              rate: 'il voit deux versions de ce détail et ne sait plus laquelle est la bonne. -2 à tous ses jets, jusqu’à ce qu’un compagnon lui crie le nom de son ancre. Crier ne coûte pas d’action.'
            }
          ]}
        />

        <BookHeading>Au travail avant l’orage</BookHeading>
        <p>
          Jouez les tours d’avance un par un. Un ou deux personnages travaillent pendant que les autres les aident, ce
          qui donne +2, ou choisissent leur place pour la bataille. À la fin de chaque tour, remplissez la case gagnée
          et décrivez un bruit dans le puits. D’abord, quelqu’un déplace des pierres, tout là-haut. Au tour suivant, on
          entend des voix.
        </p>
        <RuleBox title="Les avantages gagnés en route" label="Rappel">
          <p>
            <strong>La mesure de l’observatoire.</strong> Le personnage que la table a choisi au scénario 13 a +2 pour
            accorder le fragment.
          </p>
          <p>
            <strong>La vérité dite au greffier fantôme.</strong> Le personnage qui lui a parlé au scénario 11 a +2 à un
            jet de Sang-froid, s’il ne s’en est pas déjà servi.
          </p>
          <p>
            <strong>Le geste de Jazhira.</strong> Si elle l’a montré au groupe dans le dortoir, un personnage peut
            relancer un jet de Sang-froid.
          </p>
          <p>
            <strong>Livia vivante.</strong> Si le groupe a sauvé cette courrière au scénario 10, il peut relancer un
            autre jet de Sang-froid.
          </p>
          <p>Sur un même jet, on prend un seul de ces +2 et une seule relance. L’aide d’un compagnon s’ajoute.</p>
        </RuleBox>
        <Autrement titre="Si le fragment est resté au vaisseau">
          <p>
            Corvus, le plus jeune des mages du bord, arrive essoufflé avec le coffret du cristal dans les bras, puis il
            remonte se cacher dans l’observatoire. Le groupe a perdu un tour d’avance à l’attendre.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Face à face avec Vaelion Sul">
        <p>
          On entend des pas dans le puits, puis Vaelion passe sous l’arche avec trois gardes. Il est très grand et très
          maigre, les cheveux blancs attachés dans le cou. Le bas de sa robe ivoire est gris de cendre. Il lève les yeux
          vers la colonne, et pendant un moment il oublie qu’il n’est pas seul.
        </p>
        <p>
          « Onze ans que j’étudie cet endroit. Je ne pensais pas qu’il serait si beau. » Il fait signe à ses gardes de
          ne pas bouger, puis il voit le cristal. « Je l’ai fait chercher partout, et c’est vous qui me l’apportez.
          Est-ce qu’on peut se parler, avant de faire une bêtise ? »
        </p>
        <p>
          Vaelion a porté son navire jusqu’ici par sa seule magie et il est épuisé. Il croit avoir raison, mais il
          calcule aussi : tant que les personnages poussent les anneaux et accordent le fragment, ils travaillent pour
          lui.
        </p>
        <p>
          Seule la dernière étape lui fait peur. La main posée sur la colonne choisira l’histoire du monde, et il veut
          que ce soit sa main à lui.
        </p>
        <p>
          Si la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> est sortie libre du scénario 11, elle remplace
          l’un des gardes. Les joueurs la reconnaissent tout de suite. Elle commandait l’attaque de leur prison.
        </p>

        <BookHeading>Le rêve de l’archimage</BookHeading>
        <p>Jouez un vrai débat. Vaelion commence par dire clairement ce qu’il est venu faire.</p>
        <p>
          « Je vais choisir une histoire où Tiber Septim n’a jamais fondé l’Empire. Il n’y a pas de guerre et mes élèves
          sont en vie. Les gens que vous avez perdus aussi, peut-être. »
        </p>
        <p>
          Les joueurs lui parleront des villes écrasées. « Oui. Et il y a eu beaucoup de villages, aussi. Laissez-moi
          finir, et ce soir tous ces gens dormiront chez eux. »
        </p>
        <p>
          Ils lui demanderont de quel droit il décide pour les autres. « Vous avez perdu quelqu’un, vous aussi. Si on
          vous donnait le moyen de le revoir, vous iriez demander la permission ? »
        </p>
        <p>
          Un joueur pensera peut-être aux enfants nés depuis, et aux couples qui ne se seraient jamais croisés. Vaelion
          met du temps à répondre. « Ils ne souffriront pas. Ils n’auront jamais existé. »
        </p>
        <p>« Vous vous entendez parler ? » dit Calara, si elle est descendue avec le groupe.</p>
        <p>« Oui, magistère. J’ai eu soixante élèves, et eux ont souffert. »</p>
        <p>La conversation dure un tour, et pendant qu’un personnage parle, les autres peuvent agir.</p>
        <Choix
          titre="Pendant que Vaelion parle"
          options={[
            {
              quoi: 'Continuer à travailler',
              suite: 'Les anneaux et le fragment se jouent comme avant. Vaelion voit tout et laisse faire. Quand le Pylône se met à chanter, il sourit et finit sa phrase.'
            },
            {
              quoi: 'Retenir Vaelion',
              test: 'Discours DD 16',
              suite: 'Il reste un tour de plus à discuter. Le personnage a +2 s’il lui a parlé des gens qui n’existeraient plus.',
              rate: 'Vaelion en a assez de discuter. Le combat commence à la fin de ce tour.'
            },
            {
              quoi: 'Poser la main sur la colonne',
              suite: 'Vaelion se tait au milieu d’un mot et attaque. Le combat commence.'
            },
            {
              quoi: 'Frapper les premiers',
              suite: 'Vaelion s’y attendait et personne n’est surpris. Le combat commence, et le groupe a perdu un tour de travail tranquille.'
            }
          ]}
        />

        <BookHeading>La vie qu’on vous a volée</BookHeading>
        <p>
          Avant la fin de la discussion, Vaelion se tourne vers un seul personnage. Si l’un d’eux a rêvé d’une autre vie
          dans la serre, au scénario 13, prenez-le et répétez les mots exacts de son joueur. Sinon, choisissez un
          personnage dont vous connaissez bien le passé, et rappelez-vous pourquoi il était en prison.
        </p>
        <p>
          « Il y a une histoire où personne n’est venu vous arrêter. Vous habitez la même maison. Vous y avez vieilli,
          et vous ne savez pas qui je suis. Je peux choisir celle-là. Laissez-moi la clé et reculez, c’est tout. »
        </p>
        <p>
          La lumière ne pâlit pas. Il dit la vérité, et toute la table le voit. Taisez-vous et attendez la réponse de ce
          joueur, même si les autres ont déjà la leur.
        </p>
        <Autrement titre="Si ce personnage est tenté">
          <p>
            Laissez les joueurs en parler entre eux, sans dé. Vaelion a besoin que tout le groupe s’écarte. Si un seul
            personnage refuse, le combat a lieu quand même, et le joueur tenté décide de ce que le sien y fait.
          </p>
        </Autrement>
        <Autrement titre="Si tout le groupe accepte">
          <p>
            Dites-leur franchement que la campagne s’arrête là, et laissez-leur une chance de changer d’avis. S’ils
            confirment, les personnages se réveillent chez eux, dans un monde sans Empire. Ils ne se connaissent pas. Un
            seul se souvient des autres.
          </p>
          <p>
            C’est une fin très triste, mais vous pouvez en faire le début d’une autre campagne. Le scénario 15 n’a pas
            lieu.
          </p>
        </Autrement>

        <BookHeading>Le doute de Larethil</BookHeading>
        <p>
          Cette scène se joue si Larethil est là. Elle est née bien après la fondation de l’Empire. Existera-t-elle
          encore dans ce nouveau monde ? Elle n’a jamais osé poser la question. Si un joueur la pose devant elle, elle
          se tourne vers son maître.
        </p>
        <p>« Bien sûr », dit Vaelion, et la lumière de la colonne pâlit.</p>
        <p>« Et mes sœurs ? » Elle en a deux, à Alinor. Cette fois, il ne répond pas.</p>
        <Choix
          options={[
            {
              quoi: 'La convaincre de partir',
              test: 'Discours DD 15',
              prix: 'une action',
              suite: 'Elle range son épée et remonte dans l’observatoire. Vaelion se battra sans elle. On peut aussi tenter ce jet plus tard, au milieu du combat.',
              rate: 'elle doit toute sa carrière à cet homme. Elle reste, et elle frappera la première.'
            }
          ]}
        />

        <BookHeading>Les armes à la main</BookHeading>
        <p>
          La discussion se termine. Vaelion a compris que le groupe ne lui laissera pas la dernière étape. « Dommage.
          J’aurais aimé vous avoir dans ma classe, il y a trente ans. Écartez-vous de cette colonne. »
        </p>
        <p>Il baisse la main, et ses gardes avancent.</p>
      </BookSection>

      <BookSection title="Bataille au pied de la colonne">
        <p>
          Dites clairement aux joueurs ce qu’ils ont à faire : remplir les cases qui restent, et tenir l’ennemi loin de
          la machine. Laissez-les se répartir les rôles avant de lancer les dés.
        </p>
        <RuleBox title="Un tour de bataille pas à pas" label="Aide de jeu">
          <p>
            Posez le plan au milieu, avec la feuille aux six cases et un dé qui compte les tours. Vaelion et ses gardes
            sont devant l’arche. Tout le monde teste Perception DD 12, comme au début de chaque combat. Les joueurs qui
            réussissent sont rapides, les autres sont lents.
          </p>
          <p><strong>1. Annoncez.</strong> Le numéro du tour, et ce que l’ennemi prépare.</p>
          <p>
            <strong>2. Les joueurs rapides agissent.</strong> Un déplacement et une action. Quand l’un d’eux réussit un
            geste sur la machine, posez un jeton à côté de la case suivante.
          </p>
          <p>
            <strong>3. L’ennemi agit.</strong> Vaelion, puis les gardes, puis l’événement du tour. Le portail s’ouvre au
            deuxième, le navire tire au quatrième.
          </p>
          <p>
            <strong>4. Les joueurs lents agissent.</strong> L’ennemi a déjà frappé, et plus personne ne peut les
            interrompre.
          </p>
          <p>
            <strong>5. Regardez le jeton.</strong> S’il est toujours là, remplissez la case. À la sixième, le combat est
            fini.
          </p>
          <p>
            <strong>Lâcher prise.</strong> Un personnage blessé par l’ennemi pendant qu’il travaille teste Athlétisme DD
            13. S’il rate, même d’un point, il lâche et on retire le jeton. À 0 de Santé, il lâche sans jet.
          </p>
          <p>
            <strong>Couvrir un compagnon.</strong> Une fois par tour, un personnage peut se défendre à la place d’un
            compagnon juste à côté de lui. S’il rate, il prend les coups. Ça ne coûte pas d’action.
          </p>
        </RuleBox>

        <BookHeading>Un tour joué à votre table</BookHeading>
        <p>
          Nadia joue Iszara, une guerrière au bouclier. Chloé joue Oriane, une mage sans armure. Bastien joue Dro’zhan,
          un archer. Trois cases sont remplies et il manque une réussite sur le fragment. Vedran retient un garde. Nadia
          et Chloé sont rapides, Bastien est lent.
        </p>
        <p>
          « Tour 1. Vaelion regarde l’encoche et deux gardes courent vers vous. » Oriane accorde le fragment. Chloé fait
          5, plus 8, soit 13 contre 15. Raté de peu : la case compte, mais la vibration coûte 3 de Santé à la mage. Le
          MJ pose un jeton.
        </p>
        <p>
          Iszara se place à côté d’elle et frappe un garde. Nadia fait 19 contre une Garde de 12, et le garde perd 6 de
          Santé.
        </p>
        <p>
          C’est à l’ennemi. Vaelion lance un éclair sur Oriane. « Je me mets devant ! » dit Nadia. Elle fait 18 en
          Défense contre une Attaque de 16, et l’éclair glisse sur le bouclier.
        </p>
        <p>
          Le second éclair coûte 5 de Santé à Dro’zhan. Iszara pare le premier garde, mais l’autre touche Oriane, qui
          perd 4 de Santé. Il lui faut un jet d’Athlétisme DD 13 pour ne pas lâcher le cristal. Chloé fait 14 et le
          jeton reste.
        </p>
        <p>
          Bastien joue en dernier. Dro’zhan tire sur le garde blessé, avec 20 contre 12, et lui inflige 7 dégâts.
          L’homme tombe. Le MJ remplit la quatrième case et le Pylône se met à chanter. « Encore deux. Qui met la main
          sur la colonne ? »
        </p>

        <BookHeading>La colère d’un professeur</BookHeading>
        <p>
          Vaelion lance deux éclairs par tour, d’un bout à l’autre de la salle. Le premier vise le personnage qui touche
          à la machine, ou le dernier à y avoir touché. Le second part sur quelqu’un d’autre. Il reste près de l’arche
          et vise avec soin, pour ne jamais abîmer la colonne.
        </p>

        <BookHeading>Trois gardes loin de chez eux</BookHeading>
        <p>
          Ces soldats sont presque tous d’anciens élèves. Ils ont suivi leur professeur jusque sur la lune et ils ont
          peur, eux aussi. L’un d’eux va droit sur la machine. Les autres occupent les personnages qui la protègent.
          Larethil, si elle est là, attaque le plus dangereux du groupe.
        </p>
        <p>
          Quand le premier garde tombe, sa manche se déchire. Dessous, il y a un morceau de tissu couvert de signes.
          Vaelion avait trouvé dans ses livres un dessin des gestes qui réveillent le Pylône. Il l’a découpé et cousu
          dans les manches de ses gardes, pour qu’ils puissent finir le travail s’il mourait. Larethil n’en a pas.
        </p>
        <Choix
          titre="Ce que la salle permet"
          options={[
            {
              quoi: 'Lire le tissu d’un garde',
              prix: 'une action',
              suite: 'Une case se remplit aussitôt, pour les anneaux ou pour le fragment. Si ces deux étapes sont finies, le tissu donne +2 au prochain jet de l’esprit. Un garde qui s’est rendu donne le sien sans discuter.'
            },
            {
              quoi: 'Pousser un ennemi dans un rayon',
              test: 'Combat au contact ou Athlétisme contre sa Garde',
              suite: 'L’ennemi prend 1d10 dégâts malgré son armure, part en l’air et perd son prochain tour. Vaelion ne perd son tour que la première fois. Ensuite, le rayon le brûle sans l’arrêter.',
              rate: 'le personnage se retrouve entre l’ennemi et le rayon. Il sera la prochaine cible.'
            },
            {
              quoi: 'Briser une lentille',
              test: 'Attaque DD 15',
              suite: 'Les rayons sortent de six lentilles fixées sur la colonne. Quand on en casse une, son rayon part de travers et frappe l’ennemi choisi, 1d10 dégâts. Chaque lentille sert une fois.'
            }
          ]}
        />

        <BookHeading>Le portail de givre</BookHeading>
        <p>
          Au deuxième tour, juste après les attaques de l’ennemi, l’air se met à trembler contre le mur nord et du givre
          couvre la pierre. Les mages restés dans l’Oiseau du soleil ouvrent un passage pour envoyer un soldat de plus.
        </p>
        <p>
          Silene a espionné Vaelion pendant trois mois, autrefois, et elle a déjà vu ce tour-là. « Il fait venir du
          monde ! Restez sur la machine, je le ferme ! » Elle court vers le mur et attrape le bord du passage à mains
          nues.
        </p>
        <p>
          Prévenez les joueurs : si personne ne l’aide, elle fermera le passage, mais elle en mourra. Ils ont jusqu’aux
          prochaines attaques de l’ennemi pour intervenir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Fermer le portail',
              test: 'Athlétisme, Altération ou Conjuration DD 15',
              prix: 'une action',
              suite: 'Le passage claque. Silene revient couverte de givre. Elle claque des dents et jure comme un charretier.',
              rate: 'le froid repousse le personnage. Un autre peut essayer avant les prochaines attaques de l’ennemi.'
            },
            {
              quoi: 'Rester sur la machine',
              suite: 'Le portail se referme sur Silene et elle meurt. Si elle n’était pas du voyage, personne ne ferme le portail et un garde de plus entre au troisième tour. Il n’a pas de tissu dans la manche.'
            }
          ]}
        />

        <BookHeading>Sous le feu de l’Oiseau du soleil</BookHeading>
        <p>
          Au début du quatrième tour, une voix sort du fragment. C’est Irius, à bord de l’Espoir de Cyrodiil, ou la
          jeune mage Aude si Irius est mort. « Leur navire descend sur vous, il va tirer ! Je peux nous mettre en
          travers, mais dites-le maintenant ! » Derrière, on entend courir l’équipage.
        </p>
        <p>
          À bord du navire doré, les mages de Vaelion ont un ordre : si la machine répond à quelqu’un d’autre, ils font
          tomber le plafond, même sur leur maître. Rappelez aux joueurs combien de Coque il reste à leur vaisseau. Il en
          faut au moins 2 pour rentrer.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui à l’équipage',
              prix: '2 points de Coque',
              suite: 'Un choc énorme, très loin au-dessus. Un peu de poussière tombe, et c’est tout.'
            },
            {
              quoi: 'Refuser',
              suite: 'Après les attaques de l’ennemi, le plafond s’écroule par morceaux. Chaque personnage fait un jet d’Athlétisme DD 15 et prend 1d10 dégâts s’il rate. Un vaisseau à 0 ou 1 de Coque ne peut plus décoller pour s’interposer. Dans ce cas, le plafond tombe de toute façon.'
            }
          ]}
        />
        <p>
          Si le Thalmor a emporté du verre de garde au scénario 11, son navire revient au sixième tour et la voix repose
          la question.
        </p>
        <RuleBox title="Un second colosse dans le ciel" label="Option, invention de campagne">
          <p>
            Pour les tables qui aiment Morrowind. Au quatrième tour, une masse de laiton percute l’Oiseau du soleil
            avant qu’il tire. C’est Akulakhan, un second colosse, piloté par le Nérévarine, le héros de Morrowind.
            Dans la salle, on sent le choc et le tir ne vient jamais.
          </p>
          <p>
            Dans les jeux, le Nérévarine a détruit Akulakhan. Son rôle de pilote vient d’un texte apocryphe,{' '}
            <em>Landfall: Day One</em>.
          </p>
        </RuleBox>

        <BookHeading>L’appel des élèves morts</BookHeading>
        <p>
          À 24 de Santé, ou dès que la cinquième case est remplie, Vaelion change. Il ne se protège plus et n’écoute
          plus personne. Il marche vers le fragment en appelant ses élèves par leurs prénoms, dans l’ordre où il faisait
          l’appel. Sa Garde tombe à 13, son Attaque monte à 18.
        </p>
        <p>
          Les gardes s’arrêtent de se battre, Larethil aussi. Ils connaissaient ces noms. Ils regardent leur maître et
          ils ont de la peine pour lui.
        </p>
        <p>
          À chaque tour, son premier éclair vise toujours le personnage qui travaille sur la machine. Au lieu de lancer
          le second, il essaie d’arracher le cristal.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder l’encoche',
              test: 'Combat au contact, Défense ou Athlétisme contre 18',
              suite: 'Le personnage posté devant l’encoche repousse Vaelion. Ce jet ne prend pas son action.',
              rate: 'Vaelion arrache le cristal. Il l’arrache aussi, sans jet, si personne ne garde l’encoche.'
            },
            {
              quoi: 'Lui reprendre le cristal',
              test: 'Combat au contact, Athlétisme ou Vol à la tire contre 13',
              prix: 'une action',
              suite: 'Le personnage remet aussitôt le fragment dans l’encoche. La machine garde son élan pendant un tour sans cristal, et les autres peuvent encore remplir une case.',
              rate: 'Vaelion s’accroche. S’il a encore le cristal à son tour suivant, le Pylône s’arrête et plus aucune case ne se remplit tant qu’on ne le lui a pas repris. Les gardes se remettent aussi à se battre, et ils agissent avant tout le monde.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour, à toute distance, sur deux cibles. À 24 de Santé ou à la cinquième case : Garde 13, Attaque 18.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux avec Larethil', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Un de moins si les lames tournaient à leur passage. Un morceau de tissu dans la manche.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Présente si elle est sortie libre du scénario 11.' }
        ]}
      />

      <BookSection title="Le souvenir qui retient le monde">
        <p>
          Pour les deux dernières cases, un personnage pose la main sur la colonne et pense au vrai monde, celui qu’il
          connaît, avec ses défauts. Avant de lancer le dé, demandez au joueur un détail précis, puis un autre à l’un de
          ses compagnons, même en plein combat. La colonne entend tout ce qu’on dit autour d’elle.
        </p>
        <p>
          Si la table sèche, rappelez l’auberge de Mara-Lys à Puits-Maigre, la forge de Hadring ou le port d’Anvil un
          matin de marché. Les ancres marchent très bien aussi.
        </p>
        <p>
          À la sixième case, arrêtez le combat au milieu des coups. Les blessés à terre sont hors de danger. Lisez ce
          texte.
        </p>
        <ALire>
          <p>
            Le chant de la colonne devient une seule note, très claire. Vous la sentez dans vos dents. Une image de Nirn
            s’allume au-dessus des anneaux, grande comme la salle. Il fait nuit sur Cyrodiil. Vous reconnaissez le
            fleuve.
          </p>
          <p>
            Le colosse est dans la plaine, arrêté au milieu d’un pas. Son pied est levé au-dessus d’un village entier.
            Des gens courent dans les rues avec des lanternes. L’un d’eux ralentit, se retourne et lève sa lumière. Les
            autres s’arrêtent à leur tour et regardent en l’air.
          </p>
        </ALire>

        <BookHeading>Les dernières forces de Vaelion</BookHeading>
        <p>
          Vaelion voit la même image. Ses gardes baissent leurs armes et lui n’attaque plus personne, mais il marche
          encore vers la colonne pour y poser la main et tout recommencer.
        </p>
        <p>
          Demandez au joueur le plus proche ce qu’il fait. Qu’il le retienne ou qu’il le frappe, ça suffit, sans jet.
          L’archimage tombe à genoux. S’il était déjà à 0 de Santé, il est couché au pied de la colonne et il respire
          encore.
        </p>
        <p>
          « J’avais une élève, Ilmiril. Elle ne voulait pas partir. Elle est venue me le dire dans mon bureau. » Il
          reprend son souffle. « Je l’ai laissée sur la liste. »
        </p>
        <p>Le groupe décide de l’achever, de le soigner ou de le laisser là.</p>

        <Autrement titre="Si Vaelion tombe avant la sixième case">
          <p>
            Ses gardes se rendent, Larethil comprise, et son navire ne tire plus. Rangez les dés. Laissez le groupe
            raconter les étapes qui manquent, avec ses souvenirs de Nirn pour la dernière, puis lisez le texte du
            colosse arrêté.
          </p>
        </Autrement>
        <Autrement titre="Si tous les personnages sont à terre">
          <p>
            Vaelion enjambe les corps et finit de préparer la machine. Il pose la main sur la colonne et pense à ses
            élèves. Mais il les voit vivants et morts à la fois, et le Pylône ne sait pas quelle histoire choisir.
          </p>
          <p>
            La lueur blanche fait le tour de la salle et s’arrête sur un visage. Demandez à ce joueur à quoi pense son
            personnage, étendu par terre.
          </p>
          <p>
            La machine choisit ce souvenir-là, et le choc jette Vaelion au sol, à 0 de Santé. Lisez le texte du colosse
            arrêté. Les gardes ont lâché leurs armes et relèvent les blessés. Tous ceux qui étaient encore en vie se
            réveillent avec 1 point de Santé.
          </p>
          <p>
            Le personnage choisi reçoit une Blessure de plus, qui ne peut pas le tuer, et il entendra penser le Pylône
            jusqu’à la fin de la campagne. Des heures ont passé. L’horloge du scénario 15 aura 4 crans au lieu de 6.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe remonte le puits">
          <p>
            S’il emporte le fragment, il peut souffler dix minutes dans l’observatoire pendant que Vaelion l’attend en
            bas. À son retour, les cases sont toujours remplies. Le combat reprend au tour où il s’était arrêté, et
            l’ennemi agit le premier. Ça ne marche qu’une fois.
          </p>
          <p>
            S’il laisse le fragment en bas, Vaelion a tout ce qu’il lui faut. Prévenez les joueurs que la campagne
            s’arrête, puis jouez la même fin que pour un groupe qui accepte son offre.
          </p>
        </Autrement>
        <Autrement titre="Si quelqu’un détruit le fragment">
          <p>
            Prévenez-le avant : sans le fragment, plus personne ne pourra réveiller la machine. S’il le casse quand
            même, Vaelion s’assoit au pied de la colonne et ses gardes baissent leurs armes. Rien ne retiendra le
            colosse. Allez au scénario 15, à « L’aube sans réponse ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une seule nuit avant l’aube">
        <p>
          Gardez un quart d’heure pour cette dernière scène. Les joueurs croient sans doute qu’ils ont gagné la
          campagne. Même si Jazhira leur a dit que le cristal ne tient qu’une nuit, la bataille le leur a fait oublier.
        </p>
        <ALire>
          <p>
            Vous n’entendez plus que la note de la colonne et votre propre souffle. La poussière retombe lentement. Au
            loin, un choc sourd fait trembler la roche. Le navire doré vient de tomber quelque part dans la cendre.
          </p>
          <p>
            L’image de Nirn tourne au-dessus de vous. À l’est, au bord de la mer, il y a maintenant une ligne claire.
            Des lettres s’allument une par une sur le cristal : « Tenu jusqu’à l’aube. »
          </p>
        </ALire>
        <p>
          La voix d’Irius sort du fragment. « Il s’est arrêté. Vous l’avez vraiment arrêté. » Puis il ne dit plus rien
          pendant un moment. « Il y a quelque chose d’écrit, non ? Lisez-le-moi. »
        </p>
        <p>Laissez un joueur lire l’inscription à voix haute.</p>
        <p>
          « C’est ce que je craignais. Votre cristal donne de la force au Pylône pour une nuit. Au matin, il sera vide,
          le soleil effacera la lune et le colosse finira son pas. »
        </p>
        <p>
          Quelqu’un demandera ce qui se passe la nuit d’après. « C’est la nouvelle lune. Plus de Masser du tout. Il
          marchera trois jours et trois nuits, et après ça il n’y aura plus grand-chose à sauver. Soignez-vous,
          asseyez-vous. J’arrive. On a jusqu’à l’aube pour trouver mieux. »
        </p>
        <p>
          Les personnages tiennent le Pylône et ils n’ont plus d’ennemi. Sur l’image, sous le pied levé, les gens du
          village commencent à charger des charrettes. Le scénario 15 reprend dans cette salle, quelques minutes plus
          tard.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Calara ou Helvion explique la même chose. S’ils ne sont pas là, Vaelion s’en charge, assis contre le mur, et
            la lumière ne pâlit pas. S’il est mort lui aussi, dites-le vous-même aux joueurs, en leur montrant la ligne
            claire sur l’image.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est restée jusqu’au bout">
          <p>
            Pendant que tout le monde regardait l’image, elle a remonté le puits. Elle marche vers l’épave de l’Oiseau
            du soleil, à une heure de là, où quelques mages attendent sans aucune envie de se battre.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il reste de la bataille">
        <p>
          Cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée
          ce soir.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le Pylône est éveillé et au moins un personnage est resté debout.', change: 'Le Numidium est figé jusqu’à l’aube. L’horloge de la dernière nuit aura 6 crans.', quand: 'Scénario 15' },
            { fait: 'Tous les personnages sont tombés.', change: 'La machine s’est servie du souvenir de l’un d’eux, et des heures ont passé. L’horloge n’aura que 4 crans.', quand: 'Scénario 15' },
            { fait: 'Vaelion est vivant.', change: 'Il ne se battra plus. Il proposera de s’asseoir dans le siège du Pylône, et cette offre cache un danger.', quand: 'Scénario 15' },
            { fait: 'Vaelion est mort.', change: 'On trouvera dans sa manche un carnet où il a noté le prix de la machine.', quand: 'Scénario 15' },
            { fait: 'Larethil a quitté la salle.', change: 'Elle attend dans l’observatoire, son arme posée devant elle. Elle demandera une place à bord.', quand: 'Scénario 15' },
            { fait: 'Larethil est restée avec Vaelion et elle a survécu.', change: 'Elle s’est réfugiée dans l’épave. Elle ne reviendra pas se battre.', quand: 'Scénario 15' },
            { fait: 'Silene est morte en fermant le portail.', change: 'Elle voulait détruire la machine. Pendant la discussion, vous rappellerez son avis à sa place.', quand: 'Scénario 15' },
            { fait: 'Le fragment est détruit ou perdu.', change: 'Le Pylône ne se réveillera plus et le colosse continue sa route.', quand: 'Scénario 15' },
            { fait: 'L’Espoir de Cyrodiil a pris le tir.', change: 'Il a perdu 2 points de Coque à chaque fois. Il lui en faut 2 pour rentrer, et le réparer prendra du temps.', quand: 'Scénario 15' },
            { fait: 'L’Oiseau du soleil s’est écrasé.', change: 'Il ne volera plus. Son épave est à une heure de marche, et ses pièces peuvent servir à réparer.', quand: 'Scénario 15' },
            { fait: 'Les lames tournent encore dans le puits.', change: 'Athlétisme DD 14 pour remonter jusqu’au volant et les arrêter, ou 1d10 dégâts.', quand: 'Scénario 15' },
            { fait: 'Un personnage a refusé la vie que Vaelion lui offrait.', change: 'Notez sa réponse. Elle aidera le joueur à raconter ce qu’il est devenu.', quand: 'Épilogues du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
