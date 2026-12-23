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

export const metadata: Metadata = { title: 'La Nuit où Brisegrès brûla' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/prison-escape">
      <BookSection title="L’essentiel">
        <p>
          Ça commence dans le noir, au fond d’une prison de montagne. Les personnages s’endorment quand des soldats hauts-elfes attaquent le fort et tuent tout le monde. Les murs tremblent, le feu prend, et les grilles des cellules commencent à lâcher. C’est le moment de s’enfuir.
        </p>
        <p>
          Le fort va s’écrouler et les joueurs le savent. En chemin, ils vont pourtant avoir de bonnes raisons de s’arrêter : reprendre leurs affaires, sauver un soldat coincé sous une poutre, voler des papiers que tout le monde cherche. Ils n’auront pas le temps de tout faire. Tout le plaisir de la soirée est là.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Cette prison s’appelle Fort Brisegrès. Elle garde un col entre deux provinces, Cyrodiil et Lenclume, mais plus personne ne passe par là. L’Empire y envoie ses mauvais soldats et les prisonniers dont il ne sait pas quoi faire.
        </p>
        <p>
          Il y a aussi caché un homme. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand. Un jour, il s’est aperçu que les Hauts-Elfes achetaient, très cher et en secret, des morceaux de machines vieilles de plusieurs milliers d’années. Il a trouvé ça louche. Il a volé trois feuilles qui le prouvaient et il les a apportées à l’Empire, en pensant bien faire.
        </p>
        <p>
          L’Empire a signé la paix avec les Hauts-Elfes et il a très peur que la guerre recommence. Il a donc préféré ne rien savoir. Il a enfermé Ammar au fort et rangé ses trois feuilles dans un étui en cuir. Dans la suite, on appelle cet étui « le dossier ».
        </p>
        <p>
          Les Hauts-Elfes ont fini par apprendre où il était. Ils sont gouvernés par un parti, le Thalmor, qui n’aime pas laisser de traces. Il envoie cette nuit <Pnj slug="justiciar-larethil">Larethil</Pnj>, une de ses justicières, avec une douzaine de soldats. Ils doivent reprendre Ammar et le dossier, puis tuer tous ceux qui les ont vus. Les personnages en font partie.
        </p>
        <p>
          Gardez une dernière chose pour vous. Avec ces vieux morceaux de machines, le Thalmor reconstruit un géant de métal, le Numidium, capable d’écraser une ville en marchant dessus. Les joueurs l’apprendront beaucoup plus tard.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Demandez à chaque joueur pourquoi son personnage est en prison, et s’il l’a mérité. Demandez-lui aussi quel objet on lui a pris en arrivant. Notez bien la réponse : cet objet est rangé à l’étage, et son personnage pourra aller le chercher.
        </p>
        <p>
          Installez ensuite tout le monde dans les cellules, seul ou à deux. Les personnages n’ont pas d’arme. S’ils doivent se battre, une chaîne ou un barreau arraché fait l’affaire et inflige 1d6 dégâts. Ils ont aussi les poignets attachés par des fers. Tant qu’ils ne les ont pas enlevés, ils ont -2 à leurs jets d’Athlétisme.
        </p>
        <RuleBox title="Le temps qui reste avant que le fort s’écroule" label="Règle">
          <p>
            Dessinez un cercle sur une feuille, coupez-le en six parts comme un gâteau et posez-le au milieu de la table. C’est l’horloge du fort. Chaque fois que le groupe perd du temps, vous coloriez une part. On dit qu’il perd un cran.
          </p>
          <p>
            Dites toujours aux joueurs ce qu’une action va leur coûter avant qu’ils décident. C’est ce qui rend le choix difficile.
          </p>
          <p>
            Quand un jet est raté de 5 points ou plus, le groupe perd aussi un cran, sauf si le choix vous dit déjà combien on en perd. Quand il est raté de moins que ça, le personnage y arrive quand même, mais vous lui ajoutez un petit ennui. Pendant un combat, l’horloge ne bouge pas.
          </p>
          <p>
            Voici ce qui arrive quand elle se remplit.
          </p>
          <p>
            <strong>À 2 crans,</strong> la fumée envahit les couloirs. Tout le monde a -2 en Perception.
          </p>
          <p>
            <strong>À 4 crans,</strong> la tour sud s’écroule, et le bureau du capitaine avec elle. Si personne n’a pris le dossier, un espion du Thalmor vient de s’enfuir avec.
          </p>
          <p>
            <strong>À 5 crans,</strong> Larethil quitte le fort en emmenant Ammar.
          </p>
          <p>
            <strong>À 6 crans,</strong> l’égout s’effondre et on ne peut plus sortir par là. Des pierres tombent partout. Chaque personnage reçoit 1d6 dégâts, sauf s’il réussit un jet d’Athlétisme DD 12.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Réveil dans les cachots">
        <p>Quand tout le monde est prêt, lisez ce texte.</p>
        <ALire>
          <p>
            Il fait noir et vous avez froid. Au fond du couloir, une seule torche brûle encore. Elle éclaire juste assez pour que vous voyiez les mains de votre voisin d’en face, posées sur sa grille.
          </p>
          <p>
            La flamme se couche. Il n’y a pourtant pas de vent. Puis le sol se soulève d’un doigt, comme si le fort prenait une grande inspiration, et de la poussière vous tombe dans les yeux. En haut, les gardes hurlent. D’autres voix leur répondent, si calmes qu’on dirait qu’elles chantent. C’est de l’elfique.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          En face, une grille se décroche et tombe dans le couloir. Une femme-chat maigre et grise sort de sa cellule en marchant dessus. C’est <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière. Elle est de la race des Khajiits, et elle ne dit jamais « je ». Elle dit « S’rifa ».
        </p>
        <p>
          La voilà libre, mais elle entend qu’on se bat en haut, et elle n’a aucune envie de monter toute seule. Elle s’approche de la cellule des personnages et sort une épingle de sa fourrure.
        </p>
        <p>
          « S’rifa peut vous ouvrir. Mais vous l’emmenez avec vous, et vous passez devant. »
        </p>
        <p>
          C’est une bonne affaire. Elle connaît le fort mieux que les gardes. Il y a un vieux passage secret dans l’épaisseur des murs, et elle s’en servait pour monter sa marchandise à l’étage. Ce soir, elle ne veut pas y aller : elle a entendu quelqu’un marcher dedans.
        </p>
        <Choix
          options={[
            {
              quoi: 'Accepter son marché',
              suite: 'S’rifa ouvre la grille sans jet. Pour les fers, il lui faudrait dix minutes par personne, et elle refuse d’attendre ici. Elle accompagne le groupe dans le fort et répond à ses questions sur le fort. Juste avant la cour, elle disparaît. Les personnages la retrouveront dehors.'
            },
            {
              quoi: 'Se débrouiller sans elle',
              test: 'Athlétisme ou Crochetage DD 10',
              suite: 'On peut forcer la grille ou crocheter la serrure. S’rifa hausse les épaules et s’en va toute seule.',
              rate: 'la grille tombe avec un bruit énorme. Un garde descend voir, l’épée à la main, et le groupe perd 1 cran. Il est tout seul, on peut se battre ou l’embobiner.'
            },
            {
              quoi: 'Libérer aussi les quatre autres prisonniers',
              prix: '1 cran',
              suite: 'Ils s’enfuient dans tous les sens et les soldats leur courent après. Pendant ce temps, on fait moins attention au groupe, qui gagne +2 à son prochain jet de Furtivité.'
            }
          ]}
        />
        <p>
          Si les joueurs libèrent les quatre autres, décrivez-leur l’un d’eux, un grand gaillard à l’oreille abîmée. Plus tard dans la nuit, au scénario 2, un de ses amis leur demandera s’ils l’ont vu.
        </p>
        <RuleBox title="S’rifa a une copie de la carte" label="Pour le MJ">
          <p>
            Une des trois feuilles d’Ammar est une carte. Il y a trois semaines, S’rifa n’était pas encore prisonnière. Elle se promenait la nuit dans le fort, là où elle n’avait rien à faire, et elle est tombée sur le dossier. Elle a vu une carte, elle a pensé à un trésor, et elle l’a recopiée en vitesse. La copie est cousue dans sa veste.
          </p>
          <p>
            Ce soir, elle n’en dit rien à personne. Retenez-le quand même : si les joueurs n’arrivent pas à prendre le dossier, cette copie leur permettra de continuer l’aventure.
          </p>
        </RuleBox>
        <Autrement titre="Si le groupe part sans S’rifa">
          <p>
            Elle se débrouille, mais elle n’oubliera pas qu’on l’a plantée là. Au scénario 3, elle sera passée au village avant eux, et elle n’aura pas eu envie de les attendre.
          </p>
        </Autrement>

        <BookHeading>Le gardien descend se cacher</BookHeading>
        <p>
          On entend des pas dans l’escalier. C’est <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, un gros homme essoufflé qui serre ses clés contre lui. Il ne vient pas surveiller les prisonniers. Il a peur, là-haut, et il cherche un endroit où se cacher.
        </p>
        <p>
          Il voit les cellules ouvertes et s’arrête sur la dernière marche. Si S’rifa est là, il regarde vite ailleurs. Elle le payait pour qu’il ferme les yeux sur sa contrebande, et il l’a dénoncée quand même.
        </p>
        <p>
          « Bon. Bon, écoutez. Retournez là-dedans et je dirai que je n’ai rien vu. D’accord ? » Un éclair bleu traverse l’escalier derrière lui. Il rentre la tête dans les épaules. « Ils sont en bas de la tour. Vous savez vous battre, vous, non ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener avec eux',
              suite: 'Brolin est tellement soulagé qu’il enlève leurs fers et leur ouvre toutes les portes. Un peu plus tard, il avoue une bêtise. Le mois dernier, il a vendu un vieux plan du fort à un marchand elfe, et le passage secret était dessus. Il vient de comprendre que ce marchand était un espion. Les joueurs savent donc que l’ennemi peut arriver par les murs.'
            },
            {
              quoi: 'Lui prendre ses clés et le laisser là',
              test: 'Discours ou Vol à la tire DD 10',
              suite: 'Les clés ouvrent les fers et toutes les portes du fort. Mais Brolin ne va pas se sacrifier pour des gens qui l’ont abandonné. Pour sauver sa peau, il décrira les évadés aux Hauts-Elfes, et leurs portraits seront affichés au scénario 3.',
              rate: 'il panique et laisse tomber les clés dans la rigole. Il faut les repêcher, et le groupe perd 1 cran.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="À travers le fort en feu">
        <p>
          L’escalier des cachots remonte jusqu’à la cour. Il arrive sous une arcade, et avec la pluie et la fumée, personne ne remarque les personnages. Juste à côté, un autre escalier monte à l’étage.
        </p>
        <Plan id="act-i/prison-escape" cle="fort" />
        <p>
          À partir de là, les joueurs vont où ils veulent. Ils peuvent traverser la cour et sortir tout de suite, ou monter d’abord à l’étage. S’rifa ou Brolin leur disent ce qu’il y a là-haut : la salle où l’on garde les affaires des prisonniers, l’infirmerie, et le bureau du capitaine.
        </p>
        <p>
          Montrez-leur l’horloge et soyez francs. Ils n’auront pas le temps de tout visiter.
        </p>
        <Plan id="act-i/prison-escape" cle="etage" />

        <BookHeading>La salle des casiers</BookHeading>
        <p>
          C’est ici que sont rangées les affaires des personnages. Mais quelqu’un a poussé un banc en travers de la porte. Derrière, une femme en armure tient son épée à deux mains. C’est la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>. Elle n’a pas dormi depuis deux jours, et elle protège deux de ses soldats, blessés, assis par terre derrière elle.
        </p>
        <p>
          « Je sais d’où vous sortez, ne vous fatiguez pas. Le plafond ne va pas tenir. Aidez-moi à descendre ces deux-là sous l’arcade, je ne peux pas les porter toute seule. Après, vous reprendrez vos affaires. Et j’écrirai dans le registre que vous êtes morts cette nuit. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Porter les blessés',
              prix: '1 cran',
              suite: 'Dalia tient parole. Elle demande son nom à chacun et l’inscrit sur la liste des morts. Quand les Hauts-Elfes liront le registre, ils ne sauront pas qui s’est évadé.'
            },
            {
              quoi: 'Forcer le passage',
              suite: 'Dalia ne se bat pas. Elle recule pour protéger ses hommes et laisse entrer le groupe. Mais les vrais noms des personnages restent dans le registre, et les Hauts-Elfes les liront.'
            }
          ]}
        />
        <p>
          Chaque personnage retrouve ses affaires dans un casier à son nom. Demandez aux joueurs ce qu’ils attrapent en premier. Près de la porte, une clé est pendue à un clou. C’est celle des fers, s’ils les ont encore aux poignets.
        </p>
        <p>
          Demandez ensuite un jet de Perception DD 12. Ceux qui le réussissent voient une petite lumière au fond de la salle. Un homme fouille dans les étagères en cachant sa lampe avec la main. C’est <Pnj slug="operative-elyndor">Elyndor</Pnj>, un espion du Thalmor. Il est entré par le passage secret, qui débouche derrière les dernières étagères, et Dalia ne l’a pas entendu avec tout ce vacarme. Il vient de trouver ce qu’il cherchait : le dossier d’Ammar.
        </p>
        <p>
          Il est seul et les personnages sont plusieurs. Il préfère discuter. « Je garde ceci, et je vous montre une porte que mes amis ont oublié de surveiller. Tout le monde rentre chez soi. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Accepter son marché',
              suite: 'Il part avec le dossier. En échange, il leur montre une petite porte au nord de la cour, et ce n’est pas un piège. Mais il a eu tout le temps de regarder leurs visages, et il viendra les chercher au scénario 3.'
            },
            {
              quoi: 'Lui voler le dossier',
              test: 'Vol à la tire ou Furtivité DD 13',
              suite: 'Le groupe a le dossier.',
              rate: 'il s’enfuit avec. Les personnages pourront encore l’attraper dans la cour.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'Elyndor n’a pas envie de mourir ici. Dès qu’il a perdu la moitié de sa Santé, il lâche le dossier et s’enfuit.'
            }
          ]}
        />
        <Autrement titre="Si personne ne remarque la lumière">
          <p>
            Elyndor repart par le passage secret avec le dossier, et il va retrouver Larethil dans la cour.
          </p>
        </Autrement>
        <RuleBox title="Ce qu’il y a dans le dossier" label="Invention de campagne">
          <p>
            C’est un étui de cuir plat, fermé par un cachet de cire. Sur la cire, on voit trois plumes autour d’un œil. Décrivez bien ce dessin aux joueurs, ils vont le revoir. À l’intérieur, il y a trois feuilles.
          </p>
          <p>
            <strong>Une liste d’achats.</strong> Des centaines de morceaux de vieilles machines, livrés sur un chantier près d’Alinor, la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>Une carte.</strong> Elle indique où se trouve une ruine appelée l’Airain creux. Elle est remplie de chiffres et de signes que les personnages ne savent pas lire. Il leur faudra trouver quelqu’un de savant.
          </p>
          <p>
            <strong>Un ordre.</strong> « Achevez les achats avant l’hiver. Quiconque a lu ces comptes ne doit plus pouvoir en parler. » C’est signé Vaelion Sul. Les joueurs ne le connaissent pas encore, mais c’est le grand ennemi de la campagne.
          </p>
        </RuleBox>

        <BookHeading>Un soldat coincé sous une poutre</BookHeading>
        <p>
          En face des casiers, quelqu’un tousse dans l’infirmerie. La pièce est en feu. Un soldat de dix-neuf ans est allongé sur le dos, avec une poutre en travers de la jambe. Dalia l’entend aussi, mais elle ne peut pas laisser ses blessés seuls.
        </p>
        <p>
          « Par ici ! Je suis Quintus. C’est moi qui vous descendais l’eau, le mardi, vous vous rappelez ? J’ai la jambe coincée. S’il vous plaît, ne partez pas. »
        </p>
        <p>
          Il porte une clé autour du cou. C’est celle de la poterne, une petite porte derrière le fort. Les personnages en auront peut-être besoin pour sortir.
        </p>
        <Choix
          options={[
            {
              quoi: 'Soulever la poutre',
              test: 'Athlétisme DD 12',
              prix: '1 cran',
              suite: 'Quintus est libre. Il leur donne la clé, et il peut marcher si quelqu’un le soutient. Des soldats qui s’enfuyaient ont vu la scène et ils en parleront autour d’eux. Quand les évadés arriveront au village, au scénario 3, on les accueillera bien.',
              rate: 'Quintus est libre quand même, mais la poutre retombe sur celui qui la tenait. Il reçoit 1d6 dégâts et le groupe perd encore 1 cran.'
            },
            {
              quoi: 'Prendre la clé et s’en aller',
              suite: 'Là aussi, des soldats ont tout vu. Au village, on parlera des évadés qui ont laissé brûler un gamin.'
            }
          ]}
        />

        <BookHeading>Le capitaine brûle ses papiers</BookHeading>
        <p>
          Au bout du couloir, on entre dans la tour sud. C’est le bureau du <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commande le fort. Il est à genoux devant son poêle et il y jette ses papiers par poignées, pour que les Hauts-Elfes ne les trouvent pas. La tour s’écroule quand l’horloge arrive à 4 crans, donc les joueurs doivent passer avant.
        </p>
        <p>
          Sans se retourner, il lance : « Si c’est vous qui avez fait entrer ces elfes, je vous pendrai de mes mains. » Puis il voit leurs haillons de prisonniers et sa colère retombe. « Non. Évidemment que non. Qu’est-ce qu’ils viennent chercher, à la fin ? »
        </p>
        <p>
          Il s’en doute un peu. Il a posé une lettre à part sur la table, la seule qu’il n’arrive pas à brûler. C’est l’ordre de cacher Ammar et de n’en parler à personne, signé par le conseiller Daro, un homme puissant à la capitale. C’est la preuve que l’Empire était au courant.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre qu’ils n’y sont pour rien',
              test: 'Discours DD 12',
              suite: 'Varo leur donne la lettre. Il interdit à ses hommes de les poursuivre et il envoie ses derniers archers sur les remparts pour les aider à sortir. S’ils lui montrent le cachet du dossier, ils ont +2 à ce jet.',
              rate: 'il ne les croit pas et il appelle deux gardes. Au scénario 2, ses soldats les poursuivront.'
            },
            {
              quoi: 'Le voler',
              suite: 'Le groupe prend la lettre, et aussi une carte des collines qui donne +2 au premier jet du scénario 2. Mais Varo est maintenant sûr qu’ils sont complices des Hauts-Elfes, et il lance ses soldats derrière eux.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Ammar est prisonnier dans la cour">
        <p>
          Quel que soit leur chemin, les personnages doivent traverser la cour pour sortir. C’est la grande scène du chapitre. Si l’horloge en est déjà à 5 crans, ils arrivent trop tard et tout se passe autrement : ouvrez directement « Trop tard », un peu plus bas.
        </p>
        <ALire>
          <p>
            Vous vous arrêtez sous l’arcade. Les écuries brûlent et on y voit comme en plein jour. Au milieu de la cour, un mage elfe garde les bras levés, et au-dessus de lui, la pluie ne tombe plus. Des milliers de gouttes restent en l’air, rouges de feu, puis elles partent en vapeur.
          </p>
          <p>
            Sous cette pluie arrêtée, quatre soldats en armure dorée entourent un homme à genoux. Il a les mains liées et la chemise déchirée. À côté d’eux se tient une grande femme en robe claire. Elle a traversé toute cette boue, et il n’y a pas une tache sur sa robe. Elle tourne la tête et vous regarde.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          La femme, c’est Larethil. L’homme à genoux, c’est Ammar. Les joueurs ne connaissent encore ni l’un ni l’autre.
        </p>
        <p>
          « Des prisonniers, dit Larethil à ses soldats. On m’avait dit que le sous-sol était réglé. » Puis elle s’adresse au groupe : « J’ai ce que je suis venue chercher. Rentrez vous mettre à l’abri. Personne ne vous fera de mal. »
        </p>
        <p>
          Elle ment. Elle a ce qu’elle veut et elle est pressée de partir avant que l’Empire envoie des renforts. Pourquoi perdre du temps à les tuer ? Le fort va s’écrouler sur eux et s’en charger à sa place. Ammar l’a compris, et il se met à crier.
        </p>
        <p>
          « Je m’appelle Ammar ! Je leur ai volé un dossier, ils tuent tout le monde pour le reprendre ! Ils construisent quelque chose à Alinor, quelque chose d’énorme ! Ne les laissez pas m’emmener ! » Un soldat le frappe et il se tait.
        </p>
        <p>
          Dites franchement aux joueurs que les soldats sont trop forts pour eux. S’ils veulent sauver Ammar, ils doivent être rapides ou malins.
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher Ammar aux soldats et courir',
              test: 'Athlétisme, Discours ou Illusion DD 15',
              suite: 'Ammar a deux côtes cassées, mais il court avec eux. S’il y a de la pagaille dans la cour, c’est plus facile et le DD descend à 13. Ils peuvent par exemple lâcher les chevaux des écuries, ou compter sur les archers de Varo.',
              rate: 'les soldats le rattrapent et l’emmènent. Continuez avec « Laisser Ammar ».'
            },
            {
              quoi: 'L’échanger contre le dossier',
              suite: 'Si le groupe a le dossier, Larethil accepte tout de suite. Les personnages repartent avec Ammar, mais ils n’ont plus de preuves. Elle les laisse sortir de la cour, puis elle envoie ses soldats derrière eux.'
            },
            {
              quoi: 'Laisser Ammar',
              suite: 'Larethil les regarde reculer et s’en va avec lui. Pendant qu’on le relève, Ammar laisse tomber la moitié d’un petit bâton en os et la pousse discrètement du pied vers les personnages. Ils ne savent pas à quoi elle sert. On le leur expliquera au scénario 3.'
            }
          ]}
        />
        <Autrement titre="Trop tard">
          <p>
            À 5 crans, la cour est presque vide. Les derniers soldats passent la grande porte en traînant un homme aux mains liées. C’est Ammar. Il aperçoit le groupe sous l’arcade et laisse tomber quelque chose dans la boue. Quand les soldats sont partis, les personnages peuvent le ramasser. C’est la moitié d’un petit bâton en os, fendu dans la longueur.
          </p>
        </Autrement>
        <Autrement titre="Si l’espion Elyndor est parti avec le dossier">
          <p>
            Les personnages le voient traverser la cour pour le donner à Larethil. C’est leur dernière chance de le lui prendre, avec un jet de Vol à la tire ou de Furtivité DD 13.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs se battent et perdent">
          <p>
            Larethil les croit morts et s’en va avec Ammar. Ils se réveillent dans la cour vide, avec 1 point de Santé et une Blessure. Ammar a laissé tomber quelque chose à côté d’eux. C’est la moitié d’un petit bâton en os.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe délivre Ammar puis l’abandonne">
          <p>
            Prévenez les joueurs qu’Ammar est blessé et qu’il ne s’en sortira pas tout seul. S’ils partent quand même, il meurt quand le fort s’écroule. Avant, il leur lance la moitié d’un petit bâton en os.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Trois façons de quitter le fort">
        <p>
          Les soldats gardent la grande porte, il faut donc sortir autrement. Il y a trois possibilités. Certaines sont plus discrètes, et le groupe partira avec plus d’avance sur ses poursuivants.
        </p>
        <p>
          On compte cette avance en points, et on l’appelle la Distance. Notez bien le chiffre, vous en aurez besoin dès le début du scénario 2.
        </p>
        <Choix
          titre="Par où sortir"
          options={[
            {
              quoi: 'Passer par les remparts',
              test: 'Athlétisme DD 11',
              prix: 'Distance 2',
              suite: 'On monte l’escalier en courant et on redescend de l’autre côté du mur. C’est rapide, mais tout le monde les voit. Chaque personnage fait son jet. Si les archers de Varo les aident, le DD descend à 9.',
              rate: 'le personnage passe, mais une flèche le touche. Il reçoit 1d8 dégâts.'
            },
            {
              quoi: 'Passer par l’égout',
              prix: '1 cran, Distance 3',
              suite: 'Il faut ramper jusqu’à la poterne, la petite porte de derrière. C’est long et ça pue, mais personne ne les voit partir. La clé de Quintus ou celles de Brolin ouvrent la grille. Sans clé, il faut réussir un jet de Crochetage DD 12.'
            },
            {
              quoi: 'Prendre la porte du nord',
              prix: 'Distance 3',
              suite: 'C’est la porte qu’Elyndor montre à ceux qui ont accepté son marché. Elle est cachée derrière un tas de vieux tonneaux et les gardes eux-mêmes l’ont oubliée. Elyndor l’a repérée sur le vieux plan que Brolin lui a vendu. Personne ne la surveille et on sort sans faire de jet.'
            }
          ]}
        />
        <Autrement titre="Si les joueurs veulent sortir par le passage secret">
          <p>
            Il ne mène pas dehors. Il relie seulement la cour à l’étage, dans l’épaisseur des murs. S’rifa faisait entrer sa marchandise par l’égout, puis elle la montait par là sans croiser les gardes. Le groupe peut s’en servir pour redescendre des casiers jusqu’à la cour.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte le dossier. Elyndor a le même profil et fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste loin et bloque les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Elle s’en va dès que le groupe recule.' }
        ]}
      />

      <BookSection title="Enfin dehors">
        <p>
          Gardez un quart d’heure pour cette dernière scène. Les joueurs ont couru toute la soirée, laissez-les souffler un peu.
        </p>
        <ALire>
          <p>
            Vous courez jusqu’aux premiers rochers et vous vous laissez tomber derrière. Au-dessus de vous, un mur entier se penche, hésite, et s’écroule dans la cour que vous venez de traverser. Vous le sentez dans le sol. Un nuage d’étincelles monte dans la nuit.
          </p>
          <p>
            Vous levez la tête et la pluie vous coule sur le visage. Vous aviez oublié ce que ça fait. Vous restez là, la bouche ouverte, comme des enfants. Alors, en haut de la pente, la grande porte s’ouvre. Des soldats sortent avec des torches. Ils regardent vers le bas.
          </p>
        </ALire>
        <p>
          S’rifa les attend derrière les rochers. Elle essore sa veste et leur explique dans quel pétrin ils se sont mis.
        </p>
        <p>
          « Vous avez vu des Hauts-Elfes attaquer un fort de l’Empire. Ils sont censés être en paix. Si vous le racontez, c’est la guerre. » Elle regarde les torches. « Ils ne vont pas vous laisser le raconter. »
        </p>
        <p>
          « La frontière est en bas, à l’ouest. De l’autre côté, c’est Lenclume. Là-bas, on déteste les Hauts-Elfes, ils n’iront pas s’y montrer en plein jour. S’rifa connaît une auberge dans un village, Puits-Maigre. En marchant toute la nuit, on y est demain matin. »
        </p>
        <p>
          Les soldats commencent à descendre avec leurs torches. Arrêtez la partie ici. Le scénario 2 reprend à cet instant.
        </p>
        <Autrement titre="Si S’rifa n’est pas avec eux">
          <p>
            Ammar, Brolin ou Quintus peut leur dire la même chose. S’ils sont seuls, expliquez-le vous-même aux joueurs. Leurs personnages ont assez écouté parler les gardes pour connaître la région.
          </p>
        </Autrement>
        <RuleBox title="Le fort n’a jamais brûlé" label="Quelque chose cloche">
          <p>
            Pendant que le groupe reprend son souffle, choisissez un personnage. Il se retourne vers le fort et il le voit entier, sans une flamme, avec du linge qui sèche aux fenêtres. Il cligne des yeux. Le fort brûle.
          </p>
          <p>
            N’expliquez rien. Le géant que construit le Thalmor mélange les histoires du monde. Il n’est pas fini, mais chaque fois qu’on l’essaie, une autre histoire passe à travers la nôtre, le temps d’un battement de cils. Vous trouverez d’autres petites choses comme celle-ci dans les scénarios suivants. Les joueurs comprendront au scénario 10.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table, parce que ça va changer la suite de l’histoire.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a le dossier.', change: 'Il peut prouver ce que prépare le Thalmor. Larethil le poursuit pour le reprendre.', quand: 'Scénarios 2 à 4' },
            { fait: 'Le Thalmor a repris le dossier.', change: 'Le groupe pourra récupérer la copie de la carte faite par S’rifa.', quand: 'Scénario 2 ou 3' },
            { fait: 'Ammar est libre.', change: 'Il s’enfuit avec le groupe. Au village, il leur racontera toute l’histoire.', quand: 'Scénarios 2 et 3' },
            { fait: 'Ammar est prisonnier ou mort.', change: 'Le groupe a la moitié d’un petit bâton en os. En ville, un ami d’Ammar la reconnaîtra.', quand: 'Scénarios 3 et 4' },
            { fait: 'Dalia a inscrit les personnages parmi les morts.', change: 'Leurs noms ne seront pas sur les avis de recherche.', quand: 'Scénario 3' },
            { fait: 'Quintus est sauvé.', change: 'Les gens du village accueilleront bien le groupe.', quand: 'Scénario 3' },
            { fait: 'Quintus a été abandonné.', change: 'Les gens du village accueilleront mal le groupe.', quand: 'Scénario 3' },
            { fait: 'Le groupe a pris la lettre dans le bureau de Varo.', change: 'Elle donnera +2 pour convaincre le conseiller Daro, qui l’a écrite, ou la légate Serena, à qui il avait tout caché.', quand: 'Scénario 8' },
            { fait: 'Varo est de leur côté.', change: 'Il envoie ses soldats chercher au mauvais endroit. Distance +1.', quand: 'Scénario 2' },
            { fait: 'Varo n’est pas de leur côté.', change: 'Des soldats de l’Empire les poursuivent aussi.', quand: 'Scénario 2' },
            { fait: 'Brolin a été volé et abandonné, ou Elyndor a vu leurs visages.', change: 'Leurs portraits seront ressemblants sur les avis de recherche.', quand: 'Scénario 3' },
            { fait: 'S’rifa est leur amie.', change: 'Elle les guide dans les collines. +2 à un jet.', quand: 'Scénario 2' },
            { fait: 'Le groupe est parti sans S’rifa.', change: 'Elle arrive au village avant eux et vend sa copie de la carte à un faussaire.', quand: 'Scénario 3' }
          ]}
        />
        <p>
          Une dernière chose, que les joueurs ne peuvent pas savoir. Après leur départ, on a retrouvé un soldat du fort, Marcus, mort près des cachots. Son ami, le caporal Decius, croit que ce sont les évadés qui l’ont tué. Il est parti à leur recherche.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
