import Link from 'next/link'
import { Adversaires, type Adversaire } from '@/components/Adversaires'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Bestiaire et adversaires' }

const MORTELS: readonly Adversaire[] = [
  { nom: 'Garde ou bandit', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'S’enfuit ou se rend lorsqu’il a perdu la moitié de sa Santé.' },
  {
    nom: 'Vétéran, soldat du Thalmor, archer',
    sante: 12,
    garde: 12,
    attaque: 13,
    degats: '1d8',
    note: 'Attaque en priorité le porteur de l’objet convoité.'
  },
  {
    nom: 'Mage de bataille',
    sante: 12,
    garde: 13,
    attaque: 14,
    degats: '1d10',
    note: 'Se tient à distance et dissimule ses alliés dans la fumée.'
  },
  { nom: 'Officier', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: '2 attaques par tour.' }
]

const MACHINES: readonly Adversaire[] = [
  { nom: 'Araignée ou sphère dwemer', sante: 10, garde: 13, attaque: 13, degats: '1d6', note: 'Armure 1. Ne quitte jamais sa salle.' },
  {
    nom: 'Centurion dwemer',
    sante: 36,
    garde: 13,
    attaque: 16,
    degats: '2d6',
    note: 'Armure 2. Perd un tour si son tuyau de vapeur est coupé.'
  }
]

