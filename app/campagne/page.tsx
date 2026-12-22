import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'La campagne' }

const RESUMES: Record<ActId, string> = {
  'act-i':
    'Un fort impérial de la frontière, une nuit d’attaque. Les PJ s’évadent avec un dossier que tout le monde cherche et traversent les collines avec une justicière aux trousses.',
  'act-ii':
    'À Haltevoie ou à Sentinelle, ils remontent la piste du dossier jusqu’à une ruine dwemer. Ils en rapportent les plans d’un navire fait pour quitter Nirn, et des mercenaires les attendent dehors.',
  'act-iii':
    'La guerre reprend et couvre le vrai projet du Thalmor : le Numidium marche de nouveau. Les PJ choisissent leurs alliés, construisent l’Espoir de Cyrodiil et partent pour Masser.',
  'act-iv':
    'Sur la lune, un complexe abandonné abrite le Pylône d’Aetherius. L’archimage Vaelion Sul arrive en même temps que les PJ. Il reste à décider ce que l’on sacrifie.'
}

function Lien({ id, children }: { id: string; children: React.ReactNode }) {
  return <Link href={scenarioHref(id)}>{children}</Link>
}

const FIL: readonly { num: number; gain: React.ReactNode }[] = [
  {
    num: 1,
    gain: 'Le dossier scellé et ses trois feuillets : des achats de pièces dwemers pour un chantier près d’Alinor, l’emplacement de l’Airain creux, un ordre signé Vaelion Sul.'
  },
  { num: 2, gain: 'La certitude d’être suivis : Larethil veut le dossier d’abord, Ammar ensuite.' },
  { num: 3, gain: 'Un contact, donné par Ammar, S’rifa ou Riven Sloane : Celinne Fairmont à Haltevoie, ou Salim Jarin à Sentinelle.' },
  { num: 4, gain: 'Deux noms, Vaelor et Syllandil, et la preuve que le Thalmor prépare une expédition.' },
  { num: 5, gain: 'De l’argent, des obligés, et un accès praticable à l’Airain creux.' },
  { num: 6, gain: 'La tablette, le journal de bord et un fragment d’éthérium.' },
  { num: 7, gain: 'Un ordre au cachet des trois plumes, avec la formule de Vaelion : « Le ciel n’attend pas les empires. »' },
  { num: 8, gain: 'Un protecteur, un bastion choisi et baptisé par les PJ, et les premières rumeurs d’un géant d’airain.' },
  { num: 9, gain: 'Une seconde source d’éthérium, et la voix projetée de Vaelion au-dessus du port d’Anvil.' },
  { num: 10, gain: 'La preuve que le Numidium marche, et une réponse possible sur Masser : la Clé du Treillis.' },
  { num: 11, gain: 'Les trois pièces du navire, un saboteur démasqué ou non, et le décollage.' },
  { num: 12, gain: 'La traversée du Vide. L’état de la coque à l’arrivée dépend de tout ce qui précède.' },
  { num: 13, gain: 'L’entrée du complexe, et la moitié du prix à payer, dite par le fantôme d’un Mananaute.' },
  { num: 14, gain: 'Le Pylône éveillé : le Numidium se fige un moment. Vaelion Sul est là en personne.' },
  { num: 15, gain: 'L’autre moitié du prix, puis le choix.' }
]

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-iii"
        eyebrow="Réservé au maître du jeu"
        title="La campagne"
        subtitle="Quatre actes, quinze scénarios, d’une cellule humide à la surface de Masser."
      />
      <p className="gm-note">
        Cette page raconte toute l’intrigue. Joueurs, faites demi-tour : les règles et l’univers sont pour vous.
      </p>

      <BookSection title="L’intrigue en bref">
        <BookHeading>Ce que prépare le Thalmor</BookHeading>
        <p>
          Lors de la Distorsion de l’Ouest, en 3E 417, plusieurs réalités ont coexisté, et chacune a gardé un éclat du
          Numidium, le colosse dwemer qui plie le monde à la volonté de son maître. L’archimage{' '}
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> a fait récolter ces éclats. Il les réunit sur un chantier secret,
          sur la côte d’Alinor. Comme ses morceaux viennent d’histoires différentes, le colosse n’existe que par à-coups, et
          les témoins se contredisent.
        </p>
        <p>
          Pour le stabiliser, il lui faut le <strong>Pylône d’Aetherius</strong>, une machine ancienne cachée sur Masser. Les
          Mananautes l’appelaient la <strong>Clé du Treillis</strong>. Celui qui la tient peut fixer le Numidium dans le
          monde, ou l’en arracher.
        </p>
        <BookHeading>Ce que vivent les personnages</BookHeading>
        <p>
          Les PJ sont enfermés dans un fort où l’Empire détient en secret <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, un
          dissident qui a volé un dossier au Thalmor. La justicière <Pnj slug="justiciar-larethil">Larethil</Pnj> attaque pour
          récupérer le dossier. Ils s’évadent avec, et l’enquête les mène à l’Airain creux, un atelier dwemer où ils trouvent
          les plans d’un navire capable de traverser le Vide.
        </p>
        <p>
          À la Cité impériale, ces plans font d’eux des gens à protéger, ou à acheter. Le Domaine relance la guerre pour
          couvrir l’assemblage du colosse, qui se met en marche. L’érudit{' '}
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> comprend que la seule riposte se trouve sur Masser. Les PJ
          réunissent les pièces de l’<strong>Espoir de Cyrodiil</strong>, démasquent un saboteur s’ils sont attentifs, et
          décollent avant la nouvelle lune.
        </p>
        <BookHeading>Comment cela finit</BookHeading>
        <p>
          Dans le complexe lunaire, ils éveillent le Pylône malgré Vaelion Sul. Le Numidium se fige, pour un temps. Il faut
          alors choisir :
        </p>
        <ul>
          <li>
            <strong>Détruire le Pylône.</strong> Le colosse tombe. Les lunes se dérèglent et la magie recule sur Nirn pour des
            années.
          </li>
          <li>
            <strong>Le reconfigurer.</strong> Le colosse est défait proprement, mais quelqu’un, PJ ou allié, reste sur Masser
            pour tenir la machine.
          </li>
        </ul>
        <p>
          Les joueurs connaissent les deux prix avant de décider. Le fantôme du scénario 13 en donne une moitié, Irius ou{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> l’autre au scénario 15.
        </p>
        <Replique de="Vaelion Sul, sur un ordre ou de vive voix">« Le ciel n’attend pas les empires. »</Replique>
      </BookSection>

      <BookSection title="Les quatre actes">
        {ACTS.map((act) => (
          <div key={act.id}>
            <BookHeading>
              <Link href={scenarioHref(act.id)}>
                Acte {act.roman}. {act.title}
              </Link>
            </BookHeading>
            <p>{RESUMES[act.id]}</p>
            <ul>
              {SCENARIOS.filter((s) => s.act === act.id).map((s) => (
                <li key={s.id}>
                  <Lien id={s.id}>
                    {s.num}. {s.title}
                  </Lien>{' '}
                  ({s.duree})
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          Comptez de 55 à 60 heures de jeu en tout, soit une quinzaine de séances de quatre heures. Les actes I et II forment
          une campagne courte qui se tient toute seule : la fin du scénario 7 peut servir de conclusion, avec les plans mis en
          lieu sûr.
        </p>
      </BookSection>

      <BookSection title="Le fil rouge">
        <p>Voici ce que chaque scénario doit laisser entre les mains des PJ. Le reste peut changer.</p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scénario</th>
                <th>Ce qu’on en emporte</th>
              </tr>
            </thead>
            <tbody>
              {FIL.map((f) => {
                const s = SCENARIOS.find((x) => x.num === f.num)!
                return (
                  <tr key={f.num}>
                    <td>
                      <Lien id={s.id}>
                        {s.num}. {s.title}
                      </Lien>
                    </td>
                    <td>{f.gain}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p>
          Le signe qui relie tout est le cachet du Thalmor pour cette opération : <strong>trois plumes autour d’un œil</strong>.
          Montrez-le tôt, dessinez-le si vous pouvez, et laissez les joueurs le reconnaître eux-mêmes.
        </p>

        <RuleBox label="Conseil" title="Si le fil casse">
          <ul>
            <li>
              <strong>Ils ont laissé le dossier.</strong> <Pnj slug="srifa">S’rifa</Pnj> a volé un feuillet, celui qui situe
              l’Airain creux. Elle l’échange contre un service.
            </li>
            <li>
              <strong>Ammar est mort ou prisonnier.</strong> S’rifa ou <Pnj slug="riven-sloane">Riven Sloane</Pnj> reconnaît le
              cachet et donne le contact.
            </li>
            <li>
              <strong>On leur a pris la tablette.</strong> <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> doit la
              remettre à un relais avant l’aube. Ils ont une nuit pour la reprendre. Sinon, le journal de bord suffit pour continuer. </li> <li> <strong>On leur a pris le fragment.</strong> Il reparaît à Anvil, au scénario 9, dans les bagages du Thalmor. </li>
            <li>
              <strong>Un PNJ important est mort.</strong> Donnez son information à un collègue, un carnet ou un rival. L’aide du remplaçant coûte un peu plus cher. </li> <li> <strong>Un PJ meurt.</strong> Ce qu’il portait revient à un compagnon. Le joueur reprend un PNJ déjà connu de la table ou un nouveau venu envoyé par un allié, avec les mêmes compétences au total que les autres PJ. </li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Qui veut quoi">
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Personnage</th>
                <th>Ce qu’il cherche</th>
                <th>Où il revient</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Pnj slug="justiciar-larethil">Larethil</Pnj>
                </td>
                <td>Réparer son échec : le dossier, puis ceux qui l’ont lu</td>
                <td>Scénarios 1 et 2, masquée au 11, puis au 14 si elle a survécu</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="agent-vaelor">Vaelor</Pnj> et <Pnj slug="inquisitor-syllandil">Syllandil</Pnj>
                </td>
                <td>Fournir le chantier sans laisser de traces écrites</td>
                <td>Tous deux au 4 et dans l’ombre du 5, Syllandil au 9, Vaelor au 10</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> et{' '}
                  <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>
                </td>
                <td>Sauver l’Empire, et garder la main sur le navire</td>
                <td>Acte III</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>
                </td>
                <td>Donner au Synode la première place</td>
                <td>Actes III et IV</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>
                </td>
                <td>Empêcher le Synode de l’obtenir, et aveugler le Thalmor</td>
                <td>Actes III et IV</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>
                </td>
                <td>Une copie des plans pour la Maison Redoran</td>
                <td>Actes III et IV</td>
              </tr>
              <tr>
                <td>
                  <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>
                </td>
                <td>Le Pylône</td>
                <td>Son nom au 1, sa formule au 7, sa voix au 9, lui-même au 14</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Tous les autres sont dans la galerie des <Link href="/campagne/personnages">PNJ</Link>. Les objets qui comptent ont
          aussi <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Préparer la première séance">
        <ol>
          <li>
            <strong>Lisez cette page</strong>, puis <Lien id="act-i/prison-escape">La Nuit sans témoins</Lien>. Parcourez{' '}
            <Lien id="act-i/the-pursuit">Les Collines qui chassent</Lien> : un groupe rapide peut y arriver dès le premier soir.
          </li>
          <li>
            <strong>Relisez <Link href="/regles">Les règles</Link></strong> et l’exemple de la page{' '}
            <Link href="/regles/combat">Combat et blessures</Link>.
          </li>
          <li>
            <strong>Créez les personnages ensemble.</strong> Une demi-heure suffit. Notez pour chacun la raison de son
            arrestation et le nom de la personne liée à cette histoire.
          </li>
          <li>
            <strong>Placez deux de ces noms</strong> dans les trois premiers scénarios. La sœur d’un PJ peut tenir l’étable du
            refuge ; le juge qui l’a condamné peut avoir signé une page du dossier.
          </li>
          <li>
            <strong>Fabriquez un seul accessoire :</strong> le dossier, avec ses trois feuillets et son cachet. Les joueurs le
            ressortiront pendant des mois.
          </li>
          <li>
            <strong>Commencez dans les cellules</strong>, quelques minutes avant l’attaque. Laissez chacun dire une phrase à son
            voisin, puis faites trembler les murs.
          </li>
        </ol>
        <RuleBox label="Conseil" title="Annoncer la couleur">
          <p>
            Dites aux joueurs que la campagne commence par une évasion, continue par une enquête et finira très loin de chez
            eux. Vous ne gâchez rien, et personne ne créera un aubergiste qui refuse de voyager. Gardez pour vous Masser et le
            Numidium.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lignes et voiles">
        <p>
          Avant de jouer, demandez à chacun, en privé si besoin, ce qu’il ne veut pas voir. Une <strong>ligne</strong> est un
          sujet qui n’existe pas dans votre partie. Un <strong>voile</strong> est un sujet qui existe, mais que l’on ne décrit
          pas : la caméra se détourne et l’on passe à la scène suivante. Personne n’a à se justifier.
        </p>
        <p>La campagne aborde ces thèmes. Lisez la liste à voix haute :</p>
        <ul>
          <li>la prison, les interrogatoires et la torture ;</li>
          <li>la persécution religieuse, à travers l’interdiction de Talos ;</li>
          <li>les préjugés entre peuples, et l’esclavage dans l’histoire de Morrowind ;</li>
          <li>la guerre, avec des civils en danger au scénario 9 ;</li>
          <li>des souvenirs modifiés et la peur de perdre la raison ;</li>
          <li>le sacrifice possible d’un personnage joueur dans la dernière scène.</li>
        </ul>
        <p>
          Voile conseillé par défaut : la torture ne se joue jamais à l’image, quel que soit celui qui la pratique. Convenez
          aussi d’un mot ou d’un geste qui arrête la scène aussitôt, pour vous comme pour les joueurs.
        </p>
      </BookSection>

      <BookSection title="Mener la campagne">
        <ul>
          <li>
            <strong>Faites payer les échecs sans fermer la porte.</strong> Quand un jet rate, l’histoire continue par un chemin
            plus coûteux.
          </li>
          <li>
            <strong>Tenez une liste des dettes.</strong> Qui les PJ ont aidé, volé ou abandonné. Reprenez-la au scénario 8 :
            c’est le moment où ces gens parlent.
          </li>
          <li>
            <strong>Faites attention au temps.</strong> À partir du scénario 10, l’échéance est la nouvelle lune, environ trois
            semaines plus tard. Dessinez une horloge et cochez-la devant eux.
          </li>
          <li>
            <strong>Ne cachez jamais le prix du dernier choix.</strong> Il est plus difficile quand on le comprend.
          </li>
        </ul>
        <RuleBox label="Invention de campagne" title="Le retour du Numidium">
          <p>
            Dans les jeux, le Numidium est détruit après la Distorsion de l’Ouest. Les éclats récoltés dans plusieurs réalités,
            le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil sont inventés pour la campagne. L’idée d’un voyage vers Masser s’appuie sur les
            Mananautes et les Oiseaux du soleil, qui viennent bien des jeux, et sur des textes apocryphes.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
