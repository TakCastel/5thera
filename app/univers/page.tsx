import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'L’univers' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="univers"
        eyebrow="Pour les joueurs et le MJ"
        title="L’univers"
        subtitle="Tamriel raconté à ceux qui n’y ont jamais mis les pieds, et à ceux qui veulent y retourner."
      />

      <BookSection>
        <p>
          Vous n’avez jamais touché à un jeu Elder Scrolls ? Aucun problème. Vous trouverez ici tout ce que votre
          personnage a entendu en grandissant, à l’école du temple ou sous la table pendant que les adultes parlaient.
          Lisez tranquille, rien ne dévoile l’intrigue.
        </p>
      </BookSection>

      <BookSection title="Le monde où vous êtes né">
        <p>
          Le monde s’appelle Nirn et votre continent s’appelle Tamriel. On y trouve neuf provinces et une dizaine de
          peuples. Ils se connaissent depuis des milliers d’années, et chacun a une vieille histoire à reprocher aux
          autres.
        </p>
        <p>
          Au marché d’une grande ville, une elfe marchande son poisson à côté d’un Orque en armure. Derrière eux, un
          Khajiit, un homme-chat, vend des épices à une Argonienne couverte d’écailles. Personne ne se retourne. Dans un
          village de montagne, en revanche, tout le monde sort sur le pas de sa porte pour voir passer l’étranger.
        </p>
        <p>
          On voyage à pied, à cheval ou en bateau. Les villes ont des murailles, et on ferme les portes le soir. La
          magie est partout. Au temple, une guérisseuse referme une plaie avec ses mains. Le mage du quartier allume les
          lampes de la rue sans se lever de sa chaise, et ses voisins évitent quand même de le contrarier.
        </p>
        <p>
          Les dieux existent, et il leur arrive de répondre. Sous les champs dorment des ruines plus vieilles que tous
          les royaumes. Quand un paysan entend sa pioche sonner sur du métal, il rebouche le trou et va creuser
          ailleurs. D’autres descendent voir, et quelques-uns remontent riches.
        </p>
        <p>
          Pendant des siècles, des empereurs ont gouverné presque tout ça depuis Cyrodiil, la province du centre. On
          traversait le continent avec la même monnaie dans la poche, et les anciens en parlent encore. Puis le dernier
          de la lignée est mort. La Quatrième Ère a commencé ce jour-là, et elle dure encore.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on raconte à l’auberge">
        <p>
          La campagne commence à la fin de cette Quatrième Ère. Les dragons sont revenus en Bordeciel il y a quelques
          décennies, et de vieux Nordiques, là-haut, jurent encore les avoir vus. Prenez une chaise près du feu,
          commandez à boire et écoutez les tables voisines.
        </p>
        <p>
          Un marchand se plaint des routes. L’Empire manque de soldats et les patrouilles se font rares. Il a dû payer
          quatre gardes pour venir jusqu’ici, et le prix de sa toile a doublé.
        </p>
        <p>
          Sa voisine baisse la voix pour parler du Domaine aldmeri, l’État des Hauts-Elfes. Un parti le dirige, le
          Thalmor, et il est convaincu que les elfes doivent gouverner le monde. Le Domaine tient les îles de l’Archipel
          de l’Automne et les forêts de Val-Boisé, et les rois khajiits lui obéissent souvent.
        </p>
        <p>
          La semaine dernière, elle a vu passer des justiciers, les soldats du Thalmor qui traquent les mauvaises
          prières. Depuis le traité de paix, ils ont le droit de circuler chez vous. Ils sont arrivés à cheval, ils ont
          posé des questions très poliment et ils sont repartis avec le meunier.
        </p>
        <p>
          Le meunier priait Talos. De son vivant, Talos était le plus grand des empereurs, et après sa mort on en a fait
          un dieu. Le traité interdit de le prier. Pour une amulette oubliée dans un tiroir, on vous emmène. Beaucoup de
          familles ont enterré la leur au fond du jardin.
        </p>
        <p>
          Au bout du comptoir, un Rougegarde ricane. Le traité donnait un morceau de son pays, Lenclume, au Domaine. Les
          siens ont refusé. Ils ont continué la guerre tout seuls et ils l’ont gagnée. Il vous le racontera en détail si
          vous lui offrez un verre. Évitez de lui dire que vous êtes impérial.
        </p>
        <p>
          Tout le monde répète que c’est la paix. Pourtant, les marchands font des réserves de grain et on répare les
          murailles. Quand un enfant demande si la guerre va revenir, son père lui dit de finir sa soupe.
        </p>
      </BookSection>

      <BookSection title="Pour aller plus loin">
        <p>
          La <Link href="/univers/geographie">géographie</Link> vous emmène faire le tour des provinces. L’
          <Link href="/univers/histoire">histoire</Link> remonte jusqu’aux premiers elfes et redescend jusqu’à vous.{' '}
          <Link href="/univers/cultures">Peuples et cultures</Link> présente les dix grands peuples, leurs dieux et leurs
          chefs.
        </p>
        <p>
          Vous n’avez que cinq minutes avant la première partie ? Ouvrez « Peuples et cultures » et lisez le passage sur
          votre peuple. Le reste attendra.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si l’un de vous a joué aux jeux">
        <p>
          Demandez-lui comment son histoire s’est terminée. Qui a gagné la guerre civile en Bordeciel ? Qu’est devenu
          l’empereur Titus Mede II, qui avait signé la paix ? Et l’Enfant de dragon, le héros qui a combattu les
          dragons ? Ses réponses seront la vérité dans votre partie.
        </p>
        <p>
          Personne n’a joué ? Un nouvel empereur est monté sur le trône. On le dit prudent et on le voit peu.
        </p>
      </RuleBox>

      <RuleBox label="Conseil" title="Ce qui vient des jeux et ce qui vient de nous">
        <p>
          Certains encadrés portent une étiquette. « Canon » veut dire que ça vient des jeux. « Apocryphe » signale un
          texte officieux ou une idée de passionnés, et tout le monde n’est pas d’accord dessus. « Invention de
          campagne » veut dire que c’est de nous. Changez-le si ça vous arrange.
        </p>
      </RuleBox>
    </BookPage>
  )
}
