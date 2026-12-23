import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Les règles' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="regles"
        eyebrow="Pour les joueurs et le MJ"
        title="Les règles"
        subtitle="Il vous faut un dé à vingt faces, une fiche et des amis. Lisez cette page avant la première séance, le reste viendra en jouant."
      />

      <BookSection title="Le jet">
        <p>
          Un jeu de rôle, c’est surtout une conversation. Le maître du jeu, qu’on appelle le MJ, décrit ce qui se passe. Vous dites ce que fait votre personnage, il vous répond, et l’histoire avance.
        </p>
        <p>
          La plupart du temps, votre personnage réussit ce que vous annoncez. Il ouvre une porte, il monte un escalier, on ne sort pas le dé pour ça. On le sort quand il peut rater et que ça changerait la suite. Lancer le dé s’appelle faire un jet, ou un test.
        </p>
        <p>
          Le MJ vous dit d’abord quel chiffre il faut atteindre. Ce chiffre est le DD, le degré de difficulté. Vous lancez un dé à vingt faces, noté 1d20, et vous ajoutez votre niveau dans la compétence qui sert.
        </p>
        <ul>
          <li>Vous atteignez le DD ou vous le dépassez : c’est réussi.</li>
          <li>Il vous manque de 1 à 4 points : vous réussissez quand même, et ça vous coûte quelque chose.</li>
          <li>Il vous manque 5 points ou plus : c’est raté, et la situation se complique.</li>
          <li>Le dé affiche 20 : c’est réussi, quel que soit le DD. On appelle ça un 20 naturel.</li>
          <li>Le dé affiche 1 : c’est raté, quel que soit votre total. C’est le 1 naturel.</li>
        </ul>
        <BookHeading>Un exemple</BookHeading>
        <p>
          Dro’zhan est un Khajiit, un homme-chat. Il veut ramper sous la fenêtre d’un poste de garde. Il a +4 en Furtivité et le MJ annonce DD 12.
        </p>
        <ul>
          <li>Le dé fait 8, et 8 + 4 donnent 12. Dro’zhan passe, personne n’a rien entendu.</li>
          <li>Le dé fait 5, le total est de 9. Il manque 3 points. Dro’zhan passe aussi, mais sa gourde reste accrochée à la palissade et un garde la trouvera.</li>
          <li>Le dé fait 2, le total est de 6. Il manque 6 points. Le volet s’ouvre juste au-dessus de sa tête.</li>
        </ul>
      </BookSection>

      <BookSection title="Choisir le DD">
        <p>
          Le MJ choisit le DD et l’annonce avant le jet. Inutile de chercher le chiffre parfait. Imaginez quelqu’un d’ordinaire à la place du personnage, demandez-vous s’il aurait du mal, et prenez la ligne qui ressemble le plus.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>DD</th>
                <th>Difficulté</th>
                <th>Par exemple</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8</td>
                <td>Facile sous pression</td>
                <td>Grimper sur un toit bas pendant qu’on vous cherche</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Ordinaire</td>
                <td>Suivre des traces fraîches dans la boue</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Sérieux</td>
                <td>Ouvrir la serrure d’une cellule impériale</td>
              </tr>
              <tr>
                <td>15</td>
                <td>Difficile</td>
                <td>Convaincre un garde méfiant de désobéir</td>
              </tr>
              <tr>
                <td>18</td>
                <td>Exceptionnel</td>
                <td>Désarmer un vieux piège à vapeur prêt à sauter</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Les personnages deviennent plus forts et la campagne suit. Elle est découpée en quatre actes. Les DD vont de 8 à 13 dans l’acte I, de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III et de 13 à 18 dans l’acte IV.
        </p>

        <BookHeading>Vos chances</BookHeading>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Compétence</th>
                <th>DD 10</th>
                <th>DD 12</th>
                <th>DD 15</th>
                <th>DD 18</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>+0</td>
                <td>55 %</td>
                <td>45 %</td>
                <td>30 %</td>
                <td>15 %</td>
              </tr>
              <tr>
                <td>+2</td>
                <td>65 %</td>
                <td>55 %</td>
                <td>40 %</td>
                <td>25 %</td>
              </tr>
              <tr>
                <td>+4</td>
                <td>75 %</td>
                <td>65 %</td>
                <td>50 %</td>
                <td>35 %</td>
              </tr>
              <tr>
                <td>+8</td>
                <td>95 %</td>
                <td>85 %</td>
                <td>70 %</td>
                <td>55 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Ce tableau compte seulement les réussites nettes. Les réussites avec un prix ajoutent jusqu’à 20 % de chances. Avec +2 contre DD 12, vous obtenez ce que vous vouliez trois fois sur quatre, et de temps en temps vous le payez.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          Il manquait de 1 à 4 points. Le personnage a ce qu’il voulait et le MJ décide ce que ça lui coûte. L’ennui se voit tout de suite, et il reste moins grave qu’un échec. En voici quelques-uns qui marchent toujours.
        </p>
        <ul>
          <li>Du bruit. La porte cède et quelqu’un l’a entendue.</li>
          <li>Du temps. La serrure s’ouvre enfin, et la relève arrive au bout du couloir.</li>
          <li>Du matériel. Le crochet casse, ou la corde reste accrochée là-haut.</li>
          <li>Un bobo. Le personnage perd 1d4 points de Santé, le résultat d’un dé à quatre faces.</li>
          <li>Une dette. Le témoin veut bien se taire, et il reviendra demander un service.</li>
        </ul>
        <p>
          Vous séchez ? Demandez aux joueurs. Ils ont souvent une meilleure idée, et elle est plus cruelle.
        </p>
        <RuleBox label="Règle" title="Quand il n’y a pas de prix">
          <p>
            Quelques jets sont simplement réussis ou ratés : l’attaque, la défense, l’initiative (qui agit en premier au combat), le Sang-froid et le jet d’un personnage à terre. Vous attaquez et il vous manque 1 point ? Votre épée passe à côté.
          </p>
          <p>
            Un 1 naturel est toujours un échec complet, même s’il ne manquait que 2 points.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider quelqu’un</BookHeading>
        <p>
          Vous pouvez aider un autre personnage si vous dites comment. Son joueur ajoute +2 à son jet. Une seule personne peut aider à la fois, et elle partage les ennuis. Vous teniez la corde d’un ami quand la passerelle a lâché ? Vous tombez avec lui.
        </p>
        <BookHeading>Quand tout le groupe fait la même chose</BookHeading>
        <p>
          Le groupe entier traverse un camp endormi. Chacun fait son jet, et si au moins la moitié des joueurs réussissent, tout le monde passe. À quatre, il suffit donc de deux réussites. Le guerrier peut faire tinter son armure, les autres couvriront le bruit.
        </p>
        <BookHeading>Contre quelqu’un</BookHeading>
        <p>
          Les gens que joue le MJ s’appellent des PNJ, les personnages non joueurs. Pour vous opposer à l’un d’eux, le DD est de 10 + sa compétence. Vous mentez à un douanier qui a +3 en Perception ? Il vous faut 13.
        </p>
        <p>
          Quand deux joueurs s’affrontent, chacun lance 1d20 et ajoute sa compétence. Le plus haut total gagne. Si un voleur fait les poches d’un camarade et qu’ils font tous les deux 14, le camarade garde sa bourse : à égalité, celui qui se défend l’emporte.
        </p>
      </BookSection>

      <BookSection title="Ce que sait faire votre personnage">
        <p>
          Il y a quinze compétences. Leur niveau va de 0, quand on n’a rien appris, à 10, quand on est une légende. Au début, votre personnage en a trois à +4 et trois à +2.
        </p>
        <p>
          Il connaît aussi très bien un sujet, la guerre ou le commerce par exemple. C’est son domaine de Savoir, à +4. Un ancien soldat reconnaîtra un vieux blason sur une tombe.
        </p>
        <p>
          Enfin, le Sang-froid dit s’il garde son calme quand un mort se relève devant lui. Tout est détaillé dans la page <Link href="/regles/mecaniques">Compétences</Link>.
        </p>
      </BookSection>

      <BookSection title="Le combat en bref">
        <p>
          En combat, les joueurs lancent le dé pour toucher et aussi pour éviter les coups. Le MJ lance seulement les dégâts de ses créatures. Chaque ennemi a deux chiffres : sa Garde, à atteindre pour le toucher, et son Attaque, à atteindre pour lui échapper.
        </p>
        <ul>
          <li><strong>Qui commence.</strong> Chaque joueur teste Perception DD 12. Ceux qui réussissent agissent avant l’ennemi, les autres après.</li>
          <li><strong>Votre tour.</strong> Vous avez un déplacement et une action. Vous courez jusqu’au bandit, puis vous frappez.</li>
          <li><strong>Attaquer.</strong> Testez Combat au contact, Archerie ou Destruction contre la Garde. Avec +4 contre une Garde de 12, il faut 8 au dé.</li>
          <li><strong>Vous défendre.</strong> Testez Défense contre l’Attaque de l’ennemi. Sans armure lourde, vous pouvez prendre Athlétisme et esquiver. Si vous ratez, vous encaissez.</li>
          <li><strong>Les dégâts.</strong> Une arme légère fait 1d6, une arme à une main ou un arc 1d8, une arme à deux mains 1d10. Une armure légère retire 1 dégât à chaque coup reçu, une armure lourde 2.</li>
          <li><strong>La Santé.</strong> Elle vaut 10 + votre meilleur niveau entre Défense et Athlétisme.</li>
          <li><strong>À terre.</strong> À 0 Santé, vous tombez et vous recevez une Blessure. La troisième vous tue.</li>
        </ul>
        <p>
          La page <Link href="/regles/combat">Combat et blessures</Link> reprend chaque point et raconte une bagarre entière, jet par jet. Si votre personnage lance des sorts, lisez aussi la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Progresser">
        <p>
          Ici, on ne compte pas de points d’expérience. À la fin de chaque scénario, choisissez une compétence que votre personnage a utilisée dans un moment important et ajoutez-lui +1. Votre voleuse a ouvert la grille qui a sauvé tout le monde ? Son Crochetage passe de +4 à +5.
        </p>
        <p>
          Un scénario dure environ une séance, et chaque acte en compte plusieurs. À la fin d’un acte, chacun gagne encore +1 dans une compétence. Le Savoir monte de la même façon.
        </p>
        <p>
          Faites-le ensemble avant de vous quitter. C’est le moment où tout le monde reparle de la séance.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pendant</th>
                <th>Niveau maximum d’une compétence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Acte I</td>
                <td>+5</td>
              </tr>
              <tr>
                <td>Acte II</td>
                <td>+6</td>
              </tr>
              <tr>
                <td>Acte III</td>
                <td>+8</td>
              </tr>
              <tr>
                <td>Acte IV</td>
                <td>+10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Votre Santé et votre Magie dépendent de certaines compétences. Quand l’une d’elles monte, refaites le calcul.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si la règle manque">
        <p>
          Un joueur aura forcément une idée que nous n’avons pas prévue. Il veut faire rouler un tonneau de poix enflammée dans l’escalier ? Prenez la compétence la plus proche, choisissez un DD entre 10 et 15, dites ce qui arrivera s’il rate, et lancez. Vous chercherez la bonne page après la partie.
        </p>
      </RuleBox>
    </BookPage>
  )
}
