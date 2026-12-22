import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { Replique } from '@/components/Replique'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Le Dernier Choix' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/resolution-activation-or-failure">
      <BookSection title="Situation">
        <p>
          Le Pylône est éveillé et le Numidium figé, un pied en l’air. Cela durera jusqu’à ce que l’aube le touche. D’ici là,
          les PJ doivent décider : détruire la machine, ou la reconfigurer et laisser quelqu’un pour la tenir. Les deux
          solutions fonctionnent et les deux coûtent cher. Il n’y a plus d’ennemi à battre. Cette séance se joue surtout en
          paroles, avec un seul test par personnage, puis chacun raconte sa vie d’après.
        </p>
      </BookSection>

      <ALire>
        <p>
          Personne n’essaie plus de vous tuer. Il faut un moment pour le croire. La poussière du combat flotte encore à
          hauteur d’épaule. Sous la coupole, Nirn tourne lentement, et une ligne de lumière avance sur l’océan. Elle a encore
          du chemin à faire.
        </p>
      </ALire>

      <BookSection title="Avant de jouer">
        <ul>
          <li>
            Sortez vos notes : la <strong>Coque</strong>, l’<strong>ancre</strong> de chacun (scénario 12), les dettes, les accords passés au scénario 8, et ce que les PJ ont promis au sujet de la Clé pendant le conseil du scénario 10.
          </li>
          <li>
            Faites la liste des alliés vivants. Les répliques ci-dessous n’appartiennent qu’à eux. Un mort laisse un objet et
            une place vide, jamais une voix.
          </li>
          <li>
            Dans cette salle, un mensonge fait pâlir les rayons. Les joueurs l’ont vu au scénario 14. Rappelez-le : quand un
            personnage dira « je n’ai pas peur », la lumière répondra.
          </li>
        </ul>
        <RuleBox title="La fenêtre" label="Règle">
          <p>
            <strong>6 crans avant l’aube</strong> (4 si l’éveil a mal tourné). Chaque activité en coûte 1 : souffler et se
            soigner, réparer le vaisseau (+1 Coque, avec Helvion ou un test de Savoir (Dwemers) DD 14), étudier la machine,
            enterrer un mort, tenir une conversation qui compte. Le débat final ne coûte rien. Au dernier cran, il faut
            choisir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Lieux">
        <ul>
          <li>
            <strong>La salle du Pylône.</strong> Deux renfoncements se sont ouverts dans la colonne. L’un ressemble à un
            étau, l’autre à un siège.
          </li>
          <li>
            <strong>Le siège.</strong> La pierre est usée aux accoudoirs. Une main y a gravé des traits, par paquets de sept.
          </li>
          <li>
            <strong>Le dortoir et la serre.</strong> On peut y vivre. C’est petit, et la vue sur Nirn est magnifique.
          </li>
          <li>
            <strong>L’Espoir de Cyrodiil.</strong> Il faut au moins 2 de Coque pour rentrer.
          </li>
        </ul>
      </BookSection>

      <BookSection title="Scènes">
        <BookHeading>1. Ce qu’il reste</BookHeading>
        <p>
          Laissez les joueurs dépenser quelques crans librement. C’est le moment de panser les plaies, de parler à un allié
          ou de retourner voir Jazhira. Si <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> est vivant, il regarde l’image
          de Nirn et se tait. Sinon, son carnet est dans sa manche. On y trouve plié le folio qui manquait aux notes d’Irius, celui qui parlait du prix. Il y a noté les deux usages du Pylône, sans commentaire.
        </p>

        <BookHeading>2. Le prix, dit à voix haute</BookHeading>
        <p>
          Jazhira a déjà donné la moitié du prix. Si les PJ l’ont manquée, elle apparaît maintenant, une main posée sur le
          siège, et la leur dit. L’autre moitié vient de{' '}
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, descendu du vaisseau, ou de{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>. Si aucun des deux n’a survécu, le carnet de Vaelion suffit.
        </p>
        <Replique de="Irius Quill, ou Calara Vorian">
          « Les lunes règlent les marées, les naissances khajiits et une bonne part de ce que nous appelons magie. Si vous
          cassez l’horloge, elle cassera autre chose en tombant. Je peux vous dire quoi. Je préfère que vous le sachiez. »
        </Replique>
        <RuleBox title="Les deux issues, à lire telles quelles" label="Règle">
          <p>
            Ne cachez rien. Le choix n’a de poids que si la table connaît le prix. Répondez franchement à toutes les
            questions.
          </p>
          <p>
            <strong>Détruire.</strong> Le Numidium tombe pour toujours, et personne ne pourra recommencer. Tous les PJ peuvent
            repartir. En échange, les lunes se dérèglent. Les marées noieront des ports. Des enfants khajiits naîtront sous des
            formes que nul ne saura prévoir. La magie reculera pendant des années, et des malades que l’on guérissait
            mourront.
          </p>
          <p>
            <strong>Reconfigurer.</strong> Le Numidium est défait proprement, pièce par pièce, et Nirn ne sent presque rien.
            En échange, un PJ ou un allié prend le siège et ne quittera plus Masser. Il vivra, il pensera, il parlera à ceux
            qui viendront. S’il se lève, les éclats du colosse se chercheront de nouveau. Un jour, il faudra le remplacer. Et le Pylône existera encore, avec
            tous ceux qui voudront s’en emparer.
          </p>
        </RuleBox>

        <BookHeading>3. Le débat</BookHeading>
        <p>
          Posez les dés et laissez parler. Un allié donne son avis une fois, puis se tait. Aucun ne se propose pour le siège
          de lui-même : <strong>un PJ doit le lui demander, en face</strong>. Il acceptera ou refusera selon ce que la
          campagne a fait de lui.
        </p>
        <ul>
          <li>
            <strong>Irius</strong> penche pour reconfigurer. Si on le lui demande, il accepte trop vite, et la lumière pâlit
            quand il jure n’avoir aucun regret.
          </li>
          <li>
            <strong>Calara</strong> refuse de détruire ce qu’on ne sait pas refaire. Elle accepte le siège si un PJ promet de
            protéger ses apprentis de la politique du Synode.
          </li>
          <li>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> veut détruire : une arme cachée finit
            toujours volée. Elle refuse le siège et dit pourquoi : elle ouvrirait la porte au premier visiteur, par ennui.
          </li>
          <li>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong> accepte si les PJ l’ont rattrapé au
            scénario 13. Il demande que son nom soit donné à sa Maison, et rien d’autre.
          </li>
          <li>
            <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong> a peur, le dit, et accepte si on
            lui promet une relève.
          </li>
          <li>
            <strong>Vaelion</strong>, s’il vit, se propose. Il ne ment pas : il tiendrait le siège à la perfection. Il
            tiendrait aussi le Numidium. Si les joueurs acceptent, le colosse se remet en marche sous ses ordres dès leur
            départ. Calara, Irius ou le carnet de l’archimage le leur apprend avant.
          </li>
        </ul>
        <Replique de="Irius Quill">
          « L’appareil se moque de savoir si vous en êtes dignes. Il veut savoir si vous serez encore d’accord demain. »
        </Replique>
        <Replique de="Silene Noct">
          « Une victoire propre, c’est le premier mensonge qu’un empire se raconte. »
        </Replique>
        <RuleBox title="S’ils cherchent une troisième voie">
          <p>
            Encouragez-les, sans effacer le prix. <strong>Une relève</strong> est possible : quelqu’un prend le siège
            maintenant, et les autres jurent de revenir. Il faut alors garder un vaisseau, donc laisser à l’Empire la route des
            lunes. <strong>Jazhira</strong> ne peut plus tenir le Pylône, mais elle peut rester auprès de celui qui le tient,
            si on lui a dit la vérité. <strong>Retenir l’aube quelques jours</strong>, puis détruire : quelqu’un occupe le siège le temps d’évacuer les ports. Un PJ y laisse son ancre, un allié sa mémoire. Le reste du prix ne change pas.
          </p>
        </RuleBox>
        <p>
          Si la table est partagée, demandez à chacun de poser une main sur l’étau ou sur le siège. La majorité ne lie
          personne : un PJ peut agir seul, et les autres peuvent l’en empêcher. Laissez-les parler d’abord. S’il faut des dés, les deux joueurs lancent Discours ou Athlétisme, et l’égalité revient à celui qui retient l’autre.
        </p>

        <BookHeading>4. Le geste</BookHeading>
        <p>
          La décision est prise et la machine obéit. Personne ne refait l’éveil. Chaque PJ décrit comment il aide, avec la
          compétence qui raconte le mieux qui il est devenu. <strong>Un test chacun, DD 15.</strong> Le résultat ne remet pas
          le choix en cause. Il dit ce que l’on perd en plus.
        </p>
        <RuleBox title="Chaque échec se paie" label="Règle">
          <p>Le joueur qui échoue choisit ce qu’il donne. Chaque prix ne peut servir que deux fois pour tout le groupe.</p>
          <ul>
            <li>
              <strong>Le vaisseau :</strong> Coque -1. Au moment de payer, une rangée de plaques se détache et résonne dans
              le puits.
            </li>
            <li>
              <strong>Un allié :</strong> il se place entre le PJ et le contrecoup. Il gardera une infirmité, que le joueur
              décrit.
            </li>
            <li>
              <strong>Un souvenir :</strong> le PJ perd son ancre. Rayez-la de la fiche. Lui seul ne saura plus de quoi il
              s’agissait.
            </li>
          </ul>
          <p>
            Celui qui prend le siège ne lance rien. Il dit oui, et les rayons ne pâlissent pas. S’il hésite, attendez-le.
          </p>
        </RuleBox>
        <ul>
          <li>
            <strong>Si l’on détruit :</strong> l’étau se referme sur le fragment. La note monte jusqu’à devenir
            insupportable, puis cesse. Une fissure bleue court sur toute la face de Masser. Il faut remonter, vite.
            Jazhira tient la porte et ne suit pas.
          </li>
          <li>
            <strong>Si l’on reconfigure :</strong> les rayons se replient, l’un après l’autre, sur la personne assise. Elle
            ouvre les yeux et décrit ce qu’elle voit : une mer, un marché, des gens qui lèvent la tête. Sous un pied de
            laiton qui s’effrite, un village a encore ses toits.
          </li>
        </ul>

        <BookHeading>5. Le retour</BookHeading>
        <p>
          Laissez une dernière conversation à ceux qui se séparent, sans la presser. Puis regardez la Coque.
        </p>
        <ul>
          <li>
            <strong>2 ou plus :</strong> l’Espoir de Cyrodiil repart. Si le Pylône est détruit, son cœur s’éteint dans les
            derniers milliers de pas, et l’on finit en vol plané : test de groupe, Athlétisme ou Survie DD 14. En cas d’échec,
            chacun encaisse 2d6, et le vaisseau ne volera plus.
          </li>
          <li>
            <strong>0 ou 1, Pylône reconfiguré :</strong> la personne sur le siège peut ouvrir un passage, une seule fois.
            C’est son premier geste, et le dernier qu’elle fait pour elle-même : revoir ses amis franchir une porte qui donne
            sur l’herbe.
          </li>
          <li>
            <strong>0 ou 1, Pylône détruit :</strong> restent l’épave dorée de l’Oiseau du soleil et tout ce qu’on peut en
            tirer. Ils rentreront, mais dans plusieurs mois. Demandez-leur comment ils ont tenu, et ce que Nirn est devenue
            sans nouvelles d’eux.
          </li>
        </ul>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Le geste, pour détruire',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le PJ épargne quelque chose à Nirn. Il nomme un port, un peuple ou un malade : celui-là sera sauvé.',
            echec: 'Il paie : vaisseau, allié ou souvenir.'
          },
          {
            situation: 'Le geste, pour reconfigurer',
            competence: 'Au choix du joueur, une fois chacun',
            dd: 15,
            reussite: 'Le PJ laisse un cadeau à celui qui reste : un livre, un air de musique, une plante, une habitude.',
            echec: 'Il paie : vaisseau, allié ou souvenir.'
          },
          {
            situation: 'Étudier la machine avant de choisir',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'La machine répond à une question précise sur l’une des deux issues. Tous les PJ gagnent +2 au geste.',
            echec: 'La réponse vient quand même, avec une vision : le PJ voit la personne qu’il aime le plus dans l’issue qu’il redoute.'
          },
          {
            situation: 'Réparer le vaisseau à temps',
            competence: 'Savoir (Dwemers), aucun test avec Helvion',
            dd: 14,
            reussite: 'Coque +1.',
            echec: 'Coque +1, mais la réparation prend un cran de plus.'
          },
          {
            situation: 'Poser un navire dont le cœur s’éteint',
            competence: 'Athlétisme ou Survie, test de groupe',
            dd: 14,
            reussite: 'On glisse sur un lac au petit matin, devant un pêcheur stupéfait.',
            echec: '2d6 à chacun, et l’Espoir de Cyrodiil finit sa carrière dans un champ.'
          }
        ]}
      />

      <BookSection title="Fin et suites">
        <BookHeading>Si l’on détruit : la marée</BookHeading>
        <p>
          Le Domaine perd son arme et la moitié de ses mages. La guerre s’éteint faute de moyens. Dans les temples, les
          guérisseurs réapprennent les plantes. La nuit, la lune rouge porte une cicatrice bleue, et les pêcheurs ne se fient
          plus à leurs tables de marées. On remercie les PJ. On leur demande aussi, dans certains ports, s’ils savaient. En
          jeu, toute magie coûte le double pendant les années qui suivent.
        </p>
        <BookHeading>Si l’on reconfigure : la lampe</BookHeading>
        <p>
          Le Numidium se démonte tout seul. On retrouve des engrenages dans les champs pendant un siècle. La guerre s’arrête
          sur une trêve, avec un Domaine intact et humilié. Depuis Nirn, par nuit claire, un point bleu brille sur Masser, et
          les enfants lui donnent un nom. La légate{' '}
          <Pnj slug="legate-serena-aquilios">Serena Aquilios</Pnj> veut une garnison là-haut. L’assistant{' '}
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj> veut que personne n’en parle. Celui qui est assis a son avis sur la
          question.
        </p>
        <BookHeading>Si l’aube arrive sans décision</BookHeading>
        <p>
          Le pied de laiton se pose. Le Numidium reprend sa marche, et le Pylône ne peut plus que regarder. Nirn se défait
          ville après ville, sous les yeux de ceux qui sont sur la lune. La campagne peut continuer : une poignée de réfugiés,
          une serre de sucrelune, un vaisseau à réparer et un monde à reprendre. Des textes apocryphes appellent cette
          catastrophe <em>Landfall</em>. Prévenez clairement la table au dernier cran.
        </p>

        <BookHeading>L’épilogue de chacun</BookHeading>
        <p>
          Gardez au moins une heure. Un personnage à la fois, cinq minutes environ, un an après. Le joueur raconte et vous
          jouez ceux qu’il rencontre. Posez-lui trois questions, puis tirez une dette de vos notes.
        </p>
        <ol>
          <li>Où êtes-vous quand vous levez les yeux vers Masser ?</li>
          <li>Qui est venu vous voir, et que lui cachez-vous ?</li>
          <li>Qu’avez-vous fait de ce que vous savez du ciel : donné, brûlé ou gardé ?</li>
        </ol>
        <RuleBox title="Des dettes à présenter">
          <ul>
            <li>
              <strong>La prison.</strong> Un clerc de la Légion rouvre le dossier d’arrestation du PJ et lui tend la plume. Il
              peut corriger le motif.
            </li>
            <li>
              <strong>S’rifa</strong>, si elle a survécu, a encore volé quelque chose. Cette fois, c’est pour le rendre.
            </li>
            <li>
              <strong>Le kynreeve</strong> se présente à celui qui a donné son nom. Il frappe à la porte avant d’entrer. Il
              veut un service, un seul, et laisse au joueur le soin d’imaginer lequel.
            </li>
            <li>
              <strong>Lucan Meroval</strong>, s’il n’a jamais été pris, est devenu un fonctionnaire apprécié. Son bureau est au bout du
              couloir.
            </li>
            <li>
              <strong>Les promesses du bastion.</strong> Serena voulait la Clé détruite, Calara la voulait intacte, Vedran voulait les restes du colosse. Celui à qui l’on a menti demande un rendez-vous. </li> <li> <strong>Les accords du scénario 8.</strong> Ne présentez que ceux qui ont été conclus. Caeso compte les rapports hebdomadaires qui manquent, et Serena décide si c’est une faute. <Pnj slug="councilor-vicentius-daro">Daro</Pnj> a toujours la tablette dans son coffre : il la rend si aucun scandale n’a éclaté, il nie l’avoir reçue dans le cas contraire. Les apprentis de Calara ont suivi son protocole et réclament une place au chantier suivant. Silene brûle devant le PJ le seul papier qui porte son nom, ou vient demander qui l’a écrit. La maison Redoran a construit quelque chose d’après le journal copié, juste ou faux. </li> <li> <strong>Le fils de Tullus Adrio</strong> va bien si les PJ ont tenu leur promesse au greffier. Sinon, c’est le père qui ouvre, et il ne les fait pas entrer. </li> <li> <strong>Ammar al-Rihad</strong>, s’il est libre, vient reprendre sa taille d’os. S’il a été emmené à Alinor, une lettre arrive avec la liste des prisonniers libérés. À vous de voir si son nom y figure. </li> <li> <strong>Vaelor</strong>, s’il court encore, envoie une page blanche et une adresse. Il cherche un employeur. </li>
            <li>
              <strong>La bague de Vedran</strong>, s’il est mort, doit être portée en Morrowind. Une fille ouvre la porte.
            </li>
            <li>
              <strong>La caravane de Jazhira.</strong> Une vieille Khajiite d’Elsweyr connaît une berceuse qui parle d’une
              tante partie vivre dans la lune.
            </li>
          </ul>
        </RuleBox>
        <ul>
          <li>
            <strong>Celui qui a perdu son ancre</strong> ne raconte pas seul. Un autre joueur joue la personne ou le lieu
            oublié, qui le reconnaît. Lui, non.
          </li>
          <li>
            <strong>Celui qui est resté sur Masser</strong> passe en dernier. Un an a passé, il a gravé ses traits sur
            l’accoudoir. Il entend des pas dans le puits. Demandez à la table qui descend, et laissez-les parler.
          </li>
          <li>
            <strong>Un PJ mort</strong> a aussi son épilogue : son joueur choisit qui apprend la nouvelle, et joue cette
            personne.
          </li>
        </ul>

        <RuleBox title="L’Âge du Vide" label="Pour une autre campagne">
          <p>
            On sait maintenant que le ciel se traverse. L’Empire ressort les archives des Mananautes, Alinor redessine ses
            Oiseaux du soleil, et des Khajiits réclament le droit de pèlerinage sur leurs propres lunes. Au Marais noir, des
            Argoniens font pousser une coque. Quelqu’un devra prendre la relève sur Masser, ou vivre sous une lune fendue.
          </p>
        </RuleBox>

        <p>
          Pour finir, refermez le livre sur une image. Un soir ordinaire, dans une cour de prison à la frontière de Cyrodiil
          et de Lenclume, un détenu demande au garde pourquoi la lune a changé. Le garde s’assoit. Il connaît une histoire.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
