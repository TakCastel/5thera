import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="Situation">
        <p>
          Les PJ sont cantonnés depuis trois jours au port d’Anvil, sur la Côte d’Or. La caisse d’éthérium qui doit
          devenir le cœur de leur vaisseau est là, sous scellés, dans l’entrepôt numéro 7. Au matin du quatrième jour, la
          flotte du Domaine aldmeri sort de la brume. La seconde Grande Guerre commence ici, et en Hauteroche au même
          moment. Le Thalmor veut le port. Il veut surtout que personne ne remarque ce qu’il est venu y prendre.
        </p>
        <ALire>
          <p>
            Vous avez pris vos habitudes. Le pain arrive avant l’aube, la vieille Odalie ramende ses filets sur les
            marches, son petit-fils compte les bateaux. Ce matin, il compte plus longtemps que d’habitude. Quand il arrive
            à trente, Odalie pose son aiguille et lui demande de rentrer.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Avant de jouer">
        <p>
          Avec les papiers de Serena ou de Daro, l’entrepôt doit s’ouvrir le lendemain, dès que le contreseing arrive.
          Sans papiers, ou chez les clandestins, le capitaine{' '}
          <Pnj slug="captain-olvar-reet">Olvar Reet</Pnj> refuse net. Il a reçu l’ordre de garder ce bâtiment
          avant tous les autres et cela le met en colère : il manque d’hommes sur les quais.
        </p>
        <p>
          <Pnj slug="sergeant-dalia-cassia">Dalia Cassia</Pnj>, si elle a survécu à l’acte I, commande l’escouade du port
          et partage la soupe des PJ. Sinon, donnez son rôle au caporal Tarn, un pêcheur engagé depuis un mois. <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, s’il a quitté les PJ en bons termes, se présente aux barricades avec son épée : le Moral de l’escouade commence à 6. S’il leur en veut, il commande la troupe de la scène 5, et il écoutera encore une offre. </p> <p> <strong>Si les PJ ont perdu le fragment de l’Airain creux,</strong> le chef de cette même troupe le porte au cou, dans un étui de plomb. Il l’ouvre pour trouver la bonne caisse, car les deux pierres se répondent. </p>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La porte du port.</strong> Un battant sur deux ferme. L’autre est bloqué par une charrette de sel.
          </li>
          <li>
            <strong>La digue.</strong> Une langue de pierre glissante, longée à marée basse par un banc d’algues.
          </li>
          <li>
            <strong>L’entrepôt numéro 7.</strong> Des murs doubles, une seule porte, et les clous qui vibrent quand on
            approche de la caisse.
          </li>
          <li>
            <strong>La halle aux filets.</strong> De la corde et du goudron jusqu’au plafond. Quarante civils s’y abritent,
            dont Odalie et l’enfant, Nilo.
          </li>
          <li>
            <strong>La chapelle de Dibella.</strong> Dernier repli, derrière les remparts.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. La veille</BookHeading>
        <p>
          Jouez la dernière soirée. Un PJ aide à empiler les sacs, un autre perd aux dés contre l’escouade. Olvar étale une
          carte et demande un avis sincère sur ses défenses. Un bon conseil rapportera un point de Moral au combat. Le
          groupe peut aussi forcer l’entrepôt cette nuit-là (Crochetage DD 14). Il aura l’éthérium avant tout le monde, et
          la scène 5 changera.
        </p>

        <BookHeading>2. La voix</BookHeading>
        <p>
          Aucun messager ne vient négocier. Une voix d’homme, calme et sans effort, sort de l’eau des seaux, des casseroles
          et du bénitier de la chapelle. Celui qui parle se nomme :{' '}
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. Les PJ ont pu lire ce nom dans le dossier scellé, et sa
          dernière phrase sur les ordres de Cassian Vel.
        </p>
        <Replique de="La voix de Vaelion Sul">
          « Habitants d’Anvil. Vos murs seront pris avant midi. Restez chez vous, et vous y serez encore ce soir. Le ciel
          n’attend pas les empires. »
        </Replique>
        <p>
          Cent miliciens regardent leurs pieds. Un PJ peut répondre avant qu’ils ne posent leurs piques.{' '}
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, arrivé dans la nuit avec les dépêches, confirme la nouvelle :
          les ports de Hauteroche brûlent aussi.
        </p>

        <BookHeading>3. Deux façons d’aider</BookHeading>
        <p>
          Olvar doit tenir deux heures pour que les familles passent les remparts. Il propose deux missions. La première
          consiste à commander l’escouade à la porte du port. L’autre est d’aller détruire trois balistes que l’ennemi
          vient d’installer sur la digue. Laissez les joueurs choisir. Un groupe séparé peut tenter les deux, avec moins de
          bras à chaque endroit.
        </p>
        <Replique de="Olvar Reet">
          « Les héros, j’en ai enterré assez. Trouvez-moi des gens qui font une chose, puis la suivante, et qui
          reviennent me dire laquelle a raté. »
        </Replique>

        <BookHeading>4a. Tenir la porte</BookHeading>
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            L’escouade commence avec <strong>5 de Moral</strong>. Trois vagues arrivent, avec deux problèmes chacune,
            puis un combat. À chaque problème, un PJ agit et un autre peut l’Aider : test DD 14, compétence selon l’action décrite. De 1 à 4
            points sous le DD, le PJ choisit entre encaisser 1d6 dégâts et perdre 1 Moral. Au-delà, l’escouade perd 1 Moral.
            Un problème que personne ne traite coûte 2 Moral. À 0, la ligne cède et se replie vers la chapelle.
          </p>
        </RuleBox>
        <ul>
          <li>
            <strong>Première vague.</strong> Un bélier avance derrière des boucliers alignés. Un milicien de seize ans jette
            sa pique et court, d’autres vont le suivre.
          </li>
          <li>
            <strong>Deuxième vague.</strong> La foudre court le long des boucliers. La charrette de sel prend feu et la
            fumée revient sur les défenseurs.
          </li>
          <li>
            <strong>Troisième vague.</strong> Des soldats passent par les toits. Une vétérane blessée reste coincée du
            mauvais côté de la barricade.
          </li>
          <li>
            <strong>Quatrième vague.</strong> Un officier vient en personne avec deux soldats. Jouez un vrai combat.
          </li>
        </ul>

        <BookHeading>4b. Les balistes de la digue</BookHeading>
        <p>
          On approche par le banc d’algues ou dans une barque, sous une bâche. Chaque baliste est à neutraliser séparément :
          retirer la goupille (Crochetage), trancher le câble tendu (Athlétisme), ou mettre le feu aux réserves
          (Destruction), ce qui détruit deux machines et donne l’alerte. L’alerte vient aussi au deuxième échec : trois
          soldats et un mage de bataille remontent la digue. Les PJ peuvent plonger ou se battre pour la dernière baliste.
          Chaque machine encore debout retire 1 Moral à la porte, tenue sans eux par Dalia ou Tarn. Si les trois restent debout, les quais tombent.
        </p>

        <BookHeading>5. L’entrepôt ou la halle</BookHeading>
        <p>
          Au plus fort de l’assaut, les deux groupes voient la même chose. Une petite troupe tourne le dos à la bataille,
          marche vers l’entrepôt numéro 7 et en force la porte. L’inquisiteur{' '}
          <Pnj slug="inquisitor-syllandil">Syllandil</Pnj> la dirige, ou un simple officier si les PJ se sont débarrassés
          de lui. Au même instant, la halle aux filets s’embrase. On entend quarante personnes frapper contre une porte
          coincée.
        </p>
        <p>
          <strong>Courir à l’entrepôt</strong> donne la caisse intacte après un court combat contre quatre soldats et leur
          chef. Olvar envoie ses derniers hommes à la halle. Ils en sortent une vingtaine de personnes. Nilo en fait
          partie, Odalie non.
        </p>
        <p>
          <strong>Ouvrir la halle</strong> sauve tout le monde si les PJ réussissent, presque tout le monde sinon. Pendant
          ce temps, la caisse est chargée sur une chaloupe. Un trait, un sort ou un plongeon suffit à l’envoyer par le
          fond. On repêche l’éthérium le soir même, fêlé : le vaisseau partira avec une avarie.
        </p>
        <p>
          <strong>Se séparer</strong> est permis. Aucune Aide n’est alors possible entre les deux équipes, et chacune
          affronte seule sa part du danger.
        </p>
        <p>
          <strong>Si les PJ ont déjà l’éthérium,</strong> l’inquisiteur trouve l’entrepôt vide et fait bloquer la porte de la
          halle. Il propose un échange : la pierre contre les quarante. Il tiendra parole, car des témoins vivants
          raconteront que l’Empire a cédé. Si le groupe accepte, la chaloupe repart avec la pierre et il reste une chance de la couler, comme ci-dessus. </p> <p> <strong>Le fragment perdu au scénario 7</strong> doit revenir aux PJ ce jour-là. À l’entrepôt, ils le prennent sur le chef de la troupe, ou il l’abandonne en reculant. S’ils ont choisi la halle, il coule avec la chaloupe et on le repêche avec la caisse. </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Répondre à la voix devant la milice',
            competence: 'Discours',
            dd: 13,
            reussite: 'L’escouade gagne 1 Moral et une réplique qu’on répétera longtemps dans le port.',
            echec: 'Un milicien rit nerveusement, puis dix s’en vont. L’escouade perd 1 Moral.'
          },
          {
            situation: 'Gagner la digue sans être vus',
            competence: 'Furtivité, test de groupe',
            dd: 13,
            reussite: 'Le premier test sur une baliste gagne +2 : les servants tournent le dos.',
            echec: 'Un guetteur approche. Il faut le réduire au silence tout de suite, sinon l’alerte est donnée.'
          },
          {
            situation: 'Neutraliser une baliste',
            competence: 'Crochetage ou Athlétisme',
            dd: 14,
            reussite: 'La machine se tait et son équipage croit à une panne.',
            echec: 'Le bras claque dans le vide avec un bruit de tonnerre. Au deuxième échec, l’alerte est donnée.'
          },
          {
            situation: 'Ouvrir la halle en feu',
            competence: 'Athlétisme ou Altération',
            dd: 15,
            reussite: 'Les quarante civils sortent. Odalie porte l’enfant et refuse qu’on l’aide.',
            echec: 'La poutre cède trop tôt. Tous ne sortent pas, et le PJ subit 1d8 dégâts en retenant le passage.'
          },
          {
            situation: 'Couler la chaloupe avant la passe',
            competence: 'Archerie, Destruction ou Athlétisme',
            dd: 14,
            reussite: 'La caisse sombre près du quai, facile à repêcher.',
            echec: 'Elle coule au large. La retrouver prend la nuit, et une patrouille ennemie voit les visages des PJ.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et se couvre de fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Se retire à la moitié de sa Santé. Cassian a le même profil. Syllandil, lui, a celui du mage de bataille.' }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Vers midi, l’orage crève sur le port et la flotte aldmeri se retire hors de portée. Si le Moral est resté au-dessus de 0, la porte a tenu. Elle a tenu aussi quand tout le groupe est parti sur la digue et a détruit au moins une baliste. Sinon, les quais sont perdus et la ville se bat derrière ses remparts. Dans les deux cas, les PJ peuvent partir par la route de l’est.
        </p>
        <p>
          Dans la sacoche d’un officier mort, ils trouvent une « liste de récupération » : éthérium, tablettes dwemers,
          savants vivants. Anvil n’y figure que comme bruit de fond. Une ligne donne le but de la guerre entière : « Occuper
          l’Empire jusqu’à l’assemblage, côte d’Alinor. »
        </p>
        <p>
          <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> arrive au soir avec les renforts. Si les PJ travaillent
          sans elle, elle a de quoi les arrêter et choisit de lire la liste d’abord.
        </p>
        <Replique de="Serena Aquilios">
          « Trois mille soldats pour couvrir le vol d’une caisse. Ils nous font saigner pour que nous regardions ailleurs.
          Allez-vous-en avant que j’aie des ordres. »
        </Replique>
        <p>Le groupe emporte :</p>
        <ul>
          <li>le cœur du vaisseau, intact ou fêlé (une avarie), et le fragment de l’Airain creux s’ils l’avaient perdu ;</li>
          <li>
            un ordre de mission de la Légion signé par Olvar, s’il est en vie, qui ouvre les portes et abrège les
            questions ;
          </li>
          <li>l’amitié d’une escouade ou la rancune d’un quartier, selon la porte qu’ils ont choisi d’ouvrir ;</li>
          <li>leur portrait, dessiné de mémoire et distribué dans l’armée aldmeri.</li>
        </ul>
        <p>
          Si toute l’escouade tombe, les PJ se réveillent prisonniers dans la cale d’une galère échouée. Tout l’éthérium est à bord : ils peuvent encore fuir avec, au prix d’une avarie et d’une partie de leur équipement. </p> <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
