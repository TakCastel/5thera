import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'La Ville de papier et de couteaux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/city-of-paper-and-quiet-knives">
      <BookSection title="Situation">
        <p>
          Les PJ arrivent dans une grande ville pour y trouver un contact capable d’expliquer le dossier. Le
          Thalmor est déjà en ville : il réserve des archives, achète
          des ferrailles dwemers et note qui pose des questions. Les PJ doivent apprendre ce qu’il prépare avant que
          leur propre description n’arrive sur son bureau.
        </p>
      </BookSection>

      <ALire>
        <p>
          La file avance d’un pas, puis s’arrête. Devant vous, un commis remplit un registre sans lever les yeux, et
          chaque voyageur baisse la voix au moment de donner son nom. C’est bientôt votre tour, et l’un de
          vous porte encore une cuirasse gravée aux initiales
          d’un autre.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            <strong>La ville.</strong> Haltevoie ou Sentinelle, au choix des joueurs à la fin de l’acte I.
            Lisez l’encadré qui correspond.
          </li>
          <li>
            <strong>Le nom du contact.</strong> <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> l’a donné. S’il est mort
            ou pris, il vient de <Pnj slug="srifa">S’rifa</Pnj> ou de <Pnj slug="riven-sloane">Riven Sloane</Pnj>, qui
            ont reconnu le cachet : trois plumes autour d’un œil. La taille d’os d’Ammar donne +2 au premier
            test de Discours face au contact.
          </li>
          <li>
            <strong>Le dossier.</strong> Trois feuillets : (a) des achats de pièces dwemers pour un chantier sur la côte
            d’Alinor, (b) la localisation d’une ruine, l’Airain creux, (c) un ordre signé de l’archimage Vaelion Sul. Si
            les PJ l’ont perdu, il leur reste le (b), volé par S’rifa.
          </li>
        </ul>
      </BookSection>

      <RuleBox title="La jauge d’Attention" label="Règle">
        <p>
          Elle part de 0, ou de 1 si un éclaireur a rapporté le signalement des PJ au scénario 3. Ajoutez 1
          s’ils entrent en ville avec de l’équipement de la Légion visible. En ville, tout test raté
          l’augmente de 1, prix compris. Elle continue au scénario suivant.
        </p>
        <ul>
          <li>
            <strong>À 3 :</strong> le Thalmor possède une description. Le contact change de lieu de rendez-vous et une
            chambre promise « n’est plus libre ».
          </li>
          <li>
            <strong>À 6 :</strong> il passe à l’action. Jouez « La correction », plus bas, puis redescendez à 3.
          </li>
          <li>
            <strong>Pour la baisser de 1 :</strong> changer de tenue et d’auberge, faire « corriger » un
            registre, ou rester caché une journée. Chaque moyen sert une fois.
          </li>
        </ul>
      </RuleBox>

      <RuleBox title="Haltevoie : le Thalmor a des papiers en règle" label="Au choix">
        <p>
          Hauteroche appartient à l’Empire, et le Traité de l’Or Blanc y donne aux justiciers le droit d’enquêter sur le
          culte de Talos. La garde les aide en serrant les dents.
        </p>
        <ul>
          <li>
            <strong>Contact :</strong> <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste. Elle
            compare le feuillet (a) à ses registres : toutes les ventes ont été annulées le même jour, de la même main.
          </li>
          <li>
            <strong>Signe discret :</strong> le scribe <Pnj slug="scribe-pellan-wyr">Pellan Wyr</Pnj> peste contre neuf
            rayons « réservés » en une nuit.
          </li>
          <li>
            <strong>Ce qui marche :</strong> un titre, un tampon, une lettre. Un faux papier crédible donne +2 en
            Discours. Un faux papier découvert coûte 2 d’Attention au lieu de 1.
          </li>
          <li>
            <strong>Danger :</strong> tout laisse une trace. Crier au Thalmor en pleine rue fait arrêter celui qui crie.
          </li>
        </ul>
      </RuleBox>

      <RuleBox title="Sentinelle : le Thalmor se cache" label="Au choix">
        <p>
          Lenclume a chassé le Domaine par les armes après la Grande Guerre, sans l’aide de l’Empire. Aucun justicier n’a
          le droit d’être ici. Les agents se font passer pour des savants et des acheteurs d’antiquités, et ils paient
          bien.
        </p>
        <ul>
          <li>
            <strong>Contact :</strong> <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier en caravanes. Il
            reconnaît sur le feuillet (a) des numéros de caisses : elles sont passées par son quai, déclarées comme
            chaudrons.
          </li>
          <li>
            <strong>Signe discret :</strong> des « inspecteurs étrangers » paient la ferraille dwemer au poids de
            l’argent, puis reviennent voir ceux qui ont refusé.
          </li>
          <li>
            <strong>Ce qui marche :</strong> l’argent et les services rendus. Un pot-de-vin donne +2 en Discours, mais à
            chaque seuil d’Attention, la personne payée revend l’information.
          </li>
          <li>
            <strong>Danger :</strong> dénoncer un agent en public rassemble une foule en colère. Il doit fuir, et les
            siens passent aux couteaux la nuit suivante. Attention +2.
          </li>
        </ul>
      </RuleBox>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La porte.</strong> Le registre du commis reste ouvert sur la page des entrées de la veille.
          </li>
          <li>
            <strong>Le marché.</strong> Chez Lysa Venn, un rideau cache une seconde sortie, payante.
          </li>
          <li>
            <strong>Le dispensaire de Mara.</strong> On y dort sans donner de nom, à condition de porter des seaux.
          </li>
          <li>
            <strong>La librairie de Nahla.</strong> Du feutre étouffe la clochette : on n’entend pas entrer les clients.
          </li>
          <li>
            <strong>La Lanterne sourde.</strong> L’auberge de Bren Kastor. Sa porte de derrière est
            verrouillée la nuit, et des pas mouillés en partent au matin.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Un nom pour le registre</BookHeading>
        <p>
          Le commis <Pnj slug="gate-clerk-oren-hale">Oren Hale</Pnj> veut une ligne propre : un nom, un métier, une
          raison. Tout convient si chacun raconte la même chose. Les PJ peuvent mentir avec soin, ou payer
          Oren pour qu’il écrive ce qu’ils dictent. S’ils paient, il garde une
          copie de la vraie page. Elle est à vendre, y compris aux PJ.
        </p>
        <Replique de="Oren Hale">
          « Nom. Métier. Motif. Si vous hésitez, j’en déduis que vous cherchez le mensonge le moins cher. »
        </Replique>

        <BookHeading>2. Le marché et le prix de l’argent</BookHeading>
        <p>
          <Pnj slug="fence-lysa-venn">Lysa Venn</Pnj> rachète tout à moitié prix, tout de
          suite, et retient les visages : à 3 d’Attention, c’est elle qui a vendu la description. Un marchand honnête
          paie le juste prix contre un reçu signé, donc une trace (Attention +1).{' '}
          <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> soigne les Blessures sans test, une par nuit. Elle
          prévient les PJ qu’un visiteur courtois l’interroge sur ses patients.
        </p>

        <BookHeading>3. Un message qui marche</BookHeading>
        <p>
          On ne frappe pas chez le contact. <Pnj slug="tavern-runner-pip">Pip</Pnj>, coursier de l’auberge, porte les
          messages jusqu’à <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, qui décide qui passe. Elle
          demande un service : récupérer un relevé de mines emprunté par{' '}
          <Pnj slug="apprentice-sera-linne">Sera Linne</Pnj>, l’apprentie du traducteur Théodric Marelle.
        </p>
        <Replique de="Pip">
          « Un nom, ça se crie pas. Vous payez quelqu’un pour le porter. Moi, par exemple. »
        </Replique>
        <p>
          Les PJ trouvent Sera au coin de sa rue, le relevé serré contre elle. Un homme aux gants propres la
          suit depuis ce matin.
        </p>
        <ul>
          <li>
            <strong>L’escorter jusqu’au dispensaire</strong> (test de groupe, Furtivité DD 12). Elle rend le relevé et
            montre l’endroit où son maître doit se rendre demain soir : +2 au premier test de la scène 5.
          </li>
          <li>
            <strong>Prendre le relevé et partir.</strong> Aucun risque. Le lendemain, Sera a
            disparu et Marelle fera tout ce qu’on lui demande.
          </li>
        </ul>

        <BookHeading>4. Le contact</BookHeading>
        <p>
          Il reçoit les PJ debout et regarde le cachet avant leurs visages. Il l’a déjà vu, sur l’ordre de réserver les
          rayons (Haltevoie) ou sur le bail d’un entrepôt (Sentinelle).
        </p>
        <Replique de="Celinne ou Salim">
          « Les gens courageux vont ailleurs. Vous, vous n’avez plus le choix, et ça peut me servir. Si vous savez vous
          taire. »
        </Replique>
        <p>
          Il explique ce qu’il a sous les yeux. Le feuillet (a) énumère des rotules, des conduits et des joints larges
          comme des roues de chariot : avec ça, quelqu’un construit une machine énorme. Le (b) place l’Airain creux en
          montagne, à trois jours de marche, d’après une borne dont il ne donne que le numéro, sept. Personne en ville
          ne sait où elle se dresse. Le (c) porte la signature d’un archimage que même le Thalmor évite de
          nommer. Si un feuillet manque, le contact comble le trou après la réunion.
        </p>
        <p>
          Puis il pose sa condition. Celinne veut recopier le dossier : il survivra à un vol, au risque qu’on
          trouve la copie. Salim propose de le cacher dans un chargement de sel : une fouille des PJ ne
          donnera rien, et Salim tient un gage. S’ils refusent, le contact n’enverra personne à leur secours.
        </p>

        <BookHeading>5. La réunion</BookHeading>
        <p>
          Elle a lieu le lendemain, une heure après le coucher du soleil. Quatre personnes :{' '}
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>, qui dirige ; <Pnj slug="agent-vaelor">Vaelor</Pnj>, qui se
          tient près de la porte ; le traducteur Marelle, en sueur ; et un capitaine mercenaire impérial, foulard au cou,
          chevalière au doigt. Les PJ le reverront : c’est{' '}
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Deux soldats en manteau civil gardent la rue.
        </p>
        <ul>
          <li>
            <strong>À Haltevoie :</strong> chez Marelle, au troisième étage, rue des Relieurs. On approche par
            l’escalier de service, dont la sixième marche craque, par le balcon d’en face, ou par le conduit de cheminée
            du grenier.
          </li>
          <li>
            <strong>À Sentinelle :</strong> au bureau du quai, dans l’entrepôt des Trois Jarres. On approche parmi les
            porteurs de nuit, par la trappe du monte-charge, ou par la tour à vent du toit, qui descend l’air et les
            voix.
          </li>
        </ul>
        <p>
          <strong>Ce que les PJ entendent quoi qu’il arrive :</strong> « Le chantier d’Alinor attend ses pièces.
          L’expédition les trouvera. » Trois tests, décrits dans « En jeu », donnent chacun une information de
          plus. Chaque PJ n’en tente qu’un, et le groupe peut s’arrêter après chaque essai.
        </p>
        <ol>
          <li>
            <strong>L’échéance.</strong> Syllandil envoie l’expédition vers l’Airain creux dans huit jours.
          </li>
          <li>
            <strong>L’entrée.</strong> Marelle traduit : la grande porte de la ruine est condamnée, il faut passer par le
            « puits d’admission ».
          </li>
          <li>
            <strong>L’oreille.</strong> Une liste de paiements est posée sur la table. Quelqu’un, à la Lanterne sourde,
            vend la description des voyageurs.
          </li>
        </ol>
        <Replique de="Syllandil, à Marelle">
          « Prenez votre temps, maître. L’archimage n’est pressé que de réussir. »
        </Replique>

        <BookHeading>6. La sortie</BookHeading>
        <p>Regardez la jauge à la fin de la réunion.</p>
        <ul>
          <li>
            <strong>De 0 à 2 :</strong> personne n’a rien vu. Les PJ peuvent suivre un participant. Marelle,
            seul sur le chemin du retour, les supplie de mettre Sera à l’abri et promet une traduction en
            échange.
          </li>
          <li>
            <strong>De 3 à 5 :</strong> une chaise racle le plancher, puis la voix de Vaelor : « Là. » Fuite courte, test
            de groupe en Athlétisme ou Furtivité DD 12. En cas d’échec, choisissez avec les joueurs ce qu’ils laissent
            derrière eux : un sac, ou un visage bien vu (Attention +1).
          </li>
          <li>
            <strong>À 6 :</strong> passez à la scène suivante.
          </li>
        </ul>
        <Replique de="Vaelor">
          « S’ils l’ont, on peut les suivre. Si on peut les suivre, on peut le reprendre. »
        </Replique>

        <BookHeading>7. La correction (si les PJ sont pris)</BookHeading>
        <p>
          On leur prend les poignets, on referme la porte derrière eux, et personne n’a haussé le ton. À
          Haltevoie, une salle d’audience, avec greffier et convocation tamponnée. À Sentinelle, la cale d’un
          bateau qui part à la marée.
        </p>
        <Replique de="Syllandil">
          « Vous vous méprenez, je n’accuse personne. Il y a une erreur dans nos comptes, et vous allez m’aider à la
          corriger. »
        </Replique>
        <p>Il pose une seule question : qui d’autre a lu ? Chaque réponse permet de sortir.</p>
        <ul>
          <li>
            <strong>Mentir</strong> (Discours DD 15). Réussite : il les relâche et suit une fausse piste. Échec : il les
            relâche aussi, avec Vaelor derrière eux.
          </li>
          <li>
            <strong>Céder un feuillet.</strong> Il tient parole. Il sait désormais ce que contenaient les deux autres.
          </li>
          <li>
            <strong>Donner un nom.</strong> La personne nommée est « visitée » dans la nuit. Si c’est le contact, il ne
            s’en sort que si les PJ le préviennent à temps.
          </li>
          <li>
            <strong>Se taire.</strong> Si le contact leur fait confiance, un garde achète un verre et une porte reste
            ouverte. Sinon, il faut forcer le passage : deux soldats dans le couloir.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Passer la porte sans marquer Oren',
            competence: 'Discours',
            dd: 11,
            reussite: 'Il note le mensonge tel quel et appelle le suivant.',
            echec: 'Il les laisse entrer et inscrit « à revoir » en marge.'
          },
          {
            situation: 'Gagner la confiance du contact',
            competence: 'Discours ou Savoir (politique, commerce)',
            dd: 13,
            reussite: 'Il explique tout et donne l’heure de la réunion.',
            echec: 'Il donne l’heure, mais demande un gage : une arme de valeur ou un feuillet.'
          },
          {
            situation: 'Approcher la réunion (l’échéance)',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'Assez près pour entendre Syllandil fixer la date.',
            echec: 'De 1 à 4 points, on entend la date et Vaelor tourne la tête. Au-delà, il faut reculer.'
          },
          {
            situation: 'Suivre la voix du traducteur (l’entrée)',
            competence: 'Perception',
            dd: 12,
            reussite: 'Les mots « puits d’admission » sont nets.',
            echec: 'De 1 à 4 points, on les entend, mais il a fallu se découvrir. Au-delà, il ne reste que « puits ».'
          },
          {
            situation: 'Lire la liste sur la table (l’oreille)',
            competence: 'Illusion DD 15, ou Crochetage par la pièce voisine',
            dd: 13,
            reussite: 'Un nom d’auberge, une somme, trois dates.',
            echec: 'De 1 à 4 points, on lit la ligne et une bougie s’éteint. Au-delà, le loquet claque.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Garde de la ville',
            nombre: '2 à 4',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Fuit à la moitié de sa Santé. À Haltevoie, en blesser un vaut 2 d’Attention.'
          },
          {
            nom: 'Soldat du Thalmor en civil',
            nombre: '2',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Vise celui qui porte le dossier.'
          },
          {
            nom: 'Agent Vaelor',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: '2 attaques. Se retire dès qu’il est touché : il préfère revenir avec un avantage.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Le contact fait le point. Le Thalmor cherche dans une ruine de quoi finir un chantier, et l’expédition part
          dans huit jours, date qu’il finit par obtenir si les PJ l’ont manquée. Il leur faut l’emplacement de
          la borne sept. Le contact connaît des gens qui savent, et il a trois travaux à proposer.
        </p>
        <Replique de="Celinne ou Salim">
          « Vous voulez des réponses, très bien. Elles ne vous nourriront pas, et elles ne vous cacheront pas non plus.
          Rendez service à cette ville, et je vous dirai chez qui frapper. »
        </Replique>
        <p>
          <strong>À reporter sur votre feuille :</strong> la valeur de l’Attention, les feuillets que les PJ possèdent
          encore, qui garde une copie ou un gage, et le sort de Sera. Chaque PJ gagne +1 dans une compétence
          utilisée avec enjeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
