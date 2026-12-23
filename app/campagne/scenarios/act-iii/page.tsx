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

      <BookSection title="L’essentiel">
        <p>
          Il fut un temps où l’Empire envoyait des explorateurs vers les lunes. On les appelait les Mananautes. Leurs voyages dévoraient tant de magie qu’on y a renoncé, et depuis des siècles, plus personne n’a quitté le monde. Vos joueurs vont le faire à la fin de cet acte, à bord d’un navire qu’ils auront construit dans une cave.
        </p>
        <p>
          Quand il commence, ils arrivent à la Cité impériale, la capitale de l’Empire, avec les plans d’un navire volant trouvés dans une ruine. Ils savent que leurs ennemis, les Hauts-Elfes du Thalmor, veulent atteindre Masser, la grande lune rouge. Ils ignorent pourquoi, et ils veulent y être les premiers.
        </p>
        <p>
          Ils vont découvrir la raison en la voyant marcher. Le Thalmor a reconstruit le Numidium, un géant de métal qu’aucune arme ne blesse, et il l’envoie contre l’Empire. La seule chose au monde qui puisse l’arrêter est une très vieille machine, et elle se trouve sur Masser. Il faut des alliés, des ouvriers, des pièces, et tout doit être prêt en trois semaines. Chaque aide se paie d’une promesse. Notez-les toutes, car ceux qui les ont reçues viendront en reparler.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <BookHeading>Le géant qui mélange les histoires</BookHeading>
        <p>
          Les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années, avaient construit le Numidium. Tiber Septim, le fondateur de l’Empire, s’en est servi pour conquérir le continent. Il a été détruit il y a plus de deux cents ans, et l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, l’ennemi de toute la campagne, a passé sa vie à en rassembler les morceaux près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Partout où marche ce géant, une même nuit peut se dérouler de deux façons à la fois. Au matin, des voisins se souviennent de choses contraires, et ils ont tous raison. Au bout de quelques heures, le monde garde une des deux versions et oublie l’autre, avec ceux qui ne vivaient que dans celle-là.
        </p>
        <BookHeading>Pourquoi la lune l’arrête</BookHeading>
        <p>
          Les deux lunes obligent le monde à n’avoir qu’une seule histoire, comme une corde retient un bateau à son quai. Quand Masser brille dans le ciel, elle tire sur la corde, et le géant ne peut plus bouger. Dès qu’elle se couche ou qu’un nuage la cache, il repart. La machine de Masser, le Pylône d’Aetherius, commande les lunes. Si on la réveille, elle peut retenir le géant même quand on ne voit plus la lune.
        </p>
        <BookHeading>Ce que Vaelion veut faire là-haut</BookHeading>
        <p>
          Vaelion enseignait la magie, et il a perdu presque tous ses élèves dans la guerre contre l’Empire. Avec le Pylône, il compte remplacer l’histoire du monde par une autre, où l’Empire n’a jamais existé et où ses élèves sont en vie. Il a déjà un navire volant. Il lui manque la clé de la machine, le petit cristal bleu que les personnages ont trouvé dans la ruine.
        </p>
        <p>
          Il a donc intérêt à ce que le groupe atteigne la lune avec cette clé, et à ce qu’il ne puisse pas en revenir. C’est pour cela qu’un saboteur travaille sur le chantier, et qu’une armée approche pour que les ouvriers se pressent et fassent des erreurs.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          À la fin de l’acte II, le contact du groupe a écrit aux mages de la capitale pour annoncer sa visite. Il croyait bien faire. Mais au palais, on ouvre le courrier des mages, et la nouvelle a fait le tour des bureaux avant l’arrivée des personnages. Lisez ce texte pour le dernier soir de leur voyage.
        </p>
        <ALire>
          <p>
            Demain, vous serez à la Cité impériale. Ce soir, l’auberge est pleine, on a poussé les tables, et vous partagez la vôtre avec un marchand de vin qui a de la sauce sur la manche. Il livre ses tonneaux au palais, et il meurt d’envie de raconter quelque chose.
          </p>
          <p>
            Il regarde la table d’à côté, puis il se penche vers vous. « Je le tiens d’un commis, alors gardez-le pour vous. Là-haut, ils attendent des voyageurs qui arrivent de l’ouest avec les plans d’un navire. Un navire qui vole. Ils se disputent déjà pour les recevoir. »
          </p>
          <p>
            Il trempe son pain, puis il vous regarde mieux. « Vous venez de l’ouest, vous. Vous ne les auriez pas croisés ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs lui répondre. L’histoire n’est pas encore sortie du palais, et personne n’y parle de la lune. Il y a six semaines, les personnages mangeaient la soupe d’une prison. Demain, une légate et un conseiller de l’Empire voudront leur parler avant tous les autres.
        </p>
        <BookHeading>Les cinq personnes qui proposent leur aide</BookHeading>
        <p>
          Elles entrent en scène au scénario 8 et restent jusqu’à la fin de la campagne. Prenez une feuille pour chacune.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande une partie de la Légion, l’armée de l’Empire. Elle est sûre que les Hauts-Elfes vont refaire la guerre, et elle veut des rapports réguliers.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> aide à gouverner l’Empire. Il ferait n’importe quoi pour éviter une guerre, et il exige le secret. C’est lui qui avait fait enfermer Ammar, le comptable du scénario 1.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> étudie l’éthérium, la pierre magique dont est fait le petit cristal. Elle travaille pour le Synode, une grande école de mages.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour le Collège des Murmures, l’école rivale. Calara et elle ne se supportent pas.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un Elfe noir, représente une grande famille de Morrowind. Il voudrait lui rapporter une copie du journal des Dwemers.</li>
        </ul>
      </BookSection>

      <BookSection title="Les cinq scénarios">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          Le groupe a deux jours pour rencontrer ces cinq personnes et choisir ses alliés. Il peut s’entendre avec plusieurs d’entre elles ou les refuser toutes. Mais s’il n’a aucun protecteur, le Conseil des Anciens, qui dirige l’Empire, lui prendra ses plans.
        </p>
        <p>
          Il s’installe ensuite dans une forteresse discrète, au-dessus d’une cave assez grande pour contenir un navire. Dans la suite, on appelle cet endroit « le bastion ». On retrouve aussi, dans un hangar de l’Empire, une vieille coque dwemer qui dort là depuis deux siècles et qui ressemble beaucoup à celle des plans.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          Pour voler, le navire a besoin d’une grosse pierre d’éthérium. Les douaniers d’Anvil, un port de l’ouest, en ont saisi une au Thalmor sans savoir ce que c’était. Le groupe attend qu’on la lui remette, au milieu des pêcheurs et des enfants du port, quand la flotte des Hauts-Elfes apparaît à l’horizon.
        </p>
        <p>
          Pendant la bataille, la voix de Vaelion sort de l’eau et demande aux habitants de se rendre. Des voleurs emportent la pierre, et au même moment, quarante personnes se retrouvent enfermées dans un bâtiment en feu. Quel que soit leur choix, les personnages repartiront avec la pierre, mais elle sera peut-être fêlée.
        </p>
        <p>
          Le soir, Serena les laisse l’emporter à une condition. Son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, ira vivre au bastion pour embaucher les ouvriers, et il lui racontera tout ce qui s’y passe.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          Sur la route du retour, le Numidium sort de la brume devant une auberge. Le lendemain, la moitié des personnages a vu mourir une femme pendant la nuit, et l’autre moitié a joué aux cartes avec elle jusqu’à l’aube. Le monde ne gardera que la nuit qu’ils décideront de raconter ensemble, et chacune coûte quelque chose.
        </p>
        <p>
          Au bastion, ils rencontrent <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, un savant qui étudie les Mananautes depuis vingt ans sans avoir jamais quitté le sol. Il comprend avec eux que la lune arrête le géant, et qu’il faut aller réveiller le Pylône. On fixe le soir du départ.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          Le navire s’appelle maintenant l’Espoir de Cyrodiil, et il lui manque trois pièces. Le groupe va les chercher dans un vieux dépôt de l’armée, dans une bibliothèque hantée et dans un marais lointain, où il retombe sur la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’elfe qui avait attaqué sa prison.
        </p>
        <p>
          Chaque fois qu’il s’absente, quelqu’un abîme le navire en cachette. C’est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un employé que tout le monde trouve très gentil. Au retour de chaque voyage, les joueurs peuvent trouver un indice contre lui.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          L’Espoir décolle en pleine tempête et vole toute la nuit dans le Vide, le grand espace noir qui sépare le monde des lunes. Des Daedra, les démons de cet univers, entendent chanter la grosse pierre et montent à bord. Quelqu’un devra aussi sortir réparer la coque au bout d’une corde.
        </p>
        <p>
          Au matin, le navire atteint Masser. S’il a tenu bon, il se pose. Sinon, il s’écrase, et les personnages sortent vivants d’une épave. L’acte IV commence quand ils ouvrent la porte.
        </p>
      </BookSection>

      <BookSection title="Pourquoi on ne peut pas partir un autre jour">
        <p>
          Vos joueurs poseront la question, et Irius leur répondra au scénario 10. Voici de quoi l’aider.
        </p>
        <p>
          Une fois par mois vient la nouvelle lune, et on ne voit plus du tout Masser pendant trois jours. Rien n’arrêtera alors le géant. Il marchera trois jours et trois nuits de suite, et il mélangera tant d’histoires que le monde ne retrouvera plus la sienne. Ce n’est pas arrivé le mois précédent, parce que le Thalmor venait à peine de finir le géant quand a eu lieu la bataille d’Anvil. Cette nouvelle lune sera la première.
        </p>
        <p>
          Le navire, de son côté, ne peut faire la traversée qu’un seul soir par mois, quand la petite lune, Secunda, passe juste devant la grande. Ce mois-ci, c’est deux jours avant la nouvelle lune. Le groupe part donc ce soir-là quoi qu’il arrive, et ses choix décident de l’état du navire.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <BookHeading>Qu’ont-ils promis, et à qui ?</BookHeading>
        <p>
          Sur la feuille de chacune des cinq personnes, écrivez ce qu’elle donne, ce que le groupe lui a promis et ce qui la fâcherait. Tant que l’accord tient, elle aide le chantier. S’il se rompt, elle s’en va avec ses ouvriers.
        </p>
        <p>
          Au scénario 10, les alliés diront aussi ce qu’ils veulent faire de la machine après la victoire. Certains voudront la détruire, d’autres la garder. Notez la réponse des joueurs mot pour mot, car on la leur rappellera au scénario 15.
        </p>
        <BookHeading>Dans quel état est le navire ?</BookHeading>
        <p>
          La réponse est un chiffre, la Coque, expliqué dans l’encadré plus bas. S’il est trop faible à l’arrivée, le navire s’écrase sur la lune, et les personnages auront du mal à rentrer.
        </p>
        <BookHeading>Qui monte à bord ?</BookHeading>
        <p>
          Calara, Silene et l’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, qui a réparé le navire, partent dans tous les cas. Irius vient s’il a survécu à un accident du scénario 11, et Vedran s’il est resté l’allié du groupe. Tous peuvent aider sur la lune.
        </p>
        <BookHeading>Qui ou quoi laissent-ils derrière eux ?</BookHeading>
        <p>
          Pendant le décollage, au scénario 12, demandez à chaque joueur quel lieu ou quelle personne son personnage cherche des yeux en bas. On appelle cela son ancre. Écrivez-la, elle servira jusqu’à la dernière séance.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque montre si le navire est solide. Elle commence à 6. Chaque fois que le navire est abîmé, on dit qu’il a une avarie, et la Coque perd 1 point. Avant le décollage, elle ne descend jamais sous 2.
          </p>
          <p>
            Le navire peut avoir trois avaries avant même le début du scénario 11. Comptez-en une pour chacune de ces situations :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>le groupe a refusé toutes les alliances du scénario 8 ;</li>
            <li>la pierre d’Anvil est fêlée ;</li>
            <li>des artisans sont partis avec la flotte au scénario 10.</li>
          </ul>
          <p>
            Ensuite, chaque sabotage que personne ne remarque en ajoute une. À l’arrivée, il faut au moins 2 points de Coque pour se poser sans casse et pouvoir rentrer.
          </p>
        </RuleBox>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            À partir du scénario 10, une armée du Thalmor cherche l’endroit où l’on construit le navire. Dessinez un cercle coupé en huit cases et posez-le sur la table. C’est l’horloge. Quand le groupe perd du temps ou laisse une piste, cochez une case, et annoncez toujours aux joueurs combien une décision va leur en coûter.
          </p>
          <p>
            Au scénario 10, vous ne pouvez pas en cocher plus de deux. Au scénario 11, les trois voyages en prennent cinq à eux seuls. Certains choix changent le compte :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>si le groupe garde la lettre de Livia, une messagère du scénario 10 qui transportait un rapport sur l’armée, l’horloge a neuf cases au lieu de huit ;</li>
            <li>au début du scénario 11, effacez une case si le groupe a encore au moins deux alliés ;</li>
            <li>au même moment, cochez-en une s’il s’est fâché avec celui qui lui prêtait le bastion.</li>
          </ul>
          <p>
            Quand tout est coché, l’armée encercle le bastion. Le navire a une avarie de plus et il décolle sous les flèches. Si le groupe a envoyé la flotte de l’Empire attaquer Alinor au scénario 10, l’armée est rentrée défendre sa capitale et il ne se passe rien.
          </p>
        </RuleBox>
        <RuleBox title="Les deux pierres bleues" label="Pour s’y retrouver">
          <p>
            Vos joueurs vont les confondre, prenez les devants. La petite, grosse comme un pouce, vient de la ruine de l’acte II. On l’appelle « le fragment », et c’est la clé du Pylône.
          </p>
          <p>
            La grosse vient d’Anvil. On l’appelle « le cœur », parce qu’on l’installe au milieu du navire et qu’elle le fait voler. Quand on approche les deux pierres l’une de l’autre, elles se mettent à chanter, et la petite chante plus aigu.
          </p>
        </RuleBox>
        <RuleBox title="Faites aimer le bastion et montrez peu le géant" label="Conseil">
          <p>
            Le bastion est la première maison du groupe. Laissez les joueurs lui donner un nom, choisir leur chambre et se disputer avec le cuisinier. Plus ils y seront attachés, plus le sabotage les mettra en colère.
          </p>
          <p>
            Le Numidium, lui, doit rester plus grand que ce qu’on peut en voir. Au scénario 8, quelqu’un raconte qu’une patrouille a aperçu un bras de métal dans la brume. Au scénario 10, les personnages distinguent un pied dans le fleuve, puis un genou. Laissez-les imaginer le reste.
          </p>
          <p>
            Le chiffre à atteindre aux dés, le DD, va de 12 à 16, et une compétence peut monter jusqu’à 8. À la fin du scénario 12, chaque personnage gagne +1 dans une compétence de plus que d’habitude, parce que l’acte est fini.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
