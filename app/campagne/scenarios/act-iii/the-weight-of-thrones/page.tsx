import type { Metadata } from 'next'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Plan } from '@/components/Plan'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Intrigues à la Tour d’Or Blanc' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/the-weight-of-thrones">
      <BookSection title="L’essentiel">
        <p>
          Les personnages arrivent à la Cité impériale, la capitale de l’Empire. Dans leurs sacs, ils ont les plans d’un navire volant. Ils veulent s’en servir pour aller sur Masser, la grande lune rouge, avant leurs ennemis. Mais un navire pareil coûte une fortune, et il faut des ouvriers et un endroit pour le construire. Ils n’ont rien de tout ça.
        </p>
        <p>
          Cinq personnes très puissantes sont prêtes à les aider. Chacune propose un bâtiment pour le chantier et demande une promesse en échange. Le problème, c’est que ces promesses se contredisent. Si on fait plaisir à l’un, on fâche l’autre.
        </p>
        <p>
          Et il faut faire vite. Dans trois jours, le Conseil des Anciens, l’assemblée qui dirige l’Empire, doit voter pour confisquer les plans. Le groupe a deux jours pour rencontrer tout le monde et se trouver un protecteur.
        </p>
        <p>
          Ce soir, on va donc surtout discuter. Il y a aussi un traître à démasquer dans le palais, et une expérience de magie qui peut très mal finir.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Les ennemis du groupe, ce sont les Hauts-Elfes du Thalmor, le parti qui gouverne leur pays. Eux aussi veulent aller sur Masser. Personne ne sait ce qu’ils vont y chercher. Mais ils ont massacré tous les gens d’un fort pour garder leur secret, alors ça doit être important.
        </p>
        <p>
          Les personnages ont trouvé leurs plans à l’acte II, dans une ruine appelée l’Airain creux. Elle a été bâtie par les Dwemers, un peuple d’ingénieurs disparu depuis des milliers d’années. L’ami savant qui les aidait leur a conseillé de venir ici, parce que les seuls mages capables de comprendre ces plans vivent à la capitale. Le voyage a pris trois semaines, et l’automne est déjà bien avancé.
        </p>
        <p>
          Pendant ce temps, cet ami a écrit aux mages pour annoncer leur visite. Il voulait rendre service. Mais au palais, on ouvre le courrier des mages. Tout le monde sait donc que des inconnus arrivent avec les plans d’un navire volant.
        </p>
        <p>
          Le Thalmor le sait aussi, parce qu’il paie quelqu’un au palais. C’est Tullus Adrio, un petit greffier qui recopie les papiers et vend les noms des visiteurs. Les joueurs pourront le démasquer s’ils cherchent un peu.
        </p>
        <p>
          Enfin, une espionne du Thalmor surveille la porte de la ville. On la reconnaît à ses gants très fins. Elle obéit à l’espion <Pnj slug="agent-vaelor">Vaelor</Pnj>, qui suit les personnages depuis l’acte II. Vaelor n’a pas envie de les arrêter. Il préfère les laisser construire leur navire et les suivre jusqu’au chantier.
        </p>
      </BookSection>

      <BookSection title="Avant de commencer">
        <p>
          Demandez aux joueurs ce qu’il leur reste des deux premiers actes, et notez-le. Ces objets vont les aider à convaincre les gens. Voici ce qu’ils peuvent avoir.
        </p>
        <p>
          <strong>La tablette.</strong> C’est une plaque de métal gravée par les Dwemers. On y voit les plans du navire et la route de Masser.
        </p>
        <p>
          <strong>Le journal.</strong> Ce sont les notes des ingénieurs dwemers, écrites sur des feuilles de métal. Le groupe les a toujours.
        </p>
        <p>
          <strong>Le fragment.</strong> C’est un cristal bleu gros comme un pouce. Il est en éthérium, une pierre très rare et pleine d’énergie.
        </p>
        <p>
          <strong>Le dossier d’Ammar.</strong> Ammar est un comptable qui avait volé trois feuilles au Thalmor. Il les avait portées à l’Empire, et l’Empire l’avait enfermé à Fort Brisegrès, la prison d’où les personnages se sont évadés au scénario 1.
        </p>
        <p>
          <strong>La lettre du conseiller Daro.</strong> C’est l’ordre de cacher Ammar et de se taire. Le groupe a pu la prendre au scénario 1, dans le bureau du capitaine Varo, qui commandait la prison.
        </p>
        <p>
          <strong>L’ordre signé V. S.</strong> Au scénario 7, le Thalmor avait payé un mercenaire, le capitaine Cassian, pour reprendre la tablette. Cet ordre lui demandait aussi de tuer les témoins. Les initiales sont celles de l’archimage Vaelion Sul, le grand ennemi de la campagne.
        </p>
        <Autrement titre="S’il manque la tablette ou le fragment">
          <p>
            Ce n’est pas grave. Le journal parle du même navire, et il suffit pour être reçu partout.
          </p>
          <p>
            Si le fragment est perdu, un douanier vient raconter au palais ce qu’il a vu sur la route d’Anvil, un port de l’ouest. Un convoi du Thalmor y passait avec un petit cristal bleu. Le groupe pourra le reprendre là-bas, au scénario 9.
          </p>
        </Autrement>

        <BookHeading>Une lettre d’excuses à la porte de la ville</BookHeading>
        <p>
          Un garde remet une lettre aux personnages quand ils arrivent. Elle vient de leur ami de l’acte II, qui les prévient de ce qui les attend. Cet ami est <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>, une archiviste, ou <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>, un marchand. Ça dépend de la ville que les joueurs avaient choisie.
        </p>
        <p>
          « On a lu mon courrier et j’en suis malade. On va vous offrir des fortunes et vous mettre une plume dans la main. Voyez tout le monde avant de signer. »
        </p>
        <Autrement titre="Si cet ami a été arrêté au scénario 4">
          <p>
            C’est la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj> qui a écrit la lettre. Elle a pris sa place.
          </p>
        </Autrement>
        <Autrement titre="Si Celinne avait recopié le dossier d’Ammar">
          <p>
            Sa copie est dans l’enveloppe, sauf si le Thalmor l’a trouvée chez elle à l’acte II. Elle vaut autant que l’original pour convaincre les gens d’ici.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="L’arrivée à la Cité impériale">
        <p>
          La capitale est construite sur une île, au milieu du lac Rumare. On y entre par un grand pont. Quand les joueurs sont prêts, lisez ce texte.
        </p>
        <ALire>
          <p>
            Vous voyez la tour depuis hier. Elle est blanche, et si haute que les nuages cachent son sommet. Vous traversez le pont, coincés entre une charrette de choux et une famille qui se dispute.
          </p>
          <p>
            À la porte, un garde sort une feuille de sa manche. Il vous regarde l’un après l’autre, puis il vous fait signe d’entrer. Il n’a pas demandé vos noms.
          </p>
          <p>
            Un homme en uniforme gris attend au pied d’une colonne. Il vous compte à voix basse, puis il recompte.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="ville" />
        <p>
          L’homme en gris s’appelle <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>. Il est le secrétaire d’une légate, c’est-à-dire d’une générale de la Légion, l’armée de l’Empire. Il est poli et fatigué, et il s’excuse tout le temps.
        </p>
        <p>
          « Bonjour. Vous avez fait bonne route ? Je suis désolé de vous tomber dessus comme ça. » Il tend une enveloppe. « C’est une convocation. Vous avez une heure pour poser vos bagages. Moi, je prendrais un bain. »
        </p>
        <p>
          La convocation accuse le groupe de posséder des « reliques illégales ». C’est surtout un prétexte pour les faire venir au palais. Caeso, lui, a très envie d’entendre leur histoire.
        </p>
        <p>
          Si les joueurs décident de ne pas y aller, Caeso revient les chercher à l’auberge avec deux gardes, et il s’excuse encore plus.
        </p>
        <p>
          Derrière eux, une femme élégante aux gants fins s’est arrêtée devant un étalage. C’est l’espionne du Thalmor, et elle les suit depuis la porte. N’en parlez pas aux joueurs tant que personne ne se retourne.
        </p>
        <Choix
          titre="Une heure de liberté"
          options={[
            {
              quoi: 'Suivre Caeso tout de suite',
              suite: 'Caeso est touché qu’on lui fasse confiance. Le groupe a +2 au premier jet qu’il fera devant lui.'
            },
            {
              quoi: 'Cacher les plans et le reste',
              suite: 'En ville, tout le monde leur donne la même adresse : le Front de mer, le quartier des quais. On y loue des caves à la semaine, et personne ne pose de questions.'
            },
            {
              quoi: 'Vérifier si on les suit',
              test: 'Perception DD 13',
              suite: 'Ils remarquent la femme aux gants fins. Ils peuvent la semer dans les ruelles, ou la suivre à leur tour. S’ils la suivent, ils la voient le soir devant le palais, à la sortie des bureaux. Un petit employé lui donne une enveloppe et s’en va très vite. S’ils le rattrapent et l’emmènent chez Caeso, jouez tout de suite « Les aveux de Tullus ». S’ils attrapent la femme, les gardes la relâchent au bout d’une heure, parce qu’elle fait partie de la délégation des Hauts-Elfes. Mais elle est repérée, et elle ne viendra pas fouiller leurs affaires.',
              rate: 'ils ne voient personne. Dites que la rue a l’air tranquille.'
            }
          ]}
        />
        <RuleBox title="Ce que fait l’espionne la nuit suivante" label="Pour le MJ">
          <p>
            Si personne ne l’a semée ni attrapée, l’espionne attend la nuit entre les deux jours de visites. Elle fouille alors leur cave, ou leurs bagages à l’auberge s’ils n’ont pas loué de cave. Elle recopie tout ce qu’elle trouve et remet chaque chose à sa place. Au matin, il ne manque rien.
          </p>
          <p>
            Si quelqu’un monte la garde, ou si les personnages dorment avec leurs plans sous la chemise, elle repart sans rien.
          </p>
          <p>
            Si elle a trouvé la tablette, le Thalmor connaît maintenant la route de Masser. Notez-le, ça comptera au scénario 14.
          </p>
        </RuleBox>

        <BookHeading>S’rifa vient réclamer un service</BookHeading>
        <p>
          Jouez cette scène seulement si le groupe doit un service à <Pnj slug="srifa">S’rifa</Pnj>. C’est la contrebandière qui était enfermée avec eux à Fort Brisegrès. Elle fait partie des Khajiits, un peuple d’hommes-chats, et elle ne dit jamais « je ». À l’acte I, elle a peut-être donné aux personnages sa copie d’une carte, en leur disant qu’ils la paieraient plus tard.
        </p>
        <p>
          Elle les attend au Front de mer. Le quartier est en dehors des remparts, au bord du lac. On sort de la ville par une petite porte et on descend un escalier. En bas, il y a les quais, une gargote qui sent le poisson, et les caves à louer. S’rifa est assise sur une caisse, juste devant.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="quais" />
        <p>
          « Il existe une feuille avec le nom de S’rifa dessus. Tant qu’elle existe, n’importe quel soldat peut remettre S’rifa en cage. S’rifa a payé un garde pour savoir où elle est rangée : chez le monsieur poli, en gris. Le palais, S’rifa ne peut pas y entrer, on l’arrêterait à la porte. Vous, on vous invite. Vous trouvez la feuille, vous la brûlez, et on est quittes. »
        </p>
        <p>
          Le monsieur poli, c’est Caeso. Les personnages vont justement aller dans son bureau.
        </p>
        <Autrement titre="Si le groupe ne passe pas par les quais">
          <p>
            S’rifa les attend le soir, devant leur auberge. Ils pourront retourner au bureau de Caeso le lendemain, entre deux visites, et ça ne leur coûtera pas de temps.
          </p>
        </Autrement>
        <Autrement titre="S’ils refusent de l’aider">
          <p>
            S’rifa se paie autrement. Une dame aux gants fins cherche où ils ont rangé leurs affaires, et S’rifa lui vend l’adresse. Elle ne sait pas que cette dame travaille pour le Thalmor. Même si le groupe avait semé l’espionne, elle viendra donc fouiller la nuit suivante.
          </p>
        </Autrement>

        <BookHeading>Caeso pose ses questions</BookHeading>
        <p>
          Le palais est au milieu de la ville, au pied de la Tour d’Or Blanc. Caeso reçoit les personnages au rez-de-chaussée, dans son petit bureau. Dans la pièce d’à côté, un greffier recopie des papiers. Dites-le aux joueurs en passant, sans insister. C’est Tullus, le traître.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="palais" />
        <p>
          Caeso fait entrer les personnages un par un, pour voir s’ils racontent tous la même chose. Faites pareil à votre table. Prenez chaque joueur à part une minute et posez à tous les trois mêmes questions. Où avez-vous trouvé ces objets ? Qui est au courant ? Qui vous a suivis jusqu’ici ?
        </p>
        <p>
          Devant lui, il y a un gros paquet de feuilles avec « Fort Brisegrès » écrit dessus. C’est la liste des prisonniers. À côté du nom de chaque personnage, on lit « évadé ». Si la sergente Dalia les avait inscrits parmi les morts au scénario 1, on lit « mort dans l’incendie ». Caeso a bien compris que c’était eux.
        </p>
        <p>
          « J’ai lu votre page. » Il glisse le paquet sous une pile. « Je n’en parlerai pas. Mais aidez-moi un peu, s’il vous plaît. La légate lit tout ce que je note, et je préfère qu’elle apprenne les choses par moi que par un garde. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire la vérité',
              suite: 'Caeso leur fait confiance. Le soir, il vient leur avouer ce qui l’empêche de dormir. Quelqu’un, dans ces bureaux, vend des renseignements au Thalmor. Il ne sait pas qui, et il n’ose plus en parler à personne.'
            },
            {
              quoi: 'Mentir tous ensemble',
              test: 'Discours DD 12, jet de groupe',
              suite: 'Caeso note leur version et les conduit chez la légate.',
              rate: 'leurs histoires ne vont pas ensemble. Caeso pose sa plume, les remercie et prévient la légate. Elle se méfiera d’eux, et ils auront -2 à leur premier jet pour conclure un accord avec elle.'
            },
            {
              quoi: 'Voler la feuille de S’rifa',
              test: 'Vol à la tire DD 13',
              suite: 'La feuille disparaît dans une manche. Une fois brûlée, le groupe ne doit plus rien à S’rifa. S’ils ont dit la vérité à Caeso, ils n’ont même pas besoin de la voler. Il la donne si on la lui demande.',
              rate: 'Caeso attrape la main du voleur, et il est très gêné pour lui. Il donne quand même la feuille si on lui explique à qui elle sert. Le groupe a -2 à son prochain jet devant lui.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La légate et le conseiller se disputent">
        <p>
          Caeso emmène ensuite le groupe au sous-sol, par l’escalier de la tour. Ils arrivent dans une pièce ronde et sans fenêtre, la salle des Sceaux. On y range les cachets de cire de l’Empire. Deux personnes sont en train de s’y disputer, et ce sont les deux premiers alliés possibles.
        </p>
        <p>
          La première est la <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, la générale pour qui Caeso travaille. Elle a les cheveux gris coupés court et elle reste debout, en cuirasse. Elle veut aider le groupe, parce qu’elle a peur de ce que prépare le Thalmor.
        </p>
        <p>
          Le second a pris la seule bonne chaise. C’est le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj>, un membre important du Conseil des Anciens. Il a soixante-dix ans, des joues roses et un sourire de grand-père. C’est lui qui a demandé de confisquer les plans. Il veut que cette histoire reste secrète, pour éviter une nouvelle guerre.
        </p>
        <p>« Ceux qui vous suivent, dit Serena, ils sont à combien de jours ? »</p>
        <p>
          « Laissez-les s’asseoir, dit Daro. J’aimerais surtout savoir à qui ils ont montré ces plans. Quand on les aura mis sous clé, je ne voudrais pas en retrouver des copies au marché. »
        </p>
        <p>
          « On ne met rien sous clé avant le vote, conseiller. » Elle se tourne vers le groupe. « Je vous ai obtenu deux jours, demain et après-demain. Le matin d’après, le Conseil décide. Si quelqu’un de puissant vous protège, il n’osera pas vous toucher. Trouvez ce quelqu’un. »
        </p>
        <p>
          Quand les personnages montrent leurs plans, la dispute s’arrête net. Serena et Daro savent déjà que le Thalmor construit quelque chose d’énorme à Alinor, la capitale des Hauts-Elfes. Ils ne savaient pas qu’il voulait aussi aller sur la lune.
        </p>
        <p>
          « J’ignore ce qu’ils vont chercher là-haut, dit Serena. Mais ils ont tué pour en connaître le chemin. Je veux que quelqu’un y soit avant eux. »
        </p>
        <Autrement titre="Si le groupe montre la liste d’achats d’Ammar">
          <p>
            C’est une des trois feuilles du dossier. Le Thalmor y commande des articulations en laiton, larges comme des roues de chariot. Un navire n’a pas besoin de ça. Tout le monde comprend donc que le Thalmor prépare deux choses différentes, un voyage et une machine.
          </p>
          <p>
            Daro reconnaît la feuille, puisque c’est lui qui a fait enfermer Ammar. Il regarde ailleurs. Dites-le aux joueurs.
          </p>
        </Autrement>

        <BookHeading>Il manque une pierre pour faire voler le navire</BookHeading>
        <p>
          Serena demande qu’on lui lise le passage du journal qui explique comment le navire décolle. On y apprend qu’il faut deux cristaux d’éthérium. Expliquez-les bien aux joueurs, tout le monde les confond.
        </p>
        <p>
          <strong>Le petit cristal</strong> s’appelle la clé. C’est le fragment de l’Airain creux, gros comme un pouce. Il ouvre une machine qui se trouve sur Masser. Le journal ne dit pas laquelle.
        </p>
        <p>
          <strong>Le gros cristal</strong> s’appelle le cœur. On le place au milieu du navire, et c’est lui qui le fait voler. Le groupe n’en a pas, et personne ne sait où en trouver un.
        </p>
        <p>
          Caeso promet de chercher. Les douaniers de l’Empire notent tout ce qui passe dans les ports, et il va relire leurs registres, même s’il doit y passer ses nuits.
        </p>
      </BookSection>

      <BookSection title="Deux jours pour rencontrer cinq personnes">
        <p>
          Le groupe dort à l’auberge. Le lendemain matin, trois invitations ont été glissées sous la porte. Avec Serena et Daro, ça fait cinq personnes à voir. Présentez-les vite aux joueurs, puis laissez-les aller où ils veulent.
        </p>
        <p>
          <strong>Serena</strong>, la légate, les attend au palais, dans la cour des écuries.
        </p>
        <p>
          <strong>Daro</strong>, le conseiller, les invite dans son cabinet, au premier étage du palais.
        </p>
        <p>
          <strong>Calara Vorian</strong> est une savante. Elle dirige l’atelier du Synode, une grande école de mages, dans le quartier est.
        </p>
        <p>
          <strong>Vedran Relas</strong> est un Elfe noir, envoyé par un pays voisin, Morrowind. Il loge près de la porte de la ville.
        </p>
        <p>
          <strong>La troisième invitation n’est pas signée.</strong> Elle donne rendez-vous dans la gargote du Front de mer. Vous seul savez qu’elle vient de Silene Noct, une espionne qui travaille contre le Thalmor.
        </p>
        <RuleBox title="Comment se passent les visites" label="Règle">
          <p>
            Dessinez quatre cases devant les joueurs : deux matins et deux après-midi. Chaque visite coche une case. Il y a cinq personnes et seulement quatre cases, donc il faudra sans doute renoncer à quelqu’un.
          </p>
          <p>
            Les personnages peuvent aussi se séparer et faire deux visites pendant la même case. Mais leurs preuves ne sont pas à deux endroits à la fois. Demandez-leur qui emporte quoi.
          </p>
          <p>
            Pendant la visite, la personne explique ce qu’elle veut et ce qu’elle donne. Un encadré vous le résume à chaque fois. Si les joueurs sont d’accord, demandez un jet de Discours DD 13 pour conclure.
          </p>
          <p>
            <strong>Le bonus.</strong> Le groupe a +2 pour chaque preuve qu’il montre ou chaque service qu’il a rendu, avec +4 au maximum. L’encadré vous dit ce qui compte pour chacun.
          </p>
          <p>
            <strong>Si le jet est réussi,</strong> l’accord est conclu.
          </p>
          <p>
            <strong>Si le jet est raté de peu,</strong> c’est-à-dire de moins de 5 points, l’accord est conclu aussi, mais la personne ajoute une condition. Elle peut demander un surveillant sur le chantier, une date limite ou un service. Notez-la bien, elle la rappellera au scénario 10. Si le groupe refuse à ce moment-là, il perdra son aide.
          </p>
          <p>
            <strong>Si le jet est vraiment raté,</strong> la personne ne signe pas aujourd’hui. Le groupe peut revenir la voir avec un meilleur argument, mais il faut cocher une autre case.
          </p>
          <p>
            <strong>La chose à ne pas faire.</strong> Chacun a une chose qu’il ne pardonne pas. Si le groupe la fait, l’accord est rompu.
          </p>
        </RuleBox>

        <BookHeading>Serena offre un fort dans les montagnes</BookHeading>
        <p>
          La légate reçoit le groupe dans la cour des écuries, au sud du palais. Une patrouille va partir, et Serena vérifie les sangles des chevaux pendant qu’elle parle.
        </p>
        <p>
          Il y a une soixantaine d’années, pendant la Grande Guerre, les Hauts-Elfes ont pris une ville que tout le monde croyait imprenable. Le père de Serena était sur les remparts. Elle a grandi avec cette histoire, et elle est sûre qu’ils vont recommencer.
        </p>
        <p>
          « J’ai un fort vide au pied des monts Jerall. Le toit est à refaire, les murs sont bons. Il est à vous. Je veux un rapport par semaine. »
        </p>
        <p>
          Un joueur demandera sûrement ce qu’il faut écrire quand il ne se passe rien. « Vous écrivez qu’il ne s’est rien passé. Sans courrier, j’envoie une patrouille voir si vous êtes morts. »
        </p>
        <p>
          Elle tire sur une sangle. « L’envoyé de Morrowind, Vedran Relas, va vous demander une copie du journal des Dwemers. Il est très poli. Si elle passe la frontière, je viens vous arrêter moi-même, et je serai polie aussi. »
        </p>
        <RuleBox title="L’accord avec Serena" label="Pour conclure">
          <p>
            <strong>Ce qu’elle veut :</strong> un rapport par semaine, remis à Caeso.
          </p>
          <p>
            <strong>Ce qu’elle donne :</strong> le fort des monts Jerall, une escorte, et un sauf-conduit pour circuler dans l’Empire.
          </p>
          <p>
            <strong>Ce qui casse l’accord :</strong> une copie des plans ou du journal part à l’étranger.
          </p>
          <p>
            <strong>Ce qui donne +2 :</strong> une feuille du dossier d’Ammar, l’ordre signé V. S., la lettre de Daro, ou le hameau que le groupe a débarrassé de ses pillards au scénario 5.
          </p>
        </RuleBox>
        <Choix
          titre="Ce que les joueurs peuvent lui apprendre"
          options={[
            {
              quoi: 'Raconter l’attaque de Fort Brisegrès',
              suite: 'On avait parlé à Serena d’un simple incendie. Le capitaine Varo, qui commandait la prison, a même été arrêté pour avoir perdu son fort. Elle écoute jusqu’au bout sans dire un mot, et le soir même, elle le fait libérer.'
            },
            {
              quoi: 'Montrer la lettre de Daro',
              suite: 'Elle la lit deux fois. « Il était assis à côté de moi, l’autre soir. Il m’a écoutée vous parler du Thalmor, et il ne m’a pas dit qu’il avait enfermé un témoin. » Elle selle son cheval elle-même et part au galop. L’accord n’est pas perdu pour autant, elle est en colère contre Daro et pas contre le groupe.'
            }
          ]}
        />

        <BookHeading>Daro offre de l’or et des poires</BookHeading>
        <p>
          On monte chez le conseiller par l’escalier de la tour. Il invite le groupe à finir un plat de poires dans son cabinet. Sous ses airs de grand-père, c’est un homme très puissant, et il a l’habitude qu’on lui obéisse.
        </p>
        <p>
          Il était enfant à la fin de la Grande Guerre, et il a vu la foule brûler un quartier de la capitale. Il a tellement peur de revoir ça qu’il est prêt à mentir à tout le pays pour garder la paix.
        </p>
        <p>
          « Prenez, elles viennent de chez ma sœur. Je peux faire annuler ce vote. Je peux vous trouver de l’or, et un vieil arsenal contre le rempart nord. En échange, vous me confiez la tablette. L’original, dans un coffre. Vous gardez une copie, naturellement. »
        </p>
        <p>
          Il pousse le plat vers eux. « Et vous êtes discrets. Le jour où j’entends votre histoire au marché, je dis que vous mentez. Les gens me croient, vous savez. C’est mon visage. »
        </p>
        <RuleBox title="L’accord avec Daro" label="Pour conclure">
          <p>
            <strong>Ce qu’il veut :</strong> la vraie tablette. Si elle est perdue, il demande le vrai journal.
          </p>
          <p>
            <strong>Ce qu’il donne :</strong> l’annulation du vote, de l’or, le droit de fouiller dans les archives du Conseil, et le vieil arsenal en ville.
          </p>
          <p>
            <strong>Ce qui casse l’accord :</strong> l’affaire devient publique avant le départ du navire.
          </p>
          <p>
            <strong>Ce qui donne +2 :</strong> la tablette, la lettre qu’il avait écrite au capitaine Varo, ou le berger que le groupe a ramené vivant de l’Airain creux. On a raconté cette histoire à Daro et il l’adore.
          </p>
        </RuleBox>
        <Choix
          titre="Ce qui met Daro mal à l’aise"
          options={[
            {
              quoi: 'Lui montrer sa lettre en privé',
              suite: 'Il pose la main dessus et ne la retire plus. Cette lettre prouve qu’il a fait cacher un témoin. Si le groupe la lui rend, il signe l’accord sans jet. Si le groupe s’en sert pour le menacer, il signe aussi, mais il ajoute une condition, comme après un jet raté de peu. Et si quelqu’un la lit un jour sur une place publique, l’accord est rompu.'
            },
            {
              quoi: 'Lui parler d’Ammar',
              suite: 'Il ne ment pas. « Oui, je l’ai fait enfermer. C’était un homme en prison ou une guerre. J’ai mal dormi et j’ai signé. Est-ce qu’il est vivant ? » Il avoue aussi qu’il a inventé l’histoire de l’incendie. Ensuite, il a envoyé un homme se renseigner sur les prisonniers du fort. C’est comme ça que le garde de la porte avait leur description dans sa manche. Il s’excuse et reprend une poire.'
            },
            {
              quoi: 'Lui donner une fausse tablette',
              suite: 'Daro n’est pas arrivé là en croyant les gens sur parole. Il fait monter un vieux graveur du palais, qui gratte le métal avec son ongle et secoue la tête. « Vous avez bien fait d’essayer, dit Daro. L’autre, maintenant. » Le groupe a -2 pour conclure avec lui.'
            }
          ]}
        />

        <BookHeading>Calara veut faire une expérience</BookHeading>
        <p>
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> travaille dans l’atelier du Synode, qu’on repère de loin à sa haute cheminée. Elle a une soixantaine d’années, un bonnet de travers et de petites brûlures plein les bras. Elle étudie l’éthérium depuis quarante ans, et elle n’en a jamais eu plus d’un grain. Alors, quand elle apprend que le groupe en a un morceau entier, elle ne tient plus en place.
        </p>
        <p>
          « Vous l’avez transporté dans quoi ? Dans un sac ? Un sac en toile ? Asseyez-vous là. Non, pas là, c’est mouillé. » Elle déplace le tabouret. « Je veux le voir réagir une fois dans ma cuve. Une seule. Après, je vous donne mes artificiers. »
        </p>
        <p>
          Les artificiers sont des ouvriers qui savent travailler le métal avec la magie. Le groupe en a vraiment besoin. Mais avec eux viennent les règles de sécurité de Calara. Il y en a des pages entières, et tout le monde devra les suivre sur le chantier. Elle les a écrites après un accident qui a tué ses deux apprentis. Elle en parle en rangeant un outil déjà rangé.
        </p>
        <p>
          Elle a une autre condition. Le Collège des Murmures, l’école de mages rivale, ne doit pas s’approcher du chantier. « Ils volent nos travaux et ils ne préviennent pas quand ça explose. Si j’en vois un près de mes ouvriers, je rappelle tout le monde le jour même. »
        </p>
        <RuleBox title="L’accord avec Calara" label="Pour conclure">
          <p>
            <strong>Ce qu’elle veut :</strong> un essai sur le fragment, tout de suite, et qu’on suive ses règles sur le chantier.
          </p>
          <p>
            <strong>Ce qu’elle donne :</strong> ses artificiers, et une vieille tour sur le lac Rumare.
          </p>
          <p>
            <strong>Ce qui casse l’accord :</strong> quelqu’un du Collège des Murmures s’approche de son atelier ou de ses ouvriers. Silene, l’espionne de la gargote, en fait partie.
          </p>
          <p>
            <strong>Ce qui donne +2 :</strong> le fragment, ou un personnage qui a compris les plans au scénario 6 et qui sait les lui expliquer.
          </p>
        </RuleBox>

        <BookHeading>Le cristal se met à chanter</BookHeading>
        <p>
          L’essai se fait pendant la visite et ne coche pas de case en plus. Une grande cuve de verre est installée au milieu de l’atelier, en face de la porte, avec deux lampes allumées derrière. Calara pose le fragment au fond, entre des tiges de cuivre. Elle remet ses gants, vérifie ceux de son nouvel apprenti et lance son sort.
        </p>
        <ALire>
          <p>
            D’abord, il ne se passe rien. Puis le bord de la cuve se met à vibrer, sur une note si basse que vous la sentez dans vos dents. La note monte. Sur les étagères, les outils vibrent avec elle.
          </p>
          <p>
            L’apprenti recule en regardant le sol. Deux lampes brûlent derrière la cuve, et vos ombres devraient s’allonger vers la porte, dans votre dos. Elles vont dans l’autre sens. Elles sont toutes tournées vers la pierre.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="atelier" />
        <p>
          La vibration devient trop forte et la cuve risque d’éclater. Pour l’éviter, il faut chanter la même note que le cristal et la garder bien stable, avec de la magie ou beaucoup de calme. « Il faut que quelqu’un tienne cette note avec moi, dit Calara. Vite, s’il vous plaît. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Tenir la note avec elle',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Calara prend toutes ses mesures et félicite le groupe devant l’atelier entier. Elle est prête à négocier.',
              rate: 'la cuve éclate et chacun reçoit 1d6 dégâts. Calara ramasse le cristal en souriant, parce qu’elle a vu ce qu’elle voulait voir. Elle négocie quand même.'
            },
            {
              quoi: 'Étouffer la note sans le dire',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Le groupe peut vouloir cacher à Calara la force du cristal. Elle le croit alors très faible, et elle veut bien négocier. Mais à cause de ça, les protections qu’elle prévoira pour le navire seront trop légères. On s’en apercevra au scénario 11, le jour du dernier essai.',
              rate: 'la cuve éclate et tout le monde reçoit 1d6 dégâts. Calara a quand même vu de quoi le cristal est capable, et elle négocie.'
            },
            {
              quoi: 'Refuser l’essai',
              suite: 'Elle les raccompagne poliment. Sans essai, elle ne signe rien.'
            }
          ]}
        />
        <Autrement titre="Si la cuve éclate et que Daro est leur allié">
          <p>
            Toutes les vitres du quartier ont tremblé, et les voisins posent des questions. Daro déteste qu’on parle de l’affaire, mais il ne dira rien pour cette fois. L’accord tient.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe n’a plus le fragment">
          <p>
            Calara va chercher son unique grain d’éthérium, dans une boîte fermée à double tour. La scène se joue de la même façon.
          </p>
        </Autrement>

        <BookHeading>Silene tend un piège au traître</BookHeading>
        <p>
          L’invitation sans signature vient de <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>. Elle attend au fond d’une gargote du Front de mer, déguisée en marchande de poisson. Le plan du quartier est plus haut, dans la scène de S’rifa. C’est une petite femme brune aux mains gercées. Elle commande à manger pour tout le monde sans demander l’avis de personne.
        </p>
        <p>
          En vrai, elle est espionne pour le Collège des Murmures, l’école de mages que Calara déteste. Ses chefs jurent qu’elle n’existe pas. Elle cherche la personne qui vend des noms au Thalmor, et elle a besoin du groupe pour la piéger.
        </p>
        <p>
          « Mange, sinon on va nous regarder. Chez la légate, quelqu’un vend la liste des visiteurs au Thalmor. Des gens passent la voir, et puis on ne les revoit plus. » Elle sort un papier de sous l’assiette. « Ça, c’est un faux rendez-vous. Tu le poses sur le bureau de Caeso, et moi, je regarde qui vient. Je le ferais bien moi-même, mais les marchandes de poisson, on ne les laisse pas entrer au palais. »
        </p>
        <p>
          Seul quelqu’un qui a lu les papiers de Caeso peut connaître ce rendez-vous. Si des hommes du Thalmor s’y présentent, on saura que le traître travaille tout près de lui.
        </p>
        <p>
          Les joueurs proposeront peut-être de prévenir Caeso. « Si c’est lui le traître, on est mal. Je ne crois pas, mais je me suis déjà trompée. » Elle pousse le pain vers son voisin. « Autre chose. Tu n’écris mon nom nulle part. Un jour, quelqu’un m’a remerciée dans une lettre. Le Thalmor l’a lue, et l’ami qui me logeait en est mort. »
        </p>
        <RuleBox title="L’accord avec Silene" label="Pour conclure">
          <p>
            <strong>Ce qu’elle veut :</strong> qu’on pose son faux rendez-vous sur le bureau de Caeso.
          </p>
          <p>
            <strong>Ce qu’elle donne :</strong> de faux papiers, des cachettes, et une ancienne prison creusée dans la falaise, au-dessus du lac. C’est humide et personne n’y va.
          </p>
          <p>
            <strong>Ce qui casse l’accord :</strong> son nom est écrit quelque part, même dans un rapport à Serena.
          </p>
          <p>
            <strong>Ce qui donne +2 :</strong> une feuille du dossier d’Ammar, l’ordre signé V. S., ou l’aide donnée à Kesta Rook au scénario 5. Kesta est une voleuse que le Thalmor forçait à travailler pour lui. Ça compte si le groupe l’a cachée, ou s’il l’a convaincue de tromper le Thalmor.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Poser le papier en cachette',
              suite: 'Il suffit de trouver une excuse pour passer au bureau. On ne lance pas le dé et on ne coche pas de case. Caeso leur sert un thé pendant qu’ils font ça dans son dos. Le soir même, quelqu’un vient au rendez-vous : lisez « Qui vend des noms au Thalmor ? », un peu plus bas.'
            },
            {
              quoi: 'Mettre Caeso dans le secret',
              suite: 'Caeso pose le papier lui-même, bien en vue, et le piège marche aussi bien. Silene boude un peu, parce qu’on a décidé sans elle.'
            },
            {
              quoi: 'Refuser',
              suite: 'Il n’y a pas d’accord. Silene ne leur en veut pas. Elle finit son assiette, puis celle de son voisin.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a déjà démasqué le traître">
          <p>
            Silene n’a plus besoin de son piège. Elle est vexée d’avoir été plus lente qu’eux, et elle signe l’accord sans jet.
          </p>
        </Autrement>
        <Autrement titre="Si l’espionne du Thalmor connaît leur cachette">
          <p>
            Silene les prévient qu’une dame aux gants fins a posé des questions sur eux dans le quartier. Si on est encore le premier jour, ils ont le temps de déménager leurs affaires avant la fouille. Ça leur coûte 1 case.
          </p>
        </Autrement>

        <BookHeading>Vedran a entendu parler d’un géant</BookHeading>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> loge dans le quartier des délégations, où vivent les envoyés des autres pays. C’est un peu au nord de la porte de la ville. Ce grand Elfe noir à la joue brûlée trouve la capitale glaciale et garde son manteau même à l’intérieur.
        </p>
        <p>
          Il représente la maison Redoran, une grande famille de Morrowind. Les Dwemers vivaient autrefois dans son pays. Il trouve donc normal que son peuple ait sa part de ce qu’ils ont laissé, et il voudrait une copie complète de leur journal.
        </p>
        <p>
          Il est aussi le premier à comprendre un morceau du secret. Si le groupe lui montre la liste d’achats du Thalmor, ou lui en parle, il se lève, ferme la porte et se rassoit. « Chez moi, j’ai vu des pièces de cette forme sur de vieilles machines. En plus petit. Ce sont des genoux et des coudes. »
        </p>
        <p>
          Dans tous les cas, il raconte ceci avant la fin de la visite. « Près de Rimmen, à la frontière du sud, une patrouille a vu un bras de métal sortir de la brume. Il était plus haut qu’un clocher. Au matin, l’herbe n’était même pas couchée. On me l’a raconté hier et je n’ai pas dormi. »
        </p>
        <RuleBox title="Vedran a deviné juste" label="Pour le MJ">
          <p>
            Il pense au Numidium, un géant de métal construit par les Dwemers, dont parlent les vieilles légendes. Et il a raison, c’est bien ce que le Thalmor fabrique à Alinor. Mais il veut d’abord écrire aux anciens de sa famille, et il refuse d’en dire plus.
          </p>
          <p>
            Ne dites pas ce nom aux joueurs. Ils l’apprendront au scénario 10.
          </p>
        </RuleBox>
        <Autrement titre="Si le Thalmor a reçu les pièces dwemers du scénario 5">
          <p>
            Au scénario 5, une caisse et un coffret de vieilles pièces dwemers pouvaient tomber entre les mains du Thalmor. Vedran a vu passer cette livraison dans une liste. Il demande au groupe, très calmement, s’il savait ce qu’il laissait partir.
          </p>
        </Autrement>
        <RuleBox title="L’accord avec Vedran" label="Pour conclure">
          <p>
            <strong>Ce qu’il veut :</strong> une copie complète du journal, pour les anciens de sa famille. S’il rentre les mains vides, il perd son poste. Il l’avoue si on lui demande pourquoi il insiste.
          </p>
          <p>
            <strong>Ce qu’il donne :</strong> des savants qui connaissent bien les Dwemers, des passeurs, et un comptoir fortifié près de Cheydinhal, une ville de l’est.
          </p>
          <p>
            <strong>Ce qui casse l’accord :</strong> il manque une page à la copie. Ses anciens vérifient tout.
          </p>
          <p>
            <strong>Ce qui donne +2 :</strong> le vrai journal, posé sur la table et ouvert devant lui.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Donner la copie complète',
              suite: 'Il la prend à deux mains et remercie chacun par son nom. Mais rappelez-vous que Serena interdit de sortir une copie du pays. Ses douaniers fouillent les bagages à la frontière. Si elle n’a pas donné son accord, elle apprendra tout.'
            },
            {
              quoi: 'Enlever quelques pages sans le dire',
              test: 'Savoir (Dwemers) ou Illusion DD 15',
              suite: 'Il ne voit rien ce soir et il signe. Il s’en apercevra au scénario 10.',
              rate: 'il tourne les pages, s’arrête et demande où est la suite. Il n’y a plus d’accord, sauf si le groupe avoue pourquoi il a enlevé des pages.'
            }
          ]}
        />

        <BookHeading>Quand deux alliés ne se supportent pas</BookHeading>
        <p>
          Après deux ou trois visites, les joueurs vont s’apercevoir que ça coince. Vedran veut emporter une copie du journal, et Serena l’interdit. Calara ne veut voir personne du Collège des Murmures, et Silene en fait partie.
        </p>
        <p>
          Ils peuvent choisir un camp et dire non à l’autre. Ils auront un allié de moins. Il y a aussi deux autres solutions.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui aux deux et se taire',
              suite: 'Les deux accords tiennent, jusqu’au jour où l’un des rivaux apprend ce qu’on a promis à l’autre. La liste à la fin du chapitre vous dit quand ça arrive.'
            },
            {
              quoi: 'Réunir les deux rivaux',
              test: 'Discours DD 13',
              prix: '1 case',
              suite: 'Laissez-les se disputer un peu, puis demandez aux joueurs ce qu’ils proposent. Vedran pourrait lire le journal sur le chantier, sous les yeux de Caeso. Silene pourrait surveiller les environs, loin des ouvriers de Calara. Ce jet remplace les deux autres : s’il réussit, les deux rivaux signent. Le groupe a un seul +2, s’il apporte une preuve qui compte pour l’un des deux.',
              rate: 'les deux rivaux s’en vont chacun de leur côté. Si l’un d’eux avait déjà signé, son accord tient toujours. L’autre ne signera plus.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Qui vend des noms au Thalmor ?">
        <p>
          Cette enquête n’est pas obligatoire. Jouez-la si les joueurs s’y intéressent, parce que Caeso ou Silene leur ont parlé d’un traître au palais. Le coupable est Tullus, le greffier du bureau d’à côté. Il y a trois pistes, et une seule suffit pour le trouver.
        </p>
        <p>
          <strong>Le faux rendez-vous de Silene.</strong> Si le groupe a posé le papier sur le bureau de Caeso, trois hommes payés par le Thalmor viennent au rendez-vous le soir même, au bout d’un quai du Front de mer. Le traître a donc lu ce papier. Or, à part Caeso, une seule personne a la clé de ce bureau, et c’est Tullus. Caeso n’avait jamais voulu y penser, parce que c’est son ami.
        </p>
        <Autrement titre="Si les joueurs veulent attraper ces trois hommes">
          <p>
            Ce sont des costauds payés à la soirée. Chacun a 8 de Santé, 11 de Garde, 11 d’Attaque et fait 1d6 dégâts. Ils s’enfuient dès que l’un d’eux est à terre. Celui qu’on attrape ne sait pas grand-chose : un monsieur très correct lui a donné l’heure et l’endroit par écrit, sans une faute.
          </p>
        </Autrement>
        <p>
          <strong>La femme aux gants fins.</strong> Si le groupe l’a suivie le premier soir, il a vu un petit employé lui donner une enveloppe. En passant devant le bureau du greffier, les personnages le reconnaissent.
        </p>
        <p>
          <strong>Les écritures.</strong> Caeso garde des messages volés au Thalmor. Le groupe peut les comparer avec les papiers du palais, et il reconnaît l’écriture de Tullus. C’est long, et ça coûte 1 case.
        </p>

        <BookHeading>Les aveux de Tullus</BookHeading>
        <p>
          Tullus Adrio est un homme discret, qui déjeune avec Caeso chaque semaine depuis des années. Son petit garçon a les poumons malades, et les remèdes coûtent plus que son salaire. C’est pour ça qu’il s’est mis à vendre des noms.
        </p>
        <p>
          Quand il voit entrer le groupe et Caeso avec les papiers, il comprend tout de suite. Il s’assoit et repousse son encrier.
        </p>
        <p>« C’étaient juste des noms. On ne m’a jamais demandé que des noms. »</p>
        <p>« Qui ça, on ? » demande Caeso.</p>
        <p>
          « Un homme d’ici, très correct. Quand il ne peut pas venir, il envoie une dame avec des gants. Des fois, il me rend mes feuilles avec les fautes corrigées. Je me disais qu’un homme qui corrige les fautes ne pouvait pas être bien méchant. »
        </p>
        <p>
          Tullus ne sait pas tout le mal qu’il a fait. Au début de l’été, il a vendu le nom d’Ammar. Plus tard, il a recopié l’ordre qui envoyait Ammar à Fort Brisegrès. C’est grâce à lui que le Thalmor a su quel fort attaquer.
        </p>
        <p>
          Demandez-lui de parler de ses dernières ventes, et laissez les joueurs faire le lien eux-mêmes. Ils étaient dans ce fort. C’est à eux de lui dire ce qui s’y est passé.
        </p>
        <p>
          « Toute la garnison ? » Il regarde ses mains, puis la porte. « Et mon fils, qui va s’occuper de lui ? »
        </p>
        <Choix
          titre="Que faire de Tullus"
          options={[
            {
              quoi: 'Le livrer à Serena',
              suite: 'Le groupe a +2 pour conclure un accord avec elle. Tullus reste en cellule jusqu’à la fin de la campagne, et son fils se retrouve seul.'
            },
            {
              quoi: 'Lui faire vendre de faux noms',
              suite: 'Il accepte tout de suite, à condition qu’on protège son fils et qu’on paie les remèdes. Grâce à lui, au scénario 11, l’espion Vaelor enverra des soldats au mauvais endroit.'
            }
          ]}
        />
        <p>
          Si les joueurs promettent quelque chose pour l’enfant, écrivez-le mot pour mot. Ils auront de ses nouvelles à la fin de la campagne.
        </p>
        <RuleBox title="Qui corrigeait les fautes de Tullus" label="Pour le MJ">
          <p>
            L’acheteur s’appelle Lucan Meroval et il travaille pour l’espion Vaelor. Si les joueurs le cherchent, il a déjà disparu.
          </p>
          <p>
            Ils le croiseront plus tard sans le savoir. Il se fera embaucher sur leur propre chantier pour saboter le navire, et ils le démasqueront peut-être au scénario 11. Insistez donc un peu sur cette manie de corriger les fautes, c’est elle qui le trahira.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Choisir un allié avant le vote">
        <p>
          Les quatre cases sont cochées. Le groupe se retrouve à l’auberge, et le Conseil vote demain matin. Relisez à voix haute tout ce que les joueurs ont promis depuis deux jours. Ensuite, laissez-les se disputer entre eux.
        </p>
        <p>
          Ils doivent choisir un allié principal parmi ceux qui ont signé. C’est dans son bâtiment qu’on construira le navire. Les autres accords continuent quand même, chacun aidera à sa façon.
        </p>
        <Autrement titre="S’ils choisissent Serena ou Daro sans être allés les voir">
          <p>
            C’est possible. Caeso va porter leur demande dans la nuit. Le groupe fait le jet de Discours DD 13, sans aucun bonus. S’il est vraiment raté, choisissez un autre allié qui a signé. S’il n’y en a pas, lisez le cas suivant.
          </p>
        </Autrement>
        <Autrement titre="S’ils refusent tout le monde ou s’ils n’ont aucun accord">
          <p>
            Demandez aux joueurs lequel des cinq ils ont préféré. Celui-là vient les réveiller au milieu de la nuit. Il leur annonce que le Conseil va voter la confiscation, et il les fait sortir par le Front de mer avec toutes leurs affaires.
          </p>
          <p>
            Il les conduit dans une vieille mine à moitié inondée, à une journée de la ville. C’est là qu’ils construiront leur navire.
          </p>
          <p>
            Cette personne devient leur allié secret. Elle les aide sans le dire à son propre camp, et elle ne demande rien en échange. Par contre, le groupe n’a pas l’avantage que cet allié donne d’habitude, celui qui est écrit dans la liste à la fin du chapitre.
          </p>
          <p>
            Ce choix a un prix. La Légion recherche maintenant le groupe, même si elle n’y met pas beaucoup d’énergie. Et comme les bons outils vont manquer, le navire partira avec un défaut. Au scénario 11, on appelle ça une avarie. Notez-en une.
          </p>
        </Autrement>

        <BookHeading>Le matin du vote</BookHeading>
        <p>
          Si le groupe a un allié, le vote n’a pas lieu. Racontez aux joueurs comment il s’y est pris.
        </p>
        <p>
          Avec Daro, la séance est annulée et personne n’ose demander pourquoi. Avec Serena, Calara ou Vedran, le Conseil reporte la séance, parce qu’il ne veut pas se fâcher avec l’armée, les mages ou Morrowind.
        </p>
        <p>
          Avec Silene, les papiers du vote ont disparu pendant la nuit. Vingt conseillers très dignes les cherchent sous les tables.
        </p>
      </BookSection>

      <BookSection title="Caeso a retrouvé la grosse pierre">
        <p>
          Juste après, Caeso rattrape le groupe dans l’escalier du palais. Il a les yeux rouges, parce qu’il a passé ses nuits dans les registres des douaniers. Il tient une page à la main.
        </p>
        <p>
          « Je crois que j’ai trouvé le cœur de votre navire. À Anvil, le mois dernier, la douane a saisi une caisse avec de faux papiers. Dedans, il y a une pierre bleue de la taille d’une tête, qui fait sonner tout le métal autour. Le douanier l’a enfermée dans l’entrepôt numéro 7. Les clous de son bureau vibraient et ça lui faisait peur. »
        </p>
        <p>
          Il a une autre bonne nouvelle. Depuis deux siècles, l’Empire garde dans un hangar du lac une grande carcasse de métal dwemer, et personne n’a jamais su ce que c’était. Elle ressemble beaucoup au navire des plans. Des artificiers vont aller vérifier. Si c’est bien ça, une partie du navire est déjà construite.
        </p>
        <p>
          La mauvaise nouvelle, c’est que cette caisse appartenait au Thalmor. Il savait qu’on la lui avait prise à Anvil, mais il ignorait dans quel entrepôt elle était. Or, la semaine dernière, la page que tient Caeso est passée par le bureau de Tullus, qui l’a recopiée et vendue. L’ennemi connaît donc le numéro. Et Anvil est à huit jours de route. Caeso a déjà envoyé un cavalier au capitaine du port, avec l’ordre de garder cet entrepôt avant tout le reste.
        </p>
        <Autrement titre="Si le groupe n’a pas démasqué Tullus">
          <p>
            Caeso ne donne pas de nom. Il dit seulement que cette page a traîné plusieurs jours dans les bureaux, et que quelqu’un l’a sûrement recopiée pour le Thalmor.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a refusé tout le monde">
          <p>
            Caeso ne peut plus se montrer avec eux. C’est leur allié secret qui apporte ces nouvelles à la mine.
          </p>
        </Autrement>

        <BookHeading>Une lettre sur l’oreiller</BookHeading>
        <p>
          Le groupe dort une dernière fois à l’auberge. Demandez aux joueurs qui prend quel lit, et si quelqu’un ferme la porte à clé. Quoi qu’ils répondent, une enveloppe est posée sur un des oreillers quand ils vont se coucher.
        </p>
        <p>« Nous vous avons vus entrer dans la ville. Nous vous verrons aussi en sortir. »</p>
        <p>
          C’est signé Vaelor, l’espion du Thalmor qui les suit depuis l’acte II. Il ne sait pas encore où sera leur chantier. Il espère qu’ils vont prendre peur et y courir tout droit, avec ses hommes derrière eux.
        </p>
        <p>
          Laissez les joueurs inventer une ruse pour quitter la ville sans être suivis. Faites-la marcher, même si elle est un peu bête.
        </p>
        <Autrement titre="Si l’espion Vaelor est mort à l’acte II">
          <p>
            Un autre espion a pris son nom et son travail.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe s’est enfui vers la mine">
          <p>
            Il a trouvé cette lettre la nuit de sa fuite, au moment de ramasser ses affaires.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Première nuit au bastion">
        <p>
          Avant de partir pour Anvil, le groupe passe déposer une copie des plans dans le bâtiment de son allié. C’est là qu’on va construire le navire. Dans toute la suite de la campagne, on appelle cet endroit le bastion. Ne comptez pas les jours de trajet.
        </p>
        <ALire>
          <p>
            La nuit tombe quand le chariot s’arrête devant une grande porte de bois. Il faut s’y mettre à trois pour la pousser. Derrière, vous trouvez une cour vide, de l’herbe entre les planches et des volets fermés. Une lampe brûle dans la cuisine. Quelqu’un a rentré du bois sec.
          </p>
          <p>
            Au fond, un escalier descend sous la terre. En bas, votre lampe n’éclaire pas le mur d’en face. Il y a une flaque et l’écho de vos pas. Vous allez construire ici un navire pour aller sur la lune.
          </p>
        </ALire>
        <p>
          Quel que soit l’allié, gardez toujours le même plan, ce sera plus simple pour vous. Le bastion est une cour carrée, fermée par un mur. On entre par le sud. La forge et l’écurie sont à gauche, la cuisine est à droite, avec les chambres au-dessus. Au fond, contre la falaise, il y a la salle commune et les bureaux.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="bastion" />
        <p>
          Le plus important est sous la cour. C’est une cave immense, qu’on appelle la cale sèche, et le navire sera construit dedans. On y descend par l’escalier de la salle commune. Au-dessus, le sol de la cour est fait de grands panneaux de bois. On les écartera le jour du départ pour laisser sortir le navire.
        </p>
        <Autrement titre="Si leur bastion est l’arsenal ou la mine">
          <p>
            L’arsenal de Daro est en ville, alors remplacez la falaise par le rempart. Dans la mine, la cale est la plus grande salle, une fois qu’on a vidé l’eau.
          </p>
        </Autrement>
        <p>
          Demandez ensuite aux joueurs de donner un nom à l’endroit. Chacun ajoute aussi un petit détail, par exemple une odeur dans la cuisine ou une marche trop haute. Notez tout, ils vont vivre ici pendant tout l’acte III.
        </p>

        <BookHeading>On fait le point devant le feu</BookHeading>
        <p>
          Tout le monde s’installe dans la cuisine, et quelqu’un résume la situation. Si l’allié principal est Serena ou Daro, c’est Caeso qui est venu à sa place. Calara, Silene, Vedran ou l’allié secret viennent eux-mêmes et disent la même chose à leur façon.
        </p>
        <p>
          « On reprend depuis le début, dit Caeso en tendant les mains vers le feu. Le Thalmor fabrique une machine énorme à Alinor, et on ne sait pas laquelle. Il veut aller sur Masser, et on ne sait pas pourquoi. Vous, vous avez les plans d’un navire. Depuis ce soir, vous avez aussi une cave. »
        </p>
        <p>
          « Il vous manque la pierre. Elle est à Anvil, entrepôt numéro 7, et vous n’êtes plus les seuls à le savoir. Laissez-nous les plans, on répare le toit et on commence. Vous, vous ramenez cette pierre. Sinon, on aura le plus beau bateau du monde au fond d’un trou. »
        </p>
        <p>
          Il leur donne ensuite le papier qui doit leur ouvrir l’entrepôt. C’est l’allié principal qui l’a préparé. Notez lequel c’est, on le leur demandera à Anvil : un sauf-conduit de Serena, un ordre scellé de Daro, une réquisition de Calara, une plainte de Vedran au nom de Morrowind, ou un très beau faux de Silene.
        </p>
        <p>
          Prévenez les joueurs qu’ils devront attendre quelques jours sur place. La caisse est arrivée à Anvil avec de faux papiers, alors la douane ne l’ouvrira pour personne sans un ordre de la légate Serena. Or Serena est partie juste après le vote faire le tour des forts de l’ouest, avant que quelqu’un pense à le lui demander. Caeso va la rattraper, lui faire signer cet ordre et l’apporter à Anvil. Le groupe part devant pour garder un œil sur l’entrepôt.
        </p>
        <Autrement titre="Si le groupe n’a pas d’allié officiel">
          <p>
            Il n’a pas de papier. Il entrera à Anvil sous un faux nom et devra trouver un autre moyen d’ouvrir l’entrepôt.
          </p>
        </Autrement>
        <p>
          Laissez-les finir la soirée autour du feu et arrêtez la partie ici. Le scénario 9 commence à Anvil, devant l’entrepôt fermé. Gardez pour vous que la flotte des Hauts-Elfes est déjà en mer, et qu’elle va au même endroit.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi.
        </p>
        <p>
          Ensuite, recopiez toutes les promesses du groupe, avec les conditions ajoutées après un jet raté. Les alliés vont en reparler jusqu’au scénario 15.
        </p>
        <p>
          Enfin, cochez ce qui s’est passé à votre table. Vous allez voir plusieurs fois le mot « horloge ». C’est un cercle coupé en cases, qui montre l’armée du Thalmor en train de s’approcher du bastion. Il commence au scénario 10, où la règle est expliquée. Pour l’instant, retenez seulement que cocher une case est mauvais pour le groupe.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena est leur alliée.', change: 'Elle attend un rapport par semaine. Sa signature donnera +2 pour convaincre Hestor Valens, le gardien d’un dépôt de la Légion.', quand: 'Scénarios 10 et 11' },
            { fait: 'Daro est leur allié.', change: 'Il garde la vraie tablette ou le vrai journal, et le groupe travaille avec une copie. Les archives du Conseil donneront +2 pour vérifier la route de Masser.', quand: 'Scénario 10' },
            { fait: 'Calara est leur alliée.', change: 'Ses mages relisent les signes gravés sur la coque du navire. +2 au troisième jet pour trouver le saboteur. Elle s’en va si un mage du Collège des Murmures s’approche de ses ouvriers.', quand: 'Scénario 11' },
            { fait: 'Silene est leur alliée.', change: 'Elle leur a décrit les gens qui travaillent pour l’espion Vaelor. +2 pour les repérer sur la route du retour, si son nom n’est écrit nulle part.', quand: 'Scénario 10' },
            { fait: 'Vedran est leur allié.', change: 'Ses passeurs donneront +2 pour transporter les plaques de verre dont le navire aura besoin. S’il est encore leur allié au moment du départ, il viendra avec eux sur la lune.', quand: 'Scénarios 11 à 13' },
            { fait: 'Vedran a reçu une copie avec des pages en moins.', change: 'Il s’en aperçoit et demande des explications devant tout le monde.', quand: 'Scénario 10' },
            { fait: 'Vedran a sa copie et Serena n’a pas donné son accord.', change: 'Les douaniers trouvent la copie. Serena n’est plus leur alliée, et elle arrive à Anvil avec un ordre d’arrestation dans la poche.', quand: 'Scénario 9' },
            { fait: 'Le groupe a au moins deux alliés.', change: 'Des alliés qui ne s’aiment pas devront s’asseoir à la même table. Si deux accords tiennent encore au début du scénario 11, effacez une case de l’horloge.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a rompu l’accord avec son allié principal.', change: 'Il garde le bastion, mais les ouvriers de cet allié s’en vont. Cochez une case de l’horloge. Comptez une seule case par allié perdu.', quand: 'Début du scénario 11' },
            { fait: 'Le groupe a refusé tout le monde.', change: 'La Légion le recherche, et Serena a un ordre d’arrestation dans la poche. On ne lui ouvrira pas l’entrepôt d’Anvil, et le navire partira avec une avarie. Un allié secret l’aide en cachette.', quand: 'Scénarios 9 à 11' },
            { fait: 'L’espionne aux gants fins a recopié la tablette.', change: 'L’archimage Vaelion Sul, le grand ennemi de la campagne, connaît la route de Masser. Quand le groupe l’affrontera, c’est lui qui agira le premier.', quand: 'Scénario 14' },
            { fait: 'Le groupe a étouffé la note pendant l’essai de Calara.', change: 'Ses protections sont trop légères. Le jet du dernier essai du navire passe à DD 16, et Calara comprend pourquoi.', quand: 'Scénario 11' },
            { fait: 'Tullus vend de faux noms pour le groupe.', change: 'Quand le groupe ira au Marais noir, l’espion Vaelor enverra une partie de ses soldats au mauvais endroit.', quand: 'Scénario 11' },
            { fait: 'Le groupe a promis de s’occuper du fils de Tullus.', change: 'Il faut payer ses remèdes et trouver quelqu’un pour veiller sur lui. Demandez de temps en temps aux joueurs qui s’en charge.', quand: 'Scénario 15' },
            { fait: 'La feuille de S’rifa a été brûlée.', change: 'Les soldats ne la recherchent plus, et le groupe ne lui doit plus rien. S’il a refusé de l’aider, elle s’est payée autrement et il ne lui doit plus rien non plus.' },
            { fait: 'Serena connaît la vérité sur Fort Brisegrès.', change: 'Le capitaine Varo est libre, et la légate sait que le Conseil lui a menti.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
