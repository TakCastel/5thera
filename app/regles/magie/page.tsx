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
  { palier: 'Majeur', nom: 'Boule de feu', effet: 'Fait 1d6 dégâts à tous les gens rassemblés au même endroit. Si vos amis sont là, ils brûlent aussi.' },
  { palier: 'Grand', nom: 'Orage enchaîné', effet: 'Fait 4d6 dégâts à une personne. Peut aussi détruire un pont, une porte ou une machine.' }
]

const GUERISON: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Mains guérisseuses', effet: 'Vous touchez quelqu’un et vous lui rendez 1d6 Santé.' },
  { palier: 'Mineur', nom: 'Purge', effet: 'Arrête un poison, ou une fièvre qui vient de commencer.' },
  { palier: 'Majeur', nom: 'Guérison profonde', effet: 'Rend 2d6 Santé à une personne, ou 1d6 à tout le groupe.' },
  {
    palier: 'Majeur',
    nom: 'Cercle de protection',
    effet: 'Les morts-vivants n’entrent pas dans le cercle tant que vous y restez sans attaquer.'
  },
  { palier: 'Grand', nom: 'Souffle rendu', effet: 'Rend 4d6 Santé, à partager comme vous voulez entre les gens autour de vous.' }
]

const ILLUSION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Bruit ou lueur', effet: 'Un bruit ou une lumière apparaît là où vous voulez, et les gens regardent de ce côté.' },
  { palier: 'Mineur', nom: 'Sourdine', effet: 'On n’entend presque plus les pas du groupe. Chacun a +2 à son prochain test de Furtivité.' },
  { palier: 'Majeur', nom: 'Invisibilité', effet: 'Une personne devient invisible quelques instants, le temps de traverser une cour. Si elle attaque, on la voit de nouveau.' },
  { palier: 'Majeur', nom: 'Apaisement', effet: 'Une personne arrête de se battre, tant qu’on ne la menace pas.' },
  { palier: 'Grand', nom: 'Panique', effet: 'Une foule ou une troupe entière s’enfuit, ou se calme, jusqu’à la fin de la scène.' }
]

const CONJURATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Dague liée', effet: 'Une arme légère (1d6) apparaît dans votre main jusqu’à la fin de la scène. Pour frapper avec, utilisez Combat au contact.' },
  { palier: 'Mineur', nom: 'Familier', effet: 'Un petit esprit va voir derrière une porte et revient tout vous raconter.' },
  { palier: 'Majeur', nom: 'Atronach', effet: 'Une créature de feu, de glace ou de foudre se bat avec vous jusqu’à la fin du combat (voir plus bas).' },
  { palier: 'Majeur', nom: 'Renvoi', effet: 'Une créature d’Oblivion pas trop puissante retourne d’où elle vient.' },
  { palier: 'Grand', nom: 'Seuil', effet: 'Appelle un être très puissant, ou le renvoie chez lui. Si vous l’appelez, il voudra savoir pourquoi, et il se fera payer.' }
]

