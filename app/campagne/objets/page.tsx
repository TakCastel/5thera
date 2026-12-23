import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Objets et artefacts' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="objets"
        eyebrow="Réservé au maître du jeu"
        title="Objets et artefacts"
        subtitle="Des papiers volés, des pierres qui chantent et deux navires faits pour le ciel."
      />

      <BookSection title="L’essentiel">
        <p>
          Voici les objets importants de la campagne, dans l’ordre où les personnages les trouvent. Presque tous ont été inventés pour elle.
        </p>
        <p>
          Beaucoup viennent des Dwemers, un peuple d’ingénieurs disparu. Le Thalmor les cherche pour reconstruire le Numidium, un colosse de métal, et pour atteindre une vieille machine sur Masser, la plus grande des deux lunes.
        </p>
      </BookSection>

      <BookSection title="Les papiers de Fort Brisegrès">
        <BookHeading>Le dossier aux trois plumes</BookHeading>
        <p>
          C’est un étui de cuir plat, qui se glisse sous une chemise. Son cachet de cire montre trois plumes autour d’un œil, la marque des hommes du Thalmor qui travaillent en secret au colosse.
        </p>
        <p>
          Il contient trois feuilles. La première est une énorme liste d’achats de pièces dwemers, pour un chantier près d’Alinor, la capitale des Hauts-Elfes. La deuxième donne la position de l’Airain creux, en langage de géomètre. La troisième, signée Vaelion Sul, ordonne de faire taire tous ceux qui ont lu ces comptes.
        </p>
        <p>
          Si les personnages le montrent à quelqu’un que l’affaire inquiète, ils ont +2 au jet de Discours. Le contact de l’acte II reconnaîtra le cachet, même cassé.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> l’a volé au Thalmor et l’Empire l’a caché. Le groupe peut le prendre au scénario <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>.
        </p>

        <BookHeading>La copie cousue dans une veste</BookHeading>
        <p>
          Une simple feuille, avec la carte de la ruine et les trois plumes redessinées à la main. Elle suffit pour trouver l’Airain creux, mais elle ne prouve rien.
        </p>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> a recopié la carte trois semaines avant l’attaque, en croyant y voir un trésor. Il a fallu décoller le cachet, et elle l’a recollé ensuite.
        </p>
        <p>
          Elle avoue tout au scénario 2 ou 3. Si elle est fâchée ou absente, le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj> l’a achetée et la donne au groupe à Puits-Maigre. Si le Thalmor récupère l’étui, il voit la colle et cherche la copie.
        </p>

        <BookHeading>La lettre du conseiller</BookHeading>
        <p>
          Une page signée du conseiller Vicentius Daro. Elle ordonne au <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> de garder Ammar et de se taire.
        </p>
        <p>
          Au scénario 8, elle donne +2 pour convaincre Daro ou la légate Serena Aquilios, à qui l’on avait tout caché. Ce bonus sert une seule fois avec chacun.
        </p>
        <p>
          Au scénario 1, Varo la donne si on l’a convaincu. Sinon, il faut la voler dans son bureau avant que la tour s’écroule.
        </p>

        <BookHeading>La moitié du bâtonnet d’os</BookHeading>
        <p>
          Un petit bout d’os fendu en deux, qui tient dans une manche. Le contact de l’acte II a l’autre moitié, et les deux s’emboîtent. On a +2 au premier jet de Discours avec ce contact.
        </p>
        <p>
          Il vient d’Ammar. Si les soldats l’emmènent, il le laisse tomber devant le groupe. S’il est libre, il le lui confie au scénario 3 et viendra le réclamer à la fin de la campagne.
        </p>
      </BookSection>

      <BookSection title="Les merveilles de l’Airain creux">
        <p>
          Ces trois objets sont dans l’atelier au fond de la ruine, au scénario 6. Dehors, le <Pnj slug="mercenary-captain-cassian-vel">capitaine Cassian Vel</Pnj> attend le groupe pour lui prendre la tablette et le cristal.
        </p>
        <BookHeading>La tablette du navire</BookHeading>
        <p>
          Une plaque de métal large comme un plateau, gravée des plans d’un navire volant. Dans un coin, on voit la route de Masser. Elle est si lourde qu’on la porte sur le dos, avec -2 en Athlétisme et en Furtivité.
        </p>
        <p>
          Pour la copier, on peut poser une feuille dessus et la noircir au fusain, en une demi-heure et sans jet. On peut aussi la redessiner en deux heures, avec un jet de Savoir (Dwemers) DD 13. Si le jet est raté, la copie contient une erreur qu’on découvrira sur le chantier.
        </p>
        <p>
          Si le groupe la perd, le journal suffit pour le navire et une carte du ciel remplace la route au scénario 11. Mais si le Thalmor a la tablette ou une copie, Vaelion saura où se poser et agira le premier au scénario 14.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          Un carnet aux pages de métal, reliées par un anneau et remplies par plusieurs ingénieurs. Ils expliquent pourquoi leur navire vole à l’éthérium. La magie monte et descend comme une marée, alors que cette pierre donne toujours la même force.
        </p>
        <p>
          Une note dit de partir quand les deux lunes n’en font qu’une, le soir où la petite passe devant la grande. Elle fixera le jour du départ à l’acte III.
        </p>
        <p>
          Après une soirée d’étude, le journal donne +2 à un jet lié au navire ou au Vide, une fois par scénario. Cassian ne sait pas qu’il existe et le groupe le garde toujours.
        </p>

        <BookHeading>La petite pierre bleue</BookHeading>
        <p>
          Un cristal d’éthérium, froid, grand comme un pouce. On l’appelle le fragment. Il chante une note très basse, qu’on sent dans les dents avant de l’entendre.
        </p>
        <p>
          C’est la clé du Pylône d’Aetherius, une machine plus vieille que les Dwemers, qui dort sur Masser. Les Dwemers s’en servaient pour faire tourner toute la ruine. Elle est trop petite pour faire voler un navire, mais les joueurs voudront essayer.
        </p>
        <p>
          Près d’une machine dwemer en marche, sa note monte et donne +2 en Perception pour la repérer. Les machines l’entendent aussi et attaquent d’abord son porteur. La <Pnj slug="mercenary-mage-linneve">mage Linneve</Pnj>, au service de Cassian, l’entend à moins de dix pas. Au bastion, on range le fragment dans un coffret doublé de plomb.
        </p>
        <p>
          Si le groupe le perd au scénario 7, il part pour Anvil dans les bagages du Thalmor. Le groupe le récupère toujours au scénario 9.
        </p>
      </BookSection>

      <BookSection title="Les pièces de l’Espoir de Cyrodiil">
        <BookHeading>La grosse pierre d’Anvil</BookHeading>
        <p>
          Un bloc d’éthérium à peine taillé, bien plus gros que le fragment. Installé au centre du navire, il en devient le cœur et le fait voler.
        </p>
        <p>
          Vaelion le voulait pour son propre navire, et la douane d’Anvil l’a saisi par hasard. Dans <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, des soldats viennent le reprendre.
        </p>
        <p>
          Le groupe repart toujours avec. La pierre reste intacte s’il arrête les voleurs à l’entrepôt ou s’il coule leur chaloupe dans le port. Sinon, l’orage retourne la chaloupe plus loin, la pierre se fêle et le navire aura une avarie.
        </p>

        <BookHeading>Trois trésors à rapporter au chantier</BookHeading>
        <p>
          Dans <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, il manque trois pièces que personne ne sait plus fabriquer. Pendant que le groupe les cherche, un saboteur travaille au chantier.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Où la trouver</th>
                <th>À quoi elle sert</th>
                <th>Si elle est abîmée</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Bride d’éthérium</strong>
                </td>
                <td>À Vilverin, une ruine ayléide près de la Cité impériale</td>
                <td>Empêche le cœur du navire de s’emballer</td>
                <td>Le navire tremble et s’entend de loin</td>
              </tr>
              <tr>
                <td>
                  <strong>Carte du ciel</strong>
                </td>
                <td>Dans une bibliothèque hantée, sous la Cité impériale</td>
                <td>Donne la route de Masser</td>
                <td>Le navire dérive et répond en retard</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans un abri du Marais noir, que le Thalmor est en train de vider</td>
                <td>Gardent l’air et la chaleur autour du navire</td>
                <td>L’équipage a froid et entend des voix</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Chaque pièce abîmée ou sabotée compte pour une avarie. Les plaques sont fragiles, et il faut un jet de groupe d’Athlétisme ou de Survie pour leur faire traverser le marais. Si le Thalmor en emporte une partie, le navire de Vaelion sera protégé et tirera deux fois au scénario 14.
        </p>

        <BookHeading>Le vaisseau du groupe</BookHeading>
        <p>
          Une grande carcasse dwemer rafistolée avec du laiton ancien et du bois si neuf qu’il sent la résine. Le pont est étroit et tout vibre quand on accélère. Une quinzaine de personnes tiennent à bord, avec peu de bagages.
        </p>
        <p>
          Sa résistance s’appelle la Coque. Elle commence à 6, moins 1 par avarie. Il en faut au moins 2 pour rentrer sur Nirn. <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> explique comment la défendre et ce qui arrive à 0.
        </p>
        <p>
          La carcasse dormait depuis deux siècles dans un hangar impérial du lac Rumare. Les artificiers l’ont reconnue grâce aux plans de l’Airain creux, et on l’a portée en morceaux jusqu’au bastion.
        </p>
      </BookSection>

      <BookSection title="Ce qui attend sur la lune rouge">
        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          Une grande colonne de cristal et de métal, dans une salle ronde sous la surface de Masser. Des mages dont on a perdu le nom l’ont construite il y a des milliers d’années. Les Mananautes, les anciens explorateurs du ciel de l’Empire, l’appelaient la Clé du Treillis.
        </p>
        <p>
          Les deux lunes gardent le monde dans une seule histoire, et le Pylône commande les lunes. Vaelion voudrait en choisir une autre. La machine agit aussi sur le Numidium. Ce colosse a été conçu pour marcher avec le Cœur de Lorkhan, un dieu mort, et les lunes seraient les restes de ce dieu.
        </p>
        <p>
          Dans <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, le groupe pose le fragment dans son encoche et fige le colosse jusqu’à l’aube. Dans <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, il choisit la suite. Donnez-lui les deux prix avant.
        </p>
        <p>
          <strong>Détruire le Pylône.</strong> Le colosse et le fragment sont brisés. Les lunes se dérèglent, et la magie s’affaiblit pendant des années.
        </p>
        <p>
          <strong>Changer son réglage.</strong> Le colosse est démonté sans dégâts et le fragment reste en place. Quelqu’un doit rester assis dans le siège, sur Masser, jusqu’à sa mort.
        </p>

        <BookHeading>L’Oiseau du soleil de Vaelion</BookHeading>
        <p>
          De loin, le navire est magnifique, tout en dorures. De près, la charpente est pourrie depuis longtemps.
        </p>
        <p>
          Il amène Vaelion au scénario 14 et tire une fois sur la salle du Pylône, ou deux fois si le Thalmor a rapporté du verre de garde. L’Espoir de Cyrodiil peut prendre un tir à la place des personnages et perd alors 2 points de Coque.
        </p>
        <p>
          L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj> a sorti d’une ruine ce navire de ses ancêtres, vieux de plusieurs milliers d’années. Sans la pierre d’Anvil, il le porte avec sa seule magie, et il arrive fatigué.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            Les Oiseaux du soleil et les Mananautes existent dans les jeux. Que l’un de ces navires vole encore pendant la Quatrième Ère, c’est une invention de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les géants d’airain">
        <BookHeading>Le Numidium revenu d’entre les histoires</BookHeading>
        <p>
          Un géant de métal qui apparaît et disparaît en marchant. Deux témoins côte à côte ne racontent pas la même chose. On l’appelle aussi Marche-Airain ou le Dieu d’airain.
        </p>
        <p>
          On ne le combat pas, et il n’a ni Santé ni Garde. Quand il est proche, demandez un jet de Sang-froid DD 13. Vous pouvez aussi décrire deux versions de la même scène et laisser les joueurs dire laquelle ils gardent. Il s’arrête dès qu’on voit Masser dans le ciel.
        </p>
        <p>
          On finit de l’assembler pendant la bataille d’Anvil, et il se met en marche juste après.
        </p>
        <p>
          Les Dwemers ont disparu avant de s’en servir. Tiber Septim, le fondateur de l’Empire, l’a réveillé avec une source d’énergie nommée la Mantella pour soumettre les Hauts-Elfes. Il a été détruit il y a plus de deux siècles, un jour où plusieurs versions du monde se sont mélangées. Vaelion a rassemblé les morceaux restés dans chacune.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan et le Nérévarine">
          <p>
            Akulakhan est une copie inachevée du Numidium, cachée sous le Mont Écarlate, le volcan de Morrowind. Dans les jeux, le Nérévarine, le héros de cette province, détruit ce colosse en 3E 427. Un texte apocryphe le montre pourtant aux commandes.
          </p>
          <p>
            Si votre table aime Morrowind, faites-le surgir au scénario 14, dans un Akulakhan reconstruit ou venu d’une Cassure du Dragon, un moment où plusieurs histoires existent ensemble. Il retient l’Oiseau du soleil, et l’Espoir de Cyrodiil ne perd pas de Coque. Le groupe s’occupe toujours de Vaelion et du Pylône.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au fond des vieux coffres">
        <p>
          Les joueurs fouillent une pièce que vous n’aviez pas préparée ? Piochez ici. Rien de tout cela ne déséquilibre la partie.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Objet</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Potion de soin</td>
                <td>Rend 1d6 Santé, en une action</td>
              </tr>
              <tr>
                <td>Potion de magie</td>
                <td>Rend 3 Magie, en une action</td>
              </tr>
              <tr>
                <td>Trousse de bandages (3 usages)</td>
                <td>+2 en Survie pour stabiliser quelqu’un</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Si un jet de Crochetage est raté, on perd du temps mais l’outil ne casse pas</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>+2 pour manipuler un mécanisme, ou enflamme le sol pendant un tour (1d6 dégâts)</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer</td>
                <td>+2 à un jet sur un mécanisme dwemer, une seule fois. Dans le coffret du fermier Odran Sel, au scénario 5</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Ce cristal des ruines ayléides rend toute la Magie, puis s’éteint. Très rare</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>+2 en Discours avec un garde, tant que le nom écrit dessus reste crédible</td>
              </tr>
              <tr>
                <td>Bague au cachet des trois plumes</td>
                <td>Un homme du Thalmor prend son porteur pour l’un des siens, le temps d’une conversation. Cassian Vel en porte une au scénario 7</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
