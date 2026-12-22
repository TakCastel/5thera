import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'La Rumeur de Marche-Airain' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-rumor-of-walk-brass">
      <BookSection title="Ce que racontent les soldats">
        <p>
          Le groupe a quitté la côte avec le cœur de son vaisseau et rentre au bastion. La route est longue, elle
          est pleine de réfugiés et de troupes, et partout l’on parle d’un géant de laiton. Seulement, aucun récit
          ne concorde. Il serait apparu au sud, ou bien à l’est, hier, ou la semaine d’avant. Les gens se fâchent
          quand on les contredit, car chacun est certain de ce qu’il a vu.
        </p>
        <p>
          Ils ont tous raison. Le géant s’appelle le Numidium. Les Dwemers l’ont construit, Tiber Septim s’en est
          servi pour conquérir Tamriel, et le Thalmor vient de le remettre debout. Il marche par à-coups, et chacun
          de ses pas laisse derrière lui un morceau du monde qui s’est passé de deux façons à la fois. Les
          personnages vont le vivre eux-mêmes. Ensuite, ils devront convaincre leurs alliés que la solution se
          trouve sur Masser, la grande lune rouge, et qu’il faut y être avant la prochaine nouvelle lune.
        </p>
        <RuleBox title="Pourquoi le colosse est revenu" label="Canon et invention de campagne">
          <p>
            Voici ce que disent les jeux : en 417 de la Troisième Ère, l’activation du Numidium a provoqué une
            Cassure du Dragon, que l’on nomme la Distorsion de l’Ouest. Plusieurs victoires incompatibles ont toutes
            eu lieu, puis le monde s’est recousu tant bien que mal.
          </p>
          <p>
            Voici ce que la campagne ajoute : chacune de ces réalités a gardé un éclat du colosse. Le Thalmor les a
            récoltés et réunis sur son chantier de la côte d’Alinor. Comme les morceaux ne viennent pas tout à fait
            du même monde, l’ensemble tient mal, et le Numidium n’existe que par intermittence.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant la nouvelle lune">
        <p>
          Il reste environ trois semaines. Tracez une horloge de huit cases et posez-la sur la table. Elle servira
          surtout au scénario suivant, où les trois voyages en prennent cinq à eux seuls. Pendant celui-ci, les
          erreurs, les détours et une éventuelle attaque sur Alinor en cochent quelques-unes, mais jamais plus de
          deux en tout. Une fois cette limite atteinte, un retard supplémentaire ne coûte plus de case. Faites-le
          payer autrement, avec un ouvrier qui quitte le chantier ou une promesse de plus à tenir.
        </p>
        <p>
          Relisez aussi les accords conclus au scénario 8. Tous les commanditaires encore liés au groupe seront au
          bastion, y compris ceux qu’il a trompés. Si les personnages travaillent seuls, leur chantier clandestin a
          tout de même attiré un curieux, <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, arrivé un soir
          avec une malle de livres et plus un sou en poche.
        </p>
      </BookSection>

      <BookSection title="L’auberge du pont">
        <p>
          À mi-chemin, le groupe s’arrête dans une auberge au bord de la Strid. La salle est basse, il y fait bon,
          et la rivière en crue passe à dix pas de la porte. Une cloche sert à appeler le passeur quand le pont est
          fermé.
        </p>
        <p>
          Livia Cento dîne à la table voisine et finit vite par s’installer à celle du groupe. C’est une courrière
          de la Légion, une grande fille rousse de vingt-huit ans, crottée jusqu’aux genoux. Elle porte une dépêche
          urgente dans une sacoche qu’elle garde contre elle en mangeant. Elle adore les cartes et elle y joue très
          mal.
        </p>
        <p>« Vous avez des enfants, vous ? » demande-t-elle en distribuant.</p>
        <p>« Vous venez de vous donner cinq cartes », remarque son voisin.</p>
        <p>
          « Ah bon ? Pardon. » Elle en repose une au hasard. « Moi j’ai une fille, Junia. Quatre ans. C’est ma mère
          qui la garde, et la dernière fois que je suis rentrée, la petite lui a demandé qui j’étais. Alors j’ai
          demandé un poste fixe à Skingrad. Si celle-là arrive à l’heure, dit-elle en tapant sur la sacoche, ils me
          le donnent. »
        </p>
        <p>
          Jouez ce repas avec toute la table, parce que la suite n’a d’intérêt que si les joueurs aiment
          bien Livia. Arrêtez-vous au premier coup sourd dans le sol, quand les verres glissent tous du même côté.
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
          Séparez alors les joueurs en deux moitiés, emmenez-les à l’écart l’une après l’autre et racontez à chacune
          sa version de la nuit. À la première, dites que le pont a tenu quelques minutes. Une famille était en
          train de traverser et Livia a retenu la corde pour elle. Elle a fourré la dépêche dans la main de l’un des
          personnages, puis la crue l’a emportée. À la seconde, dites que le pont était déjà tombé. Livia est restée
          au sec avec eux et ils ont joué aux cartes jusqu’à l’aube. La dépêche n’a pas quitté sa sacoche.
        </p>
        <p>
          Réunissez ensuite tout le monde au petit déjeuner et laissez les joueurs se contredire. Ne tranchez pas.
          Au bout de quelques minutes, donnez les preuves : la dépêche est dans la poche du personnage à qui Livia
          l’a confiée, encore humide. Et Livia descend l’escalier en bâillant.
        </p>
        <p>« Qui a pris ma sacoche ? Ce n’est pas drôle, je dois être à Skingrad ce soir. »</p>
        <p>
          Chacun teste alors son Sang-froid. Les deux nuits ne peuvent pas durer ensemble, et cela se voit déjà.
          L’encre pâlit quand Livia s’approche du papier, et c’est Livia qui pâlit quand quelqu’un se met à lire.
          Elle s’en aperçoit en regardant ses mains, et elle a très peur. Le groupe doit se mettre d’accord sur ce
          qui s’est passé.
        </p>
        <p>
          S’il garde la dépêche, il possède la liste des quarantaines ordonnées par le Thalmor, avec les lieux et
          les dates. Il sait quelles routes éviter, et vous ajoutez une neuvième case à l’horloge. Il reste une
          assiette de trop sur la table. L’aubergiste la regarde, essaie de se rappeler pour qui il l’avait mise,
          puis la remporte en cuisine.
        </p>
        <p>
          S’il garde Livia, la feuille devient blanche, et le poste de Skingrad s’envole avec elle. La courrière
          comprend ce qu’on a choisi pour elle, et ce qu’on a perdu. Encore secouée, elle accompagne le groupe
          jusqu’au bastion. Une fois dans la campagne, face à une distorsion, un personnage pourra relancer un test
          de Sang-froid en pensant à elle. Et si les joueurs refusent de choisir, le monde s’en charge à midi.
          Lancez un dé, pair pour la dépêche et impair pour Livia. Tout le monde se souviendra des deux nuits, mais
          personne n’obtient l’avantage.
        </p>
      </BookSection>

      <BookSection title="Un colporteur, une nonne et un garçon d’écurie">
        <p>
          Sur la fin du trajet, trois personnes suivent le groupe et se relaient. Elles notent où il dort et à qui
          il parle, pour le compte de <Pnj slug="agent-vaelor">Vaelor</Pnj>. Une fois qu’on les a repérées, on peut
          les semer dans les vignes de Skingrad ou attraper le colporteur, un pauvre homme qui connaît un point de
          dépôt et rien d’autre. On peut aussi les entraîner sur une fausse piste jusqu’à un fort vide. Cette ruse
          demande un volontaire et un test de Discours ou d’Illusion DD 13. Si elle échoue, elle coûte une case.
        </p>
        <p>
          Le point de dépôt est un tronc d’aumônes, dans une chapelle de Skingrad. Vaelor vient le relever lui-même
          à la nuit tombée, et c’est la seule fois de l’acte où l’on peut le rencontrer. S’il est mort à l’acte II,
          son successeur vient à sa place. Quand on l’aborde, il finit de compter les pièces du tronc, les y remet
          et s’assoit sur un banc.
        </p>
        <p>« Vous avez dû marcher longtemps, dit-il. Je vous croyais encore à deux jours d’ici. »</p>
        <p>« Qu’est-ce que vous voulez ? »</p>
        <p>
          « Savoir où vous logez. En échange, je vous dirai quelles routes l’armée va fermer ce mois-ci. Il y en a
          deux, et je crois que vous comptiez en prendre une. Vous pouvez refuser, bien sûr, je trouverai autrement,
          cela me prendra simplement plus de temps. »
        </p>
        <p>
          Si les personnages acceptent, il tient parole. Décochez une case, mais il connaît désormais l’emplacement
          du bastion. Ils peuvent aussi le surprendre, avec un test de Furtivité DD 14 suivi d’un combat. Il
          s’enfuit au premier coup reçu et abandonne sa sacoche, où se trouve un laissez-passer du bastion rempli de
          l’intérieur, par une main qui penche à gauche. Cet indice donnera +2 au premier test du scénario 11 pour
          repérer le saboteur.
        </p>
        <p>
          La troisième possibilité est la plus discrète. Si le colporteur a parlé, le groupe peut remplacer le pli
          par un faux avant la nuit, sans aucun test. Vaelor ne connaîtra pas l’emplacement du bastion, même si la
          filature avait réussi jusque-là.
        </p>
      </BookSection>

      <BookSection title="Les témoins d’Irius">
        <p>
          Au bastion, reprenez tous les détails que les joueurs ont inventés. Dans la cale repose maintenant une
          carcasse de dirigeable dwemer, dénichée par leurs alliés, et des gens qu’ils n’ont jamais vus les saluent
          par leur nom. Irius les attend dans la pièce la plus encombrée. C’est un Impérial d’une quarantaine
          d’années, long et voûté, mal rasé, avec des lunettes rayées. Il étudie les Mananautes, ces voyageurs que
          l’Empire envoyait autrefois dans le ciel, et pendant vingt ans personne n’a eu besoin de lui.
        </p>
        <p>
          « Regardez, c’est le même homme, dit-il en ouvrant deux livres de comptes. Un marchand de Sentinelle, en
          417. Le même mois. Ici il est ruiné, et là, il marie sa fille. J’ai vérifié l’encre, j’ai vérifié le
          papier. Ils sont vrais. Les deux sont vrais. Pardon, je commence par la fin. »
        </p>
        <p>
          Il a réuni des témoins et demande au groupe de les interroger à sa place. Il a déjà une idée, et il craint
          de leur souffler la réponse. Le premier est un guetteur de la côte, un vieil homme qu’on a ramassé sur la
          route, à trois jours de son poste. Il a vu le géant se refléter dans l’eau noire. La mer s’est mise à
          bouillir, puis à durcir, jusqu’à devenir du verre. « Après, il y a eu la rouge qui est sortie,
          raconte-t-il. Elle éclairait toute la baie. Et ça s’est arrêté là, voilà, je ne sais pas quoi vous dire de
          plus. »
        </p>
        <p>
          La deuxième est une déserteuse, qui a perdu une nuit entière sur la route. Elle dit que le rayon était
          froid, alors que son camarade brûlé affirme le contraire. Quand elle a repris conscience, Masser était à
          son plus haut. La Légion la recherche. La couvrir irritera Serena, si elle est une alliée. La livrer fera
          taire le guetteur, qui a lui aussi quitté son poste et qui a bien écouté ce qui se passait dans la pièce
          d’à côté.
        </p>
        <p>
          Le dernier est <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, s’il est encore en vie, ou un autre
          caravanier khajiit. Il priait les lunes au bord de la plaine quand il a vu le colosse, debout et immobile.
          « Celui-ci avait envie de courir, dit-il. Mais une prière commencée, on la termine, sa mère lui aurait
          tiré les oreilles. Il a prié jusqu’au bout. La chose n’a pas bougé, pas une fois. »
        </p>
        <p>
          Ces récits ont un point commun : chaque fois que Masser se lève, le Numidium s’arrête. C’est la découverte
          de l’acte et vos joueurs seront fiers de la faire seuls, alors ne la leur soufflez pas. S’ils ne trouvent
          rien, Irius passera une nuit de calculs à le démontrer, ce qui coche une case. À la nouvelle lune, il n’y
          aura plus rien dans le ciel pour retenir le colosse.
        </p>

        <BookHeading>La Clé du Treillis</BookHeading>
        <p>
          Les Khajiits enseignent que les lunes forment un Treillis qui protège le monde du Vide. Les Mananautes
          avaient pris cette idée au sérieux et en avaient tiré un ouvrage, bâti sur Masser, que leurs notes
          appellent la Clé du Treillis. Irius croit qu’il pourrait forcer le monde à choisir une seule version des
          choses, et le Numidium avec lui.
        </p>
        <p>
          Il possède le folio qui donne la position de cet ouvrage. Un autre a été arraché, et Irius le signale de
          lui-même, en rougissant un peu. « Il parlait du prix. Je sais que c’est là parce que la page d’avant finit
          par “quant au prix”. Je n’ai pas la suite. Je voulais que vous le sachiez avant de dire oui. »
        </p>
        <p>
          Quelqu’un du groupe peut vérifier ses calculs. Si la tablette est perdue, ou s’il lui manque le coin qui
          porte la route, Irius n’a rien pour contrôler son folio et le test passe de DD 14 à DD 16.
        </p>
      </BookSection>

      <BookSection title="Tout le monde à la même table">
        <p>
          Le soir, les alliés présents se réunissent, et ils ne sont d’accord sur rien.
          La <Pnj slug="legate-serena-aquilios">légate Serena</Pnj>, ou l’officier du bastion si elle n’est pas là,
          veut lancer la flotte sur Alinor. Le <Pnj slug="councilor-vicentius-daro">conseiller Daro</Pnj> a écrit
          une longue lettre pour demander que l’on nie l’existence du colosse, par crainte des émeutes. Irius, lui,
          veut partir pour Masser.
        </p>
        <p>« La lune, répète Serena. Vous me demandez d’envoyer mes meilleurs éléments sur la lune. »</p>
        <p>« Sur la grande, précise Irius. Pas sur l’autre. L’autre ne sert à rien, enfin, pas à nous. »</p>
        <p>« Et pendant ce temps, qui l’empêche d’arriver jusqu’ici ? »</p>
        <p>
          « La lune aussi. Pendant trois semaines. J’ai fait un tableau. » Il cherche le tableau et ne le trouve
          pas. « Votre flotte peut attaquer, madame, je ne dis pas le contraire. Mais elle attaquera quelque chose
          qui n’est pas là une fois sur deux. »
        </p>
        <p>
          « J’ai des villages entiers qui dorment dans les bois. Il me faut une réponse que je puisse leur donner. »
        </p>
        <p>
          Elle se tourne alors vers les personnages. Demandez aux joueurs de défendre leur choix à voix haute,
          chacun leur tour. Ils peuvent aussi décider d’attaquer Alinor en plus du voyage. Cela coûtera des vies, et
          l’horloge passe aussitôt à deux cases cochées, quel que soit le compte du moment. En échange, la flotte du
          Domaine restera chez elle, et personne ne tirera sur le vaisseau le jour du départ, même si l’horloge est
          pleine. Notez cette diversion pour les scénarios 11 et 12.
        </p>
        <p>
          Vient ensuite une question plus délicate, celle de ce que l’on fera de la Clé une fois là-haut. Serena
          veut la détruire dès qu’elle aura servi, car elle ne connaît personne à qui elle oserait la confier.
          La <Pnj slug="magister-calara-vorian">magistère Calara</Pnj> tient à la conserver pour
          l’étudier. <Pnj slug="whisper-agent-silene-noct">Silene</Pnj> aimerait mieux que personne ne redescende
          avec les plans, et <Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj> réclame les restes du colosse pour
          Morrowind. Le groupe peut promettre, mentir, ou exiger de décider seul. Écrivez ses mots exacts, parce que
          ces alliés s’en souviendront au scénario 15.
        </p>
        <p>
          Si Vedran a reçu une copie tronquée au scénario 8, il a fini par trouver la coupe et il demande, devant
          tout le monde, ce que disait la page manquante. Le groupe la complète, ou bien l’envoyé retire ses
          spécialistes, ce qui coche une case.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Garder pied entre deux souvenirs',
            competence: 'Sang-froid',
            dd: 13,
            reussite: 'Le personnage remarque que l’encre et le visage de Livia pâlissent tour à tour.',
            echec: '-2 à tous les jets jusqu’à ce qu’un compagnon raconte avec lui un souvenir ancien, sans désaccord.'
          },
          {
            situation: 'Repérer la filature',
            competence: 'Perception',
            dd: 13,
            reussite: 'Le groupe choisit l’heure et le lieu de la rencontre.',
            echec: 'Cochez une case. Vaelor connaîtra l’emplacement du bastion, à moins que le pli ne soit remplacé.'
          },
          {
            situation: 'Faire parler les témoins',
            competence: 'Discours ou Guérison',
            dd: 12,
            reussite: 'Le témoin se souvient de la couleur de la lune et de l’arrêt du géant.',
            echec: 'Il s’effondre avant la fin. Il faut combler le trou avec le récit des deux autres.'
          },
          {
            situation: 'Vérifier les notes des Mananautes',
            competence: 'Savoir (ciel et étoiles, Dwemers ou histoire)',
            dd: '14 (16 sans la route de la tablette)',
            reussite: 'La position est sûre : +2 au premier test de barre du scénario 12.',
            echec: 'La position est juste à quelques lieues près. Le vaisseau se posera loin du cratère, et l’air du scénario 13 commencera à 5.'
          },
          {
            situation: 'Garder les alliés autour de la table',
            competence: 'Discours',
            dd: 14,
            reussite: 'Tous restent et acceptent que les personnages commandent le navire.',
            echec: 'L’un d’eux se retire avec ses ouvriers. Cochez une case, à moins que le groupe ne cède sur sa demande.'
          }
        ]}
      >
        <p>
          La distorsion touche tout le monde de la même façon. Un personnage qui réussit son test de Sang-froid peut
          aussitôt aider un compagnon à reprendre pied.
        </p>
      </EnJeu>

      <Adversaires
        titre="Si la filature tourne mal"
        liste={[
          { nom: 'Agent Vaelor', nombre: 'à la chapelle', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques. Se retire dès qu’il est touché.' },
          { nom: 'Guetteur de Vaelor', nombre: '3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit dès qu’il est blessé à moitié. Porte toujours une fausse lettre de recommandation.' },
          { nom: 'Escorte du Thalmor', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Arrive au troisième tour si le bruit porte jusqu’à la route.' }
        ]}
      />
      <RuleBox title="Combattre le Numidium" label="Règle du scénario">
        <p>
          Il n’a pas de profil, parce qu’on ne peut pas le blesser. Quand un coup part, l’endroit visé est déjà
          vide. Un personnage qui s’approche du colosse teste son Sang-froid (DD 15) à chaque tour pour continuer à
          vivre la même histoire que ses compagnons. Prévoyez toujours un moyen de s’en tirer, comme le lever de
          Masser, une ravine où se jeter ou un ami qui l’appelle par son nom.
        </p>
      </RuleBox>

      <BookSection title="La lettre du soir">
        <p>
          La décision est prise et le groupe ira sur Masser. Irius, soulagé et épouvanté à la fois, dresse la liste
          de ce qui manque encore au vaisseau. Il y a trois pièces à trouver, dans trois endroits différents, et le
          scénario suivant commencera là.
        </p>
        <p>
          Terminez la soirée par une enveloppe. Si Vaelor connaît le bastion, on la découvre sur le bureau d’Irius,
          dans une pièce fermée dont la serrure est intacte. Sinon, elle arrive par un relais postal, adressée à un
          nom d’emprunt que le groupe croyait sûr. Vaelor y écrit : « Votre prochain voyage sera plus court que vous
          ne l’espérez. »
        </p>
        <p>
          S’il connaît l’endroit, les personnages peuvent déménager une partie du chantier, ce qui coûte une case.
          S’ils restent, le Domaine saura quand ils partent en mission et enverra deux soldats de plus au Marais
          noir. S’il l’ignore encore, il a besoin de quelqu’un à l’intérieur. Décrivez alors, parmi les nouveaux
          embauchés de la semaine, un employé serviable qui s’arrête devant une caisse pour corriger une étiquette
          mal écrite, et passez à autre chose.
        </p>
        <p>
          Si le groupe a tout promis à tout le monde, le chantier démarre très fort et l’ambiance est excellente.
          Les comptes se feront au scénario 15.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
