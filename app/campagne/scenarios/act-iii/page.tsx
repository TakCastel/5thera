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

export const metadata: Metadata = { title: 'Acte III. L’Ombre du Numidium' }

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
  const act = getAct('act-iii')!
  return (
    <BookPage>
      <Hero art="act-iii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Cinq scénarios, soit cinq ou six séances.</p>

      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à la capitale avec les plans d’un navire pour la lune. Ils veulent y arriver avant le Thalmor, sans savoir ce qu’il va y chercher.
        </p>
        <p>
          En chemin, ils comprennent. Le Thalmor a remis debout le Numidium, un colosse de métal qui défait le monde en marchant. La seule machine capable de l’arrêter se trouve sur Masser. Il faut des alliés, des pièces, un vaisseau, et les joueurs vont devoir faire des promesses qu’on leur rappellera.
        </p>
      </BookSection>

      <BookSection title="Des évadés invités au palais">
        <p>
          Jusqu’ici, le groupe se cachait. Son contact a écrit aux mages de la capitale pour annoncer sa visite, et au palais on ouvre le courrier. Des gens puissants veulent le recevoir. Le Thalmor a des oreilles dans la maison et sait qu’il arrive.
        </p>
        <p>
          Cinq puissants proposent leur aide. Dans ces pages, on les appelle les commanditaires. La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande l’armée. Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj> exige le secret. Il avait fait enfermer Ammar au scénario 1. La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> et l’<Pnj slug="whisper-agent-silene-noct">espionne Silene Noct</Pnj> viennent de deux assemblées de mages rivales. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> parle pour une grande famille de Morrowind.
        </p>
        <ALire>
          <p>
            Il y a six semaines, vous mangiez de la soupe froide derrière des barreaux. Aujourd’hui, on vous a servi du vin dans une salle chauffée. En face de vous sont assis des gens qui possèdent des forts et des flottes. Ils vous écoutent.
          </p>
          <p>
            L’un d’eux a posé une feuille devant vous, avec une plume. Il la rapproche un peu chaque fois que vous reprenez votre souffle. Dans la cour, un cavalier part au galop.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Une voix dans l’eau d’Anvil">
        <p>
          Pendant la bataille d’Anvil, une voix sort de l’eau des seaux et demande aux habitants de se rendre. C’est l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>. Les joueurs avaient lu son nom dans le dossier.
        </p>
        <p>
          Le groupe repart toujours avec la pierre. Elle est intacte s’il arrête les voleurs sur le quai ou coule leur chaloupe dans le port, et fêlée si la chaloupe se retourne plus loin. Le soir, Serena laisse partir tout le monde à une condition. Son secrétaire, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, vivra au bastion pour les aider et lui écrire.
        </p>
        <p>
          Peu après, les personnages découvrent le Numidium. Tiber Septim, le fondateur de l’Empire, avait conquis le continent avec ce géant. Vaelion vient de finir de le reconstruire avec les pièces de la liste d’achats.
        </p>
        <p>
          Pour le navire, les alliés du groupe ont retrouvé une vieille coque dwemer. L’Empire la gardait dans un hangar sans savoir ce que c’était.
        </p>
      </BookSection>

      <BookSection title="La course vers le ciel">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          Le groupe a deux jours pour écouter les cinq commanditaires et choisir ses alliés. Il peut mentir, ou refuser tout le monde. Il s’installe ensuite dans une forteresse discrète, le bastion, et le chantier commence.
        </p>
        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          Une grosse pierre d’éthérium dort à la douane d’Anvil quand la flotte des Hauts-Elfes attaque le port. Cinq hommes du Thalmor viennent la voler. Au même moment, un bâtiment brûle avec quarante habitants dedans, et les joueurs doivent choisir où courir.
        </p>
        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          Sur la route du retour, le groupe croise le Numidium. Le lendemain, les personnages n’ont pas tous le même souvenir de la nuit. Ils remarquent aussi que le géant s’arrête dès qu’on voit Masser.
        </p>
        <p>
          Au bastion, le <Pnj slug="mananaut-savant-irius-quill">savant Irius Quill</Pnj> explique pourquoi. Les alliés se disputent au sujet de la machine de la lune, puis on fixe la date du départ.
        </p>
        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          Il reste moins de trois semaines pour finir le navire, et il manque trois pièces. Il faut aller les chercher dans un dépôt militaire, une bibliothèque hantée et un marais où attend la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>.
        </p>
        <p>
          Pendant ce temps, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj> abîme le navire pour le compte du Thalmor. Il vient d’être embauché et tout le monde le trouve très serviable. Les joueurs ont trois occasions de le démasquer.
        </p>
        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          Le navire décolle dans la tempête et traverse le Vide toute la nuit. Le chant de la pierre attire des Daedra, les démons de cet univers, qui montent à bord. Entre deux dangers, on a des heures calmes pour parler. Au matin, il se pose sur Masser ou il s’y écrase.
        </p>
      </BookSection>

      <BookSection title="Le soir où les lunes s’alignent">
        <p>
          Vos joueurs demanderont pourquoi il faut partir ce soir-là. Irius leur répond au scénario 10.
        </p>
        <p>
          Les lunes obligent le monde à garder une seule histoire, et le colosse s’arrête quand on voit Masser. À la nouvelle lune, on ne la voit plus. Il marchera trois jours de suite et le monde ne s’en remettra pas. Ce sera sa première nouvelle lune. À la précédente, pendant la bataille d’Anvil, on lui posait encore sa dernière pièce.
        </p>
        <p>
          La route de la lune, elle, ne s’ouvre que le soir où les deux lunes s’alignent. Ce mois-ci, c’est deux jours avant la nouvelle lune. Le mois prochain, il sera trop tard. Le navire part donc ce soir-là, quoi qu’il arrive, en plus ou moins bon état.
        </p>
        <p>
          Vaelion compte là-dessus. Il veut que le groupe lui apporte le fragment sur la lune, dans un navire trop abîmé pour repartir. Son armée approche pour les obliger à bâcler le chantier.
        </p>
        <RuleBox title="La solidité du navire et l’approche de l’armée" label="Règle">
          <p>
            <strong>La Coque.</strong> Elle commence à 6 et perd 1 point par avarie, sans descendre sous 2 avant le décollage. Il en faut 2 pour rentrer de la lune.
          </p>
          <p>
            <strong>Les avaries.</strong> Une si le groupe a refusé tous les commanditaires, une si la pierre d’Anvil est fêlée, une si le saboteur a agi sans être vu. Le scénario 11 en ajoute d’autres.
          </p>
          <p>
            <strong>L’horloge.</strong> Elle démarre au scénario 10 avec huit cases, ou neuf si le groupe a gardé la dépêche de la messagère Livia. Cochez-en une quand il perd du temps, deux au maximum pendant le scénario 10. Les trois voyages du scénario 11 en prennent cinq.
          </p>
          <p>
            <strong>Au début du scénario 11.</strong> Effacez une case si au moins deux commanditaires sont encore alliés. Cochez-en une si celui qui prête le bastion a rompu l’accord.
          </p>
          <p>
            <strong>Quand tout est coché.</strong> L’espion Vaelor a trouvé le bastion et l’armée l’encercle. Le groupe finit ses voyages, mais le navire part sous les tirs et subit une avarie. Si le groupe a fait attaquer Alinor au scénario 10, cette armée est rentrée défendre la ville et il ne se passe rien.
          </p>
          <p>
            Les DD vont de 12 à 16 et les compétences montent jusqu’à 8. À la fin du scénario 12, chacun gagne un +1 supplémentaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Un toit et des promesses">
        <BookHeading>Cinq feuilles pour cinq alliés</BookHeading>
        <p>
          Prenez une feuille par commanditaire. Écrivez ce qu’il a donné, ce qu’on lui a promis et ce qu’il ne pardonnerait pas. Un allié dont l’accord tient encore donne un avantage pendant l’acte. Au scénario 15, ils reviennent tous demander des comptes.
        </p>
        <p>
          Quel que soit le choix du groupe, Caeso, Calara et Silene finissent au bastion. Quand Calara apprend ce qu’est le Numidium, elle propose une trêve à sa rivale.
        </p>
        <BookHeading>La première maison du groupe</BookHeading>
        <p>
          Soignez le bastion. Laissez les joueurs lui trouver un nom et choisir leurs chambres. Baptisez le cuisinier. Plus ils aimeront l’endroit, plus le sabotage leur fera mal.
        </p>
        <BookHeading>La petite pierre et la grosse</BookHeading>
        <p>
          Il y a deux pierres d’éthérium, et tout le monde les confond. La petite, le fragment, vient de l’Airain creux et mettra en marche la machine de la lune. La grosse vient d’Anvil et fait voler le navire. On l’appelle le cœur du vaisseau.
        </p>
        <p>
          Posez les deux un soir sur la même table. Elles se mettent à vibrer ensemble, la petite plus aiguë que la grosse.
        </p>
        <p>
          La machine a aussi deux noms. Les Mananautes, les anciens explorateurs du ciel de l’Empire, l’appelaient la Clé du Treillis. Au scénario 11, une carte lui donne son nom le plus ancien, le Pylône d’Aetherius.
        </p>
        <BookHeading>Un géant qu’on aperçoit à peine</BookHeading>
        <p>
          Montrez le Numidium le moins possible. Au scénario 8, une patrouille a vu un bras de métal dans la brume. À Anvil, il n’est pas là. Au scénario 10, le groupe aperçoit un genou, et surtout des témoins qui ne racontent pas la même nuit.
        </p>
      </BookSection>

      <BookSection title="Un dernier regard avant l’envol">
        <p>
          Avant le décollage, gardez un quart d’heure pour faire le point. Dans quel état est le navire ? Qui embarque ? Qu’a-t-on promis de faire de la machine ? Certains alliés veulent la détruire, d’autres la garder.
        </p>
        <p>
          Demandez ensuite à chaque joueur ce que son personnage regarde en dernier. Une ville, un visage, le toit du bastion. Notez les réponses. On les appelle des ancres, et elles serviront sur la lune.
        </p>
      </BookSection>
    </BookPage>
  )
}
