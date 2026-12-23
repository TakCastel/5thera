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
        subtitle="Ce que les personnages trouvent en route, ce que cela vaut et à quoi cela sert."
      />

      <BookSection>
        <p>
          Cette page rassemble les objets importants de la campagne, dans l’ordre où les personnages les découvrent. Pour chacun, vous trouverez son histoire, son aspect et ce qu’il change en jeu. Sauf mention contraire, ils ont été inventés pour la campagne. Beaucoup viennent des Dwemers, un peuple d’ingénieurs disparu il y a des milliers d’années, dont on fouille encore les ruines. Et si le Thalmor, le parti qui gouverne les Hauts-Elfes, cherche à les prendre, c’est parce qu’il reconstruit en secret le Numidium, un colosse de métal dwemer (il est décrit plus bas).
        </p>
      </BookSection>

      <BookSection title="Dans les sacs, aux actes I et II">
        <BookHeading>Le dossier scellé</BookHeading>
        <p>
          C’est par lui que tout commence. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, un employé de commerce, l’a volé au Thalmor et l’a apporté à l’Empire. Par peur d’une guerre, l’Empire a enfermé Ammar en secret à Fort Brisegrès et rangé le dossier dans la salle où l’on garde les affaires des prisonniers. Les personnages peuvent le trouver au scénario <Link href={scenarioHref('act-i/prison-escape')}>La Nuit sans témoins</Link>. Il se présente comme un étui de cuir ciré, assez plat pour se glisser sous une chemise, et fermé par un cachet de cire qui représente trois plumes autour d’un œil. C’est la marque des gens du Thalmor qui travaillent sur le colosse.
        </p>
        <p>
          Il contient trois feuillets, que les scénarios désignent parfois par une lettre. Le feuillet a est une liste d’achats de pièces dwemers, en quantités énormes, pour un chantier de la côte d’Alinor, la capitale des Hauts-Elfes. Il prouve qu’on y construit quelque chose de très grand. Le b est un relevé de terrain qui donne la position d’une ruine nommée l’Airain creux. Le c ordonne de tuer tous ceux qui ont lu ces papiers, et il est signé de l’archimage Vaelion Sul, le chef du projet.
        </p>
        <p>
          Pour ouvrir le cachet proprement, il faut réussir un test de Crochetage DD 12. En cas d’échec il se brise, et toute personne qui verra l’étui saura qu’il a été lu. Le dossier sert aussi de preuve : si on le montre à quelqu’un que cette affaire inquiète, on gagne +2 au test de Discours pour le convaincre. Si les personnages l’ont laissé au fort, <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière khajiite qui s’évade avec eux, a tout de même volé le feuillet b, celui qui indique la ruine.
        </p>

        <BookHeading>La tablette de l’Airain creux</BookHeading>
        <p>
          L’Airain creux est la ruine dwemer que les personnages explorent au scénario 6. Les ingénieurs qui y travaillaient ont gravé leurs plans sur une plaque de métal, large comme un plateau, et si lourde qu’on la porte mieux dans le dos qu’à bout de bras. On y voit les coupes d’un navire capable de traverser le Vide, l’espace noir entre Nirn et les étoiles, couvertes de mesures et de petites annotations. Elle prouve que les Dwemers l’ont conçu, sans dire s’il a jamais volé. À l’acte III, on s’en servira pour construire l’Espoir de Cyrodiil.
        </p>
        <p>
          Celui qui la porte subit -2 en Athlétisme et en Furtivité. Si le groupe veut en garder une copie, il a deux possibilités. Un frottage au fusain, en posant une feuille dessus et en la noircissant, prend une demi-heure et ne demande aucun test. Une vraie copie, faite en comprenant ce qu’on dessine, prend deux heures et demande un test de Savoir (Dwemers) DD 13. Si le test échoue, elle contient une erreur dont on s’apercevra au moment de construire le navire.
        </p>

        <BookHeading>Le journal de bord</BookHeading>
        <p>
          On le trouve à côté de la tablette. C’est un carnet de travail dont les feuilles sont en métal, reliées par un anneau, et l’on voit que plusieurs ingénieurs l’ont tenu à tour de rôle. Ils y parlent de la façon de préparer l’éthérium, d’équilibrer les charges et de tracer une route, avec les soucis ordinaires de gens qui organisent un long transport. Une remarque revient plusieurs fois. La magie monte et descend comme une marée, alors que l’éthérium donne toujours la même puissance. C’est pour cela qu’ils l’avaient choisi pour faire voler leur navire.
        </p>
        <p>
          Un personnage qui l’étudie pendant une soirée gagne +2 à un test lié au navire ou au Vide, une seule fois par
          scénario.
        </p>

        <BookHeading>Le fragment d’éthérium</BookHeading>
        <p>
          Ce cristal bleu, froid au toucher, a la taille d’un pouce. L’éthérium est une pierre très rare et très puissante, et ce seul fragment alimentait toute la ruine de l’Airain creux. Il émet en permanence une note très basse, qu’on sent dans les dents avant de l’entendre. Les joueurs seront tentés de s’en servir comme carburant. Il faudra les en dissuader, car à l’acte IV, il sert de clé pour mettre en marche le Pylône d’Aetherius, la machine qui peut arrêter le colosse.
        </p>
        <p>
          Quand une machine dwemer en état de marche se trouve à proximité, sa note monte, ce qui donne +2 en Perception pour la repérer. L’inverse est vrai aussi. Les machines le sentent et s’en prennent d’abord à celui qui le porte. La mage mercenaire <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, qui travaille pour le capitaine Cassian Vel et poursuit le groupe au scénario 7, l’entend également, à moins de dix pas. Se cacher d’elle est donc difficile avec le fragment en poche.
        </p>
      </BookSection>

      <BookSection title="Au chantier, à l’acte III">
        <BookHeading>La seconde source d’éthérium</BookHeading>
        <p>
          Il s’agit d’un lingot brut, grossièrement taillé et bien plus gros que le fragment. Pendant la bataille du port d’Anvil, au scénario <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, des soldats du Domaine aldmeri, l’État des Hauts-Elfes, viennent le chercher dans un entrepôt, et le groupe peut l’emporter avant eux. Il deviendra le cœur du vaisseau, c’est-à-dire ce qui le fait voler. Si vos joueurs confondent les deux pierres, rappelez-leur que le lingot fait voler le navire et que le fragment met le Pylône en marche.
        </p>

        <BookHeading>Les trois pièces manquantes</BookHeading>
        <p>
          Au scénario <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, le vaisseau est presque
          prêt, mais il ne peut pas partir sans trois éléments qu’il faut aller chercher à trois endroits différents.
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
                  <strong>Schéma céleste</strong>
                </td>
                <td>Dans une bibliothèque oubliée, sous la Cité impériale</td>
                <td>Il donne la route jusqu’à Masser</td>
                <td>Le navire dérive et répond en retard</td>
              </tr>
              <tr>
                <td>
                  <strong>Plaques de verre de garde</strong>
                </td>
                <td>Dans une cache, au bord du Marais noir</td>
                <td>Elles gardent l’air et la chaleur autour du navire</td>
                <td>L’équipage souffre du froid et entend des voix</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Chaque pièce abîmée ou sabotée compte pour une avarie, c’est-à-dire un point de résistance en moins pour le navire au décollage. Les plaques sont fragiles, et pour les rapporter à travers un marais il faut un test de groupe d’Athlétisme ou de Survie, dont le DD est indiqué dans le scénario.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          C’est le vaisseau qui emmène les personnages jusqu’à la lune. À l’origine, c’était une carcasse de navire volant dwemer. Des ouvriers et des mages qui ne s’entendent guère l’ont refaite en trois semaines, avec du laiton ancien, des renforts impériaux et du bois si neuf qu’il sent encore la résine. Le pont est étroit et la coque vibre quand on accélère. Une dizaine de personnes peuvent embarquer, sans beaucoup de bagages.
        </p>
        <p>
          Sa résistance s’appelle la Coque. Elle commence à 6 points, moins un par avarie, et baisse encore pendant le voyage. Il en faut au moins 2 pour pouvoir rentrer sur Nirn. Le scénario <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link> explique comment la défendre pendant la traversée et ce qui arrive quand elle tombe à 0.
        </p>
      </BookSection>

      <BookSection title="Sur Masser, à l’acte IV">
        <BookHeading>Le Pylône d’Aetherius, ou Clé du Treillis</BookHeading>
        <p>
          Dans une salle ronde, sous la surface de Masser, la plus grande des deux lunes, se dresse une grande colonne de cristal et de métal. Les Mananautes, d’anciens explorateurs impériaux du ciel, l’appelaient la Clé du Treillis, et il s’agit bien de la même machine. Les lunes maintiennent le monde dans une seule histoire. Le Pylône agit sur elles, et celui qui le commande peut donc choisir quelle version du monde est la vraie.
        </p>
        <p>
          Il agit aussi sur le Numidium. Ce colosse a été conçu pour fonctionner avec le Cœur de Lorkhan, un dieu mort, et les lunes passent pour être les restes de ce même dieu. C’est ce lien qui permet de l’arrêter depuis Masser.
        </p>
        <p>
          Au scénario <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>Le Pylône d’Aetherius</Link>, les personnages mettent la machine en marche, et le colosse se fige jusqu’à l’aube. Au scénario <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Dernier Choix</Link>, ils décident de ce qu’ils en font. S’ils la détruisent, le colosse tombe, mais les lunes se dérèglent et la magie s’affaiblit sur Nirn pendant des années. S’ils la reconfigurent, elle démonte le colosse sans faire de dégâts, mais quelqu’un doit rester assis dans son siège, sur Masser, jusqu’à sa mort. Les joueurs doivent connaître les deux prix avant de choisir.
        </p>

        <BookHeading>L’Oiseau du soleil de Vaelion</BookHeading>
        <p>
          L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, le grand adversaire de la campagne, voyage lui aussi jusqu’à Masser. Il a tiré d’une ruine un navire des Aldmers, les ancêtres des Hauts-Elfes, vieux de plusieurs milliers d’années, et il l’a remis en état par des rituels. De loin, il est magnifique, avec ses dorures intactes. De près, on voit que la charpente est pourrie depuis longtemps et que seule la magie de l’archimage le maintient en l’air.
        </p>
        <p>
          Il amène Vaelion au scénario 14 et tire sur la salle du Pylône pendant le combat. L’Espoir de Cyrodiil peut se placer devant lui et prendre le tir à la place des personnages, ce qui lui coûte 2 points de Coque.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            L’ordre des Oiseaux du soleil et ses navires existent dans les jeux, tout comme les Mananautes impériaux. Que l’un
            de ces navires vole de nouveau pendant la Quatrième Ère est une invention de campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le colosse et son frère">
        <BookHeading>Le Numidium</BookHeading>
        <p>
          Les Dwemers l’ont conçu pour porter le Cœur du dieu Lorkhan, et ils ont disparu avant de s’en servir. Bien plus tard, Tiber Septim, le fondateur de l’Empire, l’a réveillé avec une autre source d’énergie, la Mantella, et l’a envoyé soumettre les Hauts-Elfes. On l’appelle aussi Marche-Airain ou le Dieu d’airain. Il a été détruit il y a plus de deux siècles, dans un événement où plusieurs versions du monde se sont mélangées. Celui de la campagne est fait des morceaux restés dans ces différentes versions. Il apparaît, il disparaît, et deux témoins placés côte à côte ne racontent pas la même chose.
        </p>
        <p>
          Il n’a ni Santé ni Garde, car on ne le combat pas. Quand il est proche, demandez un test de Sang-froid DD 13. Vous pouvez aussi décrire deux versions de la même scène et laisser les joueurs dire laquelle ils gardent, comme au scénario 10. Il ne se montre pas à la bataille d’Anvil, au scénario 9, car Vaelion n’a pas encore fini de l’assembler.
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

      <BookSection title="Ce qu’on trouve au fond des coffres">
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
                <td>Fait passer son porteur pour un collègue auprès d’un agent du Thalmor, le temps d’une seule conversation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
