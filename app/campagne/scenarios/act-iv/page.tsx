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
          Les personnages viennent de se poser sur Masser, la plus grande des deux lunes. Ils doivent y trouver le Pylône d’Aetherius, une très vieille machine qui peut arrêter le Numidium, le colosse de métal lâché sur leur monde par le Thalmor. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, qui a reconstruit ce colosse, arrive derrière eux pour leur prendre la clé de la machine.
        </p>
        <p>
          L’acte dure un jour et une nuit. Les personnages explorent la lune, réveillent le Pylône en se battant contre Vaelion, puis décident de ce qu’ils en font. Les deux solutions possibles coûtent très cher, et la campagne se termine sur ce choix. Ne vous pressez pas. Vos joueurs ont passé des mois à en arriver là, et ils ont envie que cela dure un peu.
        </p>
      </BookSection>

      <BookSection title="Au-dessus du monde bleu">
        <p>
          Au début de la campagne, les personnages étaient enfermés au sous-sol d’un fort impérial et tout le monde les avait oubliés. Ils ont maintenant traversé le Vide, l’espace noir qui entoure leur monde, à bord d’un vieux navire dwemer remis en état, l’Espoir de Cyrodiil. Le vaisseau est abîmé, l’équipage est fatigué, et il manque peut-être quelqu’un à bord.
        </p>
        <p>
          Ils ont fait ce voyage parce que le Numidium ne craint aucune arme. Il mélange les différentes versions du monde partout où il passe, et il s’arrête seulement quand on voit Masser dans le ciel. Demain, ce sera la nouvelle lune. On ne verra plus Masser, et rien ne retiendra le colosse pendant plusieurs jours. Ce sont en effet les deux lunes qui obligent le monde à garder une seule histoire, et le colosse n’existe que là où plusieurs histoires se mélangent. Le Pylône commande les lunes. En le réveillant, on peut donc immobiliser le géant depuis là-haut.
        </p>
        <p>
          Pour le réveiller, il faut le fragment d’éthérium, le petit cristal bleu trouvé à l’acte II dans l’Airain creux. Les personnages l’ont emporté avec eux. Vaelion le sait, et c’est pour cela qu’il les suit.
        </p>
        <ALire>
          <p>
            Vous vous rappelez la cellule. La paille était mouillée, l’eau courait dans les murs, et vous ne connaissiez pas le nom de votre voisin. Aujourd’hui, vous savez comment il dort, ce qui le fait rire, et de quel côté il se place quand les choses tournent mal.
          </p>
          <p>
            Par la vitre du vaisseau, on voit une plaine rouge et, au-dessus, une grosse boule bleue à moitié dans l’ombre. C’est chez vous. Tous les gens que vous avez rencontrés sont là-dessus, ceux que vous aimez et ceux qui vous ont fait du mal. Ils ne savent pas où vous êtes. Quelqu’un tousse, resserre les courroies de son sac, et demande si tout le monde est prêt.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Un jour et une nuit sur Masser">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          Ce scénario est une exploration. Il n’y a pas d’air sur Masser et l’on y pèse très peu. Les personnages apprennent à marcher en faisant de grands bonds et surveillent la lanterne magique qui leur permet de respirer. Au pied de la crête d’un cratère, ils découvrent un observatoire enfoui que les anciens textes appellent le Bastion des étoiles. Des mages l’ont bâti il y a des milliers d’années. Bien plus tard, une expédition y a vécu avec ses enfants. Elle réunissait des Khajiits, le peuple félin qui vénère les lunes, et des Mananautes, les explorateurs que l’Empire envoyait autrefois dans le ciel. Une partie d’entre eux est repartie chercher des vivres, et l’on n’a jamais su si leur navire était arrivé.
        </p>
        <p>
          La dernière habitante s’appelait Jazhira. Le Pylône en marche donnait de l’air à tout l’observatoire, mais le fragment ne le fait marcher qu’une nuit. Ensuite, il faut que quelqu’un reste assis dans son siège. Elle s’y est installée pour que les siens puissent respirer, et elle y est restée jusqu’à sa mort. Son fantôme attend encore leur retour. C’est une femme gentille et un peu perdue, et c’est elle qui apprend au groupe cette première moitié du prix. Donnez du temps à cette rencontre, car les joueurs s’en souviendront au moment de choisir.
        </p>
        <p>
          À la fin, les personnages ouvrent le puits qui descend vers le Pylône. Ils peuvent y entrer tout de suite, fatigués mais en avance sur Vaelion, ou bien dormir et le laisser les rattraper.
        </p>

        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          Vaelion n’a pas choisi sa date. La route de la lune s’ouvre seulement quand les deux lunes s’alignent, et il a donc quitté Nirn le même soir que le groupe, quelques heures après lui. Il comptait mettre le Pylône en marche avec le fragment, mais les personnages le lui ont pris. Il vient le chercher.
        </p>
        <p>
          Pendant la guerre contre l’Empire, il a envoyé au combat soixante de ses élèves, et quatre seulement sont rentrés. Il veut se servir du Pylône pour choisir une autre histoire du monde, dans laquelle l’Empire n’aurait jamais existé et où ses élèves seraient vivants. Il essaiera d’abord de convaincre les personnages, avec des arguments qui méritent une réponse. Il oublie seulement tous ceux qui n’existeraient plus dans cette autre histoire.
        </p>
        <p>
          Pendant ce temps, le groupe doit réveiller la machine. On pousse de grands anneaux de pierre, on accorde le cristal dans son encoche, puis quelqu’un pose la main sur la colonne et garde en tête l’image d’un seul monde. Dès que les anneaux et le cristal sont en place, le Pylône se met à chanter, et Vaelion entre s’il n’était pas déjà là. Quand tout est fait, le Numidium se fige sur Nirn au milieu d’un pas. Cela ne durera que jusqu’à l’aube. Le cristal aura alors donné toute sa force, et la lumière du jour effacera le mince croissant de Masser qu’on voit encore là-bas.
        </p>

        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          Il n’y a plus d’ennemi à battre dans ce dernier scénario. Les personnages ont quelques heures pour se soigner, réparer le navire et se parler. Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> ou la magistère <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, qui ont fait le voyage avec eux, leur apprennent la seconde moitié du prix. Ensuite, la table discute et choisit.
        </p>
        <p>
          Puis chacun raconte ce que son personnage est devenu un an plus tard. Prévoyez une longue soirée, car c’est souvent la partie dont les joueurs reparlent le plus.
        </p>
      </BookSection>

      <BookSection title="Deux adieux possibles">
        <p>
          Vos joueurs doivent connaître les deux solutions avant de se décider, faute de quoi la fin leur paraîtra injuste. Voici ce que chacune fait, ce qu’elle coûte et pourquoi.
        </p>
        <BookHeading>Briser la colonne avant l’aube</BookHeading>
        <p>
          Cette nuit, le Pylône tient à la fois le colosse et les lunes. Si on le casse pendant qu’il les tient, tout reçoit le choc. Le Numidium se brise pour toujours, et tous les personnages peuvent rentrer chez eux. Mais les lunes se dérèglent aussi. Des ports seront noyés par les marées. La magie s’affaiblira sur Nirn pendant des années, et des malades qu’on soignait par des sorts mourront. Il faut le faire avant le jour, parce qu’à l’aube la machine aura lâché le colosse et la détruire ne servirait plus à rien.
        </p>
        <BookHeading>Un gardien pour la lune rouge</BookHeading>
        <p>
          On peut aussi changer le réglage du Pylône pour qu’il démonte le Numidium pièce par pièce. Nirn ne sent presque rien. Il faut cependant qu’une personne prenne la place de Jazhira dans le siège et reste sur Masser jusqu’à sa mort. Ce sera l’un des personnages ou l’un de leurs alliés, à condition qu’il accepte. La personne assise commande aussi le colosse, donc il faut lui faire entièrement confiance. Si Vaelion est vivant, il proposera de s’en charger. Il dit la vérité quand il promet de tenir la machine, mais il s’en servirait pour finir ce qu’il a commencé.
        </p>
        <BookHeading>Quand personne ne décide</BookHeading>
        <p>
          Si l’aube arrive sans que le groupe ait choisi, le colosse reprend sa marche et le monde se défait sous leurs yeux. C’est la pire des fins. Prévenez clairement la table avant qu’elle se produise.
        </p>
      </BookSection>

      <BookSection title="Souvenirs à emporter dans le Vide">
        <p>
          Avant le scénario 13, réunissez vos notes des séances précédentes. L’acte IV se sert de beaucoup de choses que les joueurs ont faites ou dites plus tôt, et ils seront touchés que vous vous en souveniez.
        </p>
        <p>
          Gardez d’abord la Coque du vaisseau bien visible. Ce sont ses points de résistance, et il en faut au moins 2 pour rentrer sur Nirn. Tenez aussi la liste des alliés encore en vie. Chacun de ceux qui descendent avec le groupe peut l’aider une fois pendant la bataille du scénario 14. Au scénario 15, les personnages pourront demander à l’un d’eux de rester sur la lune.
        </p>
        <p>
          Relisez les ancres. Au scénario 12, chaque joueur a dit quel lieu ou quelle personne son personnage cherchait des yeux en quittant Nirn, et c’est ce qu’on appelle son ancre. Quand un personnage perd son Sang-froid, un allié le ramène en prononçant son ancre. À la toute fin, l’un des prix à payer sera peut-être de l’oublier.
        </p>
        <p>
          Relisez enfin les promesses. Pendant la traversée, un personnage a peut-être donné son nom à un officier daedra, un démon qui voulait marquer le navire, en échange du passage. Le groupe s’est peut-être engagé envers les puissants qui l’ont aidé au scénario 8, ou envers le fantôme de Jazhira. Ces gens reviennent dans les épilogues, s’ils sont encore en vie.
        </p>
        <RuleBox title="La difficulté de cet acte" label="Règle">
          <p>
            Les DD vont de 13 à 18 et les compétences peuvent monter jusqu’à 10. Au scénario 14, veillez à ce que chaque test fasse avancer la scène. Un échec blesse, éloigne ou coûte quelque chose, mais il n’efface jamais ce que le groupe a déjà obtenu.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Légendes vraies et légendes inventées">
        <p>
          Vos joueurs vous demanderont sans doute ce qui existe dans les jeux Elder Scrolls et ce qui a été imaginé pour cette campagne. Ces trois encadrés vous donnent de quoi leur répondre.
        </p>
        <RuleBox title="Masser et le colosse" label="Canon">
          <p>
            Dans les livres des jeux, les deux lunes seraient les restes du dieu mort Lorkhan, et le Numidium a été conçu pour fonctionner avec le cœur de ce même dieu. La campagne s’appuie sur ce lien pour expliquer qu’une machine qui agit sur les lunes agisse aussi sur le colosse. Les Mananautes et les Oiseaux du soleil, les navires volants d’Alinor, appartiennent également à l’univers officiel.
          </p>
        </RuleBox>
        <RuleBox title="Landfall" label="Apocryphe">
          <p>
            L’idée que Nirn soit un jour anéantie sous les pas du Numidium, et que les survivants s’exilent sur les lunes, vient de textes que Michael Kirkbride a écrits en dehors des jeux. Ils ont inspiré la pire des fins possibles, celle où l’aube arrive avant que les joueurs se soient décidés.
          </p>
        </RuleBox>
        <RuleBox title="Le Pylône et ses habitants" label="Invention de campagne">
          <p>
            Le Pylône d’Aetherius, l’observatoire et la pilote Jazhira n’existent dans aucun jeu. Le scénario 14 propose aussi une option, dans laquelle un héros de Morrowind, le Nérévarine, vient aider le groupe aux commandes d’un second colosse nommé Akulakhan. Réservez-la aux tables que ce genre d’apparition amuse.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les nuits qui suivront">
        <p>
          Si le monde est sauvé, ses habitants savent désormais qu’on peut aller sur les lunes, et il y a là de quoi lancer une autre campagne. Si quelqu’un est resté pour garder le Pylône, il faudra un jour que d’autres montent prendre la relève. Si la machine a été détruite, toute une génération va grandir avec très peu de magie, sous une lune fendue. Demandez aux joueurs laquelle de ces époques ils aimeraient visiter, et notez leur réponse pendant qu’ils y pensent encore.
        </p>
      </BookSection>
    </BookPage>
  )
}
