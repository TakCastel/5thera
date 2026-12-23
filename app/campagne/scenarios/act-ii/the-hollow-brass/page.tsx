import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Au cœur de l’Airain creux' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/the-hollow-brass">
      <BookSection title="L’essentiel">
        <p>
          Le groupe a trouvé l’Airain creux, une ruine enterrée dans la montagne. Les Dwemers, un peuple d’ingénieurs
          disparu depuis des milliers d’années, y ont laissé des machines qui marchent encore. Tout au fond, il y a les
          plans d’un vaisseau, le journal de ses constructeurs et un petit cristal bleu.
        </p>
        <p>
          Dans chaque salle, les joueurs ont le même choix. S’ils prennent le temps de comprendre le mécanisme, ils
          passent sans danger. Ils peuvent aussi forcer, mais ça fait du bruit, et le bruit réveille ce qui dort au bout
          du chemin.
        </p>
        <p>
          Pendant ce temps, des mercenaires payés par les Hauts-Elfes arrivent dehors. Le groupe tombera sur eux en
          sortant, au scénario 7.
        </p>
      </BookSection>

      <BookSection title="Le peuple disparu sous la montagne">
        <p>
          Les Dwemers construisaient ici un navire pour aller sur Masser, la plus grande des deux lunes. Une machine
          encore plus vieille qu’eux dort là-haut. Ils avaient taillé sa clé, le petit cristal bleu, dans une pierre
          magique très rare, l’éthérium.
        </p>
        <p>
          Puis ils ont tous disparu d’un coup, en plein travail. Le cristal est resté dans son berceau, et il chauffe
          encore toute la ruine.
        </p>
        <p>
          Le Thalmor, le parti des Hauts-Elfes, veut les plans et le cristal. Les joueurs vont comprendre ici qu’il
          cherche à rejoindre la lune. Ils apprendront à l’acte III ce que l’archimage Vaelion Sul, le grand ennemi de
          la campagne, compte y faire.
        </p>
        <p>
          Il y a dix jours, le Thalmor a payé trois bergers du coin pour qu’ils descendent les premiers. Il voulait voir
          ce que faisaient les pièges. Aucun berger n’est remonté.
        </p>
        <p>
          L’un est mort dans le couloir, un autre devant une porte. Le troisième est vivant, enfermé dans une salle.
          Chacun des trois, même mort, aidera les joueurs à résoudre une énigme.
        </p>

        <BookHeading>La route des profondeurs</BookHeading>
        <p>
          Suivez les numéros du plan. On descend le puits (1), on ouvre la porte du Seuil (2), on traverse le couloir
          piégé (3) et on arrive au carrefour (4). La route normale passe ensuite par la Garde (7), puis la galerie des
          géants (8), jusqu’à l’atelier du navire (10). Le reste, ce sont des détours et des raccourcis.
        </p>
      </BookSection>

      <BookSection title="Le dernier bivouac avant le puits">
        <p>
          Commencez le soir, autour d’un feu, sur le vieux chemin des mines. Le groupe a passé la borne sept à midi. Il
          sera au puits demain à la même heure.
        </p>
        <p>
          <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, sa guide, est une petite femme sèche d’une cinquantaine
          d’années. Elle n’a presque rien dit de la journée. Le Thalmor lui avait proposé la descente avant d’aller voir
          les trois bergers. Elle a eu peur et elle a refusé, mais elle n’a prévenu personne. Si on lui demande ce qui
          ne va pas, elle finit par le raconter.
        </p>
        <p>
          Les deux lunes se lèvent ensemble. Secunda, petite et pâle, passe juste devant Masser, énorme et rouge. Yara
          les montre du menton.
        </p>
        <p>
          « Regardez ça. La petite est pile devant la grande. On dirait qu’il n’y en a plus qu’une. Ma mère rentrait les
          chèvres, ces nuits-là. » Elle hausse les épaules. « Ne me demandez pas pourquoi. Je les rentre aussi. »
        </p>
        <p>
          Dessinez les deux ronds l’un devant l’autre et laissez la feuille sur la table. C’est la solution de l’énigme
          des trois sphères, dans l’atelier du navire.
        </p>

        <BookHeading>Des traces au bord du plateau</BookHeading>
        <RuleBox title="Ce que l’Avance change ici" label="Règle">
          <p>
            Reprenez l’Avance notée à la fin du scénario 5. Elle compte les jours que le groupe a gagnés sur le Thalmor.
            Vous la relirez à la sortie pour savoir combien de mercenaires l’attendent.
          </p>
          <p>
            <strong>2 ou plus.</strong> La montagne est vide. Trois mercenaires arriveront en fin de journée, pendant
            que le groupe explore.
          </p>
          <p><strong>1.</strong> On voit des feux de camp dans la vallée. Les mercenaires seront quatre.</p>
          <p>
            <strong>0 ou moins.</strong> Des cordes neuves pendent au bord du puits. Les éclaireurs qui les ont posées
            se sont cachés sur la crête et regardent le groupe descendre. Les mercenaires seront cinq.
          </p>
        </RuleBox>

        <BookHeading>Des cadeaux au fond des sacs</BookHeading>
        <p>
          Regardez ce que le groupe a reçu au scénario 5. La tige d’airain du fermier Odran donne +2 à un jet sur un
          mécanisme. La notice traduite par l’archiviste Celinne, ou le relevé de mines prêté par la libraire Nahla,
          donne +2 à un jet de Savoir. Chaque cadeau sert une seule fois.
        </p>
        <Autrement titre="Si le groupe n’a rien appris sur le grand puits au scénario 4">
          <p>
            Yara connaît le puits depuis l’enfance et les y mène tout droit. Mais ils n’ont pas pensé à emporter des
            cordes, et ils se débrouillent avec celle de Yara.
          </p>
          <p>Si le groupe connaissait le puits, il est venu équipé et gagne +2 au jet de descente.</p>
        </Autrement>
        <RuleBox title="Le Bruit dans la ruine" label="Règle">
          <p>
            Posez un dé devant vous. Il compte le Bruit, de 0 à 3. Le Bruit monte de 1 quand on se trompe dans une
            énigme, quand on force une porte ou quand un combat dure plus de deux tours. Une même salle ne le fait
            monter qu’une fois.
          </p>
          <p><strong>Bruit 1.</strong> L’araignée mécanique de la salle du Veilleur se réveille.</p>
          <p><strong>Bruit 2.</strong> Le centurion, l’automate géant de la galerie, se lève.</p>
          <p>
            <strong>Bruit 3.</strong> Un second centurion arrive. On l’entend marcher deux tours avant de le voir.
            Prévenez les joueurs : celui-là, on le fuit.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trente mètres sous la corde bleue">
        <ALire>
          <p>
            Vous montez contre le vent depuis ce matin. Il tombe d’un coup quand vous passez la crête. Devant vous, un
            plateau de pierre grise, sans un arbre. Vos pas sonnent creux, comme sur le plancher d’un grenier.
          </p>
          <p>
            Le puits s’ouvre au milieu. On y ferait descendre un bœuf. Ses parois sont en métal jaune, sans une trace de
            rouille, et des échelons s’enfoncent dans le noir. Un air tiède vous monte au visage, avec une odeur
            d’huile. Tout en bas, quelqu’un fredonne trois notes. Il s’arrête, puis il recommence.
          </p>
        </ALire>
        <p>
          Yara attache une corde bleue à l’anneau du puits pour assurer la descente. Elle vérifie son nœud deux fois.
        </p>
        <p>
          « Moi, je m’arrête là. On avait dit jusqu’au puits. Ou alors vous me payez et je surveille le chemin. S’il
          vient du monde, je coupe la corde et je file me cacher. Si vous la trouvez par terre en revenant, c’est qu’on
          vous attend là-haut. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Payer Yara pour le guet',
              prix: '30 septims ou une bonne arme',
              suite: 'Quand les mercenaires arriveront, elle coupera sa corde, et le groupe la trouvera par terre avant de choisir sa sortie. Il pourra toujours remonter par les échelons.'
            },
            {
              quoi: 'La laisser partir',
              suite: 'Elle rentre chez elle, plutôt soulagée. Prévenez les joueurs : la corde restera pendue, même si dix ennemis les attendent là-haut.'
            },
            {
              quoi: 'Descendre les échelons',
              test: 'Athlétisme DD 10',
              suite: 'Un échelon sur cinq tourne quand on s’y accroche. Le personnage repère les mauvais et prévient les autres.',
              rate: 'il tombe et la corde le retient. 1d6 dégâts, et un objet de son sac disparaît dans le noir.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La chanson de la porte sans poignée">
        <p>En bas, le groupe arrive dans une petite salle ronde. Il fait chaud. Le fredonnement sort des murs.</p>
        <RuleBox title="La porte aux cinq barres" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Au nord, une porte en métal lisse, sans poignée ni serrure. À droite de la
            porte, cinq barres de métal accrochées au mur, de la plus longue à la plus courte, et un petit maillet au
            bout d’une chaîne. Au-dessus des barres, un trou grillagé crache un peu de vapeur.
          </p>
          <p>
            <strong>Ce qu’on entend.</strong> Une note grave, une note aiguë, une note moyenne, puis un silence.
            Jouez-le sur la table : un coup de poing, un verre qui tinte, le plat de la main. Attendez deux respirations
            et recommencez.
          </p>
          <p>
            <strong>La solution.</strong> On rejoue la chanson sur les barres. La plus longue est la plus grave. On
            frappe la plus longue, la plus courte, puis celle du milieu. Ensuite, on ne touche plus à rien pendant deux
            respirations, et la porte glisse dans le mur.
          </p>
          <p>
            <strong>Premier indice.</strong> Trois barres brillent, usées par les coups : la première, la troisième et
            la cinquième. Les deux autres sont ternes.
          </p>
          <p>
            <strong>Deuxième indice.</strong> Un jet de Savoir (Dwemers) DD 10 rappelle que pour ce peuple, un silence
            compte comme une note.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Si on joue une fausse note, ou si on frappe pendant le silence, la grille
            lâche un jet de vapeur. 2 dégâts pour la personne la plus proche, Bruit +1. On attend le silence suivant et
            on recommence au début.
          </p>
        </RuleBox>
        <p>De l’autre côté, la porte a une simple poignée. On pourra toujours ressortir.</p>
        <Choix
          titre="Quand la table s’agace"
          options={[
            {
              quoi: 'Passer par la grille',
              test: 'Crochetage DD 12',
              prix: '1 dégât',
              suite: 'On dévisse la grille et quelqu’un rampe dans le tuyau brûlant, ressort derrière la porte et ouvre aux autres.',
              rate: 'les vis cassent et la vapeur siffle dans toute la salle. Bruit +1.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="L’homme à la veste verte">
        <ALire>
          <p>
            La porte s’ouvre sur un couloir droit. Le sol est fait de grandes dalles, rangée après rangée, jusqu’à une
            lueur au fond. Quelqu’un a tracé des croix à la craie sur certaines.
          </p>
          <p>
            Plus loin, un homme est couché en travers du passage. Il porte une veste verte. Sous lui, le sang a séché
            depuis longtemps.
          </p>
        </ALire>
        <p>Dessinez seize rangées et numérotez-les. La 1 est devant les personnages, la 16 touche la sortie.</p>
        <RuleBox title="Les seize rangées de dalles" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Des croix à la craie sur les rangées 3, 6 et 9. Une bande de cuivre en
            travers du sol, entre la 8 et la 9. Le mort, sur la 11. Montrez bien la bande de cuivre dès le début.
          </p>
          <p>
            <strong>La solution.</strong> On compte « un, deux, trois » en avançant, et la rangée du « trois » est
            toujours piégée. À la bande de cuivre, on recommence à un. Il faut enjamber les rangées 3, 6, 11 et 14. Sur
            la 9, on ne risque rien, malgré sa croix.
          </p>
          <p>
            <strong>Premier indice.</strong> Demandez aux joueurs pourquoi l’homme est mort sur la 11, alors qu’il avait
            marqué une rangée sur trois.
          </p>
          <p>
            <strong>Deuxième indice.</strong> Faites-leur compter les rangées entre la bande de cuivre et le corps. La
            11 est la troisième.
          </p>
          <p>
            <strong>Troisième indice.</strong> Un jet de Perception DD 12 montre que les dalles piégées dépassent d’un
            ongle.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Des lames sortent des murs à hauteur de tibia. 1d8 dégâts, Bruit +1. Le
            piège se remet en place aussitôt.
          </p>
        </RuleBox>
        <p>Avec les quatre bons numéros, on traverse sans lancer un dé, à l’aller comme au retour.</p>
        <Choix
          titre="Passer sans avoir trouvé"
          options={[
            {
              quoi: 'Courir tout droit',
              test: 'Athlétisme DD 14',
              suite: 'Le personnage passe entre deux coups de lame.',
              rate: 'les lames l’attrapent et il recule jusqu’à l’entrée. 1d8 dégâts, Bruit +1.'
            },
            {
              quoi: 'Ouvrir la trappe du mur de droite',
              test: 'Crochetage DD 12',
              suite: 'Elle se trouve à côté de la rangée 1. Derrière, un levier bloque les lames ou les relance. Il servira peut-être au scénario 7.',
              rate: 'le levier reste coincé et grince très fort. Bruit +1.'
            }
          ]}
        />

        <BookHeading>Les croix du premier berger</BookHeading>
        <p>
          L’homme à la veste verte est le premier des trois bergers. Il avançait en tapant les dalles du bout de son
          bâton. La 3 et la 6 ont bougé, alors il a tracé une croix toutes les trois rangées pour prévenir ses copains.
          Il n’a pas fait attention à la bande de cuivre.
        </p>
        <p>
          On peut s’agenouiller près de lui sans danger. Il a une trentaine d’années et des mains de berger. Sa veste
          est un peu trop grande. Décrivez-la bien : quelqu’un, dehors, demandera aux personnages s’ils l’ont vue.
        </p>
      </BookSection>

      <BookSection title="Trois portes autour d’un tambour">
        <p>
          Le couloir débouche dans une salle ronde. Les machines bourdonnent si fort qu’on le sent dans les dents. Le
          bruit gonfle, gonfle encore, puis il retombe presque à rien et repart. Chaque vague dure une dizaine de
          secondes.
        </p>
        <RuleBox title="Le pupitre du carrefour" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Trois portes rondes, fermées par des lamelles comme la pupille d’un œil. Un
            point est gravé près de celle de gauche, un cercle plein près de celle d’en face, un cercle vide près de
            celle de droite. Au centre, un pupitre avec un tambour de métal.
          </p>
          <p>
            Sur le rebord du pupitre, on a gravé une vague. Le point est sur la pente qui monte, le cercle plein tout en
            haut, le cercle vide tout en bas.
          </p>
          <p>
            <strong>La solution.</strong> La vague dessine le bourdonnement. On frappe le tambour une seule fois, au
            moment indiqué par la marque de la porte.
          </p>
          <p><strong>Le point, à gauche.</strong> On frappe pendant que le son monte.</p>
          <p><strong>Le cercle plein, en face.</strong> On frappe quand le son est au plus fort.</p>
          <p><strong>Le cercle vide, à droite.</strong> On frappe quand le son est au plus bas.</p>
          <p>
            <strong>L’indice.</strong> Levez et baissez lentement la main pour montrer le son, et suivez la vague du
            doigt au même rythme. Un joueur tape sur la table quand il se sent prêt. Soyez gentil sur le moment exact.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> Si on frappe pendant que le son redescend, ou plusieurs fois de suite, le
            pupitre claque. Rien ne s’ouvre, Bruit +1. Si on frappe au moment d’une autre marque, on ouvre la porte de
            cette marque, tout simplement.
          </p>
        </RuleBox>
        <p>
          Une seule porte reste ouverte à la fois. Quand on en ouvre une autre, la première se referme. Si le groupe se
          sépare, prévenez-le : la porte de droite ne s’ouvre pas de l’intérieur.
        </p>
        <Choix
          titre="Où aller"
          options={[
            {
              quoi: 'À gauche, dans le boyau',
              suite: 'Il faut ramper, et une armure lourde n’y passe pas. Le boyau contourne la salle des trois cubes et débouche sur la passerelle, dans la galerie des géants. À l’intérieur, un levier rouvre la porte.'
            },
            {
              quoi: 'En face, vers la Garde',
              suite: 'C’est la route normale. Elle passe par la salle des trois cubes.'
            },
            {
              quoi: 'À droite, chez le Veilleur',
              suite: 'C’est un cul-de-sac. Mais quand le bourdonnement baisse, on entend quelqu’un taper sur un tuyau derrière la porte.'
            },
            {
              quoi: 'Écarter les lamelles de force',
              test: 'Athlétisme DD 14',
              prix: 'Bruit +1',
              suite: 'La porte cède et ne se refermera plus. Les mercenaires pourront y passer aussi.',
              rate: 'les lamelles se resserrent d’un coup. 1d6 dégâts, et la porte reste fermée.'
            },
            {
              quoi: 'Fouiller les murs',
              prix: '1 heure',
              suite: 'Dans le mur sud, juste à gauche du couloir d’arrivée, une plaque pivote. Un escalier (11) monte jusqu’à la grande porte de la falaise (12), fermée par deux verrous qu’on tire à la main.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Dix jours sous l’établi">
        <p>
          La porte de droite s’ouvre sur l’atelier d’un réparateur. Un tabouret est renversé. Sur l’établi du fond, une
          pince serre encore une vis. Il n’y a plus personne pour la tenir.
        </p>
        <p>
          Son automate est resté. C’est une araignée de métal, grosse comme un chien, tassée dans le coin à gauche de
          l’entrée. On l’appelle le Veilleur. Tant que le Bruit est à 0, elle dort. À partir de 1, elle attaque les gens
          debout. Elle laisse tranquilles les gens à quatre pattes, qu’elle prend pour d’autres machines.
        </p>
        <p>Un homme est caché sous l’établi. Il agite les mains vers le sol : baissez-vous, baissez-vous !</p>
        <Choix
          options={[
            {
              quoi: 'Ramper jusqu’à lui',
              suite: 'Aucun jet. L’araignée tourne la tête, écoute, et se désintéresse d’eux.'
            },
            {
              quoi: 'Combattre l’araignée',
              suite: 'Si le combat dure plus de deux tours, le vacarme fait monter le Bruit de 1. On trouve dans sa carcasse une fiole d’huile, +2 à un jet sur un mécanisme.'
            }
          ]}
        />
        <p>
          L’homme est le troisième berger. Il s’appelle Tamsin si vous jouez du côté de Haltevoie, Iddar du côté de
          Sentinelle. Il voulait s’acheter des bêtes avec l’argent du Thalmor. Pendant qu’il fouillait ici, son ami a
          ouvert la porte d’en face, et la sienne s’est refermée. Depuis dix jours, il lèche l’eau qui perle sur les
          tuyaux.
        </p>
        <p>
          « Vous êtes avec les elfes ? » Quand on lui dit non, il se met à pleurer et il s’excuse. « Celui à la veste
          verte, je sais qu’il est mort, j’étais derrière lui. Mais l’autre ? Il est parti par la porte d’en face. Je
          l’ai appelé longtemps. Vous l’avez vu ? » Il regarde les sacs. « Vous n’auriez pas du pain ? »
        </p>
        <p>
          Il connaît la sortie cachée. « Il y a une plaque qui tourne dans la salle ronde, près du couloir. J’étais
          monté jusqu’en haut, il n’y a que deux verrous. J’aurais dû sortir tout de suite. Mais on n’était payés qu’à
          la fin, alors je suis redescendu. »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener',
              suite: 'Il tient à peine debout et quelqu’un doit le soutenir. Il pourra témoigner contre le Thalmor au scénario 7.'
            },
            {
              quoi: 'Le laisser avec de l’eau et une promesse',
              suite: 'Il accepte et demande à chacun son nom. Sa porte se refermera dès qu’on en ouvrira une autre. Pour le retrouver au retour, il suffira de frapper le tambour quand le son est au plus bas.'
            },
            {
              quoi: 'Recopier l’alphabet de l’établi',
              suite: 'Un apprenti y a gravé des mots, chacun avec son dessin. On apprend à lire « pousse », « porte » et « retient ». Ces mots serviront devant la porte aux trois cubes.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le secret des trois cubes">
        <p>
          La porte d’en face mène à la Garde, une grande salle carrée. Au fond, une porte fermée est percée de trois
          trous. Le deuxième berger est mort juste devant celui du milieu. Il a sur la poitrine une brûlure carrée,
          large comme une tête.
        </p>
        <RuleBox title="La porte aux trois cubes" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Trois cubes de métal sur trois socles. Au nord, une grande porte sans
            poignée, avec trois trous carrés à hauteur de poitrine et un mot dwemer sous chaque trou.
          </p>
          <p>
            <strong>Quand on touche les cubes.</strong> Ils se ressemblent, mais le premier est lourd comme un homme. Le
            deuxième est un aimant et attire les lames. Le troisième souffle de la vapeur brûlante.
          </p>
          <p>
            <strong>Les trois mots.</strong> De gauche à droite : « pousse », « porte » et « retient ». On les lit avec
            l’alphabet du Veilleur ou un jet de Savoir (Dwemers) DD 12. Précisez que « porte » veut dire « soutient »,
            comme on porte un sac.
          </p>
          <p>
            <strong>La solution.</strong> On met chaque cube dans le trou dont le mot dit ce qu’il fait. À gauche, le
            cube à vapeur, qui pousse. Au milieu, le cube lourd, qui appuie sur un pilier et soutient la porte. À
            droite, l’aimant, qui retient le métal.
          </p>
          <p>On entend un déclic à chaque bonne place, puis la porte se lève et reste ouverte.</p>
          <p>
            <strong>Premier indice.</strong> Il suffit de regarder dans les trous. À gauche, un bout de tuyau. Au
            milieu, le haut d’un pilier. À droite, de la limaille de fer.
          </p>
          <p>
            <strong>Deuxième indice.</strong> Le berger a mis le cube à vapeur dans le trou du milieu et il a été brûlé.
            Ce n’était pas le bon trou.
          </p>
          <p>
            <strong>En cas d’erreur.</strong> La porte recrache le cube. 1d6 dégâts pour la personne en face, Bruit +1.
            Un bras mécanique ramasse le cube et le repose sur son socle.
          </p>
        </RuleBox>
        <p>
          Demandez aux joueurs comment ils transportent les cubes. Le cube à vapeur brûle les mains, 2 dégâts, sauf si
          on le tient avec un tissu mouillé. Il faut être deux pour porter le cube lourd. L’aimant attire l’arme du
          porteur et ne la lâche plus.
        </p>
        <Choix
          titre="Passer sans avoir trouvé"
          options={[
            {
              quoi: 'Soulever la porte avec une barre',
              test: 'Athlétisme DD 15',
              prix: 'Bruit +1',
              suite: 'Elle monte juste assez pour qu’on se glisse dessous, et on la cale.',
              rate: 'la barre plie et la porte retombe. Il faudra trouver autre chose.'
            },
            {
              quoi: 'Revenir au carrefour',
              suite: 'Le boyau, derrière la porte de gauche, contourne la salle.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le géant endormi">
        <p>Regardez le Bruit avant de parler, il vous dit qui dort encore.</p>
        <p>
          La galerie est toute en longueur. Il faut deux tours pour la traverser en courant. Six niches sont creusées
          dans les murs. Dans la première à gauche se tient un centurion, un guerrier de métal haut comme deux hommes.
          Trois longs tuyaux le relient au mur et lui envoient sa vapeur.
        </p>
        <p>
          Ceux qui viennent de la Garde entrent par le sol. Ceux du boyau arrivent quatre mètres plus haut, sur une
          passerelle qui longe le mur de gauche. Au milieu de la salle, un lourd portail pend au plafond. Sa chaîne est
          accrochée au mur de droite, juste après le portail.
        </p>
        <p>
          Au fond, la porte de l’atelier est toute petite, un mètre cinquante de haut. Une échelle descend de la
          passerelle juste à côté. Dites-le tout de suite aux joueurs : la porte s’ouvre toute seule et le centurion est
          trop grand pour y passer.
        </p>

        <BookHeading>À pas de loup devant la niche</BookHeading>
        <p>À Bruit 0 ou 1, le centurion dort. Si quelqu’un court ou allume une lumière vive, il se réveille.</p>
        <Choix
          options={[
            {
              quoi: 'Passer tout doucement',
              test: 'Furtivité DD 13, tout le groupe',
              suite: 'Il suffit que la moitié du groupe réussisse. La tête du géant pivote sur leur passage, puis revient à sa place. Il faudra refaire ce jet au retour.',
              rate: 'il descend de sa niche. Ceux qui ont réussi leur propre jet agissent avant lui.'
            }
          ]}
        />

        <BookHeading>Quand le géant se lève</BookHeading>
        <p>
          On peut le battre, mais il est très solide. Mieux vaut l’occuper et filer vers la petite porte. Sur la
          passerelle, sa main n’attrape que les gens qui s’arrêtent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Couper un tuyau',
              test: 'Crochetage ou Athlétisme DD 13',
              suite: 'Son bras retombe et il perd son prochain tour. Comme il y a trois tuyaux, on peut l’arrêter trois fois.',
              rate: 'le tuyau résiste. Si le jet est raté de moins de 5 points, il cède quand même, mais la vapeur inflige 1d6 dégâts.'
            },
            {
              quoi: 'Lui lâcher le portail dessus',
              prix: 'Le chemin du retour',
              suite: 'Un personnage attire le géant depuis le sud, un autre décroche la chaîne quand il passe dessous. 2d6 dégâts, et il reste coincé deux tours. Mais le portail coupe la salle en deux. Au retour, il faudra passer par la passerelle et le boyau.'
            },
            {
              quoi: 'Courir vers la petite porte',
              suite: 'Deux tours au sol ou sur la passerelle. Une fois la porte passée, plus rien ne peut les suivre.'
            }
          ]}
        />
        <Autrement titre="Quand le Bruit atteint 3">
          <p>
            Des pas lourds résonnent dans un tunnel, au fond à droite. Le groupe a deux tours pour franchir la petite
            porte. Le portail et les tuyaux ne peuvent rien contre ce second géant.
          </p>
          <p>
            Si le Bruit atteint 3 avant la galerie, les deux géants sont déjà debout et on les entend depuis la Garde.
            Mieux vaut prendre le boyau. Un personnage court alors sur la passerelle sans jamais s’arrêter et attire les
            géants vers le sud, pendant que les autres descendent l’échelle.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Un navire pour la lune rouge">
        <ALire>
          <p>
            Vous passez la porte pliés en deux. De l’autre côté, vous vous redressez, et vous levez la tête. La salle
            est immense. Un navire de métal est posé sur des tréteaux, sans mât et sans voile.
          </p>
          <p>
            Au-dessus, trois sphères tournent lentement au bout de bras de cuivre. Contre le mur du fond, un petit
            cristal bleu s’allume et s’éteint. Vous reconnaissez le rythme. Ce sont les trois notes que vous entendez
            depuis le puits.
          </p>
        </ALire>
        <p>Aucune machine n’entre ici. Dix minutes de pause rendent 1d6 de Santé et 2 de Magie.</p>
        <p>
          Au pied de la coque, un pupitre tient une tablette de métal dans un cadre fermé. Elle porte les plans du
          navire et la route de Masser. À côté, il y a un journal ouvert, aux pages de métal. Celui-là, on peut le
          prendre tout de suite.
        </p>
        <p>
          Les dessins du journal se comprennent sans savoir lire. On y voit deux ronds l’un devant l’autre au-dessus
          d’un navire, un petit cristal dans une serrure et un énorme cristal au cœur de la coque.
        </p>
        <p>
          Si un personnage connaît les Dwemers, ou si le groupe a la notice de Celinne ou le relevé de Nahla, on peut
          aussi lire trois phrases, sans jet.
        </p>
        <p>« Départ quand les deux lunes n’en font qu’une. »</p>
        <p>« Le petit cristal est la clé de la vieille machine, là-haut. »</p>
        <p>« Pour soulever la coque, il faut une pierre beaucoup plus grosse, le cœur. »</p>
        <Choix
          titre="Regarder le navire de près"
          options={[
            {
              quoi: 'Étudier la coque et les plans',
              test: 'Savoir (Dwemers ou étoiles) DD 13',
              suite: 'Il manque deux cristaux au navire, un petit pour la clé et un énorme pour le cœur. Cette découverte donnera +2 pour convaincre un savant au scénario 8.',
              rate: 'le personnage emporte les bonnes pages mais les comprend de travers. Un savant devra le corriger.'
            }
          ]}
        />

        <BookHeading>Le ciel de Yara en miniature</BookHeading>
        <RuleBox title="Les trois sphères de cuivre" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> La grosse sphère du centre est Nirn, le monde où l’on vit. Deux lunes
            tournent autour, chacune sur son rail. La petite, Secunda, est sur le rail le plus proche. La grande,
            Masser, est sur le plus éloigné. On les pousse à la main en montant sur les tréteaux. Dites aux joueurs
            quelle lune est laquelle.
          </p>
          <p>
            <strong>La solution.</strong> On refait le ciel du bivouac, la petite lune devant la grande. On pousse
            Masser vers la droite du pupitre, jusqu’à la butée de son rail, puis Secunda du même côté, jusqu’à la butée
            du sien. Secunda se trouve alors entre Nirn et Masser, sur la même ligne.
          </p>
          <p>
            Le cadre s’ouvre et libère la tablette. Une aiguille de cuivre s’arrête sur un point de Masser, là où le
            navire devait se poser.
          </p>
          <p>
            <strong>Premier indice.</strong> Relisez la phrase du journal sur les deux lunes qui n’en font qu’une, puis
            montrez votre dessin du bivouac.
          </p>
          <p>
            <strong>Deuxième indice.</strong> Il y a une butée usée sur chaque rail, et les deux sont du même côté. Un
            personnage khajiit, dont le peuple vit au rythme des lunes, comprend tout de suite.
          </p>
          <p><strong>En cas d’erreur.</strong> Il ne se passe rien. On peut essayer toute la nuit.</p>
        </RuleBox>
        <Choix
          titre="Passer sans avoir trouvé"
          options={[
            {
              quoi: 'Forcer le cadre',
              test: 'Crochetage DD 14',
              suite: 'La tablette sort entière.',
              rate: 'la tablette vient, mais un coin casse et reste dans le cadre. La route de Masser était gravée dessus. Il faudra la compléter aux scénarios 10 et 11.'
            }
          ]}
        />

        <BookHeading>Le petit cristal bleu dans son berceau</BookHeading>
        <p>
          Il reste le petit cristal bleu, un fragment d’éthérium. Il n’est pas plus gros qu’un pouce, il est froid et il
          vibre. C’est lui qui fait marcher toute la ruine. Dites-le avant que quelqu’un tende la main, et conseillez de
          libérer d’abord la tablette.
        </p>
        <Choix
          titre="Que faire du cristal"
          options={[
            {
              quoi: 'Endormir la ruine d’abord',
              suite: 'Il faut résoudre l’énigme de la berceuse, plus bas. Le groupe prend ensuite le cristal sans danger, mais les pièges s’arrêtent pour toujours. Ils auraient pu servir contre les mercenaires.'
            },
            {
              quoi: 'L’arracher et courir',
              prix: 'Bruit 3 tout de suite',
              suite: 'Les deux géants se réveillent et la fuite commence. Les pièges marcheront encore jusqu’à l’aube.'
            },
            {
              quoi: 'Le laisser à sa place',
              suite: 'Les mercenaires viendront le chercher, et il faudra le leur reprendre au scénario 7.'
            }
          ]}
        />

        <BookHeading>Une berceuse pour éteindre les machines</BookHeading>
        <RuleBox title="La chanson à l’envers" label="Énigme">
          <p>
            <strong>Ce qu’on voit.</strong> Cinq petites barres sur le berceau, comme à l’entrée. Dans le journal, une
            page montre deux chansons. La première est celle de la porte : longue, courte, milieu. Dessous, la même à
            l’envers.
          </p>
          <p>
            <strong>La solution.</strong> On joue la deuxième. On frappe la barre du milieu, puis la plus courte, puis
            la plus longue, et on attend deux respirations.
          </p>
          <p>
            <strong>L’indice.</strong> La première chanson met la porte en marche. Demandez aux joueurs ce que fait la
            même chanson à l’envers.
          </p>
          <p><strong>En cas d’erreur.</strong> Un jet de vapeur, 2 dégâts, Bruit +1. On peut recommencer.</p>
        </RuleBox>
        <p>
          Le fredonnement s’arrête. L’araignée et les géants se figent, les lames ne bougent plus, toutes les portes
          s’ouvrent. Pour la première fois depuis des milliers d’années, il n’y a plus un bruit sous la montagne.
        </p>
        <Autrement titre="Si le groupe veut dormir dans la ruine éteinte">
          <p>
            S’il lui reste au moins 1 point d’Avance, il peut passer la nuit ici sans danger, mais il perd 1 point. Les
            mercenaires arrivent le soir et campent sur le chemin, sans oser descendre. Recomptez-les avec la nouvelle
            Avance. Le scénario 7 commence alors au matin.
          </p>
          <p>Si l’Avance est à 0 ou moins, des guetteurs sont déjà en haut et personne ne peut dormir.</p>
        </Autrement>

        <BookHeading>Une course sur la passerelle</BookHeading>
        <p>
          Dès que quelqu’un arrache le cristal, les murs se mettent à trembler. Dans la galerie, les deux centurions
          sont debout. L’un d’eux se plante devant la petite porte et passe le bras dedans jusqu’à l’épaule.
        </p>
        <p>
          Montrez l’autre issue aux joueurs. Dans l’atelier, au-dessus de la porte, des échelons montent à une trappe
          qui donne sur la passerelle. On y court deux tours vers le sud, pendant que de grandes mains de métal se
          referment sur la rambarde. Tant qu’on avance, on ne risque rien. Le premier qui s’arrête se fait attaquer.
        </p>
        <p>
          Au bout, on plonge dans le boyau, et il faut abandonner les armures lourdes. Au carrefour, le choc a ouvert
          les trois portes et les a bloquées. L’araignée est réveillée et les lames du couloir marchent toujours. Il
          faut encore enjamber les rangées 3, 6, 11 et 14.
        </p>

        <BookHeading>Un trésor laissé à sa place</BookHeading>
        <p>
          Si le groupe laisse le cristal, il repart avec la tablette et le journal, et la ruine continue de fredonner.
          Si un géant est debout dans la galerie, la trappe au-dessus de la petite porte ramène à la passerelle, puis au
          boyau.
        </p>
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
            note: 'Armure 1. Ne quitte pas la salle du Veilleur.'
          },
          {
            nom: 'Centurion dwemer',
            nombre: '1, un second à Bruit 3',
            sante: 36,
            garde: 13,
            attaque: 16,
            degats: '2d6',
            note: 'Armure 2. Perd un tour à chaque tuyau coupé. Ne quitte pas la galerie.'
          }
        ]}
      />

      <BookSection title="Retour vers la lumière">
        <p>
          Le groupe est revenu au carrefour. S’il a laissé le troisième berger sous son établi, il peut aller le
          chercher. Il faut ensuite choisir une sortie. Relisez l’Avance pour compter les mercenaires. Ils surveillent
          le chemin qui part du puits.
        </p>
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Remonter par le puits',
              suite: 'Parlez-leur de la corde bleue. Si Yara fait le guet, la corde est par terre et du monde attend là-haut. Si personne n’a payé Yara, la corde pend toujours, et cela ne prouve rien.'
            },
            {
              quoi: 'Prendre l’escalier caché',
              suite: 'Le survivant montre la plaque, ou on la cherche pendant une heure. On sort en haut de la falaise, là où personne ne surveille.'
            },
            {
              quoi: 'Attendre les mercenaires en bas',
              suite: 'C’est un bon plan si la ruine marche encore. Le levier du couloir peut relancer les lames au bon moment.'
            }
          ]}
        />

        <BookHeading>Le berger au bord du plateau</BookHeading>
        <ALire>
          <p>
            L’air froid vous prend au visage et vos yeux pleurent. Après toutes ces heures sous terre, le ciel paraît
            trop grand. Le plateau est vide. Le vent fait rouler des cailloux.
          </p>
          <p>
            L’un d’eux tombe tout près de vous. Un homme en bonnet de laine est couché derrière un rocher. Il vous fait
            signe de vous baisser, puis il compte vos silhouettes et les recompte. Son regard reste sur l’ouverture, au
            cas où quelqu’un sortirait derrière vous.
          </p>
        </ALire>
        <p>
          C’est un berger du col voisin, comme les trois autres. Il a grimpé par une paroi que lui seul connaît. Il a
          une question à poser, mais il a du mal à la sortir. Si le groupe est resté sous terre, il la pose tout bas,
          penché au-dessus du puits.
        </p>
        <p>
          « Ils étaient trois à descendre. Il y en avait un avec une veste verte. C’est moi qui la lui ai prêtée. » Il
          s’essuie le nez. « C’est mon frère. Vous l’avez vu ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui dire la vérité',
              suite: 'Il baisse la tête et reste un moment sans parler. Il demande si son frère a souffert, puis il remercie. « Il y a des gens armés, là où le chemin se resserre. Je crois que c’est vous qu’ils attendent. » Au scénario 7, le jet de Perception pour voir l’embuscade passe de 15 à 12, et il les aidera une fois depuis les hauteurs.'
            },
            {
              quoi: 'Mentir ou se taire',
              suite: 'Il le voit sur leurs visages. Son regard glisse vers le chemin, à l’ouest, et il s’en va dans les rochers sans rien expliquer. Il fera tout pour gêner leur fuite au scénario 7.'
            }
          ]}
        />
        <p>
          Si le survivant est là, il raconte tout et le mensonge ne tient pas. Les deux hommes se serrent longtemps dans
          les bras. Il est trop faible pour la paroi et reste avec le groupe jusqu’à la vallée.
        </p>
        <Autrement titre="Si le survivant est resté en bas">
          <p>
            Si le groupe dit au berger où il se trouve, les gens du col iront le chercher. Sinon, le survivant mourra de
            faim sous son établi.
          </p>
        </Autrement>
        <Autrement titre="Si un berger est mort au col par la faute du groupe">
          <p>
            Depuis le scénario 5, les gens du col leur en veulent. Aucun berger ne les attend dehors et personne ne les
            prévient de l’embuscade. S’ils laissent le survivant en bas, personne ne viendra le chercher.
          </p>
        </Autrement>

        <BookHeading>Un butin que le Thalmor convoite</BookHeading>
        <p>
          Avant de partir, le survivant demande à voir ce qu’ils ont remonté. Il tient la tablette, ou le journal, du
          bout des doigts, comme s’il allait le casser.
        </p>
        <p>
          Laissez les joueurs lui expliquer les dessins. « Alors ils voulaient aller sur la lune. Et les elfes aussi. »
          Il réfléchit. « On était trois, et ils nous ont fait descendre pour voir. » Il rend le tout. « Ils ne vont pas
          vous laisser rentrer avec ça. »
        </p>
        <p>
          Si le survivant n’est pas là, c’est le berger au bonnet qui montre leur sac du menton. « C’est pour ça que mon
          frère est mort ? Qu’est-ce qu’il y a dessus ? »
        </p>
        <p>
          Vérifiez que tout le monde a retenu trois choses. Le Thalmor veut aller sur Masser. Le petit cristal est la
          clé d’une machine qui dort là-haut. Pour faire voler un navire, il faudrait une pierre bien plus grosse.
        </p>
        <p>
          Il faut maintenant rapporter tout cela à leur contact, en ville. S’ils sont dehors, les personnages font leurs
          premiers pas vers la vallée. S’ils sont restés en bas, ils soufflent leurs lampes et attendent dans le noir.
          Le scénario 7 reprend ici.
        </p>
      </BookSection>

      <BookSection title="Ce que la montagne a rendu">
        <p>
          Cochez ce qui s’est passé à votre table et notez l’Avance qui reste. Chaque personnage gagne aussi +1 dans une
          compétence qu’il a utilisée ce soir.
        </p>
        <p>
          Le groupe a toujours le journal. Même après la pire des fuites, quelqu’un le retrouve au fond de son sac. Il
          servira à l’acte III.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a la tablette entière.', change: 'Il a les plans du navire et la route de Masser. Les mercenaires sont payés pour la lui prendre.', quand: 'Scénarios 7 à 10' },
            { fait: 'La tablette a perdu un coin.', change: 'La route est incomplète. Le savant aura plus de mal à la calculer, et une carte du ciel la complétera.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a éteint la ruine et pris le fragment.', change: 'Il a la clé de la machine lunaire. Les pièges ne serviront plus contre personne.', quand: 'Scénario 7' },
            { fait: 'Le groupe a arraché le fragment.', change: 'Il a la clé de la machine lunaire. Les pièges marchent jusqu’à l’aube, et le levier du couloir peut relancer les lames.', quand: 'Scénario 7' },
            { fait: 'Le groupe a laissé le fragment.', change: 'Les mercenaires descendent le chercher. Il faudra le leur reprendre.', quand: 'Scénario 7' },
            { fait: 'Une porte du carrefour a été forcée.', change: 'Elle ne se referme plus, et les mercenaires y passeront sans effort.', quand: 'Scénario 7' },
            { fait: 'Yara a été payée.', change: 'Sa corde coupée prévient le groupe. Si l’Avance était à 0 ou moins à l’arrivée au puits, les mercenaires ont attrapé Yara. Sinon, elle s’est cachée en haut de l’éboulis.', quand: 'Scénario 7' },
            { fait: 'Le survivant, Tamsin ou Iddar, est sorti avec le groupe.', change: 'Il raconte au capitaine des mercenaires ce que le Thalmor fait des gens qu’il paie. +2 pour le convaincre.', quand: 'Scénario 7' },
            { fait: 'Le groupe a dit la vérité au berger.', change: 'Il a signalé les hommes armés et il suit le groupe par les hauteurs pour l’aider. Si les personnages avaient promis à la meneuse du col de chercher les trois bergers, c’est chose faite.', quand: 'Scénario 7' },
            { fait: 'Le groupe a menti au berger, ou un des siens est mort au col.', change: 'Des pierres tomberont sur les personnages s’ils fuient par la pente d’éboulis.', quand: 'Scénario 7' },
            { fait: 'Un personnage a compris les plans de la coque.', change: '+2 pour convaincre un savant d’aider le groupe.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
