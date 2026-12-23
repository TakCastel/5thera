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

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Les personnages ont une carte qui mène à une ruine perdue dans la montagne, l’Airain creux. Leurs ennemis, les Hauts-Elfes du Thalmor, vont bientôt partir la piller. Le groupe veut y arriver avant eux.
        </p>
        <p>
          Il y a un problème. Sur la carte, le chemin commence à une vieille borne de pierre qui porte le numéro sept, et personne en ville ne sait où elle se trouve.
        </p>
        <p>
          Un matin, on leur apporte trois lettres de gens qui demandent de l’aide. Un hameau se fait piller la nuit, un voleur détrousse les clients d’une auberge, et des bergers en colère bloquent une route de montagne. Les personnages vont s’apercevoir que le Thalmor est mêlé aux trois affaires, et que chacune permet de trouver la borne.
        </p>
        <p>
          Il suffit d’en régler une pour pouvoir partir. S’ils en règlent une deuxième, ils y gagnent de l’argent, un objet utile ou des amis, mais ils perdent des jours pendant que l’ennemi se prépare. Laissez les joueurs choisir.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          La borne sept existe toujours. Elle est au bord d’un vieux chemin de montagne qui menait autrefois à des mines, un peu au-dessus du hameau et de la route bloquée. Les gens du coin passent devant tous les jours. Mais la mousse a recouvert le numéro, et ils l’appellent « la pierre aux chèvres ». Si on leur demande où est la borne sept, ils ne voient pas de quoi on parle.
        </p>
        <p>
          Le Thalmor, lui, l’a trouvée. C’est le parti qui gouverne les Hauts-Elfes, et il prépare une expédition vers l’Airain creux. Il se sert de la borne comme point de rendez-vous. Il y fait déposer les vieilles pièces de machines qu’il achète dans la région, parce que trop de gens commencent à parler de ses caisses en ville. Quand l’expédition aura fini, un seul convoi emportera tout.
        </p>
        <p>
          Ces machines ont été fabriquées par les Dwemers, un peuple d’ingénieurs qui a disparu il y a des milliers d’années. C’est ce qui relie les trois lettres. Les pillards du hameau travaillent pour le Thalmor. La voleuse de l’auberge aussi, mais elle y est forcée. Quant aux bergers, ils sont en colère parce que le Thalmor a emmené trois des leurs dans la ruine et qu’ils ne sont jamais revenus.
        </p>
        <p>
          Enfin, le Thalmor veut un objet bien précis, qui se trouve tout au fond de la ruine. C’est une tablette de métal qui parle d’un vaisseau construit par les Dwemers pour voyager entre les étoiles. Les joueurs vont tomber plusieurs fois sur ces mots sans les comprendre. On leur expliquera à la fin du chapitre.
        </p>
      </BookSection>

      <BookSection title="Trois lettres à l’auberge">
        <p>
          Au scénario 4, les personnages sont arrivés dans une grande ville, Haltevoie ou Sentinelle selon leur choix. Ils y ont trouvé quelqu’un capable de lire leur carte. À Haltevoie, c’est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste. À Sentinelle, c’est <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand. Comme ça dépend de votre partie, on dira toujours « le contact ».
        </p>
        <p>
          La veille au soir, le contact a promis de leur montrer trois lettres. Il les attend au petit matin à la Lanterne sourde, l’auberge de la place du marché.
        </p>
        <ALire>
          <p>
            Il est très tôt et les volets de l’auberge sont encore fermés. Le patron a poussé les bancs pour laver le sol. Il a allumé une lanterne de fer au-dessus de votre table, et tout le reste de la salle est dans le noir. Au fond, sur une petite table, vous apercevez un verre de vin que personne n’a bu.
          </p>
          <p>
            Votre contact a les yeux rouges de quelqu’un qui n’a pas dormi. Il pose trois lettres devant vous, avec un bol sur chacune pour les tenir à plat. La première est écrite sur du papier d’emballage. La deuxième sent le ragoût. Sur la troisième, il a plu et l’encre a coulé.
          </p>
        </ALire>
        <p>
          Le verre de vin a son importance. Il appartient à la voleuse de l’auberge, qu’on rencontrera plus loin. Décrivez-le sans insister.
        </p>
        <p>
          Le contact résume les lettres une par une. « La garde n’a pas voulu aider ces gens, alors ils m’écrivent à moi. La première vient d’une vieille dame qui habite un hameau, Val-aux-Gerbes. On les pille toutes les nuits et il y a eu deux morts. Et vous savez ce qu’on leur prend ? On leur laisse le grain et on emporte des poulies. Des poulies ! Qui vole ça, à part quelqu’un qui veut descendre dans un trou ? »
        </p>
        <p>
          « La deuxième est de Bren, le patron d’ici. On vole les gens qui dorment chez lui, et on ouvre leur courrier. La troisième vient d’un marchand. Ses chariots sont arrêtés au pied d’un col, parce que des bergers bloquent la route. Ils disent que des étrangers très polis ont emmené trois hommes de leur village et qu’on ne les a jamais revus. »
        </p>
        <p>
          Il baisse la voix. « Je ne sais pas où est votre borne. Mais je suis sûr que le Thalmor est derrière tout ça. Il fait porter des caisses quelque part dans la montagne. L’un de ces gens a forcément vu où. »
        </p>
        <p>
          Dites clairement aux joueurs que les trois affaires mènent à la borne, et qu’une seule suffit. Ils peuvent donc prendre celle qui leur plaît. Une affaire se joue en une heure ou deux, et avec deux affaires vous avez déjà une longue soirée.
        </p>
        <RuleBox title="Combien de jours d’avance a le groupe" label="Règle">
          <p>
            Le Thalmor enverra d’abord des éclaireurs vers la ruine, dans quatre jours. Le reste de l’expédition partira dans huit jours. Le groupe a donc quatre jours devant lui. On compte ces jours en points, et on appelle ça l’Avance.
          </p>
          <p>
            L’Avance commence à 4. Elle commence à 3 si, au scénario 4, les personnages n’ont pas entendu la date du départ en espionnant la réunion du Thalmor, parce que le contact a perdu une journée à la trouver.
          </p>
          <p>
            Chaque affaire prend du temps et fait baisser l’Avance. Dites aux joueurs combien elle coûte avant qu’ils choisissent. Le retour en ville est compris.
          </p>
          <p>
            <strong>Aider le hameau</strong> prend 2 jours, donc 2 points.
          </p>
          <p>
            <strong>Trouver le voleur de l’auberge</strong> prend 1 jour, donc 1 point.
          </p>
          <p>
            <strong>Faire passer les chariots au col</strong> prend 2 jours, donc 2 points.
          </p>
          <p>
            <strong>Se reposer une journée ou faire un détour</strong> coûte 1 point.
          </p>
          <p>
            Si le groupe se sépare pour régler deux affaires en même temps, comptez seulement la plus longue. Prévenez quand même les joueurs qu’il y a cinq hommes armés au hameau et cinq archers au col.
          </p>
          <p>
            L’Avance servira quand le groupe ressortira de la ruine, à la fin du scénario 6. Des mercenaires payés par le Thalmor l’attendront dehors. Ils seront trois s’il reste 2 points ou plus, quatre s’il reste 1 point, et cinq s’il ne reste rien. Dans ce dernier cas, des éclaireurs seront même déjà sur place quand le groupe arrivera.
          </p>
        </RuleBox>
        <RuleBox title="Est-ce que le Thalmor les cherche" label="Règle">
          <p>
            Depuis le scénario 4, vous avez un compteur qui va de 0 à 6 et qu’on appelle l’Attention. Il montre à quel point le Thalmor est sur les traces du groupe. Reprenez-le au chiffre où il était à la fin du scénario 4.
          </p>
          <p>
            En ville, la règle est la même qu’avant. Chaque jet raté fait monter l’Attention de 1. S’il manque de 1 à 4 points, le personnage réussit quand même et ce point est son petit ennui. Au hameau et au col, un jet raté ne fait pas monter l’Attention, sauf si le texte le dit.
          </p>
          <p>
            Si l’Attention arrive à 6, trois soldats du Thalmor habillés comme tout le monde attaquent le groupe la nuit suivante. La scène est décrite plus bas, dans « La nuit avant le départ ». Après l’attaque, l’Attention redescend à 3.
          </p>
        </RuleBox>
        <Autrement titre="Si les joueurs refusent les trois affaires">
          <p>
            Le contact cherche la borne tout seul dans de vieilles cartes de mines. Il finit par la trouver, mais il y passe deux jours et l’Avance baisse de 2. Allez directement à « La dernière soirée en ville ».
          </p>
        </Autrement>
        <Autrement titre="Si le contact a été arrêté au scénario 4">
          <p>
            <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, la libraire qui avait organisé leur première rencontre avec le contact, apporte les lettres à sa place. Elle le remplacera jusqu’au scénario 8. Elle prend de gros risques en faisant ça, et elle demande vingt septims, la monnaie de l’Empire.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le hameau pillé la nuit">
        <p>
          Val-aux-Gerbes est un hameau de onze familles, à moins d’une journée de marche de la ville. Depuis une semaine, des visiteurs viennent le piller chaque nuit. La quatrième nuit, ils ont étranglé un couple dans son lit, les Orsel.
        </p>
        <p>
          Des voisins ont aperçu des visages gris dans le noir. Depuis, tout le monde est persuadé que ce sont des draugr, des morts-vivants qui sortent des vieux tombeaux.
        </p>
        <p>
          En vrai, ce sont cinq hommes bien vivants qui se sont mis de la cendre sur la figure. L’an dernier, un acheteur du Thalmor est passé au hameau, et un enfant lui a montré un joli morceau de machine dwemer. Le Thalmor sait donc qu’il y en a dans une de ces maisons, et il ne sait pas laquelle. Il paie les pillards pour les fouiller toutes.
        </p>

        <p>
          Les pièces sont dans un coffret, chez un fermier qui s’appelle Odran Sel. Les Orsel étaient ses voisins, et ils n’avaient rien du tout. Ils sont morts parce que les pillards sont entrés chez eux d’abord.
        </p>

        <BookHeading>L’arrivée à Val-aux-Gerbes</BookHeading>
        <p>
          Le groupe arrive dans l’après-midi par le chemin du sud. Il débouche sur une petite place avec un puits. À l’ouest, au bord des champs, il y a la maison d’Odran, avec un toit plat et une étable, puis celle des Orsel, et une grange. De l’autre côté des champs, on voit un petit bois. C’est de là que sortent les pillards.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          Les champs changent un peu selon votre partie. Près de Haltevoie, le blé est haut et trempé, et personne n’ose le moissonner. On peut s’y cacher facilement. Près de Sentinelle, on cultive de l’orge, qui est trop basse pour ça. Par contre, un canal passe au nord, avec une vanne. Si les personnages l’ouvrent avant la nuit, l’eau inonde le champ, les pillards pataugent dans la boue et le groupe joue avant eux pendant tout le combat.
        </p>
        <p>
          La lettre vient de <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne du hameau. Elle a plus de soixante-dix ans et elle s’occupe de tout le monde. Elle reçoit le groupe dans sa cuisine, au milieu des couvertures, parce que ses voisins ont trop peur pour dormir chez eux. Avant même de dire bonjour, elle pose trente septims sur la table, presque tous en petites pièces.
        </p>
        <p>
          « On a fait la quête. Comptez, si vous voulez, moi j’ai compté deux fois. » Elle pousse la bourse vers eux. « Les Orsel, c’est moi qui les ai mariés, et c’est moi qui les ai trouvés. On ne les a pas encore enterrés. Je voudrais faire ça bien, sans avoir peur que la nuit tombe. »
        </p>

        <BookHeading>Des morts-vivants bizarres</BookHeading>
        <p>
          Il reste quelques heures de jour, et les personnages peuvent faire le tour du hameau. Donnez-leur ce qui suit sans jet, pour qu’ils comprennent que cette histoire de morts-vivants ne tient pas debout.
        </p>
        <p>
          Les visiteurs ont ouvert le cadenas de la grange proprement, sans le casser. Ils ont laissé le grain, et ils ont pris de la corde, de l’huile et deux poulies. Le Thalmor en a besoin pour descendre dans la ruine. Après avoir tué les Orsel, ils sont même revenus chez eux pour arracher le plancher. Des morts-vivants ne font pas ça. Des gens qui cherchent quelque chose, si.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lire les traces dans les champs',
              test: 'Survie ou Perception DD 11',
              suite: 'Ce sont les traces de cinq hommes en bottes, venus tout droit du petit bois. Ils fouillent les maisons de cette rangée l’une après l’autre, et il n’en reste qu’une à faire. Cette nuit, ils iront chez Odran.',
              rate: 'le groupe comprend seulement qu’ils vont revenir. Cette nuit, les pillards arriveront avant qu’il soit prêt, et il ne pourra pas leur tendre d’embuscade.'
            },
            {
              quoi: 'Parler avec Odran',
              test: 'Discours DD 12',
              suite: 'Il avoue que le coffret est chez lui et il le montre. Il parle aussi d’un ravin qui passe derrière le petit bois. Si le groupe se cache là, il a +2 à la Furtivité cette nuit.',
              rate: 'Odran parle du temps qu’il fait et rentre chez lui. Mais il a peur, et pendant la nuit il sort changer le coffret de cachette. Les personnages le voient traverser la cour avec, et les pillards aussi.'
            }
          ]}
        />

        <BookHeading>Le fermier qui cache le coffret</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> a une quarantaine d’années, une femme et des enfants. L’an dernier, il a ramassé des petits morceaux de métal dans le ravin, parce qu’ils étaient jolis et que ça amusait ses petits. Il ne savait pas ce que c’était. Il les a rangés dans un coffret, et quand les pillages ont commencé, il l’a caché dans son étable, sous la mangeoire. Une petite cour sépare l’étable de la maison, et une échelle posée contre le mur permet de monter sur le toit.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          La nuit du meurtre, il a entendu du bruit chez les Orsel et il est resté dans son lit. Depuis, il a honte et il évite Mira. Si les joueurs réussissent leur jet de Discours, il tourne un moment autour du pot, puis il craque.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Il regarde ses bottes. « Écoutez. Ce qu’ils cherchent, c’est moi qui l’ai. Les Orsel, je les ai entendus, cette nuit-là. Je me suis dit que c’était leur chien. Ils n’ont pas de chien. Demain matin, je vous donne tout. Mais ne le dites pas à Mira. »
        </p>
        <p>
          Si les pillards repartent sans le coffret, Odran le donne au groupe le lendemain matin, même s’il n’avait rien avoué la veille. À l’intérieur, il y a surtout une tige d’airain, une petite barre de métal jaune faite pour entrer dans les machines des Dwemers. Elle donnera +2 à un seul jet sur un mécanisme, dans la ruine du scénario 6.
        </p>

        <BookHeading>Les pillards arrivent</BookHeading>
        <p>
          Au milieu de la nuit, cinq silhouettes au visage gris sortent du petit bois et marchent vers la maison d’Odran.
        </p>
        <p>
          Leur chef s’appelle <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>. C’est un ancien soldat de la Légion, l’armée de l’Empire. Il l’a quittée parce qu’elle ne le payait plus, et depuis il pille avec quatre anciens camarades. Il a eu l’idée de la cendre pour que les habitants aient peur et restent enfermés chez eux. Il avait interdit à ses hommes de tuer. Mais l’un d’eux, Skerr, a étranglé les Orsel. Ronvek a honte, et il a si peur de Skerr qu’il n’a rien osé dire.
        </p>
        <Choix
          options={[
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 12, en groupe',
              suite: 'On peut se cacher sur le toit d’Odran, dans la grange, ou au milieu du blé près de Haltevoie. Si les joueurs ont préparé un piège ou posé le coffret bien en vue pour attirer les pillards, ils ont +2. La première attaque de chacun fait 1d6 dégâts de plus. Dès que deux pillards sont à terre, Ronvek crie à ses hommes de s’enfuir. Si on lui coupe la route, il se rend.',
              rate: 'les pillards aperçoivent quelqu’un. Le combat commence quand même, mais sans les dégâts en plus.'
            },
            {
              quoi: 'Crier à Ronvek qu’on veut parler',
              test: 'Discours DD 13',
              suite: 'Il lève la main, ses hommes s’arrêtent et il écoute. Si le groupe est caché près du champ, il entend d’abord les pillards se disputer à propos du meurtre, et quelqu’un prononce le nom de Skerr. Accuser Skerr par son nom donne +2 au jet.',
              rate: 'Skerr n’attend pas la fin de la discussion. Il saute sur le personnage le plus proche et le combat commence.'
            },
            {
              quoi: 'Les laisser faire et les suivre',
              test: 'Furtivité DD 12',
              suite: 'Prévenez les joueurs qu’il faut d’abord envoyer Odran et sa famille dormir chez Mira. Un seul personnage lance le dé pour tout le groupe. Les pillards fouillent la maison, trouvent le coffret dans l’étable et repartent avec vers la montagne. Continuez avec « Suivre les pillards jusqu’à la borne ».',
              rate: 'les pillards entendent quelqu’un derrière eux à mi-chemin. Il faut se battre ou leur parler.'
            }
          ]}
        />
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Ronvek ne tue personne. Il prend le coffret et il s’en va. Mira soigne les blessés dans sa cuisine. Le lendemain matin, les personnages peuvent suivre les traces des pillards, et elles mènent tout droit à la borne.
          </p>
        </Autrement>

        <BookHeading>Que faire de Ronvek et de Skerr</BookHeading>
        <p>
          Jouez cette scène si Ronvek s’est rendu ou s’il a accepté de parler. Il s’essuie la figure et la cendre tombe par plaques. Puis il se tourne vers Skerr. « J’avais dit qu’on ne touchait à personne. Je l’avais dit devant tout le monde. »
        </p>
        <p>
          « La femme allait crier, répond Skerr. Vous étiez dehors, vous, chef. Elle me regardait et elle allait crier. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser partir Ronvek',
              suite: 'En échange, il leur livre Skerr. Il leur donne aussi le billet que lui a envoyé l’homme qui le paie. Ensuite, il s’en va avec ses trois autres hommes.'
            },
            {
              quoi: 'Vouloir les arrêter tous',
              suite: 'Ronvek sait que la garde le pendra à côté de Skerr. Il n’a plus rien à perdre et il se bat.'
            }
          ]}
        />
        <p>
          Si Ronvek livre Skerr, les habitants l’attachent au puits. La moitié du hameau veut le pendre tout de suite, et l’autre moitié veut l’amener à la garde. Mira demande aux personnages de décider devant tout le monde. « Si c’est moi qui décide, je le pends », dit-elle. Le hameau fera ce que le groupe dira.
        </p>

        <BookHeading>Suivre les pillards jusqu’à la borne</BookHeading>
        <p>
          Jouez cette scène si le groupe a laissé les pillards prendre le coffret et les a suivis. Ils marchent une bonne heure dans le noir, jusqu’à une grande pierre dressée au bord d’un chemin. Un homme habillé en gris les y attend.
        </p>
        <p>
          Il travaille pour Vaelor, un jeune espion du Thalmor que le groupe a vu à la réunion du scénario 4. L’homme ouvre le coffret, compte les morceaux de métal et paie Ronvek.
        </p>
        <p>
          « Il ne manque plus que la tablette du vaisseau, dit-il. Celle-là, on ne la trouvera pas dans un village. Elle est au fond du grand puits. » Puis il repart vers la ville avec le coffret.
        </p>
        <p>
          La pierre dressée, c’est la borne sept. Le groupe l’a trouvée sans se battre, mais le coffret est parti. Il contenait surtout une tige d’airain, un outil dwemer qui aurait servi dans la ruine. Les pillards ont été payés et ils ne reviendront plus au hameau.
        </p>
        <Autrement titre="Si le groupe attaque l’homme en gris">
          <p>
            S’il attend que les pillards soient partis, l’homme est seul sur le chemin. C’est un soldat du Thalmor en civil. Le groupe récupère le coffret avec la tige d’airain. Mais Vaelor ne voit pas revenir son messager, et l’Attention monte de 1. S’il attaque tout de suite, les cinq pillards se battent aussi.
          </p>
        </Autrement>

        <BookHeading>L’enterrement des Orsel</BookHeading>
        <p>
          Quoi qu’il se soit passé, les pillards ne reviendront pas. Si le groupe est resté au hameau, il peut remonter leurs traces au lever du jour. Elles le mènent à la pierre que les habitants appellent « la pierre aux chèvres ». En grattant la mousse, on trouve un sept. C’est la borne.
        </p>
        <p>
          Si Ronvek a parlé, s’il a été pris ou s’il est mort, le groupe a aussi son billet. On y voit le même cachet que sur le dossier volé au Thalmor, trois plumes autour d’un œil. Le billet montre le chemin des mines, depuis la borne jusqu’à un « grand puits ». Au dos, Ronvek a noté des mots qu’il ne comprenait pas : « Tablette. Vaisseau éthernautique. » Les joueurs ne comprendront pas non plus. Dites-leur que le contact saura peut-être.
        </p>
        <p>
          Quand les personnages reviennent, tout le hameau est dehors. On enterre enfin les Orsel, et Odran creuse la tombe. Mira remercie les personnages, puis elle leur pose une question. « Pourquoi eux ? Ils n’avaient rien, chez eux. » Juste derrière elle, Odran s’arrête de creuser.
        </p>
        <p>
          Si les joueurs savent que le coffret était chez Odran, ils doivent décider quoi répondre. Laissez-leur le temps d’en parler.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder le secret d’Odran',
              suite: 'Ils répondent à Mira qu’ils ne savent pas. Elle hoche la tête. Odran reprend sa pelle et ne regarde plus personne jusqu’à la fin.'
            },
            {
              quoi: 'Dire la vérité à Mira',
              suite: 'Tout le monde comprend que les Orsel sont morts à la place d’Odran. Les voisins s’écartent de lui, et il doit partir le jour même avec sa famille. Il demande au groupe de les accompagner en ville, où le contact lui trouvera du travail dans une écurie.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le voleur de l’auberge">
        <p>
          La deuxième lettre vient de <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, le patron de la Lanterne sourde. C’est l’auberge où le contact leur a montré les lettres. Bren l’a achetée il y a vingt ans, avec l’argent qu’il a reçu en quittant l’armée.
        </p>
        <p>
          Depuis quelque temps, on vole les bourses des voyageurs qui dorment chez lui. Tous les soirs, il ferme lui-même la porte de derrière. Le matin, il la retrouve ouverte.
        </p>
        <p>
          « Je ne vous demande pas grand-chose. Vous mangez, vous regardez les gens. Le ragoût est bon, ce soir. » Il offre la chambre, les repas et cinquante septims. « Quand vous saurez qui c’est, vous me le dites à moi d’abord. J’aimerais mieux que ça ne soit pas quelqu’un que je nourris. »
        </p>
        <RuleBox title="La voleuse mange la soupe de Bren" label="Pour le MJ">
          <p>
            Malheureusement pour lui, il la nourrit tous les soirs. La voleuse s’appelle <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>. Elle a vingt-deux ans et elle porte une broche magique. Dès qu’on tourne la tête, on oublie à quoi elle ressemble. Bren sait qu’il garde un bol de soupe pour une jeune fille timide, mais il est incapable de dire laquelle.
          </p>
          <p>
            Elle vole parce que le Thalmor l’oblige. Il cherche les trois feuilles que le groupe lui a prises, et il pense que des voyageurs les ont dans leurs bagages. Kesta fouille donc les sacs et ouvre les lettres. Elle prend aussi les bourses, pour qu’on croie à des vols ordinaires.
          </p>
          <p>
            Elle dort dans l’auberge même, dans un petit réduit caché sous l’escalier.
          </p>
        </RuleBox>

        <BookHeading>Une soirée dans la salle</BookHeading>
        <p>
          L’enquête prend une soirée et le groupe n’a pas besoin de sortir. Quand on entre dans l’auberge, le comptoir est à droite. Tout au fond, il y a la porte de derrière, avec une petite table juste à côté. L’escalier qui monte aux chambres est collé au mur de gauche et finit au-dessus de cette porte.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          Laissez les joueurs bavarder avec les clients et avec Pip, le garçon de treize ans qui fait les courses de l’auberge et qui adore raconter ce qu’il sait. Ils apprennent trois choses sans jet. Toutes les victimes venaient d’arriver en ville. On avait ouvert leurs lettres. Et quand on leur demande de décrire le voleur, personne ne raconte la même chose.
        </p>
        <p>
          Il y a aussi le verre de vin, sur la petite table du fond. Bren le sert chaque soir et ne se rappelle jamais à qui.
        </p>
        <Choix
          options={[
            {
              quoi: 'Observer la salle',
              test: 'Perception DD 13',
              suite: 'Les gens font tous un détour pour éviter la petite table, sans jamais la regarder. Une jeune femme y mange sa soupe.',
              rate: 'un personnage remarque la jeune femme trop tard, quand elle a la main dans un sac. Elle a déjà volé au groupe un objet ou une feuille du dossier.'
            },
            {
              quoi: 'Examiner la porte de derrière',
              test: 'Perception ou Crochetage DD 12',
              suite: 'Un petit loquet est caché dans le cadre de la porte. Il ouvre un panneau de bois, juste à côté. Derrière, sous l’escalier, il y a un réduit où quelqu’un dort, avec une couverture trop courte. Si les personnages attendent là, Kesta vient se coucher et ils la trouvent sans autre jet.',
              rate: 'ils ne trouvent rien, à part des traces de pas mouillés qui s’arrêtent devant un mur de bois.'
            },
            {
              quoi: 'Tendre un piège au voleur',
              prix: 'Attention +1',
              suite: 'Ils laissent dépasser une lettre d’un sac et parlent un peu fort d’Ammar, l’homme qui a volé les trois feuilles au Thalmor. Kesta s’approche, et ils ont +2 pour la repérer en observant la salle. Mais d’autres clients ont entendu ce nom, et l’un d’eux le répétera.'
            }
          ]}
        />
        <p>
          Au scénario 4, le groupe a peut-être lu une liste de paiements du Thalmor, avec le nom de l’auberge et trois dates. Ce sont les dates de trois vols. S’il l’a lue, il a +2 à tous les jets de cette enquête.
        </p>
        <Autrement titre="Si personne ne trouve la voleuse">
          <p>
            C’est elle qui vient. Au milieu de la nuit, une lame du plancher craque dans la chambre des personnages. L’un d’eux ouvre les yeux et la voit au pied de son lit.
          </p>
        </Autrement>

        <BookHeading>La voleuse raconte tout</BookHeading>
        <p>
          Kesta est morte de peur. Si les personnages essaient de l’attraper, elle s’enfuit par les toits, et il faut réussir un jet d’Athlétisme DD 14 pour la rattraper. S’ils lui parlent gentiment et ne se mettent pas devant la porte, elle reste et elle leur répond.
        </p>
        <p>
          « Lâchez-moi ! » Personne ne la tenait. Elle s’en aperçoit et elle s’assoit sur une marche. « Il le sait, Bren, que c’est moi ? Il me garde de la soupe. Il croit que je suis timide. » Elle s’essuie le nez avec sa manche.
        </p>
        <p>
          « Mon père devait de l’argent. Il est mort, et un Haut-Elfe a racheté la dette. Syllandil, il s’appelle. Il me parle toujours très gentiment. Je fouille des sacs, et lui, il efface un peu de la somme. »
        </p>
        <p>
          « Il cherche des gens qui ont lu un dossier. C’est vous, non ? J’étais sous l’escalier, l’autre matin, quand on vous a montré les lettres. J’ai encore rien dit. S’il vous trouve, il n’aura plus besoin de moi, et je sais ce qu’il fait des gens dont il n’a plus besoin. »
        </p>
        <p>
          Syllandil est l’inquisiteur du Thalmor, le Haut-Elfe aux cheveux blancs qui dirigeait la réunion du scénario 4. Kesta lui a volé une page et la cache sous sa couverture. Elle se disait qu’un jour, elle pourrait s’en servir pour le faire chanter. Elle la donne au groupe.
        </p>
        <p>
          C’est une liste d’objets que le Thalmor veut trouver. Une ligne est entourée : « Tablette, dite du vaisseau éthernautique. Grand puits, au nord de la borne sept, par le vieux chemin des mines. » Maintenant qu’il connaît le nom du chemin, le contact pourra retrouver la borne sur ses cartes.
        </p>
        <p>
          Le groupe récupère cette page quoi qu’il arrive. Si Kesta s’est enfuie, elle n’a pas eu le temps de repasser par son réduit. Le lendemain matin, Bren trouve le panneau ouvert. La page est sous la couverture, avec tout ce qu’elle avait volé aux personnages.
        </p>

        <BookHeading>Que faire de Kesta</BookHeading>
        <p>
          Kesta voudrait disparaître, mais elle n’a pas d’argent et elle ne connaît personne chez qui aller. Elle attend de voir ce que les personnages vont décider.
        </p>
        <Choix
          options={[
            {
              quoi: 'La cacher',
              prix: 'Attention +1',
              suite: (
                <>
                  <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, la guérisseuse du quartier, la loge gratuitement dans son dispensaire. Kesta garde sa broche et promet de rendre un service au groupe avant son départ. Mais Syllandil remarque que son espionne a disparu et il la fait chercher.
                </>
              )
            },
            {
              quoi: 'La convaincre de mentir à Syllandil',
              test: 'Discours DD 13',
              suite: 'Elle reste à l’auberge, elle arrête de voler et elle décrit à Syllandil des voyageurs qui n’existent pas. L’Attention baisse de 2, ou seulement de 1 s’il manquait de 1 à 4 points.',
              rate: 'elle prend peur et elle s’enfuit. Pour une fois, ce jet raté ne fait pas monter l’Attention.'
            },
            {
              quoi: 'La livrer à la garde',
              prix: 'Attention +2',
              suite: 'En cellule, elle racontera tout ce qu’elle sait du groupe. Bren est fâché, parce qu’il ne voulait pas de soldats chez lui. Il ne paie que vingt-cinq septims et il ne veut plus loger les personnages.'
            }
          ]}
        />
        <p>
          Si Kesta est cachée ou si elle ment à Syllandil, les vols s’arrêtent et Bren paie les cinquante septims. Il demande quand même qui c’était. Si les personnages le lui disent, il reste un moment devant sa marmite. « Elle aurait pu m’en parler, de cette dette. » Puis il remplit un bol et demande où il faut le porter.
        </p>
        <Autrement titre="Si Kesta s’est enfuie">
          <p>
            Elle se cache de Syllandil autant que du groupe, et elle ne raconte rien à personne. Les vols s’arrêtent, mais Bren ne sait pas pourquoi et ne saura jamais qui c’était. Il ne paie que vingt-cinq septims.
          </p>
        </Autrement>
        <Autrement titre="Si Maren cache déjà quelqu’un">
          <p>
            Au scénario 4, le groupe a peut-être déjà caché chez Maren une jeune apprentie, Sera Linne. Le dispensaire n’a qu’une place. Dans ce cas, c’est la libraire Nahla qui loge Kesta dans son arrière-boutique, et elle demande vingt septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les bergers qui bloquent la route">
        <p>
          La troisième lettre vient de <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand qui voyage avec ses chariots. C’est un Khajiit, un homme-chat, et comme beaucoup de Khajiits il dit « Ra’zzir » au lieu de dire « je ». Le groupe l’a rencontré au scénario 3, au village de Puits-Maigre, où il cherchait sa mule. Si vous jouez à Sentinelle, il a même fait toute la route avec lui. Si vous jouez à Haltevoie, Ra’zzir a changé de route en chemin, parce qu’un nouveau client le payait très bien.
        </p>
        <p>
          Il attend les personnages dans la cour de l’auberge. Il a laissé ses trois chariots au pied d’un col, à moins d’une journée de la ville. Des bergers empêchent tout le monde de passer, et il veut une escorte pour arriver de l’autre côté.
        </p>
        <p>
          « Ra’zzir paie trente septims ce matin et trente de l’autre côté. C’est honnête, non ? À Puits-Maigre, Ra’zzir a vu un avis de recherche, et il n’en a parlé à personne. Alors vous, vous ne demandez pas à Ra’zzir pourquoi il est pressé. Et surveillez le deuxième chariot. La roue fait un bruit que Ra’zzir n’aime pas du tout. »
        </p>
        <p>
          Il ne dit pas tout. Ce client lui a confié une caisse à livrer dans la montagne et lui a demandé de ne pas regarder dedans. Il se doute que c’est louche. La caisse appartient au Thalmor et elle est dans le troisième chariot, sous des sacs d’épices.
        </p>
        <Autrement titre="Si Ra’zzir est mort ou fâché avec le groupe">
          <p>
            Sa nièce Zahrasha conduit les chariots à sa place. Elle propose le même marché et elle fait les mêmes choses que lui dans toute la suite.
          </p>
        </Autrement>

        <BookHeading>Un tas de rochers en travers de la route</BookHeading>
        <p>Le groupe rejoint les chariots et monte avec eux vers le col. Lisez ce texte quand il arrive en haut.</p>
        <ALire>
          <p>
            Vous montez depuis le matin entre deux pentes raides. La route tourne une dernière fois et s’arrête devant un tas de rochers plus haut qu’un homme. On voit dessus des coups de pioche tout frais. Derrière vous, les cochers serrent les freins en jurant.
          </p>
          <p>
            « Pas plus loin ! » La voix est enrouée. Cinq personnes sont assises sur la pente de droite, sous des couvertures. Une femme se lève, un arc à la main. Elle a les lèvres gercées par le froid. « Dites à votre marchand de descendre. Je veux voir tout le monde. »
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          La femme à l’arc est la meneuse des bergers. Près de Haltevoie, elle s’appelle Ysolde, et le brouillard couvre la bruyère autour d’elle. Près de Sentinelle, elle s’appelle Hajar. Sa famille garde ce passage depuis toujours, et un vent sec porte les voix très loin.
        </p>
        <p>
          Elle se moque des marchandises. Il y a une dizaine de jours, des étrangers bien habillés sont venus dans son village. Ils ont payé trois hommes pour les guider jusqu’à l’Airain creux, la ruine où le groupe veut aller. Aucun n’est revenu, et personne au village n’ose aller les chercher. Alors elle bloque la route et elle attend que ces étrangers repassent.
        </p>
        <p>Elle s’adresse d’abord au marchand. « Vous êtes avec ceux qui ont emmené nos hommes ? »</p>
        <p>« Avec personne, répond Ra’zzir. Ra’zzir transporte des épices. »</p>
        <p>« Eux aussi, ils disaient qu’ils avaient des épices. » Elle le regarde un moment. « Ouvrez les chariots. »</p>

        <BookHeading>La caisse cachée sous les épices</BookHeading>
        <p>
          Pendant que la meneuse descend de sa pente, Ra’zzir se met devant le troisième chariot et il devient nerveux. Les personnages ont juste le temps de regarder dedans avant elle.
        </p>
        <p>
          Une des caisses fait un bruit de métal quand on la touche. Sous une couche d’épices, il y a des pièces de machines dwemers emballées dans de la laine. Sur la caisse, on reconnaît le cachet du Thalmor, trois plumes autour d’un œil.
        </p>
        <p>
          « Ra’zzir a senti l’odeur d’huile, avoue le marchand. Il n’a pas regardé dedans. On le payait bien pour ne pas regarder. »
        </p>
        <p>
          Une étiquette est clouée sous le couvercle : « À déposer borne sept, vieux chemin des mines, après le col. À compléter par la tablette du vaisseau éthernautique, au grand puits. Puis Alinor. » Alinor est la capitale des Hauts-Elfes. Et maintenant, le groupe sait où est la borne : sur ce chemin, juste après le col.
        </p>
        <Choix
          titre="Avant que la meneuse arrive"
          options={[
            {
              quoi: 'Examiner les pièces de machine',
              test: 'Savoir (Dwemers) DD 13',
              suite: 'On dirait des genoux et des coudes. Une fois montée, la machine aurait la forme d’un homme et la taille d’une tour.',
              rate: 'une pièce se met à bourdonner et les mules s’affolent. Là-haut, tous les bergers ont compris qu’il y a quelque chose dans ce chariot.'
            }
          ]}
        />

        <BookHeading>À qui laisser la caisse</BookHeading>
        <p>
          Si la meneuse voit le cachet, elle comprendra tout de suite, parce que les étrangers avaient le même. Les personnages doivent donc décider très vite ce qu’ils font de la caisse.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la caisse à la meneuse',
              prix: 'Attention +1',
              suite: 'Elle ouvre la route et elle conduit elle-même le groupe jusqu’à la borne. Mais Ra’zzir vient de perdre un gros client, et il refuse de payer les trente derniers septims. Le Thalmor va chercher qui a pris sa caisse, et c’est pour ça que l’Attention monte.'
            },
            {
              quoi: 'Promettre de chercher ses trois hommes',
              test: 'Discours DD 13',
              suite: 'Elle garde la caisse jusqu’à ce qu’ils reviennent, et elle laisse passer les chariots. Ra’zzir paie tout et écrit à son client que la caisse est bloquée au col. S’il manque de 1 à 4 points, elle accepte aussi, mais personne ne l’aidera à enlever les rochers et le groupe y passe la nuit.',
              rate: 'elle laisse passer les deux premiers chariots et garde le troisième avec tout ce qu’il y a dedans. Ra’zzir ne paie plus que quinze septims à l’arrivée.'
            },
            {
              quoi: 'Cacher la caisse et contourner les bergers',
              test: 'Survie DD 12, en groupe',
              suite: 'Ils font semblant de repartir et passent de nuit par un sentier. Tout est expliqué dans « Passer par le sentier des chèvres ».'
            },
            {
              quoi: 'Passer de force',
              suite: 'Les cinq bergers sont cachés derrière de gros blocs, dix mètres au-dessus de la route, et ils tirent sur le groupe. Pour les frapper au corps à corps, il faut d’abord passer un tour à grimper. Ils arrêtent de se battre au premier mort, dans un camp ou dans l’autre.'
            }
          ]}
        />
        <p>
          Si les personnages disent qu’ils vont à l’Airain creux, la meneuse baisse son arc. « Alors vous descendrez, vous. Nous, on n’a pas osé, et j’en suis malade. Ils sont trois. Revenez me dire ce qu’ils sont devenus. Même s’ils sont morts. Surtout s’ils sont morts. Leurs mères attendent. »
        </p>
        <p>
          Si le groupe promet, notez-le. Quand il ressortira de la ruine, un berger du col l’attendra pour avoir des nouvelles.
        </p>

        <BookHeading>Passer par le sentier des chèvres</BookHeading>
        <p>
          Un peu avant les rochers, un sentier part sur la gauche, longe un ravin et rejoint la route plus loin. Le groupe attend la nuit, puis pousse les chariots à la main et sans lumière. C’est là que tout le monde fait le jet de Survie DD 12.
        </p>
        <p>
          Si c’est raté, la roue qui grinçait casse et le deuxième chariot tombe dans le ravin. Le groupe passe quand même, mais Ra’zzir ne paie plus que quinze septims à l’arrivée.
        </p>
        <p>
          De l’autre côté, Ra’zzir dépose la caisse à la borne sept. Il écrit à son client que tout est livré et il parle un peu de son escorte. Le Thalmor pense que les personnages sont de simples gardes, et l’Attention baisse de 1. Par contre, les pièces de machine partent pour Alinor.
        </p>
        <Autrement titre="Si un berger meurt">
          <p>
            Les autres ramassent leur compagnon et s’écartent sans dire un mot. La route est libre et Ra’zzir livre la caisse à la borne, comme s’il était passé par le sentier. Mais les gens du col n’oublieront pas. Ils refuseront d’aider le groupe aux scénarios 6 et 7.
          </p>
        </Autrement>
        <Autrement titre="Si les bergers gagnent le combat">
          <p>
            La meneuse prend la caisse, fait soigner les personnages et les renvoie vers la ville. Ra’zzir a eu le temps d’arracher l’étiquette et il la leur donne, donc ils savent où est la borne. Mais il ne paie pas les trente derniers septims.
          </p>
        </Autrement>
        <Autrement titre="Si personne n’a ouvert la caisse">
          <p>
            Au moment de se quitter, Ra’zzir donne au groupe l’étiquette du couvercle, où le chemin de la borne est écrit. Il a peur qu’on la trouve sur lui.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Le chef des pillards du hameau. Il se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Fuit à la moitié de sa Santé, sauf Skerr qui se bat jusqu’au bout.' },
          { nom: 'Berger du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tire caché derrière un rocher, plus haut que la route.' },
          { nom: 'La meneuse des bergers', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Se bat à l’arc, au même endroit.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Attaque à l’auberge, seulement si l’Attention arrive à 6. S’en va dès qu’il a les papiers.' }
        ]}
      />

      <BookSection title="La dernière soirée en ville">
        <p>
          Les personnages savent enfin où est la borne et ils ont réglé une affaire ou deux. Ils retrouvent leur contact à la Lanterne sourde, à la même table que le premier matin, pour préparer le départ.
        </p>
        <p>
          Si Bren est fâché et ne veut plus d’eux dans son auberge, tout se passe chez la libraire Nahla, entre les piles de livres.
        </p>
        <Autrement titre="Si le groupe veut aller à la ruine sans repasser par la ville">
          <p>
            Au hameau ou au col, les personnages sont déjà tout près de la borne, et ils auront peut-être envie de continuer. Prévenez-les que le contact leur prépare du matériel. S’ils y vont quand même, sautez cette soirée et rendez-leur 1 point d’Avance. Ils n’ont pas le cadeau du contact.
          </p>
          <p>
            Mira ou la meneuse des bergers leur trouve la même guide, Yara, et fait prévenir le contact. C’est Yara qui leur dit que la grande porte est bouchée et qu’il faut descendre par le puits. Si Salim gardait le dossier, il le leur apportera à la fin du scénario 7.
          </p>
        </Autrement>
        <ALire>
          <p>
            Les derniers clients sont montés se coucher. Sous la lanterne de fer, une carte a remplacé les lettres. Elle est couverte de traits de crayon, et quelqu’un a renversé du thé sur la mer. Votre contact pose le doigt sur la ville, suit un chemin presque effacé et s’arrête.
          </p>
          <p>
            Il met un petit caillou à cet endroit. « Voilà votre borne. À moins d’une journée d’ici. Je l’ai cherchée partout, et des bergers s’assoient dessus pour manger. »
          </p>
        </ALire>
        <p>
          C’est ici que les joueurs apprennent ce que veut le Thalmor. Le contact a compris à quoi correspondaient les mots qu’ils ont lus ou entendus. S’ils n’ont rien trouvé à ce sujet, il l’a découvert lui-même en cherchant la borne dans ses livres.
        </p>
        <p>
          « Au fond de cette ruine, il y a une tablette, et le Thalmor la veut. Elle parle d’un vaisseau éthernautique. J’ai dû vérifier le mot. C’est un navire fait pour voyager dans le Vide, le grand espace noir entre notre monde et les autres. Je ne sais pas ce qu’ils veulent en faire. Mais ils ont tué des gens pour y aller, alors j’aimerais autant que vous arriviez les premiers. »
        </p>
        <p>
          Il montre le trajet sur la carte. « Vous allez jusqu’à la borne, puis au nord par le chemin des mines. Il faut deux jours de marche en tout. La grande porte de la ruine est bouchée, vous devrez descendre par le grand puits. »
        </p>
        <p>
          « Partez demain avant le jour. Maintenant que j’ai le nom du chemin, j’ai trouvé quelqu’un pour vous guider. Elle s’appelle Yara, elle y passe depuis qu’elle est petite. Ne vous attendez pas à de la conversation. »
        </p>
        <p>
          Il leur rappelle aussi que trois bergers sont descendus dans cette ruine pour le Thalmor et qu’ils ne sont pas remontés.
        </p>
        <p>
          Si le groupe a vu les pièces de la caisse de Ra’zzir et les lui décrit, il ne comprend pas. Des genoux et des coudes sur un navire, ça n’a pas de sens. Il pense plutôt au grand chantier près d’Alinor dont parlent les feuilles d’Ammar. Il a raison. Le Thalmor y reconstruit un géant de métal, mais ça, gardez-le pour vous.
        </p>

        <BookHeading>Le cadeau du contact</BookHeading>
        <p>
          Le contact a préparé quelque chose pour les aider dans la ruine. Choisissez celui de votre partie.
        </p>
        <p>
          <strong>À Haltevoie,</strong> Celinne a passé ses soirées à traduire une notice écrite par les Dwemers. Elle donne +2 à un seul jet de Savoir dans la ruine. « Vous m’écrirez ? » Elle se reprend. « Non, n’écrivez pas, ce serait imprudent. Mais revenez. Je voudrais savoir ce qu’il y avait au fond. »
        </p>
        <p>
          <strong>À Sentinelle,</strong> Salim a préparé deux mules, des cordes et des vivres. Grâce à ça, le voyage se fera sans aucun jet. Il resserre une sangle qui tenait très bien et il glisse un sac de dattes dans les bagages. Si Salim gardait le dossier du groupe, il est caché sous les dattes. « Partez, partez, sinon je vais pleurer devant mes porteurs. »
        </p>
        <Autrement titre="Si Nahla remplace le contact">
          <p>
            Elle leur prête son vieux relevé de mines, qui donne +2 à un seul jet de Savoir dans la ruine.
          </p>
          <p>
            À Sentinelle, si Salim avait caché le dossier dans un chargement de sel, elle l’en a sorti juste avant que le Thalmor vienne fouiller. Elle le rend au groupe.
          </p>
        </Autrement>

        <BookHeading>Riven Sloane vient réclamer son dû</BookHeading>
        <p>
          <Pnj slug="riven-sloane">Riven Sloane</Pnj> est un faussaire que le groupe a rencontré à Puits-Maigre, au scénario 3. Jouez cette visite seulement si les personnages lui doivent encore un service, par exemple parce qu’il leur a fabriqué un faux avis de recherche.
        </p>
        <p>
          L’hiver dernier, on l’a payé pour livrer des caisses marquées de trois plumes. Il ne savait pas qu’elles étaient au Thalmor. Son associé, Tobin, en a ouvert une par curiosité, et on l’a tué pour ça. Depuis, Riven cherche qui a donné l’ordre. Il n’aime pas se montrer en ville, mais il est venu exprès. Ce soir, il tire une chaise et s’assoit à la table du groupe.
        </p>
        <p>
          « Vous me devez quelque chose, et je ne veux pas d’argent. Je veux un nom. J’ai promis à la femme de Tobin de lui dire qui a fait ça. Vous avez approché ces gens-là de plus près que moi. C’est lequel qui paie les autres ? »
        </p>
        <p>
          La réponse est Syllandil, l’inquisiteur aux cheveux blancs. Si les joueurs donnent son nom, Riven ira se mettre en danger. S’ils en donnent un autre, il voit bien qu’ils mentent, et vous faites comme s’ils avaient refusé.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner le nom de Syllandil',
              prix: 'Attention +1',
              suite: 'Ils ne lui doivent plus rien. Riven se lève et va poser des questions beaucoup trop directes en ville. Le Thalmor finit par se demander qui lui a parlé.'
            },
            {
              quoi: 'Refuser',
              prix: 'Avance -1',
              suite: 'Riven veut ce nom plus que tout, alors il va le demander à un homme de Vaelor, l’espion du Thalmor. En échange, il lui donne l’heure de leur départ, et les mercenaires partent plus tôt. Ils ne lui doivent plus rien non plus.'
            }
          ]}
        />
        <p>
          Si le groupe doit aussi un service à S’rifa, la contrebandière évadée avec eux au scénario 1, elle viendra le réclamer plus tard, au scénario 8.
        </p>

        <BookHeading>Kesta rend service</BookHeading>
        <p>
          Jouez cette petite scène si le groupe a caché Kesta, la voleuse de l’auberge. Elle est tout à coup debout près de la table et personne ne l’a vue entrer. Elle pose une feuille devant eux. C’est la description des personnages, écrite par Syllandil, et elle vient de la voler sur son bureau.
        </p>
        <p>
          « Il a écrit que vous aviez l’air fatigué, dit-elle à l’un d’eux. C’est vrai. » L’Attention baisse de 1.
        </p>

        <BookHeading>La nuit avant le départ</BookHeading>
        <p>
          Tout le monde monte se coucher. Regardez maintenant le compteur d’Attention, et jouez la scène qui correspond.
        </p>
        <p>
          <strong>À 2 ou moins,</strong> Pip, le garçon de courses, vient leur dire au revoir et refuse la pièce qu’on lui tend. « On m’a déjà payé. Un monsieur voulait savoir par quelle porte vous partiez. J’ai dit celle du nord. Alors sortez par le sud et faites le tour. » Grâce à lui, le groupe quitte la ville sans être vu. Vaelor trouvera les chambres vides dans la journée et comprendra qu’ils sont partis.
        </p>
        <p>
          <strong>De 3 à 5,</strong> un personnage reconnaît dans la rue un homme qu’il a déjà croisé le matin. Plus tard, pendant que le groupe fait ses sacs, l’homme est sous la fenêtre de la chambre. Il s’en va sans se presser. Il va prévenir Vaelor de leur départ.
        </p>
        <p>
          <strong>À 6,</strong> trois soldats du Thalmor habillés comme tout le monde montent l’escalier en pleine nuit et défoncent la porte de la chambre. Ils veulent les feuilles du dossier. Si le Thalmor les a déjà reprises, ils veulent la copie de la carte. Si le groupe dort chez Nahla, jouez la même scène dans son arrière-boutique.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          À Haltevoie, Celinne a peut-être recopié le dossier au scénario 4. Dans ce cas, d’autres soldats fouillent sa maison au même moment et emportent sa copie.
        </p>
        <Choix
          titre="Comment finit l’attaque"
          options={[
            {
              quoi: 'Le groupe repousse les soldats',
              suite: 'Il garde ses papiers et il part avant le jour.'
            },
            {
              quoi: 'Le groupe perd le combat',
              prix: 'Avance -1',
              suite: 'Les soldats prennent les papiers. Quelqu’un avait noté le jour du départ dans la marge, et Vaelor presse ses hommes de partir. S’il n’y a pas de papiers à prendre, les soldats emmènent un personnage. Syllandil l’interroge, puis il le relâche le lendemain pour le faire suivre.'
            }
          ]}
        />
        <Autrement titre="Si l’Attention arrive à 6 avant la dernière soirée">
          <p>
            Jouez la même attaque la nuit suivante, sans attendre la fin du chapitre. Si les soldats prennent les papiers, l’Avance ne baisse pas, parce que le jour du départ n’est pas encore écrit dessus. Le contact se souvient de la carte et le groupe peut continuer.
          </p>
        </Autrement>

        <BookHeading>Le départ</BookHeading>
        <p>Il ne reste plus qu’à partir. Lisez ce texte pour finir la séance.</p>
        <ALire>
          <p>
            Il fait encore nuit et les rues sont vides. Derrière les remparts, une petite femme sèche vous attend, une corde bleue en travers de l’épaule. Elle vous compte, puis elle regarde longuement vos chaussures et ne dit rien.
          </p>
          <p>
            Elle se met en marche sans vérifier que vous suivez. Dans votre dos, une cloche sonne et quelqu’un ouvre un volet. La montagne est devant vous, toute noire, avec un peu de jour derrière.
          </p>
        </ALire>
        <p>
          Cette femme, c’est <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, la guide trouvée par le contact. Elle marche vite et connaît bien son métier. Le scénario 6 commence le soir même, autour d’un feu, quand il ne reste qu’une demi-journée de marche jusqu’au puits.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi pendant ce chapitre.
        </p>
        <p>
          Ensuite, calculez l’Avance qui reste. Partez de 4 points, ou de 3 si le groupe n’avait pas entendu la date. Enlevez 1 pour l’auberge, 2 pour le hameau et 2 pour le col, puis les points perdus en chemin. Si vous tombez en dessous de 0, comptez 0.
        </p>
        <p>
          Cochez enfin ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Il reste au moins 2 points d’Avance.', change: 'Trois mercenaires attendront le groupe à la sortie de la ruine.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il reste 1 point d’Avance.', change: 'Les mercenaires seront quatre.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il ne reste plus d’Avance.', change: 'Les mercenaires seront cinq. Des éclaireurs regarderont déjà le groupe descendre dans le puits.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le fermier Odran a donné son coffret.', change: 'Le groupe a la tige d’airain. Elle donne +2 à un seul jet sur un mécanisme de la ruine.', quand: 'Scénario 6' },
            { fait: 'Le groupe a dit à Mira pourquoi les Orsel sont morts.', change: 'Odran et sa famille ont quitté le hameau. Il travaille dans une écurie en ville.' },
            { fait: 'Le hameau est débarrassé des pillards.', change: 'On moissonne enfin. La légate Serena, qui commande l’armée de l’Empire dans la région, l’apprendra et écoutera mieux le groupe.', quand: 'Scénario 8' },
            { fait: 'La voleuse Kesta est cachée, ou elle ment à Syllandil.', change: 'Le Thalmor n’a plus d’espion à l’auberge. Silene Noct, une espionne que le groupe rencontrera plus tard, le trouvera plus sympathique.', quand: 'Scénario 8' },
            { fait: 'Le groupe a promis de chercher les trois bergers.', change: 'La meneuse garde la caisse. Un berger attendra le groupe à la sortie de la ruine pour avoir des nouvelles. S’il lui dit la vérité, les gens du col l’aideront contre les mercenaires.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le groupe n’a rien promis, et aucun berger n’est mort au col.', change: 'Un berger viendra quand même demander des nouvelles. Si le groupe lui dit la vérité, les gens du col l’aideront aussi.', quand: 'Scénarios 6 et 7' },
            { fait: 'Un berger est mort à cause du groupe.', change: 'Aucun berger ne viendra leur parler. Si le groupe s’enfuit par la pente de cailloux près de la ruine, ce sera plus difficile.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le Thalmor a reçu la caisse de Ra’zzir ou le coffret d’Odran.', change: 'Vedran Relas, un envoyé de la province de Morrowind, verra cette livraison dans une liste. Il demandera au groupe s’il savait ce que c’était.', quand: 'Scénario 8' },
            { fait: 'Le contact, ou Nahla, a fait son cadeau.', change: 'La notice de Celinne ou le relevé de mines de Nahla donne +2 à un seul jet de Savoir. Avec les mules de Salim, le voyage se fait sans jet.', quand: 'Scénario 6' },
            { fait: 'Les soldats du Thalmor ont pris les papiers.', change: 'Le groupe connaît le chemin par cœur, mais il a perdu ses preuves contre le Thalmor.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
