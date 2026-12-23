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

export const metadata: Metadata = { title: 'Murmures dans la grande ville' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="L’essentiel">
        <p>
          Après dix jours de route, les personnages arrivent dans une grande ville, Haltevoie ou Sentinelle. Ils ont sur
          eux une carte volée au Thalmor, le parti des Hauts-Elfes. Elle mène à une ruine, mais ils n’arrivent pas à la
          lire. Une seule personne en ville saurait le faire, et elle se cache.
        </p>
        <p>
          Il faut la trouver, gagner sa confiance, puis aller écouter une réunion secrète du Thalmor. Les joueurs y
          apprendront que l’ennemi part bientôt piller cette ruine, l’Airain creux.
        </p>
        <p>
          Pendant trois jours, ils hésiteront entre poser une question de plus et rentrer se cacher. S’ils prennent des
          risques, ils en apprennent plus sur le Thalmor. S’ils sont maladroits, c’est le Thalmor qui en apprend plus
          sur eux.
        </p>
      </BookSection>

      <BookSection title="Un dossier que personne ne sait lire">
        <p>
          Au village de Puits-Maigre, les personnages ont appris le nom d’une personne de confiance dans cette ville.
          Nous l’appellerons le contact. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable qui a volé le
          dossier, lui écrivait tous les mois, mais ils ne se sont jamais vus.
        </p>
        <p>
          Faites l’inventaire avec les joueurs. Le dossier compte trois feuilles : une liste de pièces de machines
          dwemers, la carte de l’Airain creux et l’ordre de faire taire tous les lecteurs. Les Dwemers sont un peuple
          d’ingénieurs disparu depuis des milliers d’années.
        </p>
        <p>
          L’étui est fermé par un cachet de cire qui montre trois plumes autour d’un œil. Si le groupe a perdu le
          dossier, il lui reste au moins la copie de la carte, faite par S’rifa, la contrebandière du fort.
        </p>
        <p>
          Les personnages ont aussi la moitié d’un bâtonnet d’os. Le contact garde l’autre, qu’Ammar lui avait envoyée
          avec sa première lettre.
        </p>
        <p>
          Au Thalmor, un nouveau chasseur a repris l’affaire. La justicière Larethil, qui a brûlé le fort, a laissé
          filer les évadés, et ses chefs l’ont rappelée pour la punir. <Pnj slug="agent-vaelor">L’espion Vaelor</Pnj> la
          remplace. Il est jeune, très poli, et il vivait déjà en ville.
        </p>
        <p>
          Il s’est dit que des gens avec un dossier pareil viendraient forcément poser des questions en ville. Alors il
          fait le tour des aubergistes, des guérisseurs et des marchands.
        </p>
        <p>
          Il veut reprendre le dossier. Si le Thalmor l’a déjà récupéré, Vaelor cherche les copies et les noms des gens
          qui les ont lues.
        </p>
        <RuleBox title="L’Attention" label="Règle">
          <p>
            C’est un compteur de 0 à 6, à poser bien en vue sur la table. Il mesure ce que le Thalmor sait du groupe.
          </p>
          <p>
            <strong>Au départ.</strong> 0, ou 1 si le bilan du scénario 3 le dit. Ajoutez 1 si le groupe se promène avec
            des armes ou des habits de la Légion, l’armée de l’Empire.
          </p>
          <p>
            <strong>À chaque jet raté en ville.</strong> +1, même si le jet est raté de peu. Quand un choix annonce déjà ce +1, ne le comptez pas deux fois. Les jets de combat et d’interrogatoire ne comptent pas.
          </p>
          <p>
            <strong>À 3.</strong> Vaelor a leur description. L’aubergiste n’a soudain plus de chambre, mais on peut
            encore dormir au dispensaire de Maren. Le contact, lui, donne désormais ses rendez-vous dans une cave (C sur
            le plan).
          </p>
          <p>
            <strong>À 6.</strong> Vaelor les fait arrêter. Jouez « Face à l’inquisiteur », puis redescendez à 3.
          </p>
          <p>
            <strong>Pour la faire baisser.</strong> On retire 1 en changeant de tenue et d’auberge, 1 en payant
            quelqu’un pour corriger un registre ou une description, et 1 en restant caché une journée entière. Chaque
            moyen ne marche qu’une fois.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Deux villes au bout de la route">
        <p>
          Vous ne jouez qu’une seule ville, celle que le groupe a choisie à la fin du scénario 3. Gardez sa colonne sous
          les yeux et oubliez l’autre. Quand le texte dit « le contact », lisez Celinne ou Salim.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th />
                <th>Haltevoie, en Hauteroche</th>
                <th>Sentinelle, en Lenclume</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Le contact</td>
                <td>Celinne Fairmont, archiviste</td>
                <td>Salim Jarin, courtier</td>
              </tr>
              <tr>
                <td>Où il travaille (8 sur le plan)</td>
                <td>Les archives, sur la colline</td>
                <td>Son comptoir, sur le quai</td>
              </tr>
              <tr>
                <td>Le Thalmor en ville</td>
                <td>Depuis la paix, il a le droit d’enquêter. La garde est obligée de l’aider et personne n’ose protester.</td>
                <td>Il est interdit depuis la guerre. Ses espions se font passer pour des acheteurs d’antiquités.</td>
              </tr>
              <tr>
                <td>Ce qui ouvre les portes</td>
                <td>Un faux papier donne +2 en Discours. Un faux découvert coûte 2 points d’Attention.</td>
                <td>Un pot-de-vin donne +2 en Discours. Mais la première fois que l’Attention arrive à 3, l’homme qu’on a payé bavarde : +1.</td>
              </tr>
              <tr>
                <td>La rumeur du jour</td>
                <td>Le Thalmor a réservé neuf rayons de livres en une nuit, sur les Dwemers et sur les lunes.</td>
                <td>Des étrangers paient la ferraille dwemer au poids de l’argent et menacent ceux qui refusent de vendre.</td>
              </tr>
              <tr>
                <td>La réunion (9 sur le plan)</td>
                <td>Chez le traducteur Marelle, rue des Relieurs</td>
                <td>L’entrepôt des Trois Jarres, sur le quai</td>
              </tr>
              <tr>
                <td>L’interrogatoire (D sur le plan)</td>
                <td>Une salle d’audience, avec un greffier</td>
                <td>La cale d’un bateau à quai</td>
              </tr>
              <tr>
                <td>Une cachette pour le dossier</td>
                <td>Celinne le recopie dans la nuit</td>
                <td>Salim le cache dans un chargement de sel</td>
              </tr>
              <tr>
                <td>Pourquoi la borne sept est introuvable</td>
                <td>Le registre des bornes est parti avec les livres du Thalmor</td>
                <td>Les caravanes ne prennent plus cette route depuis l’époque du grand-père de Salim</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          À Haltevoie, la rumeur vient de <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj>, un scribe des archives qui
          râle après ses neuf rayons. Si les joueurs se demandent ce que les lunes viennent faire là, laissez-les
          chercher. La réponse viendra plus tard. À Sentinelle, tous les marchands du port racontent l’histoire de la
          ferraille.
        </p>
        <Autrement titre="Si le groupe dénonce un espion du Thalmor en pleine rue">
          <p>
            À Haltevoie, la garde arrête le personnage qui a crié. Les autres devront s’excuser et payer pour le faire
            sortir.
          </p>
          <p>
            À Sentinelle, la foule poursuit l’espion jusqu’aux remparts et il quitte la ville. Attention +2. La nuit
            suivante, deux soldats du Thalmor en civil attaquent le groupe pour le venger.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Sous les remparts de la grande ville">
        <p>
          On entre par la porte du sud (1) et la Grande Rue monte jusqu’à la place du marché (2). L’auberge de la
          Lanterne sourde (3) donne sur la place. La boutique de Lysa (4) est dans une ruelle à l’ouest, le dispensaire
          de Maren (6) à l’est, contre le rempart.
        </p>
        <p>
          La librairie de Nahla (5) se trouve au nord-ouest, dans une rue étroite. Le contact travaille tout au nord
          (8), et la réunion aura lieu dans son quartier (9). On traverse la ville en vingt minutes.
        </p>
        <p>
          L’histoire dure trois jours. Le premier, on passe la porte et on trouve un lit. Le deuxième, on rend service à
          Nahla et on rencontre le contact le soir. Le troisième, on se prépare ou on se cache jusqu’au soir, puis on
          part écouter la réunion.
        </p>
      </BookSection>

      <BookSection title="De faux noms pour le registre">
        <ALire>
          <p>
            La file avance de trois pas et s’arrête. Devant vous, un marchand de tissus s’éponge le front, et une
            famille empêche sa chèvre de manger le chargement du voisin.
          </p>
          <p>
            Sous l’arche, un homme assis derrière une table remplit un grand registre. Parfois, il lève la tête, et le
            voyageur d’en face reprend toute son histoire au début. La chèvre passe. Il reste quatre personnes avant
            vous, et vous n’avez pas encore décidé comment vous vous appelez.
          </p>
        </ALire>
        <p>
          Les personnages n’ont plus de guide. Vers Haltevoie, le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>{' '}
          les a quittés dans les dernières collines, en leur laissant de faux papiers. À Sentinelle, le marchand{' '}
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> est parti vers la porte des caravanes. Pendant que la file
          avance, laissez les joueurs s’inventer des noms, un métier et une raison de venir.
        </p>
        <p>
          <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj> tient ce registre depuis onze ans. La moitié des voyageurs
          lui mentent et il s’en moque, tant que sa page est propre.
        </p>
        <p>
          « Nom, métier, motif de la visite. » Il trempe sa plume. « Vous êtes ensemble, tous ? Alors un seul qui parle,
          s’il vous plaît, sinon on y est encore ce soir. Vous venez vendre quoi ? Ah, vous ne vendez pas. Vous rendez
          visite à quelqu’un, alors. À qui ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui raconter une histoire',
              test: 'Discours DD 11',
              suite: 'Oren écrit les faux noms et appelle le suivant. Les papiers de Riven donnent +2.',
              rate: 'il les laisse entrer, mais il note « à revoir » dans la marge. Attention +1, même avec de faux papiers.'
            },
            {
              quoi: 'Donner ses vrais noms',
              prix: 'Attention +1',
              suite: 'Vaelor a la liste des prisonniers du fort et il lit ce registre. Si la sergente Dalia a inscrit le groupe parmi les morts au scénario 1, plus personne ne cherche ces noms et l’Attention ne monte pas.'
            },
            {
              quoi: 'Payer pour qu’il écrive ce qu’on lui dicte',
              prix: '20 septims',
              suite: 'Il a l’habitude et il accepte. Mais il écrit aussi leur vraie description sur une deuxième page, qu’il garde pour lui. Vaelor l’achètera le soir du troisième jour, et l’Attention montera de 1.'
            }
          ]}
        />
        <Autrement titre="Pour récupérer la deuxième page d’Oren">
          <p>
            Pip, le garçon de courses de l’auberge, connaît la combine d’Oren et la raconte volontiers aux gens
            aimables. Si le groupe retourne voir Oren avant la réunion, il lui vend cette page quarante septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Première nuit à la Lanterne sourde">
        <p>
          Il faut maintenant de l’argent, un lit et l’adresse d’une guérisseuse, au cas où. Laissez les joueurs se
          promener. Vaelor est déjà passé partout, et ils vont s’en apercevoir petit à petit.
        </p>

        <BookHeading>Les bonnes affaires de Lysa Venn</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> vend de la vaisselle dans une ruelle. Elle rachète surtout des
          objets volés. C’est une petite femme bavarde qui appelle tout le monde « mon cœur » et n’oublie jamais un
          visage. Pour une pièce, elle laisse les gens filer par une porte cachée derrière un rideau.
        </p>
        <p>
          « Oh, mon cœur, c’est joli, ça. C’est à toi ? Non, ne réponds pas. Je t’en donne la moitié et je n’ai rien vu. »
        </p>
        <p>
          En vérité, elle a tout vu. Vaelor la paie pour décrire les nouveaux venus. Quand l’Attention arrive à 3, c’est
          Lysa qui a parlé du groupe.
        </p>
        <Choix
          options={[
            {
              quoi: 'Vendre à Lysa',
              suite: 'Elle paie tout de suite, à moitié prix, sans poser de questions.'
            },
            {
              quoi: 'Vendre à un marchand honnête',
              prix: 'Attention +1',
              suite: 'Il paie le juste prix et fait signer un reçu. Vaelor se fait montrer les reçus tous les soirs.'
            },
            {
              quoi: 'Payer Lysa pour qu’elle mente',
              prix: '10 septims',
              suite: 'Vaelor commence à lui faire peur, alors elle accepte avec plaisir. Elle lui décrira des gens qui ne leur ressemblent pas. Attention -1, comme pour toute description corrigée. Mais il faut d’abord savoir qu’elle renseigne Vaelor. La libraire Nahla vend l’information vingt septims.'
            }
          ]}
        />

        <BookHeading>Le visiteur du dispensaire</BookHeading>
        <p>
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> soigne une Blessure par nuit, sans jet. On peut dormir chez
          elle sans donner son nom, si on porte les seaux et qu’on change les draps. Le deuxième jour, elle prend un
          personnage à part.
        </p>
        <p>
          « Il y a un monsieur qui vient me voir, un Haut-Elfe. Très poli. Il me demande si j’ai soigné des brûlures.
          J’ai pensé à vous. » Elle essore son linge. « Je lui ai donné des noms de gens qui sont morts l’hiver dernier.
          Mais il reviendra, et je mens très mal, vous savez. »
        </p>

        <BookHeading>Des pas mouillés au pied de l’escalier</BookHeading>
        <p>
          La plupart des voyageurs dorment à la Lanterne sourde. Le patron, <Pnj slug="innkeeper-bren-kastor">Bren
          Kastor</Pnj>, ferme lui-même la porte de derrière tous les soirs. Le matin, des traces de pas mouillés partent
          de cette porte et s’arrêtent net au pied de l’escalier. Décrivez-les et passez à autre chose.
        </p>
        <RuleBox title="La voleuse de l’escalier" label="Pour le MJ">
          <p>
            Kesta Rook vit cachée sous les marches et fouille les bagages pour le Thalmor. Sa broche enchantée fait
            oublier son visage, alors personne ne se souvient de l’avoir croisée.
          </p>
          <p>
            Elle entre en scène au scénario 5. Si les joueurs enquêtent dès maintenant, dites-leur qu’il faudrait
            guetter toute une soirée. Bren leur demandera bientôt de le faire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Du thé chez la libraire Nahla">
        <p>
          Le deuxième jour, les personnages cherchent le contact. À son travail, on leur répond qu’il est en voyage, et
          Bren dit la même chose.
        </p>
        <p>
          En réalité, le contact a peur. Les lettres d’Ammar se sont arrêtées d’un coup, il y a des mois. Et si Ammar
          avait donné des noms ? Il n’en a donné aucun, mais le contact ne le sait pas.
        </p>

        <BookHeading>Un gamin au manteau trop grand</BookHeading>
        <p>
          <Pnj slug="tavern-runner-pip">Pip</Pnj> fait les courses de l’auberge. Il a treize ans et porte un manteau
          d’adulte dont les manches lui cachent les mains. Il a entendu les personnages poser leurs questions et il
          flaire deux pièces à gagner.
        </p>
        <p>
          « Faut pas demander ça tout haut au comptoir ! Bien sûr qu’il est pas en voyage, votre ami. Mais faut passer
          par madame Nahla, la libraire. On lui écrit un mot et on paie quelqu’un qui le porte. Moi je peux, hein. C’est
          deux septims. Trois si c’est pressé. C’est pressé ? »
        </p>
        <p>
          <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> arrange des rencontres entre des gens qui ne
          doivent pas être vus ensemble. Sa boutique est minuscule, il y fait très chaud, et la clochette de la porte
          est bourrée de feutre pour ne plus sonner. Nahla sert le thé. Elle veut bien organiser un rendez-vous pour ce
          soir, contre un service.
        </p>
        <p>
          « J’ai prêté un vieux relevé de mines à la petite <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>,
          l’apprentie du traducteur. Hier, le Thalmor est venu me le demander. J’ai dit que je ne l’avais jamais eu,
          sauf que mon nom est écrit dedans. Rapportez-le-moi, et ce soir vous voyez votre ami. »
        </p>

        <BookHeading>Une jeune fille suivie dans la rue</BookHeading>
        <p>
          Sera a vingt ans. Son maître, Théodric Marelle, sait lire la langue des Dwemers, et le Thalmor le force à
          travailler pour lui. Quand le groupe la trouve, elle est debout au coin de sa rue (7), son sac serré contre
          elle, et elle n’ose pas rentrer. À trente pas, un homme met beaucoup de temps à choisir un poisson.
        </p>
        <p>
          « C’est vous qui venez pour le livre ? Il est dans mon sac. Vous le voyez, l’homme, derrière moi, devant les
          poissons ? Ne vous retournez pas ! Il était déjà là quand je suis sortie acheter le pain. »
        </p>
        <Choix
          options={[
            {
              quoi: 'La conduire chez Maren sans être suivi',
              test: 'Furtivité DD 12, en groupe',
              suite: 'L’homme la perd dans la foule. Maren cache Sera parmi ses aides.',
              rate: 'Sera arrive à l’abri, mais l’homme a bien vu les personnages. Attention +1.'
            },
            {
              quoi: 'Assommer l’homme aux poissons',
              prix: 'Attention +1',
              suite: 'C’est un soldat du Thalmor en civil. Le combat se joue dans une ruelle. Le soir, Vaelor remarque qu’il lui manque quelqu’un.'
            },
            {
              quoi: 'Prendre le livre et la laisser là',
              suite: 'Le groupe ne risque rien et Nahla tient parole. Mais dans la nuit, Vaelor fait enlever Sera pour que son maître obéisse. Pip apporte la nouvelle au matin.'
            },
            {
              quoi: 'Payer Nahla et ne pas s’en mêler',
              prix: '20 septims',
              suite: 'Nahla organise le rendez-vous et envoie Pip chercher le livre. Personne n’aide Sera, et elle est enlevée la nuit suivante.'
            }
          ]}
        />
        <p>
          Si Sera est à l’abri, elle raconte tout. Demain soir, son maître doit traduire un texte devant plusieurs
          Hauts-Elfes. Elle connaît l’endroit et elle le dessine aux personnages. Grâce à elle, le groupe aura +2 à son
          premier jet pendant la réunion.
        </p>
      </BookSection>

      <BookSection title="Rendez-vous dans l’arrière-boutique">
        <p>
          Le soir, Nahla ferme sa librairie et les fait passer dans la pièce du fond. Le contact est assis près de la
          lampe et ne dit pas bonjour. Il cherche des yeux les trois plumes, sur l’étui, sur la copie de S’rifa ou sur
          l’avis de recherche. Quand il les voit, il pâlit.
        </p>

        <BookHeading>Celinne sous la lampe</BookHeading>
        <p>
          À Haltevoie, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> a la cinquantaine et une patience
          d’institutrice. Le mois dernier, elle a reçu l’ordre de réserver neuf rayons de livres au Thalmor, avec le
          cachet aux trois plumes. Elle a obéi et elle en a honte.
        </p>
        <p>
          « Asseyez-vous. Je vais être franche, j’ai failli ne pas venir. J’ai une place à perdre et je l’aime beaucoup. »
          Elle met ses lunettes. « Mais ces gens me prennent mes livres depuis un mois, et je voudrais bien savoir
          pourquoi. Montrez-moi vos papiers. »
        </p>

        <BookHeading>Salim et les caisses de chaudrons</BookHeading>
        <p>
          À Sentinelle, <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est un gros homme qui embrasse tout le monde et
          ferme la porte d’un coup de talon. Il loue l’entrepôt des Trois Jarres à une maison de commerce, et le bail
          porte les trois plumes. Il a bien vu que cette maison n’existait pas, mais il a continué à toucher le loyer.
        </p>
        <p>
          « Vous venez de la part d’Ammar ? Il va bien ? Non, buvez d’abord. » Il déplie une feuille à bout de bras.
          « Ah. Ah non. Ces caisses-là sont passées par mon quai, et c’est moi qui ai signé. On m’avait dit des chaudrons.
          Des chaudrons ! On va me pendre. J’ai trois filles, moi. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Gagner sa confiance',
              test: 'Discours ou Savoir DD 13',
              suite: 'Il explique tout ce qu’il comprend. La moitié du bâtonnet d’os donne +2 : il sort l’autre de sa poche et les deux s’emboîtent.',
              rate: 'il parle quand même, mais il garde en gage une belle arme ou une feuille du dossier. Il la rendra après la réunion.'
            }
          ]}
        />

        <BookHeading>Le secret des trois feuilles</BookHeading>
        <p>
          <strong>La liste d’achats.</strong> Des rotules, des tuyaux de cuivre, des joints larges comme des roues de
          chariot. Quelqu’un construit une énorme machine près d’Alinor, la capitale des Hauts-Elfes. Le contact ne sait
          pas laquelle. Vous, vous savez que c’est le Numidium, le géant de métal.
        </p>
        <p>
          <strong>La carte.</strong> L’Airain creux est dans la montagne, à deux jours de marche. Le chemin part d’une
          vieille borne de pierre qui porte le numéro sept. Personne ne sait où elle est, et il faudra la trouver au
          scénario 5.
        </p>
        <p>
          Le vieux relevé de mines de Nahla ne suffit pas : il montre des galeries et des bornes, mais sans leurs
          numéros.
        </p>
        <p>
          <strong>L’ordre.</strong> « Quiconque a lu ces comptes ne doit plus pouvoir en parler. » Le contact lit la
          ligne et repose la feuille. Il vient de tout lire, lui aussi. C’est signé de l’archimage Vaelion Sul.
        </p>
        <p>
          Le contact a encore une chose à dire, et elle l’empêche de dormir. À Haltevoie, Celinne a reçu l’ordre de
          faire porter trois livres dwemers chez Marelle, demain, une heure après le coucher du soleil, avec quatre
          chaises.
        </p>
        <p>
          À Sentinelle, on a demandé à Salim de laisser des lampes aux Trois Jarres pour la même heure et de renvoyer le
          gardien.
        </p>
        <p>
          « Ils vont se réunir là-bas, j’en suis sûr. Moi, ils me connaissent, je ne peux pas y aller. » Il regarde les
          personnages et il attend.
        </p>
        <Autrement titre="S’il leur manque des feuilles">
          <p>
            Les joueurs racontent ce qu’Ammar ou S’rifa leur en a dit, et le contact complète avec ce qu’il a vu. Lui
            les croit, mais il les prévient : sans les vraies feuilles, il sera bien le seul.
          </p>
        </Autrement>

        <BookHeading>Une cachette pour le dossier</BookHeading>
        <p>
          Avant de partir, le contact propose de mettre les papiers à l’abri. Si le groupe lui fait confiance, il s’en souviendra et viendra à son secours en prison.
        </p>
        <Choix
          options={[
            {
              quoi: 'Laisser Celinne recopier le dossier',
              suite: 'À Haltevoie. Le groupe garde ses feuilles et Celinne garde un double. Le Thalmor pourrait un jour le trouver chez elle.'
            },
            {
              quoi: 'Laisser Salim cacher les feuilles',
              suite: 'À Sentinelle. Elles restent dans le sel jusqu’au départ. Si on fouille les personnages, on ne trouvera rien.'
            },
            {
              quoi: 'Refuser',
              suite: 'Le contact est vexé. Il continue d’aider le groupe, mais si on l’arrête, il n’enverra personne le sortir de prison.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Complot à la lueur d’une lampe">
        <p>
          La nuit du troisième jour, le groupe va écouter la réunion. Deux soldats du Thalmor en civil gardent la rue.
          Montrez le plan du bâtiment et demandez à chaque joueur où il se cache.
        </p>

        <BookHeading>Sur les toits de la rue des Relieurs</BookHeading>
        <p>
          À Haltevoie, on se réunit chez Marelle, au troisième étage. On peut monter jusqu’au palier par l’escalier de
          service, mais la sixième marche grince. On peut aussi s’installer sur le balcon d’en face, ou passer par les
          toits et entrer dans le grenier, où les voix montent par la cheminée.
        </p>

        <BookHeading>Dans l’ombre des Trois Jarres</BookHeading>
        <p>
          À Sentinelle, on se réunit dans le bureau d’un entrepôt, au fond d’une grande salle pleine de caisses. On peut
          se mêler aux porteurs de nuit, ou se glisser sous le plancher par la trappe du monte-charge. Sur le toit, une
          tour à vent fait descendre l’air frais dans le bureau, et les conversations remontent par le même chemin.
        </p>

        <BookHeading>Les bergers perdus de la montagne</BookHeading>
        <ALire>
          <p>
            Une seule lampe éclaire la table. Un Haut-Elfe aux cheveux blancs, en robe sombre, range les papiers des
            autres en une pile bien droite. Un elfe plus jeune se tient près de la porte. Il a gardé son manteau.
          </p>
          <p>
            En face, un vieil homme transpire devant un livre ouvert. On lui a servi un verre d’eau et il n’y a pas
            touché. Le quatrième est un Impérial solide, avec un foulard au cou et une bague toute neuve. Assis de
            travers sur sa chaise, il regarde la fenêtre.
          </p>
        </ALire>
        <p>
          L’elfe aux cheveux blancs est l’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj>. Il fournit des pièces et
          des savants au chantier d’Alinor. Le jeune est Vaelor, le vieil homme est Marelle. L’Impérial s’appelle{' '}
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Il commande des mercenaires, et le groupe le retrouvera
          au scénario 7.
        </p>
        <p>Tout le monde entend le début sans jet. Jouez-le en entier.</p>
        <p>« Avant de commencer, Vaelor. Des nouvelles des évadés de Fort Brisegrès ? » demande Syllandil.</p>
        <p>
          « Larethil les a perdus à la frontière, répond le jeune elfe. Ils ont lu nos papiers. Ils viendront poser des
          questions ici, et je les attends. »
        </p>
        <p>« Bien. Vous n’avez pas bu, maître Marelle. L’eau n’est pas bonne ? »</p>
        <p>
          « Si, si. Très bonne. » Le vieil homme tourne une page, puis revient en arrière. « Ma petite Sera, mon
          apprentie, elle n’est pas rentrée hier soir. Je me demandais si vos gens l’avaient vue. »
        </p>
        <p>« Nous allons nous renseigner. Prenez votre temps pour ce passage, il est difficile. »</p>
        <p>
          « Moi, j’aimerais bien qu’on se presse, dit Cassian. J’ai des hommes à nourrir. On va chercher quoi, dans
          votre Airain creux ? »
        </p>
        <p>
          « Des objets dwemers, capitaine. Vous aurez la liste avant de partir. Trois bergers du col sont allés repérer
          l’entrée il y a une semaine. Vous n’aurez qu’à suivre leurs traces. »
        </p>
        <p>« Et ils en disent quoi, vos bergers ? »</p>
        <p>
          Syllandil regarde Vaelor. « Nous n’avons pas encore de nouvelles, dit Vaelor. Vous serez payé de toute façon. »
        </p>

        <BookHeading>À portée de voix des conspirateurs</BookHeading>
        <p>
          Le groupe sait déjà l’essentiel : le Thalmor envoie des mercenaires dans la ruine, et trois bergers n’en sont
          pas revenus. Pour en apprendre plus, il faut s’approcher. Chaque personnage a droit à un seul essai. Après
          chaque essai, montrez le compteur d’Attention et demandez : « Vous restez ? »
        </p>
        <Choix
          titre="Trois choses à apprendre"
          options={[
            {
              quoi: 'Entendre la date du départ',
              test: 'Furtivité DD 12',
              suite: 'L’expédition part dans huit jours. Des éclaireurs partiront dans quatre.',
              rate: 'Vaelor tourne la tête et il faut reculer. Le contact trouvera la date tout seul, mais il y perdra une journée.'
            },
            {
              quoi: 'Suivre la traduction de Marelle',
              test: 'Perception DD 12',
              suite: 'La grande porte de la ruine est condamnée. On entre par « le grand puits ». Le groupe emportera des cordes et aura +2 pour descendre au scénario 6.',
              rate: 'on n’attrape que le mot « puits », et le bonus est perdu.'
            },
            {
              quoi: 'Lire la feuille près de la lampe',
              test: 'Crochetage DD 13 ou Illusion DD 15',
              suite: 'On entre par la pièce voisine, ou on détourne les regards avec un sort. La feuille est une liste de paiements. On y lit le nom de la Lanterne sourde, une somme et trois dates : le Thalmor a un espion à l’auberge. +2 à l’enquête du scénario 5.',
              rate: 'le loquet claque, les têtes se lèvent, et il faut partir sans avoir rien lu.'
            }
          ]}
        />

        <Autrement titre="Surgir au milieu de la réunion">
          <p>
            Prévenez les joueurs que toute la rue va entendre. S’ils y vont quand même, les deux soldats accourent et
            Vaelor se bat jusqu’à sa première blessure. Syllandil remplit alors la pièce de fumée et s’enfuit avec lui.
            Cassian ramasse son manteau et rentre chez lui. On ne l’a pas payé pour se battre en ville.
          </p>
          <p>
            Marelle est resté sous la table. Il donne aux personnages les trois renseignements. L’Attention monte de 2,
            et l’expédition partira quand même.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe amène une foule en colère aux Trois Jarres">
          <p>
            Salim les supplie de ne pas le faire, l’entrepôt est à lui. S’ils insistent, Syllandil et les autres
            s’enfuient par le quai sans avoir rien dit d’utile. Attention +2. Salim perd son commerce et aidera
            désormais le groupe depuis la cave de Nahla.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe préfère rester au lit">
          <p>
            Le lendemain, un porteur parle au contact d’une expédition vers la ruine. Le contact met un jour de plus à
            trouver la date. Les autres renseignements sont perdus.
          </p>
        </Autrement>
        <Autrement titre="Pourquoi le Thalmor se cache à Haltevoie">
          <p>
            Les autres justiciers de la ville ne savent rien du plan de Vaelion Sul, et Syllandil n’a aucune envie de
            leur en parler.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Fuite dans les rues endormies">
        <p>
          Regardez le compteur. Ajoutez 1 si Vaelor a acheté ce soir la deuxième page d’Oren.
        </p>
        <p>
          <strong>À 2 ou moins.</strong> Personne n’a rien vu. Le groupe repart tranquillement et peut aller parler à
          Marelle.
        </p>
        <p>
          <strong>De 3 à 5.</strong> Une chaise racle le plancher. « Là », dit Vaelor en montrant leur cachette. Il faut
          courir.
        </p>
        <p>
          <strong>À 6.</strong> Des soldats les attendent à la sortie. Passez à « Face à l’inquisiteur ».
        </p>
        <Choix
          titre="Quand Vaelor les a entendus"
          options={[
            {
              quoi: 'Filer dans les ruelles',
              test: 'Athlétisme ou Furtivité DD 12, en groupe',
              suite: 'Ils le sèment avant le marché.',
              rate: 'ils doivent choisir. S’ils abandonnent un sac pour courir plus vite, ils s’en tirent. S’ils gardent tout, Vaelor voit l’un d’eux en pleine lumière et l’Attention monte de 1.'
            }
          ]}
        />
        <p>
          Vaelor s’arrête au premier carrefour. Un personnage caché tout près l’entend parler à ses hommes, à peine
          essoufflé.
        </p>
        <p>
          « Laissez-les partir. Je préfère savoir où ils dorment et qui ils vont voir. Vous deux, vous restez ici cette
          nuit et vous notez qui sort. »
        </p>

        <BookHeading>Le vieux traducteur et son apprentie</BookHeading>
        <p>
          Quand tout est calme, Marelle est seul. À Haltevoie, il est resté assis devant son verre d’eau, la porte
          ouverte. À Sentinelle, il rentre à petits pas le long du quai. Il prend les personnages pour des hommes de
          Vaelor et lève les mains.
        </p>
        <p>
          « J’ai tout traduit, je vous jure, j’ai tout traduit. Dites-moi seulement où elle est. »
        </p>
        <p>
          Si on lui apprend que Sera est chez Maren, il se met à pleurer et répète aussitôt au groupe le passage sur le
          grand puits. Il continuera pourtant de travailler pour le Thalmor. S’il disparaissait, on chercherait Sera
          partout.
        </p>
        <Autrement titre="Si Sera a été enlevée">
          <p>
            Marelle a vu son châle au bras d’un garde, là où Syllandil mène ses interrogatoires (D sur le plan). Il y
            conduit le groupe.
          </p>
          <p>
            Deux soldats en civil gardent la porte. On passe avec un jet de Furtivité DD 12 en groupe, ou en se battant,
            mais l’Attention monte alors de 1. Une fois libre, Sera part se cacher chez Maren, et Marelle parle du grand
            puits.
          </p>
          <p>
            Si le groupe ne l’aide pas, Sera reste prisonnière et Syllandil la rendra au départ de l’expédition. Le
            maître et l’apprentie ne voudront plus jamais parler aux personnages.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Face à l’inquisiteur">
        <p>
          Cette scène se joue seulement quand l’Attention arrive à 6, à n’importe quel moment. À Haltevoie, la garde
          vient chercher les personnages avec une convocation en règle. À Sentinelle, on leur met un sac sur la tête et
          ils se réveillent dans une cale. Syllandil leur avance des chaises.
        </p>
        <p>
          « Je suis désolé de vous recevoir ici. Vous devez être fatigués. Je n’accuse personne. On nous a volé un
          dossier, et je pense que vous l’avez eu entre les mains. » Il attend un peu. « Je voudrais seulement savoir
          une chose. À part vous, qui d’autre l’a lu ? »
        </p>
        <p>
          Rassurez les joueurs, leurs personnages sortiront vivants. L’archimage veut faire taire tous les lecteurs du
          dossier, et Syllandil a besoin d’eux pour trouver les autres. Il les laissera partir et les fera suivre.
        </p>
        <p>
          On a fouillé les personnages. S’ils portaient des feuilles du dossier, elles sont perdues. Les feuilles que garde
          Salim ne risquent rien. Les personnages ont regardé la carte pendant dix jours, alors ils pourront toujours trouver la ruine. On leur rendra leurs armes à la sortie.
        </p>
        <Choix
          titre="Quatre réponses possibles"
          options={[
            {
              quoi: 'Raconter un beau mensonge',
              test: 'Discours DD 15',
              suite: 'Syllandil les croit, les relâche et envoie Vaelor sur une fausse piste.',
              rate: 'il les remercie et les relâche aussi, mais il a compris qu’ils mentaient. Vaelor les suit. Voir « Avec Vaelor sur les talons ».'
            },
            {
              quoi: 'Échanger une feuille cachée contre la liberté',
              suite: 'Syllandil envoie chercher la feuille et tient parole. Elle est perdue pour le groupe. Si Salim la gardait, il doit se cacher chez Nahla.'
            },
            {
              quoi: 'Donner le nom d’un ami',
              suite: 'Ils sont libres, et les soldats partent arrêter cette personne la nuit même. Voir « Pour prévenir l’ami dénoncé ».'
            },
            {
              quoi: 'Se taire et attendre',
              suite: 'S’ils ont confié leurs papiers au contact, il paie à boire au garde et ils trouvent la porte ouverte avant l’aube. Sinon, pour s’enfuir, il faut battre deux soldats dans le couloir. Ceux qui préfèrent attendre sont relâchés au matin, et Vaelor les suit.'
            }
          ]}
        />
        <Autrement titre="Avec Vaelor sur les talons">
          <p>
            L’Attention vient de redescendre à 3. Un jet de Furtivité DD 14 suffit à le semer. Sinon, il découvre à qui
            ils parlent et l’Attention remonte à 4.
          </p>
        </Autrement>
        <Autrement titre="Pour prévenir l’ami dénoncé">
          <p>
            Le contact dort au-dessus de son travail. Pour y arriver avant les soldats, il faut un jet d’Athlétisme DD
            12 en groupe. Si le jet est réussi, le contact se cache dans la cave de Nahla et continue d’aider le groupe.
          </p>
          <p>
            S’ils arrivent trop tard, la porte est enfoncée. Le contact est arrêté et le double de Celinne est saisi. Si
            Salim cachait les feuilles, Nahla les a sorties du sel à temps. C’est elle qui remplace le contact jusqu’au
            scénario 8.
          </p>
          <p>
            Si le groupe a dénoncé Nahla, elle s’échappe de toute façon. Pip a l’oreille qui traîne et il l’a prévenue.
          </p>
        </Autrement>
        <Autrement titre="Si on les arrête avant la réunion">
          <p>
            On les relâche au plus tard l’après-midi du troisième jour, et la réunion a lieu comme prévu. S’ils n’ont
            pas encore vu le contact, Pip les attend à la sortie et les emmène tout droit chez Nahla.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde de la ville', nombre: '2 à 4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. À Haltevoie, blesser un garde coûte 2 points d’Attention.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '2', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise le porteur du dossier.' },
          { nom: 'Espion Vaelor', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Il s’en va à la première blessure.' }
        ]}
      />

      <BookSection title="Soupe de minuit chez Nahla">
        <p>
          La soirée finit chez Nahla, ou dans la cave (C sur le plan) à partir de 3 points d’Attention. Gardez dix
          minutes pour cette scène. Les joueurs ont rencontré beaucoup de monde, et c’est le moment de remettre
          l’histoire en ordre.
        </p>
        <ALire>
          <p>
            Nahla ouvre avant que vous ayez frappé. Elle regarde la rue derrière vous, tire le verrou et vous pousse
            vers le fond. Il fait chaud et il reste de la soupe. Pip dort sur un tas de vieux papiers, enroulé dans son
            manteau.
          </p>
          <p>
            Votre contact vous attend depuis des heures à la petite table. La bougie est presque finie. À côté, il y a
            une carte des montagnes déchirée aux plis et trois lettres coincées sous un verre. On remplit vos bols.
          </p>
        </ALire>
        <p>
          Laissez les joueurs raconter la réunion avec leurs mots. Quand ils décrivent l’elfe aux cheveux blancs, le
          contact donne son nom, Syllandil. Puis il pose le doigt sur la carte et reprend tout depuis le début. Si le
          groupe n’a pas entendu la date, ne la donnez pas ici.
        </p>
        <p>
          « Bon. À Alinor, ils construisent une machine, et ils achètent toutes les pièces qu’ils trouvent. Et
          maintenant ils veulent vider votre ruine. On ne sait pas ce qu’il y a dedans. Ils y envoient des mercenaires
          dans huit jours, et vous, vous pouvez y être en deux. Il nous manque juste la borne sept. »
        </p>
        <p>
          « Juste », répète Nahla en débarrassant les bols.
        </p>
        <p>
          Le contact explique pourquoi personne ne trouve cette borne (la raison est dans le tableau des deux villes).
          Puis il sort les trois lettres de sous le verre. Elles viennent de gens qui ont appelé la garde à l’aide et
          qu’elle a renvoyés chez eux.
        </p>
        <p>
          Deux ont été écrites près de l’ancienne route des mines, celle des bornes. La troisième est de Bren, le patron
          de la Lanterne sourde. On vole chez lui les voyageurs qui arrivent de là-bas.
        </p>
        <p>
          « L’un d’eux a forcément vu passer quelque chose. On les lira ensemble demain matin, à la Lanterne sourde. Là,
          vous dormez debout. »
        </p>
        <p>
          Le scénario 5 commence à l’auberge le lendemain matin, ou un jour plus tard s’il a fallu chercher la date.
        </p>
        <Autrement titre="Si le contact a été arrêté">
          <p>
            Nahla ouvre la porte, puis s’assoit à sa place. Elle dit qu’on a emmené le contact et qu’elle prend la suite. Elle
            ne demande pas qui l’a dénoncé. Elle résume l’affaire à sa façon et montre les lettres.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe sort d’un interrogatoire">
          <p>Jouez la scène le lendemain soir. La soupe est la même.</p>
        </Autrement>
      </BookSection>

      <BookSection title="Derniers murmures de la ville">
        <p>
          Notez la valeur de l’Attention et cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1
          dans une compétence qu’il a utilisée pendant ces trois jours.
        </p>
        <Bilan
          lignes={[
            { fait: 'L’Attention est à 1 ou plus.', change: 'Le compteur reste où il est. Les moyens de le faire baisser qui n’ont pas encore servi marchent toujours.', quand: 'Scénario 5' },
            { fait: 'Le groupe a entendu la date.', change: 'L’expédition part dans huit jours et ses éclaireurs dans quatre. Le groupe a quatre jours devant lui : il commence avec 4 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe n’a pas la date.', change: 'Le contact perd une journée à la trouver. Le groupe commence avec 3 points d’Avance.', quand: 'Scénario 5' },
            { fait: 'Le groupe a entendu parler du grand puits.', change: 'Il emporte des cordes. +2 pour descendre dans la ruine.', quand: 'Scénario 6' },
            { fait: 'Le groupe a lu la liste de paiements.', change: 'Le Thalmor a un espion à la Lanterne sourde. +2 à l’enquête sur les vols.', quand: 'Scénario 5' },
            { fait: 'Celinne a recopié le dossier.', change: 'Son double vaut les originaux devant les puissants de l’Empire. Si l’Attention atteint 6 avant le départ, le Thalmor le trouve.', quand: 'Scénarios 5 et 8' },
            { fait: 'Salim a caché le dossier dans le sel.', change: 'Personne ne peut le voler. Salim le rend au départ, ou Nahla s’il a été arrêté.', quand: 'Scénario 5' },
            { fait: 'Des feuilles ont été perdues pendant l’interrogatoire.', change: 'Le groupe peut toujours trouver la ruine. Il aura moins de preuves à montrer à la Cité impériale.', quand: 'Scénario 8' },
            { fait: 'Le contact a été arrêté.', change: 'Nahla prend sa place et se fait payer.', quand: 'Scénarios 5 à 8' },
            { fait: 'Sera est cachée chez Maren.', change: 'Le dispensaire n’a plus de place pour une autre personne en fuite.', quand: 'Scénario 5' },
            { fait: 'Sera est restée prisonnière.', change: 'Elle rentrera chez son maître au départ de l’expédition. Ils ne parleront plus au groupe. Maren a une place libre.', quand: 'Scénario 5' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
