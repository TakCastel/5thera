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

export const metadata: Metadata = { title: 'Acte IV. Le Bastion des étoiles' }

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
  const act = getAct('act-iv')!
  return (
    <BookPage>
      <Hero art="act-iv" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Trois scénarios, trois à quatre séances.</p>

      <BookSection title="Présentation">
        <p>
          Les personnages viennent d’atteindre Masser, la grande lune rouge, une plaine de cendre sans air ni vent. Ils y cherchent le Pylône d’Aetherius, une machine très ancienne, la seule qui puisse arrêter le Numidium, le géant de métal en marche vers la capitale de l’Empire.
        </p>
        <p>
          Ils ont un jour et une nuit pour la trouver et la réveiller. L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, l’adversaire principal de la campagne, a décollé quelques heures après eux et suit leur navire. Il veut s’emparer de la même machine, mais il a besoin de la clé que transporte le groupe.
        </p>
        <p>
          Une fois Vaelion vaincu, le groupe doit choisir entre deux façons d’arrêter définitivement le géant, qui ont toutes deux un prix très élevé. La campagne se conclut par le retour des personnages, si celui-ci est possible, et par un épilogue situé un an plus tard.
        </p>
      </BookSection>

      <BookSection title="Contexte">
        <BookHeading>Le Pylône</BookHeading>
        <p>
          À l’acte III, les personnages ont compris que les deux lunes maintiennent le monde dans une seule histoire, comme une corde retient un bateau à son quai, et que le Numidium mêle les histoires sur son passage. Le géant s’arrête lorsque Masser est visible. Or la nouvelle lune commence le lendemain, et Masser disparaîtra du ciel pendant trois jours.
        </p>
        <p>
          Le Pylône commande les lunes et peut retenir le géant à leur place. Sa clé est le fragment, le petit cristal bleu trouvé dans la ruine de l’acte II, qui suffit à l’alimenter pendant une nuit. Ensuite, la machine ne fonctionne que si quelqu’un reste assis dans le siège de pierre placé à son pied. Si cette personne se lève, tout s’arrête.
        </p>
        <BookHeading>L’observatoire et Jazhira</BookHeading>
        <p>
          Il y a des siècles, une quarantaine de personnes se sont établies sur Masser avec leurs enfants. Il y avait parmi elles des Khajiits, le peuple des hommes-chats, pour qui les lunes sont sacrées, et des Mananautes, les explorateurs que l’Empire envoyait dans le ciel. Sur Nirn, personne n’a jamais su ce qu’elles étaient devenues. Elles vivaient dans un observatoire enfoui sous la cendre, juste au-dessus du Pylône. C’est le « Bastion des étoiles » qui donne son titre à l’acte.
        </p>
        <p>
          La machine leur fournissait de l’air. Les habitants se relayaient dans le siège, et un cristal semblable au fragment la maintenait éveillée pendant qu’ils changeaient de place. Lorsque la nourriture a manqué, la moitié d’entre eux est partie chercher du grain à bord du seul navire. Mais celui-ci avait besoin du cristal pour voler, et sans cristal, plus personne ne pouvait être relayé. Quelqu’un devait occuper le siège sans interruption jusqu’à leur retour, prévu deux mois plus tard. La pilote, une Khajiite nommée Jazhira, s’est portée volontaire.
        </p>
        <p>
          Le navire n’est jamais revenu, et Jazhira est restée dans le siège toute sa vie pour que les autres puissent respirer. Son squelette s’y trouve encore, un châle bleu sur les épaules. Son fantôme occupe le dortoir, où il recoud des hamacs d’enfants en guettant le navire, sans avoir vraiment conscience de sa mort.
        </p>
        <p>
          Jazhira ignore que Nisha et Zaïra, deux petites filles parties à bord de ce navire, sont arrivées vivantes sur Nirn, où Nisha a encore des descendants. Les personnages peuvent le découvrir pendant l’épilogue.
        </p>
        <BookHeading>Les intentions de Vaelion</BookHeading>
        <p>
          Vaelion enseignait la magie. Pendant la guerre contre l’Empire, l’armée des Hauts-Elfes lui a demandé ses meilleurs élèves. Il en a désigné soixante, dont quatre seulement sont revenus. Ils sont aujourd’hui ses gardes et l’ont accompagné sur la lune.
        </p>
        <p>
          Il veut utiliser le Pylône pour imposer au monde une autre histoire, sans Empire et sans guerre, dans laquelle les cinquante-six autres seraient encore en vie. Des millions de personnes nées grâce à l’Empire n’auraient alors jamais existé. Il le sait et préfère ne pas en parler.
        </p>
        <p>
          À son arrivée, il cherche d’abord à convaincre les personnages. Interprétez-le comme un homme sincère, triste et sûr de lui, dont les arguments méritent réflexion.
        </p>
      </BookSection>

      <BookSection title="Commencer l’acte">
        <p>
          Le navire vient de se poser ou de s’écraser, et ses occupants sont encore à l’intérieur. Lisez ou paraphrasez le texte suivant.
        </p>
        <ALire>
          <p>
            Plus rien ne vibre. Pour la première fois depuis la veille, vous entendez votre propre respiration. Une tasse glisse d’un banc et tombe avec une telle lenteur que quelqu’un a le temps de tendre la main dessous.
          </p>
          <p>
            Derrière la vitre, la cendre rouge soulevée par le navire retombe grain par grain. Le soleil brille dans un ciel noir rempli d’étoiles. Autour de vous, on resserre des sangles et on vérifie des gourdes. « On y va ? » demande une voix, près du levier de la passerelle.
          </p>
        </ALire>
        <p>
          Demandez à chaque joueur ce que fait son personnage avant l’ouverture de la passerelle, puis passez au scénario 13.
        </p>
      </BookSection>

      <BookSection title="Déroulement">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          Sur Masser, les personnages sautent trois fois plus haut que sur Nirn, mais ne peuvent respirer que dans la bulle d’une lanterne magique, dont la réserve d’air s’épuise peu à peu. Ils doivent donc choisir les lieux qu’ils ont le temps de visiter. Sous la cendre, ils trouvent l’entrée de l’observatoire, puis le fantôme de Jazhira, qui leur demande des nouvelles du navire.
        </p>
        <p>
          En apprenant d’elle à quoi sert le siège, ils comprennent que l’un d’eux devra peut-être y rester. À la fin du scénario, ils ouvrent le puits qui descend au Pylône. S’ils s’y engagent aussitôt, ils sont fatigués mais devancent Vaelion. S’ils se reposent, ils recouvrent toutes leurs forces, mais Vaelion les rattrape.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          La bataille finale de la campagne se déroule autour de la machine. Pour la réveiller, le groupe doit pousser de grands anneaux de pierre et régler le cristal dans son encoche. Un personnage pose ensuite la main sur la colonne en se concentrant sur le monde qu’il connaît.
        </p>
        <p>
          Vaelion et ses gardes arrivent avant la fin de l’opération. L’archimage tente de convaincre les personnages de lui laisser la machine, puis se bat pour la prendre. Le combat cesse lorsqu’elle se réveille. Loin de là, sur Nirn, le Numidium se fige, un pied levé au-dessus d’un village.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          Le géant reste immobile jusqu’au lever du jour. Le groupe a donc la nuit pour enterrer les morts, réparer le navire et parler avec les survivants des deux camps. Le <Pnj slug="mananaut-savant-irius-quill">savant Irius Quill</Pnj> et la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, deux alliés venus avec lui, exposent le prix de chaque solution. Si l’un d’eux est mort, l’autre s’en charge seul.
        </p>
        <p>
          Une fois la décision prise et le voyage de retour joué, passez à l’épilogue, un an plus tard, et consacrez une courte scène à chaque personnage. Prévoyez une séance longue.
        </p>
      </BookSection>

      <BookSection title="Les fins possibles">
        <p>
          La campagne propose deux solutions, et se termine par une catastrophe si le groupe n’en choisit aucune. Les joueurs doivent connaître le prix de chacune avant de se décider.
        </p>
        <BookHeading>Détruire la machine</BookHeading>
        <p>
          Pendant cette nuit, le Pylône retient à la fois le géant et les lunes. Le détruire brise définitivement le géant, et tous les personnages peuvent rentrer.
        </p>
        <p>
          Les lunes subissent elles aussi le choc. La mer, qui suit leurs mouvements, submerge des ports entiers. La magie s’affaiblit pendant des années, et des malades que des sorts maintenaient en vie meurent. En tombant, le géant écrase le village situé sous son pied, dont les habitants ont eu la nuit pour partir.
        </p>
        <p>
          Il faut le détruire avant l’aube. Au lever du jour, la machine libère le géant, et sa destruction n’atteindrait plus que les lunes. Si quelqu’un accepte de prendre place dans le siège, le groupe gagne trois jours pour faire évacuer quelques ports. Le troisième jour, cette personne peut encore quitter la lune par un portail pendant qu’un compagnon détruit la machine. Plus tard, la destruction la tuerait.
        </p>
        <BookHeading>Désigner un gardien</BookHeading>
        <p>
          La machine peut aussi être réglée pour démonter le géant pièce par pièce, presque sans effet sur Nirn. Un volontaire, personnage ou allié, prend alors la place de Jazhira et y reste jusqu’à sa mort. Il devient le gardien.
        </p>
        <p>
          Si le gardien se lève, ou s’il meurt sans successeur, le géant se reconstruit. Une autre personne peut prendre sa place, mais pas avant un an. Pendant l’échange, c’est le cristal qui maintient la machine éveillée. Or la nuit de la bataille l’aura vidé, et il met un an à se recharger. Comme le géant obéit à la personne assise, le groupe doit choisir quelqu’un en qui il a confiance.
        </p>
        <p>
          Si Vaelion est vivant, il se propose. Il tiendrait parfaitement ce rôle, mais s’en servirait pour achever son œuvre. Si aucun joueur ne l’interroge sur ses intentions, un allié le fait à voix haute, et Vaelion ne ment pas. Le laisser sur la lune avec un autre gardien reste dangereux. Nul ne peut arracher un gardien à son siège, mais Vaelion pourrait le tuer et prendre sa place.
        </p>
        <BookHeading>Ne rien décider</BookHeading>
        <p>
          Si le jour se lève sans que le groupe ait agi, le géant se remet en marche. Trois jours plus tard, le monde que les personnages connaissaient n’existe plus. Avant d’en arriver là, prévenez clairement les joueurs.
        </p>
      </BookSection>

      <BookSection title="Informations à réunir">
        <p>
          Avant le scénario 13, relisez vos notes et répondez aux cinq questions suivantes.
        </p>
        <BookHeading>Le navire peut-il repartir ?</BookHeading>
        <p>
          Une Coque d’au moins 2 est nécessaire pour le retour. Si elle est de 0 ou 1, le groupe devra réparer le navire ou trouver un autre moyen de quitter la lune.
        </p>
        <BookHeading>Qui accompagne le groupe ?</BookHeading>
        <p>
          Chaque allié qui descend dans la salle du Pylône aide le groupe une fois pendant la bataille. Au scénario 15, les personnages peuvent aussi demander à l’un d’eux de devenir le gardien. Aucun ne le propose de lui-même.
        </p>
        <BookHeading>Quels événements influencent la bataille finale ?</BookHeading>
        <p>
          Relevez les événements qui se sont produits au cours de votre partie. Tous ont un effet au scénario 14.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Événement</th>
                <th>Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Larethil, la justicière qui avait attaqué la prison, est repartie libre du marais au scénario 11.</td>
                <td>Elle combat aux côtés de Vaelion.</td>
              </tr>
              <tr>
                <td>Ses soldats ont emporté le verre de garde, les plaques enchantées du marais.</td>
                <td>Le navire de Vaelion tire deux fois sur la salle au lieu d’une.</td>
              </tr>
              <tr>
                <td>La marque gravée par un officier des démons sur la porte du cœur du navire, au scénario 12, brille encore.</td>
                <td>Elle guide Vaelion. Le groupe perd un tour d’avance.</td>
              </tr>
              <tr>
                <td>Lucan, le saboteur, a été fait prisonnier au scénario 11.</td>
                <td>Le groupe a emporté des câbles. S’il s’en sert pour barrer le puits au scénario 13, il gagne un tour d’avance.</td>
              </tr>
              <tr>
                <td>Le Thalmor connaît la route de la lune, car la tablette a été perdue ou recopiée au scénario 7, ou recopiée par une espionne au scénario 8.</td>
                <td>Vaelion et ses gardes agissent avant les personnages au premier tour.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BookHeading>Quelle est l’ancre de chaque personnage ?</BookHeading>
        <p>
          L’ancre est le lieu ou la personne que chacun a cherché du regard en quittant Nirn, au scénario 12. Lorsqu’un personnage rate un jet de Sang-froid, un compagnon peut nommer son ancre à voix haute, ce qui annule le malus. Au cours de la dernière nuit, la machine peut exiger de quelqu’un qu’il oublie la sienne.
        </p>
        <BookHeading>Quelles promesses le groupe a-t-il faites ?</BookHeading>
        <p>
          Reprenez les promesses faites aux cinq puissants de la capitale au scénario 8, et ce que le groupe leur a dit de la machine au scénario 10. Pendant la traversée, un personnage a aussi pu donner son nom à un officier des démons pour qu’il renonce à marquer le navire. Ajoutez-y ce que le groupe promet à Jazhira. Tous peuvent réapparaître dans l’épilogue.
        </p>
      </BookSection>

      <BookSection title="Mener cet acte">
        <RuleBox title="Difficulté" label="Règle">
          <p>
            Les DD de cet acte vont de 12 à 16, et une compétence peut atteindre 10.
          </p>
          <p>
            Pendant la bataille du scénario 14, un jet raté n’annule jamais les progrès déjà accomplis sur la machine. Le personnage est blessé ou perd quelque chose, et l’action se poursuit.
          </p>
        </RuleBox>
        <RuleBox title="Éléments issus des jeux" label="Canon">
          <p>
            Selon les livres présents dans les jeux, les lunes sont les restes d’un dieu mort, Lorkhan, dont le cœur devait animer le Numidium. Les Mananautes et les Oiseaux du soleil, les navires volants des elfes, proviennent également des jeux.
          </p>
        </RuleBox>
        <RuleBox title="Éléments issus de textes annexes" label="Apocryphe">
          <p>
            Michael Kirkbride, l’un des auteurs des jeux, a écrit en marge de ceux-ci des textes où le Numidium détruit le monde et où les survivants se réfugient sur les lunes. Cette catastrophe, appelée Landfall, a inspiré la fin la plus sombre de la campagne.
          </p>
        </RuleBox>
        <RuleBox title="Éléments inventés" label="Invention de campagne">
          <p>
            Le Pylône, l’observatoire et Jazhira n’apparaissent dans aucun jeu. Au scénario 14, une scène facultative fait également intervenir un second géant, piloté par le héros du jeu Morrowind. Elle s’adresse surtout aux joueurs qui connaissent ce jeu et peut être omise.
          </p>
        </RuleBox>
        <RuleBox title="Poursuivre l’aventure" label="Conseil">
          <p>
            Les deux solutions peuvent servir de point de départ à une nouvelle campagne. S’il y a un gardien sur la lune, il faudra un jour le remplacer. Si la machine est détruite, une génération grandit presque sans magie, sous une lune fendue. À la fin de la dernière séance, demandez aux joueurs laquelle de ces situations ils aimeraient explorer.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
