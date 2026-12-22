import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'L’Espoir de Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/dawn-of-cyrodiil">
      <BookSection title="Situation">
        <p>
          Le Numidium marche, et l’Empire a cessé de débattre. Dans la cale sèche du bastion, un dirigeable dwemer se
          change en vaisseau capable de quitter Nirn. On l’a baptisé l’Espoir de Cyrodiil, un nom de propagande que tout le
          monde finit par employer. Il lui manque trois pièces, à rapporter avant la nouvelle lune. Pendant ce temps,
          quelqu’un du chantier abîme le navire à chaque fois que les PJ ont le dos tourné. Il partira de toute façon :
          l’enjeu est de savoir dans quel état.
        </p>
      </BookSection>

      <ALire>
        <p>
          La cale sent l’huile et la pierre chaude. Au-dessus de vous pend une coque de laiton rapiécée, dont les plaques
          dwemers et les renforts impériaux ne s’accordent pas tout à fait. En son centre, un éclat bleu bourdonne dans un
          berceau de pinces, et chacun baisse la voix en passant devant. Au mur, quelqu’un a peint une lune et barre les jours à la craie.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            Le bastion est celui que les PJ ont choisi et nommé au scénario 8. S’ils ont refusé tous les commanditaires, le chantier est clandestin et compte déjà une avarie. La guerre a fait oublier la saisie : le Synode et le Collège des Murmures y envoient quand même du monde.
          </li>
          <li>
            Le cœur du vaisseau est la seconde source d’éthérium, prise au port au scénario 9. Fêlée, elle coûte une avarie. Perdue, on la remplace par un cœur plus petit cédé par le Synode, avec la même avarie.
          </li>
          <li>
            Le fragment de l’Airain creux voyage à part, dans un coffret plombé. Il servira de clé sur Masser. Les deux
            éclats se répondent quand on les approche : montrez-le, cela resservira. </li> <li> Si la tablette est perdue ou incomplète, le schéma céleste de la bibliothèque donne la route qui manque. </li> <li> Si les PJ ont pris la sacoche de Vaelor au scénario 10, ils ont +2 au premier test de la scène 5. </li>
          <li>L’horloge reprend là où le scénario 10 l’a laissée, avec une neuvième case si les PJ ont gardé la dépêche. S’ils ont lancé une diversion contre Alinor, une horloge pleine ne provoque ni tirs ni avarie.</li>
        </ul>
        <RuleBox title="L’horloge et les avaries" label="Règle">
          <p>
            <strong>Nouvelle lune, 8 cases.</strong> Celles du scénario 10 restent cochées. Vilverin et la bibliothèque coûtent une case chacune, le Marais noir
            trois. Une nuit de repos en trop, un détour ou une fouille supplémentaire du chantier en coûte une. Horloge
            pleine : le vaisseau décolle sous les tirs du Domaine, avec une avarie.
          </p>
          <p>
            <strong>Coque.</strong> Elle part de 6 et perd 1 point par avarie, sans descendre sous 2 au décollage. Notez-la
            à la vue de tous : elle sert jusqu’à la fin de la campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La cale sèche.</strong> Un tableau d’outils où chaque silhouette est peinte. Un outil mal rangé se voit.
          </li>
          <li>
            <strong>Vilverin.</strong> Ruine ayléide au bord du lac Rumare. Tant que ses pierres de Welkynd brillent, les
            morts restent couchés.
          </li>
          <li>
            <strong>La bibliothèque oubliée.</strong> Sous la Cité impériale, un comptoir de consultation tenu par un
            greffier mort depuis des siècles.
          </li>
          <li>
            <strong>La cache du Marais noir.</strong> Un bunker impérial à demi avalé par la tourbe, près d’un village
            argonien sur pilotis.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Trois pièces, trois suspects</BookHeading>
        <p>
          Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> dirige les travaux. Il lui faut une{' '}
          <strong>bride d’éthérium</strong> pour calmer le cœur, un <strong>schéma céleste</strong> pour trouver Masser, et
          six plaques de <strong>verre de garde</strong> pour supporter le Vide. L’ordre des missions revient aux joueurs.
        </p>
        <Replique de="Irius Quill">
          « Une coque, ça ? C’est une dispute avec le monde. Serrez le mauvais boulon et c’est lui qui aura raison. »
        </Replique>
        <p>Trois personnes touchent à tout, et chacune a l’air coupable. Présentez-les dès cette scène.</p>
        <ul>
          <li>
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, maître artificier : il défait la nuit ce que
            d’autres ont monté le jour et refuse de s’expliquer. Il corrige de vraies erreurs. Il est droitier.
          </li>
          <li>
            <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, du Collège des Murmures : elle entre dans la cale sans
            signer. Elle cherche elle aussi la fuite et ne le dira que si on l’accuse.
          </li>
          <li>
            <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, contrôleur des pièces : serviable, manchettes
            impeccables dans un lieu où tout le monde est noir d’huile. Il signe de la main droite et rattrape de la gauche ce qu’on lui lance. Tullus Adrio, le greffier du scénario 8, reconnaîtrait en lui son acheteur.
          </li>
        </ul>

        <BookHeading>2. Vilverin : la bride</BookHeading>
        <p>
          <Pnj slug="vault-warden-hestor-valens">Hestor Valens</Pnj> garde le dépôt impérial installé dans l’annexe de la
          ruine. Il a reçu deux ordres contraires : l’un d’ouvrir aux PJ, l’autre de noter leurs noms et de les renvoyer. Le
          second porte un faux sceau, œuvre de Vaelor. Hestor ne mentira jamais dans son registre.
        </p>
        <ul>
          <li>
            <strong>Le convaincre</strong>, ou prouver le faux : il ouvre et montre la page de la veille. Un visiteur muni
            d’un laissez-passer du bastion a déjà vu la caisse. Sa signature penche à gauche.
          </li>
          <li>
            <strong>Le voler ou le contourner</strong> par la galerie noyée : plus rapide, mais il consigne leurs noms.
            Vaelor lira la page, et le Domaine aura deux soldats de plus au Marais noir, s’ils n’y sont pas déjà à cause du scénario 10.
          </li>
        </ul>
        <p>
          La bride repose au fond, dans un coffret dwemer relié aux pierres de Welkynd. L’arracher éteint la lumière, et les
          morts se lèvent. La débrancher proprement demande un test de Savoir (Ayléides ou Dwemers) ou d’Altération, DD 14.
          On peut aussi laisser une lumière magique à sa place : 3 de Magie, et cela tient dix minutes.
        </p>

        <BookHeading>3. La bibliothèque : le schéma</BookHeading>
        <p>
          Un greffier spectral lève sa plume. Il demande à chacun son nom, son métier, et ce qu’il est venu réparer. La
          serrure du rayon ne cède qu’aux réponses inscrites.
        </p>
        <ul>
          <li>
            <strong>Dire vrai :</strong> le PJ est inscrit pour toujours. Il gagnera +2 à un test de Sang-froid de son choix
            sur Masser, car le registre se souvient de lui.
          </li>
          <li>
            <strong>Mentir :</strong> Discours DD 14. Le rayon s’ouvre. En cas d’échec, le greffier garde la voix du menteur
            jusqu’au lendemain.
          </li>
          <li>
            <strong>Forcer le rayon :</strong> un mort gardien par PJ se détache des allées, et le schéma perd un coin. Le
            test de cap du scénario 12 passe à DD 16.
          </li>
        </ul>

        <BookHeading>4. Le Marais noir : le verre</BookHeading>
        <p>
          Le Synode a caché les plaques ici quand la Cité est devenue trop bavarde. Une unité du Domaine les a trouvées, et
          force des pêcheurs argoniens à vider le bunker. Une justicière masquée la commande : c’est{' '}
          <Pnj slug="justiciar-larethil">Larethil</Pnj>. Elle veut ce verre pour le vaisseau de l’archimage Vaelion Sul.
        </p>
        <Replique de="Larethil, derrière le masque">
          « Vous aviez un dossier à moi. Je vois que vous l’avez lu. »
        </Replique>
        <ul>
          <li>
            <strong>Combattre.</strong> À la moitié de sa Santé, Larethil ordonne le repli et emporte ce qu’elle peut.
          </li>
          <li>
            <strong>Libérer les pêcheurs.</strong> Ils chargent les plaques sur leurs pirogues, où elles restent bien à plat.
            Le Domaine brûlera le village si les PJ ne le font pas évacuer (une case d’horloge).
          </li>
          <li>
            <strong>Négocier.</strong> Larethil propose trois plaques chacun. Elle tiendra parole. Le vaisseau part avec une
            avarie, et celui de l’archimage sera mieux protégé.
          </li>
          <li>
            <strong>Attendre dans les roseaux.</strong> Laisser l’ennemi porter, puis frapper dans les derniers pas. Attaque
            surprise possible, mais les plaques sont au milieu de la mêlée.
          </li>
        </ul>
        <p>Toute plaque perdue ou fêlée coûte une avarie, une seule fois.</p>

        <BookHeading>5. Trois retours</BookHeading>
        <p>
          À chaque retour, la pièce est montée et quelque chose cloche. Décrivez la scène, puis demandez un test. Un échec
          veut dire que personne n’a rien vu : cochez une avarie en secret et révélez-la au décollage.
        </p>
        <ol>
          <li>
            <strong>Perception DD 12.</strong> Un compas pend à l’envers, accroché par quelqu’un qui range de la main
            gauche. Une pince est fendue.
          </li>
          <li>
            <strong>Perception DD 13.</strong> Une ligne du registre a été réécrite, et l’encre a bavé sous la main de son
            auteur. Une plaque du schéma est décalée d’un cheveu.
          </li>
          <li>
            <strong>Perception DD 14.</strong> Un glyphe de garde est tracé à l’envers. Le tonique des mages est coupé
            d’eau.
          </li>
        </ol>
        <p>
          Deux indices suffisent pour désigner un gaucher. L’assistant <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>{' '}
          ferme alors les portes sans bruit : il refuse d’offrir une scène à un martyr. Accuser Helvion ou Silene à tort
          coûte une case d’horloge et une excuse sincère.
        </p>
        <Replique de="Caeso Vibius">
          « On croit qu’un sabotage fait du bruit. Les meilleurs ressemblent à une correction. »
        </Replique>
        <p>
          Démasqué, Lucan parle d’une voix de rapport. Il croit que le Numidium suivra le vaisseau jusqu’au ciel et que
          mieux vaut une tombe loin des témoins. Vaelor lui a fourni les moyens. S’il est pris, on répare une avarie, et ses
          papiers révèlent qu’un Oiseau du soleil est prêt à quitter Alinor. S’il fuit, il se perd dans les bureaux de
          l’Empire et reparaîtra à l’épilogue.
        </p>

        <BookHeading>6. La décharge</BookHeading>
        <p>
          Au dernier essai, une conduite cède. Irius plonge les mains dans la lumière pour tenir le motif. Les joueurs ont un
          instant, et vous leur annoncez les risques.
        </p>
        <ul>
          <li>
            <strong>Le tirer en arrière</strong> (Athlétisme DD 14) : il vit, avec des brûlures et un tremblement qui revient
            quand la coque chante. En cas d’échec, il meurt en ayant sauvé le cœur.
          </li>
          <li>
            <strong>Prendre la décharge à sa place</strong> : aucun test, 2d6 dégâts, et Irius est sauf.
          </li>
          <li>
            <strong>Couper le cœur</strong> : Irius est sauf, le vaisseau prend une avarie.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Convaincre Hestor d’ouvrir le dépôt',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il ouvre, montre son registre et prête sa seconde clé.',
            echec: 'Il ouvre à condition de les accompagner. Il faudra le ramener vivant.'
          },
          {
            situation: 'Prouver que le second ordre est un faux',
            competence: 'Savoir (politique) ou Perception',
            dd: 13,
            reussite: 'Hestor change de camp sans discussion et garde le faux comme preuve contre Vaelor.',
            echec: 'Il hésite et envoie un messager vérifier : une case d’horloge.'
          },
          {
            situation: 'Sortir les plaques à travers la tourbe',
            competence: 'Survie ou Athlétisme, test de groupe',
            dd: 14,
            reussite: 'Les six plaques arrivent intactes.',
            echec: 'L’une d’elles se fêle : une avarie. Avec les pirogues argoniennes, aucun test.'
          },
          {
            situation: 'Approcher le bunker sans réveiller les gardes magiques',
            competence: 'Furtivité',
            dd: 14,
            reussite: 'Attaque surprise, ou libre accès aux pêcheurs prisonniers.',
            echec: 'Un fil invisible siffle. Les insectes montent en nuage : -2 à l’Archerie pour tous.'
          },
          {
            situation: 'Faire parler Lucan',
            competence: 'Discours',
            dd: 15,
            reussite: 'Il décrit l’Oiseau du soleil : son maître sera sur Masser peu après les PJ.',
            echec: 'Il ne donne que son message : « Le ciel n’attend pas les empires. »'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Mort gardien',
            nombre: 'un par PJ, à Vilverin ou à la bibliothèque',
            sante: 14,
            garde: 12,
            attaque: 14,
            degats: '1d8',
            note: 'La Guérison lui inflige +1d6. Il ne quitte pas sa salle.'
          },
          {
            nom: 'Soldat du Thalmor',
            nombre: 'trois, cinq si le Domaine est prévenu',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Il vise celui qui porte les plaques.'
          },
          {
            nom: 'Larethil',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: 'Deux attaques. Se replie à 11 de Santé.'
          },
          {
            nom: 'Lucan Meroval',
            sante: 10,
            garde: 12,
            attaque: 12,
            degats: '1d6',
            note: 'Au milieu des échafaudages. Un sort raté contre lui touche une conduite : 1d6 à tous ceux qui sont près du cœur.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> donne l’ordre de mission en trois phrases. Cap
          sur Masser. Trouver la Clé du Treillis, ce Pylône d’Aetherius que cherchaient les Mananautes. S’en servir avant que
          le Numidium n’atteigne une ville de plus. Embarquent Irius s’il a survécu, Helvion, Silene, la magistère{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, et l’envoyé redoran{' '} <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> s’il s’est rallié. Calara et Silene sont du voyage même sans accord avec les PJ : Serena ne laisse pas partir le navire sans mages. Si la sergente{' '}
          <Pnj slug="sergeant-dalia-cassia">Dalia Cassia</Pnj> est toujours en vie, elle garde la porte du bastion jusqu’au
          bout.
        </p>
        <ul>
          <li>
            <strong>Lucan pris :</strong> les PJ savent que Vaelion Sul viendra. Ils pourront préparer la salle au
            scénario 14.
          </li>
          <li>
            <strong>Lucan jamais découvert :</strong> Helvion comprendra tout au premier choc, trop tard pour réparer.
          </li>
          <li>
            <strong>Larethil en fuite :</strong> elle sera sur Masser, dans la garde de l’archimage. Si elle est morte, un
            soldat prend sa place.
          </li>
          <li>
            <strong>Le Domaine a du verre de garde :</strong> notez-le, l’Oiseau du soleil tirera deux fois au scénario 14.
          </li>
          <li>Reportez la Coque et la liste des PJ inscrits au registre de la bibliothèque.</li> </ul> <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
