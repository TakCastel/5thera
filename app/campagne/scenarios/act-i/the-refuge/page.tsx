import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Le Maigre Refuge' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-refuge">
      <BookSection title="Situation">
        <p>
          Puits-Maigre est une halte de caravanes du côté de Lenclume : une rue, un puits, une soixantaine d’habitants.
          Les PJ y arrivent au matin, sales et recherchés. Trois éclaireurs du Thalmor déguisés en marchands les
          suivent, avec trois heures de retard au mieux. D’ici là, il faut se soigner, comprendre ce que vaut le dossier
          et trouver une route. Le village peut aider, à condition que les ennuis repartent avec eux.
        </p>
      </BookSection>

      <ALire>
        <p>
          Ça sent le pain, la bête mouillée et la cendre froide. Une rue de terre descend vers un puits, entre des
          maisons basses qui ferment leurs volets une à une. Un palefrenier s’arrête, sa fourche en l’air. Il regarde
          vos bottes, puis la route derrière vous.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <RuleBox title="Trois heures devant soi" label="Règle">
          <p>
            L’horloge compte 6 demi-heures, ou 5, ou 4, selon la Distance finale du scénario 2. Chaque scène ci-dessous
            en prend une. Le groupe peut se séparer : ce qui se fait en même temps ne coûte qu’un cran. À zéro, les
            éclaireurs entrent dans le village (scène 6). Montrez le compte aux joueurs.
          </p>
        </RuleBox>
        <p>Trois choix passés changent l’accueil :</p>
        <ul>
          <li>
            <strong>Le portrait.</strong> Si <Pnj slug="warden-brolin">Brolin</Pnj> a parlé, l’avis de recherche est
            ressemblant. Si la <Pnj slug="sergeant-dalia-cassia">sergente Dalia</Pnj> les a inscrits parmi les morts, il
            ne donne aucun nom.
          </li>
          <li>
            <strong>Fenn.</strong> S’il est avec eux, le guetteur les laisse entrer et le premier test de Discours au
            village reçoit +2.
          </li>
          <li>
            <strong>L’infirmerie.</strong> S’ils ont abandonné Quintus, un muletier qui a croisé des soldats en fuite raconte déjà l’histoire au comptoir.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Le Seau percé.</strong> Une auberge, une salle du fond, et une cave qui débouche derrière le corral.
          </li>
          <li>
            <strong>La forge.</strong> On y entend tout ce qui se dit dans la rue. Des lances dorment sous le tas de
            charbon.
          </li>
          <li>
            <strong>La niche de Mara.</strong> Un petit sanctuaire avec quatre paillasses, dont deux occupées par des
            fiévreux.
          </li>
          <li>
            <strong>Le panneau.</strong> Planté en face du puits, là où chacun passe le matin.
          </li>
          <li>
            <strong>La cour des caravanes.</strong> Six chariots, des tentes à moitié pliées, et une mule qui manque.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Se présenter</BookHeading>
        <p>
          Le <Pnj slug="watchman-keld-orrin">guetteur Keld Orrin</Pnj> attend à l’entrée de la rue, appuyé sur sa lance.
          Ici, on déteste le Thalmor et on se passe de l’Empire. Les PJ peuvent dire la vérité, se faire passer pour des
          gardes de caravane, ou contourner par le corral. La vérité l’inquiète, mais il s’en souviendra à la scène 6.
          Un mensonge découvert le met sur leurs talons. Cette scène ne coûte pas de temps.
        </p>
        <Replique de={<Pnj slug="watchman-keld-orrin">Keld Orrin</Pnj>}>
          « Je me fiche de ce que vous avez fait dans le noir. Je m’occupe de ce qui vous suit jusque dans mon matin. »
        </Replique>

        <BookHeading>2. Le Seau percé</BookHeading>
        <p>
          <Pnj slug="mara-lys">Mara-Lys</Pnj> essuie le même gobelet depuis qu’ils sont entrés. Elle nourrira tout le
          monde, car elle ne laisse personne tomber sur son plancher. Reste à savoir où elle les installe.
        </p>
        <Replique de={<Pnj slug="mara-lys">Mara-Lys</Pnj>}>
          « Vous avez la tête de gens qui ont couru plus vite que quelque chose. Par ici, ça veut dire que ça court
          encore. »
        </Replique>
        <ul>
          <li>
            <strong>Si elle est convaincue</strong> (Discours DD 10, ou une avance en pièces) : la salle du fond, un
            repas, et la trappe de la cave.
          </li>
          <li>
            <strong>Sinon :</strong> la table près de la fenêtre. Son fils file prévenir Keld, et tout le village
            connaît leurs visages.
          </li>
        </ul>
        <p>
          Un repas au calme vaut un souffle : 1d6 de Santé et 2 de Magie. Au comptoir,{' '}
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, maître de caravane khajiit, compte leurs armes du regard.
        </p>

        <BookHeading>3. L’avis de recherche</BookHeading>
        <ALire>
          <p>
            Sur le panneau, une feuille est plus blanche que les autres. L’encre brille encore. Elle promet deux cents
            septims pour des « voleurs et incendiaires », à réclamer à l’auberge. Dans un coin, un cachet de cire :
            trois plumes autour d’un œil.
          </p>
        </ALire>
        <p>
          C’est le cachet du dossier. Un cavalier a cloué la feuille avant l’aube. Aucun officier n’a signé, et Keld fera la
          remarque si on l’y amène : ni la Légion ni Lenclume n’utilisent ce sceau. Il faut décider avant l’ouverture du marché.
        </p>
        <ul>
          <li>
            <strong>L’arracher.</strong> Le danger immédiat disparaît et le cachet sert de preuve. Un gamin a tout vu,
            et l’on pose des questions.
          </li>
          <li>
            <strong>La laisser.</strong> Personne ne soupçonne rien, jusqu’à ce qu’un muletier endetté fasse le
            rapprochement, au troisième cran écoulé.
          </li>
          <li>
            <strong>La remplacer.</strong> <Pnj slug="riven-sloane">Riven Sloane</Pnj> écrit très bien et demandera une
            faveur en échange. L’échange doit se faire sans témoin. Les éclaireurs chercheront alors les mauvaises
            personnes pendant un jour entier.
          </li>
        </ul>

        <BookHeading>4. Ce que le village vend</BookHeading>
        <p>Chaque visite prend un cran et demande quelque chose en retour.</p>
        <ul>
          <li>
            <strong>
              <Pnj slug="sister-anara">Sœur Anara</Pnj>
            </strong>{' '}
            rend toute la Santé d’un PJ ou soigne une Blessure. Elle demande de l’eau du puits pour ses fiévreux, et une
            réponse franche : « Qui voulez-vous être, maintenant que plus personne ne vous garde ? » À ceux qui
            répondent, elle offre une cachette sous l’autel.
          </li>
          <li>
            <strong>
              <Pnj slug="hadring">Hadring</Pnj>
            </strong>{' '}
            équipe chaque PJ d’une arme et d’une armure légère, contre des pièces ou une heure au soufflet. Une cape ou
            une lame elfique lui suffit comme paiement. Si on lui lit le premier feuillet, il pâlit : ces pièces dwemers
            servent à porter des charges énormes. Quelqu’un bâtit quelque chose de très grand.
          </li>
          <li>
            <strong>Ra’zzir</strong> cherche sa mule, tombée dans la ravine avec les livres de comptes. Celui qui la
            ramène voyage gratuitement et reçoit une rumeur : le même cachet fermait des caisses, sur les quais de
            Sentinelle.
          </li>
        </ul>
        <Replique de={<Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>}>
          « Ces collines ne font de cadeau à personne. Alors, qu’avez-vous volé à la nuit ? Ra’zzir demande par
          curiosité. Et pour fixer son prix. »
        </Replique>

        <BookHeading>5. Un nom à ne pas répéter</BookHeading>
        <p>
          Cette scène doit avoir lieu, à l’heure et dans la pièce que vous voulez. Celui qui parle dépend de ce qui s’est
          passé au fort.
        </p>
        <p>
          <strong>
            <Pnj slug="ammar-al-rihad">Ammar</Pnj> est là.
          </strong>{' '}
          Il tenait les écritures d’un négociant de Sentinelle. Pendant un an, il a noté des achats de ferraille dwemer
          payés au prix de l’or, et il a fini par voler les ordres. L’Empire l’a arrêté avec. On lui a pris ses papiers,
          et on l’a enfermé à Brisegrès, sans l’inscrire, pour ne pas avoir à s’en servir.
        </p>
        <Replique de={<Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>}>
          « On n’achète pas mille livres de rouages pour les regarder rouiller. Trouvez cette personne. Montrez-lui le
          cachet. Si elle nie, partez. Si elle ferme la porte derrière vous, écoutez. »
        </Replique>
        <p>
          <strong>Ammar est pris ou mort.</strong> <Pnj slug="srifa">S’rifa</Pnj>, assise dans le coin de l’auberge comme
          si elle y avait dormi, reconnaît le cachet : elle a déjà passé des caisses qui le portaient. Elle vend le nom
          contre une faveur, et rend le feuillet de la ruine si elle l’a encore. Si elle est morte ou trahie, Riven
          Sloane s’assoit à leur table. Il a livré ces caisses, il le regrette, et il veut savoir qui payait.
        </p>
        <Replique de={<Pnj slug="riven-sloane">Riven Sloane</Pnj>}>
          « Un incendie de fort, ça ne prend pas aussi proprement. On est venu chercher quelque chose. Et si vous êtes
          sortis de là sur vos jambes, c’est peut-être vous qui l’avez. »
        </Replique>
        <p>Dans tous les cas, les PJ reçoivent deux noms et choisissent leur route. Si le feuillet de la ruine s’est perdu,
          celui qui leur parle en a gardé une copie.</p>
        <ul>
          <li>
            <strong>
              <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, à Haltevoie.
            </strong>{' '}
            Une archiviste, qui saura lire les repères de la ruine et dire qui d’autre les a demandés.
          </li>
          <li>
            <strong>
              <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, à Sentinelle.
            </strong>{' '}
            Un courtier du port, qui sait par quels entrepôts passent les caisses.
          </li>
        </ul>
        <p>
          Celui qui porte la taille d’os d’Ammar aura +2 à son premier test de Discours face au contact, quel qu’il
          soit.
        </p>

        <BookHeading>6. Les voyageurs polis</BookHeading>
        <p>
          À la fin du compte, trois marchands descendent de cheval et offrent une tournée. Leur chef est l’
          <Pnj slug="operative-elyndor">agent Elyndor</Pnj>, s’il a survécu au fort. Il parle bas, paie bien, et demande
          si l’on a vu passer des amis à lui. Ils éviteront de tirer l’épée en plein village, sauf si les PJ commencent.
        </p>
        <ul>
          <li>
            <strong>Partir avant ou pendant.</strong> La cave de Mara-Lys ou la cachette d’Anara permettent de filer.
            Sans l’une des deux, c’est un test de Furtivité DD 12 pour le groupe.
          </li>
          <li>
            <strong>Retourner le village.</strong> Si Keld apprend que le Thalmor est chez lui, il sonne la cloche.
            Vingt Rougegardes armés de fourches raccompagnent les marchands à la frontière. L’avis arraché suffit comme
            preuve, ou un test de Discours. Dans les deux cas, Puits-Maigre s’est fait un ennemi.
          </li>
          <li>
            <strong>Se battre.</strong> Le combat est gagnable. Si un seul éclaireur s’échappe, leur signalement précède
            les PJ en ville.
          </li>
        </ul>
        <p>
          Ra’zzir part pour Sentinelle avec ses chariots. Riven connaît la piste de Haltevoie et fabrique les papiers.
          Chaque voyage prend une dizaine de jours. Ammar monte dans un chariot de Ra’zzir, caché sous les tapis, et ne
          suivra pas les PJ dans leur enquête : trop de gens connaissent son visage.
        </p>
        <Replique de={<Pnj slug="srifa">S’rifa</Pnj>}>
          « Vous vouliez une nouvelle vie. Félicitations. Maintenant, il faut la garder. »
        </Replique>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Gagner la confiance de Mara-Lys',
            competence: 'Discours',
            dd: 10,
            reussite: 'La salle du fond, et la trappe de la cave.',
            echec: 'La table près de la fenêtre. Keld les surveille : les tests de Furtivité au village prennent +2 au DD.'
          },
          {
            situation: 'Repérer l’avis avant les autres',
            competence: 'Perception',
            dd: 10,
            reussite: 'Le marché n’a pas ouvert. Les PJ ont le temps de choisir.',
            echec: 'Un enfant le lit déjà à voix haute. L’arracher ou le remplacer se fera devant témoins.'
          },
          {
            situation: 'Échanger l’avis contre un faux',
            competence: 'Vol à la tire',
            dd: 12,
            reussite: 'Personne ne remarque rien. Les éclaireurs partiront vers le sud.',
            echec: 'Un témoin voit le geste. Il se tait contre dix septims, ou parle à la scène 6.'
          },
          {
            situation: 'Remonter la mule de Ra’zzir',
            competence: 'Survie ou Athlétisme',
            dd: 10,
            reussite: 'La mule et les livres sont saufs. Passage offert.',
            echec: 'La mule remonte, un livre reste au fond. Le passage coûtera une nuit de garde, et un cran de plus.'
          },
          {
            situation: 'Dresser le village contre les éclaireurs',
            competence: 'Discours',
            dd: '12 (sans test avec l’avis)',
            reussite: 'Keld sonne la cloche. Les éclaireurs repartent sous escorte.',
            echec: 'Keld hésite et donne cinq minutes aux PJ pour disparaître.'
          }
        ]}
      />

      <Adversaires
        titre="Les voyageurs polis"
        liste={[
          { nom: 'Agent Elyndor, ou un vétéran', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Fuit à la moitié de sa Santé, par les toits. Il tient à rapporter ce qu’il a vu.' },
          { nom: 'Éclaireur déguisé', nombre: '2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Dague sous le manteau. Fuit à la moitié de sa Santé.' }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>L’acte se termine quand les PJ quittent Puits-Maigre. Ils emportent :</p>
        <ul>
          <li>
            <strong>Une destination,</strong> Haltevoie ou Sentinelle, et un contact à qui montrer le cachet.
          </li>
          <li>
            <strong>Leurs feuillets,</strong> au moins celui de la ruine. Même sans rien d’autre, ils savent qu’un
            chantier avale des pièces dwemers près d’Alinor.
          </li>
          <li>
            <strong>Une réputation.</strong> Si un éclaireur est reparti avec leur signalement, le scénario 4 commence
            avec un point d’Attention.
          </li>
          <li>
            <strong>Des dettes.</strong> Notez qui attend une faveur, de S’rifa ou de Riven. Elle sera réclamée.
          </li>
        </ul>
        <p>
          Si Dalia a survécu et leur doit quelque chose, un billet les rejoint en route : « Au fort, vous êtes morts.
          Quelqu’un du Conseil est venu vérifier. » Chaque PJ gagne +1 dans une compétence utilisée avec enjeu, et un
          autre +1 pour la fin de l’acte.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
