import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'La Politesse de l’acier' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/courtesy-of-steel">
      <BookSection title="Le capitaine et sa commande">
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> dirige une petite compagnie de mercenaires, et il a
          accepté un contrat bien payé. Il doit rapporter au Thalmor une tablette et un morceau d’éthérium, qu’un courrier
          viendra chercher cette nuit même dans un relais de montagne. Il est arrivé à l’Airain creux pour découvrir que
          d’autres étaient descendus avant lui. Plutôt que de risquer ses gens dans une ruine pleine de pièges, il a décidé
          d’attendre à la sortie.
        </p>
        <p>
          Tout irait bien pour lui si son ordre écrit ne se terminait pas par une ligne qu’il n’a montrée à personne. On lui
          demande de ne laisser aucun témoin. Cassian a tué des gens dans sa vie, mais il ne s’est jamais considéré comme un
          assassin, et il n’a pas l’intention d’obéir. Il n’a pas non plus osé en parler à son équipe. Il espère régler
          l’affaire vite, repartir avec les objets, et n’avoir jamais à raconter ce qu’il y avait en bas de la page.
        </p>
        <p>
          La scène peut donc devenir un combat, une négociation ou une course dans les éboulis, et les trois donnent une bonne
          séance. Jouez Cassian comme un homme embarrassé, qui revient trop souvent sur les mêmes assurances. Les joueurs comprendront qu’il cache quelque chose et chercheront quoi.
        </p>
      </BookSection>

      <BookSection title="Combien ils sont, et ce qu’ils savent">
        <p>
          La taille de l’équipe dépend de l’Avance. À 2 ou plus, Cassian n’est accompagné que de{' '}
          <Pnj slug="mercenary-mage-linneve">Linneve</Pnj>, sa mage, et de{' '}
          <Pnj slug="mercenary-archer-tomas-rell">Tomas Rell</Pnj>, son archer. À 1, ajoutez un homme de main. À 0 ou moins,
          ajoutez-en deux. Avec trois joueurs seulement, retirez un homme de main ou, s’il n’y en a pas, Linneve.
        </p>
        <p>
          Si les personnages ont espionné la réunion du scénario 4, ils reconnaissent le foulard et la chevalière du capitaine.
          S’ils le lui disent en face, il est touché. Cassian déteste qu’on sache pour qui il travaille, et le groupe gagne +2 à son
          premier test de Discours. Pensez aussi à demander si tout le monde veut souffler avant de sortir, au cas où ils ne
          l’auraient pas fait depuis leur dernier combat.
        </p>
        <p>
          La réponse donnée aux gens du col compte beaucoup ici. Si le groupe leur a dit honnêtement ce qui était arrivé à
          leurs trois guides, un berger s’est posté au-dessus du sentier et interviendra une fois. Il peut faire rouler des
          pierres, qui infligent 1d8 dégâts à deux cibles. Il peut aussi, plus tard, conduire le groupe au relais par
          l’arrière, et le test de Furtivité pour l’écurie devient alors inutile. Si on leur a menti, personne ne prévient les
          personnages de quoi que ce soit, et le raccourci de l’éboulis a été barré, ce qui fait passer le test de descente à
          DD 14. Enfin, un guide ramené vivant donne +2 pour convaincre Cassian de la vraie nature de son client, puisqu’il
          suffit de le lui montrer.
        </p>
        <p>
          Il se peut que le groupe ait laissé le fragment dans la ruine. Jouez alors la rencontre à l’envers. C’est Cassian qui
          remonte avec le cristal, et ce sont les personnages qui l’attendent sur le sentier.
        </p>
      </BookSection>

      <BookSection title="Par où sortir">
        <p>
          Reprenez l’histoire là où vous l’aviez laissée, dans la ruine, avec trois possibilités. Avant que le groupe se
          décide, donnez-lui une chance de deviner qu’on l’attend.
        </p>
        <RuleBox title="Trois signes que quelqu’un est passé" label="Règle">
          <p>
            Si la corde bleue de Yara a été coupée, les personnages savent qu’il y a du monde au puits. Ils peuvent choisir une
            autre sortie et ne seront pas surpris. L’initiative se joue alors avec Perception DD 12 au lieu de 15.
          </p>
          <p>
            En examinant la poussière du puits, un test de Perception DD 12 révèle des empreintes de bottes récentes, assez
            nettes pour compter les adversaires. Sur le sentier, quelqu’un a coincé sous une pierre un jeton de laiton gravé
            de trois plumes. Il sert de repère à Tomas pour régler son tir. Si on le déplace, sa première flèche est ratée
            d’office.
          </p>
        </RuleBox>
        <p>
          Le puits est la sortie que Cassian surveille. On en émerge un par un, les deux mains sur les échelons, puis le chemin
          s’engage dans un goulet long de vingt pas et large de deux. En Hauteroche, il est plein de boue et de brouillard, et
          l’on tire au jugé au-delà de dix pas. En Lenclume, la pierre est sèche et le soleil bas, de sorte que celui qui tourne
          le dos à l’ouest éblouit son adversaire. Tomas est installé sur une corniche, à six mètres de haut. On n’y monte que
          par un côté, et les cailloux y roulent sous les pieds. C’est par là que se joue la scène la plus longue, car Cassian
          vient parler avant de sortir son épée.
        </p>
        <p>
          La grande porte débouche plus haut, juste au-dessus de cette corniche. Cassian la croit condamnée et n’y a mis
          personne. Un test de Furtivité DD 12 donne au groupe le choix entre attaquer en premier, avec +1d6 dégâts, et
          interpeller le capitaine depuis cette position, avec +2 en Discours.
        </p>
        <p>
          On peut enfin ne pas sortir du tout. Au bout d’une heure, Cassian perd patience et descend. Si la ruine est encore
          sous pression, les personnages peuvent retourner ses pièges contre lui. Chaque piège réarmé met un homme de main hors
          de combat ou inflige 1d8 dégâts à l’un des trois autres. S’ils ont tout éteint, il ne leur reste que l’obscurité.
        </p>
      </BookSection>

      <BookSection title="La conversation">
        <ALire>
          <p>
            Après la chaleur de la ruine, l’air vous paraît glacé et vos yeux pleurent un peu. Le sentier descend devant vous
            entre deux parois de roche. Il est vide. Vous avez fait une dizaine de pas quand un homme sort de l’ombre, plus bas,
            et s’arrête au milieu du passage. Il écarte les bras pour que vous voyiez bien ses mains.
          </p>
          <p>
            C’est un Impérial d’une quarantaine d’années, solide, avec une barbe courte et des tempes grises. Son armure a beaucoup servi et quelqu’un
            en prend soin. Il porte un foulard couleur de poussière, une épée au côté, et il ne s’est pas rasé les joues depuis plusieurs jours. Il ne s’approche pas. Il vous compte du regard, il s’attarde sur vos sacs, puis
            il lève les yeux vers quelque chose, au-dessus de vous, et fait un petit signe de tête.
          </p>
        </ALire>
        <p>
          « Bonjour, dit-il. Tout le monde va bien ? Il n’y a pas de blessé ? » Il attend vraiment la réponse. « Tant mieux. Je
          m’appelle Cassian Vel. Vous êtes descendus chercher quelque chose qu’on m’a chargé de rapporter, et je suis désolé,
          mais je vais devoir vous le demander. Une tablette en métal et un cristal bleu. Vous les posez par terre et vous
          rentrez chez vous. J’ai un archer là-haut, je préfère vous le dire tout de suite. »
        </p>
        <p>
          Il ne parle pas du journal, car il ignore qu’il existe, et les joueurs attentifs s’en apercevront. Il est aussi plus
          pressé qu’il ne le montre. Le relais est à deux heures de marche, il doit y être avant l’aube et c’est là-bas qu’on
          lui versera le reste de sa paie. Tant que personne ne fait de geste brusque, il écoute et il répond. Il propose même
          de fouiller les sacs lui-même, « pour qu’on ne se fasse pas attendre les uns les autres ».
        </p>
        <p>
          Si <Pnj slug="guide-yara-stonepath">Yara</Pnj> faisait le guet et que l’Avance était à 0 ou moins, elle s’est fait
          prendre. Elle est assise près des mules, avec une couverture sur les épaules et un homme à côté d’elle. Cassian le
          signale au groupe, parce qu’il estime devoir le faire. « Votre guide est avec nous. Elle a mangé. Je la laisserai
          partir avec vous, évidemment, quand on aura terminé. » Il le pense vraiment. Les joueurs, eux, y entendront une menace, et cela pèsera sur la discussion.
        </p>

        <BookHeading>Ce qu’il peut accepter</BookHeading>
        <p>
          Les joueurs vont sans doute essayer de lui donner autre chose que ce qu’il cherche. Un cristal quelconque, un morceau
          de laiton et une bonne histoire peuvent suffire, avec un test de Discours DD 14. La difficulté vient de Linneve, qui
          perçoit la note de l’éthérium à moins de dix pas. Il faut garder le fragment loin d’elle, ou trouver de quoi
          l’occuper.
        </p>
        <p>
          Il acceptera également une copie de la tablette. Elle se fait au fusain, en une demi-heure et sans test, et il jurera
          à son client que l’original était en morceaux. Les personnages gardent tout, mais le Thalmor connaîtra la route de
          Masser. Ils peuvent aussi lui céder le fragment en conservant la tablette, là encore sans test. Il empoche le cristal
          et s’en va, et on pourra essayer de le lui reprendre au relais.
        </p>
        <p>
          Le plus intéressant est de lui dire pour qui il travaille. Le groupe peut lui montrer le troisième feuillet du
          dossier, l’ordre signé de Vaelion Sul, ou lui raconter ce qui est arrivé aux trois guides, avec un test de Discours
          DD 14. Cassian savait que son client était dur. Il n’avait pas fait le rapprochement avec sa propre équipe, qui en a
          vu autant que les guides. « Attendez, dit-il. Une minute, s’il vous plaît. » Il se retourne vers la corniche, puis
          vers sa mage, et quand il revient à la conversation il ne parle plus du tout de la tablette.
        </p>

        <BookHeading>La lettre dans sa veste</BookHeading>
        <p>
          Quand quelqu’un prononce le mot « témoin », la main de Cassian monte vers la poche de sa veste. Un test de Perception
          DD 13 permet de le remarquer. La lettre peut être volée pendant qu’il fouille les sacs, et elle porte le cachet aux
          trois plumes. Voici ce qu’elle dit : « Reprenez la tablette. Préservez l’éthérium. Ne laissez aucun témoin capable de
          parler. Le ciel n’attend pas les empires. V. S. »
        </p>
        <p>
          Si on la lit à voix haute, la négociation est terminée et une autre conversation commence, entre les mercenaires
          cette fois. Jouez l’échange jusqu’au bout avant de rendre la parole aux joueurs.
        </p>
        <p>
          « C’est quoi, ça ? » lance Tomas depuis sa corniche. Il a baissé son arc. « Capitaine, c’est quoi, cette histoire de
          témoins ? »
        </p>
        <p>« C’est la fin du contrat, répond Cassian. J’allais vous en parler. »</p>
        <p>« Quand ? »</p>
        <p>« Après. Quand on aurait été payés. » Il n’ose pas lever les yeux vers la corniche. « Je ne comptais pas le faire, Tomas. »</p>
        <p>
          « Et nous, on a vu la ruine aussi, dit Linneve d’une petite voix. On est là depuis ce matin. Il y a pensé, lui, tu
          crois ? Celui qui a signé ? »
        </p>
        <p>
          Cassian ouvre la bouche et ne trouve rien à répondre. Linneve recule d’un pas, Tomas ne remonte pas son arc, et leur
          capitaine se retrouve seul devant tout le monde. À partir de là, il laissera passer le groupe sans se battre si on lui
          en donne l’occasion.
        </p>
      </BookSection>

      <BookSection title="Quand ça tourne mal">
        <p>
          Il suffit de peu de chose. Un personnage dégaine, Linneve reconnaît la note du fragment, un homme de main avance trop
          tôt, ou bien le soleil touche la crête et Cassian n’a plus le temps. Il a l’honnêteté de prévenir. « Dommage »,
          dit-il, et il tire son épée.
        </p>
        <p>
          Ses gens ont l’habitude de travailler ensemble. Tomas tire dans les jambes de celui qui porte la tablette. On lui a
          demandé de ne tuer personne, sauf si le porteur s’enfuit avec. Linneve lance un rideau de fumée dès le premier tour,
          ce qui donne -2 à toutes les attaques à distance, y compris celles de Tomas, qui s’en plaint à chaque contrat. Cassian traverse la fumée et va droit au sac.
        </p>
        <p>
          Dans le goulet, deux personnes seulement peuvent se tenir de front, ce qui aide un petit groupe à résister. Monter
          jusqu’à Tomas demande un tour et un test d’Athlétisme DD 12. Une fois rejoint, il jette son arc et lève les mains.
          Depuis les hauteurs, on peut aussi pousser une pierre et infliger 1d8 dégâts à deux cibles. Cassian siffle la retraite
          quand il lui reste 11 de Santé ou moins, ou quand Tomas et Linneve sont tous deux hors de combat. Il ne part pas sans
          ses blessés. Ceux qui voudraient le poursuivre devront laisser les leurs derrière eux.
        </p>
        <p>
          Le groupe peut préférer s’enfuir en se jetant dans l’éboulis, tout droit vers la vallée. C’est un test de groupe, avec
          un seul jet par personnage. On passe dans tous les cas, et l’échec se paie en route. Yara, si elle est libre, connaît
          cette descente et donne +2.
        </p>
        <p>
          Si les personnages se rendent, ou s’ils sont tous à terre, Cassian prend ce qu’il est venu chercher et respecte sa
          parole. Il fait panser les blessés et ligoter tout le monde, puis il plante un couteau dans le sol, assez loin pour
          qu’il faille une dizaine de minutes de contorsions pour l’atteindre.
        </p>
        <p>« Vous leur laissez un couteau ? » demande Tomas.</p>
        <p>« Il va geler, cette nuit. »</p>
        <p>« Ils vont nous courir après, capitaine. »</p>
        <p>« Oui, c’est possible. Prends les mules, s’il te plaît. »</p>
      </BookSection>

      <BookSection title="Au relais, avant l’aube">
        <p>
          Jouez cette partie seulement si le groupe a perdu quelque chose et veut le récupérer. Le relais du col est à deux
          heures en contrebas. Il se compose d’une écurie, d’une salle commune et de trois chambres, sous la garde d’un vieux
          veilleur sourd. Cassian y est attablé en face du courrier du Thalmor, un jeune Altmer dont c’est visiblement la
          première mission importante. La sacoche est posée entre eux. Les personnages ont une heure avant le lever du jour.
        </p>
        <p>
          Par la fenêtre, on entend l’essentiel.</p> <p>« Et les témoins ? demande le jeune homme en consultant une feuille. Je dois noter quelque chose pour les témoins. »</p> <p>« Notez que je voudrais être payé », répond Cassian.</p> <p>« Oui, bien sûr. Mais si je laisse la case vide, on va me demander pourquoi. C’est moi qui signe, vous comprenez. »</p> <p>« Je comprends très bien. L’argent d’abord. »
        </p>
        <p>
          On peut voler la sacoche en passant par l’écurie, avec un test de Furtivité DD 13, ou directement dans la salle avec
          un test de Vol à la tire DD 14. On peut aussi aller parler à Cassian. Il est prêt à abandonner le contrat pour cent
          septims, ou contre un service qu’il réclamera un jour. Dans ce cas il pose son verre, annonce qu’il sort prendre
          l’air, et laisse le courrier seul avec ses deux soldats. Un groupe patient peut enfin attendre le matin et suivre le
          jeune homme, qui rejoint une escorte de quatre soldats. On apprend ainsi où partent les caisses, mais l’objet s’en va
          avec elles.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Flairer l’embuscade à la sortie',
            competence: 'Perception',
            dd: '15 (12 si prévenus)',
            reussite: 'Le personnage voit l’archer avant d’être vu et agit avant l’ennemi.',
            echec: 'Il agit après l’ennemi, en terrain découvert.'
          },
          {
            situation: 'Vendre un leurre à Cassian',
            competence: 'Discours',
            dd: 14,
            reussite: 'Il est trop pressé pour vérifier. Il lui faudra une journée entière pour comprendre.',
            echec: 'De 1 à 4 points, il prend le leurre mais exige une page des plans en plus. Au-delà, il n’y croit pas et Linneve se prépare à lancer un sort.'
          },
          {
            situation: 'Subtiliser l’ordre pendant la fouille',
            competence: 'Vol à la tire',
            dd: 14,
            reussite: 'La lettre change de poche, et le personnage la lira quand il voudra.',
            echec: 'De 1 à 4 points, il n’en arrache que le bas, avec la signature et le cachet. Au-delà, Cassian lui attrape le poignet.'
          },
          {
            situation: 'Dévaler l’éboulis',
            competence: 'Athlétisme ou Survie (test de groupe)',
            dd: '12 (14 si on a menti aux gens du col)',
            reussite: 'Les mercenaires renoncent dès le premier virage.',
            echec: 'Tout le monde passe. Chaque personnage qui a raté son jet choisit entre 1d6 dégâts et la perte de son sac, resté là-haut. La tablette et le fragment sont chacun dans un sac.'
          },
          {
            situation: 'Retourner Tomas ou Linneve',
            competence: 'Discours',
            dd: '13 (sans test avec l’ordre en main)',
            reussite: 'L’un des deux refuse de continuer et quitte le goulet.',
            echec: 'Il hésite pendant un tour, puis il fait son travail. Cassian l’a remarqué.'
          }
        ]}
      />

      <Adversaires
        liste={[
          {
            nom: 'Cassian Vel',
            sante: 22,
            garde: 14,
            attaque: 14,
            degats: '1d8',
            note: 'Deux attaques. Il se retire à 11 de Santé ou moins.'
          },
          {
            nom: 'Linneve',
            sante: 12,
            garde: 13,
            attaque: 14,
            degats: '1d10',
            note: 'Fumée au premier tour, puis éclairs à distance. Elle se rend si on l’atteint au contact.'
          },
          {
            nom: 'Tomas Rell',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Sur la corniche, il a +2 en Garde contre les tirs. Il vise les jambes du porteur.'
          },
          {
            nom: 'Homme de main',
            nombre: '0 à 2, selon l’Avance',
            sante: 8,
            garde: 11,
            attaque: 11,
            degats: '1d6',
            note: 'Fuit à la moitié de sa Santé.'
          },
          {
            nom: 'Soldat du Thalmor',
            nombre: '2, au relais',
            sante: 12,
            garde: 12,
            attaque: 13,
            degats: '1d8',
            note: 'Escorte du courrier. On ne négocie pas avec lui.'
          }
        ]}
      />

      <BookSection title="Ce qu’il advient de chacun">
        <p>
          Si le groupe l’emporte, il garde tout et trouve sur Cassian l’ordre signé V. S., une preuve précieuse pour la Cité
          impériale. Même quand le capitaine a dû filer, il a laissé tomber sa veste, et la lettre se trouve dedans.
        </p>
        <p>
          Si un marché a été conclu, tout le monde rentre chez soi et le Thalmor connaît une partie de la vérité. Retenez bien
          si la tablette ou sa copie est partie avec Cassian. Dans ce cas l’archimage sait où se rendre, et au scénario 14 il
          agira avant les personnages au premier tour.
        </p>
        <p>
          Après une fuite réussie, l’ordre reste dans la poche du capitaine, qui note tranquillement la direction qu’ils ont
          prise. Il faut pourtant que les joueurs connaissent la formule de Vaelion Sul avant l’acte III. Le message de leur
          contact, un peu plus bas, citera donc un billet saisi en ville : « Le ciel n’attend pas les empires. »
        </p>
        <p>
          Même si tout est perdu après le relais, les personnages ont encore le journal, puisque
          Cassian ne savait pas qu’il fallait le chercher. Le fragment voyage dans un convoi du Thalmor et reparaîtra au port
          d’Anvil, au scénario 9. La tablette ne reviendra pas. Le journal et les archives la remplaceront, au prix d’une
          vérification plus difficile au scénario 10.
        </p>
        <RuleBox title="Laissez vivre Cassian si vous le pouvez" label="Conseil">
          <p>
            Il respecte les conditions qu’il annonce et ne garde pas de rancune. Il n’a pas exécuté la dernière ligne de son
            ordre, et son employeur finira par le savoir. S’il survit, il revient à Anvil, au scénario 9. Il se battra aux
            côtés du groupe si on l’a épargné ou si on lui a dit la vérité. Si on l’a humilié, il sera avec la troupe qui
            vise l’entrepôt.
          </p>
        </RuleBox>

        <BookHeading>Dernières nouvelles de la vallée</BookHeading>
        <p>
          Une fois redescendus, les personnages reçoivent un mot de leur contact, Celinne ou Salim. Personne dans la région ne
          sait lire ces plans jusqu’au bout. Le Synode et le Collège des Murmures en sont peut-être capables, et les deux ont
          leur siège à la Cité impériale. Il faut donc aller là-bas, chez ceux-là mêmes qui avaient enfermé Ammar pour ne pas
          avoir à lire son dossier.
        </p>
        <p>
          L’acte II s’arrête ici. Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en
          jeu, puis un +1 de plus pour la fin de l’acte.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