const SURNATURELS: readonly Adversaire[] = [
  { nom: 'Mort gardien', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Les sorts de Guérison lui infligent les dégâts habituels de leur palier, plus 1d6.' },
  {
    nom: 'Nuée de diablotins',
    sante: 8,
    garde: 12,
    attaque: 12,
    degats: '1d4',
    note: 'Ronge l’abri du groupe plutôt que d’attaquer les personnages, si rien ne l’en empêche.'
  },
  { nom: 'Drémora kynreeve', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: '2 attaques par tour, armure 1.' }
]

const VAELION: readonly Adversaire[] = [
  { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: '2 attaques par tour.' }
]

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Bestiaire et adversaires</h1>
      <p className="gm-note">Réservé au maître du jeu.</p>

      <BookSection>
        <p>
          Ce chapitre décrit les adversaires de la campagne : les soldats et les bandits qui sillonnent les routes de Tamriel, les machines qui gardent les ruines souterraines, les morts liés à leur tombeau et les démons venus d’un autre monde. Chaque description précise la nature de la créature, son comportement et sa manière de combattre. La fin du chapitre explique comment composer un combat et créer de nouveaux adversaires.
        </p>
        <p>
          Ces adversaires peuvent être employés tels quels dans vos propres scénarios. Les règles du combat, accompagnées d’un exemple complet, figurent dans <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
      </BookSection>

      <BookSection title="Lire les caractéristiques d’un adversaire">
        <p>
          Les joueurs lancent le dé à vingt faces pour attaquer et pour se défendre, et vous ne lancez que les dégâts des adversaires. Quatre valeurs suffisent donc à décrire chacun d’eux.
        </p>
        <ul>
          <li><strong>Santé.</strong> Les dégâts qu’il peut subir. À 0, il est hors de combat.</li>
          <li><strong>Garde.</strong> Le degré de difficulté (DD), c’est-à-dire le total à atteindre, pour le toucher.</li>
          <li><strong>Attaque.</strong> Le DD à atteindre pour éviter ses coups.</li>
          <li><strong>Dégâts.</strong> Les dés que vous lancez lorsqu’il touche.</li>
        </ul>
        <p>
          La mention <strong>armure</strong> indique le nombre de dégâts retirés à chaque coup reçu. Un coup qui touche inflige toujours au moins 1 dégât. Un adversaire qui dispose de <strong>2 attaques par tour</strong> peut frapper deux personnages différents, ou deux fois le même.
        </p>
        <RuleBox label="Exemple" title="L’attaque d’un bandit">
          <p>
            Un bandit, dont l’Attaque est de 11, frappe Dro’zhan. Le joueur obtient un total de 8, et le coup touche. Vous lancez 1d6 et obtenez 4. Dro’zhan perd 4 points de Santé, moins la réduction de son armure s’il en porte une.
          </p>
        </RuleBox>
        <BookHeading>Choisir une cible</BookHeading>
        <p>
          Un adversaire agit selon son objectif. Un voleur se dirige vers le butin, et un garde vers le personnage qui s’enfuit. À défaut d’objectif, il attaque le personnage le plus proche. Il ne frappe jamais un personnage à terre, c’est-à-dire réduit à 0 point de Santé.
        </p>
        <p>
          Les adversaires se déplacent comme les personnages. Si sa cible est proche, un adversaire la rejoint et la frappe dans le même tour. Si elle est éloignée, il consacre tout son tour à la rejoindre. Les archers et les mages attaquent sans avoir à se déplacer.
        </p>
        <BookHeading>Tromper un adversaire</BookHeading>
        <p>
          Lorsqu’un personnage tente de mentir à un adversaire ou de passer sans être vu, le DD est égal à 10 plus le bonus de la compétence avec laquelle celui-ci résiste. Si le scénario ne précise pas ce bonus, utilisez les valeurs suivantes.
        </p>
        <ul>
          <li>+1 pour un garde.</li>
          <li>+2 pour un vétéran.</li>
          <li>+3 pour un mage de bataille.</li>
          <li>+4 pour un officier.</li>
        </ul>
        <p>
          Un personnage déguisé qui prétend relever la garde doit ainsi réussir un jet de Discours DD 11 face à un garde, et DD 14 face à un officier.
        </p>
      </BookSection>

      <Adversaires titre="Les soldats et les bandits" liste={MORTELS} />
      <BookSection>
        <BookHeading>Garde ou bandit</BookHeading>
        <p>
          Ces combattants ont pris les armes par nécessité, après une mauvaise récolte ou sur la recommandation d’un parent. Mal payés et peu entraînés, ils n’ont aucune intention de mourir pour leur solde ou leur butin.
        </p>
        <p>
          Ils crient en attaquant, autant pour se donner du courage que pour alerter leurs camarades. Un garde ou un bandit qui a perdu la moitié de sa Santé prend la fuite. Si toute retraite lui est coupée, il jette son arme et révèle ce qu’il sait en échange de la vie sauve. Profitez-en pour fournir aux joueurs un renseignement qui leur manque.
        </p>

        <BookHeading>Vétéran, soldat du Thalmor ou archer</BookHeading>
        <p>
          Un vétéran a déjà connu la guerre et se bat en silence, avec méthode. Les soldats du Thalmor, la faction qui gouverne les Hauts-Elfes et s’oppose aux personnages pendant toute la campagne, en sont les représentants les plus courants.
        </p>
        <p>
          Il observe d’abord le groupe, puis attaque le porteur de l’objet que convoitent ses chefs. À défaut, il choisit le personnage le plus encombré, par exemple celui qui transporte un blessé.
        </p>
        <p>
          Les soldats du Thalmor combattent par paires : l’un attaque de face pendant que l’autre contourne sa cible. Décrivez cette manœuvre avant qu’elle n’aboutisse, afin que les joueurs puissent réagir. Sur l’ordre de leur officier, ils se replient en emportant leurs blessés et reviennent plus nombreux.
        </p>

        <BookHeading>Mage de bataille</BookHeading>
        <p>
          Les mages de bataille sont des spécialistes que les armées recrutent à grands frais. Ils se tiennent derrière les autres combattants et comptent sur eux pour les protéger.
        </p>
        <p>
          Un mage consacre en général son premier tour à gêner le groupe. Il éblouit un archer, emplit un couloir de fumée ou dresse un mur de glace devant un guerrier. Il attaque ensuite à distance avec ses sorts.
        </p>
        <p>
          Il redoute le corps à corps. Dès qu’un personnage arrive au contact, il perd son tour à se dégager. Faites-le reculer chaque fois que les personnages avancent, afin que les joueurs découvrent cette faiblesse.
        </p>

        <BookHeading>Officier</BookHeading>
        <p>
          Un officier dirige ses troupes au combat, et ses gardes ne prennent pas la fuite tant qu’il est debout. Il poursuit un objectif précis et se retire dès qu’il l’a atteint. Le sort Apaisement ne lui fait abaisser son arme que pendant un tour. La campagne présente deux officiers, dont les caractéristiques sont identiques et les tempéraments opposés.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj>, un capitaine de mercenaires, est engagé par les Hauts-Elfes pour dépouiller le groupe à la sortie d’une ruine, au scénario 7. Il tient à ramener tous ses hommes vivants et négocie longuement avant de tirer l’épée. S’il perd la moitié de sa Santé, il dépose son arme et demande à se retirer avec les siens.
        </p>
        <p>
          <Pnj slug="justiciar-larethil">Larethil</Pnj> est une justicière du Thalmor, chargée d’éliminer les témoins gênants. Elle poursuit le groupe dès le scénario 1. Elle vouvoie tous ses interlocuteurs, n’élève jamais la voix et continue d’avancer lorsque ses soldats tombent autour d’elle.
        </p>
      </BookSection>

      <Adversaires titre="Les machines dwemers" liste={MACHINES} />
      <BookSection>
        <p>
          Les Dwemers étaient un peuple d’inventeurs qui vivait dans des cités souterraines. Ils ont tous disparu le même jour, il y a des milliers d’années, pour une raison que presque personne ne connaît. Leurs lampes brûlent encore, la vapeur circule toujours dans leurs conduites, et leurs machines continuent d’attaquer les intrus.
        </p>
        <BookHeading>Araignée ou sphère</BookHeading>
        <p>
          L’araignée dwemer est une machine de la taille d’un chien, dont les pattes de métal résonnent sur la pierre. La sphère se déplace en roulant, puis se déploie devant sa cible et révèle un bras armé d’une lame.
        </p>
        <p>
          Certaines patrouillent dans leur salle en suivant toujours le même trajet. D’autres restent inertes jusqu’à ce qu’un bruit, une source de chaleur ou une dalle mobile les active. Des personnages patients peuvent les éviter en observant une ronde complète, puis en se glissant derrière la machine.
        </p>
        <p>
          Ces machines ne communiquent pas, ne se rendent pas et ne fuient pas. Elles ne quittent cependant jamais leur salle. Un groupe en difficulté est donc en sécurité dès qu’il en a franchi la porte.
        </p>
        <BookHeading>Centurion</BookHeading>
        <p>
          Le centurion est la plus redoutable de ces machines, un géant de métal mû par la vapeur et haut comme deux hommes. Son réveil est lent. Un sifflement s’élève, de l’eau brûlante goutte sur les dalles, puis un bras énorme se soulève dans un nuage de poussière.
        </p>
        <p>
          Il attaque le personnage le plus proche ou le plus bruyant. Un groupe qui reste sur place à échanger des coups avec lui risque la défaite. Laissez voir le danger avant le combat, par exemple grâce à une armure ancienne aplatie contre un mur.
        </p>
        <p>
          Un gros tuyau alimente le centurion en vapeur. Un personnage le remarque en réussissant un jet de Perception DD 12. Il peut être coupé avec un jet de Crochetage DD 13, ou par une attaque contre une Garde de 13. Le centurion perd alors un tour. Prévoyez également une issue trop basse pour lui, au cas où le groupe choisirait la fuite.
        </p>
      </BookSection>

      <Adversaires titre="Les morts et les démons" liste={SURNATURELS} />
      <BookSection>
        <BookHeading>Mort gardien</BookHeading>
        <p>
          Un mort gardien a juré de son vivant de protéger une porte ou une salle, et ce serment le maintient à son poste. Lorsqu’un intrus approche, il tourne lentement la tête, saisit sa hache et se place devant le passage.
        </p>
        <p>
          Il est possible de le convaincre de s’écarter, en prononçant le nom qu’il attend, en lui présentant une offrande ou en lui donnant un ordre dans sa langue. Un personnage dont le domaine de Savoir, c’est-à-dire le sujet d’étude, s’y rapporte découvre la méthode appropriée en réussissant un jet de Savoir DD 13.
        </p>
        <RuleBox label="Exemple" title="Le gardien du tombeau">
          <p>
            Un mort garde le tombeau d’un roi oublié. Un personnage dont le domaine de Savoir est l’histoire elfique réussit le jet et retrouve le nom du souverain. Lorsqu’il le prononce, le gardien pose sa hache et libère le passage.
          </p>
        </RuleBox>
        <BookHeading>Nuée de diablotins</BookHeading>
        <p>
          Les diablotins sont de petits démons ailés aux dents nombreuses. Ils se déplacent par groupes d’une dizaine, que vous jouez comme un seul adversaire. À 0 point de Santé, la nuée entière est dispersée.
        </p>
        <p>
          Leurs griffes infligent peu de dégâts. Ils préfèrent ronger ce qui protège le groupe, comme une porte barricadée ou la coque d’un navire, jusqu’à ce que l’obstacle cède. Signalez aux joueurs les premiers dégâts, par exemple des grattements et une planche qui craque, afin qu’ils puissent intervenir.
        </p>
        <BookHeading>Drémora kynreeve</BookHeading>
        <p>
          Les Drémoras sont des guerriers démons cornus, à la peau noire et rouge. Ils viennent de l’Oblivion, le monde des Daedra, les êtres puissants que les mortels assimilent à des démons. Kynreeve est un grade de leur armée, comparable à celui de capitaine, dont son détenteur tire une grande fierté.
        </p>
        <p>
          Un kynreeve recherche un adversaire digne de lui. Il se présente avant de frapper et attend qu’on lui réponde : « J’ai dit mon nom. J’attends le tien. » Il ne refuse jamais un duel et se désintéresse alors des autres personnages. Si l’un d’eux intervient, ne serait-ce que par une flèche, le duel est rompu et le kynreeve se retourne contre tout le groupe. Il méprise les archers et les garde pour la fin.
        </p>
        <p>
          Il respecte ses promesses à la lettre. S’il a juré de repartir en cas de défaite, il repart. Ses soldats restent en revanche sur place si le serment ne les mentionnait pas.
        </p>
      </BookSection>

      <Adversaires titre="L’adversaire principal de la campagne" liste={VAELION} />
      <BookSection>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, un archimage haut-elfe, est à l’origine de toutes les menaces de la campagne. Il a fait reconstruire le Numidium, un géant de métal capable de raser une ville, dont le passage mêle plusieurs versions de l’histoire du monde. Pour en choisir une et la rendre définitive, il lui faut le Pylône d’Aetherius, une machine cachée sur Masser, la grande lune rouge.
        </p>
        <p>
          Vaelion était professeur. Pendant la guerre contre l’Empire, il a envoyé soixante élèves au combat, et quatre seulement sont revenus. Il veut établir un monde où l’Empire n’a jamais existé, où cette guerre n’a pas eu lieu et où ses élèves sont encore en vie. Des millions de personnes n’y naîtraient jamais, une conséquence à laquelle il évite de penser.
        </p>
        <p>
          Les personnages le rencontrent au scénario 14, <Link href="/campagne/scenarios/act-iv/the-aetherius-pylon">La Lumière du Pylône</Link>. Il se montre poli et attentif, expose volontiers ses intentions et répond aux insultes sans s’emporter. Il croit sincèrement pouvoir convaincre ses interlocuteurs.
        </p>
        <p>
          Au combat, il s’abrite derrière des rayons de lumière brûlants et attaque en priorité les personnages qui manipulent le Pylône. Tenez compte du nombre de combattants disponibles. Si deux personnages sur quatre s’occupent de la machine, les deux autres affrontent seuls Vaelion et ses gardes, et ont besoin d’un ou deux alliés.
        </p>
      </BookSection>

      <BookSection title="Composer un combat">
        <p>
          Le tableau suivant présente les résultats de combats simulés un grand nombre de fois, avec quatre personnages du niveau de l’acte indiqué. Les personnages simulés ne se soignaient pas et n’utilisaient pas le décor. Un groupe de joueurs obtient en général de bien meilleurs résultats.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaires</th>
                <th>Durée</th>
                <th>Personnages à terre</th>
                <th>Victoire du groupe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 gardes (acte I)</td>
                <td>3 tours</td>
                <td>Rarement</td>
                <td>99 %</td>
              </tr>
              <tr>
                <td>1 centurion</td>
                <td>5 tours</td>
                <td>0 ou 1</td>
                <td>98 %</td>
              </tr>
              <tr>
                <td>1 kynreeve</td>
                <td>4 tours</td>
                <td>1</td>
                <td>95 %</td>
              </tr>
              <tr>
                <td>1 officier, 1 mage, 1 archer</td>
                <td>5 tours</td>
                <td>1</td>
                <td>87 %</td>
              </tr>
              <tr>
                <td>Vaelion et ses 3 gardes (vétérans)</td>
                <td>7 tours</td>
                <td>2</td>
                <td>74 %</td>
              </tr>
              <tr>
                <td>1 officier, 1 mage, 2 vétérans</td>
                <td>7 tours</td>
                <td>2 ou 3</td>
                <td>59 %</td>
              </tr>
              <tr>
                <td>1 officier et 4 vétérans (acte I)</td>
                <td>7 tours</td>
                <td>3 ou 4</td>
                <td>22 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Le nombre d’adversaires influe davantage sur la difficulté que leur puissance individuelle. Le groupe l’emporte presque neuf fois sur dix contre un officier, un mage et un archer. Si deux vétérans remplacent l’archer, il ne gagne plus que six fois sur dix.
        </p>
        <BookHeading>Définir l’enjeu</BookHeading>
        <p>
          Avant chaque combat, déterminez ce que veulent les adversaires en dehors de la mort des personnages, le moment où ils cesseront de se battre et les éléments du décor que les deux camps peuvent utiliser.
        </p>
        <RuleBox label="Exemple" title="Embuscade en montagne">
          <p>
            Trois bandits attendent le groupe sur un sentier. Ils veulent la mule et son chargement. Si leur chef tombe, les deux autres prennent la fuite. Un pont de corde franchit un torrent derrière eux. Avec les caractéristiques du bandit, ce combat est prêt à être joué.
          </p>
        </RuleBox>
        <BookHeading>Adapter le combat au nombre de joueurs</BookHeading>
        <p>
          Les combats de la campagne sont conçus pour quatre personnages. Pour deux ou trois joueurs, ajoutez un allié ou retirez un adversaire. Chaque personnage reçoit aussi une compétence supplémentaire, comme l’indique la <Link href="/regles/creation-personnage">Création de personnage</Link>. Pour cinq joueurs, ajoutez un garde ou un vétéran.
        </p>
        <p>
          Lorsque l’adversaire est seul, augmentez plutôt sa Santé d’environ un quart par joueur au-delà de quatre. La Santé du centurion passe ainsi de 36 à 45 pour cinq joueurs.
        </p>
        <BookHeading>Tenir compte de la fatigue</BookHeading>
        <p>
          Deux combats faciles sans nuit de repos équivalent à un combat difficile. Vérifiez la Santé et les Blessures des personnages, les séquelles qui leur imposent un malus, avant d’engager un nouveau combat.
        </p>
        <BookHeading>Les adversaires trop puissants</BookHeading>
        <p>
          Certains combats ne peuvent pas être gagnés, comme la rencontre avec Larethil et ses quatre soldats au scénario 1. Avant le premier coup, montrez clairement le danger et au moins une issue. Dans cet exemple, décrivez les gardes vaincus dans la cour, puis l’égout que personne ne surveille.
        </p>
        <p>
          Si les joueurs persistent, prévenez-les sans détour que leurs personnages risquent la mort. Ils restent libres de combattre en connaissance de cause.
        </p>
      </BookSection>

      <BookSection title="Créer un adversaire">
        <p>
          Pour jouer une créature absente de ce chapitre, reprenez les caractéristiques d’un adversaire comparable et modifiez sa description. Si vous souhaitez ajuster ses valeurs, n’en changez qu’une seule, de 1 ou 2 points.
        </p>
        <ul>
          <li><strong>Loup.</strong> Caractéristiques du garde. Ses yeux jaunes apparaissent entre les arbres avant qu’il n’attaque avec ses crocs.</li>
          <li><strong>Troll.</strong> Caractéristiques de l’officier. Il dégage une odeur de viande pourrie, frappe des deux bras et craint le feu.</li>
          <li><strong>Fantôme de bibliothèque.</strong> Caractéristiques du mort gardien. Il parle à voix basse et exige que les livres soient remis à leur place.</li>
        </ul>
      </BookSection>
    </BookPage>
  )
}
