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
          Cette page rassemble les objets importants de la campagne, dans l’ordre où les personnages les découvrent. Pour chacun, vous trouverez d’où il vient, à quoi il ressemble, à quoi il sert et ce qui se passe si le groupe le perd. Sauf mention contraire, ils ont été inventés pour la campagne.
        </p>
        <p>
          Beaucoup viennent des Dwemers, un peuple d’ingénieurs disparu il y a des milliers d’années, dont on fouille encore les ruines. Le Thalmor, le parti qui dirige les Hauts-Elfes, les recherche pour deux raisons. Il reconstruit en secret le Numidium, un colosse de métal dwemer, et son archimage Vaelion Sul veut se rendre sur Masser, la plus grande des deux lunes, pour y prendre les commandes d’une très vieille machine.
        </p>
      </BookSection>

      <BookSection title="Les papiers de Fort Brisegrès">
        <BookHeading>Le dossier aux trois plumes</BookHeading>
        <p>
          C’est par lui que tout commence. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, qui tenait les écritures d’un marchand, l’a volé au Thalmor et l’a apporté à l’Empire. Par peur d’une guerre, l’Empire a enfermé Ammar en secret à Fort Brisegrès et rangé le dossier dans la salle où l’on garde les affaires des prisonniers. Les personnages peuvent l’y prendre au scénario <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>, quand le Thalmor attaque le fort pour le récupérer.
        </p>
        <p>
          Il se présente comme un étui de cuir, assez plat pour se glisser sous une chemise. Le cachet de cire qui le ferme représente trois plumes autour d’un œil. C’est la marque de ceux qui travaillent en secret sur le colosse, et les joueurs la reverront souvent.
        </p>
        <p>
          L’étui contient trois feuilles. La première est une liste d’achats de pièces dwemers, en quantités énormes, pour un chantier de la côte d’Alinor, la capitale des Hauts-Elfes. Elle prouve qu’on y construit quelque chose de très grand. La deuxième donne la position d’une ruine nommée l’Airain creux, dans un langage d’arpenteur qu’il faut faire déchiffrer. La troisième ordonne de faire taire tous ceux qui ont lu ces comptes, et elle est signée de Vaelion Sul.
        </p>
        <p>
          Les originaux servent à prouver. Si on les montre à quelqu’un que cette affaire inquiète, on gagne +2 au test de Discours pour le convaincre. Gardez aussi le cachet de cire, même cassé, car le contact de l’acte II le reconnaîtra.
        </p>

        <BookHeading>La copie cousue dans une veste</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite enfermée en face des personnages, avait trouvé l’étui trois semaines avant l’attaque. Elle avait décollé le cachet, recopié la feuille de la ruine en croyant tenir une carte au trésor, puis tout refermé du mieux qu’elle pouvait. Elle a même reproduit le dessin des trois plumes. Cette copie existe toujours, que le groupe ait le dossier ou non.
        </p>
        <p>
          Elle suffit pour trouver l’Airain creux, mais elle ne prouve rien contre le Thalmor. S’rifa l’avoue au scénario 2 ou 3. Si elle est fâchée ou absente, elle l’a vendue au faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, qui la donne au groupe à Puits-Maigre. Quand le Thalmor récupère l’étui, il voit que le cachet a été recollé, et il se met alors à chercher cette copie et ceux qui l’ont lue.
        </p>

        <BookHeading>La lettre du conseiller</BookHeading>
        <p>
          Cette lettre se trouve au scénario 1 dans le bureau du <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait Fort Brisegrès. Elle lui ordonne de garder Ammar en secret, et elle est signée du conseiller Vicentius Daro. Varo la donne lui-même si le groupe l’a convaincu. Autrement, il faut la voler avant que la tour s’effondre.
        </p>
        <p>
          Elle sert au scénario 8, à la Cité impériale. Elle donne +2 pour convaincre Daro, qui ne veut pas qu’elle circule, ou la légate Serena Aquilios, à qui l’on avait tout caché. Elle ne sert qu’une fois avec chacun.
        </p>

        <BookHeading>La moitié du bâtonnet d’os</BookHeading>
        <p>
          Ammar cache dans sa manche un bâtonnet d’os coupé en deux. L’autre moitié se trouve chez la personne que le groupe ira voir en ville à l’acte II, et les deux morceaux s’emboîtent. S’il est emmené par le Thalmor, Ammar le lance aux personnages. S’il est libre, il le leur confie au scénario 3, avant de les quitter. En le montrant, ils prouvent qu’ils viennent de sa part et gagnent +2 à leur premier test de Discours avec ce contact. S’il est encore libre à la fin de la campagne, Ammar viendra le leur réclamer.
        </p>
      </BookSection>

      <BookSection title="Les merveilles de l’Airain creux">
        <p>
          L’Airain creux est la ruine dwemer que les personnages explorent au scénario 6. Les ingénieurs qui y travaillaient préparaient un voyage vers Masser. Le groupe y trouve trois objets dans le même atelier, et le Thalmor envoie aussitôt le capitaine mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> pour lui en prendre deux.
        </p>
        <BookHeading>La tablette du navire</BookHeading>
        <p>
          Les Dwemers ont gravé leurs plans sur une plaque de métal, large comme un plateau et si lourde qu’on la porte mieux dans le dos qu’à bout de bras. On y voit les coupes d’un navire capable de traverser le Vide, l’espace noir entre Nirn et les étoiles, couvertes de mesures et de petites annotations. Un coin de la plaque montre la route de Masser. À l’acte III, on s’en servira pour construire l’Espoir de Cyrodiil.
        </p>
        <p>
          Celui qui la porte subit -2 en Athlétisme et en Furtivité. Si le groupe veut en garder une copie, il a deux possibilités. Il peut poser une feuille dessus et la noircir au fusain, ce qui prend une demi-heure et ne demande aucun test. Il peut aussi la recopier en comprenant ce qu’il dessine. Il faut alors deux heures et un test de Savoir (Dwemers) DD 13. Si le test échoue, la copie contient une erreur dont on s’apercevra au moment de construire le navire.
        </p>
        <p>
          On peut perdre cette tablette sans bloquer la campagne. Le journal décrit ci-dessous suffit pour construire le navire, et une carte du ciel trouvée au scénario 11 remplace la route. En revanche, si le Thalmor met la main sur la tablette ou sur une copie, Vaelion saura exactement où se poser et il agira le premier au combat du scénario 14.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          On le trouve à côté de la tablette. C’est un carnet de travail dont les pages sont en métal, reliées par un anneau, et l’on voit que plusieurs ingénieurs l’ont tenu à tour de rôle. Ils y parlent de la façon de préparer l’éthérium, d’équilibrer les charges et de tracer une route, avec les soucis ordinaires de gens qui organisent un long transport. Ils y expliquent aussi pourquoi ils ont choisi l’éthérium pour voler. La magie monte et descend comme une marée, alors que cette pierre donne toujours la même puissance.
        </p>
        <p>
          Une note donne la date du départ : il faut partir quand les deux lunes n’en font qu’une, c’est-à-dire le soir où la petite passe devant la grande. Cette phrase paraît obscure à l’acte II, et elle fixera le jour du décollage à l’acte III. Un personnage qui étudie le journal pendant une soirée gagne +2 à un test lié au navire ou au Vide, une seule fois par scénario. Cassian ignore son existence, si bien que le groupe le garde toujours.
        </p>

        <BookHeading>La petite pierre bleue</BookHeading>
        <p>
          On l’appelle le fragment. C’est un cristal bleu, froid au toucher, de la taille d’un pouce. Il est fait d’éthérium, une pierre très rare et très puissante, et il alimentait à lui seul toute la ruine. Il émet en permanence une note très basse, qu’on sent dans les dents avant de l’entendre. Les Dwemers l’avaient taillé pour ouvrir une machine plus ancienne qu’eux, le Pylône d’Aetherius, qui dort sur Masser. C’est donc une clé, et à l’acte IV rien ne peut se faire sans elle.
        </p>
        <p>
          Les joueurs seront tentés de s’en servir comme carburant. Rappelez-leur qu’il est trop petit pour faire voler un navire. S’ils le perdent au scénario 7, il part pour Anvil dans les bagages du Thalmor, et ils le récupèrent toujours au scénario 9.
        </p>
        <p>
          Quand une machine dwemer en état de marche se trouve à proximité, sa note monte, ce qui donne +2 en Perception pour la repérer. Les machines le sentent aussi et s’en prennent d’abord à celui qui le porte. La mage <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, qui travaille pour Cassian et poursuit le groupe au scénario 7, l’entend également à moins de dix pas. Il est donc difficile de se cacher d’elle avec le fragment en poche. Plus tard, au bastion, on le range dans un coffret doublé de plomb.
        </p>
      </BookSection>

      <BookSection title="Les pièces de l’Espoir de Cyrodiil">
        <BookHeading>La grosse pierre d’Anvil</BookHeading>
        <p>
          C’est un bloc d’éthérium brut, à peine taillé et bien plus gros que le fragment. Le Thalmor voulait l’envoyer à Alinor avec de faux papiers, pour que Vaelion puisse faire voler son navire sans y épuiser sa propre magie. La douane impériale d’Anvil l’a saisi par hasard. Au scénario <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, la flotte des Hauts-Elfes attaque le port et des soldats viennent reprendre la caisse.
        </p>
        <p>
          Le groupe repart toujours avec cette pierre. Il la trouve intacte s’il a couru à l’entrepôt, et fêlée s’il a fallu la repêcher après le naufrage de la chaloupe qui l’emportait. Dans ce cas, le navire aura une avarie. On l’installe ensuite au centre du vaisseau, dont elle devient le cœur. Si vos joueurs confondent les deux pierres, rappelez-leur que la grosse fait voler le navire et que la petite met le Pylône en marche.
        </p>

        <BookHeading>Trois trésors à rapporter au chantier</BookHeading>
        <p>
          Au scénario <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, le vaisseau est presque prêt, mais il ne peut pas partir sans trois pièces que ses constructeurs ne savent pas fabriquer. Le groupe va les chercher à trois endroits différents, pendant qu’un saboteur travaille au chantier.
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
                <td>À Vilverin, une ruine des anciens Elfes ayléides près de la Cité impériale</td>
                <td>Elle empêche le cœur du navire de s’emballer</td>
                <td>Le navire tremble et s’entend de loin</td>
              </tr>
              <tr>
                <td>
                  <strong>Carte du ciel</strong>
                </td>
                <td>Dans une bibliothèque hantée, sous la Cité impériale</td>
                <td>Il donne la route jusqu’à Masser</td>
                <td>Le navire dérive et répond en retard</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans un abri du Marais noir, que le Thalmor est en train de vider</td>
                <td>Elles gardent l’air et la chaleur autour du navire</td>
                <td>L’équipage souffre du froid et entend des voix</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Chaque pièce abîmée ou sabotée compte pour une avarie, c’est-à-dire un point de résistance en moins pour le navire au décollage. Les plaques sont fragiles, et pour les rapporter à travers le marais il faut un test de groupe d’Athlétisme ou de Survie, dont le DD est indiqué dans le scénario. Si le Thalmor en emporte une partie, elles protégeront le navire de Vaelion, qui tirera deux fois au scénario 14 au lieu d’une.
        </p>

        <BookHeading>Le vaisseau du groupe</BookHeading>
        <p>
          L’Espoir de Cyrodiil emmène les personnages jusqu’à la lune. Sa coque est une grande carcasse dwemer que l’Empire gardait depuis deux siècles dans un hangar du lac Rumare, sans avoir compris ce que c’était. En la comparant aux plans de l’Airain creux, les artificiers ont reconnu un navire volant. On l’a démontée, transportée en chariots et remontée au bastion, la forteresse du groupe.
        </p>
        <p>
          Des ouvriers et des mages qui ne s’entendent guère l’ont remise en état avec du laiton ancien, des renforts impériaux et du bois si neuf qu’il sent encore la résine. Le pont est étroit et la coque vibre quand on accélère. Une quinzaine de personnes peuvent embarquer, sans beaucoup de bagages.
        </p>
        <p>
          Sa résistance s’appelle la Coque. Elle commence à 6 points, moins un par avarie, et baisse encore pendant le voyage. Il en faut au moins 2 pour pouvoir rentrer sur Nirn. Le scénario <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> explique comment la défendre pendant la traversée et ce qui arrive quand elle tombe à 0.
        </p>
      </BookSection>

      <BookSection title="Ce qui attend sur la lune rouge">
        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          Dans une salle ronde, sous la surface de Masser, se dresse une grande colonne de cristal et de métal. Personne ne sait qui l’a conçue. Les Mananautes, d’anciens explorateurs impériaux du ciel, l’appelaient la Clé du Treillis, et il s’agit bien de la même machine. Les deux lunes maintiennent le monde dans une seule histoire. Le Pylône commande les lunes, et celui qui s’en sert peut donc leur faire garder une autre histoire que la nôtre. C’est ce que Vaelion Sul voudrait faire.
        </p>
        <p>
          La machine agit aussi sur le Numidium. Ce colosse a été conçu pour fonctionner avec le Cœur de Lorkhan, un dieu mort, et les lunes passent pour être les restes de ce même dieu. C’est ce lien qui permet de l’arrêter depuis Masser.
        </p>
        <p>
          Au scénario <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, les personnages posent le fragment dans son encoche et réveillent la machine, ce qui fige le colosse jusqu’à l’aube. Au scénario <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, ils décident de ce qu’ils en font. S’ils la détruisent, le colosse se brise et le fragment est broyé, mais les lunes se dérèglent et la magie s’affaiblit sur Nirn pendant des années. S’ils changent son réglage, elle démonte le colosse sans faire de dégâts et le fragment reste dans son encoche. Il faut alors que quelqu’un demeure assis dans le siège, sur Masser, jusqu’à sa mort. Les joueurs doivent connaître les deux prix avant de choisir.
        </p>

        <BookHeading>L’Oiseau du soleil de Vaelion</BookHeading>
        <p>
          L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, le grand adversaire de la campagne, voyage lui aussi jusqu’à Masser. Il a tiré d’une ruine un navire des Aldmers, les ancêtres des Hauts-Elfes, vieux de plusieurs milliers d’années, et il l’a remis en état par des rituels. De loin, il est magnifique, avec ses dorures intactes. De près, on voit que la charpente est pourrie depuis longtemps. Comme les personnages ont pris la grosse pierre d’Anvil, seule la magie de l’archimage le maintient en l’air, et il arrive fatigué par le voyage.
        </p>
        <p>
          Ce navire amène Vaelion au scénario 14 et tire une fois sur la salle du Pylône pendant le combat, ou deux fois s’il est protégé par du verre de garde. L’Espoir de Cyrodiil peut se placer devant lui et prendre le tir à la place des personnages, ce qui lui coûte 2 points de Coque.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            L’ordre des Oiseaux du soleil et ses navires existent dans les jeux, tout comme les Mananautes impériaux. Que l’un
            de ces navires vole de nouveau pendant la Quatrième Ère est une invention de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les géants d’airain">
        <BookHeading>Le Numidium revenu d’entre les histoires</BookHeading>
        <p>
          Les Dwemers l’ont conçu pour porter le Cœur du dieu Lorkhan, et ils ont disparu avant de s’en servir. Bien plus tard, Tiber Septim, le fondateur de l’Empire, l’a réveillé avec une autre source d’énergie, la Mantella, et l’a envoyé soumettre les Hauts-Elfes. On l’appelle aussi Marche-Airain ou le Dieu d’airain. Il a été détruit il y a plus de deux siècles, dans un événement où plusieurs versions du monde se sont mélangées. Celui de la campagne est fait des morceaux restés dans ces différentes versions, que Vaelion a rassemblés près d’Alinor. Comme ils ne viennent pas de la même histoire, le colosse apparaît et disparaît, et deux témoins placés côte à côte ne racontent pas la même chose. Il s’arrête chaque fois qu’on voit Masser dans le ciel, parce que les lunes obligent le monde à se tenir droit.
        </p>
        <p>
          Il n’a ni Santé ni Garde, car on ne le combat pas. Quand il est proche, demandez un test de Sang-froid DD 13. Vous pouvez aussi décrire deux versions de la même scène et laisser les joueurs dire laquelle ils gardent, comme au scénario 10. Il ne se montre pas à la bataille d’Anvil, au scénario 9, car on finit de l’assembler ces jours-là. Il se met en marche juste après.
        </p>

        <RuleBox label="Option, invention de campagne" title="Akulakhan et le Nérévarine">
          <p>
            Akulakhan est un second colosse, copié sur le Numidium et laissé inachevé sous le Mont Écarlate, le grand volcan de Morrowind. Dans les jeux, le héros de cette province, qu’on appelle le Nérévarine, met fin à ce projet en 3E 427. Un texte apocryphe, écrit en dehors des jeux, le montre pourtant aux commandes du colosse.
          </p>
          <p>
            Si votre table aime Morrowind, vous pouvez faire surgir le Nérévarine au scénario 14, dans un Akulakhan reconstruit ou venu d’une Cassure du Dragon, un de ces moments où plusieurs histoires existent ensemble. Il retient alors l’Oiseau du soleil à la place de l’Espoir de Cyrodiil, qui ne perd pas de Coque. Il n’entre pas dans la salle du Pylône, et c’est toujours au groupe de vaincre Vaelion et de mettre la machine en marche.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Au fond des vieux coffres">
        <p>
          Quand les joueurs fouillent une pièce que vous n’aviez pas préparée, piochez ici. Aucun de ces objets ne déséquilibre
          la partie.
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
                <td>Donne +2 en Survie pour stabiliser quelqu’un</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Quand un test de Crochetage réussit avec un prix, ce prix est du temps perdu et jamais l’outil</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>Donne +2 pour manipuler un mécanisme, ou enflamme le sol pendant un tour (1d6 dégâts)</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer (trouvée dans le coffret du fermier Odran Sel, au scénario 5)</td>
                <td>Donne +2 à un test sur un mécanisme dwemer, une seule fois</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd (cristal magique des ruines ayléides)</td>
                <td>Rend toute la Magie, puis s’éteint. Elle est très rare</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>Donne +2 en Discours avec un garde, tant que le nom écrit dessus reste crédible</td>
              </tr>
              <tr>
                <td>Bague au cachet des trois plumes, la marque des agents qui préparent le colosse</td>
                <td>Fait passer son porteur pour un collègue auprès d’un agent du Thalmor, le temps d’une seule conversation. Cassian Vel en porte une au scénario 7</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
