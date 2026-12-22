import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="Situation">
        <p>
          L’Espoir de Cyrodiil décolle en pleine tempête, au-dessus d’une bataille. Des mortels quittent Nirn pour la
          première fois depuis des siècles, à bord d’un dirigeable qui n’a jamais fait cela. Entre Nirn et Masser s’étend le
          Vide, où l’Oblivion touche presque la coque. Des Daedra l’ont remarqué. Les PJ doivent amener le navire et ses gens
          jusqu’à la lune, et choisir ce qu’ils acceptent de perdre en route.
        </p>
      </BookSection>

      <ALire>
        <p>
          Au début, vous entendez encore la bataille à travers la coque. Puis le bruit s’amincit et les nuages tombent sous
          vos pieds. Le ciel, que vous avez toujours pris pour un plafond, continue de s’ouvrir. Quelqu’un derrière vous
          compte ses respirations à voix basse.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            Annoncez la <strong>Coque</strong> de départ (scénario 11) et révélez les avaries restées secrètes : une pince
            qui chante, un cap qui répond en retard, un glyphe qui s’éteint.
          </li>
          <li>
            Faites la liste de l’équipage : <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> s’il a survécu,{' '}
            <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>,{' '}
            <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,{' '}
            <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> s’il est du voyage, et trois mages du Synode.
          </li>
          <li>Si les notes des Mananautes ont été vérifiées au scénario 10, le premier test de barre gagne +2, que ses notes soient lues par lui ou par un autre. Si elles contiennent une erreur, le navire se posera loin du cratère. Si Irius est mort, Calara lit ses notes à voix haute. Elle bute sur son écriture et ne s’en cache pas.</li>
        </ul>
        <RuleBox title="Trois postes, une Coque" label="Règle">
          <p>
            À chaque scène marquée <strong>manœuvre</strong>, il faut tenir trois postes, chacun par un PJ différent. Un
            allié tient un poste vacant et réussit sur 11 ou plus au d20.
          </p>
          <ul>
            <li>
              <strong>La barre :</strong> Savoir (ciel et étoiles) ou Perception.
            </li>
            <li>
              <strong>Le tissage :</strong> Altération ou Sang-froid, auprès des mages qui persuadent le monde de laisser
              passer le navire.
            </li>
            <li>
              <strong>Le pont :</strong> Athlétisme, avec cordes, écoutilles et tôles.
            </li>
          </ul>
          <p>
            Poste raté, de peu ou de beaucoup : Coque -1, ou bien le PJ encaisse 1d6 dégâts pour l’éviter. Au joueur de choisir. À 0, le navire ne
            se disloque pas : il ira s’écraser sur Masser.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Le pont.</strong> À ciel ouvert, protégé par le verre de garde. Au bastingage, on sent où finit l’air.
          </li>
          <li>
            <strong>La chambre du cœur.</strong> Il y fait plus froid qu’ailleurs. Les mages y sont assis en cercle, et l’un
            d’eux saigne du nez.
          </li>
          <li>
            <strong>L’alcôve de navigation.</strong> Le schéma céleste, éclairé par-dessous. Les étoiles y sont dessinées
            comme des trous.
          </li>
          <li>
            <strong>Les coursives.</strong> Trop étroites pour deux personnes de front, et pour une seule en armure lourde
            avec un bouclier.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Percer la tempête (manœuvre)</BookHeading>
        <p>
          Une amarre casse et fouette le pont. Une écoutille refuse de se fermer. Un sceau de garde clignote. Trois ennuis en
          même temps, un par poste, tests à DD 13. Si l’horloge du scénario 11 était pleine et que personne n’a attaqué Alinor au scénario 10, des archers du Domaine tirent depuis la falaise, et le pont passe à DD 15.
        </p>

        <BookHeading>2. Le dernier regard</BookHeading>
        <p>
          Les nuages s’ouvrent. En bas, la guerre tient dans une main. Au milieu, une tache de laiton avance, et la campagne
          se plie autour d’elle comme une nappe qu’on tire. Demandez à chaque joueur :{' '}
          <strong>quel lieu ou quelle personne votre personnage cherche-t-il des yeux ?</strong>
        </p>
        <p>
          Notez la réponse : c’est son <strong>ancre</strong>. Quand un PJ perd son Sang-froid, un allié qui prononce son
          ancre le ramène aussitôt, sans dépenser d’action. Elle comptera au dernier scénario.
        </p>

        <BookHeading>3. Le bord du ciel</BookHeading>
        <p>
          Le givre fleurit sur le laiton. Une goutte d’eau reste suspendue devant un visage. L’horizon se courbe, et tout le
          monde teste son Sang-froid, DD 12. Laissez ensuite respirer la table, car c’est le moment des confidences. Helvion
          avoue que les marges des plans dwemers contiennent des avertissements qu’il a tus. Vedran demande ce que les PJ
          feront du navire au retour.
        </p>
        <Replique de="Vedran Relas">
          « Si nous réussissons, quelqu’un devra raconter ce que ça a coûté. Je préférerais que ce soit l’un de nous. »
        </Replique>

        <BookHeading>4. Les diablotins</BookHeading>
        <p>
          Une étoile grossit d’un coup. Il en tombe une grêle de petites ailes, presque comique jusqu’au premier crissement
          sur le métal. Les nuées rongent les sceaux, puis visent les mages. À la fin de chaque tour, s’il reste au moins une
          nuée sur la coque, Coque -1.
        </p>
        <ul>
          <li>
            <strong>Défendre les sceaux</strong> : on combat sur le pont, dehors, là où une chute dure longtemps.
          </li>
          <li>
            <strong>Défendre les mages</strong> : on combat à l’étroit. Si personne ne s’y rend, un mage tombe à la fin du
            deuxième tour, et le tissage passe à +2 de difficulté pour la suite.
          </li>
          <li>
            <strong>Appâter les nuées</strong> : elles aiment l’éthérium. Sortir le fragment les attire toutes sur son
            porteur et épargne la coque. Le kynreeve saura alors qui le porte.
          </li>
        </ul>

        <BookHeading>5. Le kynreeve</BookHeading>
        <p>
          La brèche s’élargit. Un Drémora en descend, comme par un escalier que lui seul voit. Il veut graver un glyphe sur la
          porte de la chambre du cœur, une marque qui permettra de retrouver ce navire où qu’il aille. Il l’atteint au
          troisième tour si rien ne le retient, et il lui faut un tour complet pour graver.
        </p>
        <Replique de="Le kynreeve">
          « Vous traversez la maison d’un autre sans frapper. Je viens seulement noter vos noms. »
        </Replique>
        <ul>
          <li>
            <strong>Le combattre.</strong> S’il est défié à voix haute par un seul PJ, l’honneur l’oblige à l’affronter
            d’abord.
          </li>
          <li>
            <strong>Le rejeter dans la brèche.</strong> Deux PJ, un angle, une corde, et un test difficile.
          </li>
          <li>
            <strong>Marchander.</strong> Il accepte de partir si un PJ lui donne son nom complet, de plein gré. Il ne grave
            rien et tiendra parole. Dites au joueur qu’une dette sera réclamée un jour : ce sera dans son épilogue.
          </li>
          <li>
            <strong>Effacer le glyphe</strong> après coup : Altération ou Savoir (Daedra), DD 15. Le PJ y laisse 3 de
            Magie ou 1d6 Santé.
          </li>
        </ul>
        <p>
          Si le glyphe reste, l’archimage Vaelion Sul suivra la même marque et arrivera un tour plus tôt au scénario 14.
        </p>

        <BookHeading>6. La correction (manœuvre)</BookHeading>
        <p>
          Le silence revient. Le navire dérive vers une étoile qui n’est pas la bonne. Il faut s’aligner sur Masser, et une
          tôle extérieure doit être redressée à la main pendant la manœuvre. Helvion est déjà en train de nouer sa corde.
          Barre et tissage à DD 14 (barre à DD 16 si le schéma est abîmé). Le poste du pont, c’est tenir la corde.
        </p>
        <Replique de="Helvion Sarn">« Si je tire deux fois, vous ramenez. Si je tire trois fois, vous coupez. »</Replique>
        <p>
          Sa botte glisse. Le test de corde est raté ? Laissez le joueur décider :
        </p>
        <ul>
          <li>
            <strong>Le ramener tout de suite</strong> : Helvion est sauf, la tôle reste tordue, Coque -1.
          </li>
          <li>
            <strong>Le laisser finir</strong> : la tôle est en place, puis la corde casse. Un PJ peut sauter le chercher
            (Athlétisme DD 15). S’il échoue, il est ramené avec une Blessure, et Helvion s’éloigne lentement, une main encore
            tendue vers la rambarde.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Regarder le Vide sans s’y perdre',
            competence: 'Sang-froid',
            dd: 12,
            reussite: 'Le PJ comprend que les étoiles sont des ouvertures. +2 à son prochain test de barre.',
            echec: '-2 à ses jets jusqu’à ce qu’un allié prononce son ancre.'
          },
          {
            situation: 'Repousser le kynreeve dans la brèche',
            competence: 'Athlétisme, avec l’aide d’un second PJ',
            dd: 16,
            reussite: 'Il tombe vers le haut et la brèche se referme sur lui.',
            echec: 'Il attrape un poignet. Celui qui poussait encaisse 1d10, et le glyphe avance d’un tour.'
          },
          {
            situation: 'Tenir la corde d’Helvion',
            competence: 'Athlétisme ou Survie',
            dd: 14,
            reussite: 'La tôle est redressée et l’artificier remonte en jurant.',
            echec: 'La corde file. Il faut choisir entre l’homme et la tôle.'
          },
          {
            situation: 'Trouver la signature de Masser',
            competence: 'Savoir (ciel et étoiles) ou Perception',
            dd: 14,
            reussite: 'La pression cède dans les oreilles : le navire appartient de nouveau à un endroit.',
            echec: 'Coque -1 ou 1d6 dégâts, comme à tout poste raté, et l’on se pose loin du cratère : l’air du scénario 13 commence à 5.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Nuée de diablotins',
            nombre: 'une pour deux PJ, plus une au troisième tour',
            sante: 8,
            garde: 12,
            attaque: 12,
            degats: '1d4',
            note: 'Ronge les protections. Les dégâts de zone la touchent au maximum.'
          },
          {
            nom: 'Drémora kynreeve',
            sante: 40,
            garde: 15,
            attaque: 16,
            degats: '1d10',
            note: 'Deux attaques, armure 1. Il ignore ceux qui ne lui barrent pas la route.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <p>
          Masser emplit la baie de navigation, rouge et criblée de trous. Le navire se pose dans un nuage de cendre qui met
          longtemps à retomber. L’acte III s’achève ici : +1 à une compétence utilisée, et +1 de fin d’acte.
        </p>
        <ul>
          <li>
            <strong>Coque 2 ou plus :</strong> le vaisseau pourra repartir.
          </li>
          <li>
            <strong>Coque 0 ou 1 :</strong> atterrissage brutal, chacun encaisse 1d6. Sans réparation, pas de retour par ce
            chemin.
          </li>
          <li>
            <strong>Helvion perdu :</strong> plus personne ne sait vraiment réparer. Son compas reste accroché à la rambarde.
          </li>
          <li>Reportez la Coque, le glyphe, l’ancre de chacun et, s’il y a lieu, le nom donné au kynreeve.</li>
        </ul>
      </BookSection>
    </ScenarioPage>
  )
}
