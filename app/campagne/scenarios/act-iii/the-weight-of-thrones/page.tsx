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
          Il y a des siècles, l’Empire des hommes envoyait des navires volants vers Masser, la grande lune rouge. Ils dévoraient tant de magie qu’on a fini par y renoncer. Ce soir, vos joueurs entrent dans la capitale avec les plans d’un navire capable de refaire le voyage, et leurs ennemis veulent partir avant eux.
        </p>
        <p>
          Il leur faut des ouvriers, de l’or et une cachette. Cinq personnes puissantes sont prêtes à tout leur fournir, chacune contre une promesse, et ces promesses se contredisent. Dans trois jours, le Conseil des Anciens, l’assemblée qui gouverne avec l’empereur, votera la confiscation des plans. Le groupe a donc deux jours pour se trouver un protecteur capable de faire reculer le Conseil.
        </p>
        <p>
          La séance est longue. Pour la jouer en deux soirées, coupez pendant la nuit entre les deux jours de visites, juste après celle qui a le plus fâché vos joueurs. Pour la raccourcir, sautez le service de S’rifa et l’enquête sur le traître.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le Thalmor, le parti au pouvoir chez les Hauts-Elfes, a un traître au palais. Tullus Adrio, un petit greffier, lui vend le nom de chaque visiteur. Il a aussi une espionne à la porte de la ville, reconnaissable à ses gants très fins. Elle travaille pour <Pnj slug="agent-vaelor">Vaelor</Pnj>, l’espion lancé sur la piste des personnages depuis l’acte II.
        </p>
        <p>
          Au scénario 7, le Thalmor payait encore des mercenaires pour les tuer. L’archimage Vaelion Sul, le grand ennemi de la campagne, a changé d’avis depuis cet échec. Il compte réveiller une machine très ancienne sur Masser, le Pylône, et il lui faut pour cela le petit cristal du groupe. Il préfère donc le laisser construire son navire et lui apporter le cristal jusque là-haut. Vaelor doit seulement découvrir le chantier, pour y glisser un complice. Si le Thalmor a déjà volé le cristal, la surveillance continue, et le groupe pourra le reprendre au scénario 9.
        </p>
        <p>
          La machine géante d’Alinor, la capitale des Hauts-Elfes, est le Numidium, un colosse de métal bâti par les Dwemers, ce peuple d’ingénieurs disparu depuis des millénaires. Les joueurs le verront au scénario 10. D’ici là, personne au palais ne peut leur confirmer son nom.
        </p>
      </BookSection>

      <BookSection title="Les preuves dans leurs sacs">
        <p>
          Demandez aux joueurs ce qu’il leur reste, et notez-le. Chaque objet peut convaincre quelqu’un.
        </p>
        <ul>
          <li><strong>La tablette</strong> : une plaque dwemer gravée, avec les plans du navire et la route de Masser.</li>
          <li><strong>Le journal</strong> : les notes de ses ingénieurs, sur des feuilles de métal. Le groupe l’a toujours.</li>
          <li><strong>Le fragment</strong> : un cristal bleu gros comme le pouce, en éthérium, une pierre rarissime.</li>
          <li><strong>Le dossier d’Ammar</strong> : trois feuilles volées au Thalmor par Ammar, le comptable enfermé avec eux à Fort Brisegrès, leur prison du scénario 1.</li>
          <li><strong>La lettre du conseiller Daro</strong> : l’ordre de cacher Ammar, adressé à Varo, le capitaine de cette prison.</li>
          <li><strong>L’ordre signé V. S.</strong> : l’ordre de Vaelion Sul au mercenaire Cassian, au scénario 7. Il réclame la tablette et la mort des témoins.</li>
        </ul>
        <Autrement titre="S’il manque la tablette ou le fragment">
          <p>
            Le journal décrit le même navire et ouvre les mêmes portes. Pour le fragment, un douanier de passage au palais a vu un convoi du Thalmor près d’Anvil, un port de l’ouest, avec un petit cristal bleu. Le groupe l’y retrouvera au scénario 9.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="On les attendait à la porte">
        <p>
          La Cité impériale occupe une île au milieu du lac Rumare. Un matin d’automne, après trois semaines de route, les personnages s’engagent sur son grand pont.
        </p>
        <ALire>
          <p>
            Depuis hier, une tour blanche dépasse de l’horizon, si haute que les nuages passent derrière. Une ville entière se serre autour, sur une île, et la foule couvre le pont. Vous avancez au pas, coincés derrière une charrette de choux.
          </p>
          <p>
            Au-dessus de la porte, neuf niches sont creusées dans la pierre. Huit abritent une statue. La neuvième est vide, et par terre, juste en dessous, il y a des fleurs fraîches.
          </p>
          <p>
            Le garde fouille sous les choux, puis se tourne vers vous. Il tire une feuille de sa manche, la lit, regarde vos visages et vous laisse passer sans demander vos noms. Derrière lui, un homme en uniforme gris vous compte à voix basse.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="ville" />
        <p>
          La niche vide était celle de Talos, le fondateur de l’Empire, devenu un dieu pour son peuple. Après la dernière guerre, les Hauts-Elfes ont fait interdire son culte et descendre sa statue. Chaque nuit, une main inconnue remet des fleurs.
        </p>
        <p>
          La tour est bien plus vieille. Des elfes l’ont élevée du temps où les hommes étaient leurs esclaves. Alessia, une esclave, a soulevé les siens, pris la tour et fondé le premier empire. Dans les rues, on dit encore que le ciel tiendra tant qu’elle sera debout.
        </p>
        <p>
          L’homme en gris est <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, le secrétaire de la légate Serena, une générale de la Légion, l’armée de l’Empire. Il doit tout consigner par écrit, et chaque chose qu’on lui dit devient un problème de rédaction.
        </p>
        <p>
          « Vous êtes bien ceux du navire ? Je ne vous ai rien demandé, vous ne m’avez pas répondu. » Il tend une enveloppe. « C’est une convocation, dans une heure, pour possession de reliques illégales. Il fallait bien que je mette un motif. »
        </p>
        <p>
          Si les joueurs lui demandent comment il est au courant, il regarde ses chaussures. « On ouvre le courrier des mages. J’ai demandé qu’on arrête, par écrit. On a ouvert ma demande. » S’ils ne se présentent pas, il vient les chercher à l’auberge avec deux gardes, et une deuxième convocation.
        </p>
        <p>
          Le garde leur remet aussi un mot de leur ami de l’acte II, l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> ou le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. La libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla</Pnj> l’a écrit si cet ami a été arrêté. « J’ai annoncé votre visite aux mages, et le palais a lu ma lettre. Je m’en veux. On va vous offrir des fortunes et vous mettre une plume dans la main. Voyez-les tous avant de signer. »
        </p>
        <Autrement titre="Si Celinne avait recopié le dossier d’Ammar">
          <p>
            Sa copie est jointe à la lettre, sauf si le Thalmor l’a saisie chez elle à l’acte II. Elle convainc aussi bien que l’original.
          </p>
        </Autrement>
        <p>
          Pendant ce temps, l’espionne aux gants fins choisit des pommes à l’étalage d’en face, sans en acheter une seule. Ne la décrivez que si un personnage se retourne.
        </p>
        <Choix
          titre="Une heure de liberté"
          options={[
            {
              quoi: 'Suivre Caeso tout de suite',
              suite: 'Cette confiance le touche, il n’en a pas l’habitude. Le groupe a +2 à son premier jet devant lui.'
            },
            {
              quoi: 'Cacher les plans et le reste',
              suite: 'Toute la ville recommande la même adresse : le Front de mer, le quartier des quais, où l’on loue des caves à la semaine à des propriétaires peu curieux.'
            },
            {
              quoi: 'Vérifier si on les suit',
              test: 'Perception DD 13',
              suite: 'Ils repèrent la femme aux gants fins. S’ils la sèment, elle ne fouillera pas leurs affaires. S’ils la filent à leur tour, ils la voient le soir devant le palais : un petit employé lui glisse une enveloppe et repart presque en courant.',
              rate: 'la rue leur paraît tranquille.'
            }
          ]}
        />
        <Autrement titre="S’ils attrapent l’employé ou la femme">
          <p>
            L’employé est Tullus. Si les personnages le traînent chez Caeso, jouez « Tullus avoue devant son ami ». La femme appartient à la délégation des Hauts-Elfes, et on la libère au bout d’une heure. Désormais repérée, elle renonce à la fouille.
          </p>
        </Autrement>
        <RuleBox title="La fouille de l’espionne" label="Pour le MJ">
          <p>
            Si elle n’a été ni semée ni attrapée, l’espionne visite leur cave ou leur chambre pendant la nuit entre les deux jours de visites. Elle recopie ses trouvailles et range tout. Un tour de garde, ou des plans gardés sous la chemise, suffisent à la faire repartir bredouille.
          </p>
          <p>
            Si elle met la main sur la tablette, le Thalmor connaît la route de Masser. Notez-le pour le scénario 14.
          </p>
        </RuleBox>

        <BookHeading>S’rifa réclame ce qu’on lui doit</BookHeading>
        <p>
          Jouez cette scène seulement si le groupe doit un service à <Pnj slug="srifa">S’rifa</Pnj>, la contrebandière de Fort Brisegrès, parce qu’elle lui a donné sa copie d’une carte à l’acte I. C’est une Khajiite, du peuple des hommes-chats, et elle dit « S’rifa » au lieu de « je ».
        </p>
        <p>
          Elle les attend au Front de mer. On y descend par un escalier, hors des remparts, jusqu’aux quais, aux caves à louer et à une gargote qui sent le poisson frit. S’rifa s’est installée sur une caisse et leur a gardé une place.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="quais" />
        <p>
          « Il y a une feuille, au palais, qui dit de remettre S’rifa en cage. S’rifa a payé un garde pour savoir où elle dort, cette feuille. Elle dort chez le monsieur en gris. Vous la trouvez, vous la brûlez, et vous ne devez plus rien à S’rifa. »
        </p>
        <p>
          Si on lui demande pourquoi elle n’y va pas elle-même, elle tend les deux poignets, serrés l’un contre l’autre. « S’rifa passe la porte du palais, et voilà. Vous, on vous invite. On vous offrira même à boire. »
        </p>
        <Autrement titre="Si le groupe ne passe pas par les quais">
          <p>
            S’rifa le retrouve le soir devant l’auberge. Une nouvelle visite au bureau de Caeso, le lendemain, ne coûte aucune case.
          </p>
        </Autrement>
        <Autrement titre="S’ils refusent de l’aider">
          <p>
            S’rifa se paie autrement. Une dame aux gants fins achète des renseignements sur le groupe, et S’rifa lui vend l’adresse de leur cachette sans deviner son métier. La fouille aura donc lieu, même si l’espionne avait été semée.
          </p>
        </Autrement>

        <BookHeading>Caeso ne sait pas quoi écrire</BookHeading>
        <p>
          Le palais entoure le pied de la Tour d’Or Blanc. Caeso reçoit au rez-de-chaussée, dans un bureau minuscule. Dans la pièce voisine, un greffier lève le nez de ses copies et leur dit bonjour. C’est Tullus, et les joueurs seront contents plus tard de l’avoir croisé.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="palais" />
        <p>
          Il interroge les personnages séparément. Jouez-le sans quitter la table : posez les questions à tour de rôle, un joueur différent à chaque fois, et interdisez aux autres de le corriger. D’où viennent ces objets ? Qui les a vus ? Qui vous suit ?
        </p>
        <p>
          La liste des prisonniers de Fort Brisegrès est ouverte sur son bureau. Leurs noms y figurent avec la mention « évadé », ou « mort dans l’incendie » si la sergente Dalia les avait déclarés morts au scénario 1. Il les a reconnus au premier coup d’œil.
        </p>
        <p>
          « La légate lit toutes mes notes. » Il trempe sa plume et la garde en l’air au-dessus de la page. « En face de vos noms, qu’est-ce que j’écris ? »
        </p>
        <p>
          Laissez les joueurs lui dicter la phrase, et notez-la. Serena la lira.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dicter la vérité',
              suite: 'Caeso écrit tout, puis leur rend cette confiance. Le soir, il passe à l’auberge leur avouer pourquoi il ne dort plus : quelqu’un vend au Thalmor les secrets de ces bureaux, et il n’a aucun nom.'
            },
            {
              quoi: 'Mentir tous ensemble',
              test: 'Discours DD 12, jet de groupe',
              suite: 'Caeso recopie leur version et les conduit chez la légate.',
              rate: 'leurs récits se contredisent. Caeso barre sa phrase et prévient Serena. Devenue méfiante, elle leur impose -2 à leur premier jet pour conclure un accord avec elle.'
            },
            {
              quoi: 'Voler la feuille de S’rifa',
              test: 'Vol à la tire DD 13',
              suite: 'La feuille passe dans une manche, et la dette disparaît avec elle dès qu’elle est brûlée. Si le groupe a dit la vérité, il suffit de la demander à Caeso.',
              rate: 'Caeso attrape la main du voleur et rougit pour lui. Il cède quand même la feuille si on lui parle de S’rifa, mais le groupe a -2 à son prochain jet devant lui.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="La légate et le conseiller se disputent">
        <p>
          Sous la tour, une pièce ronde et sans fenêtre abrite les cachets de cire de l’Empire. C’est la salle des Sceaux. De l’escalier, les personnages entendent déjà deux voix se disputer à leur sujet.
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj>, cinquante ans, les cheveux gris coupés court, est restée debout, en cuirasse. Le <Pnj slug="councilor-vicentius-daro">conseiller Vicentius Daro</Pnj>, un vieil homme rond aux joues roses, a pris la seule bonne chaise. Il a réclamé la confiscation des plans, et elle a obtenu qu’on attende le vote.
        </p>
        <p>« Vos poursuivants, demande Serena, ils sont à combien de jours ? »</p>
        <p>
          « Laissez-les s’asseoir, dit Daro. Moi, j’aimerais savoir à qui ils ont montré ces plans. Je déteste retrouver des copies au marché. »
        </p>
        <p>
          « Ce sont encore leurs plans, conseiller. » Elle se tourne vers le groupe. « Pour deux jours. Le troisième matin, le Conseil vote. Trouvez-vous un protecteur d’ici là, et il reculera. »
        </p>
        <p>
          Laissez les joueurs répondre. S’ils veulent plaider leur cause devant le Conseil, Serena les prévient que la séance est à huis clos et qu’on n’y entre qu’à l’invitation d’un conseiller. Elle regarde Daro. « Je vous inviterais volontiers, dit-il, mais vous parleriez. »
        </p>
        <p>
          Jusqu’ici, le palais connaissait l’existence d’un navire volant. Personne n’avait parlé de sa destination. Quand les joueurs prononcent le mot « Masser », ou quand Serena le trouve sur les plans, la dispute s’arrête net. Elle et Daro savaient que le Thalmor bâtit une machine énorme à Alinor, et ils découvrent qu’il vise aussi la lune.
        </p>
        <p>« Ils ont tué pour garder ce chemin secret, dit Serena. Vous partez quand ? »</p>
        <Autrement titre="Si le groupe montre la liste d’achats d’Ammar">
          <p>
            Le Thalmor y commande des articulations de laiton larges comme des roues de chariot, inutiles sur un navire. Il prépare donc aussi une machine. Daro reconnaît le papier d’Ammar et détourne les yeux. Dites-le aux joueurs.
          </p>
        </Autrement>

        <BookHeading>Il manque une pierre pour voler</BookHeading>
        <p>
          Serena demande comment un navire pareil quitte le sol. Donnez la réponse au joueur qui porte le journal, et laissez-le l’expliquer. Il faut deux cristaux d’éthérium.
        </p>
        <p>
          <strong>La clé</strong> est le petit, le fragment du groupe. Elle réveille une machine cachée sur Masser. Le journal n’en dit pas plus.
        </p>
        <p>
          <strong>Le cœur</strong> est le gros. Placé au centre du navire, il le fait voler. Le groupe n’en a pas, et personne ici n’en a jamais vu.
        </p>
        <p>
          « Les douaniers notent tout, dit Caeso du fond de la pièce. Je peux relire leurs registres. Tous, s’il le faut. » Il a déjà l’air fatigué.
        </p>
      </BookSection>

      <BookSection title="Deux jours pour rencontrer cinq personnes">
        <p>
          Au réveil, trois invitations attendent sous la porte de leur chambre, à l’auberge. Avec Serena et Daro, cela fait cinq rendez-vous. Présentez-les en une phrase chacun, puis demandez aux joueurs par qui ils commencent.
        </p>
        <ul>
          <li><strong>Serena</strong>, la légate, dans la cour des écuries du palais.</li>
          <li><strong>Daro</strong>, le conseiller, à l’étage du palais.</li>
          <li><strong>Calara Vorian</strong>, savante du Synode, une grande école de mages, à son atelier du quartier est.</li>
          <li><strong>Vedran Relas</strong>, envoyé de Morrowind, le pays des Elfes noirs, dans le quartier des délégations.</li>
          <li><strong>Une invitation anonyme</strong>, à la gargote du Front de mer. Elle vient de Silene Noct, une espionne ennemie du Thalmor, mais gardez son nom pour vous.</li>
        </ul>
        <RuleBox title="Comment se passent les visites" label="Règle">
          <p>
            <strong>Le temps.</strong> Dessinez quatre cases : deux matins, deux après-midi. Une visite en coche une. Le groupe peut se séparer pour en faire deux à la fois, mais il devra aussi se partager les preuves.
          </p>
          <p>
            <strong>Le jet.</strong> Si l’offre leur convient, un personnage conclut avec un jet de Discours DD 13. Il doit avoir trouvé, porté ou vécu la preuve qu’il présente, et on change de personnage à chaque visite.
          </p>
          <p>
            <strong>Le bonus.</strong> Chaque preuve ou service cité dans l’encadré donne +2, jusqu’à +4.
          </p>
          <p>
            <strong>Raté de moins de 5 points.</strong> L’accord est conclu avec une condition en plus : un surveillant sur le chantier, une date limite ou un service. Notez-la pour le scénario 10. En la refusant ce jour-là, le groupe perdra cette aide.
          </p>
          <p>
            <strong>Raté de 5 points ou plus.</strong> Pas de signature aujourd’hui. Le groupe peut revenir avec un meilleur argument, contre une autre case.
          </p>
          <p>
            <strong>La rupture.</strong> Chaque allié a une limite. La franchir met fin à l’accord.
          </p>
        </RuleBox>

        <BookHeading>Serena prête un fort dans les montagnes</BookHeading>
        <p>
          La légate resserre les sangles de ses chevaux en parlant, car sa patrouille part dans une heure. Son père défendait les remparts de cette ville réputée imprenable quand les Hauts-Elfes l’ont prise, pendant la Grande Guerre, il y a soixante ans. Elle est certaine qu’ils reviendront.
        </p>
        <p>
          « J’ai un fort vide dans les monts Jerall. Bons murs, plus de toit. Il est à vous contre un rapport par semaine. »
        </p>
        <p>
          « Et s’il ne se passe rien ? » finira par demander un joueur. « Vous l’écrivez. Sans nouvelles, j’envoie une patrouille compter les corps. »
        </p>
        <p>
          Si on lui demande pourquoi l’armée ne construit pas ce navire elle-même, elle montre le palais du menton. « Pour commander un clou, je signe trois papiers. Tout le monde les lit. »
        </p>
        <p>
          Elle leur donne enfin un avertissement. « Vedran Relas voudra une copie de votre journal. Il sera très poli. Si elle passe la frontière, je viendrai vous arrêter, et je le serai moins. »
        </p>
        <RuleBox title="L’accord avec Serena" label="Pour conclure">
          <p>
            <strong>Elle demande</strong> un rapport hebdomadaire, remis à Caeso.
          </p>
          <p>
            <strong>Elle offre</strong> le fort des monts Jerall, une escorte et un sauf-conduit valable dans tout l’Empire.
          </p>
          <p>
            <strong>Rupture :</strong> une copie des plans ou du journal quitte le pays.
          </p>
          <p>
            <strong>+2 pour</strong> une feuille d’Ammar, l’ordre signé V. S., la lettre de Daro, ou le hameau sauvé des pillards au scénario 5.
          </p>
        </RuleBox>
        <Choix
          titre="Ce que les joueurs peuvent lui apprendre"
          options={[
            {
              quoi: 'Raconter l’attaque de Fort Brisegrès',
              suite: 'On avait parlé à Serena d’un simple incendie, et le capitaine Varo est en prison pour avoir perdu son fort. Elle lâche la sangle et écoute jusqu’au bout. Le soir même, Varo est libre.'
            },
            {
              quoi: 'Montrer la lettre de Daro',
              suite: 'Elle la lit deux fois. « Il était assis à côté de moi, l’autre soir. Et il n’a rien dit. » Elle selle son cheval elle-même et part au galop. Sa colère vise Daro, et l’accord reste possible.'
            }
          ]}
        />

        <BookHeading>Daro propose de tout arranger en secret</BookHeading>
        <p>
          Le cabinet du conseiller donne sur les toits. Daro remplit les assiettes de poires avant toute discussion, et change de sujet tant que quelqu’un n’a pas goûté.
        </p>
        <p>
          « Elles viennent de chez ma sœur. Alors, ce vote. Je peux le faire annuler. J’ajoute de l’or, et un vieil arsenal contre le rempart nord. »
        </p>
        <p>
          Laissez les joueurs demander le prix, il attend la question. « La tablette. L’originale, dans mon coffre. Vous gardez une copie, naturellement. Et votre silence. Le jour où l’on racontera cette histoire au marché, je dirai que vous l’avez inventée, et on me croira. »
        </p>
        <p>
          Si on lui demande de quoi il a peur, il se lève et ferme la fenêtre. Enfant, à la fin de la Grande Guerre, il a vu la foule brûler un quartier, juste en bas. Il reconnaît encore l’odeur des poutres, certains soirs d’hiver, quand la ville allume ses cheminées.
        </p>
        <RuleBox title="L’accord avec Daro" label="Pour conclure">
          <p>
            <strong>Il demande</strong> la vraie tablette ou, à défaut, le vrai journal.
          </p>
          <p>
            <strong>Il offre</strong> l’annulation du vote, de l’or, l’accès aux archives du Conseil et l’arsenal.
          </p>
          <p>
            <strong>Rupture :</strong> l’affaire devient publique avant le décollage.
          </p>
          <p>
            <strong>+2 pour</strong> la tablette, sa lettre au capitaine Varo, ou le berger ramené vivant de l’Airain creux, la ruine du scénario 6. Il adore cette histoire et se la fait répéter.
          </p>
        </RuleBox>
        <Choix
          titre="Ce qui met Daro mal à l’aise"
          options={[
            {
              quoi: 'Lui montrer sa lettre en privé',
              suite: 'Il pose la main dessus et ne la retire plus. Contre cette lettre, il signe sans jet. Sous la menace, il signe aussi, avec une condition en plus. Si elle est lue un jour en place publique, l’accord est rompu.'
            },
            {
              quoi: 'Lui parler d’Ammar',
              suite: 'Il ne ment pas. « C’était un homme en prison ou une guerre. J’ai choisi la prison. Est-ce qu’il est vivant ? » L’histoire de l’incendie vient de lui. Il s’est aussi fait décrire les prisonniers du fort, et la feuille du garde, à la porte, sortait de son bureau.'
            },
            {
              quoi: 'Lui donner une fausse tablette',
              suite: 'Un vieux graveur du palais monte, gratte le métal avec l’ongle et secoue la tête. « Vous avez bien fait d’essayer, dit Daro. L’autre, maintenant. » Le groupe a -2 pour conclure avec lui.'
            }
          ]}
        />

        <BookHeading>Calara attend ce cristal depuis quarante ans</BookHeading>
        <p>
          La <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> ouvre avant qu’ils aient fini de frapper. C’est une Bretonne maigre, le bonnet de travers, les avant-bras constellés de brûlures. Elle étudie l’éthérium depuis quarante ans et n’en a jamais possédé qu’un grain.
        </p>
        <p>
          « Vous l’avez transporté dans quoi ? Dans un sac ? Un sac en toile ? Asseyez-vous là. Non, pas là, c’est mouillé. » Elle déplace le tabouret. « Un essai dans ma cuve. Un seul. Ensuite, je vous prête mes artificiers. »
        </p>
        <p>
          Ses artificiers sont des forgerons magiciens, les meilleurs ouvriers possibles pour ce navire. Ils viennent avec des pages entières de consignes de sécurité, obligatoires pour tout le chantier. Et le Collège des Murmures, l’école de mages rivale, doit en rester loin. « Ils nous volent nos travaux, et ils ne préviennent pas quand ça explose. »
        </p>
        <p>
          « Le cristal risque de casser ? » demandera un joueur prudent. « Le cristal ? Jamais. La cuve, oui. Mettez ces gants. »
        </p>
        <RuleBox title="L’accord avec Calara" label="Pour conclure">
          <p>
            <strong>Elle demande</strong> un essai immédiat sur le fragment, et le respect de ses consignes.
          </p>
          <p>
            <strong>Elle offre</strong> ses artificiers et une vieille tour sur le lac Rumare.
          </p>
          <p>
            <strong>Rupture :</strong> un membre du Collège des Murmures, comme Silene, approche de son atelier ou de ses ouvriers.
          </p>
          <p>
            <strong>+2 pour</strong> le fragment, ou les explications d’un personnage qui a compris les plans au scénario 6.
          </p>
        </RuleBox>

        <BookHeading>Le cristal se met à chanter</BookHeading>
        <p>
          L’essai fait partie de la visite. Calara dépose le fragment au fond d’une grande cuve de verre, entre des tiges de cuivre, devant deux lampes. Elle vérifie les gants de son jeune apprenti, puis les vérifie encore. Ses deux derniers élèves sont morts dans un accident. Elle n’en parle que si on l’interroge, en rangeant un outil déjà rangé.
        </p>
        <ALire>
          <p>
            Pendant un moment, il ne se passe rien. Puis le verre se met à vibrer, sur une note très basse que vous sentez jusque dans vos dents. La note monte. Sur les étagères, les outils tremblent avec elle, et une pince tombe par terre.
          </p>
          <p>
            L’apprenti se baisse pour la ramasser, puis recule en regardant le sol. Les deux lampes brûlent derrière la cuve, et vos ombres devraient s’allonger dans votre dos, vers la porte. Elles vont dans l’autre sens. Toutes les ombres de la pièce sont tournées vers la pierre.
          </p>
        </ALire>
        <Plan id="act-iii/the-weight-of-thrones" cle="atelier" />
        <p>
          Le verre va éclater, sauf si une voix tient exactement la note du cristal, par magie ou par sang-froid. Calara chante déjà, et sa voix faiblit. « Quelqu’un avec moi. Vite, s’il vous plaît ! »
        </p>
        <Choix
          options={[
            {
              quoi: 'Tenir la note avec elle',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Calara note toutes ses mesures et félicite le chanteur devant l’atelier entier. Elle est prête à négocier.',
              rate: 'la cuve éclate et chacun reçoit 1d6 dégâts. Calara ramasse le cristal en souriant, ravie de ses mesures, et négocie quand même.'
            },
            {
              quoi: 'Étouffer la note sans le dire',
              test: 'Altération ou Sang-froid DD 14',
              suite: 'Calara croit le cristal très faible, et négocie. Mais elle prévoira des protections trop légères pour le navire, et on s’en apercevra au dernier essai, au scénario 11.',
              rate: 'la cuve éclate et chacun reçoit 1d6 dégâts. Calara a mesuré la vraie force du cristal, et elle négocie.'
            },
            {
              quoi: 'Refuser l’essai',
              suite: 'Elle les raccompagne poliment. Sans essai, elle ne signe rien.'
            }
          ]}
        />
        <Autrement titre="Si le groupe n’a plus le fragment">
          <p>
            Calara sort son propre grain d’éthérium d’un coffret à double serrure, et la scène se déroule de la même façon.
          </p>
        </Autrement>

        <BookHeading>Silene cherche le traître du palais</BookHeading>
        <p>
          Au fond de la gargote, une petite marchande de poisson aux mains gercées a commandé pour tout le monde. <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> espionne pour le Collège des Murmures, l’école détestée de Calara, et ses propres chefs jurent qu’elle n’existe pas. Le plan du quartier se trouve dans la scène de S’rifa.
        </p>
        <p>
          « Mange, on nous regarde. Les visiteurs de la légate disparaissent, un par un. Le Thalmor a leurs noms avant qu’ils aient quitté la ville. » Elle sort un papier de sous son assiette. « Un faux rendez-vous. Il me faut une main pour le poser chez Caeso. Si le Thalmor y vient, c’est qu’on lit son courrier. »
        </p>
        <p>
          « Pourquoi ne pas prévenir Caeso ? » dira un joueur. « Et si c’est lui ? » Elle pique un morceau de poisson dans l’assiette voisine. « Autre chose. Mon nom, tu ne l’écris jamais. Une fois, on m’a remerciée par lettre. Le Thalmor l’a ouverte. J’ai eu le temps de filer. L’ami qui me logeait, non. »
        </p>
        <RuleBox title="L’accord avec Silene" label="Pour conclure">
          <p>
            <strong>Elle demande</strong> un complice pour déposer son faux rendez-vous sur le bureau de Caeso.
          </p>
          <p>
            <strong>Elle offre</strong> de faux papiers, des cachettes et une ancienne prison taillée dans la falaise, au-dessus du lac, humide et oubliée.
          </p>
          <p>
            <strong>Rupture :</strong> son nom apparaît par écrit, même dans un rapport à Serena.
          </p>
          <p>
            <strong>+2 pour</strong> une feuille d’Ammar, l’ordre signé V. S., ou l’aide apportée à Kesta Rook, la voleuse du scénario 5 forcée de servir le Thalmor. Le groupe doit l’avoir cachée ou retournée contre lui.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Poser le papier en cachette',
              suite: 'N’importe quelle excuse suffit, sans jet ni case. Pendant qu’une main glisse le papier dans une pile, Caeso leur sert un thé et demande s’ils sont bien logés. La suite se joue le soir même, dans « Le traître du palais ».'
            },
            {
              quoi: 'Mettre Caeso dans le secret',
              suite: 'Caeso pose le papier lui-même, bien en vue, et le piège marche aussi bien. Silene boude un peu, vexée qu’on ait décidé sans elle.'
            },
            {
              quoi: 'Refuser',
              suite: 'L’accord tombe à l’eau. Silene leur souhaite bonne chance, la bouche pleine.'
            }
          ]}
        />
        <Autrement titre="Si le groupe a déjà démasqué le traître">
          <p>
            Le piège devient inutile. Silene, piquée d’être arrivée deuxième, signe sans jet.
          </p>
        </Autrement>
        <Autrement titre="Si l’espionne du Thalmor connaît leur cachette">
          <p>
            Silene a entendu une dame aux gants fins poser des questions sur eux. Le premier jour, le groupe peut encore déménager avant la fouille, contre 1 case.
          </p>
        </Autrement>

        <BookHeading>Vedran a entendu parler d’un géant</BookHeading>
        <p>
          « Avant toute chose, dites-moi si vous me croyez fou. » <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, un grand Elfe noir à la joue brûlée, n’a même pas offert de siège. « À Rimmen, sur la frontière du sud, des soldats ont vu un bras de métal sortir de la brume. Plus haut qu’un clocher. À l’aube, ils ont cherché ses traces. L’herbe était droite. »
        </p>
        <p>
          On le lui a raconté hier, et depuis, il va à la fenêtre au passage de chaque charrette. Demandez aux joueurs ce qu’ils lui répondent. S’ils sortent la liste d’achats d’Ammar, il en suit les dessins du doigt. « Chez moi, on trouve ces pièces sur de vieilles machines dwemers, en plus petit. Ce sont des genoux et des coudes. »
        </p>
        <p>
          Il se rappelle alors les bonnes manières et offre du thé, sans quitter son manteau. Il vient d’un pays de volcans, et la capitale lui paraît glaciale. Il parle pour la maison Redoran, une des grandes familles de Morrowind. Les Dwemers vivaient sous les mêmes montagnes que ses ancêtres, et il réclame pour les siens une part de l’héritage : une copie du journal. « J’ai demandé deux fois à l’Empire. On m’a offert du vin. »
        </p>
        <RuleBox title="Si un joueur s’écrie que c’est le Numidium" label="Pour le MJ">
          <p>
            Il a raison, et Vedran y pense aussi. Il vérifie que la porte est fermée. « J’ai eu le même mot en tête. Si je l’écris à mes anciens et que je me trompe, je suis fini. Vous avez une preuve ? » Personne n’en a avant le scénario 10. Si aucun joueur ne trouve, Vedran garde son idée pour lui.
          </p>
        </RuleBox>
        <Autrement titre="Si le Thalmor a reçu les pièces dwemers du scénario 5">
          <p>
            La caisse ou le coffret perdus ce jour-là figurent sur une liste de livraisons copiée par ses passeurs. Vedran la pose devant le groupe et demande calmement à qui il a laissé tout cela.
          </p>
        </Autrement>
        <RuleBox title="L’accord avec Vedran" label="Pour conclure">
          <p>
            <strong>Il demande</strong> une copie intégrale du journal pour ses anciens. S’il échoue, il perd sa place, et il l’avoue à qui l’interroge.
          </p>
          <p>
            <strong>Il offre</strong> des spécialistes des Dwemers, des passeurs et un comptoir fortifié près de Cheydinhal, à l’est.
          </p>
          <p>
            <strong>Rupture :</strong> une page manque. Les anciens comptent tout.
          </p>
          <p>
            <strong>+2 pour</strong> le vrai journal, ouvert sur la table.
          </p>
        </RuleBox>
        <Choix
          options={[
            {
              quoi: 'Donner la copie complète',
              suite: 'Il la prend à deux mains et remercie chacun par son nom. Mais Serena interdit la sortie du journal, et ses douaniers fouillent les bagages. Sans son accord, elle l’apprendra.'
            },
            {
              quoi: 'Enlever quelques pages sans le dire',
              test: 'Savoir (Dwemers) ou Illusion DD 15',
              suite: 'Il signe sans rien remarquer. Il découvrira la tromperie au scénario 10.',
              rate: 'il tourne les pages, s’arrête et réclame la suite. L’accord est perdu, sauf si le groupe avoue ses raisons.'
            }
          ]}
        />

        <BookHeading>Quand deux alliés ne se supportent pas</BookHeading>
        <p>
          Serena et Vedran veulent le contraire l’un de l’autre, Calara et Silene aussi. Les joueurs s’en rendront compte tout seuls. Ils peuvent renoncer à l’un des deux, ou tenter de garder tout le monde.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui aux deux et se taire',
              suite: 'Les deux accords tiennent jusqu’à la découverte du mensonge. Les dates sont dans la liste à la fin du chapitre.'
            },
            {
              quoi: 'Réunir les deux rivaux',
              test: 'Discours DD 13',
              prix: '1 case',
              suite: 'Jouez la dispute, puis demandez aux joueurs leur compromis. Vedran pourrait lire le journal sur le chantier, sous les yeux de Caeso. Silene pourrait surveiller les environs, loin des ouvriers de Calara. Ce jet remplace les deux autres, avec +2 pour une preuve utile à l’un des rivaux. S’il réussit, tous deux signent.',
              rate: 'les rivaux claquent la porte. Une signature déjà donnée reste valable, l’autre est perdue.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le traître du palais">
        <p>
          Cette enquête est facultative. Elle commence quand Caeso ou Silene en ont parlé, et trois pistes mènent à Tullus. Une seule suffit.
        </p>
        <p>
          <strong>Le faux rendez-vous.</strong> Le soir même, trois brutes payées par le Thalmor attendent au bout d’un quai. Le traître a donc lu le papier. « Mon bureau ferme à clé, dit Caeso. Il n’y a que moi qui ai la clé. Moi et… » Il ne finit pas sa phrase. Laissez les joueurs la finir. Caeso soupçonnait son ami sans vouloir y croire.
        </p>
        <Autrement titre="Si les joueurs veulent attraper ces trois hommes">
          <p>
            Chaque brute a 8 de Santé, 11 de Garde, 11 d’Attaque et inflige 1d6 dégâts. Au premier homme à terre, les autres détalent. Un prisonnier raconte qu’un monsieur très correct lui a tout donné par écrit, sans une faute.
          </p>
        </Autrement>
        <p>
          <strong>La femme aux gants fins.</strong> Si le groupe l’a filée le premier soir, il reconnaît le greffier du bureau voisin : c’est l’employé à l’enveloppe.
        </p>
        <p>
          <strong>Les écritures.</strong> Caeso conserve des messages volés au Thalmor. Comparés aux papiers du palais, contre 1 case de travail, ils désignent la main de Tullus.
        </p>

        <BookHeading>Tullus avoue devant son ami</BookHeading>
        <p>
          Caeso déjeune avec Tullus toutes les semaines. Il sait que son petit garçon a les poumons malades. Il ignorait le prix des remèdes. Quand il entre avec le groupe, les papiers à la main, Tullus repousse son encrier et s’assoit.
        </p>
        <p>« C’étaient juste des noms. On ne m’a jamais rien demandé d’autre. »</p>
        <p>« Qui ça, on ? » demande Caeso.</p>
        <p>
          « Un homme d’ici, très correct. Ou une dame avec des gants. Lui, il me rendait mes feuilles avec les fautes corrigées. Je me disais qu’un homme aussi soigneux ne pouvait pas être méchant. »
        </p>
        <p>
          Il ignore les conséquences. Cet été, il a vendu le nom d’Ammar, puis l’ordre de l’envoyer à Fort Brisegrès, et le Thalmor a su quel fort attaquer. Faites-lui énumérer ses ventes, avec ce fort au milieu des autres, et laissez les joueurs réagir. Eux seuls peuvent lui raconter cette nuit-là. S’ils le font, il regarde Caeso, puis la porte.
        </p>
        <p>
          « Toute la garnison ? » Il cherche ses mots un moment. « Et mon petit, si vous m’emmenez ? Il ne sait pas préparer ses remèdes. »
        </p>
        <Choix
          titre="Que faire de Tullus"
          options={[
            {
              quoi: 'Le livrer à Serena',
              suite: 'Le groupe a +2 pour conclure avec elle. Tullus reste en cellule jusqu’à la fin de la campagne, et son fils se retrouve seul.'
            },
            {
              quoi: 'Lui faire vendre de faux noms',
              suite: 'Il accepte aussitôt, contre la protection de son fils et le prix des remèdes. Grâce à lui, au scénario 11, l’espion Vaelor enverra des soldats au mauvais endroit.'
            }
          ]}
        />
        <p>
          Notez mot pour mot toute promesse concernant l’enfant, car il reparaît à la fin de la campagne.
        </p>
        <RuleBox title="Le correcteur de fautes" label="Pour le MJ">
          <p>
            L’acheteur, Lucan Meroval, est un complice de Vaelor, déjà loin de la ville. Il se fera embaucher sur le chantier des personnages pour saboter le navire. Insistez un peu sur sa manie des corrections, car elle peut le trahir au scénario 11.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Choisir un allié avant le vote">
        <p>
          La veille du vote, les quatre cases sont pleines et le groupe est à l’auberge. Relisez à voix haute toutes ses promesses, puis laissez les joueurs débattre. Parmi les signataires, ils désignent un allié principal, dont le bâtiment abritera le chantier. Les autres accords restent valables.
        </p>
        <Autrement titre="S’ils choisissent Serena ou Daro sans être allés les voir">
          <p>
            Caeso transmet leur demande pendant la nuit. Le jet de Discours DD 13 se fait sans bonus. S’il est raté de 5 points ou plus, il leur faut un autre signataire ou, faute de mieux, le cas suivant.
          </p>
        </Autrement>
        <Autrement titre="S’ils refusent tout le monde ou s’ils n’ont aucun accord">
          <p>
            Faites-leur nommer leur préféré parmi les cinq. En pleine nuit, il frappe à leur porte : la confiscation sera votée à l’aube. Il les emmène par le Front de mer, avec leurs affaires, jusqu’à une vieille mine à moitié inondée, à une journée de marche. Elle deviendra leur chantier.
          </p>
          <p>
            Cet allié secret agit dans le dos de son propre camp et n’exige rien. Il n’apporte pas non plus l’avantage prévu pour lui dans la liste finale. La Légion a ordre d’arrêter les personnages, et ses patrouilles, peu pressées, regardent souvent ailleurs. Faute de bons outils, notez une avarie, un défaut du navire utile au scénario 11.
          </p>
        </Autrement>

        <BookHeading>Le Conseil renonce à voter</BookHeading>
        <p>
          Avec un allié, le vote n’a pas lieu. Daro le fait annuler, et personne n’ose demander pourquoi. Pour Serena, Calara ou Vedran, le Conseil le reporte, de peur de fâcher l’armée, les mages ou Morrowind. Avec Silene, les papiers ont disparu, et vingt conseillers en robe les cherchent à quatre pattes sous les tables.
        </p>
      </BookSection>

      <BookSection title="Le navire oublié du lac Rumare">
        <p>
          Ce matin-là, Caeso entraîne le groupe vers un hangar militaire, au bord du lac. Il marche vite, il a un registre sous le bras, et pour une fois, il ne note rien.
        </p>
        <p>
          « C’est rangé sous “ferraille dwemer, divers”. Depuis deux cents ans. On paie quelqu’un pour changer la bâche. » Il tire dessus. Une longue coque de métal apparaît, trouée, couverte de vase sèche.
        </p>
        <p>
          Demandez aux joueurs de sortir leurs plans et de les comparer. La même courbe, les mêmes rivets, le même creux au milieu, assez large pour y placer une pierre. Les artificiers devront le confirmer, mais la moitié du navire est peut-être déjà là.
        </p>
        <p>
          Caeso ouvre alors son registre. « Pour la pierre, la douane d’Anvil a saisi une caisse, le mois dernier. Une pierre bleue, grosse comme une tête. Les clous du bureau vibraient, alors le douanier l’a enfermée dans l’entrepôt numéro 7. »
        </p>
        <p>
          Laissez-les se réjouir, puis donnez la mauvaise nouvelle. La caisse appartient au Thalmor, et Tullus lui a vendu cette page la semaine dernière. L’ennemi sait donc où chercher, et Anvil est à huit jours de route. Caeso a écrit au capitaine du port de garder la caisse et de n’ouvrir que sur un ordre de la légate, apporté par lui en personne.
        </p>
        <p>
          Voilà pourquoi un faux de Silene ne suffira pas. Le sauf-conduit de Serena non plus, car il ne mentionne pas la caisse, et la légate est partie à l’aube inspecter les forts de l’ouest. Caeso ira la rattraper dès qu’il aura installé le groupe au chantier, puis il le rejoindra à Anvil.
        </p>
        <Autrement titre="Si le groupe n’a pas démasqué Tullus">
          <p>
            La page a traîné plusieurs jours dans les bureaux, et Caeso craint qu’elle ait été copiée pour le Thalmor.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe a refusé tout le monde">
          <p>
            Leur allié secret apporte ces nouvelles à la mine, avec un dessin de la coque. Caeso n’a plus le droit de leur parler, et personne ne demande d’ordre à Serena pour eux.
          </p>
        </Autrement>

        <BookHeading>Vaelor s’inquiète de leur sommeil</BookHeading>
        <p>
          Pour leur dernière nuit à l’auberge, demandez qui prend quel lit et qui ferme à clé. Malgré leurs précautions, une enveloppe attend sur un oreiller. Un groupe en fuite vers la mine la trouve en ramassant ses affaires.
        </p>
        <p>
          « La serrure de votre chambre ferme mal, vous devriez en parler à l’aubergiste. Prévenez-moi du jour de votre départ. Les routes sont mauvaises en cette saison, et je m’inquiéterais. Vaelor. »
        </p>
        <p>
          Il espère les voir courir tout droit à leur chantier, avec ses hommes derrière eux. Demandez aux joueurs comment ils quittent la ville. Toute ruse fonctionne, et ils en voient l’effet : du haut du pont, ils regardent un cavalier suivre très sérieusement la mauvaise charrette. S’ils n’ont rien prévu, ce cavalier est derrière eux, à cent pas, et ils doivent improviser avec la foule et les étalages du pont.
        </p>
        <Autrement titre="Si l’espion Vaelor est mort à l’acte II">
          <p>
            Son remplaçant a repris son nom, et ses bonnes manières.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Première nuit au bastion">
        <p>
          Sur la route d’Anvil, le groupe dépose une copie des plans au chantier prêté par son allié. Toute la suite de la campagne l’appelle « le bastion ». Ne comptez pas les jours de trajet.
        </p>
        <ALire>
          <p>
            Le chariot s’arrête à la tombée de la nuit devant un grand portail de bois. Il résiste, puis cède d’un coup sous vos épaules. Derrière, il y a une cour vide, de l’herbe entre les planches, des volets fermés. Une seule fenêtre est allumée, celle de la cuisine, et quelqu’un a rentré du bois sec.
          </p>
          <p>
            Au fond de la grande salle, un escalier descend sous la terre. En bas, la lumière de votre lampe se perd avant d’atteindre le mur d’en face. De l’eau goutte quelque part, et l’écho met longtemps à revenir. Un navire entier tiendrait ici.
          </p>
        </ALire>
        <p>
          Cette cave sous la cour s’appelle la cale sèche. Le jour du départ, on ouvrira le plancher de la cour, et le navire s’envolera par là. Utilisez le même plan pour tous les alliés.
        </p>
        <Plan id="act-iii/the-weight-of-thrones" cle="bastion" />
        <Autrement titre="Si leur bastion est l’arsenal ou la mine">
          <p>
            À l’arsenal de Daro, en pleine ville, le rempart remplace la falaise. À la mine, la plus grande galerie sert de cale, une fois vidée de son eau.
          </p>
        </Autrement>
        <p>
          Depuis le début de la campagne, les personnages ont dormi en prison, dans des auberges et au bord des routes. Cette fois, la maison est à eux. Demandez aux joueurs de la baptiser, puis d’inventer chacun un détail, une odeur dans la cuisine ou une marche trop haute. Notez tout, ils y vivront pendant l’acte III.
        </p>
        <p>
          Leur allié principal, ou Caeso pour Serena et Daro, les attend devant le feu de la cuisine. Il leur remet un laissez-passer pour Anvil : le sauf-conduit de Serena, un ordre scellé de Daro, une réquisition de Calara, une plainte de Vedran au nom de Morrowind, ou un très beau faux de Silene. Notez lequel, on le leur demandera là-bas. Un groupe sans allié officiel n’en a aucun et voyagera sous un faux nom.
        </p>
        <p>
          « On s’occupe du toit, dit l’hôte en tendant ses mains au feu. Vous, rapportez la pierre. Sans elle, on aura le plus beau bateau du monde au fond d’un trou, et c’est moi qui devrai l’expliquer. »
        </p>
        <p>
          Prévenez les joueurs qu’ils passeront quelques jours à Anvil, à surveiller l’entrepôt en attendant l’ordre de Serena. Arrêtez la partie sur leur dernière conversation devant le feu. Gardez pour vous que la flotte des Hauts-Elfes a pris la mer et vogue elle aussi vers Anvil.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée ce soir. Recopiez toutes les promesses du groupe et leurs conditions, car elles comptent jusqu’au scénario 15.
        </p>
        <p>
          Cochez ensuite les lignes vraies à votre table. L’« horloge » est un cercle de cases expliqué au scénario 10. Elle mesure l’approche de l’armée ennemie, et chaque case cochée rapproche le danger.
        </p>
        <Bilan
          lignes={[
            { fait: 'Serena est leur alliée.', change: 'Elle attend un rapport par semaine. Sa signature donnera +2 pour convaincre Hestor Valens, le gardien d’un dépôt de la Légion.', quand: 'Scénarios 10 et 11' },
            { fait: 'Daro est leur allié.', change: 'Il garde la vraie tablette ou le vrai journal, et le groupe travaille sur une copie. Les archives du Conseil donneront +2 pour vérifier la route de Masser.', quand: 'Scénario 10' },
            { fait: 'Calara est leur alliée.', change: 'Ses mages relisent les signes gravés sur la coque : +2 au troisième jet pour trouver le saboteur. Elle s’en va si un mage du Collège des Murmures approche de ses ouvriers.', quand: 'Scénario 11' },
            { fait: 'Silene est leur alliée.', change: 'Elle leur a décrit les hommes de Vaelor : +2 pour les repérer sur la route du retour, tant que son nom n’est écrit nulle part.', quand: 'Scénario 10' },
            { fait: 'Vedran est leur allié.', change: 'Ses passeurs donneront +2 pour transporter les plaques de verre du navire. Si l’accord tient encore au départ, il embarque pour la lune.', quand: 'Scénarios 11 à 13' },
            { fait: 'Vedran a reçu une copie incomplète.', change: 'Il réclame les pages manquantes devant tout le monde.', quand: 'Scénario 10' },
            { fait: 'Vedran a sa copie et Serena n’a pas donné son accord.', change: 'Les douaniers trouvent la copie. Serena n’est plus leur alliée et arrive à Anvil avec un ordre d’arrestation.', quand: 'Scénario 9' },
            { fait: 'Le groupe a au moins deux alliés.', change: 'Des rivaux devront s’asseoir à la même table. Si deux accords tiennent encore au début du scénario 11, effacez une case de l’horloge.', quand: 'Scénarios 10 et 11' },
            { fait: 'Le groupe a rompu l’accord avec son allié principal.', change: 'Il garde le bastion et perd les ouvriers de cet allié. Cochez une case de l’horloge, une seule par allié perdu.', quand: 'Début du scénario 11' },
            { fait: 'Le groupe a refusé tout le monde.', change: 'La Légion le recherche, et Serena a un ordre d’arrestation. L’entrepôt d’Anvil lui reste fermé, et le navire partira avec une avarie. Un allié secret l’aide.', quand: 'Scénarios 9 à 11' },
            { fait: 'L’espionne aux gants fins a recopié la tablette.', change: 'Vaelion Sul connaît la route de Masser. Pendant l’affrontement final, il agira le premier.', quand: 'Scénario 14' },
            { fait: 'Le groupe a étouffé la note pendant l’essai de Calara.', change: 'Les protections du navire sont trop légères. Le jet du dernier essai passe à DD 16, et Calara comprend pourquoi.', quand: 'Scénario 11' },
            { fait: 'Tullus vend de faux noms pour le groupe.', change: 'Pendant le voyage au Marais noir, Vaelor enverra une partie de ses soldats au mauvais endroit.', quand: 'Scénario 11' },
            { fait: 'Le groupe a promis de s’occuper du fils de Tullus.', change: 'L’enfant a besoin de ses remèdes et d’un tuteur. Demandez de temps en temps aux joueurs qui s’en charge.', quand: 'Scénario 15' },
            { fait: 'La feuille de S’rifa a été brûlée.', change: 'Les soldats ne la recherchent plus, et la dette est réglée. Elle l’est aussi si le groupe a refusé, puisque S’rifa s’est payée autrement.' },
            { fait: 'Serena connaît la vérité sur Fort Brisegrès.', change: 'Le capitaine Varo est libre, et la légate sait que le Conseil lui a menti.' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
