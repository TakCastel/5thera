import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte IV, Le Bastion des étoiles' }

const ACT = getAct('act-iv')!

function LienScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <p>
      <Link href={scenarioHref(id)}>
        Scénario {s.num} : {s.title}
      </Link>{' '}
      ({s.duree})
    </p>
  )
}

export default function Page() {
  return (
    <BookPage>
      <Hero art="act-iv" eyebrow="Acte IV" title={ACT.title} subtitle={ACT.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Trois scénarios, trois à quatre séances.</p>

      <BookSection title="Où en est l’histoire">
        <p>
          Au début de la campagne, les personnages étaient enfermés au sous-sol d’un fort impérial et tout le monde les avait oubliés. Ils viennent maintenant de se poser sur Masser, la plus grande des deux lunes, avec un vieux navire volant dwemer remis en état, l’Espoir de Cyrodiil. Le vaisseau est abîmé, l’équipage est fatigué, et il manque peut-être quelqu’un à bord.
        </p>
        <p>
          Ils sont venus pour une seule raison. Sur Nirn, leur monde, le Thalmor, le parti qui dirige les Hauts-Elfes, a relâché le Numidium. C’est un colosse de métal que personne ne peut combattre, parce qu’il mélange les différentes versions du monde partout où il passe. Il s’arrête seulement quand Masser est dans le ciel. Dans un jour ou deux, ce sera la nouvelle lune, et plus rien ne le retiendra. Or quelque part sous la cendre de Masser se trouve le Pylône d’Aetherius, une très vieille machine qui peut l’arrêter pour de bon.
        </p>
        <p>
          L’acte compte trois scénarios. Dans le premier, les personnages explorent la lune et trouvent l’entrée du complexe où dort la machine. Dans le deuxième, ils la mettent en marche tout en affrontant Vaelion Sul, l’archimage qui a reconstruit le colosse. Dans le troisième, ils n’ont plus d’ennemi et doivent décider ensemble de ce qu’ils font du Pylône, puis chacun raconte son épilogue. Ne vous pressez pas. Vos joueurs ont passé des mois à en arriver là, et ils ont envie que cela dure un peu.
        </p>
        <ALire>
          <p>
            Vous vous rappelez la cellule. La paille était mouillée, il pleuvait dans les murs, et vous ne connaissiez
            pas le nom de votre voisin. Aujourd’hui, vous savez comment il dort, ce qui le fait rire, et de quel côté
            il se place quand les choses tournent mal.
          </p>
          <p>
            Par la vitre du vaisseau, on voit une plaine rouge et, au-dessus, une grosse boule bleue à moitié dans
            l’ombre. C’est chez vous. Tous les gens que vous avez
            rencontrés sont là-dessus, ceux que vous aimez et ceux qui vous ont fait du mal. Ils ne savent pas où vous
            êtes. Quelqu’un tousse, resserre les courroies de son sac, et demande si tout le monde est prêt.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="D’abord, il faut trouver l’entrée">
        <p>
          Le premier scénario est une exploration. Il n’y a pas d’air sur Masser et l’on y pèse très peu. Les personnages apprennent à marcher en faisant de grands bonds, surveillent la lanterne magique qui leur permet de respirer et finissent par découvrir, sous le bord d’un cratère, un complexe enfoui que les anciens textes appellent le Bastion des étoiles. Des mages l’ont bâti il y a des milliers d’années, à l’Ère mérethique. Bien plus tard, une expédition y a vécu avec ses enfants. Elle réunissait des Khajiits, le peuple félin qui vénère les lunes, et des Mananautes, les explorateurs que l’Empire envoyait autrefois dans le ciel. Aucun n’est rentré chez lui.
        </p>
        <p>
          La dernière d’entre eux s’appelait Jazhira. Elle est morte assise dans le siège de la machine, qu’elle faisait fonctionner, et son fantôme n’a pas quitté les lieux. C’est une femme gentille et un peu perdue, qui attend toujours le retour des siens. Elle apprendra au groupe une chose essentielle : pour que le Pylône fonctionne longtemps, quelqu’un doit rester assis là jusqu’à sa mort. Donnez du temps à cette rencontre, car les joueurs s’en souviendront au moment de choisir.
        </p>
        <LienScenario id="act-iv/ash-under-a-blue-world" />
      </BookSection>

      <BookSection title="Ensuite, l’archimage arrive">
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est le grand adversaire de la campagne. Son nom figurait sur l’ordre trouvé au scénario 1, et sa voix est sortie des seaux d’eau du port d’Anvil pendant la bataille du scénario 9. Cette fois, il est dans la pièce. Pendant la guerre contre l’Empire, il a envoyé au combat soixante de ses élèves et presque tous sont morts. Il veut se servir du Pylône pour choisir une autre histoire du monde, où l’Empire n’aurait jamais existé et où cette guerre n’aurait pas eu lieu. Il ne se considère pas comme un monstre et il essaiera d’abord de convaincre les personnages, avec des arguments qui méritent une réponse.
        </p>
        <p>
          Pendant ce temps, le groupe doit mettre la machine en marche. Tout le monde sert à quelque chose dans cette séance. On pousse de grands anneaux de pierre, on accorde un cristal, on protège celui qui travaille. Quand c’est fait, le Numidium se fige sur Nirn au milieu d’un pas. Mais les joueurs découvrent que l’effet s’arrêtera au lever du jour. Ils ont gagné quelques heures, et il leur faut une solution définitive.
        </p>
        <LienScenario id="act-iv/the-aetherius-pylon" />
      </BookSection>

      <BookSection title="Et il reste à choisir">
        <p>
          Il y a deux solutions. Si l’on détruit le Pylône, le colosse tombe avec lui et tout le monde peut rentrer, mais les lunes se dérèglent et la magie s’affaiblit sur Nirn pendant des années. Des ports seront noyés et des malades mourront. Si on le reconfigure, c’est-à-dire si l’on change son réglage, il démonte le Numidium sans rien abîmer d’autre, à condition qu’une personne reste sur Masser jusqu’à sa mort pour le faire fonctionner. Ce sera l’un des personnages ou l’un de leurs alliés. Les joueurs doivent connaître les deux prix avant de se décider, faute de quoi la fin leur paraîtra injuste.
        </p>
        <p>
          Il n’y a plus d’ennemi à battre dans ce dernier scénario. On y parle, on se dispute sans doute, on se dit au
          revoir. Puis chacun raconte ce que son personnage est devenu un an plus tard. Prévoyez une longue soirée.
        </p>
        <LienScenario id="act-iv/resolution-activation-or-failure" />
      </BookSection>

      <BookSection title="Ce que vous devez garder sous la main">
        <p>
          Gardez la Coque du vaisseau bien visible. Ce sont ses points de résistance, et il en faut au moins 2 pour rentrer sur Nirn. Tenez aussi la liste des alliés encore en vie. Chacun d’eux peut aider une fois pendant la bataille du scénario 14, et au scénario 15, le groupe pourra demander à l’un d’eux de rester sur la lune.
        </p>
        <p>
          Relisez les ancres. Au scénario 12, chaque joueur a dit quel lieu ou quelle personne son personnage cherchait des yeux en quittant Nirn, et c’est ce qu’on appelle son ancre. Quand un personnage perd son Sang-froid, un allié le ramène en prononçant son ancre. À la toute fin, l’un des prix à payer sera peut-être de l’oublier.
        </p>
        <p>
          Relisez enfin les promesses et les dettes. Quelqu’un a peut-être donné son nom à un Drémora, un guerrier daedra, en échange du passage. Le groupe s’est peut-être engagé envers les puissants qui l’ont protégé, ou envers le fantôme de Jazhira. Tous ces gens reviennent dans les épilogues, et les joueurs seront touchés que vous vous en souveniez.
        </p>
        <RuleBox title="La difficulté de cet acte" label="Règle">
          <p>
            Les DD vont de 13 à 18 et les compétences peuvent monter jusqu’à 10. Au scénario 14, veillez à ce que
            chaque test fasse avancer la scène. Un échec blesse, éloigne ou coûte quelque chose, mais il n’efface
            jamais ce que le groupe a déjà obtenu.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qui vient des jeux et ce que nous avons inventé">
        <RuleBox title="Masser et le colosse" label="Canon">
          <p>
            Dans les livres des jeux, les deux lunes seraient les restes du dieu mort Lorkhan, et le Numidium a été conçu pour fonctionner avec le cœur de ce même dieu. La campagne s’appuie sur ce lien pour expliquer qu’une machine qui agit sur les lunes agisse aussi sur le colosse. Les Mananautes et les Oiseaux du soleil, les navires volants d’Alinor, appartiennent également à l’univers officiel.
          </p>
        </RuleBox>
        <RuleBox title="Landfall" label="Apocryphe">
          <p>
            L’idée que Nirn soit un jour anéantie sous les pas du Numidium, et que les survivants s’exilent sur les
            lunes, vient de textes que Michael Kirkbride a écrits en dehors des jeux. Ils ont inspiré la pire des fins
            possibles, celle où l’aube arrive avant que les joueurs se soient décidés.
          </p>
        </RuleBox>
        <RuleBox title="Le Pylône et ses habitants" label="Invention de campagne">
          <p>
            Le Pylône d’Aetherius, l’observatoire et la pilote Jazhira n’existent dans aucun jeu. Le scénario 14 propose aussi une option : un héros de Morrowind, le Nérévarine, vient aider le groupe aux commandes d’un second colosse, Akulakhan. Réservez-la aux tables que ce genre d’apparition amuse.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Et après ?">
        <p>
          Si le monde est sauvé, ses habitants savent désormais qu’on peut aller sur les lunes, et il y a là de quoi lancer une autre campagne. Si quelqu’un est resté pour faire fonctionner le Pylône, il faudra un jour que d’autres montent prendre la relève. S’il a été détruit, toute une génération va grandir avec très peu de magie, sous une lune fendue. Demandez aux joueurs laquelle de ces époques ils aimeraient visiter, et notez leur réponse pendant qu’ils y pensent encore.
        </p>
      </BookSection>
    </BookPage>
  )
}