const ALTERATION: readonly Sort[] = [
  { palier: 'Mineur', nom: 'Lumière', effet: 'Une lumière reste une heure là où vous l’avez posée.' },
  { palier: 'Mineur', nom: 'Télékinésie', effet: 'Déplace à distance un objet assez léger pour être porté d’une main.' },
  { palier: 'Majeur', nom: 'Peau de chêne', effet: 'Votre peau devient dure. Chaque coup reçu vous fait 2 dégâts de moins jusqu’à la fin du combat.' },
  { palier: 'Majeur', nom: 'Marche sur l’eau', effet: 'Le groupe traverse un lac ou une rivière à pied.' },
  { palier: 'Grand', nom: 'Matière docile', effet: 'Vous changez les objets eux-mêmes. Vous pouvez par exemple ouvrir un trou dans un mur, ou changer du fer en argent. Arrête aussi une chute.' }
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
          Dans le monde du jeu, la magie s’apprend, un peu comme la menuiserie ou le violon. Certains l’étudient dans une grande école, d’autres ont une grand-mère qui rallumait le poêle en claquant des doigts. Votre personnage peut donc connaître quelques sorts, même si ce n’est pas un mage.
        </p>
        <p>
          La magie est divisée en cinq écoles. La Destruction sert à attaquer, la Guérison à soigner, et l’Illusion à tromper les gens. Avec la Conjuration, on appelle des créatures, et avec l’Altération, on transforme ce qu’il y a autour de soi. Chaque école est une compétence, avec son niveau sur votre fiche.
        </p>
        <p>
          Les sorts sont rangés en trois paliers, du plus facile au plus dur : mineurs, majeurs et grands. Dès que vous avez +1 dans une école, vous pouvez lancer ses sorts mineurs et majeurs. Pour les grands, il faut avoir +6. Si vous êtes à 0, vous ne pouvez rien lancer dans cette école.
        </p>
        <p>
          Vous n’avez pas de sorts à choisir ni de liste à apprendre par cœur. Si vous avez le niveau qu’il faut dans une école, vous connaissez tous ses sorts. Ceux de cette page sont des exemples, et vous pouvez en inventer d’autres. Si vous voulez geler une flaque sous les pieds d’un garde, dites-le au MJ, le maître du jeu. Il vous dira si c’est un sort mineur, majeur ou grand.
        </p>
      </BookSection>

      <BookSection title="Lancer un sort">
        <p>
          Pour lancer des sorts, on dépense des points de Magie. Voici comment savoir combien vous en avez. Additionnez vos niveaux dans les cinq écoles, puis ajoutez 4. Si vous avez +4 en Altération et +2 en Illusion, ça fait 6, plus 4, donc 10 points de Magie. Si vous n’avez appris aucune école, vous en avez 0.
        </p>
        <p>Quand vous voulez lancer un sort, faites les choses dans cet ordre.</p>
        <ol>
          <li>Regardez son palier dans le tableau et payez son coût en points de Magie.</li>
          <li>Lancez 1d20, un dé à vingt faces, et ajoutez votre niveau dans l’école du sort.</li>
          <li>Comparez le total au DD, le chiffre à atteindre. Si vous y arrivez, le sort marche.</li>
        </ol>
        <p>
          Si vous ratez, vos points sont dépensés quand même. Et si vous êtes en plein combat, le sort prend votre action. Vous ne pourrez donc pas donner un coup d’épée dans le même tour.
        </p>
        <p>
          Vous pouvez viser tous les gens et tous les objets que vous voyez, sauf quand le sort demande de toucher quelqu’un. Et vous n’avez pas besoin de poser votre arme ou votre bouclier avant.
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
          Par exemple, vous descendez dans une cave et il y fait tout noir. Vous avez +4 en Altération et vous voulez lancer Lumière, qui est un sort mineur. Vous payez 1 point de Magie et vous lancez le dé. Il donne 8, plus 4, ça fait 12. Il fallait 10, donc la cave s’éclaire.
        </p>

        <BookHeading>Attaquer avec un sort</BookHeading>
        <p>
          Quand un sort doit blesser quelqu’un, on n’utilise pas le DD du tableau. Chaque ennemi a une Garde, c’est-à-dire un chiffre à atteindre pour le toucher. Il faut atteindre ce chiffre, exactement comme avec une épée. Et comme avec une épée, s’il vous manque un seul point, c’est raté. Si le dé tombe sur 20, vous faites le maximum de dégâts.
        </p>
        <p>
          Certains sorts, comme Boule de feu, touchent tous les gens rassemblés au même endroit. On les appelle des sorts de zone. Vous lancez le dé une seule fois, et vous comparez votre total à la Garde de chacun. Si vous faites 12, vous touchez le soldat qui a 11 en Garde, mais le mage qui a 13 n’a rien.
        </p>

        <BookHeading>Rendre de la Santé avec un sort</BookHeading>
        <p>
          Quand un sort rend de la Santé, le DD est toujours de 10, pendant un combat ou au calme. Ça ne change pas, même avec un sort majeur ou un grand sort. Vous payez par contre le prix normal.
        </p>
        <p>
          Vous pouvez vous soigner vous-même. Vous pouvez aussi soigner un ami tombé à 0 point de Santé, et il se relève avec les points que vous lui rendez. Un sort n’enlève pas les Blessures. Pour ça, il faut une nuit de repos, et c’est expliqué dans la page <Link href="/regles/combat">Combat et blessures</Link>.
        </p>

        <BookHeading>Quand l’autre résiste</BookHeading>
        <p>
          Parfois, vous lancez un sort sur quelqu’un qui n’est pas d’accord. S’il est très fort, il peut rendre le sort plus difficile. Prenez le DD du sort. Calculez ensuite 10 + la compétence qui lui sert à résister, que le MJ vous donne. C’est le plus haut des deux chiffres qu’il faut atteindre.
        </p>
        <p>
          Par exemple, un officier furieux vous fonce dessus et vous voulez le calmer avec le sort Apaisement. C’est un sort majeur, donc son DD est de 15. L’officier a +4, ce qui donne 14. 15 est plus haut que 14, il faut donc faire 15.
        </p>

        <BookHeading>Quand il vous manque quelques points</BookHeading>
        <p>
          Si votre sort n’attaque personne, il suit la règle habituelle. Quand il vous manque de 1 à 4 points, il marche quand même, mais le MJ ajoute un ennui.
        </p>
        <p>
          Par exemple, votre lumière s’allume, mais elle est si forte que toute la vallée l’a vue. Ou alors votre Apaisement calme bien l’officier, mais il calme aussi le guerrier du groupe, qui pose son arme et sourit bêtement.
        </p>

        <BookHeading>Faire de la magie en armure lourde</BookHeading>
        <p>
          Pour lancer un sort, il faut bouger les mains. Une armure lourde gêne ceux qui n’ont pas l’habitude d’en porter. Si votre niveau en Défense est à 0 et que vous portez une armure lourde, vous avez -2 à tous vos sorts.
        </p>

        <BookHeading>Récupérer ses points de Magie</BookHeading>
        <p>
          La Magie revient quand on se repose. Après un combat, si le groupe s’assoit dix minutes pour souffler, vous récupérez 2 points. Après une nuit sûre, vous les récupérez tous. Une nuit sûre, c’est une nuit avec un toit, un feu et quelqu’un qui monte la garde.
        </p>
      </BookSection>

      <BookSection title="Les cinq écoles">
        <p>
          Voici ce qu’on peut faire avec chaque école, et des exemples de sorts. Certains durent « jusqu’à la fin de la scène ». Ça veut dire qu’ils s’arrêtent quand le groupe change d’endroit ou passe à autre chose.
        </p>
        <BookHeading>Destruction</BookHeading>
        <p>
          C’est la magie des combats. Vous lancez du feu, du givre ou de la foudre sur vos ennemis, et les armées paient très cher les gens comme vous.
        </p>
        <p>
          Choisissez selon la personne que vous avez en face. Le feu fait peur aux animaux et aux foules. Le givre ralentit ceux qu’il touche. Et les mages détestent la foudre. Les dégâts ne changent pas, mais le MJ peut s’en servir pour raconter la suite : le loup touché par le feu recule, et le soldat touché par le givre n’arrive plus à vous rattraper.
        </p>
        <Sorts liste={DESTRUCTION} />

        <BookHeading>Guérison</BookHeading>
        <p>
          C’est la magie qui soigne. On l’apprend le plus souvent dans un temple, et les guérisseurs sont bien reçus partout où ils passent.
        </p>
        <p>
          Elle sert aussi contre les morts-vivants, parce qu’elle les brûle. Pour ça, attaquez-les comme avec un sort de Destruction, en essayant d’atteindre leur Garde. Un sort mineur leur fait 2d6 dégâts, et un sort majeur 3d6. C’est 1d6 de plus que d’habitude.
        </p>
        <p>
          Par exemple, un squelette barre l’escalier et il a 12 en Garde. Vous payez 1 point pour un sort mineur, vous faites 14 et vous lancez 2d6. Il va regretter de s’être levé.
        </p>
        <Sorts liste={GUERISON} />

        <BookHeading>Illusion</BookHeading>
        <p>
          C’est la magie qui trompe les gens. Elle leur fait croire des choses. Un garde peut entendre des pas dans une pièce vide, par exemple, et partir voir ce que c’est.
        </p>
        <p>
          Elle marche seulement sur ceux qui ont un esprit. Dans les vieilles ruines, vous rencontrerez des machines qui montent la garde. Elles ne pensent pas, donc l’Illusion ne leur fait rien.
        </p>
        <p>
          Beaucoup de gens se méfient des illusionnistes, parce qu’on ne sait jamais ce qu’ils vous ont déjà fait croire.
        </p>
        <Sorts liste={ILLUSION} />

        <BookHeading>Conjuration</BookHeading>
        <p>
          Avec cette magie, vous faites venir une arme ou une créature d’un autre monde, l’Oblivion. C’est là que vivent les Daedra, qui sont à peu près des démons. Quand vous n’en avez plus besoin, vous renvoyez tout ça là-bas. C’est très pratique le jour où on vous a pris votre épée à l’entrée d’un palais.
        </p>
        <p>
          On peut aussi s’en servir pour interroger un mort, ou pour le relever et lui donner des ordres. Ce sont des sorts majeurs. Si le mort se bat pour vous, il suit les règles de l’atronach, plus bas sur cette page. Attention, relever les morts est très mal vu presque partout. Si ça vous tente, parlez-en d’abord aux autres joueurs, parce que leurs personnages risquent de mal le prendre.
        </p>
        <Sorts liste={CONJURATION} />

        <BookHeading>Altération</BookHeading>
        <p>
          Cette magie change ce qui vous entoure. Votre peau devient dure comme du bois, une clé traverse la pièce jusqu’à votre main, ou vous marchez sur un lac.
        </p>
        <p>
          Tout le monde finit par demander si on peut voler. Malheureusement non. L’Empire, qui gouvernait tout le continent, l’a interdit il y a plus de deux cents ans, et presque plus personne ne sait le faire.
        </p>
        <Sorts liste={ALTERATION} />
      </BookSection>

      <RuleBox label="Règle" title="Se battre avec un atronach">
        <p>
          Un atronach est une grande créature de feu, de glace ou de foudre. Vous pouvez en faire venir un avec un sort majeur de Conjuration, et il se bat à vos côtés jusqu’à la fin du combat. Vous ne pouvez en avoir qu’un à la fois.
        </p>
        <p>
          C’est vous qui le jouez. Il agit juste après votre personnage, et ça ne vous coûte pas d’action. Quand il attaque ou quand il doit éviter un coup, lancez 1d20 et ajoutez 2. Il a 8 points de Santé et il fait 1d6 dégâts.
        </p>
        <p>
          Si le MJ a besoin de ses chiffres comme pour un ennemi, il a 12 en Garde et 12 en Attaque.
        </p>
        <p>
          Par exemple, à votre tour, vous lancez un éclair sur le chef des bandits. Juste après, votre géant de glace le frappe aussi.
        </p>
      </RuleBox>

      <RuleBox label="Règle" title="Peau de chêne avec une armure">
        <p>
          Peau de chêne est un sort d’Altération qui durcit la peau. Une armure et Peau de chêne protègent toutes les deux des coups, mais on ne les additionne pas. Gardez seulement la meilleure des deux.
        </p>
        <p>
          Par exemple, votre armure légère retire 1 dégât à chaque coup et le sort en retire 2. Vous en retirez donc 2. Et quelle que soit votre protection, un coup qui vous touche fait toujours au moins 1 dégât.
        </p>
      </RuleBox>

      <BookSection title="Préparer une potion">
        <p>
          Pas besoin d’être mage pour préparer une potion. Il faut les bonnes plantes et une heure de calme. Faites ensuite un test de Survie ou de Guérison DD 12. Si vous réussissez, vous avez une potion, et ça ne vous a pas coûté de Magie.
        </p>
        <p>
          Celui qui boit une potion ordinaire récupère 1d6 points de Santé, ou 3 points de Magie. Ça dépend de la potion, et vous choisissez laquelle vous préparez. En plein combat, la boire prend votre action.
        </p>
        <p>
          Comme les sorts, une potion ne soigne pas les Blessures, celles qu’on reçoit quand on tombe à 0 point de Santé. Pour ça, il faut une nuit sûre.
        </p>
      </BookSection>

      <BookSection title="Mettre de la magie dans un objet">
        <p>
          On peut aussi enfermer un sort dans un objet. On dit alors que l’objet est enchanté. Il faut un atelier, un mage qui connaît la bonne école, et une pierre d’âme. C’est un cristal rempli de magie, qui donne sa force à l’objet.
        </p>
        <p>
          Le travail prend plusieurs jours. Faites-le donc entre deux scénarios, quand les personnages ont un peu de temps.
        </p>
        <p>
          En général, un objet enchanté donne +1 dans une situation précise. Des bottes peuvent par exemple donner +1 pour grimper. L’objet peut aussi permettre de lancer un sort mineur gratuitement, une fois par jour.
        </p>
      </BookSection>
    </BookPage>
  )
}
