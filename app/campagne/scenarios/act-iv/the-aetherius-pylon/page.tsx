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
      <BookSection title="Deux façons de sauver le monde">
        <p>
          Au fond du puits se dresse la machine que tout le monde cherche depuis des mois. Si les personnages
          parviennent à l’éveiller, le Numidium se figera là où il se trouve et ils auront le temps de décider de son
          sort. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> arrive au même moment avec une petite
          garde, et il a pour cette machine un projet beaucoup plus vaste.
        </p>
        <p>
          Il faut que vous compreniez cet homme avant de le jouer. À la fin de la Grande Guerre, Vaelion enseignait à
          Alinor. On lui a demandé ses meilleurs élèves pour l’armée de Cyrodiil, il en a choisi soixante lui-même, et
          l’armée a été anéantie sous les murs de la Cité impériale. Quatre sont rentrés. Il a cherché longtemps qui
          était responsable. Il est remonté au Traité, puis à la guerre, puis à Tiber Septim, qui avait soumis
          l’Archipel en lâchant sur lui le Numidium, et il en est arrivé à une conclusion très simple. Il fallait que
          l’Empire n’ait jamais existé.
        </p>
        <p>
          Le Pylône maintient le monde dans une seule histoire. Vaelion veut s’en servir pour en choisir une autre,
          dans laquelle personne n’a fondé cet Empire ni construit ce colosse. Il a horreur du Numidium, et il ne
          l’a reconstitué que parce que ses pas fragilisent l’histoire et la rendent plus facile à changer. Il sait
          combien de villes cela a coûté. Il se dit qu’elles seront rendues avec le reste. Son erreur, et les
          joueurs peuvent la lui montrer, c’est qu’il compte pour rien tous ceux qui n’existeraient plus.
        </p>
      </BookSection>

      <BookSection title="Combien de temps avant lui ?">
        <p>
          Calculez combien de tours le groupe aura devant lui avant l’arrivée de l’archimage. La base est de 1.
          Ajoutez 1 si les personnages sont entrés sans dormir au scénario 13, et encore 1 s’ils ont aligné les
          anneaux de la porte et la referment derrière eux. Ajoutez 1 si Lucan Meroval a été pris au scénario 11,
          puisqu’ils s’attendaient à cette visite et ont encombré le puits. Retirez 1 si le glyphe du kynreeve est
          resté sur la coque. À 0, Vaelion descend le puits sur leurs talons.
        </p>
        <p>
          Vérifiez aussi deux choses dans vos notes. L’ennemi joue avant tout le monde à son premier tour si la ligne
          du cratère a été allumée avec le fragment, ou si le Thalmor a obtenu la tablette ou sa copie au scénario 7,
          car Vaelion a pu étudier la route et le plan des lieux. Et si le Domaine a emporté du verre de garde au
          scénario 11, l’Oiseau du soleil tirera deux fois.
        </p>
        <RuleBox title="Ce que les alliés peuvent faire" label="Règle">
          <p>
            Chaque allié présent agit une fois dans la scène, quand un joueur le lui demande.{' '}
            <Pnj slug="magister-calara-vorian">Calara</Pnj> offre une réussite en résonance et{' '}
            <Pnj slug="master-artificer-helvion-sarn">Helvion</Pnj> une réussite en mécanique.{' '}
            <Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj> occupe un garde jusqu’à la fin du combat.{' '}
            <Pnj slug="whisper-agent-silene-noct">Silene</Pnj> surveille les abords de la salle, ce qui comptera quand
            le portail s’ouvrira. <Pnj slug="mananaut-savant-irius-quill">Irius</Pnj> est resté au vaisseau, mais sa
            voix passe par le fragment, que le cœur du navire fait chanter, et il donne +2 à un test de Sang-froid.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au fond du puits">
        <p>
          On descend par bonds, d’un palier à l’autre. De grandes lames de pierre traversent le puits, réglées pour un
          monde où l’on tombe lentement. Elles sont à l’arrêt, à moins que le groupe ne se soit battu contre les
          sentinelles. Dans ce cas elles tournent, et chacun teste son Athlétisme DD 14 ou encaisse 1d10 dégâts.
        </p>
        <p>
          Un volant de pierre les commande depuis le premier palier. Il faut un test de Crochetage DD 15 pour le
          manœuvrer, et un échec coûte 1d6 dégâts sans rien changer. Si on arrête les lames, la descente et la
          remontée se feront tranquillement. Si on les met en marche derrière soi, Vaelion y perdra un garde, mais il
          faudra repasser entre elles pour sortir.
        </p>
        <p>
          Une phrase est gravée au-dessus du dernier palier : « Ici, ce que vous dites est entendu. » Vous pouvez
          l’expliquer aux joueurs dès qu’ils la lisent à voix haute. Quand quelqu’un ment dans la salle du Pylône, les
          rayons pâlissent un instant et tout le monde le voit. Vaelion le sait aussi.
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
          Aidez les joueurs à comprendre la machine et ne leur demandez aucun test pour cela. Le fragment vibre plus
          fort près d’une encoche située au pied de la colonne, à découvert, qui a exactement sa taille. Les rayons
          dessinent les phases des lunes sur les murs. Les anneaux se poussent à l’épaule, et l’on s’envole si on les
          lâche. Prévenez-les enfin que traverser un rayon inflige 1d10 dégâts, et qu’une lentille cassée suffit à en
          dévier un.
        </p>
        <RuleBox title="Éveiller le Pylône" label="Règle">
          <p>
            L’éveil comporte trois étapes, et chacune demande deux réussites à DD 15. L’étape mécanique consiste à
            pousser les anneaux, avec Athlétisme ou Crochetage. La résonance consiste à accorder le fragment dans son
            encoche, avec Savoir (ciel ou Dwemers) ou Altération. La dernière étape demande de tenir en pensée l’image
            d’un seul monde, avec Sang-froid, et n’est possible que lorsque les deux autres sont terminées.
          </p>
          <p>
            Un test remplace l’action du personnage. La machine n’accepte qu’une réussite par tour, si bien qu’on peut
            se mettre à deux ou trois sur les anneaux pour assurer le résultat pendant que les autres se battent. Les
            réussites offertes par un allié ou par le motif d’un garde s’ajoutent à celle du tour.
          </p>
          <p>
            Rater de 1 à 4 points compte comme une réussite, avec 1d6 dégâts ou un objet perdu. Rater davantage fait
            revenir l’anneau en arrière et le personnage dérive jusqu’à son prochain tour. Les réussites acquises ne
            se perdent jamais. Les +2 obtenus à la bibliothèque et à l’observatoire s’appliquent ici, de même que les
            relances de Sang-froid offertes par Jazhira ou par le souvenir de Livia.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La conversation">
        <p>
          On entend d’abord des pas dans le puits, réguliers, sans hâte. Vaelion Sul entre avec trois gardes. Il est
          grand et mince, avec des cheveux blancs attachés dans le cou et le visage marqué d’un homme qui a beaucoup
          travaillé ces derniers temps. Sa robe est cousue de protections contre le Vide et l’ourlet en est gris de
          cendre. Il s’arrête, il regarde la colonne, et pendant un instant il ne s’occupe pas du tout du groupe. Si{' '}
          <Pnj slug="justiciar-larethil">Larethil</Pnj> a survécu au Marais noir, elle remplace l’un des gardes et ne
          porte plus son masque.
        </p>
        <p>
          « J’ai étudié ce lieu pendant onze ans, dit-il enfin. Je ne pensais pas qu’il serait si beau. » Il se tourne
          vers les personnages et lève une main pour que ses gardes n’avancent pas. « Vous êtes arrivés avant moi. Je
          vous dois au moins une explication. Est-ce que vous voulez bien m’écouter ? »
        </p>
        <p>
          Jouez cette scène comme un vrai débat. Il écoute, il reconnaît quand un argument est bon, et il a réfléchi
          à presque tout ce qu’on peut lui dire. Si on lui reproche les villes détruites, il ne nie pas. « Des
          villes, oui, et beaucoup de villages. Je connais leurs noms. Dans une heure, elles seront debout et
          personne n’y aura jamais eu peur. Tous leurs habitants seront chez eux, vous comprenez ? Tous, même ceux
          dont on n’a rien retrouvé. »
        </p>
        <p>
          Si on lui demande de quel droit, il répond par une question. « Vous avez tous perdu quelqu’un à cause de
          cette guerre, ou de la précédente. Si l’on vous donnait le moyen de le retrouver, est-ce que vous iriez
          demander la permission ? »
        </p>
        <p>
          Et si un joueur pense aux enfants nés depuis, aux couples qui ne se seraient pas rencontrés, il met du
          temps à répondre. « J’y ai pensé, finit-il par dire. Ils ne souffriront pas. Ils n’auront pas été là. »
        </p>
        <p>« Vous vous entendez parler ? » demande Calara, si elle est présente.</p>
        <p>« Oui, magistère. J’ai eu soixante élèves, et eux ont souffert. »</p>
        <p>
          Il finit par faire son offre, en s’adressant à celui des personnages qu’il connaît le mieux. Servez-vous
          de la vision de la serre ou de la raison pour laquelle on l’avait arrêté. « Il existe une histoire où l’on
          n’est jamais venu vous chercher. Vous habitez toujours la même maison, vous avez vieilli dedans, et vous
          ne savez pas qui je suis. Je peux choisir celle-là. Il suffit que vous vous écartiez. » Il ne ment pas, et
          les rayons ne pâlissent pas. Attendez la réponse du joueur avant d’enchaîner, même si les autres ont déjà
          la leur.
        </p>
        <p>
          Cette conversation dure un tour. Un test de Discours DD 16 permet d’en gagner un deuxième, pendant lequel
          les autres travaillent sur la machine sous ses yeux. Il s’en aperçoit, bien entendu, et il incline la tête
          pour montrer qu’il l’a vu. Un joueur peut aussi se tourner vers Larethil et lui demander si elle a une
          place dans cette histoire-là. Elle ne répond pas et se tourne vers Vaelion, à qui elle n’a jamais osé
          poser la question.
        </p>
        <p>« Bien sûr », répond-il, et toute la salle pâlit.</p>
        <p>« Et mes sœurs ? » demande Larethil.</p>
        <p>
          Cette fois, il ne dit rien. Un test de Discours DD 15 la décide à quitter la salle. Si le test est raté,
          elle reste, parce qu’elle doit toute sa carrière à cet homme et qu’elle a trop fait en son nom pour
          s’arrêter là. C’est elle qui frappera la première. Quant aux joueurs qui préfèrent attaquer tout de suite,
          ils ne peuvent pas surprendre Vaelion, mais ils choisissent leur première cible.
        </p>
      </BookSection>

      <BookSection title="Se battre et travailler en même temps">
        <p>
          Le combat n’a rien d’un duel. Il faut que des gens continuent de pousser des anneaux et de lire des inscriptions
          pendant que d’autres se battent autour d’eux, et tout le monde voudrait être aux deux endroits à la fois. Vaelion
          l’a compris avant les joueurs et il s’en prend d’abord à celui qui touche à la machine. Un personnage blessé en plein
          travail doit réussir un test d’Athlétisme DD 13 ou lâcher prise. Dites-le dès le premier tour, afin que le groupe
          puisse décider qui protège qui.
        </p>
        <p>
          Les gardes ne sont pas des fanatiques. Ils ont suivi l’archimage jusqu’ici parce qu’il les a presque tous instruits,
          et ils ont aussi peur que les personnages. Quand le premier tombe, sa manche se déchire et laisse voir un morceau de
          tissu couvert de signes, cousu à petits points dans la doublure. C’est une partie du motif d’éveil. Vaelion l’avait
          répartie entre eux au cas où il mourrait avant d’avoir fini, si bien que chacun porte sur lui de quoi terminer le
          travail. Ramasser ce morceau et le lire prend une action et donne une réussite à l’étape de votre choix.
        </p>
        <p>
          Au deuxième tour de Vaelion, l’air se met à trembler au bord de la salle et un portail commence à s’ouvrir. Si Silene
          est là, elle a déjà traversé la moitié de la pièce avant que les autres comprennent ce qu’ils regardent. « Occupez-vous
          de la machine ! crie-t-elle. Je m’en charge, allez ! » Elle attrape le bord du passage à mains nues pour le refermer.
          On peut l’aider avec un test d’Athlétisme, d’Altération ou de Conjuration DD 15. Elle en revient alors couverte de
          givre, elle claque des dents et elle jure comme un docker. Si personne ne bouge, le portail se referme sur elle, et il
          n’en reste rien. En son absence, un personnage doit s’en occuper, faute de quoi un soldat de plus entre dans la salle.
        </p>
        <p>
          Au quatrième tour, c’est du ciel que vient le danger. L’Oiseau du soleil plonge vers le cratère et, dans le fragment,
          on entend la voix d’Irius, de Calara ou du mage resté à la barre, hachée par les parasites. « Il va vous tirer dessus !
          Je peux nous mettre entre vous et lui, mais il faut me le dire maintenant ! » On entend aussi, derrière, les gens de
          l’équipage qui courent sur le pont. Ils savent très bien ce que cela veut dire. Si les joueurs acceptent, l’Espoir de
          Cyrodiil s’interpose et perd 2 points de Coque. S’ils refusent, ou si le navire est couché dans la cendre et ne peut
          pas décoller, c’est la salle qui encaisse le tir, et chacun subit 1d10 dégâts à moins de réussir un test d’Athlétisme
          DD 15. Si le Domaine a du verre de garde, la même question se pose de nouveau au sixième tour.
        </p>
        <p>
          Quand Vaelion a perdu la moitié de sa Santé, quelque chose lâche en lui. Il cesse de se protéger et il ne parle plus
          aux personnages. Il appelle ses élèves par leurs prénoms, l’un après l’autre, sur le ton d’un professeur qui fait
          l’appel, et il marche droit sur le fragment pour l’arracher. Sa Garde tombe à 13 et son Attaque monte à 18. S’il tient
          le fragment au début de son tour, ses gardes reprennent l’initiative et l’éveil s’arrête jusqu’à ce qu’on le lui
          reprenne. Ceux de ses hommes qui sont encore debout le regardent faire, et ce qu’ils voient leur fait de la peine.
        </p>
        <RuleBox title="Un second colosse" label="Option, invention de campagne">
          <p>
            Si votre table aime les textes les plus étranges de l’univers, une masse de laiton peut surgir au
            quatrième tour et percuter l’Oiseau du soleil. C’est Akulakhan, relevé et piloté par le Nérévarine.
            Personne ne le voit de près. On sent un choc énorme dans la pierre, puis plus rien, et ni le vaisseau ni
            la salle ne subissent de tir. Dans les jeux, le Nérévarine a mis fin au projet Akulakhan. Son rôle de
            pilote vient d’un texte apocryphe, <em>Landfall: Day One</em>. Par défaut, c’est bien l’Espoir de Cyrodiil
            qui retient l’Oiseau du soleil.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="L’éveil">
        <p>
          Pour l’étape de l’esprit, demandez aux joueurs de décrire chacun un détail vrai de Nirn, un endroit ou un
          geste qu’ils ont vu pendant la campagne. Quelqu’un parlera peut-être de Puits-Maigre, ou du port d’Anvil
          au petit matin. Ils comprendront d’eux-mêmes qu’ils sont en train de répondre à Vaelion.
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
          Si Vaelion est toujours debout, sa robe perd ses protections (Garde 12) et les gardes qui lui restent
          baissent les yeux. Il ne se rendra pas. À 0 de Santé, il est à terre et respire encore, et les personnages
          décident s’ils l’achèvent, le soignent ou le laissent là. « Il y avait une fille, Ilmiril, murmure-t-il si
          quelqu’un s’approche. Elle ne voulait pas partir. Elle est venue me le dire dans mon bureau, et je l’ai
          laissée sur la liste. » S’il survit, il aura une dernière proposition à faire au scénario 15.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Pousser un anneau',
            competence: 'Athlétisme ou Crochetage',
            dd: 15,
            reussite: 'L’anneau s’enclenche. Comptez une réussite.',
            echec: 'Il revient d’un coup. Le personnage s’envole vers les rayons, et un compagnon peut le rattraper.'
          },
          {
            situation: 'Accorder le fragment',
            competence: 'Savoir (ciel ou Dwemers) ou Altération',
            dd: 15,
            reussite: 'Le Pylône change de note. Comptez une réussite.',
            echec: 'Le fragment saute de son encoche et flotte dans la salle, à portée de l’ennemi le plus proche.'
          },
          {
            situation: 'Tenir l’image d’un seul monde',
            competence: 'Sang-froid',
            dd: 15,
            reussite: 'Le joueur décrit un détail vrai de Nirn. Comptez une réussite.',
            echec: 'Il voit deux versions de ce détail et ne sait plus laquelle est la sienne. Il subit -2 jusqu’à ce qu’un allié dise son ancre.'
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
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux avec Larethil', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Soldat du Thalmor. Porte un morceau du motif d’éveil.' },
          { nom: 'Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Elle n’est là que si elle a survécu au scénario 11.' }
        ]}
      />

      <BookSection title="Quelques heures de répit">
        <p>
          Le Pylône est éveillé et le Numidium est figé, mais une inscription s’allume sur la colonne, que tout le
          monde peut lire : « Tenu jusqu’à l’aube ». Sur l’image de Nirn, la ligne du jour avance vers le colosse.
          Quand elle l’atteindra, Masser se couchera pour lui, et demain ce sera la nouvelle lune. C’est une bonne
          dernière image pour la séance. Notez aussi que l’Oiseau du soleil, privé de son maître, s’est couché dans la
          cendre à une heure de marche. Son épave peut servir.
        </p>
        <p>
          Si tous les personnages sont tombés, l’histoire continue quand même. Le Pylône s’accroche à l’un d’eux pour
          terminer l’éveil, et le choc terrasse Vaelion au moment où il touchait la colonne. Ce personnage se réveille
          avec une Blessure et entend la machine penser. Au scénario 15, la fenêtre aura 2 crans de moins.
        </p>
        <p>
          Il se peut enfin que les joueurs acceptent l’offre de Vaelion, ou qu’ils s’enfuient. Ils se réveillent alors
          chez eux, dans un monde sans Empire, et l’un d’eux se souvient des autres. C’est une fin très triste et un
          excellent début de campagne, si la table a envie de la jouer.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
