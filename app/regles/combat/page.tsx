import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Combat et blessures' }

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Combat et blessures</h1>

      <BookSection>
        <p>
          Un bandit sort des fourrés et abat sa hache sur votre personnage. Vous pouvez dresser votre bouclier ou bondir de côté, et si vous êtes trop lent, vous la prendrez dans l’épaule. Le MJ, le conteur de la partie, s’arrête de parler et vous regarde. C’est à vous de lancer le dé.
        </p>
        <p>
          Ici, le dé à vingt faces reste toujours dans la main des joueurs, qu’ils attaquent ou qu’ils se défendent. Le MJ joue les ennemis, mais il ne lance que leurs dégâts.
        </p>
        <p>
          Un ennemi tient en deux chiffres, que le MJ vous annonce au bon moment. Sa <strong>Garde</strong> est le total à atteindre pour le toucher, et son <strong>Attaque</strong> le total à atteindre pour éviter ses coups. Un bandit ordinaire a 11 et 11.
        </p>
        <p>
          On joue par tours. Chacun agit une fois, joueurs et ennemis, puis on recommence, et la plupart des combats se terminent en trois à cinq tours. Vous pouvez aussi fuir, négocier ou vous rendre.
        </p>
        <p>
          Les règles qui suivent s’appuient sur une bagarre dans un vieux moulin, où trois bandits jouent aux cartes à côté des sacs qu’ils ont volés. Si vous préférez commencer par une vraie partie, <a href="#combat-du-gue">lisez d’abord le combat du gué</a>.
        </p>
      </BookSection>

      <BookSection title="Qui commence">
        <p>
          Votre personnage pousse la porte du moulin. Avant le premier coup, chaque joueur lance 1d20, le dé à vingt faces, et ajoute sa Perception. Il faut atteindre 12, ou 15 si le groupe est tombé dans une embuscade. Ce test fixe l’ordre pour tout le combat :
        </p>
        <ol>
          <li>les joueurs qui ont réussi, dans l’ordre de leur choix ;</li>
          <li>tous les ennemis ;</li>
          <li>les joueurs qui ont raté, dans l’ordre de leur choix aussi.</li>
        </ol>
        <p>
          Vous avez +2 en Perception et le dé donne 11, donc 13. Les trois bandits cherchent encore leurs armes sous la table quand le MJ vous demande ce que vous faites.
        </p>
      </BookSection>

      <BookSection title="Ce que vous pouvez faire à votre tour">
        <p>
          Un tour vous donne un déplacement et une action, dans l’ordre qui vous arrange. Une action est un geste important : attaquer, lancer un sort, boire une potion, relever un ami, forcer une porte.
        </p>
        <p>
          Dégainer, lâcher un objet ou crier ne coûte rien. Vous pouvez donc courir jusqu’à la table, tirer votre épée, traiter le plus gros des trois de voleur de poules et le frapper, tout ça dans le même tour.
        </p>
        <BookHeading>À quelle distance est l’ennemi</BookHeading>
        <p>
          Personne ne compte les mètres. Demandez au MJ, il a trois réponses possibles.
        </p>
        <ul>
          <li><strong>À côté.</strong> Vous frappez tout de suite. C’est aussi la distance pour relever un ami ou lui faire boire une potion.</li>
          <li><strong>Près,</strong> comme les joueurs de cartes, à l’autre bout de la pièce. Votre déplacement vous amène à côté d’eux, et il vous reste votre action.</li>
          <li><strong>Loin,</strong> comme un guetteur au bout d’un champ. Votre tour entier passe à courir, et vous frapperez au suivant.</li>
        </ul>
        <p>
          Un arc ou un sort d’attaque atteint toute cible visible, même collée à vous. S’éloigner d’un ennemi est sans danger, mais il se déplace comme vous et il vous suivra sûrement.
        </p>
        <BookHeading>Attaquer</BookHeading>
        <p>
          Lancez 1d20 et ajoutez votre compétence : Combat au contact pour une épée ou vos poings, Archerie pour un arc, Destruction pour un sort. Si vous atteignez la Garde de l’ennemi, vous le touchez, et vous lancez les dégâts de votre arme.
        </p>
        <ul>
          <li>Arme légère, poings ou barreau de chaise : 1d6.</li>
          <li>Arme à une main, arc ou arbalète : 1d8.</li>
          <li>Arme à deux mains : 1d10.</li>
        </ul>
        <p>
          Le MJ les retire de la Santé de l’ennemi, ses points de vie. À 0, l’ennemi est hors de combat.
        </p>
        <p>
          Le gros bandit se lève en renversant la table. Il a 11 en Garde et 8 points de Santé. Avec votre +4 en Combat au contact et un 7 au dé, vous faites 11, juste assez. Vous lancez 1d8 pour l’épée et vous obtenez 5. Il lui reste 3 points de Santé, et il appelle les deux autres à l’aide.
        </p>
        <BookHeading>Attaquer par surprise</BookHeading>
        <p>
          Un ennemi qui ne vous a pas vu venir prend 1d6 dégâts de plus. Il faut d’abord réussir un test de Furtivité, dont le MJ fixe la difficulté. En plein combat, se cacher prend votre action : vous vous glissez derrière la meule du moulin à ce tour-ci, et vous surgissez au suivant dans le dos de quelqu’un.
        </p>
        <BookHeading>Éviter un coup</BookHeading>
        <p>
          « Le gros te rend ton coup, dit le MJ. Fais 11 ou plus. » Vous lancez 1d20 et vous ajoutez votre Défense. À partir de 11, son Attaque, vous parez sans une égratignure. Mais le dé donne 5, et avec +4, vous n’arrivez qu’à 9. Le MJ lance 1d6 et annonce 5 dégâts, à retirer de votre Santé.
        </p>
        <p>
          Vous pouvez aussi esquiver, avec votre Athlétisme au lieu de votre Défense, sauf en armure lourde. Parade et esquive marchent contre une épée, une flèche ou un éclair. Elles sont gratuites, et vous relancez le dé à chaque coup reçu, même si le même ennemi frappe deux fois.
        </p>
        <BookHeading>Quand le dé fait 20 ou 1</BookHeading>
        <p>
          Un 20 à l’attaque touche toujours et donne le maximum de dégâts, soit 8 pour une épée à 1d8. Par surprise, le dé supplémentaire donne aussi son maximum, 6.
        </p>
        <p>
          Un 1 quand vous parez ou esquivez produit l’effet inverse : l’ennemi vous touche et fait son maximum.
        </p>
        <BookHeading>Quand il vous manque un seul point</BookHeading>
        <p>
          Ailleurs dans le jeu, à 4 points près, vous réussissez quand même et le MJ ajoute un petit ennui. En combat, un seul point de moins suffit pour rater une attaque, une parade ou une esquive. La même sévérité vaut pour le test de Perception du début, pour les tests d’un personnage à terre et pour le Sang-froid, qui sert à ne pas paniquer.
        </p>
        <p>
          Les autres jets gardent la règle habituelle. Vous forcez la trappe du moulin et il vous manque 2 points : elle s’ouvre, mais la poignée vous reste dans la main, et vous ne pourrez plus la refermer derrière vous.
        </p>
        <BookHeading>Aider ou protéger un ami</BookHeading>
        <p>
          Pour aider, dépensez votre action et racontez votre geste. Vous jetez une poignée de farine au visage du bandit, et votre ami ajoute +2 à son prochain jet pendant que l’autre s’essuie les yeux.
        </p>
        <p>
          Pour protéger, postez-vous dans une porte ou un passage étroit et faites un test de Défense DD 12, donc 12 ou plus. En cas de réussite, personne ne passe jusqu’à votre prochain tour. Les ennemis doivent s’en prendre à vous, ou tirer de loin.
        </p>
      </BookSection>

      <BookSection title="Armures et bouclier">
        <p>
          Chaque coup reçu fait 1 dégât de moins avec une armure légère, et 2 de moins avec une armure lourde. Les 5 dégâts du gros bandit tombent donc à 3 si vous portez une armure lourde. Aucune armure ne descend un coup sous 1 dégât.
        </p>
        <p>
          Un bouclier ajoute +1 à vos tests de Défense et occupe une main.
        </p>
        <p>
          L’armure lourde fait aussi du bruit, et ce n’est pas son seul défaut. Regardez le tableau de la page <Link href="/regles/creation-personnage">Création de personnage</Link> avant de la choisir.
        </p>
      </BookSection>

      <BookSection title="Quand on tombe à 0 Santé">
        <p>
          Votre personnage s’écroule et reçoit une <strong>Blessure</strong>, à noter sur sa fiche. Chaque Blessure retire 1 à tous ses jets jusqu’à ce qu’on la soigne. La troisième le tue.
        </p>
        <p>
          À terre, il lutte pour rester en vie. À chacun de vos tours, faites un test d’Athlétisme DD 10, et chaque échec ajoute une Blessure. Les ennemis le laissent tranquille et se tournent vers ceux qui tiennent encore debout.
        </p>
        <BookHeading>Relever un ami</BookHeading>
        <p>
          Venez à côté de lui, dépensez votre action et réussissez un test de Guérison ou de Survie DD 10. Un bandage bien serré, deux claques, et il rouvre les yeux avec 1 point de Santé. Il agira à son prochain tour. Après un échec, vous pourrez réessayer au tour suivant. Ce geste ne coûte pas de Magie.
        </p>
        <p>
          Un sort de soin ou une potion le relève aussi, avec tous les points rendus. La Blessure reste dans les deux cas.
        </p>
        <p>
          Supposons que le moulin tourne mal et que vous tombiez entre deux sacs, avec une première Blessure. Vous avez +2 en Athlétisme, -1 pour la Blessure, et le dé donne 8. Le total est de 9, il fallait 10, et voilà la deuxième. Une amie lâche alors son bandit, se jette à genoux dans la farine et réussit son test. Vous revoilà debout avec 1 point de Santé et -2 à tous vos jets, et le combat continue.
        </p>
        <BookHeading>Mourir ou perdre le combat</BookHeading>
        <p>
          Une Blessure survit au combat. Un personnage qui en porte déjà deux mourra donc dès qu’il retombera à 0 Santé, et le MJ doit prévenir son joueur avant la prochaine bagarre.
        </p>
        <p>
          Un ennemi à 0 Santé ne se bat plus. L’auteur du dernier coup choisit s’il est mort ou assommé.
        </p>
        <p>
          Si tous les personnages sont à terre, le MJ arrête les tests. Le combat est perdu et l’histoire continue, comme le scénario l’a prévu. S’il ne dit rien, le groupe se réveille plus tard, dépouillé ou prisonnier, avec 1 point de Santé chacun.
        </p>
      </BookSection>

      <BookSection title="Se reposer">
        <p>
          Après la bagarre, le groupe a deux façons de se remettre.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Repos</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Souffler</strong>
                  <small>dix minutes au calme, une seule fois après chaque combat</small>
                </td>
                <td>1d6 points de Santé et 2 points de Magie</td>
              </tr>
              <tr>
                <td>
                  <strong>Nuit sûre</strong>
                  <small>un toit, un feu et un guetteur</small>
                </td>
                <td>Toute la Santé et toute la Magie, et une Blessure soignée au plus par blessé</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Personne ne dépasse son maximum. Si vous êtes à 12 sur 14 et que le dé donne 5, vous remontez à 14. Et si des loups vous réveillent au milieu de la nuit, elle ne vaut plus que dix minutes de repos.
        </p>
        <BookHeading>Soigner une Blessure</BookHeading>
        <p>
          Pendant une nuit sûre, un ami ou le blessé lui-même nettoie la plaie, la recoud et change le bandage. Il fait un test de Guérison DD 12, même avec 0 dans cette compétence, et sans dépenser de Magie. La réussite efface une Blessure.
        </p>
        <p>
          À 4 points près, elle s’efface aussi, mais tous les bandages y sont passés, par exemple. En dessous, il faut attendre la nuit suivante, car chaque blessé n’a droit qu’à un test par nuit.
        </p>
      </BookSection>

      <BookSection title="Gagner sans donner de coups d’épée">
        <BookHeading>Se servir du décor</BookHeading>
        <p>
          Écoutez bien la description du lieu, car un feu se renverse, une corde se coupe et une grille se ferme au nez des poursuivants. Proposez votre idée, et le MJ choisit la compétence et la difficulté.
        </p>
        <p>
          « Le sac de farine pendu au plafond, il tient comment ? » demande une joueuse. « Avec une corde, juste à côté de toi », répond le MJ, qui a compris. Il demande un test d’Athlétisme DD 12 pour la détacher au bon moment. Elle fait 15, et le sac s’écrase sur le bandit juste dessous.
        </p>
        <p>
          Conseil au MJ : donnez à ces idées un résultat visible, comme 1d8 dégâts ou un tour perdu pour l’ennemi.
        </p>
        <BookHeading>Discuter</BookHeading>
        <p>
          Un test de Discours peut arrêter un ennemi. Le DD est de 10 + sa compétence pour vous résister, donc 11 face à un bandit qui a +1. Attendez que la moitié de ses amis soient par terre, il écoutera beaucoup mieux.
        </p>
        <p>
          « Ton chef ne se relèvera pas ce soir. La porte est derrière toi, et moi, je ne t’ai jamais vu. » Le dernier bandit du moulin regarde la porte, et le MJ vous fait lancer le dé.
        </p>
        <BookHeading>S’enfuir</BookHeading>
        <p>
          La fuite se décide tous ensemble, au début d’un tour, et elle occupe le tour entier. Chacun fait un test d’Athlétisme pour courir ou de Furtivité pour disparaître, contre l’Attaque de l’ennemi le plus fort. Un ami à terre ne fait pas de test, il suffit que quelqu’un le porte.
        </p>
        <p>
          Si la moitié des joueurs réussissent, tout le groupe s’échappe. À 4 points près, le jet compte comme une réussite, avec un risque. Tout joueur sous le DD qui avait un ennemi à côté de lui doit encore parer ou esquiver un dernier coup en partant.
        </p>
        <p>
          Si plus de la moitié des joueurs ratent, personne ne part. Les ennemis jouent leur tour, sans dernier coup en plus, et vous pourrez réessayer au tour suivant.
        </p>
        <p>
          Des renforts arrivent au moulin, et le groupe saute par la fenêtre. Les bandits ont 11 en Attaque. Nadia fait 14, Bastien 9 et Chloé 4. Le 9 passe à 2 points près, donc deux joueurs sur trois ont réussi, et tout le monde est dehors. Un bandit tenait Bastien par la manche : il doit éviter un dernier coup avant de courir dans les blés avec les autres.
        </p>
        <BookHeading>Se battre avec un allié</BookHeading>
        <p>
          Un soldat que vous avez sauvé peut combattre à vos côtés. Le MJ le confie à un joueur, un différent à chaque combat si vous voulez. L’allié agit juste après le personnage de ce joueur, qui lance les dés pour lui.
        </p>
        <p>
          Il a une Garde et une Attaque, comme les ennemis. Retirez 10 à chacune pour trouver ses bonus. Un vétéran, avec 13 en Attaque et 12 en Garde, ajoute donc +3 pour frapper et +2 pour éviter les coups.
        </p>
      </BookSection>

      <div id="combat-du-gue" />
      <BookSection title="Le combat du gué">
        <p>
          Voici un combat entier, comme si vous étiez assis à la table. Trois joueurs affrontent deux bandits et leur cheffe.
        </p>
        <ul>
          <li>Nadia joue Iszara, une guerrière rougegarde, d’un peuple guerrier du désert.</li>
          <li>Bastien joue Dro’zhan, un Khajiit, c’est-à-dire un homme-chat. Il préfère se battre de loin, à l’arc.</li>
          <li>Chloé joue Oriane, une mage bretonne, d’un peuple humain doué pour la magie. Elle compte bien rester derrière Iszara.</li>
        </ul>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Personnage</th>
                <th>Santé</th>
                <th>Magie</th>
                <th>Attaque avec</th>
                <th>Se défend avec</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Iszara, Rougegarde</strong>
                  <small>Épée (1d8), bouclier, armure lourde (-2 dégâts)</small>
                </td>
                <td>14</td>
                <td>0</td>
                <td>Combat au contact +4</td>
                <td>Défense +4, +1 de bouclier</td>
              </tr>
              <tr>
                <td>
                  <strong>Dro’zhan, Khajiit</strong>
                  <small>Arc (1d8), dague (1d6), armure légère (-1 dégât)</small>
                </td>
                <td>12</td>
                <td>0</td>
                <td>Archerie +4, Combat au contact +2</td>
                <td>Athlétisme +2</td>
              </tr>
              <tr>
                <td>
                  <strong>Oriane, Bretonne</strong>
                  <small>Destruction +4, Guérison +4, Altération +4, Illusion +2, sans armure</small>
                </td>
                <td>10</td>
                <td>18</td>
                <td>Destruction +4</td>
                <td>Athlétisme +0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Le MJ garde ceux des ennemis dans ses notes. Pour distinguer ses deux bandits, il les appelle le Grand et le Roux.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Adversaire</th>
                <th>Santé</th>
                <th>Garde</th>
                <th>Attaque</th>
                <th>Dégâts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Deux bandits (le Grand et le Roux)</td>
                <td>8</td>
                <td>11</td>
                <td>11</td>
                <td>1d6</td>
              </tr>
              <tr>
                <td>La cheffe, une ancienne soldate</td>
                <td>12</td>
                <td>12</td>
                <td>13</td>
                <td>1d8</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BookHeading>Avant les premiers coups</BookHeading>
        <p>
          La pluie a emporté le pont, et il ne reste que le gué. Trois bandits armés y attendent les voyageurs. Le MJ prend une grosse voix pour leur cheffe : « Dix septims par tête, et la mule compte pour une. Et cinq de plus pour le chat. » Le septim est la pièce d’or du pays, et le chat est Dro’zhan, qui déteste ce mot.
        </p>
        <p>
          « Je vais lui parler, dit Nadia. Je lui demande si c’est moins cher à la nage. »
        </p>
        <p>
          « Pendant ce temps, je me glisse dans les roseaux, dit Bastien. Ils la regardent tous, personne ne fait attention à moi, si ? »
        </p>
        <p>
          Le MJ demande un test de Furtivité DD 10. Le dé donne 9, Bastien ajoute 4, et avec 13, Dro’zhan disparaît dans les roseaux. Sa première flèche partira par surprise.
        </p>
        <p>
          La cheffe n’a pas envie de rire et tire son épée. Chacun fait le test de Perception DD 12.
        </p>
        <ul>
          <li>Nadia : 11 au dé, +2, total 13. Réussi.</li>
          <li>Bastien : 8 au dé, +4, total 12. Réussi de justesse.</li>
          <li>Chloé : 7 au dé, +2, total 9. Raté. « Moi, j’avais sorti ma bourse, soupire-t-elle. J’allais payer. »</li>
        </ul>
        <p>
          Iszara et Dro’zhan joueront donc avant les bandits, et Oriane après eux.
        </p>
        <BookHeading>Premier tour</BookHeading>
        <p>
          « Si la cheffe tombe, les autres s’en vont, dit Bastien. Je tire sur elle. » Il fait 14, 10 au dé et 4 d’Archerie, contre une Garde de 12. L’arc fait 5 dégâts et la surprise en ajoute 4. La cheffe passe de 12 points de Santé à 3.
        </p>
        <p>
          « La flèche lui traverse l’épaule, raconte le MJ. Elle recule dans l’eau, elle cherche d’où c’est venu, et elle voit bouger les roseaux. »
        </p>
        <p>
          « Moi, je leur barre la route, dit Nadia. Personne ne touche à la mage. » Iszara frappe le Grand, mais avec 6 au dé et +4, elle fait 10, et il a 11 en Garde. « Il me manque un point ! Je réussis quand même, avec un petit ennui ? » Le MJ secoue la tête, car une attaque ne le permet jamais. L’épée siffle dans le vide.
        </p>
        <p>
          Le Grand riposte. Nadia lance 12, ajoute 4 en Défense et 1 pour son bouclier, et ses 17 dépassent largement les 11 qu’il fallait. Mais pendant qu’elle pare, le Roux la contourne et fonce sur Oriane. Chloé n’a aucun bonus en Athlétisme, le dé donne 8, et l’épée fait 5 dégâts. Il lui reste la moitié de ses 10 points de Santé. « Bon, quelqu’un vient m’aider, là ? »
        </p>
        <p>
          Personne ne peut, parce que la cheffe entre au même moment dans les roseaux. Bastien esquive avec 9 au dé et +2, soit 11, et il lui fallait 13. Sur les 6 dégâts, son armure légère en arrête 1. Dro’zhan descend de 12 à 7.
        </p>
        <p>
          Chloé joue la dernière, et le Roux est toujours devant elle. « Tant pis, je lui envoie du feu dans la figure. » Un sort mineur coûte 1 point de Magie, et Oriane passe de 18 à 17. Le dé donne 13, +4 en Destruction, donc 17 contre une Garde de 11. Le feu fait 4 dégâts, la moitié de la Santé du Roux. « Il tape sur sa manche pour l’éteindre, dit le MJ, et il commence à regarder l’autre rive. »
        </p>
        <BookHeading>Deuxième tour</BookHeading>
        <p>
          La cheffe est maintenant collée à Dro’zhan. « Je peux encore tirer ? » demande Bastien. Il peut. Il fait 16, 12 au dé et +4, et la flèche touche. « Et je fais… deux. Deux dégâts. » La cheffe tient debout avec 1 point de Santé, et toute la table proteste.
        </p>
        <p>
          Nadia lance son dé et se lève de sa chaise. C’est un 20 ! Son épée fait 8 dégâts, son maximum, et le Grand avait justement 8 points de Santé. « Tu décides ce qui lui arrive », dit le MJ. Nadia réfléchit. « Je l’ai frappé avec le plat de la lame. Et je le tire sur la berge, qu’il ne se noie pas. »
        </p>
        <p>
          En voyant tomber son camarade, le Roux s’enfuit à travers la rivière. La cheffe, elle, frappe encore Dro’zhan. Bastien lance le dé pour esquiver, et tout le monde se tait. C’est un 1.
        </p>
        <p>
          Le coup fait donc son maximum, 8 dégâts, et 7 après l’armure. Dro’zhan avait exactement 7 points de Santé. Il s’effondre dans les roseaux, et Bastien note une Blessure sur sa fiche.
        </p>
        <p>
          « Je peux le soigner d’ici ? » demande Chloé.
        </p>
        <p>
          « Avec Mains guérisseuses, il faut le toucher, répond le MJ. Avec Guérison profonde, tu peux d’ici, pour 3 points de Magie. Mais la cheffe sera toujours debout, juste au-dessus de lui. »
        </p>
        <p>
          Chloé regarde Bastien. « Tiens bon un tour. » Elle choisit la foudre, un autre sort mineur, et sa Magie descend à 16. Le dé donne 11, elle fait 15, il fallait 12. L’éclair fait 3 dégâts, et la cheffe n’avait plus qu’un point de Santé. Elle tombe à la renverse dans le gué.
        </p>
        <BookHeading>Troisième tour</BookHeading>
        <p>
          Il n’y a plus d’ennemis, mais Dro’zhan se vide de son sang. À son tour, Bastien devra faire un test d’Athlétisme DD 10, avec -1 pour la Blessure, et risquer d’en recevoir une deuxième.
        </p>
        <p>
          Nadia avait réussi son test de Perception, comme lui, donc elle peut passer devant. « Je cours vers lui. J’ai 4 en Survie, ça marche pour un bandage ? » Oui, contre un DD de 10. Le dé donne 3, elle fait 7. Il manque 3 points, mais ce n’est pas une attaque, et cette fois elle réussit avec un ennui.
        </p>
        <p>
          « Dro’zhan rouvre les yeux, avec 1 point de Santé, dit le MJ. Mais tu avais le dos à la rivière. Le Roux a disparu, et tu ne sais pas de quel côté. Il va sûrement prévenir quelqu’un. »
        </p>
        <BookHeading>Après le combat</BookHeading>
        <p>
          Les trois compagnons soufflent dix minutes au bord de l’eau.
        </p>
        <ul>
          <li>Iszara n’a pas une égratignure et reste à 14 points de Santé.</li>
          <li>Dro’zhan récupère 4 points et remonte à 5.</li>
          <li>Oriane en récupère 3 et remonte à 8. Sa Magie revient à 18.</li>
        </ul>
        <p>
          Dro’zhan garde sa Blessure et son -1 à tous ses jets. Oriane, avec +4 en Guérison, essaiera de la soigner cette nuit, si le groupe trouve un endroit sûr.
        </p>
        <p>
          « Il nous faut un toit, dit Nadia. Et vite, avant que l’autre revienne avec ses copains. » Le MJ décrit alors la fumée d’une ferme, de l’autre côté du gué, et demande qui va frapper à la porte.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Pour que les combats aillent plus vite">
        <p>
          Si vous êtes MJ, interrogez le joueur suivant pendant que le premier lance ses dés. Son plan sera prêt quand viendra son tour.
        </p>
        <p>
          Notez aussi la Santé des ennemis à la vue de tous. Une cheffe à 1 point de Santé change les plans de toute la table.
        </p>
        <p>
          Les chiffres des ennemis sont dans la page <Link href="/regles/adversaires">Bestiaire et adversaires</Link>. Joueurs, laissez-la fermée, elle vous gâcherait des surprises.
        </p>
      </RuleBox>
    </BookPage>
  )
}
