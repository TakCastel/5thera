import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Magie' }

interface Sort {
  palier: string
  nom: string
  effet: string
}

const DESTRUCTION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Trait de feu, de givre ou de foudre', effet: 'Fait 1d6 dégâts à une personne.' },
  { palier: 'Mineur', nom: 'Étincelle', effet: 'Allume à distance une torche, une mèche ou une flaque d’huile.' },
  { palier: 'Majeur', nom: 'Lance de glace', effet: 'Fait 2d6 dégâts à une personne.' },
  { palier: 'Majeur', nom: 'Boule de feu', effet: 'Fait 1d6 dégâts à tout un groupe rassemblé. Vos amis brûlent aussi, s’ils sont au milieu.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: 'La foudre tombe et recommence. Fait 4d6 dégâts à une personne. Peut aussi détruire un pont, une porte ou une machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Mains guérisseuses', effet: 'Vous posez les mains sur quelqu’un et vous lui rendez 1d6 Santé.' },
  { palier: 'Mineur', nom: 'Purge', effet: 'Arrête un poison, ou une fièvre qui vient de commencer.' },
  { palier: 'Majeur', nom: 'Guérison profonde', effet: 'Rend 2d6 Santé à une personne, ou 1d6 à tout le groupe.' },
  {
    palier: 'Majeur',
    nom: 'Cercle de protection',
    effet: 'Une lumière dessine un cercle autour de vous. Les morts-vivants n’y entrent pas tant que vous y restez sans attaquer.'
  },
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 Santé, à partager comme vous voulez entre les gens autour de vous.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Un bruit ou une lumière surgit à l’endroit choisi, et les gens regardent de ce côté.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'On n’entend presque plus les pas du groupe. Chacun a +2 à son prochain test de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Une personne devient invisible quelques instants, le temps de traverser une cour. Si elle attaque, on la voit de nouveau.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une personne arrête de se battre, tant qu’on ne la menace pas. Un officier ou un chef ne s’arrête qu’un tour.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Une foule ou une troupe entière s’enfuit, ou se calme, jusqu’à la fin de la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Une arme légère (1d6) apparaît dans votre main jusqu’à la fin de la scène. Pour frapper avec, utilisez Combat au contact.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit passe derrière une porte, regarde, et revient tout vous raconter.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Une créature de feu, de glace ou de foudre se bat avec vous jusqu’à la fin du combat (voir plus bas).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Une créature pas trop puissante, venue de l’Oblivion, retourne d’où elle vient.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle un être très puissant, ou le renvoie chez lui. Si vous l’appelez, il voudra savoir pourquoi, et il se fera payer.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Une lumière reste une heure là où vous l’avez posée.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace à distance un objet assez léger pour être porté d’une main, comme un trousseau de clés.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Votre peau devient dure. Chaque coup reçu vous fait 2 dégâts de moins jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Le groupe traverse un lac ou une rivière à pied.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Ouvre un trou dans un mur, ou change du fer en argent. Arrête aussi une chute.' }
]

