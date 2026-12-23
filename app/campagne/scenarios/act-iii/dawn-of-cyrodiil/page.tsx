import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="L’essentiel">
        <p>
          Les personnages préparent un voyage vers la lune. Ils ont un vieux navire volant, qu’on répare dans leur forteresse, et ils doivent décoller dans un peu plus de deux semaines. Ils veulent atteindre Masser, la plus grande des deux lunes, parce qu’une très vieille machine y dort. Elle seule peut arrêter le Numidium, un géant de métal que les Hauts-Elfes ont lancé contre l’Empire.
        </p>
        <p>
          Il manque encore trois pièces au navire. Les joueurs vont les chercher dans trois endroits différents, dans l’ordre qu’ils veulent. Mais chaque fois qu’ils s’absentent, quelqu’un du chantier abîme le navire en cachette. Ils devront donc aussi trouver le traître.
        </p>
        <p>
          Pendant ce temps, une armée ennemie approche. Si le groupe se dépêche, il partira avant qu’elle arrive, mais son navire sera sans doute fragile. S’il prend le temps d’aider les gens et de surveiller le chantier, le navire sera solide, mais l’armée risque d’être devant la porte le jour du départ. Dans tous les cas, le navire décolle à la fin.
        </p>
      </BookSection>

      <BookSection title="Où en est l’histoire">
        <p>
          Le groupe vit depuis le scénario 8 dans une petite forteresse qu’on appelle le bastion. Sous la cour, il y a une cave immense, la cale. C’est là qu’on répare le navire. Sa coque a été fabriquée par les Dwemers, un peuple d’ingénieurs disparu, et elle dormait depuis deux siècles dans un hangar de l’Empire. Personne ne savait à quoi elle servait.
        </p>
        <p>
          Au scénario 10, les personnages et leurs alliés ont tenu conseil et ils ont décidé de partir pour la lune. Quatre jours ont passé depuis. Une quarantaine d’ouvriers travaillent maintenant dans la cale, jour et nuit.
        </p>
        <p>
          C’est <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> qui les embauche, et il s’occupe aussi du courrier et des vivres. Caeso est le secrétaire de la légate Serena, la femme qui commande l’armée de l’Empire dans la région. Il aime les papiers bien remplis. Comme il fallait un nom de navire dans une case, il a écrit « l’Espoir de Cyrodiil ». Les charpentiers en ont ri pendant deux jours. Maintenant, ils disent « l’Espoir », comme tout le monde.
        </p>
        <p>
          Deux femmes sont venues aider, et elles se détestent. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> est une mage du Synode, une grande école de magie. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est l’espionne de l’école rivale, le Collège des Murmures. Le Numidium leur a fait assez peur pour qu’elles acceptent une trêve. Mais elles ne se parlent toujours pas, et quand l’une a quelque chose à dire à l’autre, elle envoie un ouvrier.
        </p>

        <BookHeading>Il y a deux pierres bleues</BookHeading>
        <p>
          Le groupe possède deux morceaux d’éthérium, un cristal magique très rare. Les joueurs vont forcément les confondre, alors prenez une minute pour leur rappeler lequel fait quoi.
        </p>
        <p>
          La grosse pierre vient d’Anvil, le port du scénario 9. Elle est déjà installée au milieu du navire et c’est elle qui le fera voler. Les ouvriers l’appellent « le cœur ». La petite est grosse comme le pouce et on l’appelle « le fragment ». Les personnages l’ont trouvée au scénario 6, dans une ruine dwemer, l’Airain creux. C’est la clé qui réveille la machine de la lune.
        </p>
        <p>
          Au scénario 10, Caeso avait enfermé le fragment au fond de la cale, dans un coffret de plomb. Depuis la lettre de menace de l’espion Vaelor, Calara ne fait plus confiance aux serrures. Elle garde le coffret sur elle, même pour dormir, et il ne quittera pas le bastion avant le départ. Au début de la séance, faites-la passer près du cœur avec son coffret ouvert. Si un personnage préfère garder le fragment lui-même, elle le lui confie quand il est au bastion, et elle le reprend avant chaque voyage. Les deux pierres se mettent à chanter ensemble, la petite plus aigu que la grosse. Décrivez bien ce chant, parce que les joueurs l’entendront de nouveau sur la lune.
        </p>
      </BookSection>

      <BookSection title="Deux compteurs à garder sur la table">
        <p>
          Ce scénario se joue avec deux compteurs, que tout le monde doit voir. Le premier montre à quel point l’armée ennemie est proche. Le second montre dans quel état est le navire. Les joueurs passeront la soirée à abîmer l’un pour protéger l’autre.
        </p>
        <RuleBox title="L’horloge de l’armée ennemie" label="Règle">
          <p>
            C’est un cercle coupé en huit cases, que vous avez dessiné au scénario 10. Reprenez-le avec les cases déjà cochées. Il a neuf cases si le groupe a gardé la lettre de Livia, la messagère de l’auberge, parce que cette lettre lui a permis de tromper l’armée.
          </p>
          <p>
            Une case vaut environ deux jours. Vous en cochez une chaque fois que le groupe passe du temps à quelque chose. Dites toujours aux joueurs combien de cases ça va leur coûter avant qu’ils décident.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Au scénario 8, des gens puissants ont proposé leur aide au groupe. Si au moins deux d’entre eux sont encore ses alliés, effacez une case. Si le groupe s’est fâché avec celui qui lui prêtait le bastion, cochez-en une.
          </p>
          <p>
            <strong>Les voyages.</strong> La première pièce est à Vilverin et la deuxième dans une bibliothèque. Chacun de ces voyages coûte une case. La troisième est au Marais noir, et ce voyage-là en coûte trois.
          </p>
          <p>
            <strong>Le reste.</strong> Se reposer deux jours coûte une case. Fouiller tout le chantier aussi.
          </p>
          <p>
            <strong>Quand l’horloge est pleine.</strong> L’armée encercle le bastion. Le navire subit une avarie tout de suite, et il décollera sous les flèches. Les voyages qui restent sont encore possibles : Silene a trouvé un passage secret, et le groupe sort par là, de nuit. Vous n’avez plus besoin de cocher de cases.
          </p>
          <p>
            <strong>Si la flotte attaque Alinor.</strong> Au scénario 10, le groupe a pu envoyer la flotte de l’Empire contre Alinor, la capitale des Hauts-Elfes. Dans ce cas, l’armée ennemie est rentrée défendre sa ville. Même si l’horloge se remplit, il ne se passe rien.
          </p>
        </RuleBox>
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque est un chiffre qui dit si le navire est solide. Elle commence à 6. Chaque fois que le navire est abîmé, on dit qu’il a une avarie, et la Coque perd 1 point. Elle ne descend jamais sous 2 avant le décollage.
          </p>
          <p>
            Pendant la traversée du scénario 12, le navire prendra encore des coups. Il faudra qu’il lui reste 2 points à l’arrivée pour se poser sans casse.
          </p>
          <p>
            <strong>Avant de commencer.</strong> Certaines choses ont pu mal se passer dans les scénarios précédents. Retirez 1 point si le groupe a refusé tous les alliés au scénario 8, 1 point si la grosse pierre s’est fêlée au scénario 9, et 1 point si des ouvriers sont partis avec la flotte au scénario 10.
          </p>
          <p>
            <strong>Les avaries secrètes.</strong> Le traître va abîmer le navire sans que les joueurs s’en rendent toujours compte. Notez ces avaries sur une feuille à part, et ne dites rien. Vous les annoncerez au décollage.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les trois pièces qui manquent">
        <p>Les personnages descendent dans la cale pour voir où en est le chantier. Lisez ce texte.</p>
        <ALire>
          <p>
            En quatre jours, la cale a changé. Le navire est toujours suspendu à ses chaînes, avec sa vieille coque couleur de miel et des plaques neuves là où il y avait des trous. On cogne, on s’engueule en trois langues, et ça sent l’huile chaude jusque dans l’escalier.
          </p>
          <p>
            Une lumière bleue sort par une écoutille ouverte, sur le pont du navire. Les ouvriers font un détour pour ne pas passer trop près. Sur le mur du fond, quelqu’un a peint deux lunes et tracé à la craie un trait pour chaque jour qui reste. Il en a déjà effacé quatre.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="cale" />
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> arrive avec un rouleau de plans sous chaque bras. C’est un savant. Il étudie depuis vingt ans les explorateurs que l’Empire envoyait autrefois vers les lunes, et on lui a donc confié le chantier. Il n’a jamais commandé personne et ça se voit. Mais il dit merci à tout le monde, et les ouvriers l’aiment bien.
        </p>
        <p>
          Irius veut parler au groupe sans être entendu. À la fin du scénario 10, les personnages ont reçu une lettre de menace, et il pense que quelqu’un les écoute. Il les fait descendre dans le navire par l’écoutille, l’ouverture du pont, et la referme derrière eux.
        </p>
        <p>
          « Il tiendra. Je crois qu’il tiendra. Seulement, il me manque trois choses. » Il cherche où poser ses plans, ne trouve pas, et les donne à la personne la plus proche.
        </p>
        <p>
          « D’abord, une bride. C’est un anneau dwemer. On le referme autour du cœur et ça le calme, sinon il chauffe trop. Il y en a une à Vilverin, dans un dépôt de l’Empire. Caeso a déjà écrit au gardien. »
        </p>
        <p>
          « Ensuite, une carte du ciel. Vue d’ici, la lune, je sais où elle est. Mais une fois là-haut, je serai perdu. Il y en a une dans la vieille bibliothèque, sous la Cité impériale. »
        </p>
        <p>
          Il baisse la voix. « Et puis il me faut six plaques de verre de garde. C’est un verre enchanté qui retient l’air, on en mettra tout autour du pont. Le Synode en a caché autrefois au Marais noir. Il faut trois jours pour y aller et trois pour revenir, je suis désolé. Je n’ai parlé du Marais noir qu’à vous. »
        </p>
        <p>
          Laissez les joueurs choisir par où commencer. Retenez la dernière phrase d’Irius, elle compte : le traître est au courant pour Vilverin, mais il ne sait rien du Marais noir.
        </p>
        <Autrement titre="Si les joueurs veulent se séparer pour aller plus vite">
          <p>
            Vilverin et la bibliothèque sont tous les deux près de la capitale. Deux petits groupes peuvent y aller en même temps, et ça ne coûte qu’une case en tout. Jouez les deux voyages l’un après l’autre. Prévenez-les qu’ils seront moins nombreux en cas de problème. Au retour, jouez le premier sabotage, puis le deuxième le lendemain matin.
          </p>
          <p>
            Pour le Marais noir, dites-leur franchement qu’il faut y aller tous ensemble. Six jours de route avec des soldats au bout, c’est trop pour deux personnes.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe refuse d’aller chercher une pièce">
          <p>
            Caeso envoie quelqu’un d’autre. Cochez quand même les cases du voyage. La pièce arrive en mauvais état, et le navire a une avarie de plus.
          </p>
        </Autrement>

        <BookHeading>Trois personnes à rencontrer sur le chantier</BookHeading>
        <p>
          Avant le premier départ, laissez les personnages se promener dans la cale. Arrangez-vous pour qu’ils croisent les trois personnes suivantes, parce que les joueurs vont les soupçonner toutes les trois. Le traître est la dernière. Il est gaucher et il le cache, et c’est ce détail qui permettra de le trouver.
        </p>
        <p>
          La première est <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>. Il travaille pour le Synode, comme Calara, et c’est lui qui remonte les machines du navire. Il a les mains noires et il grogne beaucoup. La nuit, il revient tout seul démonter des pièces qu’on a posées dans la journée, et il refuse de dire pourquoi. Faites-lui signer un papier devant les joueurs. S’ils y pensent plus tard, dites-leur qu’il écrit de la main droite.
        </p>
        <p>
          La deuxième est Silene, l’espionne. Elle traîne dans la cale à des heures bizarres et elle ne signe jamais le registre où chacun doit écrire son nom en entrant. En fait, elle a compris qu’il y avait un traître et elle le cherche toute seule. Elle soupçonne tout le monde, y compris les personnages.
        </p>
        <p>
          Le troisième est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>. Caeso l’a engagé à la capitale pour recevoir le courrier et contrôler les pièces quand elles arrivent. Il est au bastion depuis une semaine. Il a une quarantaine d’années, il est toujours propre au milieu de gens couverts d’huile, et il connaît le prénom de tout le monde. Il est charmant avec le groupe.
        </p>
        <p>
          « Vous devez être épuisés. J’ai fait mettre des draps propres dans vos chambres. Et quand vous aurez vos pièces, donnez-les-moi, je les inscrirai, vous n’aurez plus à y penser. »
        </p>
        <p>
          « J’aimerais bien les voir avant qu’on les inscrive », grogne Helvion.
        </p>
        <p>
          « Bien sûr, maître Sarn. Je vous les mettrai de côté. »
        </p>
        <p>
          Lucan signe toujours de la main droite. Mais à ce moment-là, un ouvrier lui lance un outil, et il l’attrape de la main gauche. Décrivez ce geste une seule fois, au milieu du reste, et continuez comme si de rien n’était.
        </p>

        <BookHeading>Pourquoi Lucan abîme le navire</BookHeading>
        <p>
          Gardez ceci pour vous. Lucan travaille pour <Pnj slug="agent-vaelor">Vaelor</Pnj>, un espion du Thalmor, le parti qui gouverne les Hauts-Elfes. L’espion Vaelor suit les personnages depuis le scénario 4. S’il est mort depuis, un autre a pris son nom et son travail. Lucan ouvre les lettres de Caeso, il les lit et il lui raconte tout.
        </p>
        <p>
          Les joueurs ont peut-être déjà entendu parler de Lucan sans connaître son nom. Au scénario 8, Tullus, un greffier du palais, vendait des listes de noms à un inconnu, et cet inconnu les lui rendait avec les fautes corrigées. C’était Lucan. Sur le chantier, il corrige aussi les fautes sur les étiquettes des caisses. Si les joueurs lui amènent Tullus, le greffier le reconnaît tout de suite.
        </p>
        <p>
          L’espion Vaelor obéit lui-même à l’archimage Vaelion Sul, le grand ennemi de la campagne. Leurs noms se ressemblent, alors dites bien « l’espion » et « l’archimage » quand vous en parlez. L’archimage veut lui aussi se servir de la machine de la lune, et il a besoin du fragment. Il va laisser le groupe le lui apporter là-haut, dans un navire trop abîmé pour repartir. Voilà pourquoi Lucan abîme le navire sans le détruire.
        </p>
        <p>
          Lucan ne connaît pas ce plan. Il pense que l’Empire a déjà perdu, et que plus vite il se rendra, moins il y aura de morts. Il aurait préféré mettre le feu à la coque, mais l’espion le lui a interdit sans dire pourquoi.
        </p>
        <RuleBox title="Un sabotage à chaque retour" label="Règle">
          <p>
            Chaque fois que le groupe rentre au bastion, le traître a fait quelque chose au navire. Un personnage, un seul, peut l’inspecter avec un jet de Perception. Rappelez-le aux joueurs à chaque retour. Lancez le dé vous-même, sans montrer le résultat. S’ils n’inspectent rien, comptez le jet comme raté.
          </p>
          <p>
            <strong>Si le jet est réussi.</strong> On trouve le sabotage et on le répare à temps. Le groupe découvre aussi un indice.
          </p>
          <p>
            <strong>Si le jet est raté de moins de 5.</strong> Notez une avarie secrète. Dites au joueur que son personnage a l’impression que quelque chose cloche, mais qu’il ne trouve pas quoi.
          </p>
          <p>
            <strong>Si le jet est raté de 5 ou plus.</strong> Notez une avarie secrète et dites que tout a l’air normal.
          </p>
          <p>
            <strong>Si le groupe fouille tout le chantier.</strong> Il n’y a pas de jet à faire. On trouve le sabotage et l’indice, mais vous cochez une case de l’horloge.
          </p>
          <p>
            <strong>Si un personnage reste au bastion pour surveiller.</strong> Il manque le voyage, et il ne peut pas tout voir au milieu de quarante ouvriers. Le sabotage a lieu quand même, mais il a +2 au jet pour le trouver.
          </p>
          <p>
            Quand Lucan est pris, mort ou en fuite, les sabotages s’arrêtent.
          </p>
        </RuleBox>
        <p>
          Dans la suite, les trois voyages sont racontés dans l’ordre le plus courant, avec un retour au bastion après chacun. Si vos joueurs voyagent dans un autre ordre, jouez quand même le premier retour en premier, puis le deuxième et le troisième.
        </p>
        <p>
          Il y a une seule exception. Le deuxième sabotage touche la carte du ciel, et Lucan ne peut pas l’abîmer si le groupe ne l’a pas encore rapportée. Dans ce cas, utilisez d’abord le troisième sabotage, et gardez celui de la carte pour plus tard.
        </p>
      </BookSection>

      <BookSection title="Premier voyage à Vilverin">
        <p>
          Les personnages vont chercher la bride, l’anneau qui calmera le cœur du navire. Cochez une case pour le voyage.
        </p>
        <p>
          Vilverin est une ruine au bord d’un lac, le lac Rumare. Elle a été construite par les Ayléides, des elfes qui vivaient là il y a très longtemps. Aujourd’hui, l’Empire s’en sert pour ranger les objets dangereux, et ensuite il les oublie.
        </p>
        <p>
          On entre par un escalier, entre de vieilles colonnes blanches. En bas, on arrive dans le poste de garde. Derrière, une grille ferme la réserve, une grande pièce pleine de caisses avec un puits dans un coin. Au bout de la réserve, on passe sous une arche et on entre dans la salle blanche. La bride est là.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="vilverin" />

        <BookHeading>Le gardien a reçu deux lettres</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> garde ce dépôt depuis dix-neuf ans, avec deux jeunes recrues. Il a soixante ans, il se tient bien droit et il note tout dans son registre. Il voudrait bien faire son travail, mais aujourd’hui il est très embêté. Il fait asseoir le groupe dans le poste de garde et pose deux feuilles bien alignées sur la table.
        </p>
        <p>
          « Vous venez pour la caisse quarante et un. J’ai reçu deux lettres. Celle-ci me dit de vous la donner. Celle-là me dit de prendre vos noms et de vous renvoyer. Elles ont toutes les deux un sceau officiel. J’ai relu le règlement hier soir, il ne prévoit pas ce cas. Vous feriez quoi, à ma place ? »
        </p>
        <p>
          Il pose vraiment la question, il aimerait qu’on l’aide. La première lettre vient de Caeso. La seconde est un faux, et c’est Lucan qui l’a écrit après avoir lu celle de Caeso. Elle sert à faire perdre du temps au groupe, pour que les réparations soient bâclées.
        </p>
        <p>
          Le groupe a peut-être un papier qui peut aider. Si le capitaine Olvar, qui commande le port d’Anvil, a survécu à la bataille du scénario 9, il leur a donné un ordre écrit.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre Hestor',
              test: 'Discours DD 14',
              suite: 'Hestor est soulagé que quelqu’un décide pour lui. Il ouvre la grille et leur laisse la fausse lettre. L’ordre écrit du capitaine Olvar donne +2 au jet. La signature de la légate Serena aussi, si elle est une alliée du groupe.',
              rate: 'il ouvre la grille, mais il tient à les accompagner jusqu’à la bride, et il ne sait pas se battre. Il leur laissera la fausse lettre au retour.'
            },
            {
              quoi: 'Prouver que la seconde lettre est fausse',
              test: 'Savoir (politique) ou Perception DD 13',
              suite: 'Hestor ouvre la grille et leur donne la fausse lettre. L’ordre écrit du capitaine Olvar donne +2 au jet, parce qu’on peut comparer les sceaux.',
              rate: 'Hestor envoie une de ses recrues vérifier à la Cité impériale, et il faut l’attendre. Cochez 1 case. Quand la recrue revient, Hestor ouvre la grille et leur donne la fausse lettre.'
            },
            {
              quoi: 'Entrer sans passer par lui',
              suite: 'Si les personnages font le tour de la ruine, ils trouvent une galerie inondée. Elle part du lac et ressort dans le puits de la réserve. On y passe à la nage, sans jet. Mais ils ne verront pas la fausse lettre. Et quand Hestor s’apercevra que la bride a disparu, il portera plainte. Cochez 1 case, le temps que Caeso arrange l’affaire avec la Légion.'
            },
            {
              quoi: 'Prendre les clés de force',
              suite: 'Hestor et ses recrues ne savent pas se battre et ils se laissent faire. Dès que le groupe est parti, Hestor porte plainte. Cochez 1 case, le temps que Caeso arrange l’affaire avec la Légion.'
            }
          ]}
        />
        <p>
          Si les joueurs regardent bien la fausse lettre, dites-leur que l’écriture penche vers la gauche. Lucan signe de la main droite quand on le regarde, mais il a écrit cette lettre-là tout seul dans sa chambre, et de la main gauche.
        </p>
        <p>
          Ne donnez pas son nom. Hestor laisse tout de même aux joueurs de quoi réfléchir. « Qui savait que vous viendriez ? » demande-t-il en rangeant ses clés. Seuls des gens du bastion étaient au courant.
        </p>

        <BookHeading>Des morts dorment dans la salle blanche</BookHeading>
        <p>
          La salle est longue et toute en pierre blanche. Des cristaux l’éclairent. Entre les cristaux, il y a des niches creusées dans les murs, et un mort est couché dans chacune. Comptez un mort par personnage.
        </p>
        <p>
          Au fond, un coffret dwemer est posé sur un socle. La bride est dedans. Des fils de cuivre partent du coffret et montent jusqu’aux cristaux.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="salle-blanche" />
        <p>
          Dès que quelqu’un frôle un fil, la lumière baisse et l’un des morts bouge la main. Les joueurs doivent comprendre comment ça marche, alors dites-le clairement : ces morts sont les gardiens de la salle, et ils dorment tant qu’il fait clair. Les fils ferment aussi le couvercle. On ne peut donc ni ouvrir le coffret ni l’emporter sans les toucher, et si on s’y prend mal, la lumière s’éteint et les morts se réveillent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Débrancher les fils dans le bon ordre',
              test: 'Savoir (Ayléides ou Dwemers) ou Altération DD 14',
              suite: 'Les cristaux restent allumés. Tout le monde repart sur la pointe des pieds avec la bride.',
              rate: 'la salle s’éteint. Les morts se lèvent entre le groupe et la sortie, et il faut se battre.'
            },
            {
              quoi: 'Éclairer la salle par magie',
              prix: '3 de Magie',
              suite: 'Un personnage qui sait faire de la lumière éclaire la salle à la place des cristaux. Ça dure dix minutes. Le groupe a le temps de prendre le coffret et de sortir.'
            },
            {
              quoi: 'Éclairer les niches avec des torches',
              suite: 'Bonne idée. Une torche n’éclaire pas toute la salle, mais elle endort le mort devant lequel on la tient. Chaque personnage s’occupe d’une niche, sauf celui qui porte le coffret. Un seul mort se lève, et il faut le battre ou passer l’arche avant lui.'
            },
            {
              quoi: 'Arracher le coffret et courir',
              suite: 'La lumière s’éteint et les morts se lèvent. Mais ils ne franchissent jamais l’arche qui mène à la réserve. Dès que le groupe est de l’autre côté, il est tranquille.'
            }
          ]}
        />
        <Autrement titre="Si tout le groupe tombe au combat">
          <p>
            Les cristaux se rallument et les morts retournent se coucher. Hestor et ses recrues traînent les personnages dehors et les soignent. L’un d’eux serrait encore la bride dans sa main, donc le groupe la garde. Cochez 1 case, le temps qu’ils se remettent.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier retour au bastion">
        <p>
          Le groupe rentre et passe la nuit au bastion pendant que les ouvriers installent la pièce. Caeso vient donner des nouvelles du Numidium. Le géant marche vers la Cité impériale, la capitale. Partout où il passe, la réalité se dérègle et les gens ne se souviennent plus tous de la même histoire.
        </p>
        <p>
          « Il a écrasé un bourg de la Côte d’Or. La moitié des habitants jurent que le bourg est toujours debout, et ils continuent d’y dormir. » Caeso montre sa liste. Il a tracé deux colonnes. « Je les inscris où, moi ? Avec les morts ou avec les vivants ? »
        </p>
        <p>
          Pendant l’absence du groupe, Lucan a limé une des pinces de métal qui tiennent le cœur. Elle est fendue, mais elle a l’air solide. Si personne ne s’en aperçoit, elle cassera pendant le vol.
        </p>
        <Choix
          titre="Le premier sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 12',
              suite: 'Le personnage voit la fente. Il va ensuite regarder le tableau où sont accrochés les outils. La lime a été remise à l’envers, comme si un gaucher l’avait raccrochée.',
              rate: 'notez une avarie secrète.'
            }
          ]}
        />
        <p>
          Deux choses du scénario 10 peuvent changer ce jet. Si le groupe a pris la sacoche de l’espion Vaelor, il y a trouvé un billet de son complice et il connaît donc son écriture. Ça lui donne +2. Si vous auriez dû cocher une troisième case d’horloge pendant ce scénario, les ouvriers sont épuisés et ils n’ont rien surveillé. Le jet se fait à -2.
        </p>
        <p>
          Un peu plus tard dans la nuit, on entend du bruit dans la cale. C’est Helvion, l’artificier grognon. Il démonte tout seul une pièce qu’on a posée l’après-midi. « Elle était de travers. Allez dormir. » C’est la vérité, mais il refuse d’en dire plus. Les joueurs vont sûrement le trouver louche, et c’est très bien.
        </p>
      </BookSection>

      <BookSection title="Deuxième voyage à la bibliothèque">
        <p>
          Les personnages vont chercher la carte du ciel, qui permettra au navire de ne pas se perdre en route. Cochez une case pour le voyage.
        </p>
        <p>
          Elle se trouve sous la Cité impériale, dans une bibliothèque si grande et si vieille que les archivistes n’y descendent plus. On y entre par une porte au fond d’une cave, puis par un escalier. Irius est déjà venu jusque-là, mais il n’a jamais osé descendre.
        </p>
        <p>
          En bas de l’escalier, il y a un comptoir. Derrière, des rangées d’étagères s’enfoncent dans le noir. La carte est tout au bout de l’allée, dans un meuble fermé à clé.
        </p>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="bibliotheque" />

        <BookHeading>Un fantôme inscrit les visiteurs</BookHeading>
        <p>
          Un petit fantôme au col boutonné se tient derrière le comptoir. De son vivant, il était le greffier de la bibliothèque et il notait le nom des visiteurs. Il est mort depuis des siècles, mais personne ne lui a dit que son travail était fini. Il n’est pas méchant. Il n’a vu personne depuis très longtemps et il est ravi d’attraper sa plume.
        </p>
        <p>
          « Votre nom, je vous prie. Votre métier. » Il écrit, puis il penche la tête. « Et qu’est-ce que vous êtes venu réparer dans votre vie ? Une faute, une dispute, un regret. C’est la troisième ligne, je ne peux pas la laisser en blanc. »
        </p>
        <p>
          Posez vraiment la question à chaque joueur, l’un après l’autre, et notez les réponses. Vous vous en servirez dans l’épilogue, au scénario 15. Quand tout le monde est inscrit, le fantôme va ouvrir le meuble et leur donne la carte.
        </p>
        <Choix
          titre="Ce que chaque personnage peut répondre"
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Ça lui fait du bien d’en avoir parlé. Sur la lune, il aura +2 à un jet de Sang-froid, celui qu’il voudra.'
            },
            {
              quoi: 'Mentir',
              test: 'Discours DD 14',
              suite: 'Le fantôme écrit la réponse sans lever les yeux.',
              rate: 'le fantôme l’inscrit quand même, mais il lui prend sa voix. Le personnage ne peut plus parler jusqu’au lendemain.'
            },
            {
              quoi: 'Ne pas répondre',
              suite: 'Le personnage doit remonter attendre en haut de l’escalier. Le fantôme s’occupe des autres.'
            },
            {
              quoi: 'Casser la serrure du meuble',
              suite: 'Si personne ne veut répondre, c’est la seule façon d’avoir la carte. Des morts sortent d’entre les étagères pour défendre les livres, un par personnage, et il faut se battre. La carte se déchire dans la bousculade. Au scénario 12, le navire sera plus difficile à piloter.'
            }
          ]}
        />
        <Autrement titre="Si les morts gagnent le combat">
          <p>
            Ces morts ne vont jamais plus loin que le comptoir. Les personnages se réveillent dans l’escalier, avec la carte déchirée à côté d’eux. Le fantôme a écrit leurs noms à la page des visiteurs qui abîment les livres.
          </p>
        </Autrement>

        <BookHeading>Ce qu’on lit sur la carte du ciel</BookHeading>
        <p>
          Masser y est dessinée avec tous ses cratères. L’un d’eux est entouré d’un trait doré. À côté, il y a un nom : le Pylône d’Aetherius.
        </p>
        <p>
          Jusqu’ici, Irius appelait cette machine « la Clé du Treillis », comme les vieux explorateurs. C’est la même chose. Dites-le clairement aux joueurs, parce que les deux noms reviendront. La carte montre à quoi ressemble le cratère, mais pas quel chemin suivre pour y arriver. Pour ça, on se sert toujours des calculs qu’Irius a faits au scénario 10. S’ils sont faux, ils le restent.
        </p>
        <Autrement titre="Si le groupe a perdu la tablette dwemer">
          <p>
            Au scénario 6, le groupe a trouvé une tablette où était gravée la route de la lune. S’il l’a perdue depuis, cette carte la remplace.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Deuxième retour au bastion">
        <p>
          Caeso lit les nouvelles sans lever les yeux. « Le géant a pris Kvatch. Cette fois, tous les témoins racontent la même chose. La ville est détruite. » Kvatch est une grande ville de l’ouest, et beaucoup d’ouvriers y connaissent quelqu’un. Dans la cale, on parle moins fort et on travaille plus vite.
        </p>
        <p>
          On accroche la carte du ciel dans le navire, près de la barre, en face de repères qui servent à s’orienter. Lucan attend que tout le monde soit parti et il décale la carte d’un cheveu. C’est assez pour que le navire vole de travers et que la coque souffre pendant tout le voyage. Le registre des entrées montrait qu’il était parti le dernier ce soir-là, alors il a aussi réécrit la ligne.
        </p>
        <Choix
          titre="Le deuxième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 13',
              suite: 'Une étoile de la carte n’est plus en face de son repère. Dans le registre, l’encre de la dernière ligne a bavé, comme si un gaucher avait passé la main dessus en écrivant.',
              rate: 'notez une avarie secrète.'
            }
          ]}
        />
        <p>
          Le même soir, un personnage qui n’arrive pas à dormir descend dans la cale. Il trouve Silene, l’espionne, assise dans le noir derrière une pile de planches. Elle surveille le navire, mais elle ne veut pas l’avouer. « Je digère, dit-elle. La cuisinière met trop de chou. » Elle n’a toujours pas signé le registre.
        </p>
      </BookSection>

      <BookSection title="Troisième voyage au Marais noir">
        <p>
          Les personnages vont chercher les six plaques de verre de garde, ce verre enchanté qui retiendra l’air autour du navire. C’est loin. Cochez trois cases pour le voyage.
        </p>
        <p>
          On descend d’abord le fleuve en bateau. Ensuite, on continue à pied avec un guide, un pêcheur qui rentre chez lui. C’est un Argonien, un homme-lézard. Les Argoniens vivent dans ces marais et ils respirent sous l’eau.
        </p>
        <p>
          Le verre est caché dans un abri de pierre, tout près de son village. Ce sont des mages du Synode qui l’ont mis là, il y a longtemps, sans penser à prévenir les habitants.
        </p>
        <ALire>
          <p>
            Depuis hier, vous marchez dans l’eau. Il fait lourd, et des insectes gros comme le pouce se posent sur vous dès que vous vous arrêtez. Votre guide vous fait signe de vous baisser. Derrière les roseaux, vous voyez son village sur pilotis. C’est l’heure du repas et aucun toit ne fume.
          </p>
          <p>
            Les habitants sont plus loin, dans la tourbe jusqu’à la taille. Ils se passent des paniers de boue qui sortent d’une porte de pierre. Des soldats en armure dorée les regardent depuis une passerelle. L’un d’eux s’ennuie et jette des cailloux dans l’eau.
          </p>
        </ALire>
        <Plan id="act-iii/dawn-of-cyrodiil" cle="marais" />
        <p>
          Ces soldats sont des Hauts-Elfes du Thalmor. Ils sont venus chercher le même verre, et ils obligent les pêcheurs à vider l’abri pour eux. Deux plaques sont déjà posées sur la passerelle. Les quatre autres sont encore dans l’abri. La passerelle va de l’abri au village, et c’est le seul chemin où l’on marche au sec. Les soldats repartiront par là.
        </p>
        <p>
          Ils veulent ce verre pour l’archimage Vaelion Sul, qui a lui aussi un navire volant, l’Oiseau du soleil. S’il a du verre de garde, ce navire pourra rester plus longtemps au-dessus de la lune et tirer plusieurs fois sur le groupe pendant la bataille finale. Les joueurs ne le savent pas encore.
        </p>

        <BookHeading>Larethil propose un marché</BookHeading>
        <p>
          Une officière commande les soldats. Elle porte un masque de cuivre contre les insectes, et on ne voit pas son visage. Quand elle donne un ordre, d’une voix très calme, les joueurs la reconnaissent peut-être. C’est la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, la femme en robe claire qui a attaqué la prison de Fort Brisegrès au tout premier scénario.
        </p>
        <p>
          Cette nuit-là, elle devait tuer tous les témoins, et les personnages lui ont échappé. Ses chefs l’ont punie en l’envoyant ici. Elle est fatiguée et elle n’a plus très envie de mourir pour eux. Dès qu’elle voit les personnages, elle préfère discuter.
        </p>
        <p>
          « Vous ? Ici ? » Elle n’attendait personne. « J’ai lu tellement de rapports à votre sujet. » Elle regarde l’eau noire. « Il y a six plaques. Trois pour vous, trois pour moi, et personne ne se bat. J’ai deux sœurs à Alinor qui vivent de ma solde. Je ne peux pas rentrer les mains vides. Décidez-vous avant la pluie. »
        </p>
        <p>
          Elle est sincère. Les joueurs peuvent accepter, ou bien agir avant même qu’elle les ait vus. Mais s’ils s’approchent en cachette, il y a un piège : les soldats ont tendu dans les roseaux un fil enchanté qui donne l’alarme. S’ils refusent son marché, elle se bat, et tout se passe comme dans « Attaquer tout de suite ».
        </p>
        <p>
          Elle a trois soldats avec elle. Il peut en arriver deux autres. Si vous avez noté au scénario 10 que l’espion Vaelor connaît le bastion et que le chantier n’a pas déménagé, deux de ses hommes ont suivi le groupe de loin. Ils débouchent des roseaux au deuxième tour du combat.
        </p>
        <Choix
          options={[
            {
              quoi: 'Partager le verre',
              suite: 'Larethil tient parole. Elle libère les pêcheurs et chacun repart avec trois plaques. Celles du groupe arrivent au bastion sans jet. Mais il en manque trois au navire, et l’archimage a les trois autres.'
            },
            {
              quoi: 'Attaquer tout de suite',
              suite: 'Dès que Larethil a perdu la moitié de sa Santé, elle ordonne la retraite. Les soldats encore debout emportent les deux plaques posées sur la passerelle, sauf si un personnage leur barre la route.'
            },
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 14',
              suite: 'Le groupe reste caché, attend que les soldats partent avec les six plaques dans les bras et leur tombe dessus. Partagez les plaques entre eux. Attention, quand un soldat tombe, les plaques qu’il porte se brisent. Un personnage placé juste à côté peut les rattraper, mais il ne fait rien d’autre pendant ce tour.',
              rate: 'quelqu’un accroche le fil enchanté. Les soldats sont prévenus, et des nuages d’insectes s’envolent. Tout le monde a -2 en Archerie. Larethil propose son marché.'
            },
            {
              quoi: 'Libérer d’abord les pêcheurs',
              test: 'Furtivité DD 14',
              suite: 'Les personnages se glissent jusqu’à Wuleen, la doyenne du village, et elle comprend tout de suite. Les pêcheurs se passent les plaques sous l’eau, même les deux de la passerelle, puis ils plongent tous ensemble. Les six plaques arrivent intactes dans leurs pirogues. Larethil n’a plus rien à garder et s’en va.',
              rate: 'quelqu’un accroche le fil enchanté. Des nuages d’insectes s’envolent et tout le monde a -2 en Archerie. Larethil propose son marché.'
            }
          ]}
        />
        <p>
          Si Larethil repart libre, elle rentre à Alinor et l’archimage la reprend dans sa garde. Le groupe la reverra sur la lune. Si les joueurs l’ont capturée, elle finit dans une cellule de la légate Serena.
        </p>
        <Autrement titre="Si tout le groupe tombe au combat">
          <p>
            La pluie arrive et Larethil part en vitesse avec quatre plaques. Les pêcheurs tirent les blessés de l’eau, puis ils plongent chercher les deux dernières plaques et les donnent au groupe.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est morte dans un scénario précédent">
          <p>Une autre officière commande à sa place. Elle a les mêmes chiffres et propose le même marché.</p>
        </Autrement>

        <BookHeading>Que va devenir le village ?</BookHeading>
        <p>
          Jouez cette scène si le groupe a pris le verre sans s’entendre avec Larethil. La doyenne Wuleen retient les personnages au moment où ils s’en vont. « Et nous ? Les soldats vont revenir. Ils ne vous trouveront pas, alors ils brûleront ce qu’ils trouveront. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Déplacer le village',
              prix: '1 case',
              suite: 'Le groupe aide les habitants à démonter leurs maisons et à les remonter plus loin dans le marais. Pour les remercier, Wuleen prête ses pirogues, et le verre voyage sans jet.'
            },
            {
              quoi: 'Repartir tout de suite',
              suite: 'Les Hauts-Elfes reviendront et brûleront le village. Le guide viendra l’annoncer au bastion, le dernier soir.'
            }
          ]}
        />

        <BookHeading>Rapporter les plaques sans les casser</BookHeading>
        <p>
          Si le groupe a conclu le marché de Larethil ou s’il a les pirogues des pêcheurs, le verre arrive au bastion sans problème. Sinon, il faut porter les plaques à dos d’homme, dans la vase, jusqu’au bateau.
        </p>
        <p>
          Dans ce cas, faites un jet de groupe, Survie ou Athlétisme DD 14. Chacun lance le dé, et il faut qu’au moins la moitié réussisse. Il a +2 si Vedran Relas est un allié. Vedran est l’envoyé des Elfes noirs, rencontré au scénario 8, et il prête des passeurs qui connaissent le marais. Si le jet est raté, une plaque se fêle.
        </p>
        <RuleBox title="Combien de plaques le groupe rapporte" label="Règle">
          <p>
            <strong>Il a six plaques intactes.</strong> Tout va bien.
          </p>
          <p>
            <strong>Il en manque, ou l’une d’elles est fêlée.</strong> Le navire a une avarie. C’est une seule avarie, même s’il manque plusieurs plaques.
          </p>
          <p>
            <strong>Les soldats en ont emporté au moins une.</strong> Au scénario 14, pendant la bataille finale, le navire de l’archimage tirera deux fois au lieu d’une.
          </p>
          <p>
            <strong>Le groupe n’en rapporte aucune.</strong> Calara fait fondre les vitres de sa serre pour les remplacer. Le navire a une avarie, comme s’il en manquait seulement une. Mais au scénario 13, la lanterne qui sert à respirer sur la lune aura un cran de moins.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Troisième retour au bastion">
        <p>
          Le navire a maintenant toutes ses pièces. Sur le mur, il ne reste que quelques traits de craie. Caeso apporte les dernières nouvelles du Numidium. Le géant s’immobilise dès que Masser, la grande lune, brille au-dessus de lui. Mais on approche de la nouvelle lune, et bientôt on ne la verra plus du tout.
        </p>
        <p>
          « Il s’arrête encore quand elle se montre, dit Caeso. Mais elle se montre de moins en moins longtemps. Depuis les collines, on aperçoit ses feux. »
        </p>
        <p>
          Cette fois, Lucan a eu tout son temps, et il a fait deux choses. Des signes magiques sont peints sur la coque. Ils la protègent du froid et du Vide, l’espace noir qu’il faut traverser pour atteindre la lune. Lucan en a effacé un et l’a repeint à l’envers. Il a aussi mis de l’eau dans le tonique que les mages boiront pendant le voyage pour ne pas s’épuiser.
        </p>
        <Choix
          titre="Le troisième sabotage"
          options={[
            {
              quoi: 'Inspecter le navire',
              test: 'Perception DD 14',
              suite: 'Le personnage trouve le signe à l’envers, et il remarque que le tonique n’a presque plus de goût. Le trait de peinture part de la droite, comme quand un gaucher peint. Si Calara est une alliée, ses élèves relisent les signes avec lui et donnent +2.',
              rate: 'notez une avarie secrète. Une seule suffit pour les deux sabotages.'
            }
          ]}
        />
        <p>
          Si les joueurs n’ont toujours pas trouvé le traître, donnez-leur une dernière chance. Lucan vient décharger leurs caisses, tout sourire. Un ouvrier lui lance une corde, et il l’attrape de la main gauche.
        </p>
      </BookSection>

      <BookSection title="Quand les joueurs accusent quelqu’un">
        <p>
          Cette scène peut arriver à n’importe quel moment, même avant le premier voyage, dès que les joueurs pensent avoir trouvé le traître. S’ils tendent un piège, par exemple en faisant écrire tout le monde devant eux ou en se cachant la nuit près du navire, faites-le marcher : c’est Lucan qui se fait prendre. S’ils n’accusent personne, ne la jouez pas. Helvion découvrira le coupable au scénario 12, en plein décollage.
        </p>
        <Choix
          titre="Qui les joueurs accusent"
          options={[
            {
              quoi: 'Accuser Helvion',
              prix: '1 case',
              suite: 'Il est innocent. Il devient tout rouge et pose ses outils. Il y a douze ans, il a signé pour une pompe de mine sans la vérifier, et deux hommes sont morts à cause d’elle. Depuis, il ne dort pas tant qu’il n’a pas tout contrôlé lui-même, et c’est pour ça qu’il démonte des pièces la nuit. Si les joueurs s’excusent, il leur dit que quelqu’un range les outils du mauvais côté depuis dix jours.'
            },
            {
              quoi: 'Accuser Silene',
              prix: '1 case',
              suite: 'Elle est innocente aussi. Elle éclate de rire, puis elle ferme la porte et explique qu’elle cherche le même homme qu’eux. Si les joueurs s’excusent, elle leur dit ce qu’elle a trouvé : quelqu’un ouvre les lettres de Caeso et les recachette ensuite. Et c’est Lucan qui reçoit le courrier.'
            },
            {
              quoi: 'Accuser Lucan',
              suite: 'C’est bien lui. Dans son tiroir, on trouve la cire qui lui sert à recacheter les lettres de Caeso. Si les joueurs préviennent Caeso avant d’aller le voir, Caeso fait fermer les portes de la cale. Sinon, Lucan a une chance de s’enfuir.'
            }
          ]}
        />

        <BookHeading>Lucan avoue tout</BookHeading>
        <p>
          Caeso est devenu tout pâle. C’est lui qui a embauché Lucan, et il croyait avoir tout fait dans les règles.
        </p>
        <p>
          « J’ai écrit à Skingrad pour vérifier vos lettres de recommandation, dit-il. J’ai même écrit deux fois. »
        </p>
        <p>
          « Je sais. Je recevais votre courrier, alors je vous ai répondu. » Lucan a l’air sincèrement gêné. « Je le regrette, Caeso. Vous avez toujours été correct avec moi. »
        </p>
        <p>
          Il ne nie rien et il explique pourquoi il a fait ça. Il y a une soixantaine d’années, pendant la Grande Guerre, les Hauts-Elfes ont brûlé la Cité impériale. Ses parents y étaient, et ils le lui ont raconté pendant toute son enfance. Il en a gardé une idée fixe : quand l’Empire résiste, ce sont les pauvres qui paient.
        </p>
        <p>
          « L’Empire a déjà perdu. S’il se rend demain, il y aura un nouveau drapeau sur la tour et les gens iront au marché. S’il résiste, ils mourront. Dites-moi que vous n’y avez jamais pensé. »
        </p>
        <p>
          Il se trompe, et c’est Caeso qui le lui montre. Il sort la liste du bourg de la Côte d’Or, avec les morts d’un côté et les vivants de l’autre. Ce sont les mêmes noms des deux côtés. « Ils n’ont pas résisté, eux. Ils dormaient. » Le géant ne fait pas de différence entre ceux qui se battent et ceux qui se rendent. L’espion Vaelor le savait et n’en a rien dit. Lucan lit la liste, cherche quoi répondre et ne trouve pas.
        </p>

        <BookHeading>Lucan essaie de s’enfuir</BookHeading>
        <p>
          Si les portes sont fermées et que les personnages lui parlent avant de frapper, Lucan se rend. Sinon, il lâche les caisses qu’il était en train de contrôler et il court vers l’escalier, à l’autre bout de la cale, en passant par les échafaudages. Il lui faut trois tours pour y arriver. Les personnages peuvent le combattre ou lui barrer la route. S’il tombe à 0 de Santé, le joueur qui l’a frappé choisit s’il l’a tué ou assommé.
        </p>
        <p>
          Prévenez ceux qui font de la magie, parce qu’on est tout près du cœur. Si un sort rate Lucan, il crève un des tuyaux de cuivre qui courent partout, et tous ceux qui sont autour reçoivent 1d6 dégâts.
        </p>
        <RuleBox title="Ce que devient Lucan" label="Pour le MJ">
          <p>
            <strong>S’il est pris vivant.</strong> Caeso l’enferme dans une petite pièce à côté de la salle commune. Lucan montre tout ce qu’il a abîmé, et Helvion peut réparer une avarie, celle que le groupe veut. On fouille ses papiers. Ils parlent de l’Oiseau du soleil, le navire volant de l’archimage, et le groupe comprend que l’archimage ira lui aussi sur la lune. Les personnages emportent donc des câbles pour lui bloquer le passage. Au scénario 14, ça leur donnera un tour d’avance.
          </p>
          <p>
            <strong>S’il est mort.</strong> On trouve les mêmes papiers dans sa chambre, et le groupe apprend quand même que l’archimage a un navire. Mais on ne sait pas ce que Lucan a abîmé, donc rien n’est réparé, et il n’y aura pas de tour d’avance.
          </p>
          <p>
            <strong>S’il s’est enfui.</strong> Il a brûlé ses papiers avant, et le groupe n’apprend rien. Les joueurs le reverront dans l’épilogue. Il aura changé de nom et il travaillera derrière un guichet, où tout le monde l’apprécie.
          </p>
        </RuleBox>
        <Choix
          titre="Si Lucan est pris vivant"
          options={[
            {
              quoi: 'Le faire parler',
              test: 'Discours DD 15',
              suite: 'Il décrit le navire de l’archimage. Il ajoute que ce navire partira le même soir que l’Espoir, quelques heures après lui.',
              rate: 'il répète seulement une phrase qu’on lui a apprise : « Le ciel n’attend pas les empires. » C’est la phrase que l’archimage écrit au bas de ses ordres.'
            }
          ]}
        />
        <p>
          Que le jet soit réussi ou raté, Lucan finit par dire une chose étrange au sujet de l’espion Vaelor. « Moi, ce navire, je l’aurais brûlé une nuit où il n’y avait personne. Il me l’a interdit. Il tenait beaucoup à ce que vous arriviez là-haut. Il ne voulait pas que vous puissiez revenir, c’est tout. »
        </p>
        <p>
          Ça inquiète beaucoup Irius. « Et si l’archimage voulait se servir de la machine, lui aussi ? » Il a raison, mais personne ne peut encore le prouver.
        </p>
      </BookSection>

      <BookSection title="Irius risque sa vie pendant le dernier essai">
        <p>
          Jouez cette scène quand les trois pièces sont montées. Avant de partir, il faut essayer le cœur à pleine puissance, tant qu’on est au sol et qu’on peut encore réparer. Tout le chantier vient regarder. Irius attend ce jour depuis vingt ans.
        </p>
        <p>
          Pendant une minute, tout marche si bien que les ouvriers applaudissent. Puis un vieux tuyau éclate juste au-dessus de la bride, l’anneau qui calme le cœur. La bride commence à s’ouvrir, et une lumière brûlante en sort. Irius se jette dessus et la tient fermée avec ses deux mains. S’il lâche, toute la cale prend feu.
        </p>
        <p>
          « Ne me touchez pas ! Je le tiens, je le tiens. Est-ce que quelqu’un peut… Non. Je ne crois pas que je le tienne. »
        </p>
        <p>
          Dites aux joueurs ce qu’ils peuvent faire et ce que ça coûte. Le groupe n’a le temps que pour une seule de ces actions. Comptez jusqu’à dix à voix haute. À dix, ils doivent avoir choisi.
        </p>
        <Choix
          options={[
            {
              quoi: 'Prendre sa place',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage tire Irius en arrière et referme la bride lui-même. Irius est vivant, mais il a les mains brûlées. Elles trembleront chaque fois que le navire vibrera.',
              rate: 'il fait trop chaud et le personnage n’arrive pas à approcher. Irius tient jusqu’au bout, et il en meurt.'
            },
            {
              quoi: 'Se mettre entre la lumière et lui',
              prix: '2d6 dégâts',
              suite: 'Le personnage est brûlé à la place d’Irius, le temps que la bride se verrouille. Irius n’a rien.'
            },
            {
              quoi: 'Baisser le levier d’arrêt',
              prix: '1 avarie',
              suite: 'Le cœur s’éteint d’un coup et Irius est sauvé. Mais le choc a tordu le navire.'
            },
            {
              quoi: 'Ne rien faire',
              suite: 'Irius tient la bride jusqu’à ce qu’elle se verrouille, et il en meurt.'
            }
          ]}
        />
        <Autrement titre="Si un joueur a une autre idée">
          <p>
            Il peut par exemple lancer un sort de froid sur la bride, ou la serrer avec une chaîne. Traitez-le comme « Prendre sa place », avec le même DD et la compétence qui convient. Si le jet est réussi, Irius est vivant avec les mains brûlées.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a trompé Calara au scénario 8">
          <p>
            Au scénario 8, les joueurs ont pu fausser un essai de Calara pour lui faire croire que le fragment était faible. Elle s’est fiée à ce résultat et elle a construit des protections trop légères. Prendre la place d’Irius passe donc à DD 16.
          </p>
          <p>
            Ce soir, Calara comprend d’où venait l’erreur. Elle regarde les personnages un long moment et ne dit rien. Elle s’en souviendra dans l’épilogue.
          </p>
        </Autrement>
        <Autrement titre="Si Irius meurt">
          <p>
            Jouez une courte veillée. Irius remerciait toujours les ouvriers, et chacun vient dire un mot sur lui. Calara ramasse ses carnets. Elle les lira pendant la traversée et le remplacera chaque fois qu’il faudra un savant.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Mort gardien', nombre: 'un par personnage', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'On en trouve à Vilverin et à la bibliothèque. Un sort de Guérison lui inflige 1d6 dégâts de plus. À Vilverin, il ne franchit pas l’arche. À la bibliothèque, il ne dépasse pas le comptoir.' },
          { nom: 'Soldat du Thalmor', nombre: '3 au Marais noir, plus 2 au deuxième tour s’ils ont suivi le groupe', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte les plaques. Si le groupe a demandé au greffier Tullus de vendre de faux noms, au scénario 8, une partie des soldats s’est trompée d’endroit : ils sont 2 au départ, et il en arrive un seul de plus au lieu de deux.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Au Marais noir. Deux attaques par tour. Se replie quand il lui reste 11 de Santé.' },
          { nom: 'Lucan Meroval', sante: 10, garde: 12, attaque: 12, degats: '1d6', note: 'Dans la cale. Cherche à atteindre l’escalier plutôt qu’à se battre.' }
        ]}
      />

      <BookSection title="Le dernier soir avant le départ">
        <p>
          Le navire est prêt. Il faut partir demain soir, parce que les deux lunes seront alignées et que la route sera ouverte. Gardez une demi-heure pour cette dernière soirée. Il n’y a plus de danger, les personnages disent au revoir.
        </p>
        <ALire>
          <p>
            Pour la première fois depuis des semaines, personne ne tape sur rien. Les ouvriers se sont assis sur les échafaudages, les jambes dans le vide. L’Espoir flotte à un pied du sol. On a détaché ses chaînes ce matin et il est resté là, tout seul, avec sa lumière bleue qui bouge sur les murs.
          </p>
          <p>
            Il n’y a plus qu’un trait de craie sous les deux lunes. Une femme en manteau de voyage descend l’escalier, et les soldats de garde se redressent.
          </p>
        </ALire>
        <p>
          C’est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, qui commande l’armée de l’Empire dans la région. Elle vient donner l’ordre de départ elle-même. Même si les joueurs ont refusé son aide au scénario 8, elle est là, parce que l’Empire n’a rien d’autre pour arrêter le Numidium.
        </p>
        <p>
          « Le géant a pris Kvatch et il marche sur la Cité impériale. Mes soldats ne peuvent pas le blesser. Il s’arrête quand la grande lune se montre, et dans trois jours elle ne se montrera plus. »
        </p>
        <p>
          « Sur Masser, il y a une machine qui peut le tenir. Vous avez la petite pierre qui la met en marche. Vous partez demain soir, vous la réveillez et vous revenez. »
        </p>
        <p>
          « Et si le Thalmor y va aussi ? » demande Calara. Elle a la main posée sur le coffret où elle garde le fragment.
        </p>
        <p>
          « Alors arrivez avant lui. » Serena regarde le navire. Elle voudrait ajouter quelque chose de gentil et elle ne sait pas comment faire. « Vous avez assez de couvertures ? »
        </p>

        <BookHeading>Qui part avec le groupe</BookHeading>
        <p>
          Caeso lit la liste des voyageurs à voix haute et chacun répond quand il entend son nom. Il appelle d’abord les personnages, puis Helvion. Pour Silene, il lit seulement « la dame », parce qu’elle n’a jamais voulu signer un registre. Calara répond avec ses trois élèves, Aude, Corvus et Tibère. Leur magie aidera le navire à voler.
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, part aussi s’il est encore un allié.
        </p>
        <p>
          Caeso finit par Irius. S’il est mort pendant l’essai, Caeso lit son nom quand même. Il y a un silence, et c’est Helvion qui répond « présent ».
        </p>

        <BookHeading>À qui chacun dit au revoir</BookHeading>
        <p>
          Demandez à chaque joueur à qui son personnage veut dire au revoir. Ça peut être la cuisinière du bastion, ou quelqu’un de très loin à qui il écrit une lettre. Quelques phrases suffisent.
        </p>
        <p>
          Le groupe héberge peut-être Tomas et Linneve, deux compagnons du capitaine mercenaire qui l’a poursuivi au scénario 7. Dans ce cas, ils sortent de l’écurie où ils travaillent et apportent un sac de pommes pour le voyage.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> vient en dernier. Elle protégeait des blessés à Fort Brisegrès, la nuit où toute cette histoire a commencé. Caeso l’a fait venir pour garder la porte du bastion. Elle s’approche du personnage qu’elle connaît le mieux. Elle a apporté une feuille et une plume, et elle a du mal à le regarder dans les yeux.
        </p>
        <p>
          « Je garde la porte jusqu’à ce que vous rentriez. J’ai des vivres pour l’hiver. » Elle tend la feuille. « Il me faudrait un nom. Quelqu’un à qui écrire, si jamais. Je n’enverrai rien avant d’être sûre. »
        </p>
        <p>
          Laissez le joueur répondre, et arrêtez la séance là-dessus. Le scénario 12 reprend le lendemain, au coucher du soleil. On ouvre les panneaux de la cour, au-dessus du navire, et dehors il y a une tempête.
        </p>
        <Autrement titre="Si l’horloge de l’armée est pleine">
          <p>
            Décrivez les feux de camp de l’armée ennemie, tout autour du bastion. Serena est entrée par le passage secret que Silene a trouvé. Si la flotte a attaqué Alinor, l’armée est partie et il n’y a pas de feux.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a laissé le village du marais sans protection">
          <p>
            Le pêcheur argonien qui les avait guidés arrive au milieu des adieux. Les soldats ont brûlé toutes les maisons. Il le dit simplement, sans crier, puis il demande si le verre a servi à quelque chose.
          </p>
        </Autrement>
        <Autrement titre="Si Dalia est morte">
          <p>C’est le caporal Tarn qui apporte la feuille et la plume. Il l’a remplacée à la bataille d’Anvil, au scénario 9.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ce scénario.
        </p>
        <p>
          Notez ensuite la valeur de la Coque et le nombre d’avaries secrètes. Vous en aurez besoin dès le début du scénario 12. Enfin, cochez ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’horloge est pleine et la flotte n’a pas attaqué Alinor.', change: 'L’armée entoure le bastion. Ses archers tireront au décollage, et le jet de celui qui s’occupe du pont passe à DD 15.', quand: 'Scénario 12' },
            { fait: 'Les joueurs n’ont pas remarqué certains sabotages.', change: 'Chacun a coûté 1 point de Coque. Annoncez-le quand on allume les machines du navire.', quand: 'Scénario 12' },
            { fait: 'Lucan a été pris vivant.', change: 'Une avarie est réparée. Le groupe sait que l’archimage Vaelion viendra sur la lune et il emporte des câbles pour lui bloquer le passage. Il aura un tour d’avance.', quand: 'Scénarios 13 et 14' },
            { fait: 'Lucan est mort.', change: 'Le groupe a lu ses papiers et sait que l’archimage a un navire. Il n’aura pas de tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Lucan s’est enfui.', change: 'Le groupe ne sait pas que l’archimage a un navire. Lucan refait sa vie sous un autre nom.', quand: 'Scénarios 14 et 15' },
            { fait: 'Les joueurs n’ont jamais trouvé le traître.', change: 'En plein décollage, Helvion comprend que c’est Lucan qui a contrôlé toutes les pièces abîmées. Il est trop tard pour réparer.', quand: 'Scénario 12' },
            { fait: 'Un personnage a dit la vérité au fantôme de la bibliothèque.', change: 'Il a +2 à un jet de Sang-froid, une seule fois, quand il veut. Gardez sa réponse pour l’épilogue.', quand: 'Scénarios 13 à 15' },
            { fait: 'La carte du ciel est déchirée.', change: 'Au milieu de la traversée, le jet pour tenir la barre passe de DD 14 à DD 16.', quand: 'Scénario 12' },
            { fait: 'Les soldats ont emporté du verre de garde.', change: 'Le navire de l’archimage tirera deux fois au lieu d’une.', quand: 'Scénario 14' },
            { fait: 'Le groupe n’a rapporté aucune plaque de verre.', change: 'La lanterne qui sert à respirer sur la lune commence avec un cran de moins.', quand: 'Scénario 13' },
            { fait: 'Le groupe a laissé le village du marais sans protection.', change: 'Les Hauts-Elfes l’ont brûlé. Le guide vient l’annoncer au bastion.', quand: 'Dernier soir' },
            { fait: 'Larethil est vivante et libre.', change: 'Elle sera sur la lune, parmi les gardes de l’archimage. On pourra essayer de la faire changer de camp.', quand: 'Scénario 14' },
            { fait: 'Irius est vivant.', change: 'Il guide le navire et il aidera à comprendre ce que coûte la machine. Notez s’il a les mains brûlées.', quand: 'Scénarios 12 à 15' },
            { fait: 'Irius est mort.', change: 'Calara lit ses carnets à voix haute et le remplace chaque fois qu’il faut un savant.', quand: 'Scénarios 12 à 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
