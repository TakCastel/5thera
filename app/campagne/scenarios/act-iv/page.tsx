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

      <BookSection title="L’essentiel">
        <p>
          Les Khajiits, le peuple des hommes-chats, racontent que les lunes veillent sur eux depuis le premier jour du monde. Il y a des siècles, quelques-uns sont montés vivre sur la plus grande, Masser, avec des explorateurs de l’Empire. On n’a jamais su ce qu’ils étaient devenus. Vos personnages viennent de s’y poser à leur tour, dans une plaine de cendre rouge où il n’y a ni vent ni air.
        </p>
        <p>
          Ils y cherchent une très vieille machine, le Pylône d’Aetherius. Elle seule peut arrêter le Numidium, le géant de métal qui marche en ce moment sur la capitale de l’Empire. Ils ont un jour et une nuit pour la trouver et la réveiller. Leur ennemi, l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, a décollé quelques heures après eux. Il veut la même machine, il a besoin de leur clé, et il suit leur navire.
        </p>
        <p>
          Une fois Vaelion battu, les joueurs auront encore à prendre la décision la plus difficile de la campagne. Il existe deux façons d’arrêter le géant pour toujours, et elles coûtent très cher toutes les deux. Ils choisissent, ils rentrent s’ils le peuvent, et chacun raconte ce que son personnage est devenu un an plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <BookHeading>À quoi sert le Pylône</BookHeading>
        <p>
          À l’acte III, les joueurs ont compris une partie de l’affaire. Les deux lunes retiennent le monde dans une seule histoire, comme une corde retient un bateau à son quai, et le Numidium mélange les histoires partout où il passe. Il s’arrête quand on voit Masser dans le ciel. Mais la nouvelle lune commence demain, et on ne verra plus Masser pendant trois jours.
        </p>
        <p>
          Le Pylône commande les lunes, et il peut retenir le géant à leur place. Pour le réveiller, il faut une clé, le petit cristal bleu trouvé dans la ruine de l’acte II, qu’on appelle « le fragment ». Ce cristal donne à la machine de la force pour une nuit. Ensuite, elle a besoin de quelqu’un. Une personne doit s’asseoir dans un siège de pierre, à son pied, et ne plus se lever, sinon tout s’arrête.
        </p>
        <BookHeading>Jazhira, restée seule sur la lune</BookHeading>
        <p>
          Il y a des siècles, une quarantaine de personnes sont venues s’installer sur Masser avec leurs enfants. Il y avait des Khajiits, pour qui les lunes sont sacrées, et des Mananautes, les explorateurs que l’Empire envoyait dans le ciel. Ils ont fait leur maison d’un observatoire enterré sous la cendre, juste au-dessus du Pylône. C’est lui, le « Bastion des étoiles » du titre.
        </p>
        <p>
          La machine leur donnait de l’air. Ils s’asseyaient dans le siège chacun leur tour, et un cristal pareil au fragment la gardait éveillée pendant qu’ils changeaient de place. Puis la nourriture a manqué. La moitié d’entre eux est partie chercher du grain, avec le seul navire, et le navire avait besoin du cristal pour voler. Sans lui, on ne pouvait plus se relayer. Il fallait que quelqu’un s’asseye et attende leur retour, dans deux mois. La pilote, une Khajiite nommée Jazhira, a dit qu’elle voulait bien.
        </p>
        <p>
          Le navire n’est jamais revenu. Jazhira a tenu toute sa vie, pour que ceux qui restaient puissent respirer. Son squelette est encore dans le siège, un châle bleu sur les épaules. Devenue fantôme, elle habite le dortoir, où elle recoud des hamacs d’enfants en guettant le navire, et elle ne sait pas vraiment qu’elle est morte. Elle ignore aussi que Nisha et Zaïra, deux petites filles parties avec ce navire, sont arrivées vivantes sur Nirn, où Nisha a encore des descendants. Les joueurs peuvent le découvrir dans les scènes de la fin.
        </p>
        <BookHeading>Ce que Vaelion est venu chercher</BookHeading>
        <p>
          Vaelion enseignait la magie. Pendant la guerre contre l’Empire, l’armée des Hauts-Elfes lui a demandé ses meilleurs élèves. Il en a choisi soixante, et quatre sont rentrés. Ce sont eux qui le gardent aujourd’hui, et ils l’ont suivi jusqu’ici.
        </p>
        <p>
          Avec le Pylône, il veut faire vivre au monde une autre histoire, sans Empire et sans guerre, où les cinquante-six autres seraient devenus vieux. Des millions de gens nés grâce à l’Empire n’auraient alors jamais existé. Il le sait, et il préfère ne pas en parler.
        </p>
        <p>
          Quand il arrive, il commence par discuter. Jouez-le sincère, triste et sûr de lui. Si vos joueurs hésitent un instant avant de lui répondre, vous l’avez bien joué.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          Le navire vient de se poser, ou de s’écraser, et tout le monde est encore à l’intérieur. Lisez ce texte avant qu’on abaisse la passerelle.
        </p>
        <ALire>
          <p>
            Plus rien ne vibre. Pour la première fois depuis hier soir, vous entendez votre propre respiration, et celle des autres. Une tasse glisse d’un banc. Elle met si longtemps à tomber que quelqu’un a le temps de tendre la main dessous.
          </p>
          <p>
            La cendre que le navire a soulevée retombe derrière la vitre, si lentement qu’on peut en suivre un seul grain jusqu’au sol. Elle est rouge. Au-dessus, le soleil brille dans un ciel noir, plein d’étoiles.
          </p>
          <p>
            Autour de vous, on resserre des sangles, on vérifie des gourdes. L’un de vous a la main sur le levier de la passerelle, et tous les regards se tournent vers lui. « On y va ? » demande une voix, derrière.
          </p>
        </ALire>
        <p>
          Demandez à chaque joueur ce que fait son personnage juste avant qu’on abaisse la passerelle, puis passez au scénario 13.
        </p>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          Sur Masser, on saute trois fois plus haut que chez soi, et on ne respire que dans la bulle d’une lanterne magique qui se vide peu à peu. Les personnages doivent choisir ce qu’ils ont le temps de visiter. Ils trouvent la porte de l’observatoire sous la cendre, puis, au fond d’un dortoir, une vieille Khajiite transparente qui leur demande des nouvelles du navire.
        </p>
        <p>
          Jazhira leur explique à quoi sert le siège, et les joueurs comprennent que l’un d’eux devra peut-être y rester. À la fin, ils ouvrent le puits qui descend au Pylône. S’ils y vont tout de suite, ils sont fatigués et ils arrivent avant Vaelion. S’ils dorment, ils reprennent toutes leurs forces, et il les rattrape.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          La grande bataille de la campagne se joue autour de la machine. Pour la réveiller, le groupe pousse de grands anneaux de pierre et règle le cristal dans son encoche. Puis l’un des personnages pose la main sur la colonne, en pensant de toutes ses forces au monde qu’il connaît.
        </p>
        <p>
          Vaelion arrive avec ses gardes avant que ce soit fini. Il parle, puis il se bat pour prendre leur place. Quand la machine se réveille, le combat s’arrête, et loin en dessous, le Numidium se fige, un pied levé au-dessus d’un village.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          Le géant restera immobile jusqu’au lever du jour. On enterre les morts, on répare le navire, on parle avec les survivants des deux camps. Deux alliés venus avec le groupe, le <Pnj slug="mananaut-savant-irius-quill">savant Irius Quill</Pnj> et la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, expliquent le prix de chaque solution. Si l’un des deux est mort, l’autre s’en charge.
        </p>
        <p>
          Quand le groupe a choisi et que le voyage de retour est joué, passez un an, puis offrez une courte scène à chaque personnage. Prévoyez une longue soirée.
        </p>
      </BookSection>

      <BookSection title="Les fins possibles">
        <p>
          Il y a deux vraies solutions, et une catastrophe si personne ne se décide. Les joueurs doivent connaître les deux prix avant de choisir. S’ils en découvrent un après coup, ils auront l’impression que vous les avez piégés.
        </p>
        <BookHeading>Détruire la machine</BookHeading>
        <p>
          Cette nuit, le Pylône tient à la fois le géant et les lunes. Si on le casse maintenant, le géant se brise avec lui, pour toujours, et tout le monde peut rentrer.
        </p>
        <p>
          Les lunes prennent le choc, elles aussi. La mer, qui les suit, monte et noie des ports entiers. La magie s’affaiblit pendant des années, et des malades que des sorts gardaient en vie meurent. Le géant écrase en tombant le village qui se trouve sous son pied, mais les habitants ont eu la nuit pour partir.
        </p>
        <p>
          Il faut le faire avant l’aube, car au lever du jour, la machine lâche le géant, et la casser n’abîmerait plus que les lunes. Si quelqu’un s’assoit dans le siège, le groupe gagne trois jours pour faire évacuer quelques ports. Passé ce délai, détruire la machine tue aussi la personne qui s’y est assise.
        </p>
        <BookHeading>Laisser quelqu’un dans le siège</BookHeading>
        <p>
          On peut aussi régler la machine pour qu’elle démonte le géant pièce par pièce. Sur Nirn, le monde des personnages, on ne sentira presque rien. Un volontaire, personnage ou allié, prend la place de Jazhira et y reste jusqu’à sa mort. On l’appelle le gardien.
        </p>
        <p>
          S’il se lève, ou s’il meurt sans que quelqu’un prenne la suite, le géant se reconstruit. On peut venir le relayer, car le cristal garde la machine éveillée pendant l’échange. Quelques instants l’usent à peine, mais la nuit de la bataille l’aura vidé, et il lui faudra un an pour se remplir. Et comme le géant obéit à la personne assise, le groupe doit choisir quelqu’un en qui il a confiance.
        </p>
        <p>
          Si Vaelion est vivant, il se propose. Il tiendrait très bien la machine, et il s’en servirait pour finir ce qu’il a commencé. Si aucun joueur ne lui demande ses intentions, un allié le fait à voix haute, et Vaelion ne ment pas. Le laisser sur la lune avec un autre gardien reste dangereux. Personne ne peut arracher un gardien à son siège, mais Vaelion pourrait le tuer et prendre sa place.
        </p>
        <BookHeading>Laisser venir l’aube</BookHeading>
        <p>
          Si le jour se lève et que le groupe n’a rien fait, le géant repose son pied et se remet à marcher. Trois jours plus tard, le monde que les personnages connaissaient n’existe plus. Prévenez clairement les joueurs avant d’en arriver là.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut ressortir de vos notes">
        <p>
          Relisez vos notes avant le scénario 13 et répondez à ces cinq questions.
        </p>
        <BookHeading>Le navire peut-il repartir ?</BookHeading>
        <p>
          Regardez la Coque, l’état du navire depuis l’acte III. Il en faut au moins 2 pour rentrer. À 0 ou 1, il faudra le réparer, ou trouver un autre moyen de quitter la lune.
        </p>
        <BookHeading>Qui est venu avec eux ?</BookHeading>
        <p>
          Chaque allié qui descend dans la salle du Pylône aide le groupe une fois pendant la bataille. Au scénario 15, les joueurs pourront aussi demander à l’un d’eux de s’asseoir dans le siège. Aucun ne le proposera de lui-même.
        </p>
        <BookHeading>Qu’est-ce qui aidera Vaelion, ou le gênera ?</BookHeading>
        <p>
          Cochez les faits de votre partie. Ils servent tous au scénario 14.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Larethil, l’elfe qui avait attaqué la prison, est repartie libre du marais, au scénario 11. Elle combat aux côtés de Vaelion.</li>
          <li>Ses soldats ont emporté du verre de garde, les plaques enchantées du marais. Le navire de Vaelion tire deux fois sur la salle au lieu d’une.</li>
          <li>Un officier des démons a gravé sa marque sur la porte du cœur du navire, au scénario 12, et elle brille encore. Elle guide Vaelion, et le groupe perd un tour d’avance.</li>
          <li>Lucan, le saboteur, a été fait prisonnier au scénario 11. Le groupe a donc emporté des câbles, et il gagne un tour d’avance s’il barre le puits avec, au scénario 13.</li>
          <li>Le Thalmor a la route de la lune, parce que la tablette a été perdue ou recopiée au scénario 7, ou recopiée par une espionne au scénario 8. Vaelion agit le premier.</li>
        </ul>
        <BookHeading>Quelle est l’ancre de chaque personnage ?</BookHeading>
        <p>
          C’est le lieu ou la personne que chacun a cherché des yeux en quittant son monde, au scénario 12. Quand un personnage perd son calme et rate un jet de Sang-froid, un compagnon peut dire son ancre à voix haute, et le malus disparaît. Pendant la dernière nuit, la machine demandera peut-être à quelqu’un d’oublier la sienne.
        </p>
        <BookHeading>Qu’ont-ils promis ?</BookHeading>
        <p>
          Relisez ce que le groupe a promis aux cinq puissants de la capitale, au scénario 8, et ce qu’il leur a dit de la machine au scénario 10. Pendant la traversée, un personnage a peut-être aussi donné son nom à un officier des démons pour qu’il laisse passer le navire. Ajoutez ce que le groupe promettra à Jazhira. Tous ces gens peuvent revenir dans les scènes de la fin.
        </p>
      </BookSection>

      <BookSection title="Avant la première séance">
        <RuleBox title="La difficulté de cet acte" label="Règle">
          <p>
            Le chiffre à atteindre aux dés, le DD, va de 12 à 16. Une compétence peut monter jusqu’à 10.
          </p>
          <p>
            Pendant la bataille du scénario 14, un jet raté ne fait jamais perdre ce que le groupe a déjà réussi sur la machine. Le personnage est blessé ou perd quelque chose, et on continue.
          </p>
        </RuleBox>
        <RuleBox title="Ce qui vient des jeux" label="Canon">
          <p>
            Dans les livres qu’on trouve dans les jeux, on raconte que les lunes sont les restes d’un dieu mort, Lorkhan, et que le Numidium devait marcher grâce au cœur de ce dieu. Les Mananautes et les Oiseaux du soleil, les navires volants des elfes, viennent aussi des jeux.
          </p>
        </RuleBox>
        <RuleBox title="Ce qui vient de textes à part" label="Apocryphe">
          <p>
            Michael Kirkbride, un des auteurs des jeux, a écrit de son côté des textes où le Numidium détruit le monde et où les survivants se réfugient sur les lunes. On appelle cette catastrophe Landfall. La mauvaise fin de la campagne vient de là.
          </p>
        </RuleBox>
        <RuleBox title="Ce qu’on a inventé" label="Invention de campagne">
          <p>
            Le Pylône, l’observatoire et Jazhira n’existent dans aucun jeu. Au scénario 14, une scène facultative fait aussi apparaître un second géant, piloté par le héros du jeu Morrowind. Elle amusera les joueurs qui connaissent ce jeu, et les autres peuvent s’en passer.
          </p>
        </RuleBox>
        <RuleBox title="Si vous voulez rejouer après" label="Conseil">
          <p>
            La fin ouvre sur une autre campagne. S’il y a un gardien sur la lune, il faudra un jour aller le remplacer. Si la machine est détruite, des enfants grandiront presque sans magie, sous une lune fendue. À la fin de la dernière séance, demandez aux joueurs laquelle de ces histoires leur ferait envie.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
