import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Les Collines qui chassent' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="Situation">
        <p>
          Les PJ ont quatre heures de nuit pour traverser les collines de Lenclume et semer ceux qui les suivent. La{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> doit rappeler ses soldats avant le jour : depuis que
          les Rougegardes ont chassé le Domaine de leurs terres, une patrouille en armure elfique n’y passerait pas la
          matinée. Le groupe n’a donc personne à vaincre. Il doit tenir jusqu’à l’aube, sans perdre ce qu’il a pris au
          fort.
        </p>
      </BookSection>

      <ALire>
        <p>
          Vous courez jusqu’à ce que vos côtes vous fassent mal, puis vous courez encore. La pluie s’est arrêtée, et on
          entend maintenant chaque caillou qui roule. Derrière vous, les torches sortent du fort une par une. Elles se
          mettent en ligne.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <p>Reprenez vos notes du scénario 1 pour savoir qui chasse et qui accompagne les PJ.</p>
        <ul>
          <li>
            <strong>Le Thalmor</strong> les suit toujours. Il avance sans crier et communique à coups de sifflet brefs.
          </li>
          <li>
            <strong>La Légion</strong> s’ajoute si le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj> leur en veut.
            Quatre soldats furieux, qui hurlent le nom d’un camarade mort. S’il est rallié, il envoie tout le monde du
            mauvais côté.
          </li>
          <li>
            <strong><Pnj slug="srifa">S’rifa</Pnj></strong> guide le groupe si elle a été libérée et bien traitée. Une
            fois dans la nuit, elle donne +2 à un test. Sinon, elle fait la route seule.
          </li>
          <li>
            <strong><Pnj slug="ammar-al-rihad">Ammar</Pnj></strong>, s’il est là, a deux côtes cassées. Celui qui le
            soutient subit -2 en Athlétisme. Il refuse qu’on le porte.
          </li>
        </ul>
        <RuleBox title="La Distance, de 0 à 5" label="Règle">
          <p>
            Elle commence à 2 ou plus, selon la sortie choisie au scénario 1. Une réussite l’augmente de 1, un échec la
            réduit de 1. Quand un test est raté de 1 à 4 points, la Distance ne bouge pas et le groupe perd autre
            chose : une arme qui tombe, une cheville qui enfle (1d6 dégâts), un sac abandonné. Avant la scène 5, elle ne
            dépasse pas 4.
          </p>
          <p>
            <strong>À 0, une patrouille les rattrape.</strong> S’ils la battent ou lui échappent, la Distance remonte à
            2. S’ils perdent, voyez « Capturés » plus bas.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La crête.</strong> Du rocher nu qui ne garde pas les traces. La moindre silhouette s’y découpe sur
            le ciel.
          </li>
          <li>
            <strong>La ravine.</strong> Des épineux jusqu’à la taille. On s’y cache bien si l’on supporte les griffures.
          </li>
          <li>
            <strong>Le lit sec.</strong> Du sable, une marche facile, et des parois qui renvoient le son.
          </li>
          <li>
            <strong>Les bornes.</strong> Une rangée de pierres peintes en rouge marque la frontière. La Légion n’a pas le
            droit de les dépasser.
          </li>
          <li>
            <strong>La tour de guet.</strong> Effondrée, elle offre une vue parfaite. Le Thalmor y pensera aussi.
          </li>
          <li>
            <strong>Le goulet.</strong> Deux dalles inclinées, un passage pour une seule personne, un bloc en équilibre.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Trois routes</BookHeading>
        <p>
          Laissez une minute aux joueurs pour choisir. Le groupe reste ensemble, et la route décide de la suite.
        </p>
        <ul>
          <li>
            <strong>La crête</strong> fait gagner 2 de Distance en cas de réussite. Mais on les aura vus : le test de la scène 3 passe à DD 13.
          </li>
          <li>
            <strong>La ravine</strong> fait passer sous le poste de Larethil. En cas de réussite, les PJ surprennent la
            conversation de la scène 3 sans avoir à la chercher.
          </li>
          <li>
            <strong>Le lit sec</strong> est le chemin le plus sûr et le plus long. Personne n’aura le temps de souffler
            avant l’aube : pas de Santé ni de Magie rendues cette nuit.
          </li>
        </ul>
        <p>
          Demandez qui garde son armure lourde. Elle coûte -2 en Furtivité toute la nuit. Un PJ qui prend le temps
          d’envelopper les boucles de tissu supprime ce malus pour une scène.
        </p>
        <Replique de={<Pnj slug="srifa">S’rifa</Pnj>}>
          « Ils courent mieux que vous. Celle-ci propose de réfléchir mieux qu’eux. »
        </Replique>

        <BookHeading>2. Les premiers poursuivants</BookHeading>
        <p>
          Une forme apparaît derrière eux, puis une deuxième. <strong>Si la Légion est de la partie</strong>, ses quatre
          soldats arrivent les premiers. On peut courir jusqu’aux bornes rouges : ils s’arrêtent là, car entrer armés en
          Lenclume serait un acte de guerre. Un PJ dont le Savoir porte sur la politique ou la guerre le sait sans
          test. On peut aussi les lancer sur le Thalmor, en leur montrant qui a brûlé le fort (Discours DD 12). Les
          deux solutions font gagner 1 de Distance. La seconde coûte la vie à un ou deux d’entre eux, et on entend le
          combat.
        </p>
        <p>
          <strong>Si le Thalmor est seul</strong>, deux éclaireurs testent le terrain. Un bruit lancé sur l’autre
          versant (sort mineur d’Illusion, DD 10) les éloigne et fait gagner 1 de Distance. Une embuscade est possible.
          Elle rapporte une cape elfique, qui servira au scénario 3, et réduit la Distance de 1.
        </p>

        <BookHeading>3. Le ratissage</BookHeading>
        <p>
          Le Thalmor cesse de courir. Un groupe prend les hauteurs, un autre les creux, et ils avancent l’un vers
          l’autre. Les PJ doivent se terrer. C’est un test de groupe : la moitié doit réussir. Un PJ immobile entend
          Larethil passer à dix pas avec <Pnj slug="operative-elyndor">Elyndor</Pnj>, ou avec un officier si celui-ci est
          mort.
        </p>
        <Replique de={<Pnj slug="justiciar-larethil">Larethil</Pnj>}>
          « S’ils l’ont sur eux, ils ne voient pas le matin. S’ils ne l’ont pas, je veux savoir ce qu’ils ont lu. »
        </Replique>
        <p>
          Ils apprennent trois choses : le dossier compte trois feuillets, un avis de recherche part déjà vers les
          villages, et la justicière rappelle ses hommes au lever du soleil. Rester écouter plus longtemps donne aussi
          le nom de celui qui attend le dossier, « l’archimage Sul », et coûte 1 de Distance.
        </p>

        <BookHeading>4. Fenn</BookHeading>
        <ALire>
          <p>
            Un buisson d’épines respire. Dedans, un garçon en tunique de la Légion se mord le poing pour ne pas faire de
            bruit. Sa cheville est tournée dans le mauvais sens. Dans l’autre main, il serre une petite clé.
          </p>
        </ALire>
        <p>
          Fenn a dix-sept ans, il est né à Puits-Maigre, le village d’en bas, et il a déserté aux premiers cris. La clé ouvre les fers du fort : il voulait libérer un ami
          détenu et n’a pas osé redescendre. Le sifflet le plus proche est à deux cents pas.
        </p>
        <ul>
          <li>
            <strong>L’aider.</strong> Il connaît un creux à l’abri du vent où passer l’aube. Au scénario 3, le guetteur
            du village reconnaîtra le gamin et baissera sa lance.
          </li>
          <li>
            <strong>Prendre la clé et partir.</strong> Le groupe gagne 1 de Distance. Le Thalmor trouvera Fenn, et Fenn
            parlera.
          </li>
          <li>
            <strong>S’en servir d’appât.</strong> Le groupe gagne 2 de Distance. Si S’rifa est là, elle ne donne plus son +2 de toute la nuit.
          </li>
        </ul>

        <BookHeading>5. Le goulet</BookHeading>
        <p>
          C’est la meilleure occasion de casser la poursuite. Demandez au groupe un seul plan et un seul test, avec une
          compétence qui lui correspond : faire basculer le bloc (Athlétisme), effacer les traces et en ouvrir de
          fausses (Survie), projeter leurs silhouettes sur une autre crête (Illusion). Si un PJ propose de retenir
          l’ennemi seul, accordez +2 au test : il se bat trois tours contre un vétéran avant de rejoindre les autres.
        </p>

        <BookHeading>6. Le creux de l’aube</BookHeading>
        <p>
          Le ciel blanchit, et les sifflets s’éloignent. Les PJ peuvent enfin parler. Proposez à chaque joueur de poser
          une question au personnage de son voisin : c’est ici que le groupe se forme. C’est aussi le premier moment
          calme pour ouvrir le dossier.
        </p>
        <p>
          Puis S’rifa se lève et part devant, pour voir si Puits-Maigre est sûr. Si elle a tiré un
          feuillet du dossier, un PJ peut remarquer qu’elle tâte sans cesse sa doublure (Perception DD 12). Prise sur le
          fait, elle le rend contre une faveur à venir.
        </p>
        <Replique de={<Pnj slug="srifa">S’rifa</Pnj>}>
          « Ne fêtez rien. Et ne dites pas encore vos noms. Le matin, c’est l’heure où les gens posent des questions. »
        </Replique>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Prendre la crête',
            competence: 'Athlétisme',
            dd: 12,
            reussite: 'Distance +2, mais les silhouettes ont été vues : le ratissage passe à DD 13.',
            echec: 'Un archer tire. Distance -1, et 1d8 dégâts pour le dernier de la file.'
          },
          {
            situation: 'Descendre dans la ravine',
            competence: 'Furtivité',
            dd: 12,
            reussite: 'Distance +1, et les PJ entendent la conversation de Larethil sans aucun risque.',
            echec: 'Un pan de terre s’effondre. Distance -1, et les épines prennent un objet que le Thalmor trouvera.'
          },
          {
            situation: 'Suivre le lit sec',
            competence: 'Survie',
            dd: 10,
            reussite: 'Distance +1. Le groupe arrivera fatigué et sans avoir soufflé.',
            echec: 'Un bras mort, demi-tour. Distance -1, et des pas résonnent dans les parois.'
          },
          {
            situation: 'Échapper au ratissage (test de groupe)',
            competence: 'Furtivité ou Survie',
            dd: 12,
            reussite: 'La torche s’arrête, puis repart. Distance +1.',
            echec: 'Un éclaireur seul leur tombe dessus. Il faut le faire taire en deux tours, ou perdre 1 de Distance.'
          },
          {
            situation: 'Remettre Fenn debout',
            competence: 'Guérison ou Survie',
            dd: 10,
            reussite: 'Il serre les dents et suit le rythme.',
            echec: 'Il crie. Il peut marcher, mais la Distance baisse de 1.'
          },
          {
            situation: 'Casser la poursuite au goulet',
            competence: 'Selon le plan',
            dd: 12,
            reussite: 'Distance +2. Le Thalmor s’arrête, discute et repart du mauvais côté.',
            echec: 'Le plan tourne court. Distance -1, et l’auteur du plan prend 1d6 dégâts.'
          }
        ]}
      />

      <Adversaires
        titre="La patrouille (pour quatre PJ)"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Siffle pour appeler. Au quatrième tour, deux éclaireurs arrivent.' },
          { nom: 'Éclaireur', nombre: '2 ou 3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Cherche à immobiliser. Fuit à la moitié de sa Santé.' },
          { nom: 'Légionnaire de Brisegrès', nombre: '4, si Varo est hostile', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Ne dépasse pas les bornes rouges. Se rend facilement.' }
        ]}
      />

      <BookSection title="Capturés">
        <p>
          Le Thalmor veut des réponses et garde les PJ en vie. On leur met les fers du fort, pour les faire passer pour
          des prisonniers de la Légion. Ils perdent leur équipement et le dossier. Une demi-heure avant l’aube, un seul
          soldat les surveille, et quelqu’un ouvre leurs liens : Fenn, revenu avec sa clé, s’ils l’ont aidé, S’rifa dans les
          autres cas. Si les deux manquent, laissez-leur un test de Crochetage DD 12, dont l’échec réveille le soldat.
          Ils s’enfuient avec leurs vêtements, une arme volée et le feuillet de la ruine, que leur sauveur a sorti de
          l’étui. Ammar, s’il était là, a déjà été emmené.
        </p>
      </BookSection>

      <BookSection title="Fin et suites">
        <p>La Distance finale fixe le temps dont les PJ disposeront à Puits-Maigre, compté en demi-heures.</p>
        <ul>
          <li>
            <strong>5 :</strong> semés pour de bon. Trois heures, soit six crans.
          </li>
          <li>
            <strong>3 ou 4 :</strong> leurs traces descendent vers le village. Cinq crans.
          </li>
          <li>
            <strong>1 ou 2, ou après une capture :</strong> les éclaireurs ont déjà changé de vêtements. Quatre crans.
          </li>
        </ul>
        <p>
          Notez aussi le sort de Fenn, la présence d’une cape elfique et qui détient quels feuillets. Chaque PJ gagne +1
          dans une compétence utilisée avec enjeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