function Sorts({ liste }: { liste: readonly Sort[] }) {
  return (
    <div className="table-wrap">
      <table className="stat-table">
        <thead>
          <tr>
            <th>Palier</th>
            <th>Sort</th>
            <th>Effet</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((s) => (
            <tr key={s.nom}>
              <td>{s.palier}</td>
              <td>
                <strong>{s.nom}</strong>
              </td>
              <td>{s.effet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Magie</h1>

      <BookSection>
        <p>
          Les mages racontent qu’au début du monde, un dieu nommé Magnus s’est enfui en déchirant le ciel, et que le trou est resté ouvert. C’est le soleil. Depuis ce jour, la magie tombe par là sur les champs et sur les gens, et les mages savent en faire un feu au creux de leur main.
        </p>
        <p>
          Votre personnage l’a peut-être étudiée dans une grande école, ou chez une grand-mère qui rallumait le poêle en claquant des doigts. Un soldat ou un voleur peut aussi connaître quelques sorts.
        </p>
        <p>
          Il existe cinq écoles de magie, et chacune est une compétence sur votre fiche. La Destruction attaque, la Guérison soigne, l’Illusion trompe, la Conjuration appelle des créatures et l’Altération transforme la matière.
        </p>
      </BookSection>

      <BookSection title="Les sorts que vous connaissez">
        <p>
          Les sorts ont trois paliers : mineurs, majeurs et grands. Un niveau de +1 dans une école vous ouvre tous ses sorts mineurs et majeurs, et +6 vous ouvre les grands. À 0, l’école vous reste fermée.
        </p>
        <p>
          Vous n’avez donc aucune liste à recopier, et vous pouvez même inventer. « Le garde, il est debout sur les pavés mouillés ? demande Chloé, qui joue Oriane, une mage. Je voudrais geler la flaque sous ses bottes. » Aucun tableau ne parle de flaque. Le MJ, le maître du jeu, réfléchit deux secondes et décide que c’est un sort mineur de Destruction. Chloé prend son dé.
        </p>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Les sorts se paient en points de Magie. Votre maximum est la somme de vos cinq écoles, plus 4. Avec +4 en Altération et +2 en Illusion, vous avez 10 points. Un personnage sans aucune école en a 0.
        </p>
        <ol>
          <li>Payez le coût du sort.</li>
          <li>Lancez 1d20, le dé à vingt faces, et ajoutez votre niveau dans l’école.</li>
          <li>Atteignez le DD, le chiffre de difficulté, et le sort marche.</li>
        </ol>
        <p>
          Le DD de ce tableau sert aux sorts qui ne blessent personne et ne rendent pas de Santé. Les attaques et les soins ont leur propre chiffre, juste après.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Palier</th>
                <th>Coût</th>
                <th>DD</th>
                <th>Puissance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mineur</td>
                <td>1</td>
                <td>10</td>
                <td>1d6, ou un petit effet utile</td>
              </tr>
              <tr>
                <td>Majeur</td>
                <td>3</td>
                <td>15</td>
                <td>2d6 sur une personne, 1d6 sur tout un groupe, ou un effet important sur un personnage</td>
              </tr>
              <tr>
                <td>
                  Grand
                  <small>il faut +6 dans l’école</small>
                </td>
                <td>6</td>
                <td>18</td>
                <td>4d6, ou un effet important sur tout le monde</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Oriane descend dans une cave obscure, et quelque chose vient de bouger au fond. Chloé choisit Lumière, un sort mineur d’Altération, et paie 1 point. Le dé donne 8, plus 4, soit 12 contre 10. La cave s’éclaire, et le MJ décrit ce qui a bougé.
        </p>
        <p>
          Un sort raté coûte ses points quand même. En combat, il prend votre action. Il atteint toute cible visible, sauf s’il demande de toucher quelqu’un, et vous pouvez le lancer l’épée à la main.
        </p>
        <BookHeading>Attaquer avec un sort</BookHeading>
        <p>
          Votre total doit atteindre la Garde de l’ennemi, son chiffre de défense, comme pour un coup d’épée. Un point de moins et le sort passe à côté. Un 20 au dé fait le maximum de dégâts.
        </p>
        <p>
          Un sort de zone, comme Boule de feu, touche tout un groupe. Vous lancez le dé une fois, puis vous comparez le total à la Garde de chacun.
        </p>
        <p>
          Chloé vise un soldat et un mage qui discutent sous un porche, et elle fait 12. Le soldat a 11 en Garde, et son manteau prend feu. Le mage a 13, et il se jette derrière un pilier à temps. Il aura bientôt son tour.
        </p>
        <BookHeading>Rendre de la Santé avec un sort</BookHeading>
        <p>
          Le DD est toujours de 10, même pour un sort majeur ou un grand sort, au même prix que dans le tableau. Vous pouvez vous soigner vous-même, ou relever un ami tombé à 0 point de Santé.
        </p>
        <p>
          Dro’zhan, l’archer du groupe, est couché dans la neige, à 0. Oriane court poser les mains sur sa poitrine. Chloé paie 1 point pour Mains guérisseuses, fait 13, puis lance 1d6 et obtient 4. Dro’zhan rouvre les yeux avec 4 points de Santé et demande où est passé son arc.
        </p>
        <p>
          Aucun sort ne soigne les Blessures, ces marques graves que laisse une chute à 0 Santé. Il faut une nuit sûre, comme l’explique la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>
        <BookHeading>Quand la cible résiste</BookHeading>
        <p>
          Un adversaire solide peut rendre votre sort plus difficile. Comparez le DD du sort à 10 + sa compétence de résistance, et gardez le plus haut des deux.
        </p>
        <p>
          Vous voulez faire entendre des pas à un officier pour qu’il quitte la porte. Bruit ou lueur est un sort mineur, de DD 10. Mais l’officier a +4 pour vous résister, ce qui donne 14. C’est donc 14 qu’il faut atteindre.
        </p>
        <BookHeading>Quand il vous manque quelques points</BookHeading>
        <p>
          Un sort qui n’attaque personne marche encore à 4 points près, et le MJ y ajoute un ennui.
        </p>
        <p>
          Un garde furieux charge le groupe, et vous lancez Apaisement, un sort majeur. Il fallait 15, vous faites 13. Le garde baisse son épée et vous demande pardon de s’être emporté. Mais le sort a débordé, et le guerrier du groupe pose son arme lui aussi, en souriant bêtement. Il va falloir le tirer par le bras avant l’arrivée des autres gardes.
        </p>
        <BookHeading>Calmer un officier ou un chef</BookHeading>
        <p>
          Apaisement ne termine pas un combat contre un meneur. Un officier ou un chef baisse son arme pendant un seul tour, puis il se rappelle ses ordres. Ses soldats, eux, continuent de se battre. Ce tour suffit pour ramasser un blessé, fermer une porte ou lui poser une question.
        </p>
        <BookHeading>Faire de la magie en armure lourde</BookHeading>
        <p>
          Lancer un sort demande des gestes précis. Avec une armure lourde et 0 en Défense, vous avez -2 à tous vos sorts.
        </p>
        <BookHeading>Récupérer ses points de Magie</BookHeading>
        <p>
          Dix minutes de repos après un combat vous rendent 2 points. Une nuit sûre, avec un toit, un feu et un guetteur, vous les rend tous.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <p>
          Les tableaux donnent quelques exemples par école. « Jusqu’à la fin de la scène » veut dire jusqu’à ce que le groupe change d’endroit ou passe à autre chose.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          La Destruction blesse. Les armées paient très cher ses mages, et les villages les logent loin des granges.
        </p>
        <p>
          Le feu effraie les animaux et les foules, le givre ralentit, et les mages redoutent la foudre. Les dégâts restent les mêmes, mais le MJ s’en sert pour raconter la suite. Un loup brûlé recule, un soldat givré n’arrive plus à vous rattraper.
        </p>
        <Sorts liste={DESTRUCTION} />
        <BookHeading>Guérison</BookHeading>
        <p>
          La Guérison soigne. On l’apprend souvent dans un temple, et quand un guérisseur entre dans un village, on lui amène les enfants qui toussent avant qu’il ait posé son sac.
        </p>
        <p>
          Elle brûle aussi les morts-vivants. Lancez 1d20, ajoutez votre Guérison et visez leur Garde. Un sort mineur leur fait 2d6 dégâts et un sort majeur 3d6, soit 1d6 de plus que contre un vivant.
        </p>
        <p>
          Un squelette barre l’escalier d’une crypte, une hache rouillée à la main. Il a 12 en Garde. Chloé paie 1 point, le dé donne 10, et ses +4 en Guérison la portent à 14. Elle lance 2d6 et fait 9. La lumière passe entre les côtes du squelette, qui recule d’une marche en fumant.
        </p>
        <Sorts liste={GUERISON} />
        <BookHeading>Illusion</BookHeading>
        <p>
          L’Illusion trompe les sens. Un garde entend des pas dans une pièce vide, prend sa lanterne pour aller voir, et le groupe passe derrière lui.
        </p>
        <p>
          Elle n’agit que sur les êtres pensants, donc jamais sur les machines qui gardent les vieilles ruines. Les illusionnistes, eux, ont mauvaise réputation. À l’auberge, votre voisin recomptera ses pièces.
        </p>
        <Sorts liste={ILLUSION} />
        <BookHeading>Conjuration</BookHeading>
        <p>
          La Conjuration fait venir une arme ou une créature de l’Oblivion, le monde des Daedra, à peu près des démons. Votre dague repart là-bas quand la scène est finie. Vous pouvez donc entrer sans arme dans un palais et en avoir une au dessert.
        </p>
        <p>
          Un sort majeur permet aussi d’interroger un mort, ou de le relever pour lui donner des ordres. S’il se bat, il suit les règles de l’atronach, plus bas.
        </p>
        <p>
          Presque partout, c’est un sacrilège, car ce mort est le grand-père de quelqu’un. Parlez-en aux autres joueurs avant d’essayer, leurs personnages auront sûrement un avis.
        </p>
        <Sorts liste={CONJURATION} />
        <BookHeading>Altération</BookHeading>
        <p>
          L’Altération transforme la matière. Votre peau durcit comme du bois, ou vous traversez un lac à pied pendant qu’un pêcheur vous regarde passer.
        </p>
        <p>
          Elle permettait même de voler, et certains mages habitaient des tours sans escalier. L’Empire a interdit ces sorts il y a plus de deux cents ans, et presque plus personne ne les connaît. Votre personnage ne sait donc pas voler.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Règle" title="Se battre avec un atronach">
        <p>
          Un atronach est un géant de feu, de glace ou de foudre. Un sort majeur de Conjuration l’appelle jusqu’à la fin du combat, un seul à la fois.
        </p>
        <p>
          Vous le jouez vous-même, juste après votre personnage et sans dépenser d’action. Il ajoute 2 à 1d20 pour attaquer comme pour éviter un coup. Il a 8 points de Santé et fait 1d6 dégâts. Si le MJ en a besoin, sa Garde et son Attaque sont de 12.
        </p>
        <p>
          Vous lancez un éclair sur le chef des bandits, qui s’abrite derrière une charrette. Votre géant de glace contourne la charrette et frappe à son tour.
        </p>
      </RuleBox>

      <RuleBox label="Règle" title="Peau de chêne avec une armure">
        <p>
          Les deux protections ne s’additionnent pas, seule la meilleure compte. Sous une armure légère, qui retire 1 dégât, Peau de chêne vous en retire 2 en tout. Un coup qui touche fait toujours au moins 1 dégât.
        </p>
      </RuleBox>

      <BookSection title="Préparer une potion">
        <p>
          Tout le monde peut essayer, même sans magie. Il faut les bonnes plantes, une heure de calme et un test de Survie ou de Guérison DD 12.
        </p>
        <p>
          Choisissez d’abord votre potion. L’une rend 1d6 points de Santé, l’autre 3 points de Magie. En plein combat, la boire prend une action. Aucune ne soigne les Blessures.
        </p>
        <p>
          Le groupe campe près d’un marais. Iszara, la guerrière, écrase des fleurs bleues dans la casserole, et Nadia, sa joueuse, fait 10. À 2 points près, la potion est bonne quand même, mais le MJ annonce que la soupe de demain aura le même goût.
        </p>
      </BookSection>

      <BookSection title="Enfermer un sort dans un objet">
        <p>
          Un objet enchanté contient une âme. Au moment où une bête meurt, un mage la capture dans un cristal, la pierre d’âme. Il pose ensuite le cristal sur une épée ou une paire de bottes, l’âme y passe, et le cristal tombe en poussière. Certains mages regardent ailleurs quand on leur demande si ça marche aussi avec les gens.
        </p>
        <p>
          Pour en fabriquer un, il faut une pierre d’âme, un atelier et un mage de la bonne école. Le travail prend plusieurs jours, donc prévoyez-le entre deux scénarios.
        </p>
        <p>
          L’objet donne en général +1 dans une situation précise, comme des bottes pour grimper. Il peut aussi lancer un sort mineur gratuit une fois par jour, comme une bague qui s’éclaire quand on souffle dessus.
        </p>
      </BookSection>
    </BookPage>
  )
}
