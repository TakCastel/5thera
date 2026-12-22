import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Le Poids des trônes' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="Situation">
        <p>
          Les PJ rapportent de l’Airain creux de quoi construire un vaisseau capable de traverser le Vide. Ils n’ont ni
          chantier, ni argent, ni armée. À la Cité impériale, cinq personnes peuvent leur en fournir et chacune veut une
          part de la découverte. Dans deux jours, le Conseil des Anciens votera à huis clos la saisie de tout ce que les
          PJ transportent. Avant ce vote, il leur faut un protecteur, un lieu sûr et une réponse à la question que
          personne ne pose encore à voix haute : qui commandera ce navire ?
        </p>
        <ALire>
          <p>
            Le pont qui mène à la Cité impériale est noir de monde. Un garde compare vos visages à une feuille pliée en
            quatre, la range dans sa manche et vous laisse passer sans demander vos noms. De l’autre côté de la porte, un
            homme en uniforme impeccable vous attend avec une lettre. Il sait déjà combien vous êtes.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Avant de jouer">
        <p>
          La lettre convoque les PJ pour une affaire de reliques illégales : « Tout refus sera interprété comme un acte
          hostile. » Si leur contact de l’acte II est en vie,{' '}
          <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou{' '}
          <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> les a prévenus : des étrangers offrent des sommes absurdes
          pour des « droits de récupération » dwemers.
        </p>
        <p>
          Comptez les preuves que le groupe possède encore : la tablette, le journal dwemer, le fragment d’éthérium, les
          feuillets du dossier, l’ordre trouvé sur <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>. Chaque
          preuve montrée au bon interlocuteur donne +2 au test de Discours, comme chaque service rendu à l’acte II dont
          il a entendu parler (+4 au maximum). Si la tablette est restée aux mains de Cassian, le journal suffit à ouvrir les portes, sans ce bonus. Si le fragment est perdu, Caeso a le rapport d’un douanier : un officier altmer l’a emporté vers Anvil.
        </p>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>L’antichambre de la légate.</strong> Des chaises trop basses, et un registre des visiteurs que
            n’importe qui peut lire à l’envers.
          </li>
          <li>
            <strong>La salle des Sceaux.</strong> Une table ronde sous la Tour d’Or Blanc. Les gardes attendent dehors :
            ce qui s’y dit n’a pas de témoin.
          </li>
          <li>
            <strong>L’atelier du Synode.</strong> Une cuve de verre épais, entourée de paratonnerres en cuivre.
          </li>
          <li>
            <strong>Le Front de mer.</strong> Le quartier des quais, ses gargotes et ses caves louées à la semaine. On
            peut y cacher un coffre, ou l’y perdre.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Une ville qui tient ses registres</BookHeading>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, l’homme à la lettre, laisse aux PJ une heure pour « déposer
          leurs bagages ». C’est la seule heure sans surveillance officielle. Ils peuvent le suivre tout de suite avec
          leurs preuves, ce qui le met dans de bonnes dispositions (+2 au premier test contre lui). Ils peuvent aussi
          cacher une partie du butin au Front de mer. Une femme aux gants fins les suit alors, et il faut la repérer pour
          que la cachette reste secrète.
        </p>

        <BookHeading>2. L’antichambre</BookHeading>
        <p>
          Caeso reçoit les PJ un par un et pose à chacun les mêmes questions. Où l’avez-vous trouvé ? Qui le sait ? Qui
          vous a suivis ? Prenez vraiment les joueurs à part, une minute chacun. Il se moque des petits secrets et
          cherche les contradictions. Un mensonge concerté passe avec Discours. Un aveu franc sur ce qu’ils ont caché
          gagne son respect, et il glissera plus tard qu’il soupçonne une fuite dans la maison.
        </p>
        <Replique de="Caeso Vibius">
          « Si vous dites vrai, vous venez de poser sur mon bureau le calendrier d’une guerre. Asseyez-vous. Et ne
          touchez à rien. »
        </Replique>

        <BookHeading>3. La table des Sceaux</BookHeading>
        <p>
          La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> veut savoir à quelle distance se trouve
          l’ennemi. Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> veut savoir qui d’autre est
          au courant. Les plans étalés sur la table changent la conversation : le Thalmor construit quelque chose à
          Alinor, et l’Empire n’a rien. Si les PJ possèdent le feuillet des achats, laissez-les remarquer l’anomalie.
          Le Domaine aldmeri a commandé des articulations de laiton trop grandes pour n’importe quel navire.
        </p>
        <p>
          Daro annonce le vote de saisie. Serena obtient deux jours. Le journal contient aussi une mauvaise nouvelle : il
          faut deux sources d’éthérium, une <strong>clé</strong> et un <strong>cœur</strong>. Le fragment de l’Airain
          creux est la clé. Aucun commanditaire ne financera de coque sans savoir où trouver le cœur.
        </p>

        <BookHeading>4. Deux jours, cinq portes</BookHeading>
        <p>
          Le groupe dispose de <strong>quatre demi-journées</strong>. Une visite, une enquête ou une cachette à déplacer
          en coûte une. Il est possible de se séparer, au risque de promettre deux fois la même chose. Serena et Daro
          sont au palais, les trois autres font parvenir une invitation dans l’heure. Chaque accord se négocie avec un
          test de Discours DD 13. Franchir une ligne rouge rompt l’accord, à moins de sacrifier autre chose pour le
          sauver.
        </p>
        <ul>
          <li>
            <strong>
              <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj>, Légion impériale.
            </strong>{' '}
            <em>Demande :</em> un rapport par semaine, remis à Caeso. <em>Offre :</em> des laissez-passer, une escorte et
            un fort abandonné au pied des monts Jerall. <em>Ligne rouge :</em> une copie des plans remise à une puissance
            étrangère.
          </li>
          <li>
            <strong>
              <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, Conseil des Anciens.
            </strong>{' '}
            <em>Demande :</em> la tablette originale (ou, à défaut, le journal) dans un coffre du Conseil. Les PJ en
            gardent un relevé. <em>Offre :</em> de l’or, les archives, l’abandon du
            vote de saisie et un arsenal désaffecté, encore plein de commis.{' '}
            <em>Ligne rouge :</em> le moindre scandale public. Il préférerait enterrer le projet.
          </li>
          <li>
            <strong>
              <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, Synode.
            </strong>{' '}
            <em>Demande :</em> une démonstration de l’éthérium, puis le respect de son protocole sur le chantier.{' '}
            <em>Offre :</em> des artificiers et une tour de garde du Synode, sur une île du lac Rumare.{' '}
            <em>Ligne rouge :</em> un membre du Collège des Murmures dans son atelier.
          </li>
          <li>
            <strong>
              <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, Collège des Murmures.
            </strong>{' '}
            <em>Demande :</em> que les PJ glissent un faux renseignement dans le bureau de Caeso, pour voir où il
            ressort. <em>Offre :</em> de faux papiers, des caches et une ancienne prison taillée dans la falaise du lac.{' '}
            <em>Ligne rouge :</em> son nom sur un papier, quel qu’il soit.
          </li>
          <li>
            <strong>
              <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, maison Redoran.
            </strong>{' '}
            <em>Demande :</em> une copie complète du journal dwemer. <em>Offre :</em> des spécialistes, des passeurs et
            un comptoir fortifié près de Cheydinhal. <em>Ligne rouge :</em> une copie falsifiée. Il fera vérifier chaque
            page.
          </li>
        </ul>
        <Replique de="Vedran Relas">
          « On ne commande pas quarante genoux de laiton pour un bateau. Nous avons vécu parmi les os des Dwemers. Je sais
          reconnaître un squelette, même en pièces détachées. »
        </Replique>
        <p>
          Les demandes se heurtent : Vedran veut ce que Serena interdit, Calara et Silene se détestent. Les PJ peuvent
          choisir un camp, tromper l’un pour servir l’autre, ou réunir deux rivaux dans la même pièce et leur arracher un
          compromis. Vedran connaît aussi une rumeur : près de Rimmen, une patrouille aurait vu un bras de métal dépasser
          de la brume, plus haut qu’un clocher. Au matin, il n’y avait aucune trace.
        </p>

        <BookHeading>5. La cuve de verre</BookHeading>
        <p>
          Si Calara obtient sa démonstration, le fragment est plongé dans la cuve et soumis à un sort d’Altération. Si les PJ n’ont plus le fragment, elle travaille sur un grain d’éthérium du Synode, et la scène se joue de la même façon. Le métal se met à chanter, les ombres pointent vers la pierre. Un PJ doit tenir la note pendant que la magistère
          mesure. On peut aussi saboter l’essai pour cacher la vraie puissance du fragment. Calara signe alors sans
          insister, mais elle prévoira des protections trop faibles et s’en souviendra.
        </p>

        <BookHeading>6. La fuite</BookHeading>
        <p>
          Le faux renseignement de Silene, ou une demi-journée d’enquête avec Caeso, mène au greffier Tullus Adrio. Il
          vend la liste des visiteurs pour payer les remèdes de son fils. Son acheteur est un Impérial courtois, aux
          poignets toujours propres, qui corrige les documents en les lui rendant. Tullus ignore son nom. Livrer le
          greffier satisfait Serena et réduit cette piste au silence. Le retourner permet de nourrir l’ennemi de
          mensonges, contre la promesse de protéger l’enfant.
        </p>

        <BookHeading>7. Le bastion</BookHeading>
        <p>
          La veille du vote, les PJ choisissent leur commanditaire principal, celui dont ils acceptent le site. Les autres
          accords restent valables si aucune ligne rouge n’est franchie. Quel que soit le lieu, gardez le même plan : un
          mur, une cour, et sous la roche une cale assez vaste pour un navire. C’est le <strong>bastion</strong>.
          Demandez aux joueurs de le baptiser et d’y décrire chacun un détail. Ils y reviendront souvent.
        </p>
        <RuleBox title="S’ils refusent tout le monde" label="Conseil">
          <p>
            Le groupe peut installer un chantier clandestin dans une mine noyée. Personne ne lui donne d’ordres. En
            échange, la saisie est votée, la Légion les recherche mollement, et le vaisseau partira avec une avarie. Un
            seul allié, choisi par les joueurs, vient quand même les aider sans en parler à son camp.
          </p>
        </RuleBox>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Repérer la femme aux gants fins',
            competence: 'Perception',
            dd: 13,
            reussite: 'On peut la semer, ou la suivre jusqu’au bureau où travaille Tullus Adrio.',
            echec: 'La cachette est visitée dans la nuit. Rien ne manque, mais chaque page a été recopiée.'
          },
          {
            situation: 'Tenir la même version devant Caeso',
            competence: 'Discours, test de groupe',
            dd: 12,
            reussite: 'Il ouvre la porte et n’inscrit que ce que les PJ veulent voir inscrit.',
            echec: 'Il a compris ce qu’on lui cache et le dit à Serena, qui exigera deux rapports par semaine.'
          },
          {
            situation: 'Conclure un accord',
            competence: 'Discours (+2 par preuve ou service)',
            dd: 13,
            reussite: 'L’offre est acquise au prix annoncé.',
            echec: 'L’offre tient, avec une clause de plus : un surveillant à demeure, une dette d’honneur ou une date limite.'
          },
          {
            situation: 'Tenir la note de l’éthérium',
            competence: 'Altération ou Sang-froid',
            dd: 14,
            reussite: 'Calara obtient ses mesures et reconnaît publiquement le mérite des PJ.',
            echec: 'La cuve éclate : 1d6 dégâts à chacun, et tout le quartier sait que le Synode étudie de l’éthérium.'
          },
          {
            situation: 'Remettre une copie tronquée à Vedran',
            competence: 'Savoir (Dwemers) ou Illusion',
            dd: 15,
            reussite: 'L’accord tient jusqu’au scénario 10, où il découvre la coupe et réclame réparation.',
            echec: 'Il pose la page manquante sur la table. Seule une vérité gênante peut encore sauver l’accord.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Après le vote, Caeso apporte un extrait de registre. Le mois dernier, les douanes d’Anvil ont saisi une caisse
          contenant « une pierre bleue qui fait sonner le métal autour d’elle ». Elle dort dans l’entrepôt scellé numéro 7.
          Voilà le cœur du vaisseau. Le greffier a vu passer la même page : les PJ ne sont pas seuls à le savoir. Le groupe
          part pour la côte ouest pendant que les travaux commencent.
        </p>
        <ul>
          <li>
            <strong>Avec un commanditaire,</strong> les PJ arrivent à Anvil avec des papiers en règle et une obligation à
            tenir.
          </li>
          <li>
            <strong>Avec plusieurs,</strong> le chantier avance vite. Au scénario 10, tous seront assis à la même table.
          </li>
          <li>
            <strong>Seuls,</strong> ils entrent dans le port sous un faux nom et l’entrepôt leur est fermé.
          </li>
        </ul>
        <p>
          Dernière image : les PJ choisissent une auberge au hasard, le soir même. Sur l’oreiller les attend une
          enveloppe. Une seule phrase, dans un aldmeri parfait, signée{' '} <Pnj slug="agent-vaelor">Vaelor</Pnj>. S’il est mort à l’acte II, son successeur signe du même nom, et ce sera vrai jusqu’à la fin de l’acte.
        </p>
        <Replique de="Le billet">« Nous vous avons vus entrer. »</Replique>
        <p>
          Notez chaque engagement pris ici, tenu ou non : les cinq commanditaires présentent leurs comptes à l’épilogue du scénario 15. Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
