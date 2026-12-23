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
          Il n’y a pas de vent, pas d’air, et le ciel est noir en plein jour. Les personnages viennent d’arriver sur Masser, la plus grande des deux lunes, à bord d’un navire volant. Ils cherchent une très vieille machine, le Pylône d’Aetherius. C’est la seule chose capable d’arrêter le Numidium, un géant de métal qui marche en ce moment sur la capitale de l’Empire.
        </p>
        <p>
          Ils ont un jour et une nuit pour la trouver et la mettre en marche. Leur ennemi, l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>, a décollé quelques heures après eux. Il veut se servir de la même machine, et il a besoin d’un objet que le groupe transporte.
        </p>
        <p>
          Quand Vaelion est battu, il reste une décision à prendre, la plus difficile de la campagne. Il y a deux façons d’arrêter le géant pour toujours, et les deux coûtent très cher. Les joueurs choisissent, puis chacun raconte ce que son personnage est devenu un an plus tard.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <BookHeading>À quoi sert le Pylône</BookHeading>
        <p>
          Les joueurs ont compris une partie de l’histoire à l’acte III. Les deux lunes obligent le monde à n’avoir qu’une seule histoire, comme une corde retient un bateau au quai. Le Numidium, lui, mélange plusieurs histoires partout où il passe. Il s’arrête quand on voit Masser dans le ciel, et demain, c’est la nouvelle lune. On ne la verra plus pendant trois jours.
        </p>
        <p>
          Le Pylône commande les lunes. Pour le mettre en marche, il faut une clé, le petit cristal bleu que les personnages ont trouvé dans la ruine de l’acte II. On l’appelle « le fragment ». Mais ce cristal ne donne de la force à la machine que pour une nuit.
        </p>
        <p>
          Après, il faut que quelqu’un s’assoie dans un siège de pierre, au pied de la machine, et qu’il n’en bouge plus. S’il se lève, la machine s’arrête. Les joueurs vont l’apprendre d’une femme qui l’a fait.
        </p>
        <BookHeading>La femme qui est restée seule sur la lune</BookHeading>
        <p>
          Il y a des siècles, une quarantaine de personnes sont venues vivre sur Masser avec leurs enfants. Il y avait des Mananautes, les explorateurs du ciel de l’Empire, et des Khajiits, le peuple des hommes-chats. Ils se sont installés dans un vieil observatoire enterré sous la cendre, juste au-dessus du Pylône. C’est lui, le « Bastion des étoiles » du titre.
        </p>
        <p>
          La machine leur donnait de l’air. Ils s’asseyaient dans le siège à tour de rôle, et le cristal la gardait en marche pendant qu’ils changeaient de place.
        </p>
        <p>
          Un jour, il n’y a plus eu assez à manger. La moitié des gens est partie chercher du grain, et leur navire avait besoin du cristal pour voler. Sans le cristal, on ne pouvait plus se relayer. Une Khajiite, Jazhira, s’est assise dans le siège pour que les autres puissent respirer. Elle devait y rester deux mois. Le navire n’est jamais revenu, et elle y a passé toute sa vie.
        </p>
        <p>
          Elle est morte dans ce siège, et son squelette y est encore, avec un châle bleu sur les épaules. Son fantôme, lui, est dans le dortoir de l’observatoire. Il recoud des hamacs d’enfants en attendant le navire. Jazhira ne sait pas bien qu’elle est morte.
        </p>
        <BookHeading>Pourquoi Vaelion fait tout ça</BookHeading>
        <p>
          Vaelion était professeur de magie. Pendant la guerre contre l’Empire, l’armée des Hauts-Elfes lui a demandé ses meilleurs élèves. Il en a choisi soixante, et quatre seulement sont rentrés. Il ne s’en est jamais remis. Ces quatre-là sont devenus ses gardes, et ils l’ont suivi jusqu’ici.
        </p>
        <p>
          Avec le Pylône, il veut choisir une autre histoire du monde, dans laquelle l’Empire n’a jamais existé. Il n’y aurait pas eu de guerre, et ses élèves seraient vivants. Mais des milliers de gens qui sont nés grâce à l’Empire disparaîtraient d’un coup. Il le sait, et il préfère ne pas en parler.
        </p>
        <p>
          Quand il arrive, il commence par discuter. Jouez-le sincère et triste. Il faut que les joueurs aient envie de lui répondre avant de se battre.
        </p>
      </BookSection>

      <BookSection title="Comment commence l’acte">
        <p>
          Le navire vient de se poser, ou de s’écraser, et tout le monde est encore à l’intérieur. Vos joueurs ont mis des mois à arriver ici, alors prenez le temps. Rappelez-leur d’où ils viennent en lisant ce texte.
        </p>
        <ALire>
          <p>
            Vous vous souvenez de la cellule. La paille était mouillée, et vous ne connaissiez pas le nom de votre voisin. Maintenant, vous savez comment il dort et ce qui le fait rire.
          </p>
          <p>
            Derrière la vitre du navire, il y a une plaine de cendre rouge. Au-dessus, dans le ciel noir, flotte une grosse boule bleue, à moitié dans l’ombre. C’est chez vous. Quelqu’un tousse, resserre les sangles de son sac et demande si tout le monde est prêt.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Les trois scénarios">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          Il n’y a pas d’air sur Masser, et on y saute trois fois plus haut que d’habitude. Les personnages sortent avec une lanterne magique qui fabrique de l’air autour d’eux, et ils surveillent ce qu’il en reste. Ils trouvent la porte de l’observatoire sous la cendre, puis ils rencontrent Jazhira.
        </p>
        <p>
          Elle leur explique à quoi sert le siège. Les joueurs comprennent alors que quelqu’un devra peut-être rester ici toute sa vie pour retenir le géant.
        </p>
        <p>
          À la fin, ils ouvrent le puits qui descend au Pylône et ils ont un choix à faire. S’ils descendent tout de suite, ils sont fatigués, mais ils arrivent avant Vaelion. S’ils dorment, ils sont en pleine forme, mais Vaelion les rattrape.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          C’est la grande bataille de la campagne. Les personnages doivent réveiller la machine en trois étapes. Ils poussent de grands anneaux de pierre, ils règlent le cristal bleu, puis l’un d’eux pose la main sur la colonne en pensant très fort au monde qu’il connaît.
        </p>
        <p>
          Pendant ce temps, Vaelion arrive avec ses gardes. Il discute d’abord, puis il se bat pour prendre leur place. Quand la machine se réveille, le combat s’arrête. Tout en bas, le Numidium se fige au milieu d’un pas, avec un pied levé au-dessus d’un village.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          Le géant est arrêté, mais seulement jusqu’au lever du jour. Ce soir, plus personne ne se bat. Les personnages réparent leur navire, parlent avec ceux qui sont encore là et décident quoi faire de la machine.
        </p>
        <p>
          Le <Pnj slug="mananaut-savant-irius-quill">savant Irius Quill</Pnj> et la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj>, deux alliés venus de Nirn avec eux, leur expliquent le prix de chaque solution. Si l’un des deux est mort, l’autre s’en charge. Ensuite, le groupe rentre chez lui, et vous jouez une courte scène avec chaque personnage, un an plus tard. Prévoyez une longue soirée.
        </p>
      </BookSection>

      <BookSection title="Les fins possibles">
        <p>
          Il y a deux vraies solutions, et une mauvaise fin si personne ne se décide. Expliquez toujours les deux prix aux joueurs avant qu’ils choisissent. S’ils les découvrent après, ils auront l’impression que vous les avez piégés.
        </p>
        <BookHeading>Détruire la machine</BookHeading>
        <p>
          Cette nuit, le Pylône tient à la fois le géant et les lunes. Si on le casse maintenant, le géant se brise avec lui, pour toujours. Tout le monde peut rentrer.
        </p>
        <p>
          Mais les lunes prennent le choc, elles aussi. La mer monte et noie des ports. La magie s’affaiblit pendant des années, et des malades que des sorts gardaient en vie meurent. Le village qui se trouve sous le pied du géant est écrasé, mais ses habitants ont eu la nuit pour partir.
        </p>
        <p>
          Il faut le faire avant l’aube. Au lever du jour, la machine lâche le géant, et la casser ne servirait plus à rien.
        </p>
        <BookHeading>Laisser quelqu’un dans le siège</BookHeading>
        <p>
          On peut aussi changer le réglage de la machine pour qu’elle démonte le géant pièce par pièce. En bas, personne n’en souffre. Mais quelqu’un doit s’asseoir dans le siège à la place de Jazhira et y rester jusqu’à sa mort. Ça peut être un personnage, ou un allié qui accepte. On l’appelle le gardien.
        </p>
        <p>
          S’il se lève, ou s’il meurt sans que quelqu’un prenne la suite, le géant se reconstruit. On peut venir le remplacer un jour, mais pas avant un an, le temps que le cristal se recharge. Et la personne assise commande aussi le géant, donc il faut quelqu’un de confiance.
        </p>
        <p>
          Si Vaelion est vivant, il propose de s’asseoir. Il tiendrait très bien la machine, mais il s’en servirait pour finir ce qu’il a commencé. Si les joueurs ne se méfient pas, un de leurs alliés pose la question à voix haute, et Vaelion ne ment pas.
        </p>
        <BookHeading>Ne rien décider</BookHeading>
        <p>
          Si l’aube arrive et que le groupe n’a rien fait, le géant repose son pied et se remet à marcher. En trois jours, le monde que les personnages connaissaient a disparu. C’est la pire des fins, et il faut les prévenir clairement avant.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut ressortir de vos notes">
        <p>
          C’est le dernier acte, et il se sert de tout ce que les joueurs ont fait avant. Relisez vos notes avant le scénario 13 et cherchez ces quatre choses.
        </p>
        <BookHeading>Est-ce que le navire peut repartir ?</BookHeading>
        <p>
          Regardez la Coque, le chiffre qui montre l’état du navire depuis l’acte III. Il en faut au moins 2 pour rentrer. À 0 ou 1, il faudra le réparer, ou trouver un autre moyen de quitter la lune.
        </p>
        <BookHeading>Qui est venu avec eux ?</BookHeading>
        <p>
          Chaque allié qui descend dans la salle du Pylône aide le groupe une fois pendant la bataille. Au scénario 15, les joueurs pourront aussi demander à l’un d’eux de s’asseoir dans le siège. Aucun ne le proposera de lui-même.
        </p>
        <BookHeading>Quelle est l’ancre de chaque personnage ?</BookHeading>
        <p>
          C’est le lieu ou la personne que chacun a cherché des yeux en quittant son monde, au scénario 12. Quand un personnage perd son calme et rate un jet de Sang-froid, un compagnon peut dire son ancre à voix haute, et le malus disparaît. Tout à la fin, la machine demandera peut-être à quelqu’un d’oublier la sienne.
        </p>
        <BookHeading>Qu’ont-ils promis ?</BookHeading>
        <p>
          Relisez ce que le groupe a promis aux cinq puissants de la capitale, au scénario 8, et ce qu’il leur a dit de la machine au scénario 10. Pendant le voyage, un personnage a peut-être aussi donné son nom à un officier des démons pour qu’il laisse passer le navire. Ajoutez ce qu’il promettra à Jazhira. Tous ces gens peuvent revenir dans les scènes de la fin.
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
        <RuleBox title="Ce qui vient des jeux vidéo" label="Canon">
          <p>
            Dans les livres qu’on trouve dans les jeux, on raconte que les lunes sont les restes d’un dieu mort, Lorkhan, et que le Numidium devait marcher grâce au cœur de ce dieu. Les Mananautes et les Oiseaux du soleil, les navires volants des Elfes, viennent aussi des jeux.
          </p>
        </RuleBox>
        <RuleBox title="Ce qui vient de textes à part" label="Apocryphe">
          <p>
            Michael Kirkbride, un des auteurs des jeux, a écrit de son côté des textes où le Numidium détruit le monde et où les survivants se réfugient sur les lunes. On appelle cette catastrophe Landfall. La mauvaise fin de la campagne vient de là.
          </p>
        </RuleBox>
        <RuleBox title="Ce qu’on a inventé" label="Invention de campagne">
          <p>
            Le Pylône, l’observatoire et Jazhira n’existent dans aucun jeu. Au scénario 14, une scène facultative fait aussi apparaître un second géant, piloté par le héros du jeu Morrowind. Elle amusera les joueurs qui connaissent ce jeu. Les autres peuvent s’en passer.
          </p>
        </RuleBox>
        <RuleBox title="Si vous voulez rejouer après" label="Conseil">
          <p>
            La fin laisse de quoi commencer une autre campagne. S’il y a un gardien sur la lune, il faudra un jour aller le remplacer. Si la machine est détruite, des enfants grandiront presque sans magie, sous une lune fendue. À la fin de la dernière séance, demandez aux joueurs laquelle de ces histoires leur ferait envie.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
