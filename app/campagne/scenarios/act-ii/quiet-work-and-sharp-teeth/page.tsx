import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Travail discret, dents longues' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="Situation">
        <p>
          Les PJ savent que le Thalmor vise l’Airain creux. Il leur manque l’emplacement de la borne sept, celle d’où se
          mesure le chemin jusqu’au puits d’admission. Le contact propose trois travaux. Chacun peut leur donner cet
          emplacement, chacun leur coûte des jours, et l’expédition se prépare pendant ce temps.
        </p>
      </BookSection>

      <ALire>
        <p>
          Trois bouts de papier sont posés devant vous, chacun sous un verre. Le premier parle d’un hameau
          pillé la nuit, le deuxième d’une auberge où les bourses s’envolent, le dernier d’une caravane. Votre
          contact garde la main à plat sur la table. « Rien
          de tout ça n’est arrivé jusqu’à la garde. J’aimerais que ça continue. »
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            <strong>L’Attention</strong> garde sa valeur et ses règles du scénario précédent.
          </li>
          <li>
            <strong>Un ou deux travaux suffisent.</strong> Le premier
            travail terminé donne l’emplacement de la borne ; le second rapporte de l’argent, un allié et un avantage.
          </li>
          <li>
            <strong>Le contact</strong> est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> à
            Haltevoie,{' '}
            <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> à Sentinelle. S’il a été livré à Syllandil,{' '}
            <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> prend sa place, en plus chère.
          </li>
        </ul>
        <Replique de="Celinne ou Salim">
          « Je peux vous asseoir à côté de gens qui savent. Mais personne ne risque sa peau pour des inconnus qui
          amènent la garde. Réglez ça sans bruit et je vous ouvre la porte suivante. »
        </Replique>
      </BookSection>

      <RuleBox title="L’Avance" label="Règle">
        <p>
          L’expédition part dans huit jours, mais ses éclaireurs la précèdent. Les PJ ont 4 jours d’Avance sur
          eux. La Récolte de nuit en coûte 2, l’auberge 1, la caravane 2. Une
          journée de repos ou de détour en coûte 1.
        </p>
        <ul>
          <li>
            <strong>Avance de 2 ou plus :</strong> les PJ arrivent les premiers à la ruine et peuvent préparer leur
            sortie.
          </li>
          <li>
            <strong>Avance de 1 :</strong> ils voient des feux de camp dans la vallée en arrivant.
          </li>
          <li>
            <strong>Avance de 0 ou moins :</strong> des éclaireurs les ont précédés. Des cordes fraîches pendent déjà
            près de l’entrée.
          </li>
        </ul>
      </RuleBox>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Val-aux-Gerbes,</strong> le hameau. À Haltevoie, blé trempé et chemins de boue : les traces se lisent
            bien. À Sentinelle, orge basse et canaux d’irrigation : on rampe mal, mais on peut inonder une parcelle.
          </li>
          <li>
            <strong>La Lanterne sourde,</strong> l’auberge. Un verre plein attend chaque matin sur la table près de la
            porte de derrière.
          </li>
          <li>
            <strong>Le col.</strong> À Haltevoie, brouillard et bruyère : on entend l’ennemi avant de le voir. À
            Sentinelle, pierre nue et vent sec : on le voit de loin, et il voit la caravane aussi.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Travail A : la Récolte de nuit">
        <p>
          Le hameau est visité chaque nuit depuis une semaine. Un couple, les Orsel, a été retrouvé mort dans son lit,
          le cou et les poignets marqués. On parle de draugr. La garde parle de bandits et n’envoie personne.
        </p>
        <Replique de={<Pnj slug="elder-mira-tilsen">Mira Tilsen, doyenne</Pnj>}>
          « On a demandé une fois à la ville. On leur faisait perdre leur temps. Alors on a fait la quête entre nous, et
          voilà ce qu’il y a dedans. »
        </Replique>

        <BookHeading>De jour : ce qui manque</BookHeading>
        <p>
          Les pillards ont laissé le grain. Ils ont pris de la corde, de l’huile, des clous et deux poulies : de quoi
          descendre dans un puits. Les tiges cassées forment un trajet droit, et le cadenas de la grange a été ouvert
          proprement. Ils ont aussi retourné le plancher des Orsel, et Mira ne comprend pas pourquoi.
        </p>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj>, le voisin, connaît la raison et n’ose pas la dire. Les pillards
          se sont trompés de maison. Il garde sous sa mangeoire un coffret de fragments dwemers trouvé dans un ravin, et
          les Orsel sont morts pour ça.
        </p>
        <Replique de="Odran Sel">
          « C’était de la ferraille. Du métal qui rouille pas comme il faut. Je l’ai gardé parce que ça avait l’air plus
          vieux que tout ce qu’il y a ici. »
        </Replique>

        <BookHeading>De nuit : la visite</BookHeading>
        <p>
          <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj> arrive avec quatre hommes, les visages gris de cendre. La rumeur
          des draugr, c’est lui : elle garde les gens chez eux. Il avait interdit de tuer. L’un des siens, Skerr, a
          étranglé les Orsel quand ils se sont réveillés, et Ronvek ne l’a pas encore digéré.
        </p>
        <ul>
          <li>
            <strong>Tendre une embuscade.</strong> Toit, grange ou champ : chacun se poste où il veut. Une
            réussite en Furtivité DD 12 donne +1d6 dégâts à la première attaque. Ronvek sonne la retraite
            dès que deux
            hommes tombent.
          </li>
          <li>
            <strong>Parler à Ronvek</strong> (Discours DD 13, +2 si on nomme Skerr). Il livre l’assassin et l’emplacement
            du rendez-vous contre un départ libre. Le hameau voudra pendre Skerr sur-le-champ, et Mira laissera les PJ
            trancher.
          </li>
          <li>
            <strong>Donner le coffret et suivre les pillards</strong> (Furtivité DD 12). Personne ne se bat.
            Les PJ voient un acheteur en gris, commis de Vaelor, payer sous la borne sept et repartir vers
            la ville. Le hameau est sauvé, et le Thalmor a ses fragments.
          </li>
        </ul>
        <p>
          <strong>La piste :</strong> le rendez-vous de Ronvek est la borne sept. Son billet, scellé d’une cire aux trois
          plumes, montre le vieux chemin et les mots « puits d’admission ». Au dos, quelqu’un a copié sans comprendre :
          « Tablette. Vaisseau éthernautique. »
        </p>
        <p>
          <strong>Le gain :</strong> si les PJ gardent le coffret, une tige d’airain donne +2 à un seul test sur un
          mécanisme dans la ruine. Odran le cède si les PJ taisent la vérité sur les Orsel. Libre à eux de la
          dire quand même à Mira.
        </p>
      </BookSection>

      <BookSection title="Travail B : la taverne qui n’oublie pas">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj> perd ses clients. Des bourses disparaissent sans qu’une
          ceinture bouge, une porte verrouillée s’ouvre la nuit, et un habitué jure avoir vu un homme qui n’était pas
          dans la salle. Il offre une chambre, le couvert et cinquante septims, sans garde ni questions.
        </p>

        <BookHeading>La soirée</BookHeading>
        <p>
          Trois faits se recoupent : les témoins décrivent chaque
          fois un voleur différent, un verre commandé près de la porte de derrière n’est jamais bu, et les bourses
          volées appartenaient toutes à des voyageurs récents. Le voleur cherche des cachets et des papiers.
        </p>
        <ul>
          <li>
            <strong>Fouiller la porte</strong> (Perception ou Crochetage DD 12). Un loquet est caché dans le montant.
            Derrière, une soupente avec une couverture et une page de catalogue frottée au fusain.
          </li>
          <li>
            <strong>Tendre un appât.</strong> Un PJ laisse voir un pli scellé et parle trop fort d’Ammar. La voleuse
            vient à lui, avec +2 pour la repérer. L’Attention monte de 1, car elle n’est pas seule à écouter.
          </li>
          <li>
            <strong>Avoir lu la liste de paiements</strong> au scénario 4 donne +2 à toute l’enquête : les trois dates
            sont celles des vols.
          </li>
        </ul>

        <BookHeading>Kesta Rook</BookHeading>
        <p>
          <Pnj slug="thief-kesta-rook">Kesta</Pnj> porte une broche d’Illusion fournie par Syllandil, qui brouille le
          souvenir de son visage. Acculée, elle file par les toits (Athlétisme DD 14), ou elle parle si on lui laisse une
          issue.
        </p>
        <Replique de="Kesta Rook">
          « Je volais pas pour m’amuser, je remboursais. Vous avez déjà dit non à des gens qui portent des gants
          propres ? »
        </Replique>
        <ul>
          <li>
            <strong>La livrer à la garde.</strong> Attention +2 : elle parle en cellule. Bren paie la moitié
            et ne loge plus les PJ.
          </li>
          <li>
            <strong>La cacher.</strong> Attention +1 : Syllandil cherche son oreille. Elle donne la page, garde sa
            broche et devra un service aux PJ. Il faut un abri : Maren accepte, Nahla fait payer.
          </li>
          <li>
            <strong>La retourner</strong> (Discours DD 13). Réussite : elle décrit d’autres voyageurs, Attention -2.
            Échec de 1 à 4 points : même effet, mais Syllandil comprendra d’ici une semaine et elle le sait. Au-delà, elle
            s’enfuit en laissant la page.
          </li>
        </ul>
        <p>
          <strong>La piste :</strong> la page de catalogue. Une entrée est cerclée : « Tablette, dite du vaisseau
          éthernautique. Provenance : puits d’admission, une demi-journée au nord de la borne sept, vieux chemin des
          mines. »
        </p>
      </BookSection>

      <BookSection title="Travail C : la caravane du col">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> doit passer un col que plus personne ne prend. Il
          paie correctement et ne demande rien sur le passé des PJ. À Haltevoie, il arrive de Sentinelle par la mer, avec des chariots loués. Si les PJ l’ont perdu à l’acte I, sa nièce Zahrasha tient
          les rênes.
        </p>
        <Replique de="Ra’zzir">
          « L’argent, c’est de l’argent. La discrétion, c’est ce qui garde une caravane en vie. »
        </Replique>

        <BookHeading>L’éboulement</BookHeading>
        <p>
          La route est coupée par des rochers qui portent des marques de pioche. Cinq personnes attendent au-dessus. À
          Haltevoie, ce sont des Crevassais de la montagne ; à Sentinelle, des bergers d’une famille de la faction des
          Couronnes, qui garde ce col depuis toujours. Leur meneuse, Ysolde ou Hajar selon la ville, ne veut pas la
          marchandise. Des étrangers bien habillés cherchent à rouvrir la vieille ruine. Ils ont engagé trois
          des siens comme guides, et
          aucun n’est revenu. Depuis, elle ferme la route.
        </p>

        <BookHeading>La caisse</BookHeading>
        <p>
          Dans le troisième chariot, une caisse sonne faux. Sous les épices, des pièces dwemers emballées dans de la
          laine, au cachet des trois plumes, à destination du chantier d’Alinor. Ra’zzir s’en doutait. Il n’a
          pas posé la question.
        </p>
        <ul>
          <li>
            <strong>Donner la caisse à la meneuse.</strong> Elle ouvre le col et montre la borne sept.
            Ra’zzir perd un gros client et ne paie pas les PJ. Attention +1.
          </li>
          <li>
            <strong>Négocier sans la caisse</strong> (Discours DD 13). Il faut promettre de chercher les trois guides dans la ruine et de revenir dire ce qu’ils sont devenus. Elle attend une réponse, même mauvaise. Si le test échoue de plus de 4 points, elle garde un chariot en gage jusqu’à cette réponse et laisse passer le reste.
          </li>
          <li>
            <strong>Livrer la caisse en se taisant.</strong> Paie entière, Attention -1 : les PJ passent
            pour des employés du Thalmor. Le chantier reçoit ses pièces.
          </li>
          <li>
            <strong>Forcer ou contourner.</strong> Cinq combattants dans les rochers, ou un sentier de chèvres (test de
            groupe, Survie DD 12, un chariot perdu si on échoue).
          </li>
        </ul>
        <p>
          <strong>La piste :</strong> l’étiquette d’expédition de la caisse porte le vieux chemin, la borne sept et le
          « puits d’admission » comme point de collecte. Si les PJ n’ont pas ouvert la caisse, Ra’zzir leur
          glisse l’étiquette au moment de payer.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Lire les traces du hameau',
            competence: 'Survie ou Perception',
            dd: 11,
            reussite: 'Cinq hommes, un trajet, et la prochaine maison visée : celle d’Odran.',
            echec: 'Les PJ savent qu’ils reviendront, pas où. Ronvek agit avant eux cette nuit.'
          },
          {
            situation: 'Faire avouer Odran',
            competence: 'Discours',
            dd: 12,
            reussite: 'Il montre le coffret et le ravin où il l’a trouvé.',
            echec: 'Il se ferme et tente de déplacer le coffret seul, à la nuit tombée.'
          },
          {
            situation: 'Repérer la voleuse dans la salle',
            competence: 'Perception',
            dd: 13,
            reussite: 'Tout le monde évite une chaise que personne ne pense à regarder.',
            echec: 'On la repère quand elle a déjà la main dans un sac. Un PJ y perd un objet ou un feuillet jusqu’à sa capture.'
          },
          {
            situation: 'Comprendre à quoi servent les pièces',
            competence: 'Savoir (Dwemers)',
            dd: 13,
            reussite: 'Ce sont des articulations. Celui à qui elles sont destinées aurait la taille d’une tour.',
            echec: 'Une pièce se met à bourdonner dans la main du PJ. Les bêtes prennent peur, et on l’entend de loin.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Ronvek',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Travail A. Se replie quand deux hommes sont tombés, et se rend si on lui coupe la route.'
          },
          {
            nom: 'Pillard',
            nombre: '4, dont Skerr',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Travail A. Fuit à la moitié de sa Santé, sauf Skerr, qui a trop à perdre.'
          },
          {
            nom: 'Gens du col',
            nombre: '4',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Travail C. Du couvert et la hauteur. Arrêtent au premier mort, d’un côté ou de l’autre.'
          },
          {
            nom: 'La meneuse du col',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Travail C. À l’arc.'
          },
          {
            nom: 'Soldat du Thalmor en civil',
            nombre: '3',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Seulement si l’Attention atteint 6 : ils viennent de nuit reprendre le dossier, et rien d’autre.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Dernière rencontre avec le contact, borne sept en main. Celinne remet la traduction d’une notice dwemer : +2 à
          un seul test de Savoir dans la ruine. Salim fournit deux mules, des cordes et des vivres : aucun test pour le
          voyage. Tous deux recommandent une guide,{' '}
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>.
        </p>
        <Replique de="Celinne ou Salim">
          « En ville, vous ne trouverez que la forme du mensonge. Pour la suite, il faut aller là où personne n’habite. »
        </Replique>
        <p>Terminez par un signe que la ville les a remarqués, selon l’Attention.</p>
        <ul>
          <li>
            <strong>De 0 à 2 :</strong> Pip leur souhaite bonne route et refuse sa pièce. Quelqu’un l’a déjà payé pour
            savoir par quelle porte ils sortaient. Il a menti.
          </li>
          <li>
            <strong>De 3 à 5 :</strong> le même visage dans deux rues différentes. Le temps de se retourner, il n’y a
            plus personne.
          </li>
          <li>
            <strong>À 6 :</strong> trois soldats en civil forcent leur chambre la dernière nuit. S’ils prennent le
            dossier, la piste de la borne suffit pour continuer, et l’expédition gagne un jour : Avance -1.
          </li>
        </ul>
        <p>
          <strong>À reporter sur votre feuille :</strong> l’Avance finale, le coffret d’Odran, le sort de
          Kesta, la promesse faite aux gens du col. Chaque PJ gagne +1 dans une compétence utilisée avec
          enjeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
