import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte I. L’Évasion du crépuscule' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-i')!
  return (
    <BookPage>
      <Hero art="act-i" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Trois scénarios, environ dix heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          Entre Cyrodiil, le cœur de l’Empire, et Lenclume, le pays voisin, il existe un col que plus personne n’emprunte. Un vieux fort le garde encore, et l’Empire en a fait une prison. Vos personnages y sont enfermés. Une nuit, des soldats hauts-elfes prennent la prison d’assaut et tuent tous ceux qu’ils y trouvent. L’acte I raconte cette nuit-là et la matinée qui la suit.
        </p>
        <p>
          Il faut d’abord sortir d’un fort qui s’écroule, puis descendre la montagne avec une ligne de torches dans le dos, et enfin trouver un village où se cacher, manger et comprendre pourquoi on veut vous tuer. Chacune de ces trois étapes occupe un scénario.
        </p>
        <p>
          Tout au long de la fuite, des gens vont appeler les personnages à l’aide. S’ils s’arrêtent, leurs poursuivants se rapprochent. S’ils passent leur chemin, ils gagnent du temps, et ceux qu’ils ont laissés s’en souviendront. Dites aux joueurs ce qu’ils risquent, puis laissez-les choisir.
        </p>
      </BookSection>

      <BookSection title="Pourquoi les Hauts-Elfes attaquent la prison">
        <p>
          Il y a une soixantaine d’années, l’Empire a failli être écrasé par les Hauts-Elfes, et il a signé une paix humiliante pour survivre. Depuis, il vit dans la peur que cette guerre recommence. Le Thalmor, le parti qui gouverne les Hauts-Elfes, le sait très bien.
        </p>
        <p>
          C’est au milieu de cette paix fragile qu’<Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, le comptable d’un marchand, remarque des achats étranges. Le Thalmor se fait livrer en secret des chariots entiers de vieilles machines dwemers. Les Dwemers étaient un peuple d’ingénieurs, disparu d’un seul coup il y a des milliers d’années, et leurs machines valent une fortune. Ammar vole trois feuilles qui prouvent ces achats et les apporte à l’Empire. On l’écoute, puis on l’enferme avec ses preuves à Fort Brisegrès, là où personne n’ira les chercher.
        </p>
        <p>
          Le Thalmor finit pourtant par le retrouver. Attaquer un fort de l’Empire en temps de paix, c’est risquer une guerre pour laquelle il n’est pas prêt. Ses soldats doivent donc reprendre Ammar et ses feuilles, puis tuer tous les témoins. Les personnages en font partie, même s’ils n’ont jamais entendu parler du prisonnier.
        </p>
        <p>
          Gardez la suite pour vous jusqu’à l’acte III. Avec ces machines, le Thalmor reconstruit le Numidium, un géant de métal capable d’écraser une ville en marchant dessus.
        </p>
      </BookSection>

      <BookSection title="Comment commencer la partie">
        <p>
          Les personnages sont en cellule depuis quelques semaines et ils ne se connaissent pas encore. Commencez par le jour où ils sont arrivés. Lisez ce texte, puis tournez-vous vers les joueurs l’un après l’autre.
        </p>
        <ALire>
          <p>
            On vous a fait monter dans un chariot bâché, et vous avez roulé toute une journée sous la pluie. Quand la bâche s’ouvre, vous voyez un vieux fort collé à la montagne, un drapeau de l’Empire trempé, et une cour vide. On vous passe des fers aux poignets.
          </p>
          <p>
            À l’intérieur, un soldat est assis derrière une table, devant un gros registre. Il a posé un seau à côté de lui, sous une fuite du toit. Il prend vos affaires, les pose derrière lui, puis il trempe sa plume.
          </p>
          <p>
            « Votre nom. Et ce que vous avez fait pour finir ici. »
          </p>
        </ALire>
        <p>
          Chaque joueur répond pour son personnage. Il peut mentir, le soldat écrit ce qu’on lui dit. Demandez-lui aussi quel objet le soldat lui a pris, parce que son personnage pourra le récupérer au scénario 1. Cette scène remplace les premières questions du scénario 1.
        </p>
        <p>
          Quand tout le monde est passé, racontez en quelques mots les semaines suivantes. On connaît vite l’heure de la soupe et la toux de son voisin. Certaines nuits, on entend quelqu’un marcher dans la pièce du dessus, et les gardes jurent qu’elle est vide. C’est Ammar, que l’Empire cache même à ses propres soldats. Ne confondez pas ses pas avec ceux que S’rifa entendra dans un passage secret, la nuit de l’attaque, et qui sont ceux d’un espion. Enchaînez ensuite avec la nuit de l’attaque.
        </p>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <TitreScenario id="act-i/prison-escape" />
        <p>
          Le deuxième choc arrache la grille de la cellule d’en face. Une contrebandière en sort, <Pnj slug="srifa">S’rifa</Pnj>, une Khajiite, du peuple des hommes-chats. Elle propose aux personnages de leur ouvrir s’ils l’emmènent avec eux. Les voilà libres dans un fort en feu, où il reste beaucoup à sauver. Leurs affaires sont à l’étage, un jeune soldat est coincé sous une poutre, et les feuilles d’Ammar sont toujours là, à portée de main d’un espion du Thalmor.
        </p>
        <p>
          Pour sortir, ils doivent traverser la cour. La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commande les soldats, y tient Ammar à genoux devant elle. Elle est trop forte pour eux, mais elle est pressée, et un groupe rusé peut lui arracher son prisonnier.
        </p>
        <TitreScenario id="act-i/the-pursuit" />
        <p>
          Il reste quatre heures de nuit et une montagne à descendre. En bas commence Lenclume, le pays des Rougegardes, qui détestent les Hauts-Elfes. Les soldats de Larethil devront faire demi-tour dès que le soleil se lèvera. Les personnages choisissent leur chemin, effacent leurs traces, et trouvent dans les ronces Fenn, un soldat de dix-sept ans à la cheville démise.
        </p>
        <p>
          Des soldats de l’Empire peuvent aussi se lancer derrière eux. Le <Pnj slug="captain-rorik-varo">capitaine Rorik Varo</Pnj>, qui commandait le fort, a perdu ses hommes cette nuit, et il a trouvé les cellules ouvertes. Si le groupe ne l’a pas convaincu de son innocence, il le croit complice des elfes.
        </p>
        <TitreScenario id="act-i/the-refuge" />
        <p>
          Au matin, le chemin débouche sur Puits-Maigre, un village de soixante habitants autour d’un puits. Il y a du pain, une guérisseuse, une forge, et des gens qui aident les fugitifs tout en regardant la route. Les personnages peuvent enfin étaler les papiers d’Ammar sur une table. L’un d’eux est la carte d’une ruine dwemer, l’Airain creux, et elle est si compliquée qu’il leur faudra un savant pour la lire.
        </p>
        <p>
          On leur en indique deux. <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> est archiviste à Haltevoie, et <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> est marchand à Sentinelle. Les joueurs décident dans quelle ville ils vont, et l’acte II commence à leur arrivée, dix jours plus tard. Il leur faut simplement partir à temps, car trois hommes de Larethil, déguisés en marchands, seront au village dans quelques heures.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Prenez cinq minutes à la fin de chaque séance pour répondre à ces quatre questions. Les réponses serviront pendant toute la campagne.
        </p>
        <BookHeading>Ont-ils les feuilles d’Ammar ?</BookHeading>
        <p>
          Elles sont rangées dans un étui de cuir qu’on appelle « le dossier ». La première dresse la liste des machines achetées par le Thalmor, la deuxième est la carte de l’Airain creux, et la troisième est un ordre signé Vaelion Sul. Cet archimage haut-elfe est l’ennemi de toute la campagne, mais les joueurs ne le savent pas encore.
        </p>
        <p>
          S’ils n’ont pas pu prendre le dossier, l’aventure continue grâce à S’rifa. Trois semaines avant l’attaque, elle n’était pas encore prisonnière, et elle traversait le fort la nuit avec sa marchandise. Elle est tombée sur les papiers d’Ammar, elle a pris la carte pour celle d’un trésor, et elle l’a recopiée. Si elle s’évade avec le groupe, elle finira par montrer sa copie. S’il l’a laissée ou fâchée, elle la vend à <Pnj slug="riven-sloane">Riven Sloane</Pnj>, un faussaire de Puits-Maigre, et les personnages la récupèrent chez lui.
        </p>
        <BookHeading>Ammar est-il libre ?</BookHeading>
        <p>
          S’ils l’ont sauvé, il les accompagne jusqu’au village, leur raconte tout, puis un marchand le cache sous ses tapis et l’emmène chez des cousins, dans une halte de caravanes. Si Larethil l’a emmené, S’rifa ou Riven donnent les mêmes explications.
        </p>
        <p>
          Dans tous les cas, le groupe garde la moitié d’un petit bâton en os qu’Ammar avait fendu en deux. Celinne ou Salim possède l’autre moitié, et reconnaîtra ainsi ses envoyés.
        </p>
        <BookHeading>L’ennemi connaît-il leurs visages ?</BookHeading>
        <p>
          Le Thalmor fait afficher des avis de recherche. Pour des portraits ressemblants, il lui faut un témoin. Il l’a trouvé si l’une de ces choses est arrivée :
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li><Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, s’est fait voler ses clés et abandonner sur place.</li>
          <li>Fenn, le jeune soldat blessé, a été laissé aux poursuivants.</li>
          <li><Pnj slug="operative-elyndor">Elyndor</Pnj>, l’espion qui fouillait le fort, a eu le temps de bien les regarder.</li>
          <li>Le groupe a été capturé pendant la nuit.</li>
          <li>Un des faux marchands l’a vu au village et s’est échappé.</li>
        </ul>
        <p>
          Dans ce cas, le groupe commence l’acte II avec 1 point d’Attention. Plus ce compteur monte, plus le Thalmor est proche.
        </p>
        <BookHeading>À qui doivent-ils quelque chose ?</BookHeading>
        <p>
          Riven et S’rifa rendent parfois service en échange d’une promesse. Riven viendra la rappeler à la fin du scénario 5, et S’rifa au scénario 8.
        </p>
        <p>
          Notez aussi si le groupe a pris une lettre dans le bureau du capitaine Varo. Un homme important de la capitale, le conseiller Daro, y ordonne de cacher Ammar et de se taire. Les personnages rencontreront Daro au scénario 8, et il fera beaucoup pour que cette lettre disparaisse. Elle servira aussi à convaincre la légate Serena, une générale à qui il avait tout caché.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="Avec des joueurs débutants" label="Conseil">
          <p>
            Dans cet acte, les jets sont plutôt faciles. Le chiffre à atteindre, le DD, va de 9 à 13. Un seul monte à 15, quand le groupe essaie d’arracher Ammar aux soldats.
          </p>
          <p>
            Les personnages peuvent affronter deux ou trois gardes sans trop de risques. Ils ne peuvent pas battre Larethil et sa troupe, et il faut le leur dire franchement avant qu’ils essaient.
          </p>
          <p>
            Un jet raté fait perdre du temps, attire un garde ou blesse quelqu’un, et l’histoire continue.
          </p>
        </RuleBox>
        <RuleBox title="Pourquoi la frontière les protège" label="Canon">
          <p>
            Pour obtenir la paix, à la fin de la Grande Guerre, l’Empire a cédé aux Hauts-Elfes une partie de Lenclume. Les Rougegardes, qui n’avaient rien demandé, ont refusé de partir. Ils ont quitté l’Empire, ils se sont battus seuls pendant cinq ans, et les Hauts-Elfes ont fini par rembarquer. Les plus vieux du pays s’en souviennent, et ils l’ont raconté à leurs petits-enfants.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
