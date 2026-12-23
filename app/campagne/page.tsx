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
    gain: 'Le dossier volé au Thalmor. Il contient trois feuillets : une liste d’achats de pièces dwemers pour un chantier près d’Alinor, la position d’une ruine nommée l’Airain creux et un ordre signé Vaelion Sul.'
  },
  { num: 2, gain: 'La certitude que Larethil les poursuit. Elle veut le dossier d’abord, et Ammar ensuite.' },
  {
    num: 3,
    gain: 'Le nom d’un contact qui saura lire le dossier, donné par Ammar, par la contrebandière S’rifa ou par Riven Sloane. Ce sera Celinne Fairmont à Haltevoie ou Salim Jarin à Sentinelle.'
  },
  { num: 4, gain: 'Les noms de deux agents du Thalmor, Vaelor et Syllandil, et la preuve qu’ils préparent une expédition vers la ruine.' },
  { num: 5, gain: 'De l’argent, des gens qui leur doivent un service et le chemin de l’Airain creux.' },
  { num: 6, gain: 'La tablette où sont gravés les plans du navire, le journal des ingénieurs dwemers et un fragment d’éthérium.' },
  {
    num: 7,
    gain: 'Un ordre fermé par le même cachet que le dossier, trois plumes autour d’un œil. Vaelion y écrit une phrase qu’on retrouvera : « Le ciel n’attend pas les empires. »'
  },
  { num: 8, gain: 'Un protecteur, un bastion qu’ils ont choisi et baptisé, et les premières rumeurs d’un géant de métal. C’est le Numidium, mais les joueurs n’en seront sûrs qu’au scénario 10.' },
  { num: 9, gain: 'Une seconde pierre d’éthérium, qui fera voler le navire. Ils ont aussi entendu la voix de Vaelion, transmise par magie dans tout le port d’Anvil.' },
  { num: 10, gain: 'La preuve que le Numidium marche, et l’espoir de l’arrêter grâce à la Clé du Treillis (le Pylône), sur Masser.' },
  { num: 11, gain: 'Les trois pièces qui manquaient au navire. Le saboteur est démasqué ou il a pu continuer son travail.' },
  { num: 12, gain: 'L’arrivée sur Masser. Le vaisseau est plus ou moins abîmé selon ce qui s’est passé avant, et cela décidera de la façon de rentrer.' },
  { num: 13, gain: 'L’entrée du puits qui mène au Pylône, et la première moitié du prix à payer, racontée par le fantôme de Jazhira : quelqu’un doit rester dans la machine.' },
  { num: 14, gain: 'Le Pylône en marche, qui fige le Numidium jusqu’à l’aube, et une rencontre avec Vaelion Sul en personne.' },
  { num: 15, gain: 'L’autre moitié du prix (ce que provoquerait la destruction du Pylône), puis le choix et les épilogues.' }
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
          Le monde s’appelle Nirn, et la campagne se déroule sur son grand continent, Tamriel. Deux puissances s’y font face. L’Empire, au centre, est affaibli. Le Domaine aldmeri, au sud-ouest, est l’État des Hauts-Elfes, dirigé par un parti qu’on appelle le Thalmor. Ils se sont fait une guerre terrible et sont officiellement en paix. Le Thalmor prépare en secret une arme pour en finir.
        </p>
        <p>
          Cette arme est un colosse de métal, le Numidium. Il a été construit il y a très longtemps par les Dwemers, un peuple d’ingénieurs aujourd’hui disparu. Des siècles plus tard, Tiber Septim, le fondateur de l’Empire, s’en est servi pour soumettre les Hauts-Elfes. Le colosse est immense, mais surtout, il plie la réalité à la volonté de celui qui le commande. Le jour où on l’a réveillé pour la dernière fois, il y a plus de deux siècles (en 3E 417, dans le calendrier de Tamriel), plusieurs versions du monde ont existé en même temps, et le lendemain toutes étaient vraies. Les livres d’histoire appellent cet événement la Distorsion de l’Ouest. Ils ajoutent que le colosse a été détruit.
        </p>
        <p>
          C’est exact, mais dans chacune de ces versions du monde, il en est resté un morceau. Un archimage du Thalmor a eu l’idée d’aller les ramasser. Il s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, c’est un Haut-Elfe brillant et très patient, et c’est le grand adversaire de la campagne. Depuis des années, il réunit ces morceaux sur un chantier secret, près d’Alinor, la capitale des Hauts-Elfes. Pour combler les trous, il achète partout de vieilles pièces de machines dwemers.
        </p>
        <p>
          Le résultat tient mal. Comme ses morceaux viennent d’histoires différentes, le nouveau Numidium apparaît et disparaît, et ceux qui l’aperçoivent ne racontent jamais la même chose. Partout où il marche, une ville peut être à la fois debout et détruite, et il faut un moment pour que le monde se décide.
        </p>
        <p>
          Ce que Vaelion veut vraiment, les joueurs ne l’apprendront qu’à la fin. Il a perdu presque tous ses élèves dans la guerre contre l’Empire, et il voudrait que l’Empire n’ait jamais existé. Le colosse mélange les versions du monde, mais il ne permet pas d’en choisir une. Pour cela, il faut une autre machine, très ancienne, qui se trouve sur Masser, la plus grande des deux lunes. On l’appelle le Pylône d’Aetherius. Autrefois, l’Empire avait des explorateurs qui voyageaient dans le ciel, les Mananautes, et eux l’appelaient la Clé du Treillis. Les deux noms désignent la même chose.
        </p>
        <p>
          Celui qui tient le Pylône peut choisir l’histoire du monde. Il peut aussi arrêter le Numidium pour toujours. Vaelion veut donc s’y rendre, et les personnages finiront par devoir y arriver avant lui. Au début de la campagne, ils sont en prison et ne se doutent de rien.
        </p>
      </BookSection>

      <BookSection title="L’histoire, du début à la fin">
        <TitreActe id="act-i" />
        <p>
          Tout commence dans les cachots de Fort Brisegrès, une forteresse impériale perdue à la frontière de Lenclume, le pays des Rougegardes. À l’étage, l’Empire garde en secret un autre prisonnier, <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>. Ce commis de commerce a volé au Thalmor un dossier qui prouve l’existence du chantier d’Alinor. L’Empire a eu peur de déclencher une guerre et a préféré enfermer l’homme et le dossier.
        </p>
        <p>
          Une nuit d’orage, la justicière <Pnj slug="justiciar-larethil">Larethil</Pnj>, une officière du Thalmor, attaque le fort pour les reprendre, avec l’ordre de ne laisser personne en vie. Les personnages profitent du désordre pour s’évader. Ils peuvent emporter le dossier ou emmener Ammar, et réussir les deux est difficile.
        </p>
        <p>
          Ils passent le reste de la nuit à fuir dans les collines, avec Larethil derrière eux, puis ils arrivent à Puits-Maigre, un village pauvre où leurs portraits sont déjà affichés avec une récompense. Ils y soignent leurs blessures et y trouvent peut-être des amis. Ils repartent avec le nom d’une personne capable de leur expliquer ce que contient le dossier. Ils ont le choix entre deux contacts, dans deux grandes villes marchandes : Celinne Fairmont, une archiviste de Haltevoie, ou Salim Jarin, un négociant de Sentinelle.
        </p>

        <TitreActe id="act-ii" />
        <p>
          L’acte II commence par une enquête en ville. Le contact lit le dossier et comprend qu’il parle d’une ruine dwemer, l’Airain creux. Les personnages vont écouter une réunion secrète du Thalmor et découvrent qu’une expédition part bientôt la fouiller. Ils rendent quelques services pour savoir où elle se trouve et ils y descendent les premiers.
        </p>
        <p>
          Dans l’atelier du fond, ils tombent sur la carcasse et les plans d’un navire conçu pour voler jusque dans le Vide, l’espace noir qui sépare le monde des étoiles. Ils y prennent aussi un fragment d’éthérium, un cristal bleu très rare qui alimentait toute la ruine. À la sortie, le capitaine mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> les attend. Le Thalmor l’a payé pour leur prendre tout cela.
        </p>
        <p>
          Ces deux premiers actes forment une petite campagne qui tient toute seule. Si votre groupe ne peut pas s’engager plus
          longtemps, terminez au scénario 7 avec les plans mis en lieu sûr, et tout le monde aura eu une vraie fin.
        </p>

        <TitreActe id="act-iii" />
        <p>
          Les personnages apportent leurs découvertes à la Cité impériale, la capitale de l’Empire. Cinq puissants veulent les protéger ou leur acheter les plans du navire, et ils ont deux jours pour choisir avec qui s’entendre. Ils y gagnent un bastion, une forteresse discrète qu’ils nomment eux-mêmes, et où l’on commencera à construire le navire.
        </p>
        <p>
          Puis le Domaine aldmeri relance la guerre. Sa flotte attaque Anvil, un grand port de l’Empire. C’est surtout une diversion, pour que personne ne remarque que Vaelion achève d’assembler son colosse. Au milieu de la bataille, le groupe met la main sur une seconde pierre d’éthérium, plus grosse que la première, qui servira de cœur au navire.
        </p>
        <p>
          Peu après, le Numidium se met en marche. En le croisant, les personnages vivent une même nuit de deux façons différentes, et ils gardent les deux souvenirs. L’érudit <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, qui étudie les Mananautes, remarque que le colosse s’arrête chaque fois que la lune Masser se lève. Les deux lunes empêchent le monde de se défaire, et le Pylône, installé là-haut, peut rendre cet effet beaucoup plus fort. Il en déduit qu’il faut aller s’en servir pour arrêter le géant pour de bon. Dans trois semaines environ, ce sera la nouvelle lune. Masser disparaîtra du ciel et plus rien ne retiendra le Numidium. Il faut donc partir avant.
        </p>
        <p>
          Le navire est un vieux navire volant dwemer qu’on a baptisé l’Espoir de Cyrodiil. Les personnages doivent rapporter trois pièces qui manquent et découvrir, si possible, qui le sabote en cachette. L’acte se termine par le décollage et par la traversée du Vide, où des Daedra, les démons de cet univers, attaquent le vaisseau.
        </p>

        <TitreActe id="act-iv" />
        <p>
          Sur Masser, les personnages marchent dans la cendre, comptent leur air et trouvent l’entrée d’un observatoire abandonné depuis des siècles. Le Pylône est au fond. Une Khajiite nommée Jazhira, pilote d’une ancienne expédition de Mananautes, y est morte en faisant fonctionner la machine. Son fantôme explique au groupe qu’elle ne marche longtemps que si quelqu’un y reste assis toute sa vie.
        </p>
        <p>
          Quand ils arrivent enfin devant le Pylône, Vaelion Sul débarque à son tour. Ils doivent mettre la machine en marche tout en se battant contre lui. S’ils y parviennent, le Numidium se fige sur Nirn. Cela ne durera que jusqu’à l’aube.
        </p>
        <p>
          La dernière séance se passe presque entièrement en paroles. Les personnages ont une nuit pour choisir entre deux solutions. S’ils détruisent le Pylône, le colosse tombe et tout le monde rentre, mais les lunes se dérèglent et la magie s’affaiblit sur Nirn pendant des années. S’ils le reconfigurent, la machine démonte le colosse sans faire de dégâts, mais quelqu’un doit rester sur Masser jusqu’à sa mort pour la faire fonctionner. Ce sera l’un d’entre eux, ou un allié.
        </p>
        <p>
          Les joueurs connaissent les deux prix avant de décider. Jazhira leur a parlé du siège au scénario 13, et au scénario 15, Irius ou la magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, une mage de l’Empire qui les accompagne, leur explique ce que provoquerait la destruction. Une fois le choix fait, chacun raconte ce que son personnage est devenu un an plus tard, et la campagne est finie.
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
          Un signe relie tous ces épisodes. C’est le cachet que le Thalmor utilise pour cette opération, trois plumes autour d’un œil. Montrez-le dès le premier soir, dessinez-le si vous le pouvez, et ne dites rien quand il reviendra sur une bague ou au bas d’une lettre. Un joueur finira par le reconnaître et comprendra que tout vient des mêmes gens.
        </p>

        <RuleBox label="Conseil" title="Quand il manque une pièce">
          <p>
            Si le groupe a laissé le dossier au fort, rien n’est perdu. <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite qui s’évade avec lui, en a volé une feuille, celle qui donne la position de l’Airain creux. Elle l’échangera contre un service. Si Ammar est mort ou prisonnier, il ne peut plus dire à qui s’adresser. C’est alors S’rifa ou <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire rencontré à Puits-Maigre, le village du scénario 3, qui reconnaît le cachet et donne le nom du contact.
          </p>
          <p>
            Au scénario 7, le mercenaire Cassian Vel peut leur prendre la tablette où sont gravés les plans du navire. Il doit la remettre à un courrier du Thalmor avant l’aube, dans un relais de poste, ce qui leur laisse une nuit pour la reprendre. S’ils n’y arrivent pas, le journal des ingénieurs suffit pour construire le navire. S’ils ont perdu le fragment d’éthérium, ils le retrouveront au scénario 9, dans les bagages du Thalmor à Anvil.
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
          Larethil, la justicière qui attaque le fort, est la première ennemie du groupe et la plus personnelle. Elle n’a pas réussi à faire disparaître tous les témoins, et elle cherche à réparer cette faute en retrouvant le dossier, puis ceux qui l’ont lu. On la fuit aux scénarios 1 et 2, elle revient le visage couvert d’un masque au 11, et on la recroise au 14 si elle a survécu.
        </p>
        <p>
          <Pnj slug="agent-vaelor">Vaelor</Pnj> et <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> sont deux agents du Thalmor. Ils achètent ce qu’il faut pour le chantier du colosse et font disparaître les papiers et les gens qui pourraient en parler. On les voit tous deux au scénario 4 et l’on tombe sur leurs traces au 5. Syllandil reparaît au 9 et Vaelor au 10.
        </p>
        <p>
          Du côté de l’Empire, deux personnes dominent l’acte III. La légate <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> commande la Légion, l’armée impériale. <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> siège au Conseil des Anciens, qui gouverne avec l’empereur. Ils veulent tous les deux sauver le pays, et chacun entend décider seul de ce qu’on fera du navire.
        </p>
        <p>
          Trois autres accompagnent le groupe jusqu’à la lune. Calara Vorian est une magistère du Synode, la grande assemblée de mages reconnue par l’Empire, et elle espère que cette découverte profitera aux siens. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est une espionne du Collège des Murmures, l’assemblée de mages rivale. Elle se méfie du Synode et veut surtout empêcher le Thalmor de savoir ce qui se prépare. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir, représente la Maison Redoran, une grande famille de Morrowind, et il voudrait lui rapporter une copie des plans.
        </p>
        <p>
          Quant à Vaelion Sul, il se rapproche peu à peu. Les joueurs lisent son nom au scénario 1 et sa phrase sur le ciel et les empires au 7, ils entendent sa voix au 9 et ne le rencontrent qu’au 14. Tous les autres sont dans la galerie des <Link href="/campagne/personnages">PNJ</Link>, et les objets importants ont aussi <Link href="/campagne/objets">leur page</Link>.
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
            Prévenez-les que la campagne commence par une évasion et qu’ensuite ils voyageront beaucoup, jusqu’à quitter leur pays pour de bon. Cela ne gâche rien et leur évitera de créer un aubergiste qui refuse de voyager. Gardez pour vous le colosse et la lune.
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
          Quand un jet est raté, faites payer quelque chose et laissez l’histoire continuer par un chemin plus difficile. Les scénarios sont écrits dans cet esprit et chaque test indique ce que coûte l’échec. Prenez également l’habitude de noter qui les personnages ont aidé, volé ou abandonné. Au scénario 8, à la Cité impériale, les puissants se renseigneront sur eux auprès de ces gens, et l’accueil dépendra de ce qu’ils auront entendu.
        </p>
        <p>
          À partir du scénario 10, le temps leur est compté. Le navire doit partir avant la nouvelle lune, dans trois semaines environ. Dessinez une horloge, c’est-à-dire un cercle coupé en parts, laissez-la au milieu de la table et cochez une part devant eux chaque fois que des jours passent. Enfin, ne leur cachez jamais ce que coûte le dernier choix. Ils auront besoin de le savoir pour en discuter entre eux, et cette discussion est la scène vers laquelle toute la campagne avance.
        </p>
        <RuleBox label="Invention de campagne" title="Le retour du Numidium">
          <p>
            Dans les jeux, le Numidium est détruit après la Distorsion de l’Ouest. Les morceaux récoltés dans plusieurs réalités, le chantier d’Alinor, le Pylône et l’Espoir de Cyrodiil sont inventés pour la campagne. L’idée d’un voyage vers Masser s’appuie sur les Mananautes et sur les Oiseaux du soleil, les navires volants des Hauts-Elfes, qui viennent bien des jeux, ainsi que sur des textes apocryphes, écrits en dehors d’eux.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
