import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Les Collines qui chassent' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="Quatre heures avant le jour">
        <ALire>
          <p>
            Vous courez jusqu’à ce que vos côtes vous fassent mal, puis vous ralentissez, et quelqu’un vous pousse dans le dos pour que vous repartiez. Il ne pleut plus. L’eau continue de couler partout entre les pierres, vos vêtements collent, et maintenant que l’orage est passé, on entend chaque caillou qui roule sous vos pieds.
          </p>
          <p>
            Au bout d’un moment, la pente s’adoucit et vous pouvez enfin vous retourner. Le fort est plus loin que vous ne le pensiez. Une lumière orange monte des écuries et éclaire le bas des nuages. Devant la porte, de petites flammes sortent une par une, prennent leur place dans l’herbe et finissent par former une ligne. Elle s’étire sur toute la largeur du col, puis elle commence à descendre vers vous.
          </p>
          <p>
            Devant, il fait trop noir pour voir grand-chose. Vous devinez une longue crête de rocher à votre gauche, un creux rempli de broussailles en dessous, et plus à droite la tache claire d’une rivière à sec.
          </p>
        </ALire>
        <p>
          Les personnages viennent de s’échapper. Le fort brûle au-dessus d’eux, certains ont encore les fers aux poignets, et il leur reste environ quatre heures de nuit pour descendre du col et passer en Lenclume. Au bout des collines, il y a une halte de caravanes nommée Puits-Maigre. C’est le seul endroit où trouver de l’eau et un toit à moins d’une journée de marche, et ils finiront forcément par s’y rendre.
        </p>
        <p>
          La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> a lancé ses soldats derrière eux, mais elle aussi manque de temps. Les Rougegardes ont chassé le Domaine aldmeri de leurs terres après la Grande Guerre, au prix de milliers de morts, et ils n’ont rien pardonné. Une patrouille en armure elfique surprise au grand jour de ce côté de la frontière ne passerait pas la matinée. Larethil devra donc rappeler tout le monde avant le lever du soleil.
        </p>
        <p>
          Dites-le assez tôt aux joueurs, par la bouche d’un compagnon ou par un test réussi, parce que cela change leur façon de jouer. Ils n’ont personne à vaincre cette nuit. Ils doivent tenir jusqu’à l’aube en gardant ce qu’ils ont pris au fort. Et comme ces gens se connaissaient à peine hier soir, c’est aussi pendant cette marche qu’ils vont apprendre à compter les uns sur les autres.
        </p>
      </BookSection>

      <BookSection title="Qui les suit et qui les accompagne">
        <p>
          Reprenez vos notes de la dernière séance. Le Thalmor est là dans tous les cas : ses soldats avancent sans crier et se parlent par de brefs coups de sifflet, que les joueurs apprendront vite à détester. La Légion s’y ajoute si le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj> a été volé ou attaqué. Il a envoyé ce qui lui restait d’hommes valides, et quatre d’entre eux ont trouvé la bonne piste. Ils sont furieux, ils viennent de perdre un camarade et ils hurlent son nom en courant. Si Varo a été rallié, au contraire, il a expédié tout son monde du mauvais côté de la montagne.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> guide le groupe si on l’a libérée et bien traitée. Elle a fait ce trajet des dizaines de fois avec des ballots sur le dos, et une fois dans la nuit, au moment que les joueurs choisiront, elle leur donnera +2 à un test. Si on l’a trompée ou laissée dans sa cellule, elle s’est débrouillée sans eux et fait la route seule, un peu plus loin dans le noir.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar</Pnj>, s’il a pu s’enfuir, marche avec deux côtes cassées. Il a besoin d’un bras, et celui qui le soutient subit -2 à ses tests d’Athlétisme. Il refuse en revanche qu’on le porte. Il a honte de ralentir des gens qui ont risqué leur vie pour lui, et il s’excuse à peu près chaque fois qu’il trébuche.
        </p>
        <RuleBox title="La Distance, de 0 à 5" label="Règle">
          <p>
            La Distance mesure l’avance du groupe. Elle commence à 2 si les personnages sont passés par les remparts, à 3 s’ils sont sortis par la poterne ou par la porte d’Elyndor, et Varo ajoute 1 s’il est de leur côté. Une réussite l’augmente de 1 et un échec la réduit de 1, sauf indication contraire. Elle ne peut pas dépasser 4 avant la scène du goulet.
          </p>
          <p>
            Quand un test est raté de 1 à 4 points, la Distance ne bouge pas, mais le groupe perd autre chose en chemin : une arme qui tombe, un sac qu’il faut abandonner, ou une cheville qui enfle (1d6 dégâts).
          </p>
          <p>
            À 0, une patrouille les rattrape et il faut se battre ou trouver le moyen de lui échapper. Si le groupe s’en sort, la Distance remonte à 2. S’il est vaincu, passez à « Si on les reprend », plus bas.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Par où descendre">
        <p>
          Trois chemins descendent vers la frontière, la crête, la ravine et le lit de la rivière à sec, et le groupe doit en choisir un seul. Si S’rifa est là, c’est elle qui présente les lieux, accroupie derrière un rocher. Si Ammar est là aussi, il s’en mêle. Sinon, donnez ses répliques à un joueur ou résumez.
        </p>
        <p>
          « Par la crête, on va vite, explique-t-elle. C’est de la roche, on n’y laisse pas de traces. Mais on s’y voit de loin. »
        </p>
        <p>« De loin comment ? » demande Ammar.</p>
        <p>« De là-bas. » Elle montre les torches du menton. « La ravine, c’est mieux caché. Il y a des épines jusqu’ici. » Elle pose la main sur son ventre. « Il faut protéger ses yeux, surtout. »</p>
        <p>« Et la rivière ? Ça a l’air plat, la rivière. »</p>
        <p>
          « Oui, c’est plat. C’est long, surtout. On marchera toute la nuit sans s’arrêter, et vous, vous ne respirez déjà pas bien. »
        </p>
        <p>« Je respire très bien », dit Ammar, qui se tient le flanc.</p>
        <p>
          La crête fait gagner 2 de Distance si le test réussit, mais on aura forcément aperçu des silhouettes, et il sera plus difficile de se cacher plus tard dans la nuit. La ravine passe juste sous l’endroit où Larethil a installé son poste. Un groupe discret y surprendra sans risque la conversation racontée un peu plus loin. Le lit de la rivière est le chemin le plus facile et aussi le plus long : personne n’aura le temps de souffler avant l’aube, ce qui veut dire qu’on ne récupère ni Santé ni Magie de toute la nuit.
        </p>
        <p>
          Demandez au passage qui porte une armure lourde. Elle coûte -2 à tous les tests de Furtivité, et cette nuit cela compte. Un personnage qui prend le temps d’envelopper ses boucles dans des bandes de tissu supprime ce malus pour une scène. Les joueurs aiment bien qu’on leur demande ce qu’ils ont déchiré pour le faire.
        </p>

        <BookHeading>Les bornes rouges</BookHeading>
        <p>
          À mi-pente, le groupe s’aperçoit qu’on le suit de près. Une forme bouge entre les rochers, puis une deuxième un peu plus bas. Ce qui se passe ensuite dépend de Varo.
        </p>
        <p>
          Si la Légion est de la partie, ce sont ses quatre soldats qui arrivent les premiers, essoufflés et couverts de boue. Or la frontière est toute proche. Elle est marquée par une rangée de pierres peintes en rouge, et des légionnaires qui la franchiraient en armes commettraient un acte de guerre contre Lenclume. Un personnage dont le Savoir porte sur la politique ou sur la guerre le sait sans avoir à lancer de dé. Il suffit donc de courir jusqu’aux bornes pour les voir s’arrêter net, ce qui fait gagner 1 de Distance. Decius, le caporal, reste au bord avec le pied presque sur la pierre.
        </p>
        <p>« Revenez ! crie-t-il. Revenez ici, on ne vous fera rien ! »</p>
        <p>« Ah bon ? » dit le plus jeune des quatre.</p>
        <p>« Tais-toi. Je ne sais pas. » Il se penche, les mains sur les genoux, pour reprendre son souffle. « Vous avez tué Marcus ! Il jouait aux dés avec moi il y a deux heures, et vous l’avez tué ! »</p>
        <p>
          Marcus a été tué par le Thalmor, bien sûr, et c’est l’autre solution. Avec un test de Discours DD 12, les personnages peuvent convaincre ces hommes que les vrais coupables sont les porteurs de torches, juste derrière. Decius les croira parce qu’il a vu des éclairs bleus dans la cour et que cette histoire de prisonniers ne lui plaisait pas beaucoup. Le groupe gagne aussi 1 de Distance. Seulement, quatre légionnaires fatigués ne font pas le poids. On entend le combat dans la pente, il ne dure pas longtemps, et un ou deux d’entre eux n’en reviendront pas.
        </p>
        <p>
          Si le Thalmor est seul, ce sont deux éclaireurs qui tâtent le terrain. Ils ne sont pas certains d’avoir trouvé la bonne trace, et un bruit de pierres sur l’autre versant suffit à les éloigner : un sort mineur d’Illusion, à DD 10, fait très bien l’affaire et donne 1 de Distance. Les joueurs préféreront peut-être leur tendre une embuscade. C’est faisable, et cela leur rapportera une cape elfique qui servira à Puits-Maigre, mais la bagarre leur prend du temps et réduit la Distance de 1.
        </p>
      </BookSection>

      <BookSection title="Quand les sifflets s’arrêtent">
        <p>
          Au milieu de la nuit, le Thalmor cesse de courir. Larethil a compris qu’elle s’épuisait pour rien, alors elle a partagé ses hommes. Les uns ont pris les hauteurs, les autres sont descendus dans les creux, et les deux groupes marchent maintenant l’un vers l’autre en fouillant chaque buisson. Les personnages sont entre les deux. Ils n’ont plus qu’à se terrer dans l’herbe trempée et à attendre qu’on leur passe dessus.
        </p>
        <p>
          C’est un test de groupe, à DD 12, ou 13 si on les a vus sur la crête, et la moitié d’entre eux doit réussir. Demandez à chacun où il s’est caché et contre qui il est serré. Ceux qui réussissent sont assez près pour entendre Larethil, qui s’est arrêtée à une dizaine de pas avec l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, ou avec un officier s’il est mort au fort. Un groupe passé par la ravine a déjà surpris cette conversation en chemin.
        </p>
        <p>« Combien de temps encore ? » demande-t-elle.</p>
        <p>« Deux heures avant qu’il fasse jour. Un peu moins si vous voulez que nous soyons rentrés. »</p>
        <p>« Je veux que nous soyons rentrés, Elyndor. Je n’ai pas envie d’expliquer à Alinor pourquoi il y a des soldats du Domaine pendus à un puits. L’avis est parti ? »</p>
        <p>« Un cavalier l’emporte vers les villages. Il y sera avant les gens du marché. »</p>
        <p>
          « Bien. » Elle marche un peu, on entend l’herbe sous ses bottes. « Il y a trois feuillets dans cet étui. S’ils les ont encore, vous me les rapportez et vous ne laissez personne derrière vous. Sinon, il m’en faut au moins un qui puisse parler. J’ai besoin de savoir ce qu’ils ont lu. »
        </p>
        <p>« Et si nous ne les trouvons pas ? »</p>
        <p>« Alors vous irez les chercher demain, habillés autrement », dit-elle.</p>
        <p>
          Les joueurs apprennent ainsi que le dossier compte trois feuillets, qu’un avis de recherche les précède dans les villages, et que la chasse s’arrêtera au lever du soleil. S’ils tiennent à écouter encore, ils entendront aussi le nom de celui à qui l’étui est destiné, « l’archimage Sul ». Cela leur coûte 1 de Distance, car il leur faudra attendre que tout le monde soit passé avant de bouger.
        </p>

        <BookHeading>Le garçon dans les épines</BookHeading>
        <ALire>
          <p>
            Vous repartez à quatre pattes, puis courbés, en écartant les branches avec les coudes. Les sifflets ont repris derrière vous et ils se sont un peu éloignés. Vous commencez à croire que le plus dur est passé quand vous entendez respirer, tout près, dans un gros buisson d’épines que vous alliez contourner.
          </p>
          <p>
            Il y a quelqu’un là-dedans. C’est un garçon maigre aux cheveux ras, avec une tunique de la Légion trop large pour lui. Il a des griffures plein le visage et il se mord le poing pour ne pas faire de bruit. Une de ses chevilles est gonflée et tournée d’une façon qui vous fait mal à regarder. Il vous a vus aussi. Il serre une petite clé dans son autre main et la ramène contre sa poitrine, puis il se met à secouer la tête, très vite, pour vous supplier de ne pas parler.
          </p>
        </ALire>
        <p>
          Il s’appelle Fenn et il a dix-sept ans. Il est né à Puits-Maigre, le village d’en bas, et il s’est engagé au printemps parce que la Légion promettait une solde et des bottes. Aux premiers cris, il s’est enfui. Il avait pourtant pris la clé des fers, avec l’idée de libérer un ami enfermé au sous-sol, et il est resté un moment en haut de l’escalier sans trouver le courage de descendre. Il y pense depuis des heures.
        </p>
        <p>« Vous êtes du fort, chuchote-t-il. Vous étiez en bas ? Il y avait un type avec vous, un grand, avec une oreille abîmée. Est-ce qu’il est sorti ? »</p>
        <p>
          Il parle de l’un des quatre détenus qui tapaient sur leurs barreaux. Le groupe sait très bien s’il leur a ouvert ou non, et c’est à un joueur de le lui dire, à voix basse, pendant qu’un sifflet répond à un autre à deux cents pas de là.
        </p>
        <p>
          Si le groupe l’aide, quelqu’un doit remettre cette cheville en place et l’empêcher de crier (Guérison ou Survie DD 10). Fenn les conduira en échange à un creux abrité du vent, où ils pourront attendre le jour. Et le lendemain, à l’entrée du village, le guetteur qui l’a vu grandir baissera sa lance. Les joueurs peuvent aussi prendre la clé, qui ouvre leurs fers, et continuer sans lui. Ils gagnent 1 de Distance, mais le Thalmor trouvera Fenn et Fenn parlera, parce qu’il a dix-sept ans et qu’il aura très peur.
        </p>
        <p>
          Il arrive enfin qu’une table envisage de s’en servir comme appât. C’est possible, et cela rapporte 2 de Distance. On entendra les cris un certain temps. Si S’rifa est avec eux, elle ne dira pas grand-chose, elle marchera devant, et elle ne donnera plus son +2 de toute la nuit.
        </p>

        <BookHeading>Le goulet</BookHeading>
        <p>
          Peu avant l’aube, le chemin se resserre entre deux grandes dalles inclinées, et l’on n’y passe qu’un par un. Un bloc de la taille d’une charrette tient en équilibre au-dessus. À côté, une vieille tour de guet effondrée donne une vue parfaite sur toute la pente, et le groupe peut y grimper pour observer la patrouille, à condition de ne pas s’y attarder puisque le Thalmor aura la même idée.
        </p>
        <p>
          C’est la meilleure occasion de casser la poursuite. Les joueurs se mettent d’accord sur un seul plan, qui se règle par un seul test à DD 12, avec la compétence qui correspond à ce qu’ils racontent. Ils peuvent faire tomber le bloc avec de l’Athlétisme, effacer leurs traces et en laisser de fausses avec de la Survie, ou projeter leurs silhouettes sur la crête d’en face avec de l’Illusion. Acceptez toute autre idée qui tient debout. Il y a souvent un joueur pour proposer de rester seul en arrière pendant que les autres avancent. Dans ce cas, donnez +2 au test et faites-lui jouer trois tours de combat contre un vétéran avant qu’il ne rejoigne les autres.
        </p>
      </BookSection>

      <BookSection title="Le jour se lève">
        <p>
          Les sifflets s’éloignent, reviennent une dernière fois, puis on ne les entend plus. Le ciel blanchit du côté de Cyrodiil. Le groupe s’est arrêté dans un creux de terrain, à l’abri du vent, et tout le monde s’est assis là où il se trouvait.
        </p>
        <p>
          Les personnages ont passé la nuit à se tirer par le bras et à se faire la courte échelle, et certains ne savent toujours pas comment s’appelle celui qui les a aidés. Proposez à chaque joueur de poser une question au personnage de son voisin. Quand la conversation retombe, demandez qui prend le premier tour de garde et qui arrive à dormir. C’est aussi le premier endroit calme pour ouvrir l’étui et lire ce qu’il contient.
        </p>
        <p>
          Si S’rifa les accompagne et qu’elle a gardé un feuillet, elle a du mal à tenir en place. Un test de Perception DD 12 permet de remarquer qu’elle touche sans arrêt la doublure de sa veste.
        </p>
        <p>« Quoi ? dit-elle quand on la regarde. Elle a froid. »</p>
        <p>
          Il suffit d’insister un peu. Elle soupire, elle tire le papier plié en quatre et le garde encore un instant dans la main. « Bon. Celle-ci l’a pris au fort, d’accord. Elle allait vous le dire. Elle attendait de voir. Vous auriez pu la laisser là-haut, hein, ou la vendre. Ça lui est déjà arrivé. » Elle le rend contre une faveur, dont elle parlera plus tard, et elle insistera pour qu’on le lui promette à voix haute.
        </p>
        <p>
          Ensuite, elle se lève pour aller voir si Puits-Maigre est sûr. « Comptez jusqu’à mille avant de descendre, dit-elle en renouant sa ceinture. Et trouvez-vous des noms, des noms ordinaires. Au village, on va vous demander qui vous êtes, et si vous cherchez vos mots, ils vont comprendre. »
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Prendre la crête',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Le groupe file et gagne 2 de Distance, mais on a vu ses silhouettes : se cacher du ratissage passe à DD 13.',
            echec: 'Un archer a eu le temps de viser. La Distance baisse de 1 et le dernier de la file prend 1d8 dégâts.'
          },
          {
            situation: 'Descendre dans la ravine',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'La Distance augmente de 1, et le groupe entend la conversation de Larethil sans courir de risque.',
            echec: 'Un pan de terre s’effondre. La Distance baisse de 1, et un objet reste dans les épines, où le Thalmor le trouvera.'
          },
          {
            situation: 'Suivre le lit de la rivière',
            competence: 'Survie',
            dd: 10,
            reussite: 'La Distance augmente de 1. Le groupe arrivera fatigué, sans avoir pu souffler de la nuit.',
            echec: 'C’est un bras mort et il faut faire demi-tour. La Distance baisse de 1, et l’on entend déjà des pas entre les parois.'
          },
          {
            situation: 'Échapper au ratissage (test de groupe)',
            competence: 'Furtivité ou Survie',
            dd: '12 (13 après la crête)',
            reussite: 'Une torche s’arrête tout près, puis elle repart. La Distance augmente de 1.',
            echec: 'Un éclaireur isolé leur tombe dessus. Il faut le faire taire en deux tours, ou perdre 1 de Distance.'
          },
          {
            situation: 'Remettre Fenn debout',
            competence: 'Guérison ou Survie',
            dd: 10,
            reussite: 'Il serre les dents et parvient à suivre le rythme.',
            echec: 'Il peut marcher, mais il a crié. La Distance baisse de 1.'
          },
          {
            situation: 'Casser la poursuite au goulet',
            competence: 'Selon le plan',
            dd: 12,
            reussite: 'La Distance augmente de 2. Les soldats s’arrêtent, discutent, et repartent du mauvais côté.',
            echec: 'Le plan tourne mal. La Distance baisse de 1 et celui qui l’a proposé prend 1d6 dégâts.'
          }
        ]}
      />

      <Adversaires
        titre="La patrouille (pour quatre PJ)"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Il siffle pour appeler du renfort, et deux éclaireurs arrivent au quatrième tour.' },
          { nom: 'Éclaireur', nombre: '2 ou 3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il cherche surtout à immobiliser sa cible. Il fuit à la moitié de sa Santé.' },
          { nom: 'Légionnaire de Brisegrès', nombre: '4, si Varo est hostile', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Il ne dépasse pas les bornes rouges et se rend facilement.' }
        ]}
      />

      <BookSection title="Si on les reprend">
        <p>
          Une patrouille victorieuse ne tue pas les personnages, puisque Larethil veut savoir ce qu’ils ont lu. On leur remet des fers de la Légion, pour qu’ils aient l’air de simples prisonniers impériaux si quelqu’un les croise, et on leur prend leur équipement ainsi que le dossier. Si Ammar était avec eux, on l’emmène tout de suite de son côté.
        </p>
        <p>
          Une demi-heure avant l’aube, les autres soldats préparent le départ et un seul homme les surveille. C’est alors que quelqu’un se glisse derrière eux et ouvre leurs liens. Si le groupe a aidé Fenn, c’est lui, revenu en boitant avec sa clé et terrorisé. Autrement, c’est S’rifa. Si aucun des deux ne peut être là, laissez les joueurs tenter un test de Crochetage DD 12, dont l’échec réveille le soldat.
        </p>
        <p>
          Ils repartent avec leurs vêtements, une arme volée et le feuillet de la ruine, que leur sauveur a eu le réflexe de sortir de l’étui. S’ils se sont libérés seuls, il dépasse du sac du soldat.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          La Distance finale vous dit combien de temps le groupe aura devant lui à Puits-Maigre, et vous le compterez en demi-heures. À 5, il a semé tout le monde pour de bon et dispose de trois heures, soit six crans. À 3 ou 4, ses traces descendent vers le village et on finira par les suivre, ce qui lui laisse cinq crans. À 1 ou 2, ou après une capture, les éclaireurs ont déjà changé de vêtements et sont presque en route. Il n’aura que quatre crans.
        </p>
        <p>
          Vous aurez besoin de savoir aussi ce qu’est devenu Fenn, si quelqu’un a ramassé une cape elfique et qui garde quels feuillets. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
