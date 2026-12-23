import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte I. L’Évasion du crépuscule' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-i')!
  return (
    <BookPage>
      <Hero art="act-i" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Trois scénarios, environ dix heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          Les personnages sont enfermés dans un fort de l’Empire quand le Thalmor, le parti qui dirige les Hauts-Elfes, vient y reprendre un dossier qu’on lui a volé. Il a l’ordre de tuer tous les témoins. Les personnages s’évadent, fuient toute la nuit dans les collines et se réfugient au matin dans un village. Quand ils en repartent, ils savent quels papiers valaient tous ces morts, et ils ont le nom de quelqu’un qui pourra les déchiffrer.
        </p>
        <p>
          L’acte se déroule en une nuit et une matinée. À chaque étape, les joueurs choisissent entre aller plus vite et s’arrêter pour aider quelqu’un ou prendre quelque chose. Ce qu’ils gagnent en s’arrêtant leur servira longtemps, et le temps qu’ils économisent les met à l’abri tout de suite.
        </p>
      </BookSection>

      <BookSection title="Un secret derrière les murs du fort">
        <p>
          Fort Brisegrès est une vieille forteresse perchée sur un col, entre Cyrodiil, la province centrale de l’Empire, et Lenclume, le pays des Rougegardes. Les personnages y sont détenus au sous-sol. Ils ne se connaissent pas encore, et chaque joueur vous dira pourquoi le sien est là.
        </p>
        <p>
          Un autre homme est enfermé à l’étage, et aucun registre ne parle de lui. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les écritures d’un marchand qui livrait au Thalmor des chariots entiers de pièces de machines dwemers. Les Dwemers sont un peuple d’ingénieurs disparu depuis des milliers d’années. Ammar a compris que ces pièces servaient à construire quelque chose d’énorme, et il a volé trois feuilles pour prévenir l’Empire. Mais l’Empire est officiellement en paix avec les Hauts-Elfes. Le Conseil des Anciens, qui gouverne avec l’empereur, a eu peur que ces preuves déclenchent une guerre, et il a caché l’homme et ses papiers dans ce fort perdu.
        </p>
        <p>
          Vous pouvez savoir dès maintenant ce que le Thalmor construit. C’est le Numidium, un colosse de métal assez puissant pour écraser l’Empire. Les joueurs ne l’apprendront qu’à l’acte III. Pour l’instant, ils comprendront seulement que des gens sont prêts à tuer pour ce dossier.
        </p>
        <ALire>
          <p>
            Vous êtes arrivé ici dans un chariot bâché, un jour où il pleuvait déjà. Un soldat a écrit votre nom dans un grand registre, il vous a pris vos affaires et il a rangé le tout dans une salle dont vous n’avez vu que la porte. Ensuite, on vous a fait descendre un escalier.
          </p>
          <p>
            Depuis, vous avez appris à reconnaître les pas du gardien et l’heure de la soupe. Vous connaissez la toux de votre voisin et vous ne savez pas à quoi il ressemble. Parfois, la nuit, vous entendez marcher quelqu’un au-dessus de vous, dans une pièce où les gardes disent qu’il n’y a personne.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Une nuit de fuite et un matin de répit">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Le Thalmor a fini par apprendre où l’Empire cachait son dossier. Il envoie la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> le reprendre et capturer Ammar. Comme une telle attaque pourrait rallumer la guerre, elle doit faire disparaître tous ceux qui l’ont vue, et les prisonniers en font partie.
        </p>
        <p>
          La secousse des premières explosions descelle les grilles, et les personnages sortent de leurs cellules. Ils doivent quitter le fort avant qu’il s’écroule. Une horloge de six crans mesure le temps qui reste, et chaque arrêt en coûte un. Ils voudront reprendre leurs affaires, trouver le dossier et dégager un jeune soldat coincé sous une poutre. Ceux qui font vite arrivent dans la cour à temps pour essayer de sauver Ammar des mains de Larethil. À la fin, ils sont dehors sous la pluie, et des soldats sortent du fort avec des torches.
        </p>

        <TitreScenario id="act-i/the-pursuit" />
        <p>
          L’histoire reprend à cet instant. Larethil lance ses soldats derrière les évadés, parce qu’ils ont vu l’attaque et qu’ils ont pu lire les papiers. Elle les veut vivants, pour savoir à qui ils en ont parlé. Les personnages descendent vers Lenclume. Les Rougegardes ont chassé les Hauts-Elfes par les armes, et une patrouille du Thalmor surprise là-bas en plein jour serait tuée. Il faut donc tenir jusqu’au matin.
        </p>
        <p>
          Ce que le groupe a fait au fort commence à compter. Si le capitaine <Pnj slug="captain-rorik-varo">Rorik Varo</Pnj>, qui commandait la garnison, prend les évadés pour des complices de l’ennemi, des soldats de l’Empire les poursuivent aussi. Une valeur appelée la Distance mesure leur avance. Plus elle est grande au lever du jour, plus ils auront de temps au village. La séance s’achève sur un moment calme, à l’aube, où ils peuvent enfin se parler. Ne le sautez pas, car c’est souvent là qu’ils trouvent une raison de rester ensemble.
        </p>

        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au matin, les personnages arrivent à Puits-Maigre, un village de caravaniers au pied des collines, et poussent la porte de son auberge, le Seau percé. Un avis de recherche les y a précédés. Trois ennemis déguisés en marchands sont déjà en route pour les retrouver, et parmi eux se trouve sans doute l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, l’espion qui cherchait le dossier dans le fort.
        </p>
        <p>
          Le groupe dispose de deux à trois heures, selon l’avance gagnée pendant la nuit. Il peut se faire soigner, s’équiper et gagner la confiance de villageois prudents, mais chaque visite prend du temps. C’est aussi là qu’il apprend ce que contient le dossier. Une des feuilles indique la position d’une ruine nommée l’Airain creux, et il faut un spécialiste pour la lire. On lui donne deux noms, <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, courtier à Sentinelle. Les joueurs choisissent l’une de ces deux villes, et l’acte II commencera dans celle-là.
        </p>
      </BookSection>

      <BookSection title="Ce que la nuit n’oubliera pas">
        <p>
          Gardez une feuille à côté de vous pendant ces trois séances, parce que certains choix auront des conséquences longtemps après. Chaque scénario se termine par un récapitulatif. Voici les quatre sujets qui reviendront le plus souvent.
        </p>
        <BookHeading>Trois feuilles sous un cachet de cire</BookHeading>
        <p>
          Le dossier contient une liste d’achats de pièces dwemers, la position de l’Airain creux et un ordre signé de l’archimage Vaelion Sul, le grand adversaire de la campagne. Notez qui le possède à la fin de chaque séance. Si le groupe l’a gardé, il pourra prouver ce qu’il raconte.
        </p>
        <p>
          S’il l’a perdu, l’histoire continue quand même grâce à <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière enfermée dans la cellule d’en face. Elle avait trouvé l’étui trois semaines avant l’attaque et recopié la feuille de la ruine, qu’elle prenait pour une carte au trésor. Elle avait ensuite recollé le cachet. Elle avoue cette copie au scénario 2 ou au scénario 3. Si elle est fâchée avec le groupe, elle l’a vendue à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire que l’on rencontre à Puits-Maigre, et c’est lui qui la donne. S’rifa est une Khajiite, du peuple des hommes-chats. Beaucoup d’entre eux disent leur nom au lieu de « je », et vous l’entendrez faire.
        </p>
        <BookHeading>Le sort d’Ammar al-Rihad</BookHeading>
        <p>
          Ammar peut finir l’acte libre ou prisonnier de Larethil. Il ne meurt que si le groupe le délivre puis l’abandonne dans la cour du fort au moment où tout s’écroule. S’il est libre, c’est lui qui explique le dossier et donne les deux noms au village, puis il part se cacher chez des caravaniers. S’il n’est pas là, S’rifa ou Riven donnent ces noms à sa place. Dans tous les cas, le groupe reçoit la moitié d’un bâtonnet d’os. Son contact en ville possède l’autre moitié, et il saura ainsi qu’on vient de la part d’Ammar.
        </p>
        <BookHeading>Des portraits plus ou moins ressemblants</BookHeading>
        <p>
          Plusieurs personnes peuvent décrire les évadés à l’ennemi. <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, le fera si on l’a volé et abandonné. Fenn, un jeune déserteur blessé rencontré dans les collines, parlera si on le laisse aux mains des soldats. Elyndor peut aussi les avoir vus de près. Si l’un d’eux parle, on les reconnaît plus facilement à Puits-Maigre, et ils arrivent dans la grande ville de l’acte II avec un point d’Attention, le compteur qui mesure ce que le Thalmor sait d’eux.
        </p>
        <BookHeading>Des faveurs à rendre un jour</BookHeading>
        <p>
          S’rifa et Riven Sloane rendent volontiers service, mais ils demandent une faveur en échange. Écrivez ces promesses quelque part, car vos joueurs les auront oubliées quand on viendra les réclamer. Riven se présentera à la fin du scénario 5, et S’rifa attendra le groupe à la Cité impériale, au scénario 8. Gardez aussi la lettre qu’on peut trouver chez le capitaine Varo. Elle prouve que le conseiller Daro a fait enfermer Ammar en secret, et les personnages rencontreront ce conseiller au scénario 8.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Avec des personnages débutants" label="Conseil">
          <p>
            La difficulté d’un test s’écrit DD. C’est le total à atteindre avec un dé à vingt faces, auquel on ajoute la compétence du personnage. Dans cet acte, les DD vont de 9 à 13, avec un seul test à 15, quand on essaie d’arracher Ammar à ses gardiens dans la cour du fort. Un combat contre deux ou trois gardes se passe bien. Face à Larethil et à toute son escorte, en revanche, le groupe n’a aucune chance, et il vaut mieux que les joueurs le comprennent avant d’attaquer. Dites-le franchement si nécessaire.
          </p>
          <p>
            Quand un test échoue, faites quand même avancer l’histoire. Chaque scénario de l’acte a un compteur qui mesure le temps ou l’avance qu’il reste au groupe, et un échec peut simplement en coûter une part. Vous pouvez aussi faire arriver quelqu’un. Une porte qui reste fermée arrête la partie, alors qu’un garde attiré par le bruit la relance.
          </p>
        </RuleBox>

        <RuleBox title="Pourquoi la frontière compte" label="Canon">
          <p>
            La Grande Guerre a opposé l’Empire au Domaine aldmeri, l’État des Hauts-Elfes, une trentaine d’années avant les événements de Skyrim. Pour obtenir la paix, l’Empire a accepté de céder une partie de Lenclume et a renoncé à défendre la province. Les Rougegardes ont continué à se battre sans son aide et ils ont fini par repousser le Domaine.
          </p>
          <p>
            Aujourd’hui, ni les soldats de l’Empire ni ceux du Thalmor ne peuvent donc y entrer en armes. Voilà pourquoi les personnages ont intérêt à fuir dans cette direction, et pourquoi ceux qui viennent les chercher à Puits-Maigre sont obligés de se déguiser.
          </p>
        </RuleBox>
        <p>
          Quand le groupe quitte le village, il lui reste dix jours de route jusqu’à la ville qu’il a choisie. Les personnages voyagent désormais ensemble parce qu’ils l’ont décidé, et vos joueurs auront sans doute très envie de revoir Larethil. Il leur faudra attendre l’acte III, car le Thalmor la punit pour les avoir laissés fuir et confie la chasse à quelqu’un d’autre.
        </p>
      </BookSection>
    </BookPage>
  )
}
