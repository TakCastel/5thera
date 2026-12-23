import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Au cœur de l’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="L’essentiel">
        <p>
          Les Dwemers étaient les plus grands ingénieurs de Tamriel, et ils ont tous disparu le même jour, il y a des milliers d’années. Leurs machines, elles, tournent encore sous les montagnes. Ce soir, vos joueurs descendent dans un de leurs ateliers, l’Airain creux, la ruine dessinée sur la carte volée au Thalmor.
        </p>
        <p>
          Au fond dort un navire inachevé, construit pour aller sur la lune. Le groupe peut rapporter ses plans, gravés sur une tablette de métal, le journal de ses constructeurs et un petit cristal bleu. Des énigmes ferment presque toutes les salles. Un groupe patient passe indemne. Un groupe pressé peut tout forcer, mais le bruit réveille les machines, et la dernière est un géant de métal posté devant l’atelier.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Les Dwemers travaillaient le métal avec des sons autant qu’avec des marteaux. Ils croyaient le monde bâti sur quelques notes, et ils cherchaient les bonnes pour lui donner des ordres. C’est pour cela qu’une chanson ouvre cette ruine, et que la même chanson, à l’envers, peut l’éteindre.
        </p>
        <p>
          Les ingénieurs de l’Airain creux visaient Masser, la grande lune rouge. Il y a là-haut une machine plus ancienne qu’eux, le Pylône d’Aetherius, qui commande les deux lunes. Il leur fallait deux cristaux d’éthérium, une pierre magique très rare. Le petit est la clé du Pylône. Le gros, qu’ils appelaient le cœur, devait soulever le navire, et ils ne l’ont jamais posé. Le petit est toujours dans l’atelier, où il alimente toutes les machines et chante à travers les murs. Dans les autres scénarios, on l’appelle « le fragment ».
        </p>
        <p>
          Vaelion Sul, l’archimage du Thalmor, le parti au pouvoir chez les Hauts-Elfes, possède déjà un navire volant. Il lui manque la route, gravée sur la tablette, et la clé. Avec le Pylône, il veut donner au monde une autre histoire, sans Empire. Ce soir, les joueurs découvriront seulement que le Thalmor veut aller sur la lune. S’ils demandent pourquoi, le journal n’en dit rien.
        </p>
        <p>
          Il y a dix jours, le Thalmor a payé trois bergers du col voisin pour essayer les pièges, sans le leur dire. La chanson de l’entrée ne les a pas arrêtés, car on l’entend dans la roche de tout le plateau. Un piège a tué le premier dans un couloir, un autre le deuxième devant une porte. Le troisième, enfermé dans une salle, tape sur un tuyau pour appeler à l’aide. Les morts serviront d’indices au groupe, et le vivant connaît une sortie.
        </p>
        <p>
          Gardez ce plan près de vous. Après le grand puits et un couloir piégé, tout part d’un carrefour, d’où deux chemins mènent à la galerie du centurion et à l’atelier.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="ruine" />
      </BookSection>

      <BookSection title="Yara n’a presque rien dit aujourd’hui">
        <p>
          La veille de la descente, le groupe campe au bord du vieux chemin des mines, à une demi-journée du puits. <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, leur guide, une petite femme sèche d’une cinquantaine d’années, n’est jamais bavarde. Aujourd’hui, elle a parlé deux fois, et c’était pour critiquer leurs chaussures. Interrogée, elle remet d’abord du bois dans un feu qui n’en a pas besoin.
        </p>
        <p>
          « Ils étaient venus me voir en premier. Des elfes, très polis. Beaucoup trop d’argent pour une promenade. J’ai refusé. » Elle regarde ses mains. « Le lendemain, trois bergers ont dit oui. Je le savais, et je n’ai prévenu personne. »
        </p>
        <p>
          Laissez les joueurs lui répondre. Un peu plus tard, les deux lunes se lèvent ensemble, et Secunda, la petite lune pâle, vient se placer juste devant Masser. Yara les montre du menton.
        </p>
        <p>
          « Tiens, les deux en une. Ma mère rentrait les chèvres, ces soirs-là. » Si on veut savoir pourquoi, elle hausse les épaules. « Aucune idée. Je les rentre aussi. »
        </p>
        <p>
          Dessinez les deux ronds l’un devant l’autre sur une feuille et laissez-la sur la table, sans commentaire. C’est la solution d’une énigme de l’atelier.
        </p>
        <RuleBox title="La montagne qui a sifflé" label="Une histoire à raconter">
          <p>
            Si un joueur demande une histoire, ou s’il siffle, Yara lui raconte pourquoi on ne siffle jamais sur ce plateau.
          </p>
          <p>
            « Mon grand-père l’a fait, à six ans, pour appeler son chien. La montagne lui a répondu. Trois notes. » Elle se frotte les bras. « Le chien est rentré tout seul. Mon grand-père, on l’a retrouvé le soir, l’oreille collée par terre. Il attendait que ça recommence. »
          </p>
          <p>
            Il avait entendu le cristal, dont la chanson ouvre la première porte. Un personnage qui siffle ces trois notes sur le plateau, demain, entend le puits les reprendre plus fort. C’est sans danger, et les joueurs connaissent déjà l’air.
          </p>
        </RuleBox>
        <BookHeading>Les cadeaux du scénario 5</BookHeading>
        <p>
          Pendant que le groupe prépare ses sacs, rappelez aux joueurs ce qu’on leur a offert. Chaque cadeau sert une seule fois.
        </p>
        <ul>
          <li>
            <strong>La tige d’airain</strong> du fermier Odran, un outil dwemer : +2 pour ouvrir ou bloquer une machine.
          </li>
          <li>
            <strong>La notice dwemer</strong> traduite par Celinne, l’archiviste de Haltevoie : +2 à un jet de Savoir.
          </li>
          <li>
            <strong>Le relevé de mines</strong> de la libraire Nahla, si elle a remplacé leur contact en ville : +2 à un jet de Savoir.
          </li>
        </ul>
        <Autrement titre="Si le groupe est venu sans repasser par la ville">
          <p>
            Il n’a ni notice ni relevé, et il ignore ce que cherche le Thalmor. Yara le lui apprend ce soir. Ces elfes si polis voulaient une tablette gravée, avec les plans d’un navire.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Quelqu’un fredonne au fond du puits">
        <p>
          Le lendemain à midi, lisez ce texte.
        </p>
        <ALire>
          <p>
            Toute la matinée, vous avez marché contre le vent. Le sentier traverse un goulet, si étroit que vous marchez deux par deux, et débouche sur un plateau de pierre nue, au pied d’une falaise. Le vent est tombé. Sous vos bottes, la pierre sonne creux.
          </p>
          <p>
            Au milieu s’ouvre un puits, assez large pour avaler une charrette. Ses parois de métal jaune n’ont pas une tache de rouille, et des échelons descendent dans le noir. Il en monte un air tiède, avec une odeur d’huile. Et tout en bas, quelqu’un fredonne. Trois notes, un silence, puis les trois mêmes notes.
          </p>
        </ALire>
        <p>
          Le puits est vide, et ce sont les murs qui chantent. Fredonnez l’air vous-même pendant la descente, pour que les joueurs l’aient encore en tête devant la première porte.
        </p>
        <p>
          Regardez l’Avance, le compteur du scénario 5 qui mesure les jours gagnés sur le Thalmor. Elle change ce que le groupe voit du plateau, et le nombre de mercenaires à la sortie.
        </p>
        <RuleBox title="Qui est arrivé le premier" label="Règle">
          <p>
            <strong>Avance de 2 ou plus.</strong> La montagne est déserte. Trois mercenaires arriveront ce soir.
          </p>
          <p>
            <strong>Avance de 1.</strong> Des feux de camp fument au loin, dans la vallée. Les mercenaires seront quatre.
          </p>
          <p>
            <strong>Avance de 0.</strong> Des cordes neuves pendent déjà dans le puits, et des éclaireurs épient le groupe depuis les rochers. Sur un jet de Perception DD 15, un personnage les surprend. Ils s’enfuient trop vite pour être rattrapés, mais ils abandonnent un sac avec cinq gobelets, un par mercenaire attendu ce soir.
          </p>
        </RuleBox>
        <p>
          Yara noue sa corde bleue à l’anneau du puits, en cas de chute, et vérifie deux fois son nœud. Elle n’ira pas plus loin.
        </p>
        <p>
          « On avait dit jusqu’au puits. Si vous me payez, je reste et je surveille le chemin. S’il vient du monde, je coupe la corde et je file. Vous la trouvez par terre en revenant, vous savez qu’on vous attend. »
        </p>
        <p>
          Si on lui propose de descendre, elle recule d’un pas. « Trois hommes sont passés par là. Vous en voyez un ici, vous ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Payer Yara pour qu’elle monte la garde',
              prix: '30 septims ou une bonne arme',
              suite: 'Elle coupera la corde à l’arrivée des mercenaires, et le groupe sera averti. Il lui restera les échelons pour remonter.'
            },
            {
              quoi: 'Laisser partir Yara',
              suite: 'Elle rentre chez elle, soulagée. Prévenez les joueurs que sa corde restera en place, même avec dix ennemis là-haut.'
            },
            {
              quoi: 'Descendre les échelons',
              test: 'Athlétisme DD 10',
              suite: 'Un échelon sur cinq tourne sous la main. Le personnage signale les mauvais aux suivants.',
              rate: 'il manque 5 points ou plus. Le personnage tombe et la corde l’arrête d’un coup sec, avec 1d6 dégâts. Un objet de son sac se brise trente mètres plus bas.'
            }
          ]}
        />
        <p>
          Dans tout le chapitre, « Raté » a ce sens. S’il ne manque que 1 à 4 points, l’action réussit avec un petit ennui, une égratignure ou un outil cassé par exemple.
        </p>
        <Autrement titre="Si le groupe avait entendu parler du puits au scénario 4">
          <p>
            Il a apporté ses propres cordes, et chacun a +2 à ce jet.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La porte qui attend sa chanson">
        <ALire>
          <p>
            Vous posez le pied sur un sol tiède. Une lampe s’allume au plafond, sans flamme et sans bruit. La salle est ronde, toute en métal jaune, et derrière les parois, vous entendez l’eau courir dans des tuyaux. Il n’y a pas de poussière.
          </p>
          <p>
            Face à vous se dresse une porte lisse, sans poignée ni serrure. À sa droite, cinq barres de métal sont accrochées au mur, de la plus longue à la plus courte, sous une grille qui souffle un peu de vapeur. Un maillet pend au bout d’une chaîne. Des milliers de mains ont creusé son manche. Tout autour de vous, les murs jouent leurs trois notes, puis ils se taisent.
          </p>
        </ALire>
        <p>
          Pour les Dwemers, c’était la porte de tous les matins. On arrivait au travail, on rendait sa chanson à la maison, et elle ouvrait. Cette salle s’appelle le Seuil. La porte est trop épaisse pour être enfoncée.
        </p>
        <RuleBox title="Les cinq barres de métal" label="Énigme">
          <p>
            <strong>Ce qu’on entend.</strong> Une note grave, une aiguë, une moyenne, puis un silence de deux respirations. Jouez-le sur la table, en boucle, avec le poing, un verre et le plat de la main.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Plus une barre est longue, plus sa note est grave. Il faut répéter la chanson des murs, silence compris.
          </p>
          <p>
            <strong>La solution.</strong> La plus longue, la plus courte, celle du milieu, puis deux respirations sans toucher à rien. La porte glisse dans le mur.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Après une fausse note, ou un coup pendant le silence, la grille crache un jet de vapeur. Le joueur de maillet reçoit 2 dégâts et le Bruit monte de 1. On peut réessayer à la reprise de la chanson.
          </p>
          <p>
            <strong>Les indices.</strong> Trois barres sont plus usées que les autres, la première, la troisième et la cinquième. Puis, avec un jet de Savoir (Dwemers) DD 10, un personnage se souvient que ce peuple comptait les silences comme des notes.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="barres" />
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Passer par la grille',
              test: 'Crochetage DD 12',
              prix: '1 dégât',
              suite: 'Une fois la grille dévissée, un personnage rampe dans le conduit brûlant, ressort derrière la porte et ouvre aux autres.',
              rate: 'les vis cassent et la vapeur siffle dans toute la salle. Le Bruit monte de 1.'
            }
          ]}
        />
        <p>
          À l’intérieur, la porte a une simple poignée, donc le retour se fera sans chanson.
        </p>

        <BookHeading>Le bruit réveille les machines</BookHeading>
        <p>
          À la première erreur, ou au plus tard quand cette porte s’ouvre, quelque chose cliquette loin dans la ruine, puis se tait. Expliquez alors le Bruit aux joueurs.
        </p>
        <RuleBox title="Comment on compte le Bruit" label="Règle">
          <p>
            Le Bruit va de 0 à 3. Montrez-le avec un dé au milieu de la table.
          </p>
          <p>
            Il monte de 1 pour une erreur dans une énigme, une porte forcée ou un combat de plus de deux tours. Dans une même salle, les erreurs suivantes ne comptent plus, mais une porte forcée compte toujours.
          </p>
          <p>
            Dites seulement aux joueurs que le bruit réveille des choses. Le reste est pour vous.
          </p>
          <p>
            <strong>À 1,</strong> une araignée de métal se réveille dans la salle du berger vivant.
          </p>
          <p>
            <strong>À 2,</strong> le géant de la galerie se réveille à son tour. C’est un centurion, le soldat mécanique des Dwemers.
          </p>
          <p>
            <strong>À 3,</strong> un second centurion le rejoint, et ses pas résonnent dans toute la ruine. Dites alors franchement aux joueurs qu’il faudra courir, car personne ne gagne contre deux centurions. Ils ne quittent jamais la galerie.
          </p>
        </RuleBox>
        <p>
          Donnez les indices des énigmes un par un, dans l’ordre. Si le dernier ne suffit pas, un personnage finit par trouver à force d’essais, et le Bruit monte de 1.
        </p>
      </BookSection>

      <BookSection title="Le couloir où la craie se trompe">
        <ALire>
          <p>
            Derrière la porte, il y a un long couloir. Une petite lampe s’allume près de vous, puis une autre un peu plus loin, et la lumière avance ainsi jusqu’au bout. Le sol est fait de grandes dalles, en rangées régulières, et une bande de cuivre le coupe à mi-chemin. Quelqu’un a tracé des croix à la craie.
          </p>
          <p>
            Sous l’une des dernières lampes, un homme en veste verte est couché en travers du passage, un bras tendu vers la sortie. Autour de lui, le sang a séché. Un bâton de berger dépasse de son sac, entaillé à deux endroits.
          </p>
        </ALire>
        <p>
          Montrez le dessin aux joueurs. Il y a seize rangées, la 1 devant eux et la 16 au bord de la sortie. Quatre sont piégées, et des lames y jaillissent des murs à hauteur de jambes.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="dalles" />
        <RuleBox title="Quelles dalles sont piégées" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Des croix sur les rangées 3, 6 et 9, la bande de cuivre entre la 8 et la 9, le corps sur la 11, et une petite trappe de métal dans le mur de droite, près de la rangée 1. Insistez sur la bande de cuivre, car tout dépend d’elle.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Une rangée sur trois est piégée, mais le compte repart de zéro après la bande de cuivre.
          </p>
          <p>
            <strong>La solution.</strong> Il faut enjamber la 3, la 6, la 11 et la 14. La 9 est inoffensive malgré sa croix. Avec ces quatre numéros, on traverse sans jet, à l’aller comme au retour.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Les lames fauchent les jambes du personnage, 1d8 dégâts, et le Bruit monte de 1. Elles rentrent aussitôt, prêtes à ressortir.
          </p>
          <p>
            <strong>Avec un bâton.</strong> Sonder les dalles est une bonne idée. Les lames ne frappent que le bois, mais leur premier claquement fait monter le Bruit de 1.
          </p>
          <p>
            <strong>Les indices.</strong> Demandez pourquoi l’homme est mort sur la 11, lui qui marquait une rangée sur trois. Puis faites compter les rangées depuis la bande de cuivre. Enfin, un jet de Perception DD 12 révèle que les dalles piégées dépassent d’un cheveu.
          </p>
        </RuleBox>
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Traverser en courant',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage passe entre deux coups de lame. Chacun fait son jet.',
              rate: 'les lames le repoussent jusqu’à l’entrée, avec 1d8 dégâts, et le Bruit monte de 1.'
            },
            {
              quoi: 'Ouvrir la trappe dans le mur de droite',
              test: 'Crochetage DD 12',
              suite: 'Elle cache un levier pour arrêter les lames ou les remettre en marche, y compris contre les mercenaires au scénario 7.',
              rate: 'le levier se coince dans un grincement terrible. Le Bruit monte de 1.'
            }
          ]}
        />

        <BookHeading>L’homme à la veste verte</BookHeading>
        <p>
          Ce berger marchait le premier et sondait le sol avec son bâton. Les lames ont claqué contre le bois à la rangée 3, puis à la 6. Il a cru comprendre, il a rangé le bâton et il a coché la 9 de confiance, pour ses deux amis. Il l’a enjambée, et il est mort deux rangées plus loin.
        </p>
        <p>
          Il avait la trentaine et des mains de berger. Sa veste est trop grande pour lui, les manches retournées deux fois. Insistez sur ce détail, car son frère le cherche encore.
        </p>
      </BookSection>

      <BookSection title="Quelqu’un tape derrière la porte de droite">
        <p>
          Le couloir débouche sur une salle ronde, le carrefour. Un bourdonnement énorme y monte jusqu’à faire vibrer les dents, retombe presque au silence, puis remonte, toutes les dix secondes environ. Au plus bas, on distingue des coups sur un tuyau, derrière la porte de droite. Trois coups, une pause, trois coups.
        </p>
        <p>
          Trois portes rondes, à gauche, en face et à droite, sont fermées par des lamelles comme une pupille. Au centre, un tambour de métal est posé sur un pupitre. Pour ouvrir une porte, il faut frapper ce tambour au bon moment du bourdonnement.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="carrefour" />
        <RuleBox title="Le tambour qui ouvre les portes" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Une vague gravée sur le bord du pupitre, avec un point sur la pente montante, un rond plein au sommet et un rond vide au creux. On retrouve ces marques à côté des portes. À gauche, c’est le point. En face, le rond plein. À droite, le rond vide.
          </p>
          <p>
            <strong>Comment ça marche.</strong> La vague dessine le bourdonnement. La marque d’une porte dit à quel moment frapper, d’un seul coup.
          </p>
          <p>
            <strong>La solution.</strong> À gauche, on frappe pendant la montée. En face, au plus fort. À droite, au plus bas.
          </p>
          <p>
            <strong>Comment le jouer.</strong> Votre main monte et descend lentement avec le son, et un joueur tape sur la table au moment choisi. Accordez-lui une seconde d’écart.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Frapper plusieurs fois, ou pendant la descente, fait claquer le pupitre. Rien ne s’ouvre et le Bruit monte de 1. Un coup sur la marque d’une autre porte ouvre simplement cette autre porte.
          </p>
          <p>
            <strong>L’indice.</strong> Suivez du doigt la vague du dessin, au rythme de votre autre main.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="tambour" />
        <p>
          Une seule porte reste ouverte à la fois, et chaque nouvelle ouverture referme la précédente. À gauche et en face, un levier intérieur permet de revenir. La salle de droite n’en a pas, et le berger s’y est fait prendre. Prévenez les joueurs, pour qu’ils pensent à laisser quelqu’un au tambour.
        </p>
        <Choix
          titre="Où les joueurs peuvent aller"
          options={[
            {
              quoi: 'Prendre la porte de gauche',
              suite: 'Elle ouvre sur le boyau, un tunnel si bas qu’on y rampe, armure lourde retirée et traînée derrière soi. Il contourne la Garde et arrive sur la passerelle de la galerie. Allez à « Le géant qui dort dans le mur ».'
            },
            {
              quoi: 'Prendre la porte d’en face',
              suite: 'C’est le chemin principal, par la salle de la Garde. Allez à « Trois cubes devant une porte ».'
            },
            {
              quoi: 'Prendre la porte de droite',
              suite: 'C’est un cul-de-sac, et le berger vivant y est enfermé. Allez à « Un homme caché sous l’établi ».'
            },
            {
              quoi: 'Écarter les lamelles d’une porte de force',
              test: 'Athlétisme DD 14',
              prix: 'Bruit +1',
              suite: 'La porte cède, cassée pour de bon. Au scénario 7, les mercenaires y passeront aussi.',
              rate: 'les lamelles se resserrent d’un coup sur ses bras, 1d6 dégâts, et la porte reste fermée.'
            },
            {
              quoi: 'Fouiller les murs',
              prix: '1 heure',
              suite: 'Près du couloir d’arrivée, une plaque pivotante cache un escalier. Il monte jusqu’à une grande porte dans la falaise, au-dessus du goulet, fermée de l’intérieur par deux verrous. C’est une seconde sortie, et personne ne la surveille.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Un homme caché sous l’établi">
        <p>
          La porte de droite s’ouvre sur l’atelier d’un réparateur. Un tabouret est renversé, et sur l’établi du fond, une pince serre encore une vis depuis le jour de la disparition. Trois mots dwemers sont gravés dans le métal, chacun avec un petit dessin.
        </p>
        <p>
          Dans le coin gauche de l’entrée se tient une araignée de métal grosse comme un chien, le Veilleur des plans. À cinq joueurs ou plus, une autre est accrochée au plafond juste au-dessus. À Bruit 0, elles dorment. À partir de 1, elles attaquent toute personne debout, mais elles prennent pour une machine quiconque marche à quatre pattes.
        </p>
        <p>
          Le berger l’a appris à ses dépens. Le claquement de sa porte avait réveillé l’araignée, et il a passé la première nuit à plat ventre avant qu’elle se rendorme. Ses coups réguliers sur le tuyau ne la dérangent pas, car la vieille ruine cogne et siffle sans arrêt. En voyant entrer le groupe, il agite les deux mains vers le sol pour que tout le monde se baisse.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="veilleur" />
        <Choix
          options={[
            {
              quoi: 'Avancer à quatre pattes jusqu’à lui',
              suite: 'Aucun jet n’est nécessaire. Une araignée réveillée vient tâter un personnage du bout d’une patte, puis retourne dans son coin.'
            },
            {
              quoi: 'Se battre contre l’araignée',
              suite: 'Au-delà de deux tours, le Bruit monte de 1. La carcasse contient une fiole d’huile, qui donne +2 à un jet pour ouvrir ou bloquer une machine.'
            },
            {
              quoi: 'Regarder les mots gravés sur l’établi',
              suite: 'C’est l’exercice d’écriture d’un apprenti. Ses dessins permettent de lire « pousse », « porte » et « retient », les trois mots de la porte de la Garde.'
            }
          ]}
        />

        <BookHeading>Le troisième berger veut savoir où est son ami</BookHeading>
        <p>
          Il s’appelle Tamsin si votre groupe vient de Haltevoie, Iddar s’il vient de Sentinelle. Il rêvait d’acheter son propre troupeau. Il ne sort pas tout de suite de sa cachette, parce qu’il cherche d’abord des oreilles pointues.
        </p>
        <p>
          « Vous êtes avec eux ? Ceux qui paient ? » Si on le rassure, il pleure, et il s’en excuse. « Celui à la veste verte, je sais. J’étais derrière lui. Mais l’autre ? Il a pris la porte d’en face. Je l’ai appelé pendant deux jours. Vous l’avez vu ? »
        </p>
        <p>
          Cet ami est mort dans la Garde, et le groupe a peut-être déjà vu son corps. Laissez les joueurs choisir leur réponse. Le berger hoche la tête, puis il demande s’ils ont du pain, et il parle en mangeant.
        </p>
        <p>
          « On a fini le couloir en courant, sans regarder. Lui, il jouait avec le tambour, et moi je fouillais ici. Sa porte s’est ouverte, la mienne s’est fermée. » Depuis dix jours, il lèche l’eau sur les tuyaux.
        </p>
        <p>
          Il connaît aussi l’escalier secret du carrefour. « La plaque pivote, près du couloir. J’étais monté jusqu’en haut. Il restait deux verrous à tirer. » Il s’arrête de mâcher. « Mais on n’avait touché que la moitié. Le reste, c’était à la fin du travail. Alors je suis redescendu. »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener avec eux',
              suite: 'Il marche mal et il lui faut une épaule. Si les joueurs craignent pour lui, il peut attendre au carrefour. Au scénario 7, son récit fera réfléchir les mercenaires.'
            },
            {
              quoi: 'Le laisser ici et promettre de revenir',
              suite: 'Il accepte contre une gourde d’eau, et il demande leurs noms, pour savoir qui appeler. Sa porte se refermera à la prochaine ouverture. Un coup de tambour au bon moment suffira pour le délivrer.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Trois cubes devant une porte">
        <p>
          La porte d’en face mène à la Garde, une grande salle carrée où trois cubes de métal reposent sur trois socles. Au fond, une lourde porte sans poignée est percée de trois trous carrés à leur taille.
        </p>
        <p>
          Le deuxième berger est couché là, devant le trou du milieu, une brûlure carrée sur la poitrine. Un des cubes siffle encore doucement sur son socle, et l’air sent la laine roussie.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="garde" />
        <RuleBox title="Quel cube va dans quel trou" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Les trous sont à hauteur de poitrine, avec un mot dwemer sous chacun. De gauche à droite, « pousse », « porte » et « retient ». L’établi de l’araignée apprend à les lire, ou un jet de Savoir (Dwemers) DD 12. « Porte » a ici le sens de soutenir un poids, dites-le aux joueurs.
          </p>
          <p>
            <strong>Ce qu’on sent au toucher.</strong> Le premier cube est lourd comme un homme, et il faut deux personnes pour le lever. Le deuxième est un aimant, et l’arme de son porteur y reste collée jusqu’à ce qu’il soit en place. Le troisième crache de la vapeur et inflige 2 dégâts, sauf à travers un tissu mouillé.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Le mot sous le trou décrit le travail du cube.
          </p>
          <p>
            <strong>La solution.</strong> La vapeur pousse, à gauche. Le cube lourd appuie sur un pilier et porte la grande porte, au milieu. L’aimant retient le métal, à droite. Chaque bonne réponse donne un déclic, et au troisième, la porte se lève pour de bon.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Le trou recrache le cube sur son porteur, 1d6 dégâts, et le Bruit monte de 1. Un bras de métal descend du plafond et remet le cube sur son socle.
          </p>
          <p>
            <strong>Les indices.</strong> Proposez de regarder dans les trous. On y voit un bout de tuyau à gauche, le sommet d’un pilier au milieu, de la limaille de fer collée à droite. Puis rappelez la brûlure du mort. Il avait essayé le cube à vapeur au milieu.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="cubes" />
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Soulever la porte avec une barre',
              test: 'Athlétisme DD 15',
              prix: 'Bruit +1',
              suite: 'Elle monte de deux mains. On la cale, et tout le monde se glisse dessous.',
              rate: 'la barre se tord et la porte retombe.'
            },
            {
              quoi: 'Faire le tour par le boyau',
              suite: 'Le groupe retourne au carrefour et ouvre la porte de gauche.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le géant qui dort dans le mur">
        <p>
          Une seule salle sépare encore le groupe de l’atelier, une galerie longue de deux tours de course. Dans la première niche à gauche se dresse le centurion, haut comme deux hommes, relié au mur par trois gros tuyaux de vapeur.
        </p>
        <p>
          En venant de la Garde, on entre au niveau du sol. En venant du boyau, on arrive quatre mètres plus haut, sur une passerelle fixée au mur de gauche, avec une échelle à l’autre bout. Au milieu, un lourd portail de fer est suspendu au plafond par une chaîne, attachée au mur de droite. Il peut tomber sans toucher la passerelle.
        </p>
        <p>
          Au fond, près de l’échelle, une petite porte d’un mètre cinquante s’ouvre toute seule à l’approche du groupe. C’est l’atelier. Montrez-la aux joueurs dès leur entrée, et précisez que le centurion est trop grand pour la franchir.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="galerie" />

        <BookHeading>À Bruit 0 ou 1 le centurion dort</BookHeading>
        <p>
          Son casque souffle un filet de vapeur, régulièrement, et rien d’autre ne bouge. Avertissez les joueurs qu’une course ou une lumière vive le réveillera.
        </p>
        <Choix
          options={[
            {
              quoi: 'Passer tout doucement',
              test: 'Furtivité DD 13, tout le groupe',
              suite: 'La moitié de réussites suffit, par le sol comme par la passerelle. La tête du centurion pivote pour les suivre, puis reprend sa place. Le jet sera à refaire au retour.',
              rate: 'le centurion sort de sa niche. Les personnages au jet réussi agissent avant lui.'
            }
          ]}
        />

        <BookHeading>À Bruit 2 il est réveillé</BookHeading>
        <p>
          Il avance sur l’intrus le plus proche, sans jamais courir. On peut le vaincre, mais il est très solide, et le plus sûr est de le ralentir puis de filer vers la petite porte. Son bras atteint la passerelle, donc gare à qui s’y arrête.
        </p>
        <Choix
          options={[
            {
              quoi: 'Couper un de ses tuyaux',
              test: 'Crochetage ou Athlétisme DD 13',
              suite: 'Privé de vapeur, il perd son prochain tour. Le coup marche trois fois, une par tuyau.',
              rate: 'le tuyau tient bon. De 1 à 4 points manqués, il cède quand même, et la vapeur inflige 1d6 dégâts au personnage.'
            },
            {
              quoi: 'Lui faire tomber le portail dessus',
              prix: 'Le chemin du retour',
              suite: 'Un personnage l’attire sous le portail, un autre décroche la chaîne. Le centurion subit 2d6 dégâts et reste coincé deux tours. Mais le portail barre maintenant la salle, et le retour se fera par la passerelle et le boyau.'
            },
            {
              quoi: 'Courir jusqu’à la petite porte',
              suite: 'La course prend deux tours. Au sol, le centurion attaque un personnage à chaque tour. Sur la passerelle, il n’attrape que les retardataires à l’arrêt. L’atelier est hors de sa portée.'
            }
          ]}
        />

        <BookHeading>À Bruit 3 ils sont deux</BookHeading>
        <p>
          Si le Bruit passe à 3 pendant la traversée, des pas énormes résonnent dans un tunnel, au fond à droite. Le second centurion arrive dans deux tours, sans tuyau à couper et trop loin du portail. Il faut atteindre la petite porte avant lui.
        </p>
        <p>
          Si le Bruit était déjà à 3, on les entend marcher tous les deux depuis la Garde. Conseillez le boyau aux joueurs. Un personnage peut courir sur la passerelle en faisant du vacarme pour les attirer à l’autre bout, sans risque tant qu’il ne s’arrête pas. Les autres descendent l’échelle dans leur dos, et il les rejoint.
        </p>
      </BookSection>

      <BookSection title="Un navire sans mât ni voile">
        <ALire>
          <p>
            Vous entrez pliés en deux par la petite porte. En vous redressant, vous cherchez le plafond et vous ne le trouvez pas. Un navire de métal, grand comme une auberge, repose sur des tréteaux au milieu de la salle. Il n’a ni mât, ni voile. Sur les établis, les outils sont rangés par taille, à côté d’une tasse.
          </p>
          <p>
            De grands bras de cuivre tiennent trois sphères au-dessus de la coque. Et tout au fond, contre le mur, une petite lumière bleue bat dans le noir. Trois éclats, une pause, trois éclats. Elle bat au rythme de la chanson, et la chanson vient de là.
          </p>
        </ALire>
        <p>
          Laissez les joueurs se promener, toucher la coque, regarder dans la tasse, où il reste un rond brun et sec, comme du vieux thé. Les machines n’entrent pas ici. Dix minutes de repos rendent 1d6 de Santé et 2 de Magie à chacun.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="atelier" />

        <BookHeading>Le journal des constructeurs</BookHeading>
        <p>
          Au pied de la coque, le carnet de travail des ingénieurs est ouvert sur un pupitre. Ses pages sont en métal, et on peut l’emporter tout de suite. Trois dessins se comprennent sans savoir lire. Décrivez-les un par un.
        </p>
        <ul>
          <li>Deux ronds l’un devant l’autre, au-dessus d’un navire. « Départ quand les deux lunes n’en font qu’une. »</li>
          <li>Un petit cristal enfoncé dans une serrure. « Le petit cristal est la clé de la vieille machine, là-haut. »</li>
          <li>Un cristal énorme au milieu de la coque. « Pour soulever la coque, il faut une pierre beaucoup plus grosse, le cœur. »</li>
        </ul>
        <p>
          Un personnage savant en Dwemers lit les phrases sans jet, tout comme un groupe muni de la notice ou du relevé de mines. Aux autres, montrez seulement les dessins. Leur contact en ville leur lira le texte à la fin du scénario 7.
        </p>
        <Choix
          titre="Regarder le navire de plus près"
          options={[
            {
              quoi: 'Étudier la coque et les dessins',
              test: 'Savoir (Dwemers ou étoiles) DD 13',
              suite: 'Le personnage trouve dans la coque un logement vide, assez grand pour s’y asseoir. Il comprend qu’il faut deux cristaux, la petite clé et l’énorme cœur. Au scénario 8, il aura +2 pour convaincre un savant.',
              rate: 'il repart avec les bonnes pages et une théorie entièrement fausse, qu’un savant corrigera plus tard.'
            }
          ]}
        />

        <BookHeading>La tablette enfermée sous les sphères</BookHeading>
        <p>
          À côté du journal, un cadre verrouillé protège la tablette, avec les plans du navire et la route de Masser. C’est le trésor que réclame le Thalmor. Le cadre s’ouvre grâce aux trois sphères suspendues au-dessus du navire, qu’on atteint en montant sur les tréteaux.
        </p>
        <RuleBox title="Les trois sphères de cuivre" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Au centre, la plus grosse est Nirn, le monde des personnages. Autour d’elle, deux lunes glissent à la main sur des rails ronds, Secunda sur le petit rail et Masser sur le grand. Nommez-les clairement.
          </p>
          <p>
            <strong>Comment ça marche.</strong> Il faut replacer les lunes comme au jour du départ, l’une devant l’autre, comme dans le ciel de la veille.
          </p>
          <p>
            <strong>La solution.</strong> Le dos à la petite porte, on amène les deux lunes tout à droite, chacune contre la butée de son rail. Nirn, Secunda et Masser sont alors en ligne droite. Le cadre s’ouvre, et une aiguille de cuivre désigne un point de Masser, là où le navire devait se poser.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Rien ne casse et le Bruit ne bouge pas. Si les lunes sont alignées ailleurs que contre les butées, le cadre tremble sans s’ouvrir, et vous pouvez dire aux joueurs qu’ils y sont presque.
          </p>
          <p>
            <strong>Les indices.</strong> Le premier dessin du journal, puis votre feuille de la veille, puis les deux butées, placées du même côté.
          </p>
          <p>
            <strong>Avec un Khajiit dans le groupe.</strong> Ce peuple d’hommes-chats vit au rythme des lunes, car leur position à la naissance décide de la forme qu’il aura adulte. Donnez la solution au joueur et laissez-le l’expliquer aux autres.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="spheres" />
        <Choix
          titre="Si les joueurs en ont assez de chercher"
          options={[
            {
              quoi: 'Forcer le cadre',
              test: 'Crochetage DD 14',
              suite: 'La tablette sort intacte.',
              rate: 'un coin de la tablette casse et reste dans le cadre, avec un bout de la route de Masser. Au scénario 10, le calcul de cette route sera plus difficile.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le cristal qui fait vivre la ruine">
        <p>
          Contre le mur du fond, le petit cristal est serti dans un support de métal, froid et vibrant sous les doigts. Juste en dessous attendent cinq petites barres et un maillet, les mêmes qu’à l’entrée. Montrez-les aux joueurs.
        </p>
        <p>
          Avant que quelqu’un y touche, annoncez le danger. Toute la ruine vit de ce cristal et réagira si on l’arrache, même avec un caillou à la place. Conseillez de prendre d’abord la tablette, puis laissez-les discuter.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent faire du cristal"
          options={[
            {
              quoi: 'Éteindre la ruine avant de le prendre',
              suite: 'Jouez « La chanson à l’envers ». Le cristal vient ensuite sans danger, mais les pièges meurent avec la ruine et ne serviront plus contre les mercenaires.'
            },
            {
              quoi: 'L’arracher et courir',
              prix: 'Bruit 3 et toute armure lourde',
              suite: 'Jouez « La fuite avec le cristal ». Dites avant qu’on ne pourra pas traîner une armure lourde dans le boyau avec deux centurions derrière soi. Les pièges marcheront jusqu’à l’aube.'
            },
            {
              quoi: 'Le laisser là',
              suite: 'Le groupe repart avec la tablette et le journal, et la ruine continue de chanter. Mais les mercenaires descendront prendre le cristal, et il faudra le leur reprendre au scénario 7.'
            }
          ]}
        />

        <BookHeading>Comment éteindre la ruine</BookHeading>
        <RuleBox title="La chanson à l’envers" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Une page du journal montre deux suites de barres. La première est la chanson de l’entrée, à côté d’une porte. La seconde est la même à l’envers, à côté d’un centurion couché. La réponse est donc écrite, et c’est voulu, pour récompenser un groupe qui lit.
          </p>
          <p>
            <strong>Comment ça marche.</strong> À l’endroit, la chanson met la ruine en marche. À l’envers, sur les petites barres, elle l’arrête.
          </p>
          <p>
            <strong>La solution.</strong> Celle du milieu, la plus courte, la plus longue, puis deux respirations de silence.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Un jet de vapeur, 2 dégâts au musicien, et le Bruit monte de 1.
          </p>
          <p>
            <strong>Les indices.</strong> La page du journal, si personne ne l’a tournée. Puis demandez ce qui a pu arriver à ce centurion couché.
          </p>
        </RuleBox>
        <Plan id="act-ii/the-hollow-brass" cle="berceuse" />
        <p>
          À la dernière note, le fredonnement s’arrête, les lampes baissent, les machines s’immobilisent et toutes les portes s’ouvrent. Cette montagne ne s’était pas tue depuis des milliers d’années. Attendez qu’un joueur parle avant de reprendre.
        </p>
        <Autrement titre="Si le groupe veut dormir dans la ruine éteinte">
          <p>
            Avec au moins 1 point d’Avance, il peut le faire et en perd 1, ce qui ajoute peut-être un mercenaire. La troupe arrive le soir, n’ose pas descendre et campe sur le chemin. Le scénario 7 commence au matin. À 0, des voix résonnent déjà dans le puits et personne ne ferme l’œil.
          </p>
        </Autrement>

        <BookHeading>La fuite avec le cristal</BookHeading>
        <p>
          Le cristal arraché, la chanson tourne au hurlement et les outils pleuvent des établis. Dans la galerie, les deux centurions sont debout. L’un d’eux s’agenouille devant la petite porte et y enfonce le bras jusqu’à l’épaule, en cherchant à tâtons.
        </p>
        <p>
          Les joueurs vont se croire coincés. Montrez-leur tout de suite les échelons au-dessus de la petite porte, qui montent à une trappe. Elle s’ouvre sur la passerelle de la galerie.
        </p>
        <p>
          La course dure deux tours, avec les centurions juste en dessous, bras levés. À mi-chemin, un poing de métal frappe la passerelle par-dessous et la tord. Chacun fait un jet d’Athlétisme DD 12. En cas d’échec, le personnage tombe à genoux et subit une attaque avant de se relever.
        </p>
        <p>
          On abandonne les armures lourdes à l’entrée du boyau et on rampe jusqu’au carrefour, où la secousse a bloqué les trois portes en position ouverte. L’araignée est réveillée, mais elle reste chez elle. Dans le couloir, les rangées 3, 6, 11 et 14 sont toujours piégées.
        </p>
        <Autrement titre="Si le groupe avait détruit le premier centurion">
          <p>
            Le second se réveille seul et joue les deux rôles, à la petite porte puis sous la passerelle.
          </p>
        </Autrement>
        <Autrement titre="Si un centurion garde la galerie alors que le cristal est resté en place">
          <p>
            La trappe, la passerelle et le boyau servent aussi dans ce cas, sans jet, tant que personne ne s’arrête.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          {
            nom: 'Araignée dwemer',
            nombre: '1, ou 2 à cinq joueurs et plus',
            sante: 10,
            garde: 13,
            attaque: 13,
            degats: '1d6',
            note: 'Armure 1. C’est le Veilleur des plans. Elle ne quitte pas sa salle.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, et un second si le Bruit est à 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Le premier perd un tour à chaque tuyau coupé. Ils ne quittent pas la galerie.'
          }
        ]}
      />

      <BookSection title="Un frère attend à la sortie">
        <p>
          Au carrefour, le groupe peut enfin souffler. Rappelez aux joueurs le berger enfermé, s’ils lui avaient promis de revenir.
        </p>
        <p>
          S’il est avec eux, il s’assoit contre le tambour et demande à voir ce qu’ils ont trouvé. Ses deux amis sont morts pour cela, et personne ne lui a dit ce que c’était. Il prend la tablette du bout des doigts, ou le journal à défaut, et attend une explication. Laissez les joueurs la donner.
        </p>
        <p>
          « Alors ils voulaient aller sur la lune. Et les elfes aussi. » Il leur rend l’objet. « Nous, ils nous ont envoyés en bas juste pour essayer les pièges. Vous croyez qu’ils vont vous laisser rentrer avec ça ? »
        </p>
        <p>
          Complétez si besoin, car la suite en dépend. Le Thalmor veut aller sur Masser. Le petit cristal est la clé d’une machine, là-haut. Un navire pareil ne volera pas sans un cristal bien plus gros. Sans le berger, faites ce point avec les joueurs avant la montée.
        </p>
        <p>
          Pendant ce temps, les mercenaires se sont postés dans le goulet, à l’ouest du plateau, sur le seul sentier vers la vallée. Demandez aux joueurs par où ils sortent.
        </p>
        <Plan id="act-ii/the-hollow-brass" cle="plateau" />
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Remonter par le puits',
              suite: 'Parlez de la corde bleue. Si Yara était payée, elle est tombée au fond du puits, et le groupe se sait attendu. Sinon, elle pend toujours, ce qui ne prouve rien.'
            },
            {
              quoi: 'Prendre l’escalier caché du carrefour',
              suite: 'Le berger montre la plaque pivotante. Sans lui, il faut une heure pour la trouver. L’escalier mène à la porte de la falaise, que les mercenaires croient condamnée.'
            },
            {
              quoi: 'Attendre les mercenaires en bas',
              suite: 'L’idée est bonne si la ruine marche encore, avec par exemple le levier du couloir pour relancer les lames au bon moment.'
            }
          ]}
        />

        <BookHeading>Le berger au bonnet de laine</BookHeading>
        <p>
          Lisez ce texte à la sortie du puits.
        </p>
        <ALire>
          <p>
            Après toutes ces heures sous terre, l’air glacé vous pique les yeux. Le vent est revenu, et le plateau paraît désert.
          </p>
          <p>
            Un caillou vient rouler contre votre botte. Un homme en bonnet de laine, couché derrière un rocher, vous fait signe de vous baisser. Il vous compte du doigt, il recommence, puis il se penche pour voir si quelqu’un d’autre sort du puits.
          </p>
        </ALire>
        <p>
          C’est un berger du col, le frère du mort à la veste verte. Depuis dix jours, il grimpe chaque soir jusqu’ici par une paroi connue de lui seul, et il surveille le puits sans oser descendre. Il chuchote.
        </p>
        <p>
          « Il y en avait un avec une veste verte. Trop grande. C’est la mienne, je la lui ai prêtée parce qu’il aurait froid, là-dessous. » Il s’essuie le nez. « C’est mon frère. Vous l’avez vu ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire la vérité',
              suite: 'Il demande si son frère a souffert, et pour quoi il est mort. Puis il montre le goulet. « Il y a des gens armés, là-bas. Je crois que c’est vous qu’ils attendent. » Au scénario 7, le jet de Perception pour repérer l’embuscade passe de DD 15 à DD 12, et le berger aidera le groupe une fois depuis les hauteurs.'
            },
            {
              quoi: 'Mentir ou ne rien dire',
              suite: 'Leurs visages lui suffisent. Il jette un coup d’œil vers le goulet et disparaît dans les rochers sans les avertir. Au scénario 7, il essaiera de gêner leur fuite.'
            }
          ]}
        />
        <p>
          Si le troisième berger est là, il lui apprend la nouvelle lui-même, et les deux hommes se serrent longtemps dans les bras. Trop faible pour la paroi, le rescapé suivra le groupe jusqu’à la vallée. S’il est resté sous son établi, il faut le dire au frère, et les gens du col iront le chercher. Sinon, il mourra de faim.
        </p>
        <p>
          Les joueurs voudront peut-être passer par la paroi. Le berger regarde leurs sacs et secoue la tête. « On s’y tient par le bout des doigts. Avec ça sur le dos, vous tombez. »
        </p>
        <Autrement titre="Si le groupe sort par la porte de la falaise">
          <p>
            Le frère les a vus ouvrir. Il les rejoint sur la rampe, derrière la porte, un doigt sur les lèvres, et montre un archer couché en contrebas. Il pose la même question, plus bas encore. Sautez le texte à lire, le reste ne change pas.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe attend en bas">
          <p>
            Le frère se penche au-dessus du puits et chuchote sa question dans le noir. Comme les murs portent les sons, tout le monde l’entend.
          </p>
        </Autrement>
        <Autrement titre="Si un berger est mort au col à cause du groupe">
          <p>
            Après ce drame du scénario 5, les gens du col en veulent aux personnages. Aucun frère ne les attend ni ne les avertit, et personne n’ira chercher un berger laissé en bas.
          </p>
        </Autrement>

        <BookHeading>La fin de la soirée</BookHeading>
        <p>
          Il reste à rapporter tout cela à leur contact en ville, et le seul sentier passe par le goulet. Arrêtez la partie au moment où le groupe se met en marche, ou descend la rampe de la falaise. S’il est resté sous terre, arrêtez quand il éteint ses lampes pour attendre dans le noir. Le scénario 7 reprend à cet instant.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir. Notez l’Avance restante, puis cochez ce qui s’est passé à votre table.
        </p>
        <p>
          Le journal reste au groupe quoi qu’il arrive, même après une fuite catastrophique, car l’acte III en a besoin.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a la tablette entière.', change: 'Il possède les plans du navire et la route de Masser. Les mercenaires sont là pour les lui prendre.', quand: 'Scénarios 7 à 10' },
            { fait: 'La tablette a perdu un coin.', change: 'Il manque un bout de la route, et le calcul du point d’arrivée sera plus difficile.', quand: 'Scénario 10' },
            { fait: 'Le groupe a éteint la ruine et pris le cristal.', change: 'Il a la clé du Pylône, et les pièges sont morts.', quand: 'Scénario 7' },
            { fait: 'Le groupe a arraché le cristal.', change: 'Il a la clé du Pylône. Les pièges marchent jusqu’à l’aube, et le levier du couloir commande les lames.', quand: 'Scénario 7' },
            { fait: 'Le groupe a laissé le cristal.', change: 'Les mercenaires descendent le chercher. Il faudra le leur reprendre.', quand: 'Scénario 7' },
            { fait: 'Une porte du carrefour a été forcée.', change: 'Elle reste ouverte, y compris pour les mercenaires.', quand: 'Scénario 7' },
            { fait: 'Yara a été payée pour monter la garde.', change: 'Sa corde coupée avertit le groupe. Si l’Avance était à 0 à l’arrivée au puits, les mercenaires l’ont capturée. Sinon, elle est cachée en haut de l’éboulis, une pente de cailloux dans le goulet.', quand: 'Scénario 7' },
            { fait: 'Le survivant, Tamsin ou Iddar, est sorti avec le groupe.', change: 'Il raconte au capitaine des mercenaires ce que valent les promesses du Thalmor. +2 pour convaincre ce capitaine.', quand: 'Scénario 7' },
            { fait: 'Le groupe a dit la vérité au berger au bonnet.', change: 'Il l’aide depuis les hauteurs. Si le groupe avait promis aux gens du col, au scénario 5, de chercher les trois bergers, sa promesse est tenue.', quand: 'Scénario 7' },
            { fait: 'Le groupe a menti au berger au bonnet, ou un berger est mort au col au scénario 5.', change: 'Des pierres tomberont sur les personnages s’ils fuient par l’éboulis.', quand: 'Scénario 7' },
            { fait: 'Un personnage a compris qu’il manque deux cristaux au navire.', change: '+2 pour convaincre un savant d’aider le groupe.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
