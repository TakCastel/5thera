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
          Voilà, ils y sont. Des gens qu’on avait enfermés au sous-sol d’un fort de frontière, et que tout le monde
          avait oubliés, viennent de se poser sur la lune. Leur vaisseau est abîmé, l’équipage est fatigué, et il
          manque peut-être quelqu’un à bord. Quelque part sous la cendre se trouve une très vieille machine, le Pylône
          d’Aetherius, qui peut arrêter le Numidium. En bas, le colosse continue de marcher et la nouvelle lune
          approche.
        </p>
        <p>
          L’acte va du plus vaste au plus petit. Il commence dans une plaine où l’on ne voit pas une trace de vie et
          il se termine dans une seule pièce, entre des gens qui se connaissent bien et qui doivent prendre une
          décision ensemble. Entre les deux, il y a la grande bataille que la table attend depuis le premier scénario.
          Ne vous pressez pas. Vos joueurs ont passé des mois à en arriver là, et ils ont envie que cela dure un peu.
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
          Le premier scénario est une exploration. Les personnages apprennent à marcher dans une pesanteur trop
          faible, ils comptent leur air et finissent par découvrir, sous le bord d’un cratère, un complexe enfoui que
          les anciens textes appellent le Bastion des étoiles. Des mages l’ont bâti à l’Ère mérethique. Bien plus
          tard, des Mananautes et des Khajiits y ont vécu ensemble, avec leurs enfants, et ils n’en sont jamais
          repartis.
        </p>
        <p>
          La dernière d’entre eux s’appelait Jazhira. Elle est morte là, à son poste, et son fantôme n’a pas quitté
          les lieux. C’est une femme gentille et un peu perdue, qui attend toujours des nouvelles des siens. C’est
          elle qui apprendra au groupe la moitié de ce que coûte la machine. Donnez-lui du temps, car presque toute
          l’émotion de la fin repose sur cette rencontre.
        </p>
        <LienScenario id="act-iv/ash-under-a-blue-world" />
      </BookSection>

      <BookSection title="Ensuite, l’archimage arrive">
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> signait les ordres du premier scénario et sa voix est
          sortie des seaux d’eau d’Anvil. Cette fois, il est dans la pièce. Il a perdu des gens qu’il aimait dans la
          guerre contre l’Empire, et il a trouvé avec le Pylône un moyen de faire en sorte que cette guerre n’ait
          jamais eu lieu. Il suffirait que l’Empire n’ait jamais existé. Il ne se considère pas comme un monstre et il
          essaiera d’abord de convaincre les personnages, avec des arguments qui méritent une réponse.
        </p>
        <p>
          Pendant ce temps, le groupe doit éveiller la machine. Tout le monde sert à quelque chose dans cette séance :
          on pousse des anneaux de pierre, on accorde un cristal, on protège celui qui travaille. À la fin, le
          Numidium se fige au milieu d’un pas. Il n’est pas vaincu pour autant, et les joueurs s’aperçoivent que
          l’éveil leur a seulement donné quelques heures.
        </p>
        <LienScenario id="act-iv/the-aetherius-pylon" />
      </BookSection>

      <BookSection title="Et il reste à choisir">
        <p>
          On peut détruire le Pylône. Le colosse tombe avec lui et tout le monde peut rentrer, mais les lunes se
          dérèglent et la magie recule sur Nirn pendant des années. On peut aussi le reconfigurer. Le Numidium est
          alors défait sans dommage, à condition qu’une personne reste sur Masser jusqu’à sa mort pour tenir la
          machine. Les joueurs connaissent les deux prix avant de se décider, et vous devez vous en assurer, faute
          de quoi la fin leur paraîtra injuste.
        </p>
        <p>
          Il n’y a plus d’ennemi à battre dans ce dernier scénario. On y parle, on se dispute sans doute, on se dit au
          revoir. Puis chacun raconte ce que son personnage est devenu un an plus tard. Prévoyez une longue soirée.
        </p>
        <LienScenario id="act-iv/resolution-activation-or-failure" />
      </BookSection>

      <BookSection title="Ce que vous devez garder sous la main">
        <p>
          Gardez la Coque du vaisseau bien visible, puisqu’il en faut 2 pour rentrer. Tenez aussi la liste des alliés
          encore en vie. Chacun d’eux peut intervenir une fois pendant la bataille du scénario 14, et l’on pourra lui
          demander beaucoup plus au scénario 15.
        </p>
        <p>
          Relisez les ancres, ces lieux ou ces personnes que les personnages ont cherchés des yeux en quittant Nirn.
          Elles aident ceux qui perdent leur Sang-froid, et l’un des prix à payer, tout à la fin, sera d’en oublier
          une. Relisez enfin les promesses et les dettes. Un nom donné à un Drémora, un engagement pris auprès d’un
          commanditaire ou d’un fantôme, tout cela revient dans les épilogues, et les joueurs seront touchés que vous
          vous en souveniez.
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
            Dans les livres des jeux, les deux lunes seraient les restes du dieu mort Lorkhan, et le Numidium a été
            conçu autour de son Cœur. La campagne s’appuie sur cette parenté pour expliquer que ce qui agit sur les
            lunes agisse aussi sur le colosse. Les Mananautes et les Oiseaux du soleil d’Alinor appartiennent
            également à l’univers officiel.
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
            Le Pylône d’Aetherius, l’observatoire et la pilote Jazhira n’existent dans aucun jeu. La venue du
            Nérévarine aux commandes d’Akulakhan est une option du scénario 14, à réserver aux tables que ce genre
            d’apparition amuse.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Et après ?">
        <p>
          Si le monde est sauvé, ses habitants savent désormais qu’on peut traverser le ciel, et il y a là de quoi
          lancer une autre campagne. Si quelqu’un tient le Pylône, il faudra un jour que d’autres montent prendre la
          relève. S’il a été détruit, toute une génération va grandir avec très peu de magie, sous une lune fendue.
          Demandez aux joueurs laquelle de ces époques ils aimeraient visiter, et notez leur réponse pendant qu’ils y
          pensent encore.
        </p>
      </BookSection>
    </BookPage>
  )
}
