import type { Metadata } from 'next'
import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'

export const metadata: Metadata = { title: "Acte I : L'Évasion du crépuscule" }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="act-i"
        eyebrow="Acte I"
        title="L'Évasion du crépuscule"
        subtitle="Des prisonniers que personne ne devait revoir vivants."
      />

      <BookSection title="Ce que vous allez raconter">
        <p>
          Comme souvent dans les Elder Scrolls, tout commence en prison. Les personnages sont enfermés à Fort Brisegrès, une vieille forteresse de l’Empire perchée sur un col, entre Cyrodiil, la province centrale de l’Empire, et Lenclume, le pays des Rougegardes, un peuple humain qui se gouverne seul. Ils ne se connaissent pas, et chaque joueur vous dira pourquoi le sien est là.
        </p>
        <p>
          Ils ignorent qu’un autre homme est enfermé en secret à l’étage. Il s’appelle <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, et il a volé un dossier au Thalmor, le parti de Hauts-Elfes qui gouverne le Domaine aldmeri, le grand ennemi de l’Empire. Ce dossier prouve que le Thalmor construit quelque chose d’énorme. Il achète pour cela, partout où il en trouve, des pièces de machines fabriquées par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. Vous, vous pouvez savoir quoi dès maintenant : c’est le Numidium, un colosse de métal capable d’écraser l’Empire. Les joueurs ne l’apprendront que bien plus tard.
        </p>
        <p>
          Dans <Link href="/campagne/scenarios/act-i/prison-escape">La Nuit sans témoins</Link>, le Thalmor attaque le fort pour reprendre le dossier et capturer Ammar. Il a ordre de tuer tous les témoins, les prisonniers compris. Les personnages profitent du désordre pour sortir de leurs cellules et doivent quitter le bâtiment avant qu’il ne s’écroule. Ils auront envie de récupérer leurs affaires, de prendre le dossier, de sauver Ammar et de dégager un jeune soldat coincé sous une poutre, mais ils n’auront pas le temps de tout faire. C’est aussi là qu’ils rencontrent la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière du Thalmor qui dirige l’attaque. Elle reviendra plusieurs fois, jusque dans le dernier acte.
        </p>
        <p>
          <Link href="/campagne/scenarios/act-i/the-pursuit">Les Collines qui chassent</Link> raconte la suite de la même nuit. Les personnages descendent du col et passent la frontière de Lenclume, poursuivis par les soldats de Larethil. Ils doivent tenir jusqu’au matin, car le Thalmor n’a pas le droit d’être là et rentrera avant le jour pour ne pas être vu. Ce que les joueurs ont fait au fort commence à compter. S’ils se sont fait un ennemi du capitaine qui le commandait, par exemple, des soldats de l’Empire les poursuivent aussi. Le scénario s’achève sur un moment calme, au lever du jour, où les personnages peuvent enfin se parler. Ne le sautez pas. Ils ont besoin d’une raison de rester ensemble et, bien souvent, ils la trouvent là.
        </p>
        <p>
          Au matin, ils arrivent à Puits-Maigre, un petit village au pied des collines. Le Thalmor y a déjà fait afficher un avis de recherche qui les décrit. <Link href="/campagne/scenarios/act-i/the-refuge">Le Maigre Refuge</Link> leur donne trois heures, dans le meilleur des cas, pour se faire soigner, convaincre des villageois méfiants et comprendre ce que contient le dossier. Ensuite, trois soldats du Thalmor déguisés en marchands viennent les chercher. Les personnages quittent le village avec deux noms, celui d’une archiviste et celui d’un courtier, qui peuvent tous les deux les aider à comprendre ces papiers. La première vit à Haltevoie, le second à Sentinelle. Ce sont deux grandes villes, et l’acte II commence dans celle que les joueurs choisissent.
        </p>
        <p>
          Comptez trois séances d’environ trois heures. À la fin, les personnages voyageront ensemble par choix, et vos joueurs auront très envie de prendre leur revanche sur Larethil.
        </p>
      </BookSection>

      <BookSection title="Ce que vos joueurs vont changer">
        <p>
          Gardez une feuille à côté de vous pendant ces trois séances, parce que certaines choses auront des conséquences longtemps après. Il y en a quatre à surveiller.
        </p>
        <p>
          La première est le dossier. Il contient trois feuillets : une liste d’achats de pièces dwemers, la position d’une ruine appelée l’Airain creux, que le groupe explorera à l’acte II, et un ordre signé de l’archimage Vaelion Sul, le grand adversaire de la campagne. Le groupe peut très bien perdre ce dossier. Dans ce cas, <Pnj slug="srifa">S’rifa</Pnj>, une contrebandière enfermée dans la cellule d’en face, aura réussi à voler le feuillet de la ruine avant qu’il ne disparaisse. Elle le donnera aux personnages au scénario 2 ou 3, et la campagne continue. S’rifa est une Khajiite, du peuple des hommes-chats. Beaucoup d’entre eux parlent d’eux-mêmes en disant leur nom au lieu de « je », et vous l’entendrez faire.
        </p>
        <p>
          La deuxième est le sort d’Ammar. Il peut finir l’acte libre, prisonnier de Larethil, ou mort, et les trois possibilités sont prévues. S’il est libre, c’est lui qui donne aux personnages les deux noms de l’acte II. S’il n’est plus là, S’rifa ou le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, qu’ils rencontrent à Puits-Maigre, reconnaîtra le cachet de cire du dossier et leur donnera les mêmes noms.
        </p>
        <p>
          La troisième est ce que le Thalmor sait d’eux. Trois personnes peuvent les décrire à leurs ennemis : <Pnj slug="warden-brolin">Brolin</Pnj>, le gardien des cachots, s’ils l’ont volé ou humilié ; Fenn, un jeune soldat déserteur qu’ils trouveront blessé dans les collines, s’ils l’abandonnent ; et l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj>, un espion du Thalmor qui les a peut-être vus de près au fort. Si l’un d’eux parle, les personnages seront plus faciles à reconnaître à Puits-Maigre, puis dans la grande ville de l’acte II.
        </p>
        <p>
          La dernière, ce sont les dettes. S’rifa et Riven Sloane rendent volontiers service, mais ils demandent en échange une faveur qu’ils viendront réclamer plus tard. Écrivez ces promesses quelque part, car vos joueurs les auront oubliées à ce moment-là.
        </p>
      </BookSection>

      <RuleBox title="Avec des personnages débutants" label="Conseil">
        <p>
          La difficulté d’un test s’écrit DD. C’est le total à atteindre avec un dé à vingt faces, auquel on ajoute la compétence du personnage. Dans cet acte, les DD vont de 8 à 13, avec un seul test à 15, quand on essaie d’arracher Ammar à ses gardiens dans la cour du fort. Un combat contre deux ou trois gardes se passe bien. Face à Larethil et à ses soldats, en revanche, le groupe n’a aucune chance, et il vaut mieux que les joueurs le comprennent avant d’attaquer. Dites-le franchement si nécessaire.
        </p>
        <p>
          Quand un test échoue, faites quand même avancer l’histoire. Chaque scénario de l’acte a un compteur qui mesure le temps ou l’avance qu’il reste au groupe, et un échec peut simplement le faire baisser. Vous pouvez aussi faire arriver quelqu’un. Une porte qui reste fermée arrête la partie, alors qu’un garde attiré par le bruit la relance.
        </p>
      </RuleBox>

      <RuleBox title="Pourquoi la frontière compte" label="Canon">
        <p>
          La Grande Guerre a opposé l’Empire au Domaine aldmeri, une trentaine d’années avant les événements de Skyrim. Pour obtenir la paix, l’Empire a accepté de céder une partie de Lenclume et a renoncé à défendre la province. Les Rougegardes ont continué à se battre sans son aide et ils ont fini par repousser le Domaine.
        </p>
        <p>
          Aujourd’hui, ni les soldats de l’Empire ni ceux du Thalmor n’ont donc le droit d’y entrer en armes. Voilà pourquoi les personnages ont intérêt à fuir dans cette direction, et pourquoi les soldats du Thalmor qui viennent les chercher à Puits-Maigre sont obligés de se déguiser.
        </p>
      </RuleBox>
    </BookPage>
  )
}
