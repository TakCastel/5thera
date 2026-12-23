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

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Les personnages veulent atteindre l’Airain creux, une ruine perdue dans la montagne, avant les Hauts-Elfes
          du Thalmor. Sur leur carte, le chemin part d’une vieille borne de pierre qui porte le numéro sept. En ville,
          personne ne sait où elle est.
        </p>
        <p>
          Trois lettres arrivent sur leur table. Un hameau se fait piller la nuit, un voleur dépouille les voyageurs
          de l’auberge et une caravane est bloquée sous un col. Chacune de ces affaires mène à la borne.
        </p>
        <p>
          Une seule suffit pour partir. Une deuxième rapporte de l’argent, un objet ou des amis, mais elle prend des
          jours, et le Thalmor se prépare à partir lui aussi. Aux joueurs de choisir.
        </p>
      </BookSection>

      <BookSection title="Trois lettres sous la lanterne">
        <p>
          Au scénario 4, le groupe a espionné une réunion secrète du Thalmor. Tôt le matin, l’allié qui a déchiffré la
          carte lui donne rendez-vous à l’auberge de la Lanterne sourde. À Haltevoie, c’est l’archiviste{' '}
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. À Sentinelle, c’est le courtier{' '}
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Nous l’appellerons toujours « le contact ».
        </p>
        <ALire>
          <p>
            Les volets sont encore fermés. L’aubergiste a poussé les bancs pour laver le sol et il a allumé la
            lanterne de fer au-dessus de votre table. Le reste de la salle est dans le noir. Tout au fond, sur une
            petite table, vous devinez un verre de vin que personne n’a bu.
          </p>
          <p>
            Votre contact a les yeux rouges. Il pose trois lettres devant vous et met un bol sur chacune pour les
            tenir à plat. La première est écrite sur du papier d’emballage. La deuxième sent le ragoût. Sur la
            troisième, l’encre a coulé.
          </p>
        </ALire>
        <p>
          « La garde a renvoyé ces gens chez eux, alors ils m’écrivent. Dans la première, une vieille dame raconte
          qu’on pille son hameau. Il y a deux morts. On lui a laissé son grain et on lui a pris des poulies. Des
          poulies ! Qui vole ça, à part quelqu’un qui veut descendre quelque part ? »
        </p>
        <p>
          « La deuxième est de Bren, le patron d’ici. On vole les gens qui dorment chez lui et on lit leur courrier.
          La dernière vient d’un marchand. Ses chariots sont coincés sous un col, des bergers bloquent la route. Des
          étrangers très polis ont emmené trois hommes de leur village, et on ne les a jamais revus. »
        </p>
        <p>
          Il baisse la voix. « Je ne sais pas où est votre borne. Mais tout ça sent le Thalmor. Ils font porter des
          caisses quelque part dans la montagne, et quelqu’un a bien dû voir où. »
        </p>
        <p>
          Il a raison. La borne sept se dresse au bord du vieux chemin des mines, un peu au-dessus du hameau et du
          col. Le Thalmor y dépose les affaires de son expédition. Les montagnards passent devant tous les jours, mais
          la mousse a mangé le numéro et ils l’appellent la pierre aux chèvres.
        </p>
        <p>
          Dites-le aux joueurs : les trois pistes mènent au même endroit, ils peuvent suivre leur envie. Deux affaires
          remplissent déjà une longue soirée de jeu.
        </p>
        <RuleBox title="L’Avance sur les éclaireurs" label="Règle">
          <p>
            Les éclaireurs du Thalmor partent dans quatre jours, le reste de l’expédition dans huit. L’Avance compte
            les jours qu’il reste au groupe pour partir avant eux. Elle commence à 4, ou à 3 si personne n’a entendu
            la date du départ à la réunion. Annoncez aux joueurs ce que coûte chaque affaire avant qu’ils choisissent.
          </p>
          <p>
            <strong>Le hameau.</strong> Coûte 2 points.
          </p>
          <p>
            <strong>L’auberge.</strong> Coûte 1 point.
          </p>
          <p>
            <strong>Le col.</strong> Coûte 2 points.
          </p>
          <p>
            <strong>Une journée de repos ou de détour.</strong> Coûte 1 point.
          </p>
          <p>
            <strong>À l’arrivée.</strong> Avec 2 points ou plus, trois mercenaires attendront le groupe à la sortie de
            la ruine. Avec 1 point, ils seront quatre. À 0 ou moins, ils seront cinq et des éclaireurs seront déjà sur
            place.
          </p>
        </RuleBox>
        <RuleBox title="L’Attention du Thalmor" label="Règle">
          <p>
            L’Attention dit à quel point le Thalmor cherche le groupe. Reprenez-la où elle en était à la fin du
            scénario 4. En ville, un jet raté ajoute toujours 1. Au hameau et au col, il n’ajoute rien.
          </p>
          <p>
            <strong>À 6.</strong> Trois soldats en civil attaquent la nuit suivante, comme dans la scène « Des pas
            derrière la porte ». L’Attention redescend ensuite à 3.
          </p>
        </RuleBox>
        <Autrement titre="Si les joueurs refusent les trois affaires">
          <p>
            Le contact passe deux jours le nez dans de vieilles cartes de mines et finit par trouver la borne.
            L’Avance baisse de 2. Passez à « Dernière veillée avant la montagne ».
          </p>
        </Autrement>
        <Autrement titre="Si le contact a été arrêté au scénario 4">
          <p>
            La libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> apporte les lettres et remplace
            le contact jusqu’au scénario 8. Elle prend de gros risques, alors elle réclame vingt septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les faux morts de Val-aux-Gerbes">
        <p>
          Val-aux-Gerbes compte onze familles, à moins d’une journée de la ville. Depuis une semaine, des visiteurs le
          pillent chaque nuit. La quatrième nuit, ils ont étranglé les Orsel, un couple, dans leur lit. Des voisins
          ont aperçu des visages gris, et tout le monde parle de draugr, les morts-vivants des vieux tombeaux.
        </p>
        <p>
          En vrai, ce sont cinq hommes bien vivants, avec de la cendre sur la figure. Un acheteur du Thalmor les paie
          pour retrouver un coffret de vieilles pièces dwemers. Les Dwemers sont le peuple disparu qui a construit la
          ruine.
        </p>
        <p>
          Le coffret est chez Odran Sel, le voisin des Orsel. Les pillards se sont trompés de porte.
        </p>
        <p>
          Le groupe arrive l’après-midi par le sud, sur une petite place avec un puits. À l’ouest, au bord des champs,
          il y a la maison des Orsel et celle d’Odran Sel, avec son toit plat et son étable. De l’autre côté des
          champs, un bosquet. Les pillards viennent de là.
        </p>
        <p>
          Près de Haltevoie, les champs sont pleins de blé trempé que personne n’ose moissonner. Près de Sentinelle,
          on cultive une orge basse entre des canaux. On s’y cache mal, mais on peut ouvrir une vanne : le champ est
          inondé et les pillards pataugent.
        </p>
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne, a écrit la lettre. Elle reçoit le groupe dans
          sa cuisine, au milieu des couvertures. Ses voisins n’osent plus dormir chez eux. Avant même de dire bonjour,
          elle pose trente septims sur la table, presque tous en petites pièces.
        </p>
        <p>
          « On a fait la quête. Comptez, si vous voulez, moi j’ai compté deux fois. » Elle pousse la bourse vers eux.
          « Les Orsel, je les ai mariés, et c’est moi qui les ai trouvés. Ils ne sont pas encore enterrés. Je voudrais
          faire ça bien, sans surveiller le soleil. »
        </p>

        <BookHeading>Des traces dans les champs</BookHeading>
        <p>
          Il reste quelques heures de jour. En faisant le tour du hameau, on se dit vite que ces morts-vivants sont
          bizarres. Ils ont ouvert le cadenas de la grange sans l’abîmer, puis ils ont laissé le grain et pris de la
          corde, de l’huile et deux poulies. Après le meurtre, ils sont même revenus arracher le plancher des Orsel.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lire les traces',
              test: 'Survie ou Perception DD 11',
              suite: 'Cinq hommes en bottes sont venus tout droit du bosquet. Ils fouillent les maisons de cette rangée une par une, et il n’en reste qu’une. Cette nuit, ils iront chez Odran.',
              rate: 'on comprend seulement qu’ils vont revenir. Ils arriveront avant que le groupe soit en place, et l’embuscade sera impossible.'
            },
            {
              quoi: 'Parler avec Odran',
              test: 'Discours DD 12',
              suite: 'Il avoue que le coffret est chez lui et le montre. Il connaît aussi un ravin qui passe derrière le bosquet. En se cachant là, le groupe a +2 à la Furtivité cette nuit.',
              rate: 'il parle du temps et rentre chez lui. Dans la nuit, il essaie de changer le coffret de cachette. Les personnages le voient traverser la cour avec, et les pillards aussi.'
            }
          ]}
        />

        <BookHeading>Le coffret sous la mangeoire</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> a la quarantaine, une femme et des enfants. L’an dernier, il a
          ramassé des bouts de métal dans le ravin pour amuser ses petits. Le coffret est dans son étable, sous la
          mangeoire. La nuit du meurtre, il a entendu du bruit chez les Orsel et n’a pas bougé de son lit. Depuis, il
          évite Mira.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Il regarde ses bottes. « Écoutez, ce qu’ils cherchent,
          c’est moi qui l’ai. Les Orsel, je les ai entendus, cette nuit-là. Je me suis dit que c’était le chien. Ils
          n’ont pas de chien. Demain matin je vous donne tout, mais ne le dites pas à Mira. »
        </p>
        <p>
          Si les pillards repartent sans le coffret, Odran le donne au groupe le lendemain matin, même s’il n’avait
          rien avoué. Dedans, il y a une tige d’airain. Elle donnera +2 à un seul jet sur un mécanisme de la ruine, au
          scénario 6.
        </p>

        <BookHeading>Embuscade au bord du village</BookHeading>
        <p>
          Au milieu de la nuit, cinq silhouettes sortent du bosquet et marchent vers la maison d’Odran. Leur chef,{' '}
          <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, est un ancien soldat que la Légion ne payait plus.
        </p>
        <p>
          La cendre, c’est l’idée de Ronvek, pour que les gens restent enfermés chez eux. Il avait interdit de tuer,
          mais Skerr, un de ses hommes, a étranglé les Orsel. Ronvek a peur de lui et n’a rien dit.
        </p>
        <Choix
          options={[
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 12',
              suite: 'On se cache sur le toit d’Odran, dans la grange ou au milieu du champ. La première attaque fait 1d6 dégâts de plus. Dès que deux de ses hommes sont à terre, Ronvek ordonne la retraite. Si on lui coupe la route, il se rend.',
              rate: 'les pillards aperçoivent quelqu’un, et le combat commence sans ce bonus.'
            },
            {
              quoi: 'Appeler Ronvek',
              test: 'Discours DD 13',
              suite: 'Il lève la main, ses hommes s’arrêtent et il accepte de parler. Un groupe caché près du champ entend d’abord la bande se disputer à propos de Skerr et du meurtre. Accuser Skerr par son nom donne +2.',
              rate: 'Skerr n’attend pas la fin de la discussion et saute sur le personnage le plus proche.'
            },
            {
              quoi: 'Les laisser faire et les suivre',
              test: 'Furtivité DD 12',
              suite: 'Un seul personnage lance le dé pour tout le groupe. Les pillards trouvent le coffret et l’emportent vers la montagne. Voir « Filature jusqu’à la vieille pierre ».',
              rate: 'ils entendent quelqu’un à mi-chemin. Il faut se battre ou discuter.'
            }
          ]}
        />
        <Autrement titre="Si le groupe se fait battre">
          <p>
            Ronvek n’achève personne. Il prend le coffret et s’en va. Mira soigne les blessés dans sa cuisine, et au
            matin les traces mènent tout droit à la borne.
          </p>
        </Autrement>

        <BookHeading>Le repentir du chef des pillards</BookHeading>
        <p>
          Jouez cette scène si Ronvek se rend ou accepte de parler. Il s’essuie la figure, la cendre tombe par
          plaques, et il se tourne vers Skerr. « J’avais dit qu’on ne touchait à personne. Je l’avais dit devant tout
          le monde. »
        </p>
        <p>
          « La femme allait crier, répond Skerr. Vous étiez dehors, vous, chef. Elle me regardait et elle allait
          crier. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser partir Ronvek',
              suite: 'En échange, il livre Skerr et donne le billet de l’homme qui le paie. Il s’en va avec ses trois autres hommes.'
            },
            {
              quoi: 'Vouloir les arrêter tous',
              suite: 'Ronvek sait que la garde le pendra avec Skerr. Il se bat.'
            }
          ]}
        />
        <p>
          Une fois Skerr attaché au puits, la moitié du hameau veut le pendre tout de suite. L’autre moitié veut
          l’amener à la garde. Mira demande aux personnages de trancher devant tout le monde. « Si c’est moi, je le
          pends », dit-elle. Le hameau respectera leur décision.
        </p>

        <BookHeading>Filature jusqu’à la vieille pierre</BookHeading>
        <p>
          Les pillards marchent une bonne heure dans le noir, jusqu’à une pierre dressée au bord d’un chemin. Un homme
          en gris les attend. Il travaille pour Vaelor, le jeune espion du Thalmor qui était à la réunion. Il ouvre le
          coffret, compte les morceaux de métal et paie Ronvek.
        </p>
        <p>
          « Il ne manque plus que la tablette du vaisseau, dit-il. Celle-là n’est pas dans un village. Elle est au
          fond du grand puits. » Il repart vers la ville avec le coffret.
        </p>
        <p>
          La pierre dressée, c’est la borne sept. Le groupe l’a trouvée sans un coup d’épée, mais la tige d’airain est
          partie avec le coffret. Les pillards ont leur argent et ne reviendront plus au hameau.
        </p>

        <BookHeading>Le matin où l’on enterre les Orsel</BookHeading>
        <p>
          Si le groupe n’a pas suivi les pillards, il remonte leurs traces au lever du jour. Elles viennent de la
          pierre aux chèvres. En grattant la mousse, on trouve un sept.
        </p>
        <p>
          Si Ronvek a parlé ou s’est fait prendre, le groupe a aussi le billet de son acheteur. Il porte le cachet aux
          trois plumes, le même que sur le dossier.
        </p>
        <p>
          Le billet montre le chemin des mines, de la borne jusqu’à un « grand puits ». Ronvek a noté au dos des mots qu’il
          ne comprenait pas : « Tablette. Vaisseau éthernautique. » Le contact les expliquera.
        </p>
        <p>
          Au hameau, tout le monde est dehors. On enterre enfin les Orsel et Odran creuse la tombe. Mira remercie les
          personnages, puis elle pose la question qui la travaille. « Pourquoi eux ? Ils n’avaient rien, chez eux. »
          Juste derrière elle, Odran s’arrête de pelleter.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder le secret',
              suite: 'On répond à Mira qu’on ne sait pas. Elle hoche la tête. Odran reprend sa pelle et ne regarde personne jusqu’à la fin.'
            },
            {
              quoi: 'Dire la vérité',
              suite: 'Les pillards cherchaient le coffret d’Odran. Les voisins s’écartent de lui, et il doit partir le jour même avec sa famille. Il demande au groupe de les accompagner en ville. Le contact lui trouvera une place de palefrenier.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Une voleuse à la Lanterne sourde">
        <p>
          La deuxième lettre n’a pas voyagé loin, elle vient du patron de l’auberge.{' '}
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj> l’a achetée il y a vingt ans avec sa prime de soldat.
          Depuis quelque temps, on vole les bourses des voyageurs. Bren ferme lui-même la porte de derrière tous les
          soirs, et le matin il la retrouve ouverte.
        </p>
        <p>
          « Je ne vous demande pas grand-chose. Vous mangez, vous regardez les gens. Le ragoût est bon, ce soir. » Il
          offre la chambre, les repas et cinquante septims. « Quand vous saurez qui c’est, vous me le dites à moi
          d’abord. J’aimerais mieux que ça ne soit pas quelqu’un que je nourris. »
        </p>
        <p>
          Justement, il la nourrit tous les soirs. <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj> porte une broche
          magique : dès qu’on tourne la tête, on oublie son visage. Bren sait qu’il garde de la soupe pour une fille
          timide, mais il serait incapable de la décrire. Le Thalmor force Kesta à fouiller les voyageurs pour
          retrouver le dossier du groupe.
        </p>

        <BookHeading>Une soirée à tendre l’oreille</BookHeading>
        <p>
          L’enquête prend une soirée, sans quitter l’auberge. Le comptoir est à droite en entrant. Tout au fond, il y
          a la porte de derrière, une petite table et l’escalier des chambres.
        </p>
        <p>
          Les buveurs sont bavards, et Pip, le garçon de courses, encore plus. Toutes les victimes venaient d’arriver
          en ville. Leurs lettres ont été ouvertes, et personne ne décrit le même voleur. Et puis il y a ce verre, sur
          la petite table du fond. Bren le sert chaque soir et ne se rappelle jamais à qui.
        </p>
        <Choix
          options={[
            {
              quoi: 'Observer la salle',
              test: 'Perception DD 13',
              suite: 'Tout le monde contourne la même chaise, près de la porte de derrière, sans jamais la regarder. Une jeune femme y mange sa soupe.',
              rate: 'on remarque la jeune femme trop tard, la main dans un sac. Elle a déjà volé un objet ou une feuille du dossier à un personnage.'
            },
            {
              quoi: 'Examiner la porte de derrière',
              test: 'Perception ou Crochetage DD 12',
              suite: 'Un petit loquet caché dans le montant ouvre un panneau de bois. Derrière, sous l’escalier, quelqu’un dort dans une soupente avec une couverture trop courte.'
            },
            {
              quoi: 'Tendre un piège',
              prix: 'Attention +1',
              suite: 'On laisse dépasser une lettre cachetée et on parle un peu fort d’Ammar, l’homme qui a volé le dossier au Thalmor. Kesta s’approche, et on a +2 pour la repérer dans la salle. Mais d’autres buveurs ont entendu ce nom.'
            }
          ]}
        />
        <p>
          Au scénario 4, le groupe a peut-être lu une liste de paiements du Thalmor, avec le nom de l’auberge et trois
          dates. Ce sont celles de trois vols. Un groupe qui l’a lue a +2 à tous les jets de cette enquête.
        </p>
        <Autrement titre="Si personne ne trouve Kesta">
          <p>
            Elle vient toute seule. Au milieu de la nuit, une lame du plancher craque dans la chambre des personnages.
            L’un d’eux ouvre les yeux et la voit au pied de son lit.
          </p>
        </Autrement>

        <BookHeading>La fille au visage oublié</BookHeading>
        <p>
          Kesta a vingt-deux ans et elle est terrifiée. Si on essaie de l’attraper, elle file par les toits, et il
          faut un jet d’Athlétisme DD 14 pour la rejoindre. Si on lui parle doucement en laissant la porte libre, elle
          reste.
        </p>
        <p>
          « Lâchez-moi ! » Personne ne la tenait. Elle s’en aperçoit et s’assoit sur une marche. « Il le sait, Bren,
          que c’est moi ? Il me garde de la soupe. Il croit que je suis timide. » Elle s’essuie le nez avec sa manche.
        </p>
        <p>
          « Mon père devait de l’argent. Il est mort, et un Haut-Elfe a racheté la dette. Syllandil. Il me parle
          toujours très gentiment. Je fouille des sacs et il efface un peu de la somme. »
        </p>
        <p>
          « Il cherche des gens qui ont lu un dossier. C’est vous, non ? J’étais derrière le panneau, l’autre matin,
          quand on vous a montré les lettres. J’ai encore rien dit. »
        </p>
        <p>
          Syllandil est l’inquisiteur du Thalmor qui dirigeait la réunion du scénario 4. Kesta lui a volé une page et
          la cache sous sa couverture. Un jour, elle comptait s’en servir pour le faire chanter.
        </p>
        <p>
          La page est une liste d’objets à trouver, avec une ligne entourée : « Tablette, dite du vaisseau éthernautique.
          Grand puits, au nord de la borne sept, par le vieux chemin des mines. »
        </p>
        <p>
          Avec le nom du chemin, le contact saura retrouver la borne. Le groupe récupère cette page quoi qu’il arrive.
          Si Kesta s’enfuit, Bren trouve le panneau ouvert le lendemain. La page est là, avec tout ce qu’elle avait
          volé aux personnages.
        </p>

        <BookHeading>Le sort de Kesta Rook</BookHeading>
        <p>
          Kesta voudrait disparaître. Elle sait que Syllandil la fera tuer le jour où il n’aura plus besoin d’elle.
        </p>
        <Choix
          options={[
            {
              quoi: 'La cacher',
              prix: 'Attention +1',
              suite: (
                <>
                  La guérisseuse <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> l’accueille gratuitement au dispensaire. Kesta
                  garde sa broche et promet au groupe de lui rendre un service avant le départ. Mais Syllandil se met à chercher son espionne.
                </>
              )
            },
            {
              quoi: 'La convaincre de tromper Syllandil',
              test: 'Discours DD 13',
              suite: 'Elle reste à l’auberge, arrête de voler et décrit à l’inquisiteur des voyageurs qui n’existent pas. L’Attention baisse de 2. Si le jet est raté de peu, l’Attention baisse aussi, mais Syllandil comprendra la ruse au bout d’une semaine. Kesta aura filé avant.',
              rate: 'elle prend peur et s’enfuit. Ce jet raté n’ajoute pas d’Attention.'
            },
            {
              quoi: 'La livrer à la garde',
              prix: 'Attention +2',
              suite: 'En cellule, elle racontera tout ce qu’elle sait du groupe. Bren ne voulait pas de soldats chez lui. Il ne paie que vingt-cinq septims et reprend la chambre.'
            }
          ]}
        />
        <p>
          Si Kesta se cache ou trompe Syllandil, les vols s’arrêtent et Bren paie les cinquante septims. Il demande
          quand même qui c’était. Si les personnages le lui disent, il reste un moment devant sa marmite. « Elle
          aurait pu m’en parler, de cette dette. » Puis il remplit un bol et demande où il faut le porter.
        </p>
        <Autrement titre="Si Kesta s’est enfuie">
          <p>
            Elle se cache de Syllandil autant que du groupe et ne raconte rien à personne. Les vols s’arrêtent, mais
            Bren ne saura jamais qui c’était. Il ne paie que vingt-cinq septims.
          </p>
        </Autrement>
        <Autrement titre="Si Maren cache déjà Sera">
          <p>
            Le dispensaire n’a qu’une place, et le groupe y a caché l’apprentie Sera Linne au scénario 4. La libraire
            Nahla prend Kesta dans son arrière-boutique, pour vingt septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Colère au col des bergers">
        <p>
          Le marchand de la troisième lettre attend dans la cour de l’auberge.{' '}
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est un Khajiit, un homme-chat, et il dit « Ra’zzir » au lieu
          de dire « je ». Le groupe l’a peut-être croisé au village de Puits-Maigre, où il cherchait sa mule. Il a laissé ses
          trois chariots au pied d’un col, à moins d’une journée de la ville.
        </p>
        <p>
          « Ra’zzir paie trente septims ce matin et trente de l’autre côté. C’est honnête, non ? À Puits-Maigre,
          Ra’zzir a vu un avis de recherche, et il n’en a parlé à personne. Alors vous, vous ne demandez pas à Ra’zzir
          pourquoi il est pressé. Et surveillez le deuxième chariot. La roue fait un bruit que Ra’zzir n’aime pas du
          tout. »
        </p>
        <Autrement titre="Si Ra’zzir est mort ou fâché avec le groupe">
          <p>Sa nièce Zahrasha mène la caravane à sa place et propose le même marché.</p>
        </Autrement>
        <ALire>
          <p>
            Vous montez depuis le matin entre deux pentes raides. La route tourne une dernière fois et s’arrête devant
            un tas de rochers plus haut qu’un homme. Derrière vous, les cochers serrent les freins en jurant. La
            pierre porte des marques de pioche toutes fraîches.
          </p>
          <p>
            « Pas plus loin ! » La voix est enrouée. Cinq personnes sont assises sur la pente de droite, sous des
            couvertures. Une femme se lève, un arc à la main. Elle a les lèvres gercées. « Dites à votre marchand de
            descendre. Je veux voir tout le monde. »
          </p>
        </ALire>
        <p>
          Cette femme mène les gens du col. Près de Haltevoie, elle s’appelle Ysolde et vient des clans crevassais. Le
          brouillard couvre la bruyère. Près de Sentinelle, elle s’appelle Hajar et sa famille garde ce passage depuis
          toujours. Un vent sec porte les voix très loin.
        </p>
        <p>
          Elle se moque des marchandises. Il y a une dizaine de jours, des étrangers bien habillés ont engagé trois
          hommes de son village pour les guider jusqu’à l’Airain creux. Aucun n’est revenu, et personne au village
          n’ose descendre les chercher. Alors elle bloque la route et elle attend que ces étrangers repassent.
        </p>
        <p>« Vous êtes avec ceux qui ont emmené nos hommes ? »</p>
        <p>« Avec personne, répond Ra’zzir. Ra’zzir transporte des épices. »</p>
        <p>« Eux aussi, ils disaient qu’ils avaient des épices. » Elle le regarde un moment. « Ouvrez les chariots. »</p>

        <BookHeading>La caisse sous les épices</BookHeading>
        <p>
          Ra’zzir devient nerveux quand on approche du troisième chariot. Les personnages ont un instant pour regarder
          avant que la meneuse descende. Une caisse sonne comme du métal. Sous une couche d’épices, il y a des pièces
          dwemers emballées dans de la laine. La caisse porte le cachet aux trois plumes.
        </p>
        <p>
          « Ra’zzir a senti l’odeur d’huile, avoue le marchand. Il n’a pas regardé dedans. On le payait bien pour ne
          pas regarder. »
        </p>
        <p>
          Une étiquette est clouée sous le couvercle : « À déposer borne sept, vieux chemin des mines, après le col. À
          compléter par la tablette du vaisseau éthernautique, au grand puits. Puis Alinor. » Alinor est la capitale
          des Hauts-Elfes. Et le groupe sait maintenant où est sa borne.
        </p>
        <Choix
          titre="Avant qu’elle arrive"
          options={[
            {
              quoi: 'Étudier les pièces',
              test: 'Savoir (Dwemers) DD 13',
              suite: 'On dirait des genoux et des coudes. La machine complète aurait une forme humaine et la taille d’une tour.',
              rate: 'une pièce se met à bourdonner et les mules s’affolent. Là-haut, tout le monde a compris qu’il y a quelque chose dans ce chariot.'
            }
          ]}
        />

        <BookHeading>La promesse faite aux bergers</BookHeading>
        <p>
          Si la meneuse voit le cachet, elle le reconnaîtra, les étrangers avaient le même. Il faut décider quoi faire
          de la caisse, et vite.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la caisse à la meneuse',
              prix: 'Attention +1',
              suite: 'Elle ouvre la route et conduit le groupe jusqu’à la borne. Ra’zzir vient de perdre un gros acheteur et refuse de payer les trente derniers septims. Le Thalmor cherchera qui a pris sa marchandise.'
            },
            {
              quoi: 'Promettre de chercher ses hommes',
              test: 'Discours DD 13',
              suite: 'Elle garde la caisse en gage et laisse passer les chariots. Ra’zzir paie tout et écrit à son acheteur que la caisse est retenue au col. Si le jet est raté de peu, elle accepte aussi, mais le groupe doit dégager les rochers lui-même et chacun perd 1d6 de Santé.',
              rate: 'elle garde tout le troisième chariot. Ra’zzir ne paie plus que quinze septims.'
            },
            {
              quoi: 'Cacher la caisse et contourner les bergers',
              test: 'Survie DD 12, en groupe',
              suite: 'Voir « Par le sentier des chèvres ».'
            },
            {
              quoi: 'Passer de force',
              suite: 'Les cinq bergers tirent à couvert, dix mètres au-dessus de la route. Ils arrêtent au premier mort, dans un camp ou dans l’autre.'
            }
          ]}
        />
        <p>
          Si le groupe annonce qu’il va à l’Airain creux, la meneuse baisse son arc. « Alors vous descendrez, vous.
          Nous, on n’a pas osé, et j’en suis malade. Ils sont trois. Revenez me dire ce qu’ils sont devenus. Même
          s’ils sont morts. Surtout s’ils sont morts. Leurs mères attendent. »
        </p>
        <p>
          Si le groupe promet, notez-le. À la sortie de la ruine, un berger du col viendra demander ce que ses amis
          sont devenus.
        </p>

        <BookHeading>Par le sentier des chèvres</BookHeading>
        <p>
          Un sentier quitte la route à gauche, avant les rochers, et longe un ravin. On attend la nuit et on pousse
          les chariots à la main, sans lumière. Il faut que la moitié du groupe réussisse le jet de Survie.
        </p>
        <p>
          Si le jet est raté, la roue qui grinçait cède et le deuxième chariot tombe dans le ravin. À l’arrivée, Ra’zzir ne paie
          plus que quinze septims.
        </p>
        <p>
          De l’autre côté, Ra’zzir dépose la caisse à la borne. Il écrit à son acheteur que tout est livré et parle de
          son escorte. Le Thalmor prend les personnages pour de simples gardes et l’Attention baisse de 1. Mais les
          pièces partent pour Alinor.
        </p>
        <Autrement titre="Si un berger meurt">
          <p>
            Les autres ramassent leur compagnon et s’écartent sans un mot. La route est libre et Ra’zzir livre la
            caisse à la borne, comme par le sentier. Les gens du col n’oublieront pas. Ils refuseront d’aider le
            groupe aux scénarios 6 et 7.
          </p>
        </Autrement>
        <Autrement titre="Si les bergers gagnent">
          <p>
            La meneuse prend la caisse, fait soigner les personnages et les renvoie vers la ville. Ra’zzir a eu le
            temps d’arracher l’étiquette et la leur donne, mais il ne paie pas les trente derniers septims.
          </p>
        </Autrement>
        <Autrement titre="Si personne n’a ouvert la caisse">
          <p>En partant, Ra’zzir donne au groupe l’étiquette du couvercle, avec le chemin de la borne. Il a peur qu’on la trouve sur lui.</p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Au hameau. Se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Fuit à la moitié de sa Santé, sauf Skerr.' },
          { nom: 'Gens du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'À couvert et en hauteur.' },
          { nom: 'La meneuse du col', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Se bat à l’arc.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Seulement quand l’Attention atteint 6. Repart dès qu’il a les papiers.' }
        ]}
      />

      <BookSection title="Dernière veillée avant la montagne">
        <p>
          Le groupe sait où est la borne. Il retrouve son contact pour une dernière soirée, à la même table que le
          premier matin. Si Bren ne veut plus d’eux, installez tout le monde chez Nahla, entre les piles de livres.
        </p>
        <ALire>
          <p>
            Les derniers buveurs sont montés se coucher. Une carte a remplacé les lettres sous la lanterne de fer.
            Elle est couverte de traits de crayon, et quelqu’un a renversé du thé sur la mer. Votre contact pose le
            doigt sur la ville, suit un chemin presque effacé et s’arrête.
          </p>
          <p>
            Il met un petit caillou à cet endroit. « Voilà votre borne. À moins d’une journée d’ici. Je l’ai cherchée
            partout, et des bergers s’assoient dessus pour manger. »
          </p>
        </ALire>
        <p>
          « Au fond de cette ruine, il y a une tablette, et le Thalmor la veut. Elle parle d’un vaisseau
          éthernautique. J’ai dû vérifier le mot. »
        </p>
        <p>
          « C’est un navire fait pour voyager dans le Vide, entre notre monde et les autres. Je ne sais pas ce qu’ils
          veulent en faire. Mais ils ont tué des gens pour y aller, alors j’aimerais autant que vous arriviez les
          premiers. »
        </p>
        <p>
          Il montre la carte. « Jusqu’à la borne, puis au nord par le chemin des mines. Deux jours de marche en tout.
          La grande porte est condamnée, il faut descendre par le grand puits. »
        </p>
        <p>
          « Partez demain avant le jour. J’ai trouvé quelqu’un pour vous guider. Elle s’appelle Yara, elle connaît ce
          chemin depuis qu’elle est petite. Ne vous attendez pas à de la conversation. »
        </p>
        <p>
          Le contact rappelle que trois bergers sont descendus dans cette ruine avec le Thalmor et ne sont pas
          remontés. Si le groupe lui décrit les pièces de la caisse, il fronce les sourcils. Des genoux et des coudes,
          sur un navire ? Il pense plutôt au grand chantier d’Alinor dont parle le dossier.
        </p>

        <BookHeading>Des dattes et de bons conseils</BookHeading>
        <p>
          À Haltevoie, Celinne a passé ses soirées à traduire une notice dwemer. Elle donne +2 à un seul jet de Savoir
          dans la ruine. « Vous m’écrirez ? » Elle se reprend. « Non, n’écrivez pas, ce serait imprudent. Mais
          revenez. Je voudrais savoir ce qu’il y avait au fond. »
        </p>
        <p>
          À Sentinelle, Salim a préparé deux mules, des cordes et des vivres. Le voyage se fera sans aucun jet. Il
          resserre une sangle qui tenait très bien et glisse un sac de dattes dans les bagages. Si Salim gardait le
          dossier, il est caché sous les dattes. « Partez, partez, sinon je vais pleurer devant mes porteurs. »
        </p>
        <Autrement titre="Si Nahla remplace le contact">
          <p>
            Elle prête un vieux relevé de mines, qui donne +2 à un seul jet de Savoir dans la ruine. À Sentinelle, si
            Salim avait caché le dossier dans son sel, elle l’a sorti juste avant la fouille et elle le rend.
          </p>
        </Autrement>

        <BookHeading>La faveur due à Riven Sloane</BookHeading>
        <p>
          Jouez cette visite si le groupe doit encore une faveur à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, le
          faussaire de Puits-Maigre. L’hiver dernier, il livrait des caisses marquées de trois plumes. Son associé
          Tobin en a ouvert une, et on l’a tué pour ça. Ce soir, Riven tire une chaise et s’assoit à la table du
          groupe.
        </p>
        <p>
          « Vous me devez quelque chose, et je ne veux pas d’argent. Je veux un nom. J’ai promis à la femme de Tobin
          de lui dire qui a fait ça. Vous avez écouté leur réunion. Lequel paie les autres ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner le nom de Syllandil',
              prix: 'Attention +1',
              suite: 'La dette est payée. Riven se lève et s’en va poser des questions beaucoup trop directes.'
            },
            {
              quoi: 'Refuser',
              prix: 'Avance -1',
              suite: 'Riven se rembourse autrement. Il vend l’heure de leur départ à un homme de l’espion Vaelor. Ils ne lui doivent plus rien.'
            }
          ]}
        />
        <p>Si le groupe doit une faveur à la contrebandière S’rifa, elle viendra la réclamer au scénario 8.</p>

        <BookHeading>Le remerciement d’une voleuse</BookHeading>
        <p>
          Si le groupe a caché Kesta, elle est tout à coup debout près de la table. Personne ne l’a vue entrer. Elle
          pose une feuille devant eux. C’est leur description, qu’elle a volée sur le bureau de Syllandil. « Il a
          écrit que vous aviez l’air fatigué, dit-elle à l’un d’eux. C’est vrai. » L’Attention baisse de 1.
        </p>

        <BookHeading>Des pas derrière la porte</BookHeading>
        <p>
          Les visites sont finies. Regardez où en est l’Attention du Thalmor et jouez la scène qui correspond.
        </p>
        <p>
          <strong>2 ou moins.</strong> Pip vient dire au revoir et refuse la pièce qu’on lui tend. « On m’a déjà payé.
          Un monsieur voulait savoir par quelle porte vous partiez. J’ai dit celle du nord. Alors sortez par le sud et
          faites le tour. » Le groupe quitte la ville sans être vu. Dans la journée, Vaelor trouvera les chambres
          vides et comprendra.
        </p>
        <p>
          <strong>De 3 à 5.</strong> Dans la rue, un personnage reconnaît un homme déjà croisé le matin même. Plus
          tard, pendant qu’ils font leurs sacs, l’homme est sous leur fenêtre. Il s’éloigne sans se presser. Vaelor
          saura qu’ils partent.
        </p>
        <p>
          <strong>6.</strong> La porte de la chambre vole en éclats au milieu de la nuit. Trois soldats en civil
          veulent le dossier volé, ou la copie de la carte si le Thalmor a déjà repris le reste. À Haltevoie, si
          Celinne avait recopié le dossier, d’autres soldats fouillent chez elle au même moment et emportent sa copie.
        </p>
        <Choix
          titre="Comment finit l’attaque"
          options={[
            {
              quoi: 'Repousser les soldats',
              suite: 'Le groupe garde ses papiers et part avant le jour.'
            },
            {
              quoi: 'Perdre le combat',
              prix: 'Avance -1',
              suite: 'Les soldats prennent les papiers. Le jour du départ est noté dans la marge, et Vaelor presse ses hommes. S’il n’y a rien à prendre, ils emmènent un personnage. Syllandil l’interroge, puis le relâche le lendemain pour le faire suivre.'
            }
          ]}
        />
        <Autrement titre="Si l’Attention atteint 6 plus tôt dans la séance">
          <p>
            Jouez l’attaque la nuit suivante. Même si les soldats prennent les papiers, l’Avance ne bouge pas, car le
            jour du départ n’y est pas encore noté. Le contact se souvient de la carte et l’enquête continue.
          </p>
        </Autrement>
        <p>Il ne reste plus qu’à partir.</p>
        <ALire>
          <p>
            Il fait encore nuit et les rues sont vides. Derrière les remparts, une petite femme sèche vous attend, une
            corde bleue en travers de l’épaule. Elle vous compte, puis elle regarde longuement vos chaussures et ne
            dit rien.
          </p>
          <p>
            Elle se met en marche sans vérifier que vous suivez. Dans votre dos, une cloche sonne et quelqu’un ouvre
            un volet. La montagne est devant vous, toute noire, avec un peu de jour derrière.
          </p>
        </ALire>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj> connaît son métier et marche vite. Le scénario 6
          reprend le soir, autour du feu, à une demi-journée du puits.
        </p>
      </BookSection>

      <BookSection title="Bagages pour le chemin des mines">
        <p>
          Notez l’Avance qui reste. Un groupe parti de 4 en garde 3 après l’auberge seule, et 2 après le hameau seul
          ou le col seul. S’il a réglé deux affaires, il lui reste 1 point, ou 0 pour le hameau et le col. Comptez 1
          de moins s’il est parti de 3, et enlevez les journées perdues.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table. Chaque personnage gagne aussi +1 dans une compétence dont
          il s’est servi.
        </p>
        <Bilan
          lignes={[
            { fait: 'Il reste au moins 2 points d’Avance.', change: 'Trois mercenaires attendront le groupe à la sortie de la ruine.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il reste 1 point d’Avance.', change: 'Les mercenaires seront quatre.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il ne reste plus d’Avance.', change: 'Les mercenaires seront cinq. Des éclaireurs regardent déjà le groupe descendre dans le puits.', quand: 'Scénarios 6 et 7' },
            { fait: 'Odran a donné son coffret.', change: 'La tige d’airain donne +2 à un seul jet sur un mécanisme de la ruine.', quand: 'Scénario 6' },
            { fait: 'Le groupe a dit la vérité sur les Orsel.', change: 'Odran et sa famille ont quitté le hameau. Il est palefrenier en ville.' },
            { fait: 'Le hameau est débarrassé des pillards.', change: 'On moissonne enfin. La légate Serena, qui commande la Légion dans la région, l’apprendra et écoutera mieux le groupe.', quand: 'Scénario 8' },
            { fait: 'Kesta est cachée ou trompe Syllandil.', change: 'Le Thalmor n’a plus d’yeux à l’auberge. L’espionne Silene Noct sera mieux disposée envers le groupe.', quand: 'Scénario 8' },
            { fait: 'Le groupe a promis de chercher les trois bergers.', change: 'La meneuse garde la caisse. Un berger attendra la réponse à la sortie de la ruine. Si on lui dit la vérité, les gens du col aideront le groupe contre les mercenaires.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le groupe n’a rien promis et n’a tué personne au col.', change: 'Un berger viendra quand même demander des nouvelles. Les gens du col aideront le groupe si on lui dit la vérité.', quand: 'Scénarios 6 et 7' },
            { fait: 'Un berger est mort à cause du groupe.', change: 'Aucun montagnard ne viendra. La fuite par l’éboulis sera plus difficile.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le Thalmor a reçu la caisse ou le coffret.', change: 'Vedran Relas, un envoyé de Morrowind, verra passer cette livraison dans une liste. Il demandera au groupe s’il savait ce que c’était.', quand: 'Scénario 8' },
            { fait: 'Le contact, ou Nahla, a fait son cadeau.', change: 'La notice de Celinne ou le relevé de Nahla donne +2 à un seul jet de Savoir. Avec les mules de Salim, le voyage se fait sans jet.', quand: 'Scénario 6' },
            { fait: 'Les soldats ont pris les papiers.', change: 'Le groupe connaît le chemin par cœur, mais il a perdu ses preuves.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
