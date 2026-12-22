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
          Comme souvent dans les Elder Scrolls, tout commence en prison. Vos joueurs se réveillent dans les cellules de Fort Brisegrès, une garnison oubliée entre Cyrodiil et Lenclume, et chacun d’eux vous dira pourquoi il est là. Ils ne se connaissent pas, et ils ignorent qu’à l’étage, on cache un homme nommé <Pnj slug="ammar-al-rihad">Ammar al-Rihad</Pnj>, qui a volé au Thalmor un dossier très compromettant.
        </p>
        <p>
          Dans <Link href="/campagne/scenarios/act-i/prison-escape">La Nuit sans témoins</Link>, le Thalmor vient le reprendre. Il attaque le fort en plein orage, avec l’intention de ne laisser personne raconter ce qui s’est passé, et vos joueurs profitent du désordre pour sortir de leurs cellules. Le bâtiment s’écroule un peu plus à chaque erreur. Ils auront envie de récupérer leurs affaires, de mettre la main sur le dossier, de sauver Ammar et d’aider un gamin coincé sous une poutre, mais ils n’auront pas le temps de tout faire. C’est aussi là qu’ils rencontrent la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui dirige l’attaque et qu’ils reverront jusqu’à la fin de la campagne.
        </p>
        <p>
          Vient ensuite une nuit de fuite, dans <Link href="/campagne/scenarios/act-i/the-pursuit">Les Collines qui chassent</Link>. Il faut descendre du col et passer la frontière avant l’aube, avec des soldats derrière soi. Ce que les joueurs ont fait au fort commence à compter, puisque ceux qu’ils ont aidés ou humiliés décident de qui leur court après. Le scénario s’achève sur un moment calme, au lever du jour, où les personnages peuvent enfin se parler. Ne le sautez pas. Ils ont besoin d’une raison de rester ensemble et, bien souvent, ils la trouvent là.
        </p>
        <p>
          Au matin, ils arrivent à Puits-Maigre, et leur description est déjà affichée près du puits. <Link href="/campagne/scenarios/act-i/the-refuge">Le Maigre Refuge</Link> leur donne trois heures, dans le meilleur des cas, pour se faire soigner, convaincre des villageois méfiants et comprendre ce que contient ce dossier. Puis trois marchands bien aimables viennent demander après eux. Ils repartent avec le nom d’un contact, sur la route de Haltevoie ou sur celle de Sentinelle, et c’est leur choix qui lance l’acte II.
        </p>
        <p>
          Comptez trois séances d’environ trois heures. Si tout se passe bien, les personnages voyageront désormais ensemble par choix, et vos joueurs auront envie de revoir Larethil pour lui rendre la monnaie de sa pièce.
        </p>
      </BookSection>

      <BookSection title="Ce que vos joueurs vont changer">
        <p>
          Gardez une feuille à côté de vous pendant ces trois séances, parce que certaines choses auront des conséquences longtemps après. La première est le dossier. Il contient trois feuillets : une liste d’achats de pièces dwemers, la position d’une ruine appelée l’Airain creux, et un ordre signé de l’archimage Vaelion Sul. Le groupe peut très bien le perdre. Dans ce cas, <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière de la cellule d’en face, aura réussi à sauver le feuillet de la ruine, et la campagne continue.
        </p>
        <p>
          La deuxième est le sort d’Ammar, qui peut finir l’acte aux côtés des personnages, prisonnier de Larethil, ou mort. Ne forcez rien. S’il n’est plus là, quelqu’un d’autre reconnaîtra le cachet du dossier et leur donnera les mêmes noms.
        </p>
        <p>
          Notez aussi qui peut les décrire. Le geôlier <Pnj slug="warden-brolin">Brolin</Pnj> les a vus de près, l’<Pnj slug="operative-elyndor">agent Elyndor</Pnj> aussi, sans oublier Fenn, un jeune déserteur qu’ils croiseront dans les collines. Moins ces trois-là parleront, plus l’arrivée en ville sera tranquille. Enfin, S’rifa et le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj> rendent volontiers service contre une promesse. Écrivez ces promesses quelque part, vos joueurs les auront oubliées quand on viendra les leur rappeler.
        </p>
      </BookSection>

      <RuleBox title="Avec des personnages débutants" label="Conseil">
        <p>
          Les difficultés de l’acte vont de 8 à 13, avec un seul test à 15, dans la cour du fort. Un combat contre deux ou trois gardes se passe bien. Face à Larethil et à son escorte, en revanche, le groupe n’a aucune chance, et il vaut mieux que les joueurs le comprennent avant de charger. Dites-le franchement si nécessaire.
        </p>
        <p>
          Quand un test échoue, faites quand même avancer l’histoire. Cochez un cran, demandez un prix ou faites arriver quelqu’un. Une porte qui reste fermée arrête la partie, alors qu’un garde qui arrive au mauvais moment la relance.
        </p>
      </RuleBox>

      <RuleBox title="Pourquoi la frontière compte" label="Canon">
        <p>
          Pour obtenir la paix après la Grande Guerre, l’Empire a renoncé à Lenclume. Les Rougegardes ont continué à se battre sans son aide et ils ont fini par repousser le Domaine aldmeri. Ni la Légion ni le Thalmor n’y sont donc chez eux. Voilà pourquoi il vaut la peine de fuir dans cette direction, et pourquoi les éclaireurs du scénario 3 doivent se déguiser.
        </p>
      </RuleBox>
    </BookPage>
  )
}
