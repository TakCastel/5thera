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
        subtitle="Il vous faut des dés, une fiche et des amis. Lisez cette page avant la première séance, le reste viendra en jouant."
      />

      <BookSection title="Le jet">
        <p>
          Un jeu de rôle, c’est surtout une conversation. Le maître du jeu, qu’on appelle le MJ, décrit ce qui se passe. Vous dites ce que fait votre personnage, il vous répond, et l’histoire avance.
        </p>
        <p>
          La plupart du temps, votre personnage réussit ce que vous annoncez. S’il ouvre une porte ou monte un escalier, personne ne lance de dé. On en lance un quand il risque de rater et que l’échec changerait la suite. Ça s’appelle faire un jet, ou un test.
        </p>
        <p>
          Le MJ choisit d’abord la compétence qui sert, la Furtivité pour se cacher par exemple. Il annonce ensuite le chiffre à atteindre, qu’on appelle le DD, pour degré de difficulté. Vous lancez un dé à vingt faces et vous ajoutez votre niveau dans cette compétence.
        </p>
        <ul>
          <li>Vous atteignez le DD ou vous le dépassez : c’est réussi.</li>
          <li>Il vous manque de 1 à 4 points : vous réussissez quand même, mais ça vous coûte quelque chose.</li>
          <li>Il vous manque 5 points ou plus : c’est raté, et la situation se complique.</li>
          <li>Le dé affiche 20 : c’est réussi, quel que soit le DD. On appelle ça un 20 naturel.</li>
          <li>Le dé affiche 1 : c’est raté, quel que soit votre total. C’est le 1 naturel.</li>
        </ul>
        <BookHeading>L’homme-chat sous la fenêtre</BookHeading>
        <p>
          Dro’zhan est un Khajiit, un homme-chat. Il veut ramper sous la fenêtre d’un poste de garde sans se faire entendre. Il a +4 en Furtivité et le MJ annonce DD 12.
        </p>
        <ul>
          <li>Le dé fait 8, et 8 + 4 donnent 12. Dro’zhan passe, personne n’a rien entendu.</li>
          <li>Le dé fait 5, le total est de 9. Il manque 3 points. Dro’zhan passe aussi, mais sa gourde reste accrochée à la palissade et un garde la trouvera.</li>
          <li>Le dé fait 2, le total est de 6. Il manque 6 points. Le volet s’ouvre juste au-dessus de sa tête.</li>
        </ul>
        <BookHeading>Les dés</BookHeading>
        <p>
          Le dé à vingt faces sert à savoir si on réussit. Les dés à 4, 6, 8 et 10 faces servent surtout à compter les dégâts et les soins. Un jeu complet pour toute la table suffit, et une application de dés sur un téléphone marche aussi.
        </p>
        <p>
          Partout sur ce site, un « d » veut dire dé. 1d20 est un dé à vingt faces, 1d6 un dé à six faces. Pour 2d6, lancez deux dés à six faces et additionnez-les.
        </p>
      </BookSection>

      <BookSection title="Choisir le DD">
        <p>
          Cette partie s’adresse au MJ. Les scénarios donnent presque tous les DD. Quand il en manque un, imaginez quelqu’un d’ordinaire à la place du personnage, demandez-vous s’il aurait du mal et prenez la ligne la plus proche. Le chiffre parfait n’existe pas.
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
          La campagne se joue en quatre actes et devient plus dure à mesure que les personnages progressent. Les DD vont de 8 à 13 dans l’acte I, de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III et de 13 à 18 dans l’acte IV.
        </p>

        <BookHeading>Vos chances de réussir</BookHeading>
        <p>
          À gauche, votre niveau dans la compétence. En haut, le DD.
        </p>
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
          Ce tableau compte seulement les réussites complètes. Si on ajoute celles où il manque de 1 à 4 points, vous gagnez jusqu’à 20 % de chances. Avec +2 contre DD 12, vous obtenez ce que vous vouliez trois fois sur quatre, et une fois sur cinq il faut en payer le prix.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          Quand il manque de 1 à 4 points, le personnage a ce qu’il voulait et le MJ choisit un ennui. Il arrive tout de suite, et il doit rester moins grave qu’un échec. En voici cinq qui marchent toujours.
        </p>
        <ul>
          <li>Du bruit. La porte cède et quelqu’un l’a entendue.</li>
          <li>Du temps. La serrure s’ouvre enfin, et la relève arrive au bout du couloir.</li>
          <li>Un outil. Le crochet casse, ou la corde reste accrochée là-haut.</li>
          <li>Un bobo. Le personnage perd 1d4 points de Santé.</li>
          <li>Une dette. Le témoin veut bien se taire, et il reviendra demander un service.</li>
        </ul>
        <p>
          Si vous séchez, demandez aux joueurs. Ils ont souvent une meilleure idée, et bien plus cruelle.
        </p>
        <RuleBox label="Règle" title="Quand il n’y a pas de prix">
          <p>
            Certains jets sont réussis ou ratés, sans rien entre les deux. C’est le cas quand on attaque, quand on se défend, quand on regarde qui agit en premier au combat, quand on teste son Sang-froid et quand on est à terre. S’il vous manque 1 point pour toucher un bandit, votre épée passe à côté.
          </p>
          <p>
            Si le dé affiche 1, l’échec est toujours complet, même quand il ne manquait que 2 points.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider quelqu’un</BookHeading>
        <p>
          Vous pouvez aider un autre personnage si vous dites comment. Son joueur ajoute alors +2 à son jet. Une seule personne peut aider à la fois, et elle partage les ennuis. Si vous teniez la main d’un ami quand la passerelle a lâché, vous tombez avec lui.
        </p>
        <BookHeading>Quand tout le groupe fait la même chose</BookHeading>
        <p>
          Le groupe entier traverse un camp endormi. Chacun fait son jet, et si au moins la moitié des joueurs réussissent, tout le monde passe. À quatre, deux réussites suffisent. Le guerrier peut faire tinter son armure, ses amis plus discrets rattraperont le coup.
        </p>
        <BookHeading>Contre quelqu’un</BookHeading>
        <p>
          Tous les gens que joue le MJ s’appellent des PNJ, pour personnages non joueurs. Quand vous essayez de tromper l’un d’eux ou de lui résister, le DD est de 10 + sa compétence. Pour mentir à un douanier qui a +3 en Perception, il vous faut 13.
        </p>
        <p>
          Quand deux joueurs s’affrontent, chacun lance 1d20 et ajoute sa compétence. Le plus haut total gagne. À égalité, celui qui se défend l’emporte. Un voleur fait les poches d’un camarade et ils font tous les deux 14 : le camarade garde sa bourse.
        </p>
      </BookSection>

      <BookSection title="Ce que sait faire votre personnage">
        <p>
          Il y a quinze compétences. Leur niveau va de 0, quand on n’a rien appris, à +10, quand on est une légende. Au début, votre personnage en a trois à +4, trois à +2 et les autres à 0.
        </p>
        <p>
          Il connaît aussi très bien un sujet, la guerre ou le commerce par exemple. C’est son domaine de Savoir, à +4. Un ancien soldat reconnaîtra un vieux blason sur une tombe. Enfin, un test de Sang-froid dit s’il garde son calme quand un mort se relève devant lui.
        </p>
        <p>
          La page <Link href="/regles/mecaniques">Compétences</Link> explique tout ça avec des exemples, et la page <Link href="/regles/creation-personnage">Création de personnage</Link> vous aide à choisir.
        </p>
      </BookSection>

      <BookSection title="Le combat en bref">
        <p>
          En combat, les joueurs lancent le dé pour toucher et aussi pour éviter les coups. Chaque ennemi a donc deux chiffres. Sa Garde est le DD pour le toucher, et son Attaque le DD pour éviter ses coups. Le MJ lance seulement les dégâts des ennemis.
        </p>
        <ul>
          <li><strong>Qui commence.</strong> Chaque joueur teste Perception DD 12. Ceux qui réussissent agissent avant l’ennemi, les autres après.</li>
          <li><strong>Votre tour.</strong> Vous avez un déplacement et une action. Vous courez jusqu’au bandit, puis vous frappez.</li>
          <li><strong>Attaquer.</strong> Testez Combat au contact, Archerie ou Destruction contre la Garde. Si vous avez +4 et que l’ennemi a 12 en Garde, il faut faire au moins 8 au dé.</li>
          <li><strong>Vous défendre.</strong> Testez Défense contre l’Attaque de l’ennemi. Si vous ne portez pas d’armure lourde, vous pouvez choisir Athlétisme et esquiver. Si vous ratez, vous prenez le coup.</li>
          <li><strong>Les dégâts.</strong> Une arme légère fait 1d6, une arme à une main ou un arc 1d8, une arme à deux mains 1d10. Une armure légère retire 1 dégât à chaque coup reçu, une armure lourde 2.</li>
          <li><strong>La Santé.</strong> Elle vaut 10 + votre niveau en Défense ou en Athlétisme, le plus haut des deux. Les dégâts la font baisser.</li>
          <li><strong>À terre.</strong> À 0 Santé, vous tombez et vous recevez une Blessure. À la troisième Blessure, votre personnage meurt.</li>
        </ul>
        <p>
          La page <Link href="/regles/combat">Combat et blessures</Link> reprend chaque point et raconte une bagarre entière, jet par jet. Si votre personnage lance des sorts, lisez aussi la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Progresser">
        <p>
          À la fin de chaque scénario, choisissez une compétence que votre personnage a utilisée dans un moment important et ajoutez-lui +1. Si votre voleuse a ouvert la grille qui a sauvé tout le monde, son Crochetage passe de +4 à +5.
        </p>
        <p>
          Un scénario dure environ une séance, et chaque acte en compte plusieurs. À la fin d’un acte, chacun gagne un autre +1 dans une compétence. Vous pouvez mettre ces +1 dans votre Savoir.
        </p>
        <p>
          Faites-le tous ensemble avant de vous quitter, ça donne l’occasion de reparler de la soirée. Aucune compétence ne peut dépasser le maximum de l’acte en cours.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Acte</th>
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
          Votre Santé dépend de Défense et d’Athlétisme, votre Magie de vos écoles de magie. Quand l’une de ces compétences monte, refaites le calcul.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si la règle manque">
        <p>
          Un joueur aura forcément une idée que nous n’avons pas prévue, comme faire rouler un tonneau de poix enflammée dans l’escalier. Prenez la compétence la plus proche, choisissez un DD entre 10 et 15 et dites-lui ce qui arrivera s’il rate. Puis il lance. Vous chercherez la bonne page après la partie.
        </p>
      </RuleBox>
    </BookPage>
  )
}
