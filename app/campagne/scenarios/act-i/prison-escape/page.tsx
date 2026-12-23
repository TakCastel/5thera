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
          Les personnages dorment en prison dans un vieux fort de l’Empire. Au milieu de la nuit, des Hauts-Elfes attaquent
          et tuent tout le monde. Le fort prend feu. Il faut sortir avant qu’il s’écroule.
        </p>
        <p>
          En chemin, les joueurs peuvent récupérer leurs affaires, aider des blessés, voler un dossier secret, sauver un
          prisonnier. Chaque arrêt prend du temps. Ils n’en auront pas assez pour tout faire, et c’est à eux de choisir.
        </p>
      </BookSection>

      <BookSection title="Le secret de Fort Brisegrès">
        <p>
          Le fort garde un col de montagne entre deux provinces, Cyrodiil et Lenclume. Plus personne n’y passe. L’Empire y
          envoie ses mauvais soldats et les prisonniers dont il ne sait pas quoi faire.
        </p>
        <p>
          Il y cache aussi un homme. <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj> tenait les comptes d’un marchand, et il
          a vu passer des factures bizarres : des Hauts-Elfes achetaient, à prix d’or, des pièces de machines vieilles de
          plusieurs milliers d’années. Il a volé trois feuilles et les a portées à l’Empire. L’Empire a eu peur d’une guerre.
          Il a enfermé l’homme et rangé les feuilles.
        </p>
        <p>
          Les Hauts-Elfes viennent de retrouver leur trace. Leur parti, le Thalmor, envoie cette nuit la{' '}
          <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> et une douzaine de soldats. Ils veulent le dossier et le
          voleur. Les deux pays sont en paix, et personne ne doit savoir qu’ils sont venus. Ils ont l’ordre de ne laisser
          aucun témoin.
        </p>
        <p>
          Gardez le reste pour vous. Avec ces pièces, le Thalmor reconstruit le Numidium, un géant de métal capable d’écraser
          un royaume. Les joueurs l’apprendront beaucoup plus tard.
        </p>
      </BookSection>

      <BookSection title="Avant que tout s’embrase">
        <p>
          Faites un tour de table. Pourquoi chaque personnage est-il en prison ? L’a-t-il mérité ? Quel objet lui a-t-on pris
          en arrivant ? Notez les réponses, ces objets sont rangés au premier étage.
        </p>
        <p>
          Installez tout le monde dans les cellules, seul ou à deux. Personne n’a d’arme. Une chaîne ou un barreau descellé
          fera l’affaire et inflige 1d6 dégâts. Les personnages portent aussi des fers aux poignets : -2 à l’Athlétisme tant
          qu’ils ne les ont pas enlevés.
        </p>
        <RuleBox title="L’horloge du fort en ruine" label="Règle">
          <p>
            Dessinez un cercle, coupez-le en six parts et posez-le au milieu de la table. Chaque part est un cran. Quand le
            groupe s’attarde, vous en coloriez une. Annoncez toujours le prix avant que les joueurs décident.
          </p>
          <p>
            Un jet raté de 5 points ou plus coûte aussi un cran. S’il est raté de moins que ça, le personnage y arrive
            quand même, mais avec un ennui de votre choix. Les jets de combat ne font jamais avancer l’horloge.
          </p>
          <p>
            <strong>2 crans.</strong> La fumée descend. -2 à la Perception.
          </p>
          <p>
            <strong>4 crans.</strong> La tour sud s’écroule, avec le bureau du capitaine. Si le dossier est encore dans la salle
            des casiers, l’espion du Thalmor vient de partir avec.
          </p>
          <p>
            <strong>5 crans.</strong> Larethil quitte le fort et emmène Ammar.
          </p>
          <p>
            <strong>6 crans.</strong> L’égout s’effondre et cette sortie est perdue. Chacun reçoit 1d6 dégâts, sauf s’il réussit
            un jet d’Athlétisme DD 12.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Réveil dans les cachots">
        <ALire>
          <p>
            Il fait noir et vous avez froid. Une seule torche brûle au fond du couloir. Elle éclaire la paille mouillée, les
            barreaux rouillés et les mains de votre voisin d’en face, posées sur sa grille.
          </p>
          <p>
            Vous alliez vous endormir quand le sol a tremblé. De la poussière tombe du plafond. En haut, les gardes crient. Des
            voix calmes leur répondent, dans la langue des Hauts-Elfes.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cachots" />
        <p>
          Le choc a abîmé les murs, et les grilles bougent quand on les secoue. Dans la cellule d’en face, une prisonnière a
          remarqué la même chose. <Pnj slug="srifa">S’rifa</Pnj> est une Khajiite, une femme-chat maigre au pelage gris. Elle dit toujours « S’rifa » au lieu de dire « je ».
        </p>
        <p>
          Elle connaît le fort mieux que les gardes. Du temps des sièges, on a creusé un passage secret dans l’épaisseur des murs, et elle y faisait passer sa contrebande.
        </p>
        <p>
          « Hé, en face. S’rifa a une épingle. Elle vous la prête, vous ouvrez votre porte, et juste après vous ouvrez la
          sienne. Juste après, hein. Pas quand vous y penserez. »
        </p>
        <p>
          Elle demande une promesse. Le mois dernier, elle payait le gardien pour qu’il ferme les yeux. Il a pris l’argent et
          il l’a dénoncée.
        </p>
        <Choix
          options={[
            {
              quoi: 'Ouvrir les cellules',
              test: 'Athlétisme ou Crochetage DD 10',
              suite: 'Les grilles s’ouvrent sans trop de bruit. L’épingle de S’rifa évite le jet.',
              rate: 'une grille tombe dans un vacarme terrible, et le gardien descend avec un soldat. 1 cran.'
            },
            {
              quoi: 'Libérer S’rifa',
              suite: 'Elle guide le groupe dans les étages, répond aux questions et file en douce avant la cour. Ils la retrouveront dehors.'
            },
            {
              quoi: 'Libérer les quatre autres prisonniers',
              prix: '1 cran',
              suite: 'Ils s’enfuient dans tous les sens et les soldats leur courent après. +2 au prochain jet de Furtivité du groupe.'
            }
          ]}
        />
        <p>
          Parmi ces quatre hommes, décrivez un grand gaillard à l’oreille abîmée. Un de ses amis demandera de ses nouvelles
          demain.
        </p>
        <RuleBox title="Le secret de S’rifa" label="Pour le MJ">
          <p>
            Il y a trois semaines, en sortant du passage secret, S’rifa a trouvé le dossier d’Ammar. Elle a cru voir une carte au
            trésor et elle l’a recopiée. La copie est cousue dans sa veste.
          </p>
          <p>
            Elle n’en parle pas ce soir. Souvenez-vous-en : si le groupe perd le dossier, cette copie lui permettra quand même
            de continuer l’aventure.
          </p>
        </RuleBox>
        <Autrement titre="Si le groupe abandonne S’rifa">
          <p>
            La secousse suivante fait tomber sa grille et elle s’enfuit seule. Elle leur en voudra. Ils la croiseront au village
            du scénario 3, où elle sera arrivée la première.
          </p>
        </Autrement>

        <BookHeading>Le gardien aux mauvaises affaires</BookHeading>
        <p>
          Des pas dans l’escalier. <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien, descend se cacher. C’est un gros homme
          essoufflé qui serre son trousseau contre lui. Il voit les cellules ouvertes et s’arrête sur la dernière marche. Il
          voit S’rifa et regarde ailleurs.
        </p>
        <p>
          « Bon. Bon, écoutez. Retournez là-dedans et je dirai que je n’ai rien vu. D’accord ? » Un éclair bleu traverse
          l’escalier derrière lui. Il rentre la tête dans les épaules. « Ils sont en bas de la tour. Vous savez vous battre,
          vous, non ? »
        </p>
        <Choix
          options={[
            {
              quoi: 'L’emmener',
              suite: 'Il enlève les fers et ouvre toutes les portes. Un peu plus tard, il avoue une bêtise : le mois dernier, il a vendu à un marchand elfe un plan du fort, avec le passage secret dessus. Il comprend cette nuit que c’était un espion. Les joueurs savent donc qu’un ennemi se promène dans les murs.'
            },
            {
              quoi: 'Lui prendre ses clés',
              test: 'Discours ou Vol à la tire DD 10',
              suite: 'Les clés ouvrent les fers et toutes les portes. Mais Brolin, laissé seul, ira décrire les évadés au Thalmor pour sauver sa peau. Leurs portraits seront affichés au scénario 3.',
              rate: 'il panique et lâche le trousseau dans la rigole. Le repêcher prend 1 cran.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="À travers les étages en feu">
        <p>
          Les joueurs vont maintenant où ils veulent. S’rifa ou Brolin leur décrivent les lieux. Montrez l’horloge et dites-le
          franchement : ils n’auront pas le temps de tout voir.
        </p>
        <p>
          L’escalier des cachots arrive sous une arcade, au bord de la cour. Un autre escalier, juste à côté, monte au premier
          étage. On y trouve leurs affaires, l’infirmerie et le bureau du capitaine. Avec la pluie et la fumée, personne ne les
          remarque pour l’instant.
        </p>

        <Plan id="act-i/prison-escape" cle="fort" />
        <Plan id="act-i/prison-escape" cle="etage" />
        <BookHeading>Une lueur au fond des casiers</BookHeading>
        <p>
          Un banc barre la porte. Derrière, la <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj> tient son épée à
          deux mains. Elle a trente ans et n’a pas dormi depuis deux jours. Deux de ses soldats sont assis par terre, dans leur
          sang.
        </p>
        <p>
          « Je sais d’où vous sortez, ne vous fatiguez pas. Aidez-moi à porter ces deux-là en face, à l’infirmerie, et vous
          reprendrez vos affaires. J’ai le registre des prisonniers. J’écrirai que vous êtes morts cette nuit. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Porter les blessés',
              prix: '1 cran',
              suite: 'Dalia tient parole. Elle demande à chacun son nom et l’inscrit parmi les morts. Le Thalmor lira ce registre et ne saura pas qui s’est enfui.'
            },
            {
              quoi: 'Forcer le passage',
              suite: 'Dalia recule pour protéger ses hommes. Le groupe entre, mais ses vrais noms resteront dans le registre.'
            }
          ]}
        />
        <p>
          Chacun retrouve ses affaires dans un casier à son nom. Demandez aux joueurs ce que leur personnage attrape en
          premier. Une clé pend à un clou près de la porte, et elle ouvre les fers.
        </p>
        <p>
          Un jet de Perception DD 12 révèle ensuite une lueur au fond de la salle. Un homme fouille les étagères en cachant sa
          lampe avec sa main. L’<Pnj slug="operative-elyndor">espion Elyndor</Pnj> est entré par le passage secret, dans le dos de Dalia. Il vient de trouver le dossier.
        </p>
        <Choix
          options={[
            {
              quoi: 'Accepter son marché',
              suite: 'Seul contre tous, Elyndor préfère parler. Il garde le dossier et montre en échange une petite porte au nord de la cour, que ses amis ont oubliée. Il ne ment pas. Mais il a bien regardé leurs visages, et il viendra les chercher au scénario 3.'
            },
            {
              quoi: 'Lui voler le dossier',
              test: 'Vol à la tire ou Furtivité DD 13',
              suite: 'Le groupe a le dossier.',
              rate: 'il s’enfuit avec. On peut encore l’attraper dans la cour.'
            },
            {
              quoi: 'L’attaquer',
              suite: 'Il lâche le dossier et s’enfuit dès qu’il a perdu la moitié de sa Santé.'
            }
          ]}
        />
        <Autrement titre="Si personne ne remarque la lueur">
          <p>Elyndor repart par le passage secret avec le dossier et rejoint Larethil dans la cour.</p>
        </Autrement>
        <RuleBox title="Les trois feuilles du dossier" label="Invention de campagne">
          <p>
            C’est un étui de cuir plat, fermé par un cachet de cire. Le cachet montre trois plumes autour d’un œil. Les joueurs
            reverront ce dessin.
          </p>
          <p>
            <strong>La liste d’achats.</strong> Des centaines de pièces de vieilles machines, livrées sur un chantier à Alinor,
            la capitale des Hauts-Elfes.
          </p>
          <p>
            <strong>La carte.</strong> Elle mène à une ruine appelée l’Airain creux. Elle est écrite dans un langage de géomètre
            que les personnages ne savent pas lire.
          </p>
          <p>
            <strong>L’ordre.</strong> « Achevez les achats avant l’hiver. Quiconque a lu ces comptes ne doit plus pouvoir en
            parler. » C’est signé Vaelion Sul, le grand ennemi de la campagne. Les joueurs voient son nom pour la première fois.
          </p>
        </RuleBox>

        <BookHeading>Quintus sous les décombres</BookHeading>
        <p>
          Quelqu’un tousse dans l’infirmerie, en face des casiers. La pièce brûle. Un soldat de dix-neuf ans est couché sur le
          dos, une poutre en travers de la jambe.
        </p>
        <p>
          « Par ici ! Je suis Quintus. C’est moi qui vous descendais l’eau, le mardi, vous vous rappelez ? J’ai la jambe
          coincée. S’il vous plaît, ne partez pas. »
        </p>
        <p>
          Il porte autour du cou la clé de la poterne, une petite porte de service derrière le fort.
        </p>
        <Choix
          options={[
            {
              quoi: 'Soulever la poutre',
              test: 'Athlétisme DD 12',
              prix: '1 cran',
              suite: 'Quintus donne la clé et peut marcher si on le soutient. Des soldats en fuite ont tout vu. Ils raconteront l’histoire, et le village du scénario 3 accueillera bien les évadés.',
              rate: 'il est libre, mais celui qui tenait la poutre reçoit 1d6 dégâts. Encore 1 cran.'
            },
            {
              quoi: 'Prendre la clé et partir',
              suite: 'Là aussi, on les a vus. Au village, on parlera des évadés qui ont laissé brûler un gamin.'
            }
          ]}
        />

        <BookHeading>Le dernier feu du capitaine Varo</BookHeading>
        <p>
          Au bout du couloir, dans la tour sud, le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj> est à genoux
          devant son poêle. Il brûle ses papiers par poignées. Cette scène disparaît au quatrième cran, quand la tour
          s’écroule.
        </p>
        <p>
          « Si c’est vous qui avez fait entrer ces elfes, je vous pendrai de mes mains. » Il se retourne et voit leurs haillons.
          Sa colère retombe. « Non. Évidemment que non. Qu’est-ce qu’ils viennent chercher, à la fin ? »
        </p>
        <p>
          Il s’en doute un peu. Une lettre est posée à part sur la table, la seule qu’il n’arrive pas à jeter au feu. Elle lui
          ordonnait de cacher Ammar et de se taire. Elle est signée du conseiller Daro, un homme puissant à la capitale.
        </p>
        <Choix
          options={[
            {
              quoi: 'Le convaincre',
              test: 'Discours DD 12',
              suite: 'Il donne la lettre, envoie ses derniers archers sur les remparts et interdit à ses hommes de poursuivre les évadés. Montrer le cachet du dossier donne +2.',
              rate: 'il appelle deux gardes. Ses soldats poursuivront le groupe au scénario 2.'
            },
            {
              quoi: 'Le voler',
              suite: 'Le groupe prend la lettre et une carte des collines, qui donne +2 au premier jet du scénario 2. Varo les croit complices des elfes et lance ses soldats derrière eux.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="L’homme à genoux dans la cour">
        <p>
          Pour sortir, il faut traverser la cour. Les écuries brûlent et on y voit comme en plein jour. Si l’horloge en est déjà
          à cinq crans, allez directement à « Trop tard ».
        </p>
        <ALire>
          <p>
            Vous vous arrêtez sous l’arcade. Au milieu de la cour, un mage elfe garde les bras levés, et la pluie se change en
            vapeur au-dessus de lui. Quatre soldats en armure dorée entourent un homme à genoux. Il a les mains liées et la
            chemise déchirée.
          </p>
          <p>
            À côté d’eux se tient une grande femme en robe claire. Il n’y a pas une tache sur sa robe. Elle tourne la tête et
            vous regarde.
          </p>
        </ALire>
        <Plan id="act-i/prison-escape" cle="cour" />
        <p>
          « Des prisonniers, dit Larethil à ses soldats. On m’avait dit que le sous-sol était réglé. » Puis, au groupe : « J’ai
          ce que je suis venue chercher. Rentrez vous mettre à l’abri. Personne ne vous fera de mal. »
        </p>
        <p>
          Elle ment. Le bâtiment va s’écrouler et elle le sait très bien. L’homme à genoux le sait aussi.
        </p>
        <p>
          « Je m’appelle Ammar ! Je leur ai volé un dossier, ils tuent tout le monde pour le reprendre ! Ils construisent
          quelque chose à Alinor, quelque chose d’énorme ! Ne les laissez pas m’emmener ! » Un soldat le frappe et il se tait.
        </p>
        <p>
          Prévenez les joueurs : s’ils attaquent de face, ils perdront.
        </p>
        <Choix
          options={[
            {
              quoi: 'Arracher Ammar aux soldats',
              test: 'Athlétisme, Discours ou Illusion DD 15',
              suite: 'Ammar court avec eux malgré deux côtes cassées. Les archers de Varo, ou des chevaux lâchés dans la cour, font descendre le DD à 13.',
              rate: 'les soldats le rattrapent et l’emmènent. Voir « Laisser Ammar ».'
            },
            {
              quoi: 'L’échanger contre le dossier',
              suite: 'Larethil accepte tout de suite. Le groupe récupère Ammar et perd ses preuves. Elle les laisse sortir de la cour, puis elle envoie ses soldats derrière eux.'
            },
            {
              quoi: 'Laisser Ammar',
              suite: 'Larethil les regarde reculer et s’en va avec lui. Avant qu’on le relève, Ammar pousse du pied vers eux un petit bâtonnet d’os. Personne ne sait encore à quoi il sert. Quelqu’un le leur expliquera au scénario 3.'
            }
          ]}
        />
        <Autrement titre="Trop tard">
          <p>
            À cinq crans, la cour est presque vide. Les soldats passent la grande porte en traînant un homme aux mains liées. Il
            voit le groupe sous l’arcade, laisse tomber quelque chose dans la boue et disparaît. C’est un bâtonnet d’os. Le
            groupe peut le ramasser et traverser tranquillement.
          </p>
        </Autrement>
        <Autrement titre="Si Elyndor a gardé le dossier">
          <p>
            Il traverse la cour pour le donner à Larethil. C’est la dernière occasion de le lui prendre, avec un jet de Vol à la
            tire ou de Furtivité DD 13.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe se fait battre">
          <p>
            Larethil les laisse pour morts et part avec Ammar. Ils se réveillent dans la cour vide avec 1 point de Santé et une
            Blessure. Le bâtonnet d’os est par terre, à côté d’eux.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe délivre Ammar puis l’abandonne">
          <p>
            Prévenez d’abord les joueurs : seul, Ammar mourra dans l’effondrement. S’ils partent quand même, il leur
            lance le bâtonnet d’os.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les chemins de la liberté">
        <p>
          La grande porte est gardée. Il reste les remparts et la poterne. La sortie choisie donne au groupe plus ou moins
          d’avance sur ses poursuivants. Notez ce chiffre, on l’appelle la Distance, et il servira dès le début du scénario 2.
        </p>
        <Choix
          titre="Trois façons de sortir"
          options={[
            {
              quoi: 'Courir sur les remparts',
              test: 'Athlétisme DD 11',
              prix: 'Distance 2',
              suite: 'C’est rapide, mais tout le monde les voit. Chacun fait son jet. Avec les archers de Varo, le DD tombe à 9.',
              rate: 'une flèche, 1d8 dégâts.'
            },
            {
              quoi: 'Ramper dans l’égout de la poterne',
              prix: '1 cran, Distance 3',
              suite: 'Personne ne les voit partir. La clé de Quintus ou celles de Brolin ouvrent la grille. Sans clé, il faut un jet de Crochetage DD 12.'
            },
            {
              quoi: 'Prendre la porte du nord',
              prix: 'Distance 3',
              suite: 'Seul Elyndor la connaît. Elle s’ouvre sans jet et sans perdre de temps pour ceux qui ont accepté son marché.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Garde du fort', nombre: '1 ou 2', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Fuit à la moitié de sa Santé. Brolin a le même profil.' },
          { nom: 'Vétéran du Thalmor', nombre: '4 dans la cour', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui porte le dossier. Elyndor a le même profil et fuit à la moitié de sa Santé.' },
          { nom: 'Mage de bataille', nombre: '1 dans la cour', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste loin et bloque les issues avec de la fumée.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Elle s’en va dès que le groupe recule.' }
        ]}
      />

      <BookSection title="Sous la pluie devant le fort en feu">
        <p>Gardez un quart d’heure pour cette dernière scène. Les joueurs ont couru toute la soirée, laissez-les souffler.</p>
        <ALire>
          <p>
            Vous courez jusqu’aux premiers rochers et vous vous laissez tomber derrière. Il pleut toujours. Au-dessus de vous,
            un mur entier se penche et s’écroule dans la cour que vous venez de traverser. Vous le sentez dans le sol.
          </p>
          <p>
            Hier soir, vous ne connaissiez même pas le nom de votre voisin de cellule. En haut de la pente, la grande porte
            s’ouvre. Des soldats sortent avec des torches. Ils regardent vers le bas.
          </p>
        </ALire>
        <p>S’rifa les attend derrière les rochers. Elle essore sa veste.</p>
        <p>
          « Vous avez vu des Hauts-Elfes attaquer un fort de l’Empire. Ils sont censés être en paix. Si vous le racontez, c’est
          la guerre. » Elle regarde les torches. « Ils ne vont pas vous laisser le raconter. »
        </p>
        <p>
          « La frontière est en bas, à l’ouest. De l’autre côté, c’est Lenclume. Là-bas, on déteste les Hauts-Elfes, ils
          n’iront pas s’y montrer en plein jour. S’rifa connaît une auberge à Puits-Maigre. En marchant toute la nuit, on y est
          demain matin. »
        </p>
        <p>
          Les torches commencent à descendre. Le scénario 2 reprend ici.
        </p>
        <Autrement titre="Si S’rifa n’est pas avec eux">
          <p>
            Ammar, Brolin ou Quintus peut dire la même chose. Si le groupe est seul, donnez vous-même ces informations aux
            joueurs. À force d’écouter les gardes, leurs personnages connaissent la région.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les traces de l’incendie">
        <p>
          Cochez ce qui s’est passé à votre table. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée ce
          soir.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a le dossier.', change: 'Il a de quoi prouver ce que prépare le Thalmor. Larethil le poursuit pour le reprendre.', quand: 'Scénarios 2 à 4' },
            { fait: 'Le Thalmor a repris le dossier.', change: 'Il reste la copie de la carte, cousue dans la veste de S’rifa.', quand: 'Scénario 2 ou 3' },
            { fait: 'Ammar est libre.', change: 'Il fuit avec le groupe. Au village, il racontera toute l’histoire.', quand: 'Scénarios 2 et 3' },
            { fait: 'Ammar est prisonnier ou mort.', change: 'Le groupe a son bâtonnet d’os. Un ami d’Ammar le reconnaîtra en ville.', quand: 'Scénarios 3 et 4' },
            { fait: 'Les personnages sont inscrits parmi les morts.', change: 'Leurs noms ne figureront pas sur l’avis de recherche.', quand: 'Scénario 3' },
            { fait: 'Quintus est sauvé.', change: 'Le village accueillera bien le groupe.', quand: 'Scénario 3' },
            { fait: 'Quintus a été abandonné.', change: 'Le village accueillera mal le groupe.', quand: 'Scénario 3' },
            { fait: 'Le groupe a la lettre du conseiller Daro.', change: '+2 pour parler à Daro ou à la légate Serena.', quand: 'Scénario 8' },
            { fait: 'Varo est de leur côté.', change: 'Il envoie ses soldats chercher au mauvais endroit. Distance +1.', quand: 'Scénario 2' },
            { fait: 'Varo n’est pas leur allié.', change: 'Des soldats de l’Empire les poursuivent aussi.', quand: 'Scénario 2' },
            { fait: 'Brolin a été volé et abandonné, ou Elyndor a vu leurs visages.', change: 'Leurs portraits seront ressemblants sur l’avis de recherche.', quand: 'Scénario 3' },
            { fait: 'S’rifa est leur amie.', change: 'Elle les guide dans les collines. +2 à un jet.', quand: 'Scénario 2' },
            { fait: 'S’rifa a été abandonnée.', change: 'Elle arrive au village avant eux et vend sa copie à un faussaire.', quand: 'Scénario 3' }
          ]}
        />
        <p>
          Un dernier point pour vous seul. Après leur départ, un soldat du fort nommé Marcus a été tué près des cachots. Son
          ami, le caporal Decius, croit que ce sont eux. Il les cherche.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
