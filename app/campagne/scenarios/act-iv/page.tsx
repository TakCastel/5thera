import Link from 'next/link'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata = { title: 'Acte IV, Le Bastion des étoiles' }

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

      <BookSection title="Ce qui se joue">
        <p>
          Les PJ sont sur Masser, avec un vaisseau abîmé et ce qu’il reste d’équipage. Quelque part sous la cendre, le
          Pylône d’Aetherius peut arrêter le Numidium. L’archimage{' '}
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> vient le chercher en personne. L’acte commence dans une plaine sans fin et se termine dans une seule pièce, autour d’une décision.
        </p>
        <p>
          Le « Bastion des étoiles » est le complexe enfoui sous le cratère. Des mages l’ont bâti à l’Ère mérethique, des
          Mananautes et des Khajiits y ont vécu, et sa dernière gardienne est morte à son poste.
        </p>
      </BookSection>

      <BookSection title="Les scénarios">
        <BookHeading>Marcher là où personne ne marche</BookHeading>
        <p>
          On apprend à se déplacer dans une pesanteur trop légère, on compte son air, on trouve l’entrée. Une pilote morte
          depuis des siècles explique la moitié de ce que coûte la machine. Le ton est à l’émerveillement et à la prudence.
        </p>
        <LienScenario id="act-iv/ash-under-a-blue-world" />

        <BookHeading>Travailler sous les coups</BookHeading>
        <p>
          Il faut éveiller le Pylône pendant que l’archimage essaie de s’en emparer. Tous les profils servent : pousser,
          déchiffrer, tenir bon, protéger. À la fin, le Numidium est figé, pas encore vaincu.
        </p>
        <LienScenario id="act-iv/the-aetherius-pylon" />

        <BookHeading>Décider</BookHeading>
        <p>
          Détruire le Pylône, ou le reconfigurer et y laisser quelqu’un. Les joueurs connaissent le prix des deux avant de
          trancher. La séance se termine par un épilogue pour chaque personnage.
        </p>
        <LienScenario id="act-iv/resolution-activation-or-failure" />
      </BookSection>

      <BookSection title="Ce qu’il faut suivre d’un scénario à l’autre">
        <ul>
          <li>
            <strong>La Coque</strong> de l’Espoir de Cyrodiil. Il en faut 2 pour rentrer.
          </li>
          <li>
            <strong>Les vivants.</strong> Chaque allié sauvé aide une fois au scénario 14 et peut être sollicité au 15.
          </li>
          <li>
            <strong>Les ancres.</strong> Le lieu ou la personne que chaque PJ a cherché des yeux en quittant Nirn. Elles
            soutiennent les tests de Sang-froid et peuvent servir de monnaie à la fin.
          </li>
          <li>
            <strong>Les dettes.</strong> Un nom donné à un Drémora, une promesse faite à un fantôme. Elles reviennent dans les
            épilogues.
          </li>
          <li>
            <strong>Le prix du choix.</strong> Une moitié au scénario 13, l’autre au 15, toujours avant la décision.
          </li>
        </ul>
        <RuleBox title="Difficulté" label="Règle">
          <p>
            Les DD vont de 13 à 18 et le plafond des compétences passe à 10. Au scénario 14, chaque test doit faire avancer la
            scène : un échec blesse, éloigne ou coûte quelque chose, sans jamais effacer ce qui est acquis.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qui vient des jeux, et le reste">
        <RuleBox title="Masser" label="Canon">
          <p>
            Dans les livres des jeux, les deux lunes sont liées au dieu mort Lorkhan, dont elles seraient les restes. Le
            Numidium a été conçu autour du Cœur de Lorkhan. La campagne s’appuie sur cette parenté : ce qui agit sur les lunes
            agit sur le colosse. Les Mananautes et les Oiseaux du soleil d’Alinor existent eux aussi.
          </p>
        </RuleBox>
        <RuleBox title="Landfall" label="Apocryphe">
          <p>
            La chute de Nirn sous les pas du Numidium et l’exil des survivants vers les lunes viennent de textes écrits hors
            des jeux par Michael Kirkbride. Ils inspirent la pire des fins possibles, si l’aube arrive avant la décision.
          </p>
        </RuleBox>
        <RuleBox title="Le Pylône d’Aetherius" label="Invention de campagne">
          <p>
            Le Pylône, l’observatoire et la pilote Jazhira n’existent dans aucun jeu. La venue du Nérévarine aux commandes
            d’Akulakhan est une option du scénario 14, à réserver aux tables qui l’apprécieront.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Après la dernière séance">
        <p>
          Si le monde est sauvé, il sait désormais que le ciel se traverse, et cela suffit à lancer une autre campagne. Si le
          Pylône est tenu, quelqu’un devra un jour prendre la relève. S’il est détruit, une génération entière grandira avec
          peu de magie, sous une lune fendue. Demandez aux joueurs laquelle de ces époques ils aimeraient visiter.
        </p>
      </BookSection>
    </BookPage>
  )
}
