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

export const metadata: Metadata = { title: 'Acte III. L’Ombre du Numidium' }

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
  const act = getAct('act-iii')!
  return (
    <BookPage>
      <Hero art="act-iii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Cinq scénarios, soit cinq ou six séances.</p>

      <BookSection title="Présentation">
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire, avec les plans d’un navire volant découverts à l’acte II. Ils savent que le Thalmor, la faction qui gouverne les Hauts-Elfes, veut atteindre Masser, la grande lune rouge. Ils en ignorent la raison et comptent y parvenir les premiers.
        </p>
        <p>
          Le Thalmor a reconstruit le Numidium, un géant de métal qu’aucune arme ne peut blesser, et l’envoie contre l’Empire. Une seule machine, très ancienne et située sur Masser, est capable de l’arrêter. Le groupe a trois semaines pour réunir des alliés, des ouvriers et les pièces de son navire. Chaque aide se paie d’une promesse. Notez-les toutes, car ses alliés les lui rappelleront.
        </p>
        <p>
          L’acte s’achève par le décollage du navire et la traversée jusqu’à la lune. L’Empire y envoyait autrefois des explorateurs, les Mananautes, mais ces voyages exigeaient tant de magie qu’il a fini par y renoncer. Personne n’a quitté Nirn depuis des siècles.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <BookHeading>Le Numidium</BookHeading>
        <p>
          Le Numidium est l’œuvre des Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Tiber Septim, le fondateur de l’Empire, s’en est servi pour achever la conquête du continent, et le géant a été détruit il y a plus de deux cents ans. Depuis la fin de la Grande Guerre, l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, l’adversaire principal de la campagne, en rassemble les morceaux près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Là où passe le géant, une même nuit peut se dérouler de deux façons à la fois. Au matin, les témoins ont des souvenirs contradictoires, et tous disent vrai. Après quelques heures, le monde conserve l’une des deux versions et oublie l’autre. Seuls les personnages se souviennent alors des deux. Une personne qui n’était en vie que dans la version oubliée est morte.
        </p>
        <BookHeading>L’influence de la lune</BookHeading>
        <p>
          Les deux lunes contraignent le monde à ne suivre qu’une seule histoire, comme une corde retient un bateau à son quai. Lorsque Masser brille dans le ciel, elle empêche les histoires de se mêler, et le géant s’arrête. Celui-ci repart dès qu’elle se couche ou qu’un nuage la dissimule. Le Pylône d’Aetherius, la machine de Masser, commande les lunes. Une fois réveillé, il peut retenir le géant même quand la lune n’est pas visible.
        </p>
        <BookHeading>Le plan de Vaelion</BookHeading>
        <p>
          Vaelion enseignait la magie et a perdu presque tous ses élèves dans la guerre contre l’Empire. Il veut donner au monde une autre histoire, dans laquelle l’Empire n’a jamais existé et ses élèves sont en vie. Pour cela, il a besoin des deux machines : le géant détache le monde de son histoire, et le Pylône permet de le rattacher à une autre. Vaelion possède déjà un navire volant, mais il lui manque la clé du Pylône, le petit cristal bleu que les personnages ont trouvé dans la ruine.
        </p>
        <p>
          Il a donc intérêt à ce que le groupe atteigne la lune avec cette clé et ne puisse pas en revenir. C’est pourquoi il a placé un saboteur sur le chantier. Ses généraux ignorent ce plan, et leur armée cherche le navire pour le détruire. L’espion Vaelor, qui est dans le secret, s’emploie à la retarder.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          À la fin de l’acte II, le contact du groupe a écrit aux mages de la capitale pour annoncer sa venue. Or leur courrier est ouvert au palais, et la nouvelle s’y est répandue avant l’arrivée des personnages. Le soir qui précède leur entrée dans la ville, lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            L’auberge est pleine, la dernière avant la Cité impériale. Vous partagez votre table avec un marchand de vin qui livre ses tonneaux au palais. Il jette un regard vers la table voisine, puis se penche vers vous.
          </p>
          <p>
            « Je le tiens d’un commis, alors gardez-le pour vous. Au palais, on attend des voyageurs qui arrivent de l’ouest avec les plans d’un navire volant. On se dispute déjà pour les recevoir. » Il trempe son pain dans la sauce et vous observe plus attentivement. « Vous venez de l’ouest, vous. Vous ne les auriez pas croisés ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs répondre. La rumeur n’a pas encore quitté l’entourage du palais, et personne n’y parle de la lune. Dès le lendemain, plusieurs puissants de l’Empire chercheront à s’entretenir avec les personnages avant leurs rivaux.
        </p>
        <BookHeading>Les cinq puissants de la Cité impériale</BookHeading>
        <p>
          Ces cinq personnages apparaissent au scénario 8 et interviennent jusqu’à la fin de la campagne. Consacrez une feuille à chacun.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale de la Légion, l’armée de l’Empire, a cinquante ans et reçoit debout, en cuirasse. Elle se prépare à la prochaine guerre contre les Hauts-Elfes. Elle prête un fort et exige des rapports réguliers.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj>, un vieil homme rond aux joues roses, sert des poires avant toute discussion. Il siège au Conseil des Anciens et est prêt à tout pour éviter une guerre. Il exige le secret. C’est lui qui avait fait enfermer Ammar, le comptable du scénario 1.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, au bonnet de travers et aux avant-bras couverts de brûlures, est une savante du Synode, une grande école de mages. Elle étudie l’éthérium depuis quarante ans, n’en possède qu’un grain et convoite le petit cristal du groupe.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour le Collège des Murmures, l’école rivale, dont les chefs nient son existence. Elle reçoit déguisée en marchande de poisson. Calara et elle se détestent.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un homme très digne, est l’envoyé d’une grande famille de Morrowind, le pays des Elfes noirs. Il veut lui rapporter une copie du journal des Dwemers. Serena fera arrêter le groupe si cette copie passe la frontière.</li>
        </ul>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          Le groupe a deux jours pour rencontrer ces cinq personnages et choisir ses alliés. Il peut s’entendre avec plusieurs d’entre eux ou les refuser tous. Mais s’il reste sans protecteur, le Conseil des Anciens, qui dirige l’Empire, lui confisque ses plans.
        </p>
        <p>
          Il s’installe ensuite dans une forteresse discrète, bâtie au-dessus d’une cave assez grande pour contenir un navire. La suite de la campagne l’appelle <strong>le bastion</strong>. On retrouve également, dans un hangar de l’Empire, une ancienne coque dwemer très proche de celle des plans. Elle y dormait depuis deux siècles.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          Pour voler, le navire a besoin d’une grosse pierre d’éthérium. Les douaniers d’Anvil, un port de l’ouest, en ont saisi une au Thalmor sans savoir ce que c’était. Le groupe séjourne dans le port en attendant qu’on la lui remette, lorsque la flotte des Hauts-Elfes apparaît à l’horizon.
        </p>
        <p>
          Pendant la bataille, la voix de Vaelion s’élève de l’eau et demande aux habitants de se rendre. Des voleurs emportent la pierre au moment même où quarante personnes se retrouvent prises au piège dans un bâtiment en feu, et les personnages doivent choisir où courir. Dans tous les cas, ils repartent avec la pierre, mais elle peut être fêlée.
        </p>
        <p>
          Le soir, Serena les autorise à l’emporter à une condition. Son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, s’installera au bastion pour embaucher les ouvriers et lui rapportera tout ce qui s’y passe.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          Sur la route du retour, le Numidium passe près de l’auberge où dorment les personnages. Au matin, la moitié d’entre eux a vu mourir une femme pendant la nuit, et l’autre a joué aux cartes avec elle jusqu’à l’aube. Le monde ne conservera que la nuit qu’ils décideront de raconter ensemble, et chacune a un coût.
        </p>
        <p>
          Au bastion, le groupe rencontre <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, un savant qui étudie les Mananautes depuis vingt ans sans avoir jamais quitté le sol. Avec son aide, les personnages comprennent que la lune arrête le géant et qu’ils doivent réveiller le Pylône. La date du départ est fixée.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          Il manque encore trois pièces au navire, désormais nommé l’Espoir de Cyrodiil. Le groupe va les chercher dans un ancien dépôt de l’armée, une bibliothèque hantée et un marais lointain. Dans le marais, il retrouve la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui avait attaqué sa prison.
        </p>
        <p>
          Chaque fois que le groupe s’absente, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un employé apprécié de tout le chantier, endommage le navire en secret. Au retour de chaque voyage, les personnages peuvent découvrir un indice contre lui.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          L’Espoir décolle en pleine tempête et traverse pendant une nuit le Vide, l’espace obscur qui sépare Nirn des lunes. Le chant de la grosse pierre y attire des Daedra, les démons de ce monde, qui montent à bord. Quelqu’un doit aussi sortir réparer la coque, au bout d’une corde.
        </p>
        <p>
          Au matin, le navire atteint Masser. S’il est en assez bon état, il se pose. Sinon, il s’écrase, et les personnages sortent vivants de l’épave. L’acte IV commence lorsqu’ils abaissent la passerelle.
        </p>
      </BookSection>

      <BookSection title="La date du départ">
        <p>
          Au scénario 10, Irius explique aux personnages pourquoi le départ ne peut être ni avancé ni repoussé. Les informations suivantes vous aideront à répondre aux questions des joueurs.
        </p>
        <p>
          Une fois par mois, à la nouvelle lune, Masser est invisible pendant trois jours. Rien n’arrêtera alors le géant, qui marchera trois jours et trois nuits de suite et mêlera tant d’histoires que le monde des personnages cessera d’exister. Le phénomène ne s’est pas produit le mois précédent, car le Thalmor venait à peine d’achever le géant au moment de la bataille d’Anvil. Cette nouvelle lune est donc la première.
        </p>
        <p>
          Par ailleurs, un navire ne peut monter vers Masser qu’un seul soir par mois, lorsque la petite lune, Secunda, passe juste devant la grande. Ce mois-ci, ce soir tombe deux jours avant la nouvelle lune. Le groupe part à cette date quoi qu’il arrive, et ses choix déterminent l’état du navire.
        </p>
        <p>
          Le retour n’est soumis à aucune date. Nirn, bien plus grosse que les lunes, attire le navire, qui n’a qu’à se laisser descendre.
        </p>
      </BookSection>

      <BookSection title="Informations à noter">
        <BookHeading>Quelles promesses le groupe a-t-il faites ?</BookHeading>
        <p>
          Sur la feuille de chacun des cinq puissants, inscrivez ce qu’il apporte, ce que le groupe lui a promis et ce qui romprait l’accord. Tant que l’accord tient, l’allié soutient le chantier. S’il est rompu, il se retire avec ses ouvriers.
        </p>
        <p>
          Au scénario 10, les alliés indiquent aussi ce qu’ils veulent faire de la machine après la victoire. Certains souhaitent la détruire, d’autres la conserver. Notez la réponse exacte des joueurs, car elle leur sera rappelée au scénario 15.
        </p>
        <BookHeading>Quel est l’état du navire ?</BookHeading>
        <p>
          Il est mesuré par la Coque, décrite ci-dessous. Si elle est trop faible à l’arrivée, le navire s’écrase sur la lune et le retour des personnages est compromis.
        </p>
        <BookHeading>Qui monte à bord ?</BookHeading>
        <p>
          Calara, Silene et l’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, qui a réparé le navire, sont du voyage dans tous les cas. Irius embarque s’il a survécu à un accident du scénario 11, et Vedran s’il est resté l’allié du groupe. Tous peuvent apporter leur aide sur la lune.
        </p>
        <BookHeading>Quelle est l’ancre de chaque personnage ?</BookHeading>
        <p>
          Juste après le décollage, au scénario 12, demandez à chaque joueur quel lieu ou quelle personne son personnage cherche du regard en quittant Nirn. C’est son <strong>ancre</strong>. Notez-la, car elle sert jusqu’à la dernière séance.
        </p>
        <BookHeading>De quels avantages l’ennemi dispose-t-il ?</BookHeading>
        <p>
          Trois événements de cet acte influencent la bataille finale : la fuite de Larethil et la prise du verre enchanté par ses soldats, au scénario 11, puis la marque laissée sur le navire par un démon, au scénario 12. Leurs effets sont décrits dans l’introduction de l’<Link href={scenarioHref('act-iv')}>acte IV</Link>.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque mesure la solidité du navire. Elle commence à 6. Chaque dommage subi par le navire est une avarie, qui lui fait perdre 1 point. Avant le décollage, la Coque ne descend jamais au-dessous de 2.
          </p>
          <p>
            Le navire peut avoir jusqu’à trois avaries dès le début du scénario 11. Comptez-en une pour chacune des situations suivantes :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>le groupe a refusé toutes les alliances du scénario 8 ;</li>
            <li>la pierre d’Anvil est fêlée ;</li>
            <li>des artisans sont partis avec la flotte au scénario 10.</li>
          </ul>
          <p>
            Chaque sabotage non remarqué en ajoute ensuite une. À l’arrivée, une Coque d’au moins 2 est nécessaire pour se poser sans dommage et pouvoir repartir.
          </p>
        </RuleBox>
        <RuleBox title="L’armée du Thalmor" label="Règle">
          <p>
            À partir du scénario 10, une armée du Thalmor cherche le chantier. Représentez sa progression par une horloge de huit crans, placée à la vue de tous. Lorsque le groupe perd du temps ou laisse une piste, cochez un cran. Annoncez toujours aux joueurs le coût d’une décision avant qu’ils ne la prennent.
          </p>
          <p>
            Le scénario 10 ne peut pas faire cocher plus de deux crans. Au scénario 11, les trois voyages en coûtent cinq à eux seuls. Certains choix modifient ce compte :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>si le groupe conserve la lettre de Livia, une messagère du scénario 10 qui transportait un rapport sur l’armée, l’horloge compte neuf crans au lieu de huit ;</li>
            <li>au début du scénario 11, effacez un cran si le groupe a encore au moins deux alliés ;</li>
            <li>au même moment, cochez un cran s’il s’est brouillé avec le propriétaire du bastion.</li>
          </ul>
          <p>
            Lorsque tous les crans sont cochés, l’armée encercle le bastion. Le navire subit une avarie supplémentaire et décolle sous les flèches. Si le groupe a envoyé la flotte de l’Empire attaquer Alinor au scénario 10, l’armée est rentrée défendre sa capitale et rien ne se produit.
          </p>
        </RuleBox>
        <RuleBox title="Le fragment et le cœur" label="Rappel">
          <p>
            Veillez à ce que les joueurs distinguent les deux pierres bleues. <strong>Le fragment</strong>, gros comme un pouce, provient de la ruine de l’acte II et sert de clé au Pylône. <strong>Le cœur</strong>, la grosse pierre d’Anvil, est installé au milieu du navire et le fait voler. Rapprochées, les deux pierres se mettent à chanter, le fragment sur une note plus aiguë.
          </p>
        </RuleBox>
        <RuleBox title="Le bastion et le géant" label="Conseil">
          <p>
            Le bastion est le premier foyer du groupe. Laissez les joueurs lui donner un nom, choisir leurs chambres et faire la connaissance de ses occupants, comme le cuisinier. Le sabotage aura d’autant plus de poids qu’ils y seront attachés.
          </p>
          <p>
            Ne montrez jamais le Numidium en entier. Au scénario 8, un témoin rapporte qu’une patrouille a aperçu un bras de métal dans la brume. Au scénario 10, les personnages distinguent un pied dans le fleuve, puis un genou.
          </p>
        </RuleBox>
        <RuleBox title="Difficulté et progression" label="Règle">
          <p>
            Les DD de cet acte vont de 12 à 16, et une compétence peut atteindre 8. À la fin du scénario 12, qui conclut l’acte, chaque personnage gagne +1 dans une compétence supplémentaire.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
