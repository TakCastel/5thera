import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Le Pylône d’Aetherius' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="Situation">
        <p>
          Au fond du complexe se dresse le Pylône d’Aetherius. L’éveiller figera le Numidium, le temps de décider de son
          sort. L’archimage <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> arrive au même moment, avec une garde réduite.
          Il compte se servir de la machine pour choisir, parmi toutes les histoires possibles, celle
          où l’Empire n’a jamais existé. Les PJ doivent travailler et se battre en même temps.
        </p>
      </BookSection>

      <ALire>
        <p>
          Le puits débouche sur une salle ronde dont vous ne voyez pas le plafond. Au centre s’élève une colonne de cristal et
          de métal mêlés, pâle comme une étoile derrière la glace. De fins rayons en sortent, touchent les murs, et les
          inscriptions s’allument à leur passage. L’un d’eux s’arrête sur vous, puis repart.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <p>Établissez combien de tours les PJ ont devant eux avant l’arrivée de Vaelion. La base est de 1. À 0, il descend le puits sur leurs talons.</p>
        <ul>
          <li>Ils sont entrés sans dormir au scénario 13 : +1.</li>
          <li>Le glyphe du kynreeve est resté sur la coque : -1.</li>
          <li>Ils ont aligné la porte et la referment derrière eux : +1.</li>
          <li>Lucan Meroval a été pris au scénario 11 : ils attendaient cette visite et ont encombré le puits. +1.</li>
        </ul>
        <p>
          Deux autres points comptent. L’ennemi joue avant tout le monde à son premier tour si la couture du cratère a été allumée avec le fragment, ou si le Thalmor a obtenu la tablette ou sa copie au scénario 7 : Vaelion a étudié la route et le plan des lieux. Si le Domaine a obtenu du verre de garde au scénario 11, l’Oiseau du soleil tirera deux
          fois.
        </p>
        <RuleBox title="Ce que fait chaque allié" label="Règle">
          <p>Un allié présent agit une fois dans la scène, quand un joueur le lui demande.</p>
          <ul>
            <li>
              <Pnj slug="magister-calara-vorian">Calara</Pnj> : une réussite offerte en résonance.
            </li>
            <li>
              <Pnj slug="master-artificer-helvion-sarn">Helvion</Pnj> : une réussite offerte en mécanique.
            </li>
            <li>
              <Pnj slug="redoran-envoy-vedran-relas">Vedran</Pnj> : il occupe un garde jusqu’à la fin du combat.
            </li>
            <li>
              <Pnj slug="whisper-agent-silene-noct">Silene</Pnj> : elle surveille le portail (scène 4).
            </li>
            <li>
              <Pnj slug="mananaut-savant-irius-quill">Irius</Pnj>, resté au vaisseau : sa voix passe par le fragment, que le
              cœur du navire fait chanter. +2 à un test de Sang-froid.
            </li>
          </ul>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>Le puits.</strong> Des lames y tournent, réglées pour un monde où l’on tombe lentement. Elles sont à
            l’arrêt, sauf si les PJ se sont battus contre la ronde.
          </li>
          <li>
            <strong>La couronne.</strong> Trois anneaux de pierre autour du Pylône. On les pousse à l’épaule, et on s’envole
            si on lâche.
          </li>
          <li>
            <strong>Le berceau.</strong> Une encoche à la taille exacte du fragment, à découvert.
          </li>
          <li>
            <strong>Les rayons.</strong> Entrer dans l’un d’eux inflige 1d10 dégâts. Une lentille cassée suffit à en dévier
            un.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Le puits</BookHeading>
        <p>
          On descend par bonds, de palier en palier. Si les lames tournent, chacun teste son Athlétisme, DD 14, ou encaisse 1d10. Au premier palier, un volant de pierre les commande (Crochetage DD 15, en cas d’échec 1d6 dégâts et les lames gardent leur état). Les arrêter protège la descente et la remontée. Les faire tourner derrière soi coûte un garde à Vaelion, et il faudra les repasser pour sortir. Une inscription avertit, une fois lue à voix haute : « Ici, ce que vous dites est entendu. » Le premier
          mensonge prononcé dans la salle fera pâlir tous les rayons un instant. Vaelion le sait aussi.
        </p>

        <BookHeading>2. Comprendre la machine</BookHeading>
        <p>
          Le fragment bourdonne plus fort près du berceau. Les rayons dessinent les phases des lunes. Donnez ces indices sans
          test, puis présentez la règle d’éveil.
        </p>
        <RuleBox title="Éveiller le Pylône" label="Règle">
          <p>
            Trois étapes, <strong>deux réussites chacune</strong>, DD 15. Un test remplace l’action du PJ. La machine n’accepte qu’<strong>une réussite par tour</strong> : à deux ou trois sur la couronne, on assure le résultat pendant que les autres se battent. Les réussites offertes par un allié ou par le motif d’un garde s’ajoutent à celle du tour.
          </p>
          <ul>
            <li>
              <strong>Mécanique</strong> : pousser les anneaux. Athlétisme ou Crochetage.
            </li>
            <li>
              <strong>Résonance</strong> : accorder le fragment dans le berceau. Savoir (ciel ou Dwemers) ou Altération.
            </li>
            <li>
              <strong>Esprit</strong> : tenir l’image d’un seul monde. Sang-froid. Possible seulement quand les deux autres
              sont finies.
            </li>
          </ul>
          <p>
            Rater de 1 à 4 compte comme une réussite, avec 1d6 dégâts ou un objet perdu. Rater davantage : l’anneau revient
            en arrière, et le PJ dérive jusqu’à son prochain tour. Les réussites acquises ne se perdent jamais. Les +2
            obtenus à la bibliothèque et à l’observatoire s’appliquent ici, comme les relances de Sang-froid offertes par Jazhira ou par le souvenir de Livia.
          </p>
        </RuleBox>

        <BookHeading>3. L’archimage</BookHeading>
        <p>
          Il entre sans se presser, entouré de trois gardes silencieux. Si{' '}
          <Pnj slug="justiciar-larethil">Larethil</Pnj> a survécu au Marais noir, elle est du nombre et ne porte plus son
          masque. Vaelion lève une main, et personne n’attaque. Il accorde un tour de paroles.
        </p>
        <Replique de="Vaelion Sul">
          « Dans l’une des histoires que je peux choisir, on ne vous a jamais arrêtés. Vous dormez chez vous. Vous ignorez
          mon nom. Écartez-vous, et je vous la donne. »
        </Replique>
        <p>
          Il ne ment pas, et les rayons ne pâlissent pas. S’il a vu juste sur un PJ (la vision de la serre, la raison de son
          arrestation), servez-vous-en. Les joueurs peuvent :
        </p>
        <ul>
          <li>
            <strong>Le faire parler</strong> : Discours DD 16 pour gagner un tour de travail sous son nez. Il finit par s’en
            apercevoir et le salue d’un mouvement de tête.
          </li>
          <li>
            <strong>S’adresser à Larethil</strong> : a-t-elle une place dans l’histoire qu’il prépare ? Vaelion répond « bien sûr », et la lumière pâlit. Discours DD 15 : elle quitte la salle sans un mot. Sinon, elle frappe la première.
          </li>
          <li>
            <strong>Frapper</strong> : l’attaque surprise est impossible, mais les PJ choisissent leur première cible.
          </li>
        </ul>

        <BookHeading>4. Le combat dans les rayons</BookHeading>
        <p>
          Vaelion vise celui qui travaille plutôt que celui qui cogne. Un PJ touché pendant qu’il agit sur la couronne doit
          réussir un Athlétisme DD 13 ou lâcher prise. Chaque garde porte cousu dans sa manche un morceau du motif d’éveil :
          le ramasser et le lire (une action) donne une réussite à l’étape de votre choix. Abattre un garde fait donc
          avancer la machine.
        </p>
        <ul>
          <li>
            <strong>Tour 2 de Vaelion, le portail.</strong> L’air tremble au bord de la salle. Si Silene est là, elle s’y
            jette. Un PJ peut la soutenir (Athlétisme, Altération ou Conjuration DD 15) : elle revient avec du givre sur les
            cils. Si personne ne bouge, le portail se referme sur elle. Sans Silene, un PJ doit s’en charger, ou un soldat de
            plus entre.
          </li>
          <li>
            <strong>Tour 4, l’Oiseau du soleil.</strong> Le vaisseau doré plonge. Une voix crie, celle d’Irius, de Calara ou du mage resté à la barre : il faut choisir où tombe le tir. L’Espoir de Cyrodiil s’interpose (Coque -2, impossible s’il est couché dans la cendre), ou bien la salle encaisse, et chacun teste Athlétisme
            DD 15 ou subit 1d10. Si le Domaine a du verre de garde, la même question revient au tour 6.
          </li>
          <li>
            <strong>Vaelion à la moitié de sa Santé.</strong> Son calme se fissure. Il cesse de se défendre et tente
            d’arracher le fragment : sa Garde tombe à 13, son Attaque monte à 18. S’il tient le fragment au début de son tour, chacun de ses gardes retrouve l’initiative et l’éveil s’arrête jusqu’à ce qu’on le lui reprenne.
          </li>
        </ul>
        <RuleBox title="Un second colosse" label="Option, invention de campagne">
          <p>
            Pour une table qui aime les textes les plus étranges de l’univers : au tour 4, une masse de laiton surgit du noir
            et percute l’Oiseau du soleil. C’est Akulakhan, relevé et piloté par le Nérévarine, venu régler une vieille dette.
            Personne ne le voit de près ; on sent un choc dans la pierre et un goût de métal. Il épargne alors tout tir au
            vaisseau et à la salle. Dans les jeux, le Nérévarine a mis fin au projet Akulakhan. Son rôle de pilote vient d’un
            texte apocryphe, <em>Landfall: Day One</em>.
          </p>
        </RuleBox>

        <BookHeading>5. L’éveil</BookHeading>
        <p>
          La sixième réussite tombe. Le bourdonnement devient une note claire, et les rayons s’immobilisent. Sous la coupole,
          l’image de Nirn apparaît. Le point de laiton s’est arrêté, un pied levé au-dessus d’un village.
        </p>
        <p>
          Si Vaelion est encore debout, son armure perd ses protections (Garde 12) et ses gardes survivants baissent les
          yeux. Il ne se rendra pas. À 0 de Santé il est à terre, et les PJ décident s’ils l’achèvent, le soignent ou le
          laissent. Vivant, il aura une dernière proposition à faire au scénario 15.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Pousser un anneau de la couronne',
            competence: 'Athlétisme ou Crochetage',
            dd: 15,
            reussite: 'L’anneau s’enclenche. Une réussite.',
            echec: 'Il revient d’un coup. Le PJ s’envole vers les rayons et peut être rattrapé.'
          },
          {
            situation: 'Accorder le fragment',
            competence: 'Savoir (ciel ou Dwemers) ou Altération',
            dd: 15,
            reussite: 'Le Pylône change de note. Une réussite.',
            echec: 'Le fragment saute du berceau et flotte. L’ennemi le plus proche tend la main.'
          },
          {
            situation: 'Tenir l’image d’un seul monde',
            competence: 'Sang-froid',
            dd: 15,
            reussite: 'Le joueur décrit un détail vrai de Nirn. Une réussite.',
            echec: 'Il voit deux versions de ce détail et ne sait plus laquelle est la sienne : -2 jusqu’à ce qu’un allié dise son ancre.'
          },
          {
            situation: 'Pousser un ennemi dans un rayon',
            competence: 'Combat au contact ou Athlétisme, contre sa Garde',
            dd: '12 à 15, selon la cible',
            reussite: '1d10 dégâts, sans tenir compte de l’armure. Il dérive et perd un tour.',
            echec: 'Le PJ se retrouve entre l’ennemi et le rayon : il est la prochaine cible.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Vaelion Sul',
            sante: 36,
            garde: 15,
            attaque: 16,
            degats: '1d10',
            note: 'Deux attaques par tour, à distance ou au contact, contre deux cibles différentes s’il le peut.'
          },
          {
            nom: 'Garde de l’archimage',
            nombre: 'trois, ou deux avec Larethil',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Soldat du Thalmor. Porte un morceau du motif d’éveil.'
          },
          {
            nom: 'Larethil',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: 'Deux attaques. Seulement si elle a survécu au scénario 11.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <ul>
          <li>
            <strong>Le Pylône est éveillé :</strong> le Numidium est figé, rien de plus. Une inscription s’allume, lisible par
            tous : « Tenu jusqu’à l’aube ». Sur l’image de Nirn, la ligne du jour avance vers le colosse. À l’aube, Masser se couchera pour lui, et demain c’est la nouvelle lune.
          </li>
          <li>
            <strong>Les PJ tombent tous :</strong> l’activation se termine mal. Le Pylône s’accroche à l’un d’eux pour finir
            sa phrase, et le choc brise la garde de Vaelion, qui s’effondre. Ce PJ se réveille avec une Blessure et entend la
            machine penser. Au scénario 15, la fenêtre a 2 crans de moins.
          </li>
          <li>
            <strong>Vaelion l’emporte autrement</strong> (les PJ fuient ou acceptent son offre) : ils se réveillent chez eux,
            dans un monde sans Empire, et l’un d’eux se souvient. C’est une autre campagne, qui mérite d’être jouée.
          </li>
          <li>
            Privé de son maître, l’Oiseau du soleil s’est couché dans la cendre, à une heure de marche. Notez-le : son épave peut servir. </li> </ul> <p>Chaque PJ gagne +1 dans une compétence utilisée avec enjeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
