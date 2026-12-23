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
        subtitle="« Qu’est-ce que vous faites ? » On va vous poser cette question toute la soirée, et cette page vous apprend à y répondre."
      />

      <BookSection title="Comment se passe une partie">
        <p>
          Quatre amis sont assis autour d’une table, avec des dés et des feuilles. L’un d’eux prend la parole, et les trois autres se retrouvent en pleine nuit dans un village de Tamriel, le continent où se passe l’histoire.
        </p>
        <RuleBox label="Exemple" title="Une mule à récupérer">
          <p>
            « Vous êtes accroupis derrière un muret, dit-il. De l’autre côté, il y a la cour de la douane, et au fond, l’écurie. Votre mule y est enfermée, parce que vous n’avez pas payé la taxe. Une lampe brûle à la fenêtre du poste de garde. Qu’est-ce que vous faites ? »
          </p>
          <p>« La mule, elle a l’air comment ? » demande Nadia.</p>
          <p>« Vexée. »</p>
          <p>« Moi, je veux savoir combien ils sont là-dedans, dit Bastien. Je m’approche de la fenêtre et j’écoute. »</p>
          <p>« Deux gardes jouent aux cartes. L’un des deux perd, et il le prend mal. »</p>
        </RuleBox>
        <p>
          C’est un jeu de rôle, et vous venez d’en voir l’essentiel. Celui qui décrit la cour est le maître du jeu, ou MJ. Il joue aussi tous les habitants du monde, du roi à l’aubergiste. Les trois autres sont les joueurs, et chacun a son personnage. Nadia joue Iszara, une guerrière du désert. Bastien joue Dro’zhan, un voleur khajiit, c’est-à-dire un homme-chat. Chloé joue Oriane, une mage qui déteste courir.
        </p>
        <p>
          Bastien a dit ce que faisait Dro’zhan, le MJ lui a répondu, et la scène a avancé sans un seul dé. Toute la partie fonctionne ainsi.
        </p>
        <p>
          Pour jouer dès ce soir, lisez les trois premières parties de cette page. Vous chercherez le reste au moment où vous en aurez besoin.
        </p>
      </BookSection>

      <BookSection title="Quand on lance le dé">
        <p>
          Chaque joueur a devant lui une fiche, la feuille où sont notées les compétences de son personnage. Avec « Furtivité +4 », il est très discret. Avec 0, il n’a jamais appris.
        </p>
        <p>
          Ouvrir une porte ou monter un escalier réussit toujours. On lance un dé seulement si l’échec est possible et qu’il changerait la suite de l’histoire. Cela s’appelle un jet, ou un test, et il se déroule en trois temps.
        </p>
        <ol>
          <li>Le MJ choisit la compétence, par exemple la Furtivité pour se cacher.</li>
          <li>Il annonce le DD, le « degré de difficulté ». C’est le total à atteindre.</li>
          <li>Vous lancez le dé à vingt faces, puis vous ajoutez votre compétence.</li>
        </ol>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Votre total</th>
                <th>Résultat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Égal ou supérieur au DD</td>
                <td>Réussite</td>
              </tr>
              <tr>
                <td>De 1 à 4 points en dessous</td>
                <td>Réussite avec un prix : vous y arrivez, avec un petit ennui</td>
              </tr>
              <tr>
                <td>5 points ou plus en dessous</td>
                <td>Échec, et votre situation se complique</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Deux chiffres du dé comptent tout seuls, sans aucun bonus. Un 20 réussit toujours, même contre un DD trop haut pour vous. Un 1 est toujours un échec complet. On les appelle le « 20 naturel » et le « 1 naturel ».
        </p>

        <RuleBox label="Exemple" title="Dro’zhan passe sous la fenêtre">
          <p>« Je passe sous la fenêtre pour aller jusqu’à l’écurie, dit Bastien. À quatre pattes. »</p>
          <p>
            Si les gardes l’entendent, la soirée change complètement. Le MJ demande donc un jet de Furtivité, DD 12. Dro’zhan a +4.
          </p>
          <p>« Il me faut 8 au dé. » Bastien lance. « Cinq. Ça fait 9. Aïe. »</p>
          <p>
            « Il te manque 3 points, alors tu passes, mais avec un prix, dit le MJ. Tu arrives devant l’écurie, tu veux boire un coup, et ta gourde n’est plus à ta ceinture. Elle est restée sous la fenêtre. »
          </p>
          <p>« Il y a mon nom dessus », dit Bastien.</p>
          <p>
            Avec un 8 au dé, il serait passé sans laisser de trace. Avec un 2, il lui aurait manqué 6 points, et la fenêtre se serait ouverte au-dessus de sa tête.
          </p>
        </RuleBox>

        <BookHeading>À quoi servent les autres dés</BookHeading>
        <p>
          Les dés à 4, 6, 8 et 10 faces comptent surtout les dégâts et les soins. Les règles les écrivent en abrégé : 1d20 est un dé à vingt faces, et 2d6 la somme de deux dés à six faces. Un 3 et un 5 font donc 8.
        </p>
        <p>
          Un seul jeu de dés suffit pour toute la table, et une application sur téléphone peut le remplacer.
        </p>
      </BookSection>

      <BookSection title="Réussir avec un prix">
        <p>
          Avec un prix, votre personnage obtient bien ce qu’il voulait. Le MJ ajoute un ennui immédiat, toujours moins grave qu’un échec, et c’est souvent lui qui lance la scène suivante.
        </p>
        <RuleBox label="Exemple" title="La serrure de l’écurie">
          <p>
            Dro’zhan s’attaque à la serrure. C’est un jet de Crochetage, DD 10, et il a +2. Le dé fait 6, plus 2, ça donne 8. Il manque 2 points.
          </p>
          <p>« La serrure s’ouvre, dit le MJ. Et… je n’ai pas d’idée. Qu’est-ce qui pourrait mal tourner ? »</p>
          <p>« La mule est contente de nous voir », propose Chloé.</p>
          <p>
            « Très contente. » Le MJ pose ses deux mains sur la table et se met à braire. Dans le poste de garde, une chaise racle le plancher.
          </p>
        </RuleBox>
        <RuleBox label="Règle" title="Les jets sans prix">
          <p>
            Certains jets n’ont que deux résultats, la réussite ou l’échec, et un seul point manquant suffit à échouer.
          </p>
          <ul>
            <li><strong>En combat :</strong> l’attaque, la parade, l’esquive, le test du début et celui d’un personnage à terre.</li>
            <li><strong>Face à la peur :</strong> le test de Sang-froid.</li>
            <li><strong>Sur un 1 naturel :</strong> n’importe quel jet.</li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Agir à plusieurs">
        <BookHeading>Aider un ami</BookHeading>
        <p>
          Dites comment votre personnage aide l’autre, et le joueur aidé ajoute +2 à son jet. Il ne peut recevoir qu’une seule aide. En combat, elle vous coûte votre action. Si le jet échoue, vous partagez les ennuis, et le MJ vous prévient avant le lancer.
        </p>
        <RuleBox label="Exemple" title="La barre du portail">
          <p>
            Pour faire sortir la mule, il faut ouvrir le portail, fermé par une grosse barre de chêne. Iszara veut la soulever. Le MJ demande de l’Athlétisme, DD 12, et elle a +2.
          </p>
          <p>« Oriane prend l’autre bout, dit Chloé. Je l’aide. »</p>
          <p>« D’accord. Mais si la barre tombe, elle tombe sur vos pieds à toutes les deux. »</p>
          <p>
            Chloé regarde Nadia, puis hoche la tête. Nadia lance le dé et fait 8, plus 2 en Athlétisme, plus 2 grâce à Oriane. Ça donne 12, et la barre se pose dans l’herbe sans un bruit.
          </p>
        </RuleBox>

        <BookHeading>Tout le groupe à la fois</BookHeading>
        <p>
          Pour traverser ensemble un camp endormi, chaque joueur fait son jet. Il faut qu’au moins la moitié du groupe réussisse, donc deux joueurs sur trois ou sur quatre, et tout le monde passe. Les réussites avec un prix comptent aussi, chacune avec son ennui. En dessous de la moitié, tout le groupe échoue.
        </p>
        <RuleBox label="Exemple" title="Trois amis et une mule traversent la place">
          <p>Sur la place du village, des soldats dorment autour d’un feu. Le MJ demande un jet de Furtivité à chacun, DD 10.</p>
          <ul>
            <li>Bastien fait 11, plus 4, ça donne 15. C’est réussi.</li>
            <li>Nadia fait 4. Son armure lourde lui donne -2, il lui reste 2. C’est raté.</li>
            <li>Chloé fait 7 et n’ajoute rien. Il lui manque 3 points, donc elle réussit avec un prix.</li>
          </ul>
          <p>
            « Deux réussites sur trois, vous passez, dit le MJ. Dro’zhan tient l’épée d’Iszara pour qu’elle arrête de cogner contre sa jambe. Oriane, un chien se lève et te suit. »
          </p>
          <p>« Méchant ? »</p>
          <p>« Pire. Il t’a adoptée. »</p>
          <p>« Et la mule, elle ne lance pas de dé ? » demande Nadia.</p>
          <p>« Ne lui donne pas d’idées. »</p>
        </RuleBox>

        <BookHeading>Quand quelqu’un vous résiste</BookHeading>
        <p>
          Les personnages du MJ s’appellent des PNJ, pour « personnages non joueurs ». Si vous voulez en tromper un ou lui résister, le DD est de 10 + sa compétence. Un DD donné par un scénario, ou par le tableau du MJ plus bas, passe avant ce calcul.
        </p>
        <RuleBox label="Exemple" title="Le douanier de la porte">
          <p>
            Un douanier garde la sortie du village. Il lève sa lanterne vers la mule. « Elle me dit quelque chose, cette bête. »
          </p>
          <p>« Elle est malade, répond Chloé. On l’emmène loin des autres. »</p>
          <p>« Malade de quoi ? »</p>
          <p>« On ne sait pas. L’homme qui la soignait est mort hier. »</p>
          <p>
            Le douanier a +3 en Perception pour repérer un mensonge. Le DD est donc de 13. Chloé lance le dé et fait 12, plus 2 en Discours, ça donne 14. Le douanier remonte son col sur son nez et leur ouvre la porte à bout de bras.
          </p>
        </RuleBox>
        <p>
          Entre deux joueurs, chacun lance 1d20 et ajoute sa compétence. Le plus haut total l’emporte, et l’égalité profite au défenseur. Un voleur qui fait 14 contre les 14 de son camarade repart les mains vides.
        </p>
      </BookSection>

      <BookSection title="Les talents de votre personnage">
        <p>
          Il existe quinze compétences, notées de 0 pour un ignorant à +10 pour une légende. Au départ, vous en avez trois à +4, trois à +2 et neuf à 0. Vous avez aussi +4 dans un domaine de Savoir, votre sujet favori. Grâce à lui, un ancien soldat reconnaît sur une tombe le blason d’un régiment oublié.
        </p>
        <p>
          Et puis il y a la peur. Devant un mort qui se relève, le MJ demande un test de Sang-froid, et vous ajoutez au dé votre Perception ou votre meilleure école de magie, la plus haute des deux. Iszara en rate un dans une crypte, et ses amis doivent la ramener à elle. La scène est racontée dans la page <Link href="/regles/mecaniques">Compétences</Link>, avec le détail des quinze. Pour choisir les vôtres, passez ensuite à la <Link href="/regles/creation-personnage">Création de personnage</Link>.
        </p>

        <BookHeading>Vos chances de réussir</BookHeading>
        <p>
          Ce tableau compte seulement les réussites sans ennui. Avec +4 contre un DD de 12, vous en avez 65 sur 100. Hors combat, les réussites avec un prix s’y ajoutent, jusqu’à 20 % de plus. Avec +2 contre un DD de 12, vous arrivez donc à vos fins trois fois sur quatre.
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
      </BookSection>

      <BookSection title="Le combat en bref">
        <p>
          Les joueurs lancent tous les dés à vingt faces, pour frapper comme pour se protéger. Le MJ lance seulement les dégâts des ennemis. Chacun d’eux a deux chiffres : sa <strong>Garde</strong>, le DD pour le toucher, et son <strong>Attaque</strong>, le DD pour éviter ses coups. Les dégâts font baisser la <strong>Santé</strong>, vos points de vie.
        </p>
        <ul>
          <li><strong>Qui commence.</strong> Test de Perception DD 12. En cas de réussite, vous jouez avant les ennemis, sinon après eux.</li>
          <li><strong>À votre tour.</strong> Un déplacement et une action, par exemple courir jusqu’à un bandit et le frapper.</li>
          <li><strong>Attaquer.</strong> 1d20 + Combat au contact, Archerie ou Destruction, contre la Garde. Une dague fait 1d6 dégâts, une épée ou un arc 1d8, une arme à deux mains 1d10.</li>
          <li><strong>Éviter un coup.</strong> 1d20 + Défense, ou + Athlétisme sans armure lourde, contre l’Attaque. Si vous êtes touché, l’armure légère retire 1 dégât et la lourde 2, mais un coup fait toujours au moins 1 dégât.</li>
          <li><strong>À 0 Santé.</strong> Vous tombez avec une Blessure, et la troisième est mortelle. Un ami à côté de vous peut vous relever avec 1 point de Santé, par une action et un test de Survie ou de Guérison DD 10. En l’attendant, faites à chaque tour un test d’Athlétisme DD 10, et prenez une Blessure de plus à chaque échec.</li>
        </ul>
        <RuleBox label="Exemple" title="Un coup donné et un coup évité">
          <p>
            Un garde barre la route à Iszara. « Je le frappe », dit Nadia. Elle fait 9, plus 4 en Combat au contact, ça donne 13. Le garde a 11 en Garde, il est touché. Elle lance 1d8 pour son épée et lui retire 5 points de Santé.
          </p>
          <p>« Il te rend ton coup, dit le MJ. Il a 11 en Attaque. »</p>
          <p>
            C’est encore Nadia qui lance. Elle fait 6, plus 4 en Défense, plus 1 pour son bouclier. Ça donne 11, et l’épée du garde se plante dans le bois.
          </p>
        </RuleBox>
        <p>
          La fuite, le repos et une bagarre complète vous attendent dans la page <Link href="/regles/combat">Combat et blessures</Link>. Les sorts ont la leur, la page <Link href="/regles/magie">Magie</Link>.
        </p>
      </BookSection>

      <BookSection title="Comment les personnages progressent">
        <p>
          L’histoire est découpée en scénarios, d’environ une soirée chacun, et les scénarios sont regroupés en quatre actes.
        </p>
        <ul>
          <li><strong>Après chaque scénario :</strong> +1 dans une compétence utile à un moment important de la soirée.</li>
          <li><strong>Après chaque acte :</strong> encore +1, dans une autre compétence.</li>
        </ul>
        <p>
          Votre domaine de Savoir peut aussi recevoir ces +1. Faites ces choix ensemble, avant de vous quitter, et profitez-en pour reparler de la soirée.
        </p>
        <RuleBox label="Exemple" title="Ce que leur a appris la mule">
          <p>« Moi, c’est Crochetage, dit Bastien. J’ai ouvert l’écurie. » Il efface son +2 et note +3.</p>
          <p>« Discours, dit Chloé. J’ai fait croire à un homme qu’il allait mourir d’une mule. » Elle passe aussi de +2 à +3.</p>
          <p>Nadia hésite. « Et moi, j’ai fait quoi ? »</p>
          <p>« Tu as soulevé la barre », lui rappelle Chloé. Iszara gagne donc +1 en Athlétisme.</p>
        </RuleBox>
        <p>Chaque acte fixe un maximum, le même pour les compétences et pour le Savoir.</p>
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
          Après une hausse de Défense ou d’Athlétisme, recalculez votre Santé. Après une hausse dans une école de magie, recalculez votre Magie, vos points de sorts.
        </p>
      </BookSection>

      <BookSection title="Pour le maître du jeu">
        <p>Si vous êtes joueur, vous pouvez vous arrêter ici.</p>
        <BookHeading>Choisir un DD</BookHeading>
        <p>
          Les scénarios donnent presque tous les DD. Pour une idée imprévue, imaginez un homme ordinaire à la place du personnage, et prenez dans le tableau la ligne la plus proche. Décidez vite, car un écart de deux points ne se remarque pas à la table.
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
                <td>Facile, sauf dans l’urgence</td>
                <td>Grimper en vitesse sur un toit bas</td>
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
                <td>Désarmer un piège à vapeur sur le point d’exploser</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          D’un acte à l’autre, les personnages se renforcent et les scénarios se durcissent. Leurs DD vont de 8 à 13 dans l’acte I, de 10 à 15 dans l’acte II, de 12 à 17 dans l’acte III, de 13 à 18 dans l’acte IV. Une idée folle peut coûter plus cher.
        </p>
        <RuleBox label="Exemple" title="Une idée imprévue">
          <p>« Je noue les lacets du garde pendant qu’il joue aux cartes », annonce Bastien.</p>
          <p>
            Sous une table, entre deux gardes, un homme ordinaire aurait beaucoup de mal. « Vol à la tire, DD 15, dit le MJ. Et si tu rates, tu es sous leur table. »
          </p>
          <p>Bastien regarde sa fiche, où il a 0 en Vol à la tire. « Finalement, je les laisse jouer. »</p>
        </RuleBox>

        <BookHeading>Trouver un prix</BookHeading>
        <p>Demandez une idée aux joueurs, ou piochez dans cette liste.</p>
        <ul>
          <li><strong>Du bruit.</strong> La porte s’ouvre en grinçant, et quelqu’un l’a entendue.</li>
          <li><strong>Du temps perdu.</strong> La serrure a résisté, et des gardes arrivent au bout du couloir.</li>
          <li><strong>Un outil abîmé.</strong> Le crochet casse, ou la corde reste coincée en haut du mur.</li>
          <li><strong>Un bobo.</strong> Le personnage perd 1d4 points de Santé.</li>
          <li><strong>Une dette.</strong> Un témoin accepte de se taire, contre un service à rendre plus tard.</li>
        </ul>

        <BookHeading>Quand aucune règle ne correspond</BookHeading>
        <p>
          Ne cherchez pas dans les pages en pleine partie. Prenez la compétence la plus proche et un DD entre 10 et 15, puis annoncez le risque avant le lancer.
        </p>
        <RuleBox label="Exemple" title="Le tonneau en feu">
          <p>« Il y a un tonneau en haut de l’escalier ? demande Nadia. J’y mets le feu et je le fais rouler sur les soldats. »</p>
          <p>« Athlétisme, DD 13, répond le MJ. Si tu rates, ta manche brûle avec. »</p>
          <p>« Je remonte ma manche. »</p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
