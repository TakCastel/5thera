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
          Les personnages arrivent à la capitale de l’Empire avec les plans d’un navire capable d’aller jusqu’à la lune. Ils veulent le construire pour arriver là-haut avant le Thalmor, le parti qui dirige les Hauts-Elfes, sans savoir encore ce que ce dernier y cherche. En chemin, ils découvrent la réponse. Le Thalmor a reconstruit le Numidium, un colosse de métal qui défait le monde en marchant, et la seule machine capable de l’arrêter se trouve sur Masser, la plus grande des deux lunes.
        </p>
        <p>
          L’acte va donc d’une salle de négociation jusqu’au sol de la lune. Les joueurs y choisissent leurs alliés, vont chercher les pièces du navire et le défendent contre un saboteur. Chaque promesse faite pour gagner du temps ou du matériel leur sera rappelée à la fin de la campagne.
        </p>
      </BookSection>

      <BookSection title="Des évadés invités au palais">
        <p>
          Jusqu’ici, les personnages se cachaient. À l’acte I, ils se sont évadés d’une prison impériale pendant que le Thalmor la brûlait. À l’acte II, ils ont descendu une ruine des Dwemers, un peuple d’ingénieurs disparu, et ils en ont rapporté de quoi traverser le Vide, l’espace noir qui sépare leur monde de ses deux lunes. Ils ont la tablette où sont gravés les plans et la route, ou au moins le journal des ingénieurs. Ils ont sans doute aussi le fragment, un petit cristal bleu qui ouvre une machine sur Masser. Le journal ne dit pas laquelle.
        </p>
        <p>
          Ils viennent de passer trois semaines sur la route, et leur découverte a voyagé plus vite qu’eux. Leur contact de l’acte II avait écrit aux mages de la capitale pour annoncer leur visite. Au palais, on ouvre ces lettres. Des gens importants veulent maintenant les recevoir, et le Thalmor, qui a ses informateurs dans la maison, sait lui aussi qu’ils arrivent.
        </p>
        <ALire>
          <p>
            Il y a six semaines, on vous apportait de la soupe froide à travers des barreaux et personne, au-dehors, ne savait que vous étiez encore en vie. Aujourd’hui, vous êtes assis dans une salle chauffée. On vous a servi du vin. Les gens qui vous font face possèdent des forts et des flottes, et ils vous écoutent parler sans vous interrompre.
          </p>
          <p>
            Vous devriez être rassurés. Mais l’un d’eux a posé une feuille devant vous, avec une plume, et il la rapproche un peu chaque fois que vous reprenez votre souffle. Par la fenêtre, vous voyez un cavalier quitter la cour au galop, puis un deuxième. Vous n’avez pas encore dit oui, et l’on prévient déjà des gens que vous ne connaissez pas.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="La course vers le ciel">
        <TitreScenario id="act-iii/the-weight-of-thrones" />
        <p>
          À la Cité impériale, cinq personnes puissantes proposent d’aider le groupe à construire son navire. Nous les appelons les commanditaires. Aucun d’eux ne veut que le Thalmor soit seul sur la lune, et chacun demande quelque chose en échange. La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> commande l’armée. Le conseiller <Pnj slug="councilor-vicentius-daro">Vicentius Daro</Pnj> exige le secret, et c’est lui qui avait fait enfermer Ammar al-Rihad, l’homme qui avait volé le dossier de l’acte I. La magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> et l’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> appartiennent à deux assemblées de mages rivales. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, enfin, est l’envoyé d’une grande famille de Morrowind.
        </p>
        <p>
          Les joueurs ont deux jours pour décider avec qui ils s’allient. Ils peuvent négocier avec chacun, mentir ou refuser tout le monde. À la fin, ils s’installent dans une forteresse discrète, le bastion, à laquelle ils donnent un nom, et le chantier commence. Pour faire voler le navire, il faut encore une grosse pierre d’éthérium, le même cristal bleu que le fragment. Le registre des douanes en signale une à Anvil, un port de l’ouest. Elle appartenait au Thalmor, qui la faisait passer en fraude, et il voudra la reprendre.
        </p>

        <TitreScenario id="act-iii/storm-over-cyrodiil" />
        <p>
          Les personnages attendent depuis trois jours qu’on leur ouvre l’entrepôt d’Anvil quand la flotte des Hauts-Elfes attaque la ville. Ils défendent la porte du port ou vont détruire les machines de guerre installées sur la digue. Au cœur de la bataille, une voix sort de l’eau des seaux et des bassins pour demander aux habitants de se rendre. C’est celle de l’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, dont ils avaient lu le nom dans le dossier.
        </p>
        <p>
          Ils comprennent en chemin que cette attaque sert surtout à détourner l’attention. Pendant que la ville se bat, cinq hommes du Thalmor viennent voler la pierre. Au même moment, un bâtiment prend feu avec quarante habitants à l’intérieur. Les joueurs doivent choisir où ils courent, et c’est la scène à préparer avec le plus de soin. Ils repartiront toujours avec la pierre, mais elle sera fêlée s’il a fallu la repêcher. Le soir, la légate Serena les laisse partir à condition que son assistant, <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, aille vivre au bastion pour les aider et lui écrire.
        </p>

        <TitreScenario id="act-iii/the-rumor-of-walk-brass" />
        <p>
          Sur la route du retour, le groupe découvre ce que le Thalmor cachait à Alinor depuis le début de la campagne. Les pièces de la liste d’achats étaient celles du Numidium. Tiber Septim, le fondateur de l’Empire, avait autrefois conquis le continent avec ce géant, et l’archimage Vaelion vient de finir de le reconstruire. On ne peut pas le blesser. Il dérègle le monde autour de lui, au point que le groupe se réveille un matin avec deux souvenirs différents de la même nuit.
        </p>
        <p>
          En interrogeant des témoins, les personnages comprennent que le géant s’arrête chaque fois qu’on voit Masser dans le ciel. Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, que Caeso a envoyé au bastion, leur explique pourquoi. Les lunes obligent le monde à garder une seule histoire, et une très vieille machine installée sur Masser commande les lunes. Les anciens explorateurs l’appelaient la Clé du Treillis. Pendant un grand conseil, les alliés du groupe se disputent sur ce qu’il faudra en faire, puis on décide de partir.
        </p>

        <TitreScenario id="act-iii/dawn-of-cyrodiil" />
        <p>
          Il reste moins de trois semaines. Le navire, nommé l’Espoir de Cyrodiil, est presque prêt, car ses alliés ont retrouvé une vieille coque dwemer que l’Empire gardait dans un hangar sans l’avoir identifiée. Il manque trois pièces, et le groupe va les chercher dans un dépôt militaire, dans une bibliothèque hantée et dans un marais. Dans ce marais, il retrouve la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, l’officière qui avait attaqué le fort au scénario 1. Punie pour avoir laissé fuir les évadés, elle ramasse maintenant du matériel pour le navire de l’archimage Vaelion.
        </p>
        <p>
          À chaque retour, on s’aperçoit que quelque chose a été abîmé sur le chantier. Un employé serviable, <Pnj slug="saboteur-lucan-meroval">Lucan Meroval</Pnj>, est payé par le Thalmor. Les joueurs ont trois occasions de le démasquer. Pendant ce temps, l’armée ennemie cherche le bastion et s’en approche. L’archimage l’a voulu ainsi, parce qu’il a besoin que le groupe apporte le fragment sur la lune, dans un navire fini trop vite.
        </p>

        <TitreScenario id="act-iii/course-to-the-stars" />
        <p>
          Le soir où les deux lunes s’alignent, le navire décolle au milieu d’une tempête. La traversée dure toute la nuit. Il y a des heures calmes, où les personnages font connaissance avec l’équipage et disent ce qu’ils regardaient en quittant leur monde. Puis le chant de la grosse pierre attire des Daedra, les démons de cet univers, qui montent à bord. Au matin, le vaisseau se pose sur Masser ou s’y écrase, selon l’état dans lequel il arrive, et l’acte IV commence.
        </p>
      </BookSection>

      <BookSection title="Le soir où les lunes s’alignent">
        <p>
          La date du départ est le point que vos joueurs discuteront le plus, alors prenez le temps de bien la comprendre. Trois faits l’expliquent, et Irius les donne tous au scénario 10.
        </p>
        <p>
          D’abord, le colosse s’arrête quand on voit Masser. À la nouvelle lune, on ne la voit plus du tout. Il marchera donc plusieurs jours et plusieurs nuits de suite, et le monde n’aura plus le temps de se réparer derrière lui. Ensuite, ce sera la première nouvelle lune depuis qu’il est entier. La précédente est tombée le jour de la bataille d’Anvil, pendant qu’on lui posait sa dernière pièce, et c’est pour cela qu’elle n’avait rien détruit. Enfin, le journal des Dwemers dit que la route de la lune ne s’ouvre que le soir où les deux lunes s’alignent. Ce mois-ci, ce soir tombe deux jours avant la nouvelle lune. Le suivant viendra trop tard.
        </p>
        <p>
          Le navire part donc ce soir-là, quoi que fassent les joueurs. Ce qui dépend d’eux, c’est l’état du vaisseau et la distance qui sépare encore l’ennemi du bastion.
        </p>
        <RuleBox title="La solidité du navire et l’approche de l’armée" label="Règle">
          <p>
            La Coque mesure la solidité du vaisseau. Elle commence à 6 et perd 1 point à chaque avarie, sans descendre sous 2 avant le décollage. Une avarie est un défaut que le navire garde. Le groupe en récolte une s’il a refusé tous les commanditaires, si la pierre d’Anvil s’est fêlée ou si le saboteur a pu agir sans être vu. Le scénario 11 en ajoute d’autres. Il faut au moins 2 points de Coque pour pouvoir rentrer de la lune.
          </p>
          <p>
            L’horloge commence au scénario 10. C’est un cercle divisé en huit cases, qui mesure l’approche de l’armée du Domaine aldmeri, l’État des Hauts-Elfes. Il y en a neuf si les personnages ont gardé la dépêche de Livia, une messagère rencontrée au scénario 10, parce que cette lettre permet de détourner l’armée. Vous cochez une case quand le groupe perd du temps. Le scénario 10 en coche deux au maximum, et les trois voyages du scénario 11 en prennent cinq. Au début du scénario 11, effacez une case si au moins deux commanditaires sont encore alliés du groupe, et cochez-en une si celui qui prête le bastion a rompu l’accord.
          </p>
          <p>
            Quand toutes les cases sont cochées, l’agent Vaelor donne l’adresse du bastion à l’armée, qui l’encercle. Le groupe termine tout de même ses voyages, mais le vaisseau devra partir sous les tirs et subira une avarie. Cela n’arrive pas si les personnages ont fait attaquer Alinor, la capitale ennemie, car cette armée est alors restée chez elle.
          </p>
          <p>
            Pendant cet acte, les DD vont de 12 à 17 et les compétences peuvent monter jusqu’à 8. À la fin du dernier scénario, chaque personnage gagne un +1 supplémentaire.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Un toit et des promesses">
        <BookHeading>Cinq feuilles pour cinq alliés</BookHeading>
        <p>
          Prenez une feuille pour chacun des commanditaires du scénario 8. Écrivez-y ce qu’il a donné au groupe, ce qu’on lui a promis et ce qu’il ne pardonnerait pas. Tous les alliés dont l’accord tient encore donnent un avantage au cours de l’acte, et ils reviennent au scénario 15, le dernier de la campagne, pour demander des comptes. Vos joueurs seront stupéfaits qu’on leur rappelle une phrase lâchée deux mois plus tôt.
        </p>
        <p>
          Quel que soit leur choix, trois personnes se retrouvent au bastion. Caeso y vit parce que Serena l’a imposé. Calara et Silene finissent par y travailler ensemble, car Calara propose une trêve à sa rivale quand elle apprend ce qu’est le Numidium.
        </p>
        <BookHeading>La première maison du groupe</BookHeading>
        <p>
          Soignez le bastion. Les personnages y reviennent aux scénarios 10 et 11, et plus ils y seront attachés, plus le sabotage leur fera mal. Donnez un nom au cuisinier, laissez les joueurs choisir leurs chambres, et reparlez des détails qu’ils inventent, comme une porte qui grince.
        </p>
        <BookHeading>La petite pierre et la grosse</BookHeading>
        <p>
          Une confusion revient à presque toutes les tables, parce qu’il y a deux pierres d’éthérium. La petite, qu’on appelle le fragment, vient de l’Airain creux, la ruine de l’acte II. C’est une clé, qui servira sur Masser à mettre en marche la vieille machine. La grosse vient d’Anvil. On l’appelle le cœur du vaisseau, et elle le fait voler. Rapprochez les deux dans une scène au bastion. Elles se mettent à vibrer ensemble, la petite avec un son plus aigu, et vos joueurs ne les mélangeront plus.
        </p>
        <p>
          La machine de Masser a elle aussi deux noms. Les Mananautes, les explorateurs que l’Empire envoyait autrefois dans le ciel, l’appelaient la Clé du Treillis. Son nom le plus ancien est le Pylône d’Aetherius, et le groupe le lit au scénario 11 sur une carte du ciel. C’est bien la même chose.
        </p>
        <BookHeading>Un géant qu’on aperçoit à peine</BookHeading>
        <p>
          Montrez le Numidium le moins possible. Au scénario 8, un personnage raconte seulement qu’une patrouille a vu un bras de métal dans la brume, car le colosse apparaissait déjà par morceaux pendant qu’on l’assemblait. Il est absent de la bataille du scénario 9, même si vos joueurs s’attendent à l’y voir. Au scénario 10, ils aperçoivent son genou, et surtout ce qui arrive aux gens après son passage. Des témoins qui se contredisent inquiètent bien plus qu’une description complète.
        </p>
      </BookSection>

      <BookSection title="Un dernier regard avant l’envol">
        <p>
          Gardez un quart d’heure, juste avant le décollage du scénario 12, pour faire le point avec la table. Il faut savoir dans quel état est le vaisseau, qui embarque et qui reste au sol. Rappelez aussi pourquoi l’on part, puisque Masser est la seule chose qui arrête le colosse et que dans deux jours on ne la verra plus. Redites enfin ce que le groupe a promis de faire de la Clé du Treillis, car certains alliés veulent la détruire et d’autres la garder.
        </p>
        <p>
          Demandez ensuite à chaque joueur ce que son personnage regarde en dernier en quittant son monde. Cela peut être une ville, un visage ou le toit du bastion. Notez les réponses, que le scénario 12 appelle des ancres. Elles serviront à l’acte IV, quand le groupe verra Nirn tout entière depuis la lune et que la maison lui paraîtra très loin.
        </p>
      </BookSection>
    </BookPage>
  )
}
