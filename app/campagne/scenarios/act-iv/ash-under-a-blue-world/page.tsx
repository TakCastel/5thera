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

export const metadata: Metadata = { title: 'Premiers pas sur la lune rouge' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="L’essentiel">
        <p>
          Vos joueurs vont marcher sur la lune. Leur navire volant vient de se poser sur Masser, la grande lune rouge de Tamriel, dans un silence complet. Il y a des siècles, l’Empire y envoyait ses propres explorateurs, puis un jour les navires ont cessé de rentrer.
        </p>
        <p>
          Quelque part sous la cendre dort le Pylône d’Aetherius, une machine plus vieille que tous les royaumes. Le groupe doit la réveiller avant demain, car elle seule peut arrêter le Numidium, le géant de métal que les Hauts-Elfes ont lancé contre la capitale de l’Empire. On y descend par un puits, et ce puits s’ouvre au fond d’un observatoire abandonné.
        </p>
        <p>
          Dans l’observatoire, une vieille pilote recoud des hamacs d’enfants en attendant le retour de son navire. Elle s’appelle Jazhira, et elle est morte depuis des siècles. Elle connaît le prix de la machine, et après l’avoir écoutée, vos joueurs vont se demander lequel d’entre eux restera sur la lune.
        </p>
        <p>
          Masser n’a pas d’air. Une lanterne magique permet au groupe de respirer, mais elle se vide à chaque salle visitée, et les joueurs devront choisir leur chemin. Une fois le puits ouvert, leur ennemi est déjà en vue dans le ciel. Ils pourront descendre aussitôt, fatigués et blessés, ou dormir quelques heures et l’avoir sur les talons.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <BookHeading>Un village sous la cendre</BookHeading>
        <p>
          Personne ne sait plus quels mages ont bâti le Pylône et l’observatoire. Des milliers d’années après eux, une quarantaine de personnes s’y sont installées avec leurs enfants. Il y avait des Mananautes, les explorateurs du ciel de l’Empire, et des Khajiits, le peuple des hommes-chats. La forme des deux lunes, la nuit d’une naissance, décide si l’enfant deviendra un chat de maison, un homme-chat ou un tigre de combat, et tous les Khajiits les prient. Vivre sur Masser, pour eux, c’était habiter chez leurs dieux.
        </p>
        <p>
          Le Pylône leur donnait de l’air, à condition que quelqu’un reste assis dans un siège de pierre, à son pied. Un jour, la moitié du village est partie chercher du grain à bord de son vieux navire, en emportant le cristal bleu indispensable aux relais. Sans lui, la machine s’endort dès qu’on se lève, et on ne la réveille plus. Jazhira, la pilote, s’y est assise pour deux mois. Le navire n’est jamais revenu, et elle y a passé le reste de sa vie. Son fantôme attend toujours, sans avoir vraiment compris qu’elle est morte. Elle racontera elle-même les détails aux joueurs, dans le dortoir.
        </p>

        <BookHeading>L’archimage arrive ce soir</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage haut-elfe, est le grand ennemi de la campagne. Il a fait reconstruire le Numidium, et il veut maintenant se servir du Pylône pour donner au monde une autre histoire, sans Empire. Pour réveiller la machine, il lui faut un cristal bleu comme celui du village. Les personnages en transportent un depuis le scénario 6, trouvé dans la ruine de l’Airain creux, et toute la campagne l’appelle « le fragment ». Vaelion vient le leur prendre.
        </p>
        <p>
          Son navire a décollé quelques heures après celui du groupe. Il le porte par sa seule magie, sans cristal, et cette lenteur laisse aux personnages une dizaine d’heures. Il se posera ce soir, et les joueurs le rencontreront au scénario 14.
        </p>
        <RuleBox title="Qu’est-ce qui vient des jeux" label="Invention de campagne">
          <p>
            Les Mananautes viennent des jeux Elder Scrolls, comme le lien entre les Khajiits et les lunes. L’observatoire, son village et Jazhira sont inventés.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de commencer la séance">
        <p>
          La séance commence le matin, à bord de l’Espoir de Cyrodiil, le navire du groupe. Reprenez vos notes et regardez sa Coque, le chiffre de sa solidité depuis le scénario 11. Avec 2 points ou plus, il pourra rentrer à la maison. Avec 0 ou 1, il gît sur le flanc et il faudra le réparer. Annoncez-le aux joueurs, car c’est leur seul moyen de retour.
        </p>
        <p>
          Demandez ensuite qui porte le fragment. Il voyage dans un coffret de plomb, et la proximité du Pylône le fait vibrer. Un joueur prudent voudra peut-être le cacher à bord. Un allié lui répond alors que la machine ne se réveillera pas sans lui. L’autre cristal, la grosse pierre d’Anvil, fait voler le navire et n’entre pas dans la machine. L’encoche a la taille d’un pouce, et la pierre exploserait si on la taillait.
        </p>
      </BookSection>

      <BookSection title="Les premiers pas dehors">
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, le vieux savant à l’origine du voyage, rêve de cet instant depuis vingt ans, et il sort le premier. S’il est mort au scénario 11, donnez son rôle à Aude, une jeune mage du bord, pendant toute la séance.
        </p>
        <ALire>
          <p>
            La passerelle touche le sol sans un bruit. Irius vous passe devant, descend trois marches en courant et saute. Il monte, il monte encore, bien plus haut que le navire, en agitant les bras. Puis il redescend avec une lenteur de plume et se pose de travers dans la cendre rouge. « Aïe, dit-il. C’est merveilleux. »
          </p>
          <p>
            Autour de lui, la plaine s’étend jusqu’à une longue crête de roche, sous un ciel noir plein d’étoiles. Et derrière le navire, il y a Nirn, votre monde, énorme et bleu, avec des nuages enroulés sur la mer. D’ici, un pouce suffirait à cacher tout l’Empire.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dehors" />
        <p>
          Demandez à chaque joueur le premier geste de son personnage, maintenant qu’il ne pèse presque plus rien, et laissez-les s’amuser.
        </p>
        <RuleBox title="Sauter sur la lune" label="Règle">
          <p>
            Un personnage saute trois fois plus haut que chez lui et retombe en douceur, sans jet.
          </p>
          <p>
            Un saut risqué demande un jet d’Athlétisme DD 13. En cas d’échec, le personnage part trop loin et quitte la bulle d’air de la lanterne. Il perd 1d6 de Santé, sauf si une corde le retient.
          </p>
        </RuleBox>
        <p>
          Irius s’est foulé la cheville. On l’installe sur un tabouret à l’entrée du navire, avec les trois jeunes mages du bord, Aude, Corvus et Tibère, et il vérifie trois fois chaque sangle. « Regardez bien, d’accord ? Tout. Même les cailloux. Vous me raconterez les cailloux. »
        </p>
        <p>
          Si un joueur propose de le porter, il se tourne vers la lanterne, compte les gens à voix basse et secoue la tête. « Non. Je respire beaucoup, quand je suis content. »
        </p>

        <BookHeading>Qui part avec le groupe</BookHeading>
        <p>
          Quatre alliés demandent à venir, s’ils sont du voyage et encore en vie.
        </p>
        <p>
          <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong>, la magistère, étudie les cristaux bleus depuis quarante ans. Elle surveille le coffret et corrige son porteur. « Plus droit. Merci. »
        </p>
        <p>
          <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong>, l’artisan du navire, a très peur de sortir, et ses bottes sont déjà lacées. Il s’attend à une catastrophe et préfère être sur place pour la réparer.
        </p>
        <p>
          <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong>, une espionne de l’Empire, juge la machine trop dangereuse. Elle vient empêcher qui que ce soit d’en copier les plans, et d’abord Calara.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong>, l’envoyé d’une grande famille d’Elfes noirs, est un homme très digne. Il a promis à sa fille de marcher sur la lune au nom de leur peuple.
        </p>
        <p>
          Chaque allié présent aidera le groupe une fois au scénario 14, pendant la bataille contre Vaelion. Mais quatre personnes de plus vident la lanterne plus vite. Expliquez aux joueurs la règle de l’air, puis demandez-leur qui ils emmènent.
        </p>
        <RuleBox title="Combien d’air il reste dans la lanterne" label="Règle">
          <p>
            La lanterne crée une bulle d’air de dix pas autour de son porteur. Dessinez 6 cases sur une feuille, au milieu de la table. Une case vaut un cran d’air, et vous la barrez quand le groupe le dépense. Annoncez toujours le prix d’une action avant que les joueurs décident.
          </p>
          <p>
            <strong>Au départ,</strong> barrez 1 cran pour chacun de ces cas :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>les quatre alliés sont du voyage ;</li>
            <li>le navire s’est posé loin du cratère au scénario 12, et la marche est plus longue ;</li>
            <li>le groupe n’a rapporté aucune plaque de verre enchanté au scénario 11. On a monté la lanterne avec des vitres de serre, et elle fuit.</li>
          </ul>
          <p>
            <strong>À la fin de chaque scène,</strong> barrez 1 cran. Cinq scènes comptent : la marche dehors, la porte enterrée et son couloir, la grande salle, le dortoir et la serre.
          </p>
          <p>
            <strong>Quand la lanterne est vide,</strong> chaque personnage perd 1d6 de Santé à la fin de chaque scène.
          </p>
          <p>
            <strong>Un retour au navire,</strong> possible une seule fois, remplit la lanterne. Le trajet prend des heures, et le groupe perd son avance sur Vaelion. Il peut en profiter pour dormir, mais il ne dormira pas une seconde fois avant le scénario 14.
          </p>
        </RuleBox>
        <Autrement titre="Si tout le groupe s’effondre">
          <p>
            L’équipage garde une deuxième lanterne à bord et part à leur secours. Les personnages se réveillent dans le navire avec une Blessure chacun, toute leur Santé, toute leur Magie et une lanterne pleine. Pendant leur sommeil, Vaelion a rattrapé son retard.
          </p>
        </Autrement>

        <BookHeading>Des traces de pas dans la cendre</BookHeading>
        <p>
          D’après Irius, l’entrée de l’observatoire se trouve du côté de la crête. En chemin, un personnage tombe sur des empreintes très anciennes, intactes, car aucun vent ne souffle ici. Des enfants ont joué ici à sauter le plus loin possible, à côté des grandes traces immobiles d’un adulte chargé de la lanterne. Un joueur voudra peut-être battre leur record. Faites-lui lancer un dé pour le plaisir.
        </p>
        <p>
          Les pas repartent ensuite vers la crête et grimpent jusqu’au sommet. Les villageois y montaient chaque jour regarder le ciel, dans l’espoir de voir revenir leur navire. De là-haut, le groupe verra aussi toute la plaine, et il a donc une bonne raison de les suivre.
        </p>

        <BookHeading>Vedran s’envole au-dessus du cratère</BookHeading>
        <p>
          De l’autre côté du sommet, le sol tombe à pic dans un cratère immense. Vedran a fait toute la montée d’un pas de cérémonie, sans un seul bond. Sur la dernière pierre, son pied glisse. Un compagnon lui tend la main, et il la repousse. « Je vous remercie, je sais encore… »
        </p>
        <p>
          Ce petit geste le fait décoller. Il part à reculons au-dessus du vide, sans aucune prise, et la bulle d’air s’arrête à dix pas. Vedran le sait. Il n’appelle pas à l’aide, il regarde les personnages. Demandez aux joueurs leur réaction immédiate.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui lancer une corde',
              test: 'Athlétisme ou Survie DD 13',
              suite: 'La corde s’enroule à son poignet et le groupe le ramène, vexé et vivant.',
              rate: 'la corde passe à côté. Vedran s’accroche à un rocher, hors de la bulle d’air. Un personnage peut aller le chercher, au prix de 1d6 de Santé. Si personne n’y va, il finit par lâcher.'
            },
            {
              quoi: 'Sauter derrière lui avec la lanterne',
              prix: '2 crans',
              suite: 'Le sauvetage réussit sans jet. Au bord du vide, les autres retiennent leur souffle jusqu’au retour de la lumière.'
            },
            {
              quoi: 'Le laisser partir',
              suite: 'Vedran retire sa chevalière, la bague aux armes de sa famille, et la jette de toutes ses forces vers le groupe. « Pour ma fille ! » Quelqu’un l’attrape. Quand les personnages relèvent la tête, Vedran n’est plus qu’un point au-dessus du cratère.'
            }
          ]}
        />
        <p>
          Si le groupe refuse de grimper, faites le jet pour trouver la porte depuis la plaine, puis Vedran demande une minute au sommet pour voir le cratère. Si on la lui refuse aussi, sautez cette scène : il n’est ni sauvé ni perdu.
        </p>
        <p>
          Si le groupe s’était encordé, il le ramène sans jet, et le sauvetage compte aussi.
        </p>
        <p>
          Vedran sauvé s’assoit et regarde ses mains trembler. Il dira merci plus tard, à voix basse, à son voisin de marche. Notez-le, car il estime désormais devoir la vie aux personnages. Au scénario 15, si on le lui demande, il acceptera de s’asseoir dans le siège de la machine à leur place.
        </p>
        <Autrement titre="Si Vedran n’est pas là">
          <p>
            Helvion glisse à sa place. Sans secours, il lance au groupe son carnet de réparations.
          </p>
          <p>
            En l’absence de Helvion, prenez Corvus, le plus jeune des mages. Il a supplié Irius de le laisser porter les cordes. Sans secours, il crie de prévenir sa mère.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une porte enterrée au pied de la crête">
        <p>
          Du sommet, on domine toute la plaine. Demandez un jet de Perception ou de Savoir (ciel et étoiles) DD 13. En cas de réussite, un personnage repère au pied de la crête une ligne parfaitement droite, trop nette pour de la roche. En cas d’échec, il faut redescendre et fouiller les éboulis, et la porte apparaît au bout de 1 cran d’air.
        </p>
        <p>
          La ligne est le linteau d’une porte de pierre, presque entièrement ensevelie. Les deux lunes y sont gravées, et à l’approche du fragment une faible lueur s’allume au fond des traits. Les joueurs comprendront vite que leur cristal peut servir de clé.
        </p>
        <Choix
          titre="Comment ouvrir la porte"
          options={[
            {
              quoi: 'Approcher le fragment',
              suite: 'Avertissez les joueurs : une telle lumière se verra de très loin. S’ils insistent, les deux lunes s’embrasent, la porte pivote et un rayon monte droit dans le ciel. Vaelion sait maintenant où se poser. Au scénario 14, ses gardes et lui agiront les premiers.'
            },
            {
              quoi: 'Dégager la porte à la main',
              prix: '1 cran',
              suite: 'Le groupe déblaie la cendre, puis un personnage suit du doigt les deux lunes, dans l’ordre de leur lever. La porte pivote sans lumière, et Vaelion ne remarque rien.'
            }
          ]}
        />

        <BookHeading>Deux morts montent la garde</BookHeading>
        <p>
          Un couloir de trois mètres de large s’enfonce sous la crête, dans le noir. Trois fosses le barrent sur toute sa largeur. Un petit bond suffit pour les franchir, sans jet, en rentrant la tête à cause du plafond.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="couloir" />
        <p>
          Deux silhouettes en armure font les cent pas entre la première fosse et la deuxième, devant une grosse chaîne scellée au mur. La lumière les atteint, et elles se tournent ensemble vers le groupe. Leurs casques vitrés sont vides.
        </p>
        <p>
          Dravi, le capitaine du navire disparu, avait demandé à ces deux hommes de lui ouvrir à son retour. La mort ne les a pas relevés de leur poste. Ils barrent le passage et réclament quelque chose dans une langue très ancienne, si bien que les personnages doivent les faire répéter. « Le mot de veille ? »
        </p>
        <p>
          Ils ne répondent à aucune question. En levant la lanterne, on peut lire sur leurs cuirasses une consigne à demi effacée : « Ne quitte ton poste qu’à la relève. » Le mot attendu est « Relève », et toute phrase annonçant la fin de leur garde convient aussi. Une erreur ne coûte rien, ils reposent leur question avec la même patience. Si vos joueurs sèchent, montrez-leur l’inscription et avancez.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire « Relève »',
              suite: 'Les deux gardes ôtent lentement leur casque et s’assoient côte à côte contre le mur, pour toujours. L’un des casques contient encore un peu d’air. Son nouveau propriétaire pourra s’en servir une fois, pour éviter une perte de Santé due au manque d’air.'
            },
            {
              quoi: 'Passer dans leur dos',
              test: 'Furtivité DD 14, puis Athlétisme DD 13',
              suite: 'Le groupe couvre la lanterne, attend le demi-tour des gardes et saute la fosse suivante dans le noir. Il passe si la moitié des joueurs réussissent leurs deux jets.',
              rate: 'les gardes reviennent et redemandent le mot.'
            },
            {
              quoi: 'Se battre',
              suite: 'Dès le premier coup, un garde tire la chaîne et donne l’alarme. Un grondement monte des profondeurs : dans le puits du Pylône, de grandes lames de pierre se sont mises à tourner contre les voleurs. Le groupe devra les traverser au scénario 14. Les gardes ne poursuivent pas les fuyards.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        titre="Si le groupe se bat contre les gardes"
        liste={[
          { nom: 'Garde mort du couloir', nombre: 'deux', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige 1d6 dégâts de plus. Il s’arrête au mot « Relève ».' }
        ]}
      />

      <BookSection title="La grande salle de l’observatoire">
        <p>
          Au bout du couloir, la lanterne éclaire une salle ronde de vingt mètres de large, coiffée d’une coupole. Un instrument colossal en occupe le centre, avec des cercles de laiton et de pierre emboîtés, et de longs bras immobiles au-dessus des têtes. Derrière la petite porte basse, à gauche, quelqu’un fredonne.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="salle" />
        <p>
          Cette porte est celle du dortoir de Jazhira. En face, à droite, une arche tapissée de cristaux brillants s’ouvre sur la serre. Des marches passent sous l’instrument et mènent à une porte de pierre ronde, l’entrée du puits. Montrez aux joueurs leurs crans restants, rappelez-leur le prix de chaque salle, 1 cran, et laissez-les discuter. Ils peuvent même aller droit au puits.
        </p>

        <BookHeading>Remettre l’instrument en marche</BookHeading>
        <p>
          Les villageois venaient ici voir Nirn, où vivaient leurs familles. L’instrument s’est arrêté à la mort de Jazhira, avec le Pylône. Il repart dès qu’on aligne ses bras sur les deux lunes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aligner les bras de l’instrument',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              suite: 'L’instrument s’allume, et vous lisez le texte ci-dessous. Les joueurs désignent aussi le personnage le plus attentif à la manœuvre. Au scénario 14, il aura +2 pour accorder le fragment, c’est-à-dire pour régler le cristal dans la machine.',
              rate: 'l’instrument s’allume quand même et vous lisez le texte, mais personne ne gagne le bonus. Le personnage, ébloui, a -2 en Perception jusqu’au prochain repos.'
            },
            {
              quoi: 'Lire les inscriptions du socle',
              suite: 'Aucun jet n’est nécessaire. Les mêmes signes figurent sur la carte du ciel qui a guidé le navire, et tout le groupe les a eus sous les yeux pendant la traversée. Elles expliquent le rôle du Pylône : racontez aux joueurs l’encadré « À quoi servent les lunes », un peu plus bas.'
            }
          ]}
        />
        <ALire>
          <p>
            Les cercles s’ébranlent sans bruit, et Nirn apparaît sous la coupole, aussi vaste que la salle. Des nuages vous passent à travers les genoux. Au sud de la Cité impériale, un point de laiton avance dans les champs. Autour de lui, chaque village devient double, debout et en flammes à la fois. Puis l’une des deux images s’efface. Parfois, il ne reste que les flammes.
          </p>
          <p>
            Une autre lumière brille au-dessus des nuages, petite et dorée. Elle a quitté Nirn, et elle a déjà fait plus de la moitié du chemin vers vous.
          </p>
        </ALire>
        <p>
          Le point de laiton est le Numidium, et la lumière dorée, le navire de Vaelion. Les joueurs connaissent peut-être ce navire par les papiers de Lucan, le saboteur du scénario 11. Sinon, un allié reconnaît un Oiseau du soleil, un antique vaisseau haut-elfe. Un seul mage vivant sait encore en piloter un, l’archimage Vaelion. À cette vitesse, il sera là ce soir.
        </p>
        <RuleBox title="À quoi servent les lunes" label="À dire aux joueurs">
          <p>
            Imaginez le monde comme un bateau à quai. Il pourrait dériver vers plusieurs histoires, l’une où un village est debout, l’autre où il a brûlé. Les deux lunes sont la corde du bateau, et grâce à elles il n’y a qu’une histoire.
          </p>
          <p>
            Le Numidium secoue le bateau. Il mélange les histoires autour de lui, et il ne peut marcher que dans ce mélange. Quand Masser brille au-dessus de sa tête, la corde se tend et il s’arrête.
          </p>
          <p>
            Le Pylône commande les lunes. Il peut tendre la corde à fond, et immobiliser le géant.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Jazhira attend les siens">
        <p>
          Prenez votre temps, c’est la scène la plus importante de la séance. Jazhira est une grand-mère bavarde, un peu grondeuse, ravie d’avoir de la visite. Elle veut des nouvelles du navire, et les joueurs veulent des nouvelles de la machine.
        </p>
        <ALire>
          <p>
            La porte est si basse qu’il faut se courber. Derrière, une quarantaine de hamacs pendent le long des murs, et plusieurs sont tout petits. Sur un poteau de bois, on a marqué la taille des enfants, avec leurs prénoms. Les deux derniers sont Nisha et Zaïra.
          </p>
          <p>
            Au fond, sous une fresque où des chats de toutes les tailles marchent vers deux lunes, une Khajiite au museau blanc est assise par terre, un châle bleu sur les épaules. Elle recoud un petit hamac en fredonnant une berceuse. L’aiguille passe et repasse, et le trou reste ouvert. À travers son épaule, vous voyez la fresque.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dortoir" />
        <p>
          « Fermez la porte, ça fait courant d’air, dit-elle sans lever les yeux. Nisha a encore déchiré son hamac juste avant de partir. Jazhira lui a dit cent fois de ne pas monter là-dedans avec ses bottes. »
        </p>
        <p>
          Jazhira, c’est elle. Beaucoup de Khajiits disent leur nom au lieu de « je ». Nisha et Zaïra, les deux filles du forgeron, sont parties avec le navire. Enfin elle lève la tête, et son visage s’éclaire.
        </p>
        <p>
          « Oh, mais vous êtes nouveaux ! Vous venez de Nirn ? Alors vous avez vu les nôtres. Dravi, les petites, tout le monde. Ils allaient chercher du grain, deux mois, pas plus. » Elle pose son ouvrage sur ses genoux. « Est-ce qu’ils sont bien arrivés ? »
        </p>

        <BookHeading>Que répondre à Jazhira</BookHeading>
        <p>
          Rappelez aux joueurs le récit d’Irius, pendant la traversée. Un jour, plus aucun navire n’est rentré de Masser, et vingt ans de recherches ne lui ont pas donné une seule trace. Puis taisez-vous et laissez-les se regarder.
        </p>
        <p>
          Un personnage khajiit a +2 au jet, car elle est heureuse de retrouver quelqu’un de son peuple. Un personnage muni d’une vraie aiguille peut aussi recoudre le petit hamac, et il a +2 lui aussi. Jazhira regarde le trou se refermer enfin, et elle lui demande de continuer.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent lui dire"
          options={[
            {
              quoi: 'Lui dire la vérité',
              test: 'Discours DD 13',
              suite: 'Elle a du chagrin, et elle les remercie de leur franchise. Elle répondra à toutes leurs questions. Elle leur apprend aussi son geste contre la peur : le pouce touche chaque doigt, et à chaque doigt on dit le prénom d’une personne aimée. Grâce à lui, un personnage pourra relancer un jet de Sang-froid au scénario 14.',
              rate: 'l’annonce est trop brutale et Jazhira pleure. Elle explique quand même le siège, puis elle reprend son hamac et se tait.'
            },
            {
              quoi: 'Lui faire croire que tout le monde est arrivé',
              test: 'Discours DD 14',
              suite: 'Folle de joie, elle réclame des détails. Est-ce qu’il faisait beau ? Est-ce que les petites ont mangé ? Est-ce que Dravi s’est excusé pour le retard ? Le joueur invente les réponses devant elle. Elle explique ensuite le siège, et ne répond qu’à une seule autre question.',
              rate: 'elle devine le mensonge. « Vous êtes gentils », dit-elle. Elle explique le siège, puis demande à rester seule.'
            },
            {
              quoi: 'Ne pas oser répondre',
              suite: 'Leur silence lui suffit : le navire n’est pas arrivé. Elle explique le siège, puis demande à rester seule.'
            }
          ]}
        />

        <BookHeading>Jazhira aurait dû tenir la barre</BookHeading>
        <p>
          Cette scène est réservée au groupe qui lui a dit la vérité avec un jet réussi. « Des siècles », répète-t-elle. Son regard fait le tour des hamacs. « C’est Jazhira, la pilote. C’était à elle de tenir la barre. Mais elle était en bas, dans le siège, alors Dravi l’a tenue à sa place. »
        </p>
        <p>
          « La voile de gauche avait un défaut. Elle lui a dit d’attendre la réparation. Il a répondu que les petites avaient faim. Et il avait raison aussi. » Elle se tourne vers le personnage le plus proche. « Avec Jazhira à la barre, ils seraient arrivés, vous croyez ? »
        </p>
        <p>
          Aucune réponse n’est la bonne, et vous ne la connaissez pas non plus. Laissez le joueur parler. Jazhira veut ensuite lui prendre la main, et ses doigts passent au travers. Elle recommence, plus lentement. « Alors Jazhira aussi est morte. »
        </p>

        <BookHeading>Jazhira explique le siège</BookHeading>
        <p>
          Tous les groupes ont droit à cette explication. Jazhira entend bourdonner le fragment et devine leur projet : réveiller le Pylône, qu’elle appelle « le pilier ». Elle refuse de les laisser descendre sans en connaître le prix.
        </p>
        <p>
          « Une pierre comme la vôtre réveille le pilier. Il donne de l’air partout et il tient les lunes bien droites. Mais laissez-la une nuit entière là-dedans, et elle est vide pour un an. Nous, on ne faisait pas ça. Quelqu’un s’asseyait dans le siège, et le pilier marchait tout seul. »
        </p>
        <p>
          Les joueurs demanderont si on peut se lever. « Tous les soirs ! On posait la pierre, on changeait de place, on reprenait la pierre. Ça ne lui coûtait presque rien. Et puis Dravi en a eu besoin pour faire voler le navire. »
        </p>
        <p>
          Ils demanderont aussi pourquoi personne n’a pris sa place ensuite, le temps de dix secondes. « Parce que le pilier s’endort dès qu’on se lève, et sans pierre, on ne le réveille plus jamais. Il serait resté de l’air pour quelques jours, avec des enfants dans ces hamacs. Les enfants de Jazhira étaient grands. Elle a dit qu’elle voulait bien. Deux mois, ce n’est pas si long. »
        </p>
        <p>
          Si on lui demande comment elle a tenu, elle hausse les épaules. « Le pilier vous nourrit, et on peut fermer l’œil. Au début, tout le monde descendait lui raconter qui s’était fâché avec qui. Et puis les gens ont vieilli. Le dernier était très sourd, il fallait tout lui répéter. Après lui, Jazhira a chanté. »
        </p>
        <p>
          Il reste la fin de l’histoire, et elle dépend de Jazhira. Si elle se sait morte, elle dit : « Un soir, elle est morte dans le siège et le pilier s’est arrêté. Elle a voulu le remettre en marche, mais ses mains passent au travers. » Dans tous les autres cas, elle dit : « Un soir, elle s’est endormie et le pilier s’est arrêté. Depuis, ses mains glissent dessus. Elle doit être fatiguée. » N’ajoutez aucune explication. Les joueurs choisiront de la détromper ou non.
        </p>
        <p>
          Son squelette est toujours assis en bas, avec le même châle bleu, et le groupe le trouvera au scénario 14.
        </p>
        <RuleBox title="Ce que coûte la machine" label="À ne pas manquer">
          <p>
            Vérifiez que toute la table a compris ces quatre points, car la fin de la campagne en dépend.
          </p>
          <p>
            <strong>Pour une nuit,</strong> le fragment suffit. Le géant reste immobile jusqu’au matin, puis le cristal est vide pour un an.
          </p>
          <p>
            <strong>Pour toujours,</strong> quelqu’un doit passer sa vie dans le siège, ici, sur la lune. S’il se lève, le Numidium repart.
          </p>
          <p>
            <strong>Un relais</strong> demande un cristal plein, et donc un nouveau voyage, un an plus tard.
          </p>
          <p>
            <strong>Détruire la machine</strong> est possible aussi. Jazhira en ignore les conséquences, et les joueurs les apprendront au scénario 15.
          </p>
        </RuleBox>

        <BookHeading>Le service que demande Jazhira</BookHeading>
        <p>
          Elle rappelle les personnages sur le pas de la porte, même après avoir demandé à rester seule. Elle voudrait qu’ils cherchent les siens à leur retour. En Elsweyr, le pays des Khajiits, quelqu’un se souvient peut-être de Nisha, de Zaïra ou de Dravi. Si elle les croit arrivés à bon port, elle confie seulement un message : « Dites aux petites que le hamac est prêt. »
        </p>
        <p>
          Puis la berceuse reprend. Notez les promesses des joueurs, et le fait qu’ils ont entendu cet air. Pour vous seul : les deux fillettes ont survécu et fondé une famille. Dans les épilogues du scénario 15, une de leurs descendantes, une très vieille dame, chantera la suite.
        </p>
        <Autrement titre="Si personne n’entre dans le dortoir">
          <p>
            Faites de nouveau entendre la berceuse au moment d’ouvrir le puits. Si le groupe descend quand même, Jazhira viendra lui expliquer le siège au scénario 15.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La serre aux cristaux de sucre">
        <p>
          Sous l’arche, la lanterne se reflète dans des milliers de cristaux. Le village cultivait ici ses légumes, dans des bacs encore alignés, avec un nom sur chaque planchette. La serre nourrissait vingt personnes, pour quarante bouches, d’où le voyage de Dravi. Au fond, une vingtaine de petites pierres portent un prénom chacune. Ce sont les tombes des derniers habitants, et le fils de Jazhira y repose.
        </p>
        <p>
          Les Khajiits avaient aussi planté de la canne à sucrelune. Ils tiennent ce sucre pour de la lumière de lune tombée sur la terre, et il donne des visions. Au fil des siècles, il a cristallisé sur les murs en emprisonnant un peu d’air. Un souffle tiède suffit à le faire fondre. Le groupe peut donc remplir sa lanterne ici, à condition de respirer le sucre avec l’air. Avertissez les joueurs du risque.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="serre" />
        <Choix
          options={[
            {
              quoi: 'Souffler sur les cristaux',
              test: 'Sang-froid DD 13 pour chacun',
              suite: 'La lanterne regagne 2 crans en tout, dans la limite de son niveau de départ. Le personnage garde un goût sucré sur la langue et voit danser quelques couleurs.',
              rate: 'la lanterne regagne quand même ses 2 crans, mais le personnage a une vision. Il voit sa vie telle qu’elle aurait été sans la prison.'
            }
          ]}
        />
        <p>
          Donnez alors la parole à son joueur, pour deux ou trois phrases. Dans quelle maison vit-il ? Qui dîne avec lui ? C’est une vie heureuse, et aucun de ses compagnons n’en fait partie, puisqu’ils ne se sont jamais rencontrés. Un ami lui prend le bras, et la vision s’éteint.
        </p>
        <p>
          Écrivez les mots exacts du joueur. Au scénario 14, Vaelion offrira cette vie au personnage, pour de vrai. Après plusieurs visions, gardez la plus tentante.
        </p>
        <Autrement titre="Si un personnage a un bonus de Sang-froid du scénario 11">
          <p>
            Pour avoir dit la vérité au fantôme de la bibliothèque, un personnage a +2 à un seul jet de Sang-froid. S’il le dépense ici, il ne l’aura plus devant le Pylône. Rappelez-le à son joueur avant le jet.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ouvrir la porte du puits">
        <p>
          Au bas des marches, la porte ronde se dresse comme une meule de moulin. Elle a roulé en place à l’arrêt du Pylône, et depuis, elle retient tout l’air du puits. Des anneaux gravés de lunes forment sa serrure. Il faut les tourner jusqu’à la lune d’aujourd’hui, un croissant presque invisible, car la nouvelle lune est pour demain.
        </p>
        <p>
          Vaelion devra passer par ici, lui aussi. Chaque obstacle laissé derrière soi donne au groupe 1 tour d’avance devant la machine, au scénario 14.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aligner les anneaux',
              test: 'Savoir (ciel et étoiles) ou Crochetage DD 14',
              suite: 'La porte s’ouvre, et le groupe pourra la refermer sur ses pas. Vaelion devra la forcer. Le groupe gagne 1 tour d’avance.',
              rate: 'un anneau se tord. Une heure passe, la porte s’ouvre et ne se refermera plus. Le groupe ne gagne rien.'
            },
            {
              quoi: 'La forcer au pied-de-biche',
              suite: 'La serrure cède vite et sans jet, mais la porte restera grande ouverte pour Vaelion.'
            },
            {
              quoi: 'Préparer une barricade en plus',
              suite: 'Il faut avoir capturé vivant le saboteur Lucan, au scénario 11. Il avait annoncé la venue de Vaelion, et le groupe a donc emporté des câbles. Une fois la porte ouverte, un joueur raconte comment son personnage arrime de grosses pierres en travers du puits. Le groupe gagne 1 tour d’avance, qui s’ajoute à celui de la porte.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Descendre tout de suite ou dormir">
        <p>
          Gardez vingt minutes pour cette scène, la dernière de la séance.
        </p>
        <ALire>
          <p>
            La porte ronde roule sur le côté, et un souffle froid vous frappe au visage. C’est du vent, le premier depuis Nirn. Il siffle entre les bras de l’instrument et remonte le couloir, jusqu’à la porte aux deux lunes, qui claque au loin. La flamme de la lanterne se couche et se redresse. L’air est partout.
          </p>
          <p>
            À vos pieds s’ouvre un puits immense, avec des paliers de pierre accrochés à la paroi. Tout au fond, une lumière pâle s’allume et s’éteint, lentement. Dans son coffret, votre cristal bat au même rythme.
          </p>
        </ALire>
        <p>
          Rangez la feuille des crans. Le puits a rempli d’air l’observatoire pour plusieurs jours, et la lanterne avec lui. La porte du dehors se rouvre d’une poussée, et le chemin du navire est donc sans danger. Les joueurs peuvent aussi revenir dans une salle oubliée, sans dépenser d’air. Mais à la deuxième visite, ils perdent le tour d’avance d’une descente immédiate.
        </p>

        <BookHeading>La voix d’Irius sort du coffret</BookHeading>
        <p>
          Le coffret se met à grésiller, puis à parler. Depuis l’ouverture du puits, le fragment et la grosse pierre du navire vibrent ensemble, et ils transportent la voix d’Irius, resté le nez au ciel sur son tabouret.
        </p>
        <p>
          « L’archimage arrive ! Pardon, je commence par la fin. Vous m’entendez ? Il y a une lumière dorée, là-haut, elle grossit et elle vient droit sur nous. Il veut votre cristal. »
        </p>
        <p>
          « Demain, plus de lune, et plus rien pour retenir le géant. Il faut réveiller la machine cette nuit. En partant maintenant, vous arrivez avant lui. Si vous êtes trop abîmés, dormez quelques heures, il restera juste assez de nuit. Seulement, vous l’aurez dans le dos. Alors ? Qu’est-ce que vous faites ? »
        </p>
        <p>
          Le navire ne risque rien, puisque Vaelion s’intéresse seulement au coffret. Irius éteindra quand même les lampes. Si les joueurs lui parlent du siège et de Jazhira, le coffret reste muet un moment. « Elle est restée longtemps toute seule ? »
        </p>
        <Choix
          titre="Ce que le groupe décide"
          options={[
            {
              quoi: 'Descendre tout de suite',
              prix: 'pas de repos',
              suite: 'Les personnages gardent leurs blessures et leur reste de Magie. Le groupe gagne 1 tour d’avance pour le scénario 14, en plus de ceux de la porte et de la barricade.'
            },
            {
              quoi: 'Rentrer dormir au navire',
              prix: 'pas de tour d’avance',
              suite: 'Quelques heures de sommeil rendent à chacun toute sa Santé et toute sa Magie. Si Helvion est vivant, il en profite pour réparer, et la Coque gagne 1 point.'
            },
            {
              quoi: 'Dormir dans les hamacs du dortoir',
              prix: 'pas de tour d’avance',
              suite: 'Chacun retrouve aussi toute sa Santé et toute sa Magie, mais personne ne répare le navire. Si le groupe connaît Jazhira, elle veille sur son sommeil en fredonnant. Des pas dans le couloir le réveillent, car Vaelion vient d’entrer. Les personnages ont juste le temps de courir au puits et de sauter, en l’entendant marcher derrière eux.'
            }
          ]}
        />
        <Autrement titre="Si le groupe est déjà rentré au navire">
          <p>
            Il a déjà perdu ce tour d’avance et pris son repos. Il n’y a plus de choix à faire, il faut descendre.
          </p>
        </Autrement>

        <BookHeading>La couverture de Jazhira</BookHeading>
        <p>
          Au moment de descendre, les personnages entendent la berceuse s’arrêter. Jazhira est sortie du dortoir et se tient en haut des marches, une couverture pliée à ses pieds.
        </p>
        <p>
          « Il fait froid, en bas. Le jour où Jazhira s’est assise, elle n’avait pas pris de couverture. Prenez-en une. »
        </p>
        <p>
          Demandez aux joueurs lequel de leurs personnages la ramasse, et attendez une réponse, même longue. Demandez ensuite qui saute le premier. Il s’élance vers le premier palier, et la séance s’arrête là. Le scénario 14 reprend dans le puits.
        </p>
        <Autrement titre="Si le groupe n’a jamais vu Jazhira ou s’enfuit devant Vaelion">
          <p>
            Sautez cette scène. Le groupe entend seulement la berceuse, très faible, derrière la petite porte basse. Demandez qui saute le premier et arrêtez-vous là.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée pendant la séance. Cochez ensuite les événements de votre partie.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a ouvert la porte enterrée avec le fragment.', change: 'Vaelion a vu la lumière. Ses gardes et lui agiront les premiers au combat.', quand: 'Scénario 14' },
            { fait: 'Le groupe s’est battu contre les deux gardes morts.', change: 'Des lames de pierre tournent dans le puits, et il faudra les traverser.', quand: 'Scénario 14' },
            { fait: 'Le groupe a réussi à aligner les bras de l’instrument.', change: 'Le personnage choisi par les joueurs a +2 pour accorder le fragment au Pylône.', quand: 'Scénario 14' },
            { fait: 'Le groupe a dit la vérité à Jazhira avec un jet réussi.', change: 'Son geste contre la peur permet à un personnage de relancer un jet de Sang-froid.', quand: 'Scénario 14' },
            { fait: 'Jazhira sait qu’elle est morte.', change: 'Elle pourra tenir compagnie au gardien, si quelqu’un reste sur Masser.', quand: 'Scénario 15' },
            { fait: 'Le groupe n’a pas rencontré Jazhira.', change: 'Elle viendra elle-même expliquer le siège.', quand: 'Scénario 15' },
            { fait: 'Un personnage a promis à Jazhira de chercher les passagers du navire.', change: 'Il ira en Elsweyr, où la berceuse se chante encore.', quand: 'Épilogues du scénario 15' },
            { fait: 'Un personnage a eu une vision dans la serre.', change: 'Vaelion lui proposera cette vie. Gardez les mots exacts du joueur.', quand: 'Scénario 14' },
            { fait: 'Le groupe a rattrapé Vedran.', change: 'Vedran estime leur devoir la vie. Si on le lui demande, il acceptera de s’asseoir dans le siège.', quand: 'Scénario 15' },
            { fait: 'Vedran a disparu au-dessus du cratère.', change: 'Il manquera pendant la bataille. Quelqu’un devra rapporter sa bague à sa fille, en Morrowind.', quand: 'Scénarios 14 et 15' },
            { fait: 'Helvion ou Corvus a disparu à la place de Vedran.', change: 'Il est mort. Donnez ses répliques à Calara ou à Silene.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a aligné les anneaux de la porte ronde.', change: 'Il peut la refermer derrière lui. Il a 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe a construit une barricade en haut du puits.', change: 'Vaelion devra la dégager. Le groupe a 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe est descendu sans se reposer.', change: 'Il garde ses blessures et gagne 1 tour d’avance, sauf s’il est rentré au navire remplir la lanterne ou s’il a visité deux salles après l’ouverture du puits.', quand: 'Scénario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
