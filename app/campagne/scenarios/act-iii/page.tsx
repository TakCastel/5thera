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
          Cet acte commence dans les couloirs d’un palais et finit au-dessus des nuages. Entre les deux, les personnages vont devenir constructeurs de navire.
        </p>
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire. Dans une ruine, ils ont trouvé les plans d’un navire capable de voler jusqu’à Masser, la plus grande des deux lunes. Ils savent que leurs ennemis, les Hauts-Elfes du Thalmor, veulent y aller aussi. Ils ne savent pas encore pourquoi.
        </p>
        <p>
          Pendant cet acte, ils le découvrent. Le Thalmor a reconstruit le Numidium, un géant de métal qu’aucune arme ne peut blesser, et il l’envoie contre l’Empire. Sur Masser, il y a une très vieille machine, la seule chose au monde qui puisse l’arrêter.
        </p>
        <p>
          Il faut donc construire le navire, et vite. Les personnages cherchent des alliés, des ouvriers et des pièces, et ils finissent par décoller. À chaque étape, on les aide en échange d’une promesse. Notez bien ces promesses, car on viendra leur en reparler.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <BookHeading>Le géant qui mélange les histoires</BookHeading>
        <p>
          Le Numidium a été construit il y a des milliers d’années par les Dwemers, un peuple d’ingénieurs disparu. Plus tard, l’homme qui a fondé l’Empire s’en est servi pour conquérir le continent. Le géant a fini en morceaux. L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, le grand méchant de la campagne, a retrouvé ces morceaux et les a remontés près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Ce géant est très fort, et en plus il dérègle le monde autour de lui. Quand il passe quelque part, une même nuit peut se dérouler de deux façons différentes en même temps. Le matin, des voisins ne se souviennent plus de la même chose, et ils ont tous raison. Au bout de quelques heures, le monde garde une des deux versions et oublie l’autre.
        </p>
        <BookHeading>Pourquoi la lune l’arrête</BookHeading>
        <p>
          Dans l’univers de la campagne, ce sont les deux lunes qui obligent le monde à n’avoir qu’une seule histoire. Imaginez une corde qui retient un bateau au quai. Le bateau, c’est le monde. La corde, ce sont les lunes.
        </p>
        <p>
          Quand Masser brille dans le ciel, elle tire sur la corde et le géant ne peut plus bouger. Dès qu’elle se couche ou qu’un nuage la cache, il repart. La machine qui se trouve sur Masser commande les lunes. Si on la réveille, elle peut tenir le géant même quand on ne voit pas la lune.
        </p>
        <BookHeading>Ce que Vaelion veut faire là-haut</BookHeading>
        <p>
          Vaelion était professeur de magie, et il a perdu presque tous ses élèves pendant la guerre contre l’Empire. Avec la machine, il veut choisir une autre histoire du monde, dans laquelle l’Empire n’a jamais existé. Il a déjà un navire volant, et il lui manque la clé de la machine. C’est le petit cristal bleu que les personnages ont trouvé dans la ruine.
        </p>
        <p>
          Il a donc besoin que le groupe arrive sur la lune avec cette clé, pour la lui prendre. Par contre, il ne veut pas qu’il en revienne. Il a placé un saboteur sur le chantier pour abîmer le navire, et il envoie une armée pour que les ouvriers travaillent trop vite.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          À la fin de l’acte II, le contact du groupe a écrit aux mages de la capitale pour annoncer sa visite. Il pensait bien faire. Mais au palais, on ouvre le courrier des mages, et maintenant tout le monde est au courant.
        </p>
        <p>
          Jusqu’ici, les personnages se cachaient. Tout à coup, des gens très puissants veulent les recevoir. Lisez ce texte aux joueurs pour leur faire sentir le changement.
        </p>
        <ALire>
          <p>
            Il y a six semaines, vous mangiez de la soupe froide derrière des barreaux. Aujourd’hui, vous êtes assis dans une salle chauffée et on vous a servi du vin. En face de vous, il y a des gens qui possèdent des forts et des navires. Ils se taisent, parce que c’est vous qui parlez.
          </p>
          <p>
            L’un d’eux a posé une feuille sur la table, avec une plume. Chaque fois que vous vous arrêtez pour respirer, il la pousse un peu vers vous. Dehors, dans la cour, un cavalier part au galop.
          </p>
        </ALire>
        <BookHeading>Les cinq personnes qui proposent leur aide</BookHeading>
        <p>
          On les rencontre au scénario 8, et on les retrouve jusqu’à la fin de la campagne. Prenez une feuille pour chacune.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande une partie de la Légion, l’armée de l’Empire. Elle est sûre que les Hauts-Elfes vont refaire la guerre, et elle veut des rapports réguliers.</li>
          <li>Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> aide à gouverner l’Empire. Il ferait n’importe quoi pour éviter une guerre, alors il veut que tout reste secret. C’est lui qui avait fait enfermer Ammar, le comptable du scénario 1.</li>
          <li>La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> étudie l’éthérium, la pierre magique dont est fait le petit cristal. Elle travaille pour le Synode, une grande école de mages.</li>
          <li><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est espionne pour le Collège des Murmures, l’école rivale de celle de Calara. Les deux femmes ne se supportent pas.</li>
          <li><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est un Elfe noir. Il représente une grande famille de son pays, Morrowind, et il voudrait lui rapporter une copie du journal des Dwemers.</li>
        </ul>
      </BookSection>

      <BookSection title="Les cinq scénarios">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          Le groupe a deux jours pour rencontrer ces cinq personnes et choisir avec qui il s’allie. Il peut s’entendre avec plusieurs d’entre elles, ou refuser tout le monde. S’il n’a aucun protecteur, le Conseil qui dirige l’Empire lui prendra ses plans.
        </p>
        <p>
          À la fin, il s’installe dans une forteresse discrète avec une immense cave. C’est là qu’on construira le navire. Dans la suite, on appelle cet endroit « le bastion ». Les alliés du groupe ont aussi retrouvé une vieille coque dwemer dans un hangar de l’Empire, et elle ressemble beaucoup à celle des plans.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          Pour voler, le navire a besoin d’une grosse pierre d’éthérium. Il y en a une à Anvil, un port de l’ouest, où les douaniers l’ont prise au Thalmor sans savoir ce que c’était. Le groupe attend qu’on la lui donne quand la flotte des Hauts-Elfes attaque la ville.
        </p>
        <p>
          Pendant la bataille, des voleurs du Thalmor emportent la pierre. Au même moment, quarante habitants sont coincés dans un bâtiment en feu. Les joueurs doivent choisir où courir. De toute façon, ils repartiront avec la pierre, mais elle sera peut-être fêlée.
        </p>
        <p>
          C’est aussi là que les joueurs entendent Vaelion pour la première fois. Sa voix sort de l’eau du port et demande aux habitants de se rendre. Le soir, Serena laisse partir le groupe avec la pierre. En échange, son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, ira vivre au bastion pour embaucher les ouvriers, et il lui racontera tout ce qui s’y passe.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          Sur la route du retour, le groupe voit passer le Numidium dans la brume. Le lendemain matin, la moitié des personnages se souvient d’une nuit, et l’autre moitié d’une nuit différente. Ils devront décider ensemble laquelle est la vraie, et quelqu’un en paiera le prix.
        </p>
        <p>
          Au bastion, ils rencontrent <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>. Ce savant étudie les Mananautes, des explorateurs que l’Empire envoyait autrefois dans le ciel. Avec lui, ils comprennent que la lune arrête le géant et qu’il faut aller réveiller la machine de Masser. On fixe la date du départ.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          Le chantier avance, et le navire porte maintenant un nom, l’Espoir de Cyrodiil. Il lui manque encore trois pièces. Le groupe va les chercher dans un vieux dépôt de l’armée, dans une bibliothèque hantée et dans un marais. Au fond du marais, il retrouve la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’elfe qui avait attaqué sa prison au scénario 1.
        </p>
        <p>
          Chaque fois que les personnages s’absentent, quelqu’un abîme le navire en cachette. C’est <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, un nouvel employé que tout le monde trouve très gentil. Au retour de chaque voyage, les joueurs peuvent trouver un indice.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          Le navire décolle en pleine tempête et vole toute la nuit dans le Vide, le grand espace noir qui entoure le monde. En chemin, il est attaqué par des Daedra, les démons de cet univers, attirés par le chant de la grosse pierre. Il faut aussi que quelqu’un sorte réparer la coque au bout d’une corde.
        </p>
        <p>
          Au matin, le navire arrive sur Masser. S’il n’est pas trop abîmé, il se pose. Sinon, il s’écrase, mais les personnages survivent. L’acte IV commence quand ils ouvrent la porte.
        </p>
      </BookSection>

      <BookSection title="Pourquoi on ne peut pas partir un autre jour">
        <p>
          Vos joueurs vous poseront la question. Irius leur répond au scénario 10, et voici l’explication pour vous.
        </p>
        <p>
          Une fois par mois, c’est la nouvelle lune : on ne voit plus du tout Masser pendant trois jours. Rien n’arrêtera donc le géant. Il marchera trois jours et trois nuits de suite, et il mélangera tellement d’histoires que le monde ne pourra plus revenir en arrière.
        </p>
        <p>
          Un joueur malin demandera pourquoi ce n’est pas déjà arrivé le mois d’avant. À ce moment-là, c’était la bataille d’Anvil, et le Thalmor n’avait pas fini de remonter le géant. Cette nouvelle lune sera sa première.
        </p>
        <p>
          Et le navire ne peut faire le voyage qu’un seul soir par mois, quand la petite lune, Secunda, passe juste devant la grande. Ce mois-ci, ça tombe deux jours avant la nouvelle lune. Le mois suivant, il sera trop tard. Le groupe part donc ce soir-là, quoi qu’il arrive. Ce que les joueurs peuvent changer, c’est l’état du navire.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <BookHeading>Qu’ont-ils promis, et à qui ?</BookHeading>
        <p>
          Pour chacune des cinq personnes du scénario 8, écrivez ce qu’elle donne, ce que le groupe lui a promis et ce qui la fâcherait. Tant que l’accord tient, elle aide le groupe. S’il casse, elle s’en va avec ses ouvriers.
        </p>
        <p>
          Au scénario 10, les alliés diront aussi ce qu’ils veulent qu’on fasse de la machine après la victoire. Les uns veulent la détruire, les autres la garder. Notez la réponse des joueurs mot pour mot. Au scénario 15, tout le monde s’en souviendra.
        </p>
        <BookHeading>Dans quel état est le navire ?</BookHeading>
        <p>
          C’est un chiffre, la Coque. Il est expliqué juste en dessous. S’il est trop bas à l’arrivée, le navire s’écrase sur la lune, et les personnages auront du mal à rentrer.
        </p>
        <BookHeading>Qui monte à bord ?</BookHeading>
        <p>
          Calara, Silene et l’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, qui a réparé le navire, partent dans tous les cas. Irius vient s’il a survécu à un accident du scénario 11, et Vedran s’il est resté l’allié du groupe. Tous peuvent aider sur la lune.
        </p>
        <BookHeading>À quoi pensent-ils en partant ?</BookHeading>
        <p>
          Pendant le décollage, au scénario 12, demandez à chaque joueur quel lieu ou quelle personne son personnage cherche des yeux en bas. On appelle ça son ancre. Écrivez-la, elle servira jusqu’à la dernière séance.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="La Coque du navire" label="Règle">
          <p>
            La Coque montre si le navire est solide. Elle commence à 6. Chaque fois que le navire est abîmé, on dit qu’il a une avarie, et la Coque perd 1 point. Avant le décollage, elle ne peut pas descendre sous 2.
          </p>
          <p>
            Avant même le début du scénario 11, le navire peut déjà avoir trois avaries. Comptez-en une si le groupe a refusé toutes les alliances du scénario 8, une si la pierre d’Anvil est fêlée, et une si des artisans sont partis avec la flotte au scénario 10. Ensuite, chaque sabotage que personne ne remarque en ajoute une.
          </p>
          <p>
            Pour se poser sans casse et pour pouvoir rentrer, il faut qu’il reste au moins 2 points de Coque.
          </p>
        </RuleBox>
        <RuleBox title="L’armée qui cherche le bastion" label="Règle">
          <p>
            À partir du scénario 10, une armée du Thalmor cherche l’endroit où l’on construit le navire. Dessinez un cercle coupé en huit cases et posez-le sur la table. C’est l’horloge. Quand le groupe perd du temps ou laisse une piste, cochez une case.
          </p>
          <p>
            Au scénario 10, vous ne pouvez pas en cocher plus de deux. Au scénario 11, les trois voyages en prennent cinq à eux seuls. Dites toujours aux joueurs combien de cases une décision va leur coûter.
          </p>
          <p>
            Quelques choix changent le compte. Au scénario 10, une messagère nommée Livia porte une lettre sur les mouvements de l’armée. Si le groupe garde cette lettre, l’horloge a neuf cases au lieu de huit. Au début du scénario 11, effacez une case si le groupe a encore au moins deux alliés, et cochez-en une s’il s’est fâché avec celui qui lui prêtait le bastion.
          </p>
          <p>
            Quand tout est coché, l’armée encercle le bastion. Le navire a une avarie de plus et il décolle sous les flèches. Si le groupe avait envoyé la flotte de l’Empire attaquer Alinor au scénario 10, l’armée est rentrée défendre sa capitale et il ne se passe rien.
          </p>
        </RuleBox>
        <RuleBox title="Les deux pierres bleues" label="Pour s’y retrouver">
          <p>
            Tout le monde les confond, alors expliquez-le bien aux joueurs. La petite pierre vient de la ruine de l’acte II. Elle est grosse comme un pouce, on l’appelle « le fragment », et elle sert de clé à la machine de la lune.
          </p>
          <p>
            La grosse vient d’Anvil. On l’appelle « le cœur », parce qu’on l’installe au milieu du navire et qu’elle le fait voler. Quand on approche les deux pierres l’une de l’autre, elles se mettent à chanter, et la petite chante plus aigu.
          </p>
        </RuleBox>
        <RuleBox title="Pour bien mener cet acte" label="Conseil">
          <p>
            Prenez votre temps avec le bastion. C’est la première maison du groupe. Laissez les joueurs lui donner un nom, choisir leur chambre et baptiser le cuisinier. S’ils aiment cet endroit, le sabotage les mettra vraiment en colère.
          </p>
          <p>
            Montrez très peu le Numidium. Au scénario 8, quelqu’un raconte qu’une patrouille a vu un bras de métal dans la brume. Au scénario 10, les personnages aperçoivent un genou. Il fait plus peur quand on ne le voit pas en entier.
          </p>
          <p>
            Le chiffre à atteindre aux dés, le DD, va de 12 à 16. Une compétence peut monter jusqu’à 8. À la fin du scénario 12, chaque personnage gagne +1 dans une compétence de plus que d’habitude, parce que l’acte est fini.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
