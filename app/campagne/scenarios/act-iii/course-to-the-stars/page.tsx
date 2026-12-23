import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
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

export const metadata: Metadata = { title: 'Cap sur les étoiles' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/course-to-the-stars">
      <BookSection title="L’essentiel">
        <p>
          Ce soir, les personnages s’envolent pour la lune. Ils ont un navire volant, l’Espoir de Cyrodiil, que leurs alliés viennent de finir de réparer. Il doit les emmener sur Masser, la plus grande des deux lunes, celle qui est rouge.
        </p>
        <p>
          Ils y vont pour sauver l’Empire. Les Hauts-Elfes ont lancé contre lui un géant de métal, le Numidium, et aucune armée n’arrive à le blesser. Mais il y a sur Masser une très vieille machine qui peut l’arrêter. Il faut aller la réveiller.
        </p>
        <p>
          Le voyage dure une nuit, et tout le chapitre se passe à bord. Le navire décolle en pleine tempête. Plus tard dans la nuit, des démons l’attaquent. Ensuite, quelqu’un doit sortir réparer la coque au bout d’une corde. Entre ces dangers, il y a de longues heures calmes où l’on mange et où l’on discute avec les alliés.
        </p>
        <p>
          Le navire arrivera sur la lune quoi qu’il arrive. La question est de savoir dans quel état. À chaque danger, les joueurs devront choisir : ou bien le navire s’abîme, ou bien quelqu’un se blesse pour le protéger. S’ils laissent le navire prendre trop de coups, il s’écrasera à l’arrivée. S’ils veulent le protéger à tout prix, un ami peut mourir.
        </p>
      </BookSection>

      <BookSection title="Pourquoi il faut partir ce soir">
        <p>
          Le Numidium a un point faible. Il s’arrête de marcher dès qu’on voit la lune rouge dans le ciel. Mais Masser n’est plus qu’un mince croissant, et dans deux jours, ce sera la nouvelle lune : on ne la verra plus du tout. Le géant pourra alors marcher sans s’arrêter jusqu’à la Cité impériale, la capitale de l’Empire.
        </p>
        <p>
          On ne peut pas non plus partir demain. Ce soir, la deuxième lune, Secunda, qui est petite et blanche, passe juste devant Masser. Pendant la première moitié du voyage, c’est elle qui attirera le navire. Ensuite, Masser prendra le relais. Un autre soir, les deux lunes ne seraient plus alignées et le navire se perdrait entre les deux.
        </p>
        <p>
          Entre le monde des personnages, qui s’appelle Nirn, et les lunes, il y a un grand espace noir et glacé qu’on appelle le Vide. L’Empire y envoyait autrefois des explorateurs, les Mananautes. Ils sont morts depuis des siècles et personne n’y est retourné depuis.
        </p>
        <p>
          Le Vide a un autre danger. Il est tout près de l’Oblivion, le monde des démons. Dans cet univers, les démons s’appellent les Daedra.
        </p>
        <RuleBox title="L’ennemi part aussi pour la lune" label="Pour le MJ">
          <p>
            Le grand méchant de la campagne s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un archimage haut-elfe, et c’est lui qui a fait reconstruire le Numidium. Il a son propre navire volant et il décolle la même nuit, quelques heures après le groupe.
          </p>
          <p>
            Lui aussi veut se servir de la machine de la lune. Il lui manque la clé qui la met en marche, un petit cristal bleu, et ce sont les personnages qui l’ont. Il compte donc la leur prendre une fois là-haut. Les joueurs ne le verront pas ce soir.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les alliés qui font le voyage">
        <p>
          Les personnages ne partent pas seuls. Lisez bien cette liste avant la partie, parce que vous allez jouer ces gens toute la soirée.
        </p>
        <p>
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> est l’artisan qui a remis le navire en état, pièce par pièce. C’est un grand costaud de cinquante-cinq ans qui bougonne tout le temps. Il y a douze ans, il a donné son accord pour une machine sans l’avoir contrôlée, et elle a tué deux hommes. Depuis, il vérifie tout trois fois. C’est lui qui risque le plus gros ce soir, alors faites-le aimer dès le début.
        </p>
        <p>
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj> dirige les mages du bord. Elle appartient au Synode, une grande école de magie, et elle a un règlement pour tout. Elle emmène trois élèves. Aude a de bons yeux et ne tient pas en place. Tibère est discret et ne se plaint jamais. Corvus est le plus jeune, et il est mort de peur.
        </p>
        <p>
          Ces mages ont un travail pendant tout le vol. Une grosse pierre magique porte le navire, et ils doivent rester autour d’elle à lancer des sorts pour qu’elle le garde en l’air. À bord, on dit qu’ils « tissent ». Dans les heures calmes, ils se relaient pour manger et dormir. Au moindre danger, ils y retournent tous.
        </p>
        <p>
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> est une espionne. Elle travaille pour le Collège des Murmures, l’école de magie rivale de celle de Calara. Les deux femmes ont accepté de faire la paix le temps du voyage, mais elles refusent de se parler. Quand l’une a quelque chose à dire à l’autre, elle le dit à Helvion, qui doit répéter.
        </p>
        <p>
          Deux autres personnes sont peut-être là, selon ce qui s’est passé avant. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est le savant qui a eu l’idée du voyage. Il étudie les Mananautes depuis vingt ans. Il est à bord, sauf s’il est mort au scénario 11 pendant l’essai de la grosse pierre.
        </p>
        <p>
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> est un Elfe noir, un ambassadeur très poli venu de Morrowind. Il est à bord si le groupe s’est allié avec lui au scénario 8 et ne s’est pas fâché depuis.
        </p>
      </BookSection>

      <BookSection title="Visite du navire">
        <p>
          Montrez les deux plans aux joueurs et laissez-les poser des questions. Cette nuit, leurs personnages vont courir d’un bout à l’autre de ce navire, et ils doivent bien le connaître.
        </p>
        <p>
          Le pont est à ciel ouvert, avec une rambarde tout autour. Des plaques de verre enchanté sont fixées à la rambarde. Dans le Vide, elles garderont de l’air autour du navire. La barre, c’est-à-dire la roue avec laquelle on dirige, se trouve à l’avant, dans une petite cabine vitrée.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="pont" />
        <p>
          Pour descendre, il y a deux trappes avec une échelle, une à l’avant et une à l’arrière. Sur un navire, ça s’appelle une écoutille. L’écoutille avant arrive dans la pièce où l’on dort, au milieu des hamacs. L’écoutille arrière arrive dans la réserve, où l’on range la nourriture et les outils.
        </p>
        <p>
          Entre les deux pièces, il y a la coursive. C’est un couloir tellement étroit que deux personnes ne peuvent pas s’y croiser. Au milieu de ce couloir, une porte donne sur la chambre du cœur, là où se trouve la pierre qui fait voler le navire. C’est la seule entrée de cette pièce.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="dessous" />

        <BookHeading>Les deux cristaux du bord</BookHeading>
        <p>
          Le navire emporte deux cristaux bleus, et les joueurs risquent de les confondre. Ils sont faits de la même matière, l’éthérium, et tous les deux chantent doucement.
        </p>
        <p>
          Le gros vient du port d’Anvil. Les personnages l’ont rapporté au scénario 9. On l’appelle le cœur du navire, parce que c’est lui qui le fait voler.
        </p>
        <p>
          Le petit est grand comme un pouce et on l’appelle le fragment. Les personnages l’ont trouvé au scénario 6, dans une ruine. C’est la clé de la machine de la lune, celle que Vaelion veut leur prendre.
        </p>
        <p>
          Depuis quelques jours, Calara gardait le fragment dans un petit coffret de plomb, parce que le plomb empêche de l’entendre chanter. Ce soir, elle rend le coffret au groupe. Demandez quel personnage le porte sur lui. Si personne n’en veut, on le range dans la réserve.
        </p>
      </BookSection>

      <BookSection title="Le décollage">
        <p>
          C’est la fin de l’après-midi. Le navire se trouve encore dans la grande cave où on l’a réparé, sous la cour du bastion, la forteresse du groupe. Des ouvriers ouvrent le toit de la cave et reçoivent toute la pluie sur la tête. Tout le monde monte à bord, et Helvion descend mettre le cœur en marche.
        </p>

        <BookHeading>Dans quel état est le navire</BookHeading>
        <p>
          La solidité du navire se compte en points, qu’on appelle la Coque. Elle valait 6 au début du scénario 11, et chaque dégât lui a enlevé 1 point. Écrivez le chiffre sur une feuille, au milieu de la table.
        </p>
        <p>
          Pendant les réparations, un saboteur abîmait le navire en cachette. Vous avez noté à part les dégâts que les joueurs n’ont pas remarqués. C’est le moment de les révéler et de les enlever de la Coque. Quand le cœur s’allume, une pièce de métal se met à vibrer, ou un signe magique s’éteint tout seul sur la coque.
        </p>
        <p>
          Quoi qu’il se soit passé avant, la Coque vaut au moins 2 au moment du départ.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Calara s’assoit à sa place, près de la barre, avec les carnets du savant. Elle a du mal à lire son écriture. Elle finit par dire que c’est lui qui aurait dû être là, puis elle recommence à lire, un peu plus fort. Jusqu’à la fin du voyage, c’est elle qui dit les répliques d’Irius.
          </p>
        </Autrement>
        <Autrement titre="Si les joueurs n’ont jamais trouvé le saboteur">
          <p>
            Helvion découvre une pièce cassée. La cassure est toute droite : quelqu’un l’a sciée. Pendant les réparations, la personne qui contrôlait une pièce devait signer un papier. Helvion sort tous ces papiers de sa poche et regarde les signatures.
          </p>
          <p>
            « Celle-ci, c’est Lucan Meroval qui l’a contrôlée. Celle-là aussi. Et l’autre aussi. » Il relève la tête. « Tous les matins, il me demandait des nouvelles de mon dos. »
          </p>
          <p>
            <Pnj slug="saboteur-lucan-meroval">Lucan</Pnj> était un employé très aimable que tout le monde appréciait. En réalité, il travaillait pour les Hauts-Elfes. Il est resté à terre, et il se sera enfui avant demain matin.
          </p>
          <p>
            Les joueurs voudront peut-être descendre l’attraper. C’est trop tard. Si on éteint le cœur maintenant, il ne se rallumera pas ce soir, et on ne pourra plus partir.
          </p>
        </Autrement>

        <RuleBox title="Trois postes à tenir en même temps" label="Règle">
          <p>
            Deux fois cette nuit, au décollage puis pendant la réparation, il y aura trois choses à faire en même temps à trois endroits du navire. On appelle ces endroits des postes. Les joueurs décident qui va où, avec un seul personnage par poste, et chacun fait un jet.
          </p>
          <p>
            <strong>La barre.</strong> Dans la cabine, on dirige le navire. On utilise Savoir (ciel et étoiles) ou Perception.
          </p>
          <p>
            <strong>Le tissage.</strong> Dans la chambre du cœur, on aide les mages à garder le navire en l’air. On utilise Altération ou Sang-froid.
          </p>
          <p>
            <strong>Le pont.</strong> On s’occupe des cordes et des écoutilles. On utilise Athlétisme.
          </p>
          <p>
            <strong>Si un jet est raté,</strong> même d’un seul point, le joueur choisit qui prend le choc. Soit c’est le navire, et la Coque perd 1 point. Soit son personnage se met en danger pour l’éviter, et il perd 1d6 de Santé.
          </p>
          <p>
            <strong>S’il n’y a personne à un poste,</strong> un allié s’en charge. Lancez 1d20 pour lui. Il réussit sur 11 ou plus. S’il rate, la Coque perd 1 point.
          </p>
          <p>
            <strong>S’il y a trop de personnages,</strong> ceux qui n’ont pas de poste peuvent aider quelqu’un et lui donner +2.
          </p>
          <p>
            <strong>Si la Coque tombe à 0,</strong> le navire continue de voler, mais il s’écrasera en arrivant sur la lune. Elle ne peut plus descendre. Chaque fois qu’elle devrait encore perdre 1 point, c’est le personnage le plus proche qui perd 1d6 de Santé.
          </p>
        </RuleBox>

        <BookHeading>Le navire sort de la cave en pleine tempête</BookHeading>
        <p>
          Le navire s’élève, et tout va mal en même temps. Le vent le pousse contre le mur de la cave. En bas, les mages perdent le contrôle de leur sort. Sur le pont, une grosse corde vient de casser et fouette l’air. Décrivez ces trois problèmes aux joueurs, puis demandez qui court où.
        </p>
        <Choix
          titre="Les trois postes du décollage"
          options={[
            {
              quoi: 'Prendre la barre',
              test: 'Savoir (ciel et étoiles) ou Perception DD 13',
              suite: 'Le personnage fait sortir le navire de la cave sans toucher les bords. Au scénario 10, Irius avait calculé la route vers la lune. Si un personnage a vérifié ses calculs et trouvé le bon résultat, il y a +2 à ce jet.'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 13',
              suite: 'Les mages doivent lancer leur sort tous ensemble, et la peur leur a fait perdre le rythme. Le personnage bat la mesure avec eux et ils se reprennent.'
            },
            {
              quoi: 'S’occuper du pont',
              test: 'Athlétisme DD 13',
              suite: 'Le personnage attrape la corde cassée. Ensuite, il ferme de force l’écoutille arrière, qui était restée coincée et laissait la pluie tomber dans la réserve.'
            }
          ]}
        />
        <Autrement titre="Si l’armée ennemie entoure le bastion">
          <p>
            Au scénario 11, une horloge montrait l’armée des Hauts-Elfes qui approchait. Si elle est pleine, cette armée est arrivée. Ses archers tirent sur le navire dès qu’il sort de terre, et le jet du pont passe à DD 15.
          </p>
          <p>
            Il y a une exception. Si le groupe a envoyé la flotte de l’Empire attaquer Alinor, la capitale des Hauts-Elfes, l’armée est rentrée la défendre et il n’y a pas d’archers.
          </p>
        </Autrement>
        <p>
          Le navire est sorti. En bas, les ouvriers agitent leurs bonnets sous la pluie. On les voit devenir tout petits, puis il n’y a plus que des nuages.
        </p>
      </BookSection>

      <BookSection title="Au-dessus des nuages">
        <p>
          Pour la première fois de la soirée, personne n’a rien à faire. Dites aux joueurs que tout le monde monte sur le pont pour regarder, et lisez ce texte.
        </p>
        <ALire>
          <p>
            Le bruit de la pluie s’arrête d’un coup. Le navire vient de sortir des nuages. Ici, il fait beau et le soleil se couche. Droit devant vous, la grande lune rouge n’est plus qu’un croissant. La petite lune blanche s’est posée au milieu, comme la pupille d’un œil.
          </p>
          <p>
            Vous vous penchez. La Cité impériale est là, sur son lac, et elle n’est pas plus grande qu’une pièce de monnaie. Dans la plaine, il y a une tache couleur de laiton. Elle brille et elle ne bouge pas. Un nuage passe dessus. Quand il s’en va, la tache s’est rapprochée de la ville.
          </p>
        </ALire>
        <p>
          Cette tache, c’est le Numidium, vu de très haut. Il ne bouge pas quand la lune éclaire la plaine, et il se remet à marcher dès qu’un nuage la cache. Ne l’expliquez pas tout de suite, laissez les joueurs le comprendre.
        </p>
        <p>
          Au nuage suivant, Calara compte les secondes à voix basse. « Dans deux jours, il n’y aura plus de lune du tout. »
        </p>

        <BookHeading>Ce que chacun regarde en bas</BookHeading>
        <p>
          À côté d’elle, Corvus, le plus jeune des élèves, montre une vallée du doigt. « Ma mère a une auberge par là. Je lui ai écrit que je recopiais des livres. » Il se penche encore un peu. « Vous croyez qu’elle nous a vus passer ? »
        </p>
        <p>
          Demandez alors à chaque joueur ce que son personnage cherche des yeux, en bas. Ça peut être la maison de son enfance, une personne qu’il aime, ou l’auberge où le groupe s’est caché au scénario 3. Le joueur l’écrit sur sa feuille. C’est ce qu’on appelle l’ancre de son personnage, la chose qui lui donne envie de rentrer.
        </p>
        <RuleBox title="À quoi sert l’ancre" label="Règle">
          <p>
            Quand un personnage a très peur, il fait un jet de Sang-froid. S’il le rate, il a -2 à tous ses jets. D’habitude, il faut qu’un allié passe son action à le rassurer pour que ça s’arrête.
          </p>
          <p>
            À partir de ce soir, c’est plus simple. Un allié n’a qu’à dire l’ancre du personnage à voix haute, « Pense à l’auberge de ta mère ! », par exemple. Le -2 disparaît tout de suite et l’allié garde son action.
          </p>
          <p>
            L’ancre sert jusqu’à la fin de la campagne. Gardez ceci pour vous : au scénario 15, un personnage devra peut-être oublier la sienne pour toujours.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Une longue nuit dans le Vide">
        <p>
          Pendant plusieurs heures, il ne va rien se passer de grave. Prenez votre temps. Les joueurs vont dîner avec les alliés et apprendre à les connaître, et ils auront d’autant plus peur pour eux quand le danger reviendra.
        </p>
        <p>
          Chaque personnage se repose et regagne 1d6 de Santé et 2 de Magie. Ensuite, lisez ce texte.
        </p>
        <ALire>
          <p>
            Le vent est tombé et il ne revient pas. Le long de la rambarde, les plaques de verre s’allument l’une après l’autre. Vous respirez normalement, mais il fait très froid. Vous regardez par-dessus bord et vous voyez des étoiles sous vos pieds.
          </p>
          <p>
            Vous ne pesez presque plus rien. Tibère a mal rebouché sa gourde, et une goutte grosse comme une noix flotte devant son nez. Il louche dessus et n’ose plus bouger. Derrière lui, le monde où vous êtes nés est devenu une boule bleue.
          </p>
        </ALire>
        <p>
          Tout le monde a le vertige. Chaque personnage fait un jet de Sang-froid DD 12. Ceux qui le ratent s’accrochent à ce qu’ils trouvent et ont -2 à leurs jets, jusqu’à ce qu’un compagnon dise leur ancre. C’est une bonne occasion d’essayer la règle.
        </p>
        <p>
          Ceux qui le réussissent s’habituent au Vide et apprennent à s’y repérer. Notez leurs noms. Plus tard dans la nuit, si l’un d’eux tient la barre, il aura +2.
        </p>

        <BookHeading>Le dîner dans le couloir</BookHeading>
        <p>
          Il n’y a pas de salle à manger. On dîne dans la coursive, le couloir du bas, assis par terre, les genoux contre le mur d’en face. Dès que quelqu’un veut passer, tout le monde doit se lever et reculer jusqu’à la réserve. Insistez là-dessus. On va se battre dans ce couloir tout à l’heure, et les joueurs doivent se souvenir qu’il est minuscule.
        </p>
        <p>
          Pendant le repas, il se passe plusieurs petites scènes. Jouez-les dans l’ordre et finissez par l’aveu d’Helvion.
        </p>

        <BookHeading>Irius parle des navires disparus</BookHeading>
        <p>
          Quelqu’un finit par demander ce que sont devenus les Mananautes, ces explorateurs qui voyageaient autrefois jusqu’aux lunes. Irius a lu tout ce qu’on a gardé sur eux.
        </p>
        <p>
          « Au début, ils faisaient l’aller-retour deux fois par an. On a leurs carnets. Ils se plaignent surtout de la nourriture. » Il tourne son pain entre ses doigts. « Et un jour, plus aucun navire n’est rentré de Masser. Pas une lettre. J’ai cherché pendant vingt ans et je n’ai rien trouvé. »
        </p>
        <p>
          Corvus repose sa cuillère et ne mange plus.
        </p>
        <p>
          Cette conversation prépare la suite. Au scénario 13, les personnages rencontreront sur la lune une femme qui attend justement un de ces navires, et elle leur demandera s’il est bien arrivé.
        </p>

        <BookHeading>Calara et Silene se disputent</BookHeading>
        <p>
          Les deux rivales mangent dans le même couloir, avec Helvion coincé entre elles. Silene se penche vers lui. « Dites à la magistère que son petit dernier pique du nez dans sa soupe. »
        </p>
        <p>
          « Dites à cette dame que mes élèves dormiront quand ce sera leur tour », répond Calara.
        </p>
        <p>
          Helvion pose son bol. « Le couloir fait un pas de large. Vous vous entendez très bien toutes les deux. »
        </p>
        <p>
          Elles se mettent alors à se disputer pour de bon, à propos de la machine de la lune. Une fois le géant arrêté, que faudra-t-il en faire ? Calara veut qu’on la garde pour l’étudier. Silene a peur que quelqu’un en construise une autre, et elle veut que personne n’en rapporte les plans. Toutes les deux se tournent vers le groupe et lui demandent son avis.
        </p>
        <p>
          Notez ce que les joueurs répondent, mot pour mot. À la fin de la campagne, au scénario 15, ils devront vraiment décider si on garde cette machine ou si on la détruit. Les deux femmes se souviendront de ce qu’ils ont dit ce soir.
        </p>

        <Autrement titre="Si Vedran est à bord">
          <p>
            Vedran, l’ambassadeur elfe noir, attend que les autres aient fini. « Chez moi, ce sont les anciens qui font écrire l’histoire. Ils diront que tout était prévu. J’ai une fille, et c’est ça qu’elle lira. J’aimerais bien qu’elle puisse lire aussi la vraie version. »
          </p>
          <p>
            Il cherche quelqu’un qui acceptera d’écrire le récit du voyage, avec les erreurs et les morts. Si un personnage le lui promet, notez son nom. On en reparlera dans l’épilogue, au scénario 15.
          </p>
        </Autrement>

        <BookHeading>Helvion avoue qu’il a caché un danger</BookHeading>
        <p>
          Depuis une heure, le gros cristal du navire chante de plus en plus fort, et on l’entend à travers la porte. Helvion l’écoute. Il n’a pas touché à son bol. Il s’éclaircit la voix.
        </p>
        <p>
          Il a quelque chose à avouer, au sujet d’un vieux journal que le groupe a trouvé au scénario 6. Il a été écrit par les Dwemers, le peuple d’ingénieurs disparu qui a fabriqué la coque de ce navire. C’est grâce à lui qu’on a su quel soir il fallait partir.
        </p>
        <p>
          « Vous savez, le journal des Dwemers ? Il y a des notes dans les marges. Onze avertissements. J’ai dit aux traducteurs de ne pas s’en occuper. »
        </p>
        <p>
          « Des avertissements sur quoi ? » demande Calara.
        </p>
        <p>
          « Sur la grosse pierre. Dans le Vide, on l’entend chanter de loin, et il y a des choses qui viennent voir. Je me suis dit qu’on était trop petits. Je n’ai pas vérifié. » Il regarde ses mains. « Si je vous l’avais dit, on ne serait pas partis. »
        </p>
        <p>
          Laissez les joueurs lui répondre. Il ne se cherchera pas d’excuse. Si quelqu’un propose de faire taire la pierre, expliquez que c’est impossible, parce que sans elle le navire ne vole plus.
        </p>
        <p>
          Demandez ensuite aux joueurs ce que font leurs personnages. Leur réponse va compter dans la scène suivante.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se préparer à une attaque',
              suite: 'Le groupe organise des tours de garde, et chacun s’attache à la rambarde avec une corde. Quand le combat commencera, le jet de Perception qui décide qui joue en premier sera à DD 12.'
            },
            {
              quoi: 'Espérer que rien ne viendra',
              suite: 'Le groupe remonte prendre l’air sans rien préparer, et personne n’est attaché. L’attaque les surprendra comme une embuscade, et ce même jet de Perception sera à DD 15.'
            }
          ]}
        />
        <p>
          Si les joueurs pensent à fermer les deux écoutilles, c’est une bonne idée. Les démons mettront un tour à les ronger avant d’entrer dans la coursive. Notez-le pour le combat.
        </p>
      </BookSection>

      <BookSection title="Des démons attaquent le navire">
        <p>
          Quelque temps après le dîner, les personnages sont sur le pont avec Aude, l’élève qui a de bons yeux. Les autres mages sont en bas, autour du cœur.
        </p>
        <ALire>
          <p>
            « Il y a une étoile qui grossit », dit Aude. Elle est accoudée à l’arrière du pont, le menton dans les mains. Vous cherchez laquelle, puis vous la voyez aussi.
          </p>
          <p>
            L’étoile se fend en deux. Le navire fait un bond et vous tombez tous contre la rambarde. Il y a maintenant un grand trou dans le ciel, avec une lumière rouge derrière. Des centaines de petites bêtes ailées en sortent. Elles piaillent, elles se bousculent, et elles viennent vers vous.
          </p>
        </ALire>
        <p>
          Ce que craignait Helvion vient d’arriver. Mehrunes Dagon, un prince des démons qui aime tout détruire, a entendu chanter la grosse pierre, et il a ouvert ce trou depuis l’Oblivion. Il envoie d’abord des diablotins, des petites bêtes à ailes et à dents. Un officier va les suivre. Il doit graver une marque sur le navire, pour que son maître puisse le retrouver plus tard.
        </p>
        <p>
          Le Thalmor, le parti qui dirige les Hauts-Elfes, n’y est pour rien. Si les joueurs l’accusent, laissez-les découvrir la vérité quand l’officier parlera.
        </p>
        <p>
          La secousse a aussi tordu une plaque de métal de la coque. Personne ne le remarque pour le moment. Ce sera le problème de la scène suivante.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="attaque" />

        <BookHeading>Les diablotins attaquent à deux endroits</BookHeading>
        <p>
          Une partie des diablotins se jette sur le pont. Des signes magiques peints sur la coque protègent le navire, et les bêtes les arrachent avec leurs dents.
        </p>
        <p>
          Les autres passent par les écoutilles et foncent dans la coursive, vers la chambre du cœur. Calara et ses élèves y sont assis en cercle autour de la grosse pierre. Leur magie tient le navire en l’air, donc ils ne peuvent ni se lever ni se défendre. Expliquez-le aux joueurs, puis demandez-leur qui va où.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="coursive" />
        <Choix
          options={[
            {
              quoi: 'Se battre sur le pont',
              suite: 'On a de la place pour bouger, mais on peut tomber dans le Vide. Quand un personnage saute, grimpe ou pousse un ennemi, il fait un jet d’Athlétisme. S’il le rate de 5 points ou plus, il passe par-dessus bord. S’il est attaché, il remonte tout seul et perd son action suivante. Sinon, il flotte dans le froid et perd 1d6 de Santé par tour, jusqu’à ce qu’un compagnon passe son action à lui lancer une corde.'
            },
            {
              quoi: 'Bloquer la coursive',
              suite: 'Le couloir est si étroit qu’un seul personnage suffit à empêcher les bêtes d’atteindre les mages. Si personne n’y va, Tibère est gravement blessé à la fin du deuxième tour, ou du troisième si les écoutilles étaient fermées. Il survivra, mais il ne pourra plus aider les autres mages cette nuit.'
            },
            {
              quoi: 'Sortir le fragment de son coffret',
              suite: 'Le petit cristal chante plus clair que la grosse pierre. Tous les diablotins laissent le navire et se jettent sur le personnage qui le tient. Tant qu’il le garde en main, la Coque ne perd plus de points. Par contre, l’officier l’a remarqué aussi, et c’est lui qu’il frappera en premier.'
            }
          ]}
        />
        <p>
          Les alliés se battent de leur côté et vous n’avez pas à lancer les dés pour eux. Une fois chacun pendant le combat, Silene et Vedran peuvent quand même aider un personnage qui se trouve à côté d’eux et lui donner +2 à un jet.
        </p>
        <RuleBox title="Ce qui arrive à chaque tour" label="Règle">
          <p>
            Il y a trop de diablotins pour les compter un par un. On les regroupe en nuées, et une nuée se joue comme un seul adversaire. À la fin de chaque tour, s’il reste au moins une nuée sur le navire, la Coque perd 1 point.
          </p>
          <p>
            <strong>Tour 1.</strong> Les diablotins arrivent. Mettez une nuée pour deux personnages, en arrondissant au-dessus. Un groupe de cinq personnages en affronte donc trois. Placez-en une dans la coursive et les autres sur le pont.
          </p>
          <p>
            <strong>Tour 2.</strong> L’officier sort du trou et se pose à l’arrière du pont. À la fin du tour, Tibère est blessé si personne ne protège les mages et si les écoutilles étaient ouvertes.
          </p>
          <p>
            <strong>Tour 3.</strong> Une nouvelle nuée arrive sur le pont, sauf si les joueurs ont refermé le trou en se débarrassant de l’officier. L’officier est descendu et il arrive devant la porte de la chambre du cœur.
          </p>
          <p>
            <strong>Tour 4.</strong> L’officier grave sa marque sur la porte et s’en va avec toutes ses bêtes. Le combat est fini.
          </p>
        </RuleBox>

        <BookHeading>L’officier des démons</BookHeading>
        <p>
          Au deuxième tour, une grande silhouette en armure noire descend du trou. Elle marche dans le Vide comme on descend un escalier. C’est un Drémora, un guerrier démon. Il a le grade de kynreeve, à peu près celui de capitaine. Il se pose à l’arrière du pont et cherche le chef des yeux.
        </p>
        <p>
          « Vous traversez le domaine de mon maître, Mehrunes Dagon. Il a entendu votre pierre. Je viens marquer la porte derrière laquelle elle brûle. Écartez-vous, et je ne vous toucherai pas. »
        </p>
        <p>
          Il dit la vérité. Il descend par l’écoutille arrière, traverse la réserve et prend la coursive jusqu’à la porte du cœur. Il ne s’occupe pas des gens qui le laissent passer.
        </p>
        <p>
          Dites aux joueurs qu’il est très fort. Un personnage qui l’affronte tout seul perdra.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui barrer la route',
              suite: 'Le mieux est de le coincer à deux dans la coursive, un personnage devant et un autre derrière. S’il tombe à 0 de Santé, il part en fumée et le trou dans le ciel se referme.'
            },
            {
              quoi: 'Le provoquer en duel',
              suite: 'Pour un Drémora, refuser un duel serait une honte. Il s’arrête, se bat contre ce seul personnage et oublie la porte. Si ce personnage est encore debout à la fin du quatrième tour, l’officier le salue et repart avec ses bêtes sans rien graver. Il se remet en marche vers la porte si son adversaire tombe ou abandonne, ou si quelqu’un d’autre se mêle du combat.'
            },
            {
              quoi: 'Le rejeter dans le trou',
              test: 'Athlétisme DD 16',
              suite: 'C’est possible seulement tant qu’il est sur le pont. Un personnage lui passe une corde autour du corps et un autre le pousse. Il bascule par-dessus bord, et le trou se referme derrière lui.',
              rate: 'il attrape le poignet du personnage et le lui tord. Le personnage reçoit 1d10 dégâts. L’officier descend ensuite en courant, et il arrive à la porte un tour plus tôt.'
            },
            {
              quoi: 'Discuter avec lui',
              suite: 'Il propose un échange. « Que l’un de vous me donne son nom entier, de son plein gré. Avec un nom, mon maître saura le retrouver. Je n’aurai plus besoin de la porte. »'
            }
          ]}
        />
        <p>
          Avant que quelqu’un accepte cet échange, prévenez-le. Un personnage qui donne son nom à un démon lui doit un service. Si le joueur accepte quand même, l’officier répète le nom une fois, siffle ses bêtes et repart avec elles dans le trou. Le combat est terminé. À la fin de la campagne, il viendra frapper à la porte de ce personnage pour réclamer son service.
        </p>

        <BookHeading>La marque sur la porte du cœur</BookHeading>
        <p>
          Si personne n’a arrêté l’officier, il grave un signe sur la porte de la chambre du cœur. Le signe rougeoie comme une braise. Puis il salue, rappelle les diablotins et s’en va.
        </p>
        <p>
          Cette marque est une mauvaise nouvelle, parce que sa lueur traverse la coque et se voit de très loin. L’archimage Vaelion, qui vole derrière le groupe, n’aura qu’à la suivre. Au scénario 14, il arrivera un tour plus tôt.
        </p>
        <p>
          Les personnages peuvent essayer de l’effacer après la bataille.
        </p>
        <Choix
          titre="Après la bataille"
          options={[
            {
              quoi: 'Effacer la marque',
              test: 'Altération ou Savoir (Daedra) DD 15',
              prix: '3 de Magie ou 1d6 de Santé',
              suite: 'La marque s’éteint et la porte redevient froide. Chaque personnage peut essayer une fois, et il paie le prix même s’il rate.',
              rate: 'la marque brûle toujours.'
            }
          ]}
        />
        <Autrement titre="Si tous les personnages tombent pendant le combat">
          <p>
            L’officier ne les achève pas. Il grave sa marque et repart avec ses bêtes. Les mages relèvent les blessés, et chacun note sa Blessure comme d’habitude.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Nuée de diablotins', nombre: 'une pour deux personnages, plus une au tour 3', sante: 8, garde: 12, attaque: 12, degats: '1d4', note: 'Un sort qui touche toute une zone lui fait toujours le maximum de dégâts.' },
          { nom: 'Drémora kynreeve', nombre: '1, au tour 2', sante: 40, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour. Son armure retire 1 dégât à chaque coup reçu. Il accepte toujours un duel.' }
        ]}
      />

      <BookSection title="Helvion sort réparer la coque">
        <p>
          Le trou dans le ciel s’est refermé. On ramasse les bouts d’ailes qui traînent et on soigne les blessés. Chaque personnage regagne 1d6 de Santé et 2 de Magie.
        </p>
        <p>
          Si Tibère est blessé, c’est Silene qui le porte jusqu’à son hamac. Calara la remercie, et pour la première fois elle lui parle directement.
        </p>
        <p>
          Puis Calara regarde par la vitre de la cabine et s’inquiète. La lune rouge devrait être juste en face, et elle ne l’est plus. Quand les démons sont arrivés, la secousse a tordu une plaque de la coque. À cause d’elle, le navire tourne un peu plus à chaque instant. Dans moins d’une heure, il aura dépassé la petite lune et il devra pointer droit sur Masser. S’il part de travers, il la manquera.
        </p>
        <p>
          Il faut donc que quelqu’un sorte du navire, dans le Vide, et redresse la plaque à la main avec une grosse clé. Quand les personnages arrivent sur le pont, Helvion a déjà une corde autour de la taille. Il essaie de faire un nœud et ses doigts tremblent.
        </p>
        <p>
          « Septième plaque en partant de l’arrière. Je le sais, je l’ai posée. Trois tours de clé, surtout pas quatre. Si je tire deux coups sur la corde, vous me remontez. Si j’en tire trois, vous coupez. Ça voudra dire que je vous entraîne avec moi. »
        </p>
        <p>
          « Personne ne coupera rien, dit Calara. Donnez-moi ce nœud, il est mal fait. » Elle le refait et tire deux fois dessus pour être sûre. Helvion passe par-dessus la rambarde et descend le long de la coque.
        </p>
        <Plan id="act-iii/course-to-the-stars" cle="corde" />

        <BookHeading>Trois postes pendant la réparation</BookHeading>
        <p>
          C’est la deuxième fois que les joueurs doivent tenir trois postes en même temps, avec les mêmes règles qu’au décollage. Cette fois, le poste du pont est remplacé par la corde : un personnage retient Helvion pendant qu’il travaille.
        </p>
        <p>
          Commencez par ce jet-là. S’il est raté, même d’un seul point, il ne coûte ni Coque ni Santé. Vous jouez à la place la scène « La corde commence à casser », juste après. Faites ensuite les deux autres jets.
        </p>
        <p>
          Les joueurs vont proposer d’attacher Helvion avec deux cordes, ou de tenir la corde à deux. Accordez +2 à ce jet, comme pour n’importe quelle aide. Mais le bord de la coque coupe, et il usera deux cordes aussi bien qu’une.
        </p>
        <Choix
          titre="Les trois postes de la réparation"
          options={[
            {
              quoi: 'Tenir la corde d’Helvion',
              test: 'Athlétisme ou Survie DD 14',
              suite: 'Helvion donne trois tours de clé et la plaque reprend sa place. Il tire deux coups sur la corde et on le remonte, tout pâle. Il demande quand même que quelqu’un aille vérifier derrière lui.',
              rate: 'le pied d’Helvion glisse et la corde file entre les mains du personnage. Passez à « La corde commence à casser ».'
            },
            {
              quoi: 'Aider les mages au tissage',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Le navire tourne et les mages arrivent à le garder en l’air. Si Tibère est blessé, il leur manque quelqu’un et le jet passe à DD 16.'
            },
            {
              quoi: 'Remettre le navire dans la bonne direction',
              test: 'Savoir (ciel et étoiles) ou Perception DD 14',
              suite: 'La lune rouge revient au milieu de la vitre. Le personnage a +2 s’il avait réussi son jet de Sang-froid contre le vertige, avant le dîner. Pour se diriger, il a une carte du ciel que le groupe est allé chercher au scénario 11. Si elle a été déchirée ce jour-là, le jet passe à DD 16.',
              rate: 'le joueur choisit entre la Coque et sa Santé, comme d’habitude. En plus, le navire se posera loin de la machine.'
            }
          ]}
        />

        <BookHeading>La corde commence à casser</BookHeading>
        <p>
          Le personnage a rattrapé la corde de justesse. Mais elle frotte maintenant contre le bord de la coque et elle s’use. On voit les fils casser l’un après l’autre. Plus bas, Helvion lève la main pour dire qu’il a presque fini. Le joueur doit décider tout de suite.
        </p>
        <Choix
          options={[
            {
              quoi: 'Remonter Helvion maintenant',
              prix: '1 point de Coque',
              suite: 'Helvion est sauvé, et il râle pendant toute la remontée parce qu’il n’a pas pu finir. La plaque reste tordue et abîme le navire.'
            },
            {
              quoi: 'Le laisser finir',
              suite: 'Helvion redresse la plaque et la Coque ne perd rien. Mais au dernier tour de clé, la corde casse et il commence à s’éloigner dans le Vide. Il faut sauter pour le rattraper.'
            }
          ]}
        />
        <p>
          Si la corde a cassé, un personnage peut s’attacher à une autre corde et sauter vers Helvion. Demandez vite qui y va.
        </p>
        <Choix
          titre="Si la corde a cassé"
          options={[
            {
              quoi: 'Sauter pour rattraper Helvion',
              test: 'Athlétisme DD 15',
              suite: 'Le personnage l’attrape et on les ramène tous les deux. Si le jet est raté de 1 à 4 points, Helvion est sauvé quand même, mais le personnage se cogne contre la coque et perd 1d6 de Santé.',
              rate: 'le jet est raté de 5 points ou plus. Le personnage revient seul, avec une Blessure, et Helvion est perdu.'
            },
            {
              quoi: 'Ne pas sauter',
              suite: 'Helvion est perdu.'
            }
          ]}
        />
        <p>
          Helvion est perdu aussi si un personnage décide de couper la corde.
        </p>

        <BookHeading>Si Helvion est perdu</BookHeading>
        <p>
          Personne ne peut plus rien faire. Posez les dés et racontez lentement ce qui se passe.
        </p>
        <p>
          Helvion s’éloigne, et on voit encore bien son visage. Il tend la main vers la rambarde, puis il comprend qu’elle est trop loin. Alors il montre la plaque du doigt. Il veut que quelqu’un aille la vérifier.
        </p>
        <p>
          La plaque a tenu. Le compas d’Helvion, l’outil dont il se servait tous les jours, est resté accroché à la rambarde. Un personnage peut le garder.
        </p>
        <Autrement titre="Si un personnage descend à la place d’Helvion">
          <p>
            Helvion commence par refuser. Puis il regarde ses mains qui tremblent, et il accepte. Prévenez le joueur que son personnage risque sa vie.
          </p>
          <p>
            La scène se joue de la même façon. Un compagnon tient la corde, et si elle casse, quelqu’un peut sauter pour rattraper le personnage, avec les mêmes jets.
          </p>
          <p>
            Si la corde casse et que personne ne le rattrape, Helvion saute avec la dernière corde du bord. Elle est trop fine pour deux. Il la noue autour du personnage, et on le remonte avec une Blessure. Helvion, lui, se perd dans le Vide.
          </p>
        </Autrement>
        <Autrement titre="Si personne ne veut sortir">
          <p>
            La plaque reste tordue et la Coque perd 1 point. Il faut quand même faire les deux autres jets, à la barre et avec les mages. Helvion range la corde. On ne l’a jamais vu aussi soulagé.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="L’arrivée sur la lune">
        <p>
          Le navire a dépassé la petite lune, et c’est maintenant Masser qui l’attire. Il reste quelques heures avant l’arrivée. Laissez les joueurs jouer une dernière scène entre eux, dans la cabine de la barre ou autour du hamac d’un blessé.
        </p>
        <p>
          Helvion s’est enfin endormi, assis contre la porte du cœur. S’il est mort, sa couverture est pliée dans un coin et personne n’ose la prendre.
        </p>
        <ALire>
          <p>
            La lune grandit pendant des heures. D’abord, vous voyez un croissant, puis un disque entier qui remplit la vitre. Bientôt, vous distinguez des collines, des cratères et une longue plaine de cendre rouge. Une petite tache noire court sur cette plaine et vient à votre rencontre. C’est l’ombre de votre navire.
          </p>
          <p>
            Votre poids revient d’un coup dans les genoux. Une gourde qui flottait depuis la veille tombe et roule jusqu’au mur. « Attachez-vous ! » crie quelqu’un. Vous cherchez une courroie à deux mains. Le sol monte.
          </p>
        </ALire>
        <p>
          Demandez à un joueur de lire à voix haute le nombre de points de Coque qui restent. C’est ce chiffre qui décide de l’atterrissage.
        </p>

        <BookHeading>Avec 2 points de Coque ou plus</BookHeading>
        <p>
          Le navire touche le sol, rebondit deux fois au ralenti et glisse sur le ventre dans un grand nuage de cendre. Il s’arrête presque droit et personne n’est blessé. Il pourra ramener le groupe à la maison, à condition de garder ces 2 points jusqu’à la fin.
        </p>

        <BookHeading>Avec 0 ou 1 point de Coque</BookHeading>
        <p>
          Le navire s’écrase. Une plaque s’arrache, puis dix autres. Il laboure la plaine et se couche sur le côté. Chaque personnage perd 1d6 de Santé.
        </p>
        <p>
          Les deux cristaux sont intacts et on peut encore respirer à bord. Mais il faudra réparer le navire avant de pouvoir rentrer.
        </p>
        <Autrement titre="Si le navire se pose loin de la machine">
          <p>
            La machine se trouve sous un grand cratère, et le navire devait se poser tout près. Il a pu se tromper d’endroit pour deux raisons. Soit le jet de barre a été raté pendant la réparation. Soit les calculs d’Irius, au scénario 10, étaient faux ou personne ne les a vérifiés.
          </p>
          <p>
            Dans ce cas, le groupe devra marcher plus longtemps. Il n’y a pas d’air sur la lune, et on compte ce qui reste en crans. Le groupe commencera le scénario 13 avec 5 crans d’air au lieu de 6. Même si les deux erreurs sont arrivées, n’enlevez qu’un seul cran.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Premier matin sur Masser">
        <p>
          Gardez un quart d’heure pour cette dernière scène. Tout le monde est encore à l’intérieur du navire, dans la cabine de la barre.
        </p>
        <ALire>
          <p>
            Le navire ne bouge plus. Le métal craque en refroidissant. Derrière la vitre, la cendre retombe si lentement qu’on dirait de la neige. Vous attendez encore une secousse, et elle ne vient pas.
          </p>
          <p>
            Quelqu’un détache sa courroie, et vous faites tous pareil. Vous vous comptez du regard. Dehors, la poussière s’éclaircit et laisse passer une lumière rousse. Vous voyez une plaine et, tout au bout, une grande crête de roche. Rien ne bouge.
          </p>
        </ALire>
        <p>
          Irius a posé la main à plat sur la vitre. Il attend ce moment depuis vingt ans. « On y est, dit-il. Pardon, je le dis surtout pour moi. »
        </p>
        <p>
          Il montre la crête et explique ce qu’il faut faire. « C’est le bord du cratère. La machine est dessous, et l’entrée doit être de notre côté, au pied de la roche. Il faut la trouver, descendre, et réveiller la machine avec votre petit cristal. »
        </p>
        <p>
          « On a combien de temps ? » demande Aude.
        </p>
        <p>
          Irius compte sur ses doigts. « Chez nous, on verra encore un peu Masser cette nuit. Après, le géant ne s’arrêtera plus. Ça nous laisse aujourd’hui et cette nuit. » Il referme son carnet. « Et là-dehors, je ne sais pas ce qu’il y a. Mes livres s’arrêtent ici. »
        </p>
        <Autrement titre="Si le groupe sait que Vaelion a un navire">
          <p>
            C’est le cas si le saboteur Lucan a été capturé ou tué au scénario 11, parce que le groupe a lu ses papiers. Silene le rappelle à tout le monde. « L’archimage peut arriver ce soir ou dans une heure. Moi, je ne traînerais pas. »
          </p>
          <p>
            Si Lucan s’est enfui ou n’a pas été démasqué à temps, n’en dites rien. Les joueurs découvriront ce navire au scénario 13.
          </p>
        </Autrement>
        <p>
          Laissez les personnages parler un peu. Puis Corvus tire la manche du plus proche. « Est-ce qu’on voit Nirn, d’ici ? » Aude a déjà le nez contre la vitre. « Elle est juste derrière nous. Il suffit de sortir. »
        </p>
        <p>
          Dans son coffret de plomb, le fragment s’est mis à vibrer tout seul, parce que la machine est toute proche. Sur le côté du pont, il y a une passerelle, une planche qu’on abaisse avec un levier pour descendre du navire. Demandez aux joueurs quel personnage pose la main sur ce levier, et arrêtez la partie là.
        </p>
        <p>
          Le scénario 13 commence quand la passerelle touche le sol. Pour vous seul : Vaelion arrivera dans une dizaine d’heures.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense. Chaque personnage gagne +1 dans une compétence dont il s’est servi cette nuit. Comme l’acte III est terminé, il gagne aussi un deuxième +1.
        </p>
        <p>
          Ensuite, notez combien de points de Coque il reste au navire, et cochez ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Chaque personnage a une ancre.', change: 'Quand un allié la dit à voix haute, le -2 d’un Sang-froid raté disparaît. À la fin, un personnage devra peut-être oublier la sienne.', quand: 'Scénarios 13 à 15' },
            { fait: 'Le navire s’est posé avec 2 points de Coque ou plus.', change: 'Il peut ramener tout le monde sur Nirn, tant qu’il garde ces 2 points.', quand: 'Scénario 15' },
            { fait: 'Le navire s’est écrasé.', change: 'Il ne repartira pas sans réparations, et elles prennent du temps.', quand: 'Scénarios 13 et 15' },
            { fait: 'Le navire s’est posé loin de la machine.', change: 'Le groupe commence avec 5 crans d’air au lieu de 6.', quand: 'Scénario 13' },
            { fait: 'La marque de l’officier démon brûle toujours sur la porte du cœur.', change: 'Vaelion suit sa lueur et arrive un tour plus tôt.', quand: 'Scénario 14' },
            { fait: 'Un personnage a donné son nom à l’officier démon.', change: 'Il lui doit un service, et l’officier viendra le réclamer chez lui.', quand: 'Épilogue du scénario 15' },
            { fait: 'Helvion est vivant.', change: 'Il répare le navire sans jet et il aide à faire tourner les anneaux de la machine de la lune.', quand: 'Scénarios 13 à 15' },
            { fait: 'Helvion s’est perdu dans le Vide.', change: 'Le groupe garde son compas et devra faire tourner les anneaux de la machine sans lui. Pour réparer le navire, il faudra un jet de Savoir (Dwemers) DD 14.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a donné son avis à Calara et à Silene sur la machine.', change: 'Elles s’en souviendront quand il faudra la garder ou la détruire.', quand: 'Scénario 15' },
            { fait: 'Le groupe sait que les derniers navires des Mananautes ne sont jamais rentrés.', change: 'Sur la lune, une femme attend l’un d’eux depuis des siècles. Elle leur demandera des nouvelles.', quand: 'Scénario 13' },
            { fait: 'Un personnage a promis à Vedran de raconter le voyage.', change: 'La fille de Vedran lira son récit à côté de la version officielle.', quand: 'Épilogue du scénario 15' },
            { fait: 'On n’a découvert le saboteur Lucan qu’au moment du décollage.', change: 'Il s’est enfui. On entendra encore parler de lui.', quand: 'Épilogue du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
