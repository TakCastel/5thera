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
        subtitle="Au fond d’une ruine oubliée, un cristal bleu chante dans le noir. C’est la clé d’une machine cachée sur la grande lune rouge, et deux camps vont se battre pour l’y porter."
      />

      <BookSection title="L’essentiel">
        <p>
          Une carte volée mène les personnages à une ruine. Ils en rapportent les plans d’un navire volant et un cristal, la clé d’une machine posée sur la lune. Cette page suit les objets de la campagne dans l’ordre de leur découverte, avec leur utilité, leurs voleurs possibles et la solution de secours si le groupe les perd.
        </p>
        <p>
          Presque tous sont l’œuvre des Dwemers, un peuple d’ingénieurs qui vivait sous les montagnes. Ils ont disparu en un instant, il y a des milliers d’années, et leurs machines tournent encore sans eux. Le Thalmor, le parti au pouvoir chez les Hauts-Elfes, les rachète en secret pour reconstruire le Numidium, un géant de métal qu’aucune armée ne peut arrêter.
        </p>
        <p>
          Une seule chose le fige, la vue de Masser, la grande lune rouge. Là-haut, une très vieille machine, le Pylône d’Aetherius, peut l’arrêter pour toujours. <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage qui a reconstruit le géant, veut y aller lui aussi. Il compte s’en servir pour effacer l’Empire de l’histoire du monde.
        </p>
      </BookSection>

      <BookSection title="Les papiers de la prison">
        <p>
          Au scénario 1, <Link href={scenarioHref('act-i/prison-escape')}>La Nuit où Brisegrès brûla</Link>, les personnages s’évadent d’une prison impériale attaquée par le Thalmor. Les quatre objets qui suivent viennent de cette nuit-là.
        </p>

        <BookHeading>Le dossier d’Ammar</BookHeading>
        <p>
          C’est un étui de cuir plat, facile à cacher sous une chemise, avec trois feuilles à l’intérieur. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, les avait volées au Thalmor et apportées à l’Empire. L’Empire a pris peur et l’a emprisonné à Fort Brisegrès avec ses preuves.
        </p>
        <p>
          Le cachet de cire représente trois plumes autour d’un œil, la marque secrète du chantier du géant. Dessinez-la dès la première fois. Vos joueurs la retrouveront sur un avis de recherche, des caisses et une bague.
        </p>
        <p>
          <strong>La liste d’achats.</strong> Des centaines de pièces dwemers, livrées près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          <strong>La carte.</strong> Elle conduit à l’Airain creux, la ruine du scénario 6, mais elle est couverte de chiffres, et il faudra un savant pour la lire.
        </p>
        <p>
          <strong>L’ordre.</strong> Vaelion Sul y commande de faire taire tous les lecteurs des deux autres feuilles.
        </p>
        <p>
          Au fort, l’étui est rangé à l’étage, dans la salle des casiers. L’espion <Pnj slug="operative-elyndor">Elyndor</Pnj> vient de le trouver, et il s’enfuit avec lui au quatrième cran de l’horloge si personne ne l’arrête. Plus tard, le dossier donne +2 en Discours devant un interlocuteur que l’affaire inquiète.
        </p>

        <BookHeading>La copie de la carte</BookHeading>
        <p>
          Trois semaines avant l’attaque, et avant son arrestation, la contrebandière <Pnj slug="srifa">S’rifa</Pnj> fouillait la nuit les affaires des prisonniers. Elle a ouvert l’étui, cru à une carte au trésor et tout recopié en vitesse, le dessin des trois plumes compris. Elle a recollé la cire et cousu sa copie dans la doublure de sa veste.
        </p>
        <p>
          Un groupe sans dossier n’est donc pas perdu. S’rifa lui donne sa copie au scénario 2 ou 3, contre un service qu’elle réclamera à la capitale. Abandonnée ou fâchée, elle l’a vendue au faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, à Puits-Maigre, et c’est lui qui la donne au scénario 3. Cette copie permet de trouver la ruine, sans rien prouver à personne.
        </p>
        <p>
          Si le Thalmor récupère l’étui, la cire recollée le met sur la piste de cette copie.
        </p>

        <BookHeading>La lettre du conseiller Daro</BookHeading>
        <p>
          <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj>, un des hommes les plus puissants de la capitale, y ordonne de cacher Ammar et de se taire. C’est la preuve que l’Empire savait. Le <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj>, commandant du fort, brûle tous ses papiers sauf celui-là. Il le confie aux personnages s’ils le convainquent de leur innocence. Ils peuvent aussi le voler, avant que sa tour s’écroule.
        </p>
        <p>
          Au scénario 8, Daro signe un accord sans jet pour récupérer sa lettre. Montrée à la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, une générale tenue à l’écart, elle donne +2.
        </p>

        <BookHeading>La moitié d’un petit bâton en os</BookHeading>
        <p>
          Deux caravaniers qui se font confiance fendent un petit bâton en os dans la longueur et gardent chacun une moitié. Des années plus tard, un inconnu frappe à la porte avec l’une d’elles, et si les morceaux s’emboîtent, on l’accueille comme un ami.
        </p>
        <p>
          Ammar cache la sienne dans sa manche. Il la donne au groupe au scénario 3, ou la laisse tomber à ses pieds si les soldats l’emmènent. L’autre appartient à l’ami que les joueurs iront voir en ville au scénario 4, l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Elle vaut +2 au premier jet de Discours avec lui.
        </p>
        <p>
          Ammar viendra réunir les deux moitiés au tout dernier scénario, s’il a survécu.
        </p>
      </BookSection>

      <BookSection title="Les trésors de l’Airain creux">
        <p>
          Au fond de l’Airain creux, au scénario 6, un atelier dwemer attend depuis des millénaires le jour d’un départ pour la lune. Le groupe y trouve trois objets. À la sortie, au scénario 7, le mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> est payé par le Thalmor pour lui en prendre deux, la tablette et le cristal.
        </p>

        <BookHeading>La tablette avec les plans du navire</BookHeading>
        <p>
          Cette lourde plaque de métal porte les plans du navire et la route de Masser. On la transporte sur le dos, avec -2 en Athlétisme et en Furtivité. Une feuille et un fusain suffisent pour la copier en une demi-heure, sans jet.
        </p>
        <p>
          Arrachée de travers à son cadre, elle perd un coin, et avec lui un morceau de la route. Pour le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le calcul du scénario 10 passe alors à un DD de 16. C’est aussi le cas si le groupe n’a plus de tablette du tout. Le journal suffit pour construire le navire, donc la campagne continue.
        </p>
        <p>
          Il y a plus grave. Avec la tablette, ou une copie de la route, Vaelion sait où se poser sur la lune. Ses gardes et lui agiront les premiers dans la bataille du scénario 14.
        </p>

        <BookHeading>Le journal des ingénieurs</BookHeading>
        <p>
          Ses pages de métal tiennent par un anneau. Plusieurs constructeurs dwemers s’y sont succédé, avec des écritures différentes et les mêmes soucis. On y apprend que le navire vole grâce à l’éthérium, un cristal bleu dont la force reste constante, alors que la magie ordinaire faiblit loin du monde.
        </p>
        <p>
          Une note recommande de partir le soir où les deux lunes n’en font qu’une. La petite passe devant la grande une fois par mois, et cette phrase fixera la date du départ à l’acte III.
        </p>
        <p>
          Un personnage qui lui consacre une soirée gagne +2 à un jet sur le navire ou sur le Vide, l’espace noir entre le monde et les lunes, une fois par scénario. Cassian ignore son existence, et rien ne peut le faire perdre au groupe.
        </p>

        <BookHeading>Le petit cristal bleu</BookHeading>
        <p>
          Dans toute la campagne, on l’appelle « le fragment ». Cet éclat d’éthérium gros comme un pouce est glacé, et il chante une note si grave qu’on la sent d’abord dans ses dents. C’est la clé du Pylône, et personne ne réveillera la machine sans lui.
        </p>
        <p>
          Il alimentait la ruine entière, et les joueurs voudront l’essayer sur leur navire. Répondez-leur qu’il fait tourner des machines posées par terre, mais qu’il faut une pierre bien plus grosse pour en soulever une avec quinze personnes à bord.
        </p>
        <p>
          Près d’une machine dwemer éveillée, sa note monte. Son porteur a +2 en Perception pour les repérer. Elles l’entendent aussi, et l’attaquent en premier. <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, la mage de Cassian, le perçoit à moins de dix pas. Au bastion, la forteresse du groupe, on l’enferme dans un coffret de plomb.
        </p>
        <p>
          Volé au scénario 7, il peut être repris la nuit même. Sinon, le Thalmor l’emporte à Anvil, un port de l’Empire, pour retrouver une autre pierre d’éthérium, et le groupe le récupère là-bas à coup sûr au scénario 9.
        </p>

        <BookHeading>Les ordres du capitaine Cassian</BookHeading>
        <p>
          La poche de Cassian contient une lettre très gênante pour lui. Elle réclame la tablette, le cristal et la mort des témoins, et il a décidé de désobéir sur ce dernier point. On peut la lui voler ou la ramasser après un combat.
        </p>
        <p>
          Elle est signée V. S. et finit par « Le ciel n’attend pas les empires ». Lisez cette phrase lentement, car Vaelion la prononcera devant toute la ville d’Anvil au scénario 9. À la capitale, la lettre donne +2 avec la légate Serena ou avec l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut pour construire le navire">
        <p>
          L’acte III tourne autour d’un chantier. Les plans sont là, mais il manque une pierre assez puissante pour soulever le navire, puis trois pièces introuvables.
        </p>

        <BookHeading>La grosse pierre d’Anvil</BookHeading>
        <p>
          Ce bloc d’éthérium de la taille d’une tête pèse assez lourd pour occuper deux porteurs. Installé au milieu du navire, il le fait voler, et les ouvriers l’ont surnommé « le cœur ». Vaelion l’avait acheté pour son propre vaisseau, mais la douane d’Anvil a saisi la caisse par hasard.
        </p>
        <p>
          Le groupe vient la chercher au scénario 9, <Link href={scenarioHref('act-iii/storm-over-cyrodiil')}>Tempête sur Cyrodiil</Link>, et la flotte des Hauts-Elfes attaque la ville pour la même raison. Il repart avec elle dans tous les cas. Elle est intacte s’il arrête les voleurs sur le quai ou coule leur chaloupe à temps. Si la chaloupe s’éloigne, l’orage la retourne, et des pêcheurs rapportent une pierre fêlée. Le navire commence alors avec une avarie.
        </p>

        <BookHeading>Les trois pièces à rapporter au chantier</BookHeading>
        <p>
          Au scénario 11, <Link href={scenarioHref('act-iii/dawn-of-cyrodiil')}>L’Espoir de Cyrodiil</Link>, les joueurs choisissent l’ordre de ces voyages. Pendant leurs absences, un saboteur payé par le Thalmor s’occupe du navire.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Pièce</th>
                <th>Où la trouver</th>
                <th>À quoi elle sert</th>
                <th>Ce qui peut lui arriver</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Bride d’éthérium</strong></td>
                <td>À Vilverin, une ruine elfique près de la capitale, transformée en dépôt impérial</td>
                <td>Cet anneau dwemer se referme sur la grosse pierre et l’empêche de chauffer</td>
                <td>Rien, si le groupe va la chercher lui-même</td>
              </tr>
              <tr>
                <td><strong>Carte du ciel</strong></td>
                <td>Dans une bibliothèque hantée, sous la capitale</td>
                <td>Elle permet de s’orienter dans le Vide pendant la traversée</td>
                <td>Déchirée au cours d’un combat, elle rend le navire plus dur à piloter au scénario 12</td>
              </tr>
              <tr>
                <td><strong>Plaques de verre de garde</strong></td>
                <td>Dans un abri du Marais noir, vidé en ce moment par des soldats du Thalmor</td>
                <td>Six plaques de ce verre magique gardent l’air autour du pont</td>
                <td>S’il en manque, ou si une seule est fêlée, le navire a une avarie</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Pour un voyage refusé, quelqu’un d’autre part à la place des personnages et rapporte une pièce abîmée, ce qui compte comme une avarie.
        </p>
        <p>
          Une seule plaque emportée par le Thalmor finit sur le navire de Vaelion, et celui-ci tirera deux fois au scénario 14.
        </p>

        <BookHeading>L’Espoir de Cyrodiil</BookHeading>
        <p>
          L’Empire gardait depuis deux siècles une étrange carcasse dans un hangar du lac Rumare, sans l’avoir reconnue. Les plans de l’Airain creux ont donné la réponse. C’est une coque dwemer, démontée depuis, transportée jusqu’au bastion et réparée avec du vieux laiton et du bois neuf qui sent la résine.
        </p>
        <p>
          Le pont est étroit, tout vibre à l’accélération, et une quinzaine de personnes y tiennent avec peu de bagages. Son nom vient du secrétaire <Pnj slug="aide-caeso-vibius">Caeso</Pnj>, pressé de remplir une case.
        </p>
        <p>
          Sa solidité se compte en points de Coque. Il en a 6 au départ et en perd 1 par avarie. Au décollage, vous ajoutez les sabotages passés inaperçus. Annoncez toujours le total aux joueurs, avec ce rappel : il en faut 2 pour rentrer. Le scénario 12, <Link href={scenarioHref('act-iii/course-to-the-stars')}>Cap sur les étoiles</Link>, explique comment les défendre pendant la traversée.
        </p>
      </BookSection>

      <BookSection title="Ce qui les attend sur la lune">

        <BookHeading>Le Pylône d’Aetherius</BookHeading>
        <p>
          Sous la cendre de Masser, une colonne de cristal et de métal se dresse au centre d’une salle ronde. Ses constructeurs sont oubliés depuis des milliers d’années. Les Mananautes, les anciens explorateurs du ciel de l’Empire, l’appelaient dans leurs carnets la Clé du Treillis.
        </p>
        <p>
          Imaginez le monde comme un bateau, et les lunes comme la corde qui l’attache au quai. Sans elles, il aurait plusieurs histoires à la fois. Le Pylône commande les lunes, donc il peut resserrer la corde ou l’attacher ailleurs, à une autre histoire. Vaelion en a choisi une où l’Empire n’est jamais né.
        </p>
        <p>
          Le Numidium, lui, n’existe que dans le mélange des histoires. Dès qu’il n’en reste qu’une, il ne peut plus bouger. Une légende explique ce lien. Le géant devait marcher avec le cœur d’un dieu mort, Lorkhan, et les lunes seraient les deux moitiés de son corps.
        </p>
        <p>
          Au scénario 14, <Link href={scenarioHref('act-iv/the-aetherius-pylon')}>La Lumière du Pylône</Link>, les personnages réveillent la machine avec le fragment. Le cristal s’épuise en une nuit. Avant l’aube, au scénario 15, <Link href={scenarioHref('act-iv/resolution-activation-or-failure')}>Le Prix de l’aube</Link>, ils doivent donc choisir entre deux solutions, et vous leur direz le prix des deux.
        </p>
        <p>
          <strong>Détruire le Pylône.</strong> Le géant et le fragment se brisent avec lui. Les lunes se dérèglent, la mer noie des ports, et la magie s’affaiblit partout pendant des années.
        </p>
        <p>
          <strong>Changer son réglage.</strong> La machine démonte le géant sans dégâts en bas. Le fragment reste dans la colonne, et un volontaire s’assoit dans le siège de pierre pour le reste de sa vie. Une pilote khajiite, Jazhira, l’a fait avant lui, et son corps y est encore.
        </p>

        <BookHeading>Le navire de Vaelion</BookHeading>
        <p>
          Il y a des milliers d’années, les elfes construisaient des navires volants, les Oiseaux du soleil, pour sortir du monde. Vaelion en a réparé un, trouvé dans une ruine. Il est couvert de dorures, et le bois est pourri dessous.
        </p>
        <p>
          Privé de la grosse pierre d’Anvil, ce navire ne peut plus voler seul. L’archimage le porte avec sa propre magie et arrive épuisé, ce qui laisse une chance au groupe.
        </p>
        <p>
          Pendant la bataille du scénario 14, il tire sur la salle du Pylône, une fois, ou deux avec du verre de garde. L’Espoir de Cyrodiil peut s’interposer, au prix de 2 points de Coque par tir.
        </p>
        <RuleBox label="Canon" title="Les vrais Oiseaux du soleil">
          <p>
            Les Oiseaux du soleil et les Mananautes viennent des jeux Elder Scrolls. Le dernier exemplaire en état de vol, lui, est une invention de cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le géant de métal">

        <BookHeading>Le Numidium</BookHeading>
        <p>
          On le surnomme Marche-Airain ou le Dieu d’airain. Les Dwemers ont conçu ce géant et disparu avant de s’en servir. Tiber Septim, le fondateur de l’Empire actuel, l’a réveillé avec une pierre d’énergie, la Mantella, et la capitale des Hauts-Elfes est tombée en moins d’une heure. Ils le reconstruisent aujourd’hui contre l’Empire.
        </p>
        <p>
          Sa destruction, il y a plus de deux siècles, a mélangé plusieurs versions du monde, et un morceau du géant est resté dans chacune. Vaelion les a rassemblés et a comblé les manques avec des machines dwemers. Son chantier s’achève pendant la bataille d’Anvil, au scénario 9, et le géant se met en route aussitôt.
        </p>
        <p>
          Ses morceaux viennent de mondes différents, donc il clignote en marchant. Deux voisins qui l’ont vu passer racontent deux nuits différentes, et disent vrai tous les deux.
        </p>
        <p>
          Il n’a ni Santé ni Garde, car aucun coup ne l’atteint. L’approcher demande un jet de Sang-froid DD 15 à chaque tour. Découvrir qu’on a vécu deux versions de la même nuit en demande un à DD 13. Les détails sont au scénario 10.
        </p>
        <p>
          Il s’arrête quand Masser brille, et repart à son coucher. Laissez les joueurs trouver ce point faible au scénario 10.
        </p>

        <RuleBox label="Option, invention de campagne" title="Un deuxième géant pour les amateurs de Morrowind">
          <p>
            Le jeu Morrowind a son propre géant de métal, Akulakhan, une copie inachevée du Numidium, cachée sous un volcan, le Mont Écarlate. Son héros, le Nérévarine, la détruit en l’an 427 de la Troisième Ère. Un texte non officiel l’imagine pourtant aux commandes.
          </p>
          <p>
            Si votre table aime ce jeu, faites-les surgir ensemble pendant la bataille du scénario 14. Une Cassure du Dragon, un moment où plusieurs histoires coexistent, suffit comme explication. Akulakhan percute l’Oiseau du soleil, qui ne tire pas, et l’Espoir garde sa Coque. Vaelion et le Pylône restent l’affaire des personnages.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les petits objets à trouver en chemin">
        <p>
          Un joueur fouillera forcément une armoire imprévue. Mettez-y un des neuf premiers objets. Les cinq derniers viennent de scènes précises, et vous les retrouverez ici quand un joueur ressortira le sien.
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
                <td>1d6 Santé rendus, contre une action.</td>
              </tr>
              <tr>
                <td>Potion de magie</td>
                <td>3 points de Magie rendus, contre une action.</td>
              </tr>
              <tr>
                <td>Trousse de bandages (3 usages)</td>
                <td>+2 en Survie pour stabiliser un blessé.</td>
              </tr>
              <tr>
                <td>Bons crochets</td>
                <td>Un échec en Crochetage coûte du temps, sans casser l’outil.</td>
              </tr>
              <tr>
                <td>Fiole d’huile dwemer</td>
                <td>+2 sur un mécanisme. Versée par terre et allumée, elle brûle un tour et inflige 1d6 dégâts.</td>
              </tr>
              <tr>
                <td>Tige d’airain dwemer</td>
                <td>+2 à un jet sur un mécanisme dwemer, une seule fois. Il y en a une au scénario 5, dans le coffret du fermier Odran.</td>
              </tr>
              <tr>
                <td>Pierre de Welkynd</td>
                <td>Ce cristal des ruines elfiques rend toute la Magie, puis s’éteint. Très rare.</td>
              </tr>
              <tr>
                <td>Sauf-conduit impérial</td>
                <td>Ce laissez-passer officiel donne +2 en Discours avec un garde, si le nom écrit dessus reste crédible. La légate Serena en offre un à ses alliés au scénario 8.</td>
              </tr>
              <tr>
                <td>Bague aux trois plumes</td>
                <td>Un homme du Thalmor prend son porteur pour un collègue, le temps d’une conversation. Cassian en porte une au scénario 7.</td>
              </tr>
              <tr>
                <td>Avis de recherche</td>
                <td>Arraché au scénario 3, il prouve par son cachet que les faux marchands servent le Thalmor. Il ressert au scénario 4.</td>
              </tr>
              <tr>
                <td>Notice de Celinne, ou relevé de mines de Nahla</td>
                <td>+2 à un jet de Savoir dans l’Airain creux.</td>
              </tr>
              <tr>
                <td>Manches des gardes de Vaelion</td>
                <td>Chaque garde y a cousu un morceau du dessin qui explique comment réveiller le Pylône.</td>
              </tr>
              <tr>
                <td>Carnet de Vaelion</td>
                <td>Il révèle le prix du siège au scénario 15, si personne d’autre ne peut l’expliquer.</td>
              </tr>
              <tr>
                <td>Papier d’Olvar</td>
                <td>Signé par le commandant d’Anvil, il donne +2 avec le gardien de Vilverin au scénario 11.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>
    </BookPage>
  )
}
