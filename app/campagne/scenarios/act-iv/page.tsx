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
          Les personnages viennent de se poser sur Masser. Ils ont un jour et une nuit pour trouver le Pylône d’Aetherius, la vieille machine qui peut arrêter le Numidium. L’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj> arrive derrière eux pour leur en prendre la clé.
        </p>
        <p>
          Ensuite, ils devront décider quoi faire de cette machine. Il y a deux solutions et les deux coûtent très cher. Ne vous pressez pas. Vos joueurs ont mis des mois à arriver ici.
        </p>
      </BookSection>

      <BookSection title="Au-dessus du monde bleu">
        <p>
          Le colosse ne craint aucune arme. Il mélange les histoires du monde partout où il passe, et il s’arrête seulement quand on voit Masser dans le ciel. Demain, c’est la nouvelle lune. Plus rien ne le retiendra pendant plusieurs jours.
        </p>
        <p>
          Les deux lunes obligent le monde à garder une seule histoire, et le Pylône commande les lunes. Pour le réveiller, il faut le fragment, le petit cristal bleu trouvé dans l’Airain creux. Les personnages l’ont avec eux, et Vaelion le sait.
        </p>
        <ALire>
          <p>
            Vous vous rappelez la cellule. La paille était mouillée et vous ne connaissiez pas le nom de votre voisin. Aujourd’hui, vous savez comment il dort et ce qui le fait rire.
          </p>
          <p>
            Par la vitre du vaisseau, on voit une plaine rouge. Au-dessus, il y a une grosse boule bleue, à moitié dans l’ombre. C’est chez vous. Quelqu’un tousse, resserre les courroies de son sac et demande si tout le monde est prêt.
          </p>
        </ALire>
        <p>
          Sous la crête d’un cratère, le groupe trouve un observatoire enfoui, le Bastion des étoiles. Des mages l’ont bâti il y a des milliers d’années. Plus tard, des Khajiits et des Mananautes, les explorateurs du ciel de l’Empire, y ont vécu avec leurs enfants. Une partie d’entre eux est repartie chercher des vivres. On n’a jamais su si leur navire était arrivé.
        </p>
        <p>
          La dernière habitante s’appelait Jazhira. Le Pylône donnait de l’air à tout l’observatoire, mais le cristal ne le fait marcher qu’une nuit. Après, quelqu’un doit rester assis dans son siège. Jazhira s’y est assise pour que les siens respirent, et elle y est morte. Son fantôme les attend encore.
        </p>
        <p>
          Vaelion aussi a perdu les siens. Il a envoyé soixante élèves à la guerre contre l’Empire et quatre sont rentrés. Avec le Pylône, il veut choisir une autre histoire du monde, où l’Empire n’a jamais existé et où ses élèves sont vivants.
        </p>
        <p>
          Il essaiera d’abord de convaincre le groupe, et ses arguments méritent une réponse. Il ne parle pas de tous les gens qui disparaîtraient. Il a quitté Nirn le même soir que les personnages, quelques heures après eux.
        </p>
      </BookSection>

      <BookSection title="Un jour et une nuit sur Masser">
        <TitreScenario id="act-iv/ash-under-a-blue-world" />
        <p>
          Les personnages apprennent à marcher par grands bonds, surveillent la lanterne qui leur donne de l’air et rencontrent Jazhira, qui leur apprend la première moitié du prix. Puis ils ouvrent le puits du Pylône, et ils descendent fatigués avec de l’avance ou dorment et laissent Vaelion les rattraper.
        </p>
        <TitreScenario id="act-iv/the-aetherius-pylon" />
        <p>
          Il faut pousser de grands anneaux de pierre, accorder le cristal, puis poser la main sur la colonne en pensant à un seul monde, pendant que Vaelion essaie de prendre la place. Si le groupe réussit, le Numidium se fige au milieu d’un pas, et il restera figé jusqu’à l’aube.
        </p>
        <TitreScenario id="act-iv/resolution-activation-or-failure" />
        <p>
          Il n’y a plus d’ennemi, et le groupe a quelques heures pour réparer le navire et choisir, une fois que le <Pnj slug="mananaut-savant-irius-quill">savant Irius Quill</Pnj> ou la <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> a donné la seconde moitié du prix. Ensuite, chacun raconte ce que son personnage est devenu un an plus tard, et cela mérite une longue soirée.
        </p>
      </BookSection>

      <BookSection title="Deux adieux possibles">
        <p>Donnez les deux prix aux joueurs avant qu’ils décident. Sinon, la fin leur paraîtra injuste.</p>
        <BookHeading>Briser la colonne avant l’aube</BookHeading>
        <p>
          Cette nuit, le Pylône tient le colosse et les lunes en même temps. Si on le casse maintenant, le Numidium se brise pour toujours et tout le monde peut rentrer.
        </p>
        <p>
          Mais les lunes se dérèglent. Des ports seront noyés par les marées. La magie s’affaiblira pendant des années, et des malades soignés par des sorts mourront. À l’aube, la machine lâche le colosse et la casser ne sert plus à rien.
        </p>
        <BookHeading>Un gardien pour la lune rouge</BookHeading>
        <p>
          On peut aussi régler le Pylône pour qu’il démonte le Numidium pièce par pièce. En bas, on ne sent presque rien. Mais quelqu’un doit prendre la place de Jazhira et rester sur Masser jusqu’à sa mort, un personnage ou un allié qui accepte.
        </p>
        <p>
          La personne assise commande aussi le colosse. Si Vaelion est vivant, il se propose. Il tiendrait la machine, comme il le promet, et il finirait ce qu’il a commencé.
        </p>
        <BookHeading>Quand personne ne décide</BookHeading>
        <p>
          Si l’aube arrive avant le choix, le colosse repart et le monde se défait sous leurs yeux. C’est la pire des fins. Prévenez-les clairement.
        </p>
      </BookSection>

      <BookSection title="Souvenirs à emporter dans le Vide">
        <p>
          Ressortez vos notes avant le scénario 13. L’acte se sert de ce que les joueurs ont dit il y a longtemps.
        </p>
        <RuleBox title="La difficulté de cet acte" label="Règle">
          <p>
            <strong>La Coque.</strong> Il en faut au moins 2 pour rentrer.
          </p>
          <p>
            <strong>Les alliés.</strong> Chacun de ceux qui descendent avec le groupe l’aide une fois au scénario 14. Au scénario 15, on pourra demander à l’un d’eux de rester.
          </p>
          <p>
            <strong>Les ancres.</strong> C’est ce que chaque personnage regardait en quittant Nirn. Quand l’un d’eux perd son Sang-froid, un allié le ramène en prononçant son ancre. À la fin, l’oublier sera peut-être un prix à payer.
          </p>
          <p>
            <strong>Les promesses.</strong> Aux puissants du scénario 8, à Jazhira, ou à l’officier daedra qui a peut-être reçu un nom en échange du passage. Ils reviennent dans les épilogues.
          </p>
          <p>
            <strong>Les jets.</strong> Les DD vont de 13 à 18 et les compétences montent jusqu’à 10. Au scénario 14, un échec blesse ou coûte quelque chose, et le groupe garde ce qu’il a déjà obtenu.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Légendes vraies et légendes inventées">
        <RuleBox title="Masser et le colosse" label="Canon">
          <p>
            Dans les livres des jeux, les lunes seraient les restes du dieu mort Lorkhan, et le Numidium devait marcher avec le cœur de ce dieu. La campagne part de là. Les Mananautes et les Oiseaux du soleil, les navires volants d’Alinor, existent aussi dans les jeux.
          </p>
        </RuleBox>
        <RuleBox title="Landfall" label="Apocryphe">
          <p>
            Michael Kirkbride a écrit, en dehors des jeux, des textes où le Numidium anéantit Nirn et où les survivants s’exilent sur les lunes. La pire des fins vient de là.
          </p>
        </RuleBox>
        <RuleBox title="Le Pylône et ses habitants" label="Invention de campagne">
          <p>
            Le Pylône, l’observatoire et Jazhira n’existent dans aucun jeu. Au scénario 14, une option fait venir le Nérévarine, le héros de Morrowind, aux commandes d’un second colosse nommé Akulakhan. Gardez-la pour les tables que ça amuse.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les nuits qui suivront">
        <p>
          Si le monde est sauvé, tout le monde sait maintenant qu’on peut aller sur la lune. Un gardien aura un jour besoin qu’on le remplace. Ou bien des enfants grandiront presque sans magie, sous une lune fendue. Demandez aux joueurs laquelle de ces époques ils aimeraient visiter, et notez la réponse.
        </p>
      </BookSection>
    </BookPage>
  )
}
