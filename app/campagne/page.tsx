import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ACTS, SCENARIOS, scenarioHref, type ActId } from '@/lib/scenarios'

export const metadata = { title: 'La campagne' }

function Lien({ id, children }: { id: string; children: React.ReactNode }) {
  return <Link href={scenarioHref(id)}>{children}</Link>
}

function TitreActe({ id }: { id: ActId }) {
  const act = ACTS.find((a) => a.id === id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(act.id)}>
        Acte {act.roman}. {act.title}
      </Link>
    </BookHeading>
  )
}

const FIL: readonly { num: number; gain: React.ReactNode }[] = [
  {
    num: 1,
    gain: 'Le dossier scellé et ses trois feuillets, qui parlent d’achats de pièces dwemers pour un chantier près d’Alinor, d’une ruine nommée l’Airain creux et d’un ordre signé Vaelion Sul.'
  },
  { num: 2, gain: 'La certitude d’être suivis. Larethil veut le dossier d’abord, et Ammar ensuite.' },
  {
    num: 3,
    gain: 'Le nom d’un contact, donné par Ammar, S’rifa ou Riven Sloane. Ce sera Celinne Fairmont à Haltevoie ou Salim Jarin à Sentinelle.'
  },
  { num: 4, gain: 'Les noms de Vaelor et de Syllandil, et la preuve que le Thalmor prépare une expédition.' },
  { num: 5, gain: 'De l’argent, des gens qui leur doivent un service et le chemin de l’Airain creux.' },
  { num: 6, gain: 'La tablette, le journal de bord et un fragment d’éthérium.' },
  {
    num: 7,
    gain: 'Un ordre au cachet des trois plumes, où figure la formule de Vaelion : « Le ciel n’attend pas les empires. »'
  },
  { num: 8, gain: 'Un protecteur, un bastion qu’ils ont choisi et baptisé, et les premières rumeurs d’un géant d’airain.' },
  { num: 9, gain: 'Une seconde source d’éthérium. Ils ont aussi entendu la voix de Vaelion au-dessus du port d’Anvil.' },
  { num: 10, gain: 'La preuve que le Numidium marche, et l’espoir de l’arrêter grâce à la Clé du Treillis, sur Masser.' },
  { num: 11, gain: 'Les trois pièces qui manquaient au navire, un saboteur démasqué ou non, et le décollage.' },
  { num: 12, gain: 'La traversée du Vide. L’état de la coque à l’arrivée dépend de tout ce qui précède.' },
  { num: 13, gain: 'L’entrée du complexe lunaire, et la moitié du prix à payer, racontée par le fantôme d’une Mananaute.' },
  { num: 14, gain: 'Le Pylône éveillé, qui fige le Numidium pour un moment, et une rencontre avec Vaelion Sul en personne.' },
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
        Cette page raconte toute l’intrigue, y compris la fin. Si vous êtes joueur, allez plutôt lire les règles et l’univers.
      </p>

      <BookSection title="D’abord, ce que les joueurs ne savent pas">
        <p>
          Il y a deux siècles, un colosse a marché sur l’ouest de Tamriel. Il s’appelait le Numidium. Les Dwemers l’avaient
          construit, Tiber Septim s’en était servi pour bâtir son empire, et il avait le pouvoir de plier la réalité à la
          volonté de celui qui le commandait. Le jour où on l’a réveillé pour la dernière fois, en 3E 417, plusieurs versions du
          monde ont existé en même temps, et le lendemain toutes étaient vraies. Les livres d’histoire appellent cet événement
          la Distorsion de l’Ouest. Ils ajoutent que le colosse a été détruit.
        </p>
        <p>
          C’est exact, sauf que chacune de ces réalités en avait gardé un éclat. Un archimage du Thalmor, Haut-Elfe, brillant et
          très patient, a eu l’idée d’aller les ramasser. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> les réunit depuis
          des années sur un chantier secret de la côte d’Alinor, et il achète partout de la ferraille dwemer pour combler les
          manques. Le résultat tient mal. Comme ses morceaux viennent d’histoires différentes, le nouveau Numidium n’existe que
          par à-coups, et ceux qui l’aperçoivent ne racontent jamais la même chose.
        </p>
        <p>
          Il lui manque de quoi le stabiliser. Or il existe sur Masser, la plus grande des deux lunes, une machine très ancienne
          qui agit sur le lien entre les lunes et Nirn. On l’appelle le Pylône d’Aetherius. Les Mananautes, ces explorateurs
          impériaux qui voyageaient autrefois dans le Vide, lui donnaient le nom de Clé du Treillis. Celui qui la tient peut
          fixer le colosse dans le monde ou l’en arracher. Vaelion veut s’y rendre. Les personnages finiront par y aller aussi,
          mais au début de la campagne ils sont en prison et ne se doutent de rien.
        </p>
      </BookSection>

      <BookSection title="L’histoire, du début à la fin">
        <TitreActe id="act-i" />
        <p>
          Tout commence dans les cachots de Fort Brisegrès, une forteresse impériale perdue à la frontière de Lenclume. À
          l’étage, l’Empire garde en secret <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, un commis qui a volé au Thalmor des
          papiers sur le chantier d’Alinor. Une nuit d’orage, la justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>{' '}
          attaque le fort pour les reprendre, avec l’ordre de ne laisser personne en vie. Les personnages profitent du désordre
          pour s’évader. Ils ont une chance d’emporter le dossier et une autre d’emmener Ammar, mais les deux à la fois, c’est difficile.
        </p>
        <p>
          Ils passent la nuit suivante à fuir dans les collines, avec Larethil derrière eux, puis ils arrivent dans un village
          pauvre où leur signalement est déjà affiché. Ils y soignent leurs blessures, y trouvent peut-être des amis, et
          repartent avec le nom d’une personne capable de leur expliquer ce qu’ils transportent. C’est à eux de décider s’ils
          la cherchent à Haltevoie ou à Sentinelle.
        </p>

        <TitreActe id="act-ii" />
        <p>
          L’acte II commence par une enquête en ville. Le contact lit le dossier, les personnages vont écouter une réunion
          secrète du Thalmor et ils découvrent qu’une expédition part bientôt pour une ruine dwemer appelée l’Airain creux. Ils
          rendent quelques services pour savoir où elle se trouve et ils y descendent les premiers. Dans l’atelier du fond, ils
          tombent sur la carcasse et les plans d’un navire conçu pour traverser le Vide, avec un fragment d’éthérium. Le
          capitaine mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> les attend à la sortie pour les leur
          prendre.
        </p>
        <p>
          Ces deux premiers actes forment une petite campagne qui tient toute seule. Si votre groupe ne peut pas s’engager plus
          longtemps, terminez au scénario 7 avec les plans mis en lieu sûr, et tout le monde aura eu une vraie fin.
        </p>

        <TitreActe id="act-iii" />
        <p>
          À la Cité impériale, ces plans font des personnages des gens importants. Cinq puissants veulent les protéger ou les
          acheter, et ils ont deux jours pour choisir. Ils y gagnent un bastion, qu’ils nomment eux-mêmes et où l’on commencera
          à construire le navire. Puis le Domaine aldmeri relance la guerre. La flotte attaque le port d’Anvil et occupe tout le
          monde pendant que le colosse s’assemble. Au milieu de la bataille, le groupe met la main sur une seconde source
          d’éthérium, qui servira de cœur au vaisseau.
        </p>
        <p>
          Peu après, le Numidium marche. Les personnages vivent une même nuit de deux façons différentes et gardent les deux
          souvenirs. L’érudit <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> comprend alors que la seule riposte se
          trouve sur Masser. Il reste environ trois semaines avant la nouvelle lune. Il faut aller chercher trois pièces, finir
          de monter le dirigeable qu’on a baptisé l’Espoir de Cyrodiil et découvrir, si possible, qui le sabote en cachette.
          L’acte se termine par le décollage et par la traversée du Vide, où des Daedra ont remarqué l’équipage.
        </p>

        <TitreActe id="act-iv" />
        <p>
          Sur Masser, les personnages marchent dans la cendre, comptent leur air et trouvent l’entrée d’un complexe abandonné
          depuis des siècles. Une Mananaute y est morte à son poste, et son fantôme leur explique une partie de ce que coûte la
          machine. Quand ils arrivent enfin devant le Pylône, Vaelion Sul débarque à son tour, et ils doivent l’éveiller tout en
          se battant contre lui. S’ils y parviennent, le Numidium se fige sur Nirn. Cela ne durera que jusqu’à l’aube.
        </p>
        <p>
          La dernière séance se passe presque entièrement en paroles. Les personnages ont deux solutions. Ils peuvent détruire
          le Pylône, et le colosse tombe, mais les lunes se dérèglent et la magie recule sur Nirn pendant des années. Ils
          peuvent aussi le reconfigurer, ce qui défait le colosse proprement, à condition que quelqu’un reste sur Masser pour
          tenir la machine. Il s’agira de l’un d’entre eux, ou d’un allié. Les joueurs connaissent les deux prix avant de
          décider, puisque le fantôme du scénario 13 leur en a dit une moitié et qu’Irius ou{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> leur apprend l’autre au scénario 15.
        </p>
      </BookSection>

      <BookSection title="Ce que chaque scénario doit laisser">
        <p>
          Vos joueurs vont faire des choses imprévues, et c’est très bien. Pour ne pas perdre l’histoire en route, assurez-vous
          seulement qu’à la fin de chaque scénario ils ont obtenu ce qui figure dans ce tableau. Tout le reste peut changer.
          Comptez de 55 à 60 heures de jeu en tout, soit une quinzaine de séances de quatre heures.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Scénario</th>
                <th>Durée</th>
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
                    <td>{s.duree}</td>
                    <td>{f.gain}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p>
          Un signe relie tous ces épisodes. C’est le cachet que le Thalmor utilise pour cette opération, trois plumes autour
          d’un œil. Montrez-le dès le premier soir, dessinez-le si vous le pouvez, et ne dites rien quand il reviendra sur une bague ou au bas d’une lettre. Un joueur finira par le reconnaître.
        </p>

        <RuleBox label="Conseil" title="Quand il manque une pièce">
          <p>
            Si le groupe a laissé le dossier au fort, <Pnj slug="srifa">S’rifa</Pnj> en a volé un feuillet, celui qui situe
            l’Airain creux, et elle l’échangera contre un service. Si Ammar est mort ou prisonnier, c’est elle ou{' '}
            <Pnj slug="riven-sloane">Riven Sloane</Pnj> qui reconnaît le cachet et donne le nom du contact.
          </p>
          <p>
            Si Cassian leur a pris la tablette, il doit la remettre dans un relais avant l’aube, ce qui leur laisse une nuit pour
            la reprendre. En cas d’échec, le journal de bord suffit pour continuer. Le fragment perdu reparaît quant à lui à
            Anvil, au scénario 9, dans les bagages du Thalmor.
          </p>
          <p>
            Quand un PNJ important meurt, confiez ce qu’il savait à un collègue, à un rival ou à un carnet, en faisant payer
            cette aide un peu plus cher. Quand c’est un personnage joueur, ce qu’il portait revient à un compagnon. Son joueur
            reprend un PNJ que la table connaît déjà ou un nouveau venu envoyé par un allié, avec autant de points de compétence
            que les autres.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ceux qu’on reverra">
        <p>
          Larethil est la première ennemie du groupe et la plus personnelle. Elle a échoué au fort et cherche à réparer cette
          faute en retrouvant le dossier, puis ceux qui l’ont lu. On la fuit aux scénarios 1 et 2, elle revient masquée au 11,
          et on la recroise au 14 si elle a survécu. <Pnj slug="agent-vaelor">Vaelor</Pnj> et{' '}
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> s’occupent du ravitaillement du chantier et veillent à ce qu’il n’en
          reste aucune trace écrite. On les voit tous deux au scénario 4, on devine leur présence au 5, puis Syllandil
          reparaît au 9 et Vaelor au 10.
        </p>
        <p>
          Du côté de l’Empire, la légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> et le conseiller{' '}
          <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> dominent l’acte III. Ils veulent tous les deux sauver le
          pays, et chacun entend garder la main sur le navire. Calara Vorian espère donner la première place au Synode, tandis
          que <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, du Collège des Murmures, cherche à l’en empêcher et à
          aveugler le Thalmor. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, lui, voudrait une copie des plans pour
          la Maison Redoran. Ces trois-là accompagnent le groupe jusqu’à l’acte IV.
        </p>
        <p>
          Quant à Vaelion Sul, il se rapproche peu à peu. Les joueurs lisent son nom au scénario 1 et sa formule au 7, ils
          entendent sa voix au 9 et ne le rencontrent qu’au 14. Tous les autres sont dans la galerie des{' '}
          <Link href="/campagne/personnages">PNJ</Link>, et les objets importants ont aussi{' '}
          <Link href="/campagne/objets">leur page</Link>.
        </p>
      </BookSection>

      <BookSection title="Votre première séance">
        <p>
          Quand vous aurez fini cette page, lisez <Lien id="act-i/prison-escape">La Nuit sans témoins</Lien> en entier et
          parcourez <Lien id="act-i/the-pursuit">Les Collines qui chassent</Lien>, car un groupe rapide peut y arriver dès le
          premier soir. Relisez ensuite <Link href="/regles">les règles</Link> et l’exemple de la page{' '}
          <Link href="/regles/combat">Combat et blessures</Link>. Vous n’avez pas besoin d’en savoir davantage pour commencer.
        </p>
        <p>
          Créez les personnages tous ensemble, cela prend une demi-heure et le groupe existe déjà un peu avant de jouer.
          Demandez à chacun pourquoi on l’a arrêté et notez le nom d’une personne liée à cette affaire. Vous glisserez deux de
          ces noms dans les trois premiers scénarios. La sœur d’un personnage peut très bien tenir l’étable du refuge, et le
          juge qui en a condamné un autre peut avoir signé une page du dossier.
        </p>
        <p>
          Si vous ne devez fabriquer qu’un accessoire, prenez le dossier, avec ses trois feuillets et son cachet de cire. Les
          joueurs le ressortiront pendant des mois. Le soir venu, commencez dans les cellules, quelques minutes avant
          l’attaque. Laissez à chacun le temps de dire quelque chose à son voisin de cachot, puis faites trembler les murs.
        </p>
        <RuleBox label="Conseil" title="Ce qu’on peut dire aux joueurs">
          <p>
            Prévenez-les que la campagne commence par une évasion et qu’ensuite ils voyageront beaucoup, jusqu’à quitter leur pays pour de bon. Cela ne gâche rien et vous évite de vous retrouver avec un aubergiste qui refuse de voyager. Gardez pour vous
            Masser et le Numidium.
          </p>
        </RuleBox>

        <BookHeading>Parler des sujets difficiles</BookHeading>
        <p>
          Avant de jouer, demandez à chacun ce qu’il ne veut pas voir dans la partie, en privé si nécessaire. On distingue
          d’habitude les lignes et les voiles. Une ligne est un sujet qui n’existera pas du tout à votre table. Un voile est un
          sujet qui existe dans l’histoire mais qu’on ne décrit pas, en passant directement à la scène suivante. Personne n’a
          à se justifier.
        </p>
        <p>Voici les thèmes que la campagne aborde. Lisez-les à voix haute.</p>
        <ul>
          <li>la prison, les interrogatoires et la torture ;</li>
          <li>la persécution religieuse, à travers l’interdiction du culte de Talos ;</li>
          <li>les préjugés entre peuples, et l’esclavage dans l’histoire de Morrowind ;</li>
          <li>la guerre, avec des civils en danger au scénario 9 ;</li>
          <li>les souvenirs modifiés et la peur de perdre la raison ;</li>
          <li>le sacrifice possible d’un personnage joueur dans la dernière scène.</li>
        </ul>
        <p>
          Nous vous conseillons de placer d’office un voile sur la torture et de ne jamais la jouer en détail, quel que soit
          celui qui la pratique. Convenez aussi d’un mot ou d’un geste qui arrête aussitôt une scène. Il sert aux joueurs, et
          il doit pouvoir vous servir à vous.
        </p>
      </BookSection>

      <BookSection title="Au fil des séances">
        <p>
          Quand un jet est raté, faites payer quelque chose et laissez l’histoire continuer par un chemin plus difficile. Les
          scénarios sont écrits dans cet esprit et chaque test indique ce que coûte l’échec. Prenez également l’habitude de
          noter qui les personnages ont aidé, volé ou abandonné. Vous ressortirez cette liste au scénario 8, quand tous ces
          gens commenceront à parler d’eux à la Cité impériale.
        </p>
        <p>
          À partir du scénario 10, le temps leur est compté. Ils doivent partir avant la nouvelle lune, dans trois semaines
          environ. Dessinez une horloge, laissez-la au milieu de la table et cochez les cases devant eux. Enfin, ne leur cachez
          jamais ce que coûte le dernier choix. Ils auront besoin de le savoir pour en discuter entre eux, et cette discussion
          est la scène vers laquelle toute la campagne avance.
        </p>
        <RuleBox label="Invention de campagne" title="Le retour du Numidium">
          <p>
            Dans les jeux, le Numidium est détruit après la Distorsion de l’Ouest. Les éclats récoltés dans plusieurs réalités,
            le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil sont inventés pour la campagne. L’idée d’un voyage vers
            Masser s’appuie sur les Mananautes et les Oiseaux du soleil, qui viennent bien des jeux, et sur des textes
            apocryphes.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
