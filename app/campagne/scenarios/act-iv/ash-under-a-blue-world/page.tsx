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
          Les personnages viennent d’atterrir sur la lune, à bord d’un vieux navire volant. Leur monde a deux lunes, et ils sont sur la plus grande, Masser, qui est toute rouge.
        </p>
        <p>
          Ils sont venus y chercher une machine très ancienne, le Pylône d’Aetherius. En bas, chez eux, un géant de métal appelé le Numidium écrase tout sur son passage, et aucune armée ne peut l’arrêter. Le Pylône, lui, en est capable. Mais il est éteint depuis des siècles, et il faut le réveiller avant demain.
        </p>
        <p>
          Ce soir, le groupe cherche l’entrée de l’endroit où dort la machine. C’est un observatoire abandonné, enterré sous la cendre. Une femme y habite encore, et c’est un fantôme. Elle va expliquer aux personnages ce que la machine demande en échange de son aide, et ça coûte très cher.
        </p>
        <p>
          Il n’y a pas d’air sur la lune. Le groupe respire grâce à une lanterne magique, qui se vide un peu à chaque endroit visité. Les joueurs devront donc choisir où ils vont. À la fin de la soirée, ils auront un autre choix à faire : descendre tout de suite vers la machine, fatigués, ou dormir et laisser l’ennemi les rattraper.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Il y a des milliers d’années, des mages ont construit le Pylône au fond d’un puits, puis un observatoire juste au-dessus. Un jour, ils sont partis. On ne sait plus qui ils étaient.
        </p>
        <p>
          Bien plus tard, une quarantaine de personnes sont venues s’installer dans l’observatoire avec leurs enfants. Il y avait des Mananautes, les explorateurs que l’Empire envoyait dans le ciel. Il y avait aussi des Khajiits, le peuple des hommes-chats. Pour eux, les lunes sont sacrées.
        </p>

        <BookHeading>Comment ils respiraient</BookHeading>
        <p>
          Quand le Pylône est réveillé, il remplit l’observatoire d’air. Pour le réveiller, on glisse un petit cristal bleu dans une encoche. Le cristal suffit pour une nuit. Après, la machine s’arrête, sauf si quelqu’un est assis dans le siège de pierre qui se trouve à son pied. Les habitants s’asseyaient donc chacun leur tour, et le cristal gardait la machine éveillée pendant qu’ils changeaient de place.
        </p>
        <p>
          Puis la nourriture a manqué. Le capitaine, un homme nommé Dravi, a emmené la moitié des gens chercher du grain sur Nirn, le monde des personnages. Son navire était en mauvais état et il lui fallait le cristal pour voler. Il l’a emporté en promettant de revenir dans deux mois.
        </p>
        <p>
          Mais sans le cristal, on ne pouvait plus se relayer. Si la personne assise se levait, la machine s’arrêtait et tout le monde manquait d’air. Il fallait que quelqu’un reste assis deux mois, sans se lever une seule fois. La pilote du navire, une Khajiite nommée Jazhira, a dit qu’elle voulait bien.
        </p>
        <p>
          Le navire n’est jamais revenu. Jazhira est restée dans le siège pendant toute sa vie. Autour d’elle, les autres ont vieilli et ils sont morts un par un. Quand elle est morte à son tour, la machine s’est arrêtée et l’air a disparu.
        </p>
        <p>
          C’est son fantôme que le groupe va rencontrer. Elle ne sait pas vraiment qu’elle est morte, et elle se demande toujours si les siens sont bien arrivés.
        </p>

        <BookHeading>Un ennemi en route pour la lune</BookHeading>
        <p>
          Le grand ennemi de la campagne s’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. C’est un archimage haut-elfe. Il a fait reconstruire le Numidium, et maintenant il veut aussi le Pylône. Avec cette machine, il pourrait remplacer l’histoire du monde par une autre, où l’Empire n’a jamais existé.
        </p>
        <p>
          Il lui manque la clé, c’est-à-dire un cristal bleu comme celui de Dravi. Le groupe en a un. Il l’a trouvé au scénario 6, dans une ruine appelée l’Airain creux. Dans toute la campagne, on l’appelle « le fragment ». Vaelion vient donc le leur prendre.
        </p>
        <p>
          Il est parti la même nuit que les personnages, quelques heures après eux, sur son propre navire volant. Ce navire n’a pas de cristal pour le porter. Vaelion le fait avancer avec sa seule magie, et il va donc moins vite qu’eux. Ce soir, il n’est pas encore là. Il arrivera au scénario 14. Faites seulement sentir qu’il approche.
        </p>
        <RuleBox title="Qu’est-ce qui vient des jeux" label="Invention de campagne">
          <p>
            Les Mananautes existent dans les jeux Elder Scrolls, et les Khajiits y vénèrent bien les lunes. L’observatoire, ses habitants et Jazhira ont été inventés pour cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de sortir du navire">
        <p>
          C’est le matin. Le navire s’appelle l’Espoir de Cyrodiil, et il vient de se poser dans une plaine de cendre. Commencez par regarder sa Coque. C’est le chiffre qui dit s’il est encore solide, et vous le suivez depuis le scénario 11.
        </p>
        <p>
          Si la Coque est à 2 ou plus, le navire tient debout et il pourra repartir. Si elle est à 0 ou 1, il est couché dans la cendre et il faudra le réparer. Dites-le clairement aux joueurs, parce que leurs personnages n’ont pas d’autre moyen de rentrer.
        </p>
        <p>
          Vérifiez ensuite que le groupe emporte le fragment. Il est rangé dans un coffret de plomb, et il s’est mis à vibrer parce que la machine est tout près. Si un joueur prudent préfère le laisser à bord, un allié lui rappelle qu’on ne peut pas réveiller la machine sans lui.
        </p>
        <p>
          Il y a un deuxième cristal bleu à bord, beaucoup plus gros. C’est la pierre que le groupe a rapportée de la ville d’Anvil. Elle fait voler le navire, donc elle ne bouge pas.
        </p>

        <BookHeading>Qui vient et qui reste à bord</BookHeading>
        <p>
          <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> est le vieux savant qui a eu l’idée du voyage. Il a rêvé toute sa vie de marcher sur la lune, alors il sort le premier sur la passerelle. Il est si content qu’il saute de joie. Il s’envole, il retombe de travers et il se foule la cheville. Son grand moment a duré quatre secondes.
        </p>
        <p>
          Il ne peut plus marcher aujourd’hui. Il reste donc à bord pour surveiller le navire, avec trois jeunes mages, Aude, Corvus et Tibère. De son tabouret, il vérifie trois fois les sangles de ceux qui sortent.
        </p>
        <p>
          « Regardez bien, d’accord ? Tout. Même les cailloux. Vous me raconterez les cailloux. »
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            Irius a pu mourir au scénario 11. Dans ce cas, c’est Aude qui surveille le navire et qui fait la leçon aux autres. Donnez-lui les répliques d’Irius pendant tout le chapitre.
          </p>
        </Autrement>
        <p>
          Quatre alliés veulent accompagner le groupe, s’ils ont fait le voyage et s’ils sont encore en vie.
        </p>
        <p>
          <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong> dirige les mages du bord. Elle étudie ce genre de cristal depuis quarante ans et elle ne quitte plus le coffret des yeux.
        </p>
        <p>
          <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong> est l’artisan qui a remonté le navire. Il a très peur de sortir, mais il a déjà mis ses bottes.
        </p>
        <p>
          <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> est une espionne qui travaille pour une école de magie de l’Empire. Elle trouve la machine trop dangereuse, et elle veut être sûre que personne n’en rapportera les plans.
        </p>
        <p>
          <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong> est un Elfe noir, très digne et très fier. Il représente une grande famille de son pays, et il veut pouvoir dire que son peuple a marché sur la lune.
        </p>
        <p>
          Demandez aux joueurs qui ils emmènent. Chaque allié présent les aidera une fois au scénario 14, pendant la bataille contre Vaelion. Par contre, plus on est nombreux, plus on respire. Si les quatre viennent, la lanterne aura un peu moins d’air au départ.
        </p>

        <RuleBox title="Combien d’air il reste dans la lanterne" label="Règle">
          <p>
            La lanterne crée une bulle d’air tout autour d’elle, sur dix pas. Demandez aux joueurs qui la porte. Il y en a une deuxième à bord, mais l’équipage la garde pour venir les chercher en cas de malheur. Ensuite, dessinez 6 cases sur une feuille et posez-la au milieu de la table. Chaque case est un cran d’air. Quand le groupe dépense de l’air, vous barrez un cran.
          </p>
          <p>
            Dites toujours aux joueurs ce qu’une action va leur coûter avant qu’ils décident.
          </p>
          <p>
            <strong>Au départ,</strong> regardez vos notes. Barrez 1 cran pour chacune de ces trois choses, si elle est arrivée :
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-6">
            <li>les quatre alliés viennent avec le groupe ;</li>
            <li>le navire s’est posé loin du cratère au scénario 12, et il faut donc marcher plus longtemps ;</li>
            <li>le groupe n’a rapporté aucune plaque de verre enchanté au scénario 11. Calara a dû fabriquer la lanterne avec les vitres de sa serre, et elle fuit.</li>
          </ul>
          <p>
            <strong>À la fin de chaque scène,</strong> barrez 1 cran. Il y a cinq scènes qui comptent : la marche dehors, la porte enterrée et son couloir, la grande salle, le dortoir et la serre.
          </p>
          <p>
            <strong>Quand la lanterne est vide,</strong> chaque personnage perd 1d6 de Santé à la fin de chaque scène.
          </p>
          <p>
            <strong>Si le groupe retourne au navire,</strong> il peut remplir la lanterne et dormir. Mais l’aller-retour prend des heures, et le groupe perd l’avance qu’il avait sur Vaelion. Il ne peut le faire qu’une fois.
          </p>
        </RuleBox>
        <RuleBox title="Sauter sur la lune" label="Règle">
          <p>
            Sur Masser, on est très léger. On saute trois fois plus haut que d’habitude et on retombe tout doucement. Pour un saut normal, ne demandez pas de jet.
          </p>
          <p>
            Pour un saut risqué, demandez un jet d’Athlétisme DD 13. Si le jet est raté, le personnage s’envole trop loin et sort de la bulle d’air. Il perd 1d6 de Santé, sauf si une corde le retient.
          </p>
        </RuleBox>
        <Autrement titre="Si tout le groupe s’effondre">
          <p>
            Les gens restés à bord viennent chercher les personnages avec une lanterne de secours. Les personnages se réveillent dans le navire, avec une Blessure chacun. Comme ils ont dormi, ils ont retrouvé toute leur Santé et toute leur Magie, et la lanterne est pleine. Mais Vaelion a rattrapé son retard.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les premiers pas dehors">
        <p>Quand tout le monde est prêt, ouvrez la passerelle et lisez ce texte.</p>
        <ALire>
          <p>
            La passerelle touche le sol sans un bruit. Devant vous, une plaine de cendre rouge s’étend sous un ciel noir plein d’étoiles. Vous posez une botte par terre, vous poussez un peu, et vous voilà en l’air. Vous retombez trois mètres plus loin, tout doucement. Quelqu’un éclate de rire.
          </p>
          <p>
            Vous vous retournez et vous voyez Nirn, votre monde. Il flotte au-dessus de l’horizon, énorme et bleu. Cet automne, vous étiez enfermés là-bas, au sous-sol d’un fort. Vous tendez le bras, et votre pouce suffit à cacher le pays tout entier.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dehors" />
        <p>
          Laissez les joueurs s’amuser. L’un d’eux voudra lancer un caillou très loin, un autre sauter par-dessus le mage. C’est exactement ce qu’il faut faire.
        </p>
        <p>
          Au nord de la plaine, il y a une longue crête de roche. Derrière elle, le sol tombe à pic dans un cratère immense. Irius pense que l’entrée est quelque part au pied de cette crête.
        </p>
        <p>
          Au bout d’un moment, un personnage remarque des empreintes dans la cendre, et ce ne sont pas celles du groupe. Des gens ont marché ici il y a des siècles. Comme il n’y a pas de vent sur la lune, leurs traces sont restées.
        </p>
        <p>
          Certaines sont toutes petites. Un enfant a couru ici, il a sauté le plus loin possible, et il a recommencé. Les empreintes partent vers la crête.
        </p>

        <BookHeading>Vedran s’envole au-dessus du cratère</BookHeading>
        <p>
          Au pied de la crête, le sol est couvert de rochers éboulés et on perd les traces. Le groupe grimpe donc au sommet, pour chercher l’entrée d’en haut.
        </p>
        <p>
          Depuis le navire, Vedran, l’envoyé des Elfes noirs, marche très droit et refuse de sautiller comme les autres. Arrivé au sommet, il glisse. Un compagnon lui tend la main, et il la repousse. « Je vous remercie, je sais encore… »
        </p>
        <p>
          Sur la lune, ce petit geste suffit à le faire décoller. Il part en arrière, passe par-dessus la crête et se retrouve au-dessus du cratère, sans rien à attraper. Il finira par retomber, mais très loin, et il n’aura plus d’air depuis longtemps. Les joueurs doivent réagir tout de suite.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui lancer une corde',
              test: 'Athlétisme ou Survie DD 13',
              suite: 'La corde s’enroule autour de son poignet et on le ramène. Il est furieux contre lui-même.',
              rate: 'la corde passe à côté. Vedran se rattrape de justesse à un rocher, mais il est hors de la bulle d’air. Un personnage peut aller le chercher, et il y perd 1d6 de Santé. Si personne n’y va, Vedran finit par lâcher.'
            },
            {
              quoi: 'Sauter derrière lui avec la lanterne',
              prix: '2 crans',
              suite: 'Ça marche à tous les coups, sans jet. Pendant ce temps, les autres n’ont plus d’air. Ils retiennent leur souffle au bord du vide jusqu’au retour de la lanterne.'
            },
            {
              quoi: 'Le laisser partir',
              suite: 'Vedran n’appelle pas à l’aide. Il retire sa chevalière, la bague qui porte les armes de sa famille, et il la lance de toutes ses forces vers le groupe. « Pour ma fille ! » Quelqu’un attrape la bague. Vedran continue de s’éloigner, et bientôt on ne le voit plus.'
            }
          ]}
        />
        <p>
          Si les joueurs avaient pensé à attacher tout le monde à la même corde, Vedran compris, la corde se tend et ils le ramènent sans jet. Ils l’ont sauvé quand même.
        </p>
        <p>
          Si le groupe le sauve, Vedran s’assoit et regarde longtemps ses mains. Plus tard, pendant la marche, il dit merci à voix basse. Notez-le, parce qu’il pense maintenant qu’il doit la vie aux personnages. Au scénario 15, il sera prêt à faire un énorme sacrifice pour eux.
        </p>
        <Autrement titre="Si Vedran n’est pas là">
          <p>
            C’est Helvion, l’artisan du navire, qui glisse à sa place. Si on ne le rattrape pas, il lance au groupe le carnet où il note toutes les réparations du navire.
          </p>
          <p>
            Si Helvion n’est pas là non plus, prenez Corvus, le plus jeune des mages. Il avait supplié qu’on le laisse venir pour porter les cordes. Si on ne le rattrape pas, il crie qu’il faut prévenir sa mère, qui tient une auberge.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Une porte enterrée au pied de la crête">
        <p>
          D’en haut, on ne voit pas d’entrée. Le groupe redescend et cherche au pied de la crête, du côté de la plaine, comme le conseillent les vieux carnets d’Irius.
        </p>
        <p>
          Demandez un jet de Perception ou de Savoir (ciel et étoiles) DD 13. S’il est réussi, un personnage remarque une ligne bien droite dans le sol, à un endroit où la cendre ne tient pas. S’il est raté, le groupe tourne en rond et perd 1 cran d’air avant de tomber dessus.
        </p>
        <p>
          Cette ligne, c’est le haut d’une porte de pierre recouverte de cendre. Quelqu’un y a gravé les deux lunes. Quand on s’en approche, le fragment vibre plus fort dans son coffret. Il y a deux façons d’ouvrir.
        </p>
        <Choix
          titre="Comment ouvrir la porte"
          options={[
            {
              quoi: 'Approcher le fragment',
              suite: 'Prévenez d’abord les joueurs que ça va faire de la lumière et qu’on risque de la voir de très loin. S’ils le font quand même, les lunes gravées s’allument, la cendre glisse et la porte s’ouvre. Un rayon monte très haut dans le ciel. Vaelion le voit et il sait où se poser. Au scénario 14, ses gardes et lui agiront les premiers.'
            },
            {
              quoi: 'Dégager la porte à la main',
              prix: '1 cran',
              suite: 'Les personnages balaient la cendre. Puis ils suivent du doigt le dessin des deux lunes, dans l’ordre où elles se lèvent. Quelque chose claque derrière la pierre et la porte s’ouvre. Vaelion n’a rien vu. Il finira par trouver l’endroit, mais il n’aura pas eu le temps de se préparer.'
            }
          ]}
        />

        <BookHeading>Deux gardes morts dans le couloir</BookHeading>
        <p>
          Derrière la porte, un couloir de trois mètres de large descend dans le noir et passe sous la crête. Trois fosses le coupent d’un mur à l’autre. On est si léger qu’on peut les sauter sans jet, à condition de faire attention au plafond.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="couloir" />
        <p>
          Entre la première fosse et la deuxième, deux silhouettes en armure font les cent pas. Une grosse chaîne pend au mur derrière elles. Elles se tournent vers la lanterne. Derrière la vitre de leurs casques, il n’y a plus de visage.
        </p>
        <p>
          Ces deux hommes gardaient la porte pour ouvrir au capitaine Dravi quand il rentrerait. Ils sont morts depuis des siècles, mais personne n’est venu les remplacer, alors ils continuent. Ils ne sont pas méchants. Ils barrent seulement le passage, et ils posent une question dans une langue si ancienne qu’il faut les faire répéter. « Le mot de veille ? »
        </p>
        <p>
          Ils veulent un mot de passe. La réponse est écrite sur eux, et il suffit de lever la lanterne pour la lire. Sur leurs armures, il y a une consigne à moitié effacée : « Ne quitte ton poste qu’à la relève. » Le mot de passe est « Relève ». Si un joueur leur annonce avec d’autres mots que leur garde est finie, ça marche aussi.
        </p>
        <p>
          Si un joueur se trompe de mot, les gardes ne se fâchent pas. Ils reposent la question, toujours sur le même ton.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire « Relève »',
              suite: 'Les gardes se regardent. Ils enlèvent leurs casques avec des gestes lents et s’assoient côte à côte contre le mur. Ils ne se relèveront plus. Il reste un peu d’air dans l’un des casques. Le personnage qui l’emporte pourra s’en servir une fois, pour ne pas perdre 1d6 de Santé par manque d’air.'
            },
            {
              quoi: 'Passer dans leur dos',
              test: 'Furtivité DD 14, puis Athlétisme DD 13',
              suite: 'Tout le groupe fait les deux jets, et il suffit que la moitié des joueurs réussissent. Les personnages cachent la lanterne, attendent que les gardes s’éloignent, puis sautent la fosse suivante dans le noir.',
              rate: 'les gardes reviennent et redemandent le mot.'
            },
            {
              quoi: 'Se battre',
              suite: 'Les gardes se défendent, mais ils laissent partir ceux qui reculent. Leurs chiffres sont juste en dessous. Dès le premier coup, l’un des deux tire la chaîne du mur. C’est l’alarme. Le sol gronde, et loin en dessous, de grandes lames de pierre se mettent à tourner dans le puits du Pylône, pour empêcher les voleurs de descendre. Au scénario 14, le groupe devra passer entre elles.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        titre="Si le groupe se bat contre les gardes"
        liste={[
          { nom: 'Garde mort du couloir', nombre: 'deux', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Un sort de Guérison lui inflige 1d6 dégâts de plus. Il s’arrête dès qu’on dit « Relève ».' }
        ]}
      />

      <BookSection title="La grande salle de l’observatoire">
        <p>
          Le couloir débouche dans une salle ronde de vingt mètres de large, sous une coupole. Au centre, il y a un instrument immense, fait de cercles de pierre et de laiton emboîtés les uns dans les autres.
        </p>
        <p>
          On voit trois sorties. À gauche, il y a une petite porte très basse. C’est celle du dortoir, où se trouve le fantôme de Jazhira. À droite, une arche couverte de cristaux brillants donne sur une serre. Enfin, sous l’instrument, des marches descendent jusqu’à une porte de pierre ronde. Le puits du Pylône est juste derrière.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="salle" />
        <p>
          Les joueurs vont où ils veulent, dans l’ordre qu’ils veulent. Ils peuvent même aller tout droit à la porte ronde. Montrez-leur ce qu’il reste d’air, et rappelez-leur que chaque salle coûte 1 cran.
        </p>

        <BookHeading>Remettre l’instrument en marche</BookHeading>
        <p>
          Cet instrument servait à observer Nirn. Il s’est arrêté au milieu d’une mesure, le soir où Jazhira est morte. Pour le remettre en marche, il faut aligner ses longs bras sur les deux lunes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aligner les bras de l’instrument',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              suite: 'L’instrument s’allume. Lisez le texte ci-dessous. En plus, les joueurs choisissent un personnage qui a bien compris comment tout ça fonctionne. Au scénario 14, il aura +2 pour accorder le fragment au Pylône, c’est-à-dire pour bien régler le cristal dans la machine.',
              rate: 'l’instrument s’allume quand même et vous lisez le texte, mais la lumière est beaucoup trop forte. Le personnage est ébloui. Il a -2 en Perception jusqu’au prochain repos, et personne ne gagne le bonus.'
            },
            {
              quoi: 'Lire les inscriptions du socle',
              suite: 'Elles sont très anciennes, mais le groupe a rapporté une carte du ciel au scénario 11, et elle l’aide à les déchiffrer. Elles expliquent à quoi sert le Pylône. Racontez aux joueurs ce qu’il y a dans « À quoi servent les lunes », un peu plus bas.'
            },
            {
              quoi: 'Ne toucher à rien',
              suite: 'Personne n’est ébloui, mais le groupe ne saura pas dans combien de temps Vaelion arrive.'
            }
          ]}
        />
        <p>Lisez ce texte si l’instrument s’allume.</p>
        <ALire>
          <p>
            Les cercles se mettent à tourner sans bruit. Une image de Nirn apparaît sous la coupole, aussi grande que la salle. Au sud de la Cité impériale, un point de laiton traverse les champs. Autour de lui, les villages se dédoublent. Vous voyez le même village debout et brûlé en même temps, puis il n’en reste qu’un. Parfois, c’est le village brûlé.
          </p>
          <p>
            Vous remarquez une autre lumière, petite et dorée. Elle est entre Nirn et vous. Elle a déjà fait plus de la moitié du chemin.
          </p>
        </ALire>
        <p>
          Le point de laiton, c’est le Numidium, le géant de métal. La lumière dorée, c’est le navire de Vaelion.
        </p>
        <p>
          Les joueurs connaissent peut-être déjà ce navire. Un saboteur appelé Lucan se cachait sur leur chantier au scénario 11, et ses papiers en parlaient. S’ils ne l’ont jamais attrapé, un allié leur explique. C’est un Oiseau du soleil, un très vieux navire volant des Hauts-Elfes, et un seul mage au monde est capable d’en faire voler un : l’archimage Vaelion.
        </p>
        <p>
          D’après l’instrument, il sera là ce soir, une dizaine d’heures après l’atterrissage du groupe. Dites bien aux joueurs ce que ça veut dire. Une fois le puits ouvert, le groupe pourra dormir ou garder son avance. Il n’aura pas le temps de faire les deux.
        </p>
        <RuleBox title="À quoi servent les lunes" label="À dire aux joueurs">
          <p>
            Le monde pourrait avoir plusieurs histoires en même temps. Dans l’une, un village est debout. Dans une autre, il a brûlé. Ce sont les deux lunes qui l’obligent à n’en garder qu’une, un peu comme une corde retient un bateau au quai.
          </p>
          <p>
            Le Numidium secoue le bateau. Partout où il marche, les histoires se mélangent, et il ne peut avancer que là où elles se mélangent. Quand Masser brille au-dessus de lui, la corde se tend et il s’arrête.
          </p>
          <p>
            Le Pylône commande les lunes. Il peut tendre la corde encore plus fort, et alors le géant ne peut plus bouger du tout.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le fantôme du dortoir">
        <p>
          C’est la scène la plus importante de la soirée. Jazhira, la pilote khajiite qui a passé sa vie dans le siège, est toujours là. Jouez-la doucement. Elle ne fait pas peur, et elle est très contente d’avoir de la visite.
        </p>
        <ALire>
          <p>
            Vous vous baissez pour passer la porte et vous entrez dans une grande chambre. Une quarantaine de hamacs pendent le long des murs. Plusieurs sont tout petits. Sur un poteau de bois, des traits marquent la taille des enfants, avec leurs prénoms à côté. Les deux derniers s’appellent Nisha et Zaïra.
          </p>
          <p>
            Au fond, une Khajiite au museau blanc est assise par terre, sous une fresque, avec un châle bleu sur les épaules. Elle recoud un hamac d’enfant en fredonnant une berceuse. L’aiguille passe et repasse, mais le trou reste ouvert. Vous voyez la fresque à travers son épaule.
          </p>
        </ALire>
        <Plan id="act-iv/ash-under-a-blue-world" cle="dortoir" />
        <p>
          Comme beaucoup de Khajiits, elle ne dit jamais « je ». Quand elle parle de Jazhira, elle parle d’elle-même. Nisha et Zaïra étaient les deux filles du forgeron. Elles sont parties avec le navire.
        </p>
        <p>
          « Fermez la porte, ça fait courant d’air, dit-elle sans lever les yeux. Nisha a encore déchiré son hamac juste avant de partir. Jazhira lui a dit cent fois de ne pas monter là-dedans avec ses bottes. »
        </p>
        <p>
          Puis elle les voit, et son visage s’éclaire. « Oh, mais vous êtes nouveaux ! Vous venez de Nirn ? Alors vous avez vu les nôtres. Ils sont partis chercher du grain. Deux mois, ils ont dit. » Elle pose son ouvrage sur ses genoux. « Est-ce qu’ils sont bien arrivés ? »
        </p>

        <BookHeading>Que répondre à Jazhira</BookHeading>
        <p>
          Les personnages connaissent la réponse. Pendant la traversée, on leur a raconté qu’un dernier navire était parti de Masser il y a des siècles. Irius l’a cherché dans les archives pendant vingt ans et il n’a trouvé aucune trace d’une arrivée. Rappelez-le aux joueurs, puis taisez-vous. C’est à eux de répondre.
        </p>
        <p>
          Deux choses peuvent les aider. Un personnage khajiit a +2 pour lui parler, parce qu’elle est heureuse de voir quelqu’un de son peuple. Un personnage qui prend une vraie aiguille et recoud le petit hamac a aussi +2. Jazhira regarde le trou se refermer, et elle ne sait pas pourquoi ça lui fait autant plaisir.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent lui dire"
          options={[
            {
              quoi: 'Lui dire la vérité',
              test: 'Discours DD 13',
              suite: 'Jazhira est triste, mais elle est soulagée qu’on lui parle franchement. Elle répond à toutes les questions. Elle leur montre aussi ce qu’elle fait quand elle a peur : elle touche son pouce avec chaque doigt, et chaque fois elle dit le prénom de quelqu’un qu’elle aime. Grâce à ce geste, un personnage pourra relancer un jet de Sang-froid au scénario 14.',
              rate: 'les mots sont trop brutaux et elle se met à pleurer. Elle leur parle quand même du siège, puis elle retourne à son hamac et ne répond plus.'
            },
            {
              quoi: 'Lui faire croire que tout le monde est arrivé',
              test: 'Discours DD 14',
              suite: 'Jazhira est folle de joie et elle veut tout savoir. Quel temps faisait-il ? Qu’est-ce que les petites ont mangé ? Est-ce que Dravi s’est excusé pour le retard ? Le joueur doit inventer les réponses devant elle. Ensuite, elle leur parle du siège, et elle ne répond qu’à une seule autre question.',
              rate: 'elle comprend qu’on lui ment. « Vous êtes gentils », dit-elle. Elle leur parle du siège, puis elle demande qu’on la laisse seule.'
            },
            {
              quoi: 'Ne pas oser répondre',
              suite: 'Elle comprend tout à leur silence. Elle leur parle du siège, puis elle demande qu’on la laisse seule.'
            }
          ]}
        />

        <BookHeading>Pourquoi le navire a eu des ennuis</BookHeading>
        <p>
          Jouez ce passage si le groupe a dit la vérité à Jazhira et que le jet est réussi. Elle répète doucement : « Des siècles. » Elle regarde la porte, puis les hamacs. « C’est Jazhira, la pilote. C’était à elle de tenir la barre. Mais elle était dans le siège, en bas, alors Dravi l’a tenue à sa place. »
        </p>
        <p>
          Elle cherche ses mots. « La voile de gauche avait un défaut. Elle lui a dit d’attendre la réparation. Il a répondu que les petites avaient faim. Et il avait raison aussi. »
        </p>
        <p>
          Elle leur demande si le navire serait arrivé avec elle à la barre. Il n’y a pas de bonne réponse et pas de jet à faire. Laissez un joueur lui répondre.
        </p>
        <p>
          Ensuite, elle veut prendre la main de ce personnage, et ses doigts passent au travers. Elle les regarde un moment. « Alors Jazhira aussi est morte. »
        </p>

        <BookHeading>Jazhira explique le siège</BookHeading>
        <p>
          Cette explication, les joueurs l’ont dans tous les cas, quoi qu’ils aient répondu. Jazhira a senti le cristal dans leurs affaires et elle a compris qu’ils veulent réveiller la machine, qu’elle appelle « le pilier ». Elle ne les laissera pas partir sans leur dire ce que ça coûte.
        </p>
        <p>
          « Pour réveiller le pilier, il faut une pierre comme la vôtre. Une fois réveillé, il donne de l’air dans toutes les chambres et il tient les lunes bien droites. Mais la pierre ne dure qu’une nuit. Après, il faut quelqu’un dans le siège. »
        </p>
        <p>Un joueur demandera sûrement ce qui se passe si cette personne se lève.</p>
        <p>
          « Il s’endort. Au début, ce n’était pas grave, on avait la pierre et on changeait de place tous les soirs. Et puis Dravi en a eu besoin pour le navire. Il restait des enfants dans ces hamacs, il leur fallait de l’air. »
        </p>
        <p>
          Elle hausse les épaules. « On peut fermer l’œil, là-dedans, mais on ne peut pas se lever. Les enfants de Jazhira étaient grands. Elle a dit qu’elle voulait bien. Deux mois, ce n’est pas si long. »
        </p>
        <p>
          On lui demandera aussi si elle est restée seule tout ce temps. « Oh, non. Pas au début. Les autres descendaient le soir lui raconter qui s’était fâché avec qui. Le pilier vous nourrit, vous savez, on n’a jamais faim. »
        </p>
        <p>
          Elle regarde les hamacs. « Et puis les gens ont vieilli. Le dernier était très sourd, il fallait tout lui répéter. Après lui, Jazhira a chanté. »
        </p>
        <p>
          La fin de son histoire dépend de ce que le groupe lui a dit. Si elle a compris qu’elle est morte, elle dit : « Un soir, elle est morte dans le siège et le pilier s’est arrêté. Elle a voulu le remettre en marche, mais ses mains passent au travers. »
        </p>
        <p>
          Si elle a cru au mensonge, elle dit : « Un soir, elle s’est endormie et le pilier s’est arrêté. Depuis, ses mains glissent dessus. Elle doit être fatiguée. » N’ajoutez rien. Les joueurs comprendront tout seuls.
        </p>
        <p>
          Le corps de Jazhira est toujours dans le siège, tout en bas, avec le même châle bleu. Les personnages le trouveront au scénario 14. Décrivez donc bien ce châle.
        </p>
        <RuleBox title="Ce que coûte la machine" label="À ne pas manquer">
          <p>
            Toute la fin de la campagne repose là-dessus. Vérifiez que chaque joueur a bien compris, et redites-le avec vos mots s’il le faut.
          </p>
          <p>
            <strong>Pour une nuit,</strong> le fragment suffit. Il réveille le Pylône, et le géant reste immobile jusqu’au matin. Personne n’a rien à payer.
          </p>
          <p>
            <strong>Pour toujours,</strong> il faut que quelqu’un s’assoie dans le siège et y passe sa vie, ici, sur la lune. S’il se lève, le Numidium repart.
          </p>
          <p>
            <strong>On peut se relayer,</strong> mais il faut pour ça que d’autres gens refassent un jour le voyage. Jazhira aussi attendait un navire.
          </p>
          <p>
            <strong>On peut aussi détruire la machine.</strong> Si les joueurs y pensent, Jazhira ne sait pas ce qui arriverait. Ils l’apprendront au scénario 15.
          </p>
        </RuleBox>

        <BookHeading>Le service que demande Jazhira</BookHeading>
        <p>
          Au moment où ils sortent, Jazhira les rappelle, même si elle voulait rester seule. Elle aimerait qu’ils cherchent les siens quand ils seront rentrés. Quelqu’un se souvient peut-être de Nisha, de Zaïra ou de Dravi en Elsweyr, le pays des Khajiits.
        </p>
        <p>
          Si elle croit que tout le monde est bien arrivé, elle leur confie juste un message : « Dites aux petites que le hamac est prêt. »
        </p>
        <p>
          Puis elle reprend sa berceuse. Notez ce que les joueurs lui promettent, et notez qu’ils ont entendu cette chanson. Gardez la suite pour vous : les deux petites filles ont survécu. Elles ont eu des enfants, puis des petits-enfants, et ainsi de suite pendant des siècles. À la toute fin de la campagne, un personnage pourra retrouver une vieille dame de cette famille, qui chante encore cet air.
        </p>
        <Autrement titre="Si personne n’entre dans le dortoir">
          <p>
            Dites aux joueurs qu’ils entendent quelqu’un fredonner derrière la petite porte basse. S’ils n’y vont vraiment pas, ce n’est pas grave. Jazhira viendra elle-même leur parler du siège au scénario 15.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La serre aux cristaux de sucre">
        <p>
          Derrière l’arche, il y a une serre. Les bacs de terre sont encore bien alignés, avec le nom des légumes sur de petites planches. Elle pouvait nourrir vingt personnes, et ils étaient quarante. C’est pour ça que le navire est parti chercher du grain.
        </p>
        <p>
          Tout au fond, il y a une vingtaine de petites pierres avec un prénom sur chacune. Ce sont les tombes de ceux qui sont restés. Il n’y avait pas d’autre terre pour les enterrer.
        </p>
        <p>
          Les Khajiits y faisaient aussi pousser de quoi fabriquer du sucrelune. C’est un sucre qui donne des visions quand on en prend. Avec les siècles, il a formé des cristaux sur les murs, et de l’air est resté enfermé dedans.
        </p>
        <Plan id="act-iv/ash-under-a-blue-world" cle="serre" />
        <p>
          Quand on souffle sur ces cristaux, ils fondent et libèrent leur air. C’est donc un bon endroit pour remplir la lanterne, mais on respire du sucre en même temps. Prévenez les joueurs que ça peut donner des visions.
        </p>
        <Choix
          options={[
            {
              quoi: 'Souffler sur les cristaux',
              test: 'Sang-froid DD 13 pour chacun',
              suite: 'La lanterne regagne 2 crans en tout, sans dépasser ce qu’elle avait au départ. Ceux qui réussissent ont un goût de sucre dans la bouche et voient danser quelques couleurs.',
              rate: 'la lanterne regagne quand même ses 2 crans, mais le personnage a une vision. Il voit la vie qu’il aurait eue si on ne l’avait jamais mis en prison.'
            },
            {
              quoi: 'Regarder sans toucher',
              suite: 'Il n’y a aucun danger. La visite coûte 1 cran, comme dans les autres salles.'
            }
          ]}
        />
        <p>
          Si un personnage a une vision, demandez à son joueur de la raconter en deux ou trois phrases. Dans quelle maison est-il ? Qui est assis à table avec lui ? C’est une vie heureuse. Mais ses compagnons n’y sont pas, parce que dans cette vie il ne les a jamais rencontrés.
        </p>
        <p>
          La vision s’arrête quand quelqu’un lui prend le bras. Ne faites pas de commentaire, mais notez les mots exacts du joueur. Au scénario 14, Vaelion proposera à ce personnage de lui donner cette vie pour de vrai. Si plusieurs personnages ont eu une vision, gardez la plus tentante.
        </p>
        <Autrement titre="Si un personnage a un bonus de Sang-froid du scénario 11">
          <p>
            Au scénario 11, le groupe a rencontré le fantôme d’un greffier dans une vieille bibliothèque. Le personnage qui lui a dit la vérité a gagné +2 à un jet de Sang-froid, une seule fois. Il peut s’en servir ici, mais il ne l’aura plus devant le Pylône. Rappelez-le à son joueur avant qu’il choisisse.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ouvrir la porte du puits">
        <p>
          Dans la grande salle, les marches descendent sous l’instrument jusqu’à une porte de pierre ronde, dressée comme une meule de moulin. Derrière, il y a le puits qui mène au Pylône. La porte s’est fermée toute seule le soir où la machine s’est arrêtée, et elle a gardé l’air qui restait dans le puits.
        </p>
        <p>
          Des anneaux gravés de lunes lui servent de serrure. Pour ouvrir, il faut les tourner jusqu’au dessin qui montre la lune d’aujourd’hui. La nouvelle lune est pour demain, donc la bonne réponse est un croissant si mince qu’on le voit à peine.
        </p>
        <p>
          La façon d’ouvrir compte pour la suite. Vaelion passera par ici lui aussi. Plus il aura de mal à entrer, plus le groupe aura de temps devant la machine au scénario 14. On compte ce temps en tours d’avance.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aligner les anneaux',
              test: 'Savoir (ciel et étoiles) ou Crochetage DD 14',
              suite: 'La porte s’ouvre et le groupe pourra la refermer derrière lui. Vaelion devra la forcer. Le groupe gagne 1 tour d’avance.',
              rate: 'un anneau se tord. La porte s’ouvre au bout d’une heure et ne se referme plus. Le groupe ne gagne pas de tour d’avance.'
            },
            {
              quoi: 'La forcer au pied-de-biche',
              suite: 'C’est rapide et ça marche sans jet. Mais les anneaux se cassent, et la porte restera ouverte derrière eux.'
            },
            {
              quoi: 'Préparer une barricade en plus',
              suite: 'C’est possible seulement si le groupe a pris le saboteur Lucan vivant au scénario 11. Lucan a prévenu que Vaelion viendrait, et le groupe a emporté des câbles pour lui barrer la route. Sans câbles, ça ne sert à rien : les pierres sont si légères ici qu’on écarte le tas d’un coup de pied. Une fois la porte ouverte, un joueur raconte comment son personnage attache les pierres en travers du puits. Le groupe gagne 1 tour d’avance, en plus de celui de la porte.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Descendre tout de suite ou dormir">
        <p>
          Gardez vingt minutes pour cette dernière scène. La porte ronde est ouverte, l’air revient, et le groupe doit prendre la grande décision de la soirée.
        </p>
        <ALire>
          <p>
            La porte ronde roule sur le côté et un souffle froid vous arrive au visage. C’est du vent. Vous n’en aviez pas senti depuis Nirn. Il file entre les bras de l’instrument et remonte le couloir. Tout au bout, la porte aux deux lunes claque. La flamme de la lanterne se couche, puis se redresse. Vous respirez sans elle.
          </p>
          <p>
            Devant vous s’ouvre un trou très large. Des paliers de pierre s’enfoncent dans le noir. Tout au fond, une lumière pâle s’allume et s’éteint, lentement. Dans son coffret, votre cristal bat au même rythme.
          </p>
        </ALire>
        <p>
          Rangez la feuille des crans d’air, vous n’en avez plus besoin. L’air du puits remplit maintenant tout l’observatoire, et il y en a pour plusieurs jours. La porte du dehors s’est refermée et elle le garde à l’intérieur. On peut l’ouvrir de ce côté en la poussant. La lanterne s’est remplie aussi, donc on peut retourner au navire sans danger.
        </p>

        <p>
          Les joueurs voudront peut-être visiter maintenant une salle qu’ils ont laissée de côté. Ça ne leur coûte plus d’air, seulement du temps. Ils peuvent en voir une. S’ils en visitent deux, ils n’auront plus le tour d’avance de ceux qui descendent tout de suite.
        </p>

        <BookHeading>La voix d’Irius sort du coffret</BookHeading>
        <p>
          À ce moment-là, le coffret se met à parler. Le fragment vibre en même temps que la grosse pierre du navire, et la voix passe de l’un à l’autre. C’est Irius, resté à bord. Il vient de voir quelque chose dans le ciel.
        </p>
        <p>
          « Vous m’entendez ? Vraiment ? D’accord. Écoutez, il y a une lumière dorée là-haut. Elle grossit et elle vient droit sur nous. C’est l’archimage, je ne vois pas qui d’autre. Il lui faut votre cristal. »
        </p>
        <p>
          La voix se coupe, puis revient. « Demain, il n’y aura plus de lune, et plus rien n’arrêtera le géant. Il faut réveiller la machine cette nuit. Si vous descendez maintenant, vous y serez avant lui. Si vous n’en pouvez plus, reposez-vous, mais il arrivera juste derrière vous. Alors ? Qu’est-ce que vous faites ? »
        </p>
        <p>
          Les joueurs voudront peut-être lui raconter ce que Jazhira a dit du siège. Il ne répond pas tout de suite. « Elle est restée longtemps toute seule ? » demande-t-il enfin.
        </p>
        <p>
          Ils demanderont aussi si le navire risque quelque chose. Vaelion ne s’en occupera pas, parce que tout ce qu’il veut est dans leur coffret. Irius va quand même éteindre les lampes.
        </p>
        <Choix
          titre="Ce que le groupe décide"
          options={[
            {
              quoi: 'Descendre tout de suite',
              prix: 'pas de repos',
              suite: 'Les personnages gardent leurs blessures, et il ne leur reste que la Magie qu’ils n’ont pas dépensée. Mais ils gagnent 1 tour d’avance pour le scénario 14, en plus de ceux de la porte et de la barricade.'
            },
            {
              quoi: 'Rentrer dormir au navire',
              prix: 'pas de tour d’avance',
              suite: 'Chacun retrouve toute sa Santé et toute sa Magie. Si Helvion est là, il répare un peu le navire et la Coque gagne 1 point. Si elle était à 1, elle passe à 2, et le navire pourra repartir.'
            },
            {
              quoi: 'Dormir dans les hamacs du dortoir',
              prix: 'pas de tour d’avance',
              suite: 'Chacun retrouve toute sa Santé et toute sa Magie, mais personne ne répare le navire. Si le groupe connaît Jazhira, elle veille sur eux en fredonnant. Des bruits de pas les réveillent, du côté de la porte aux deux lunes. Vaelion est entré.'
            }
          ]}
        />
        <Autrement titre="Si le groupe est déjà rentré au navire">
          <p>
            S’il est retourné au navire plus tôt pour remplir la lanterne, il a déjà perdu ce tour d’avance et il n’a plus le temps de dormir. Il faut descendre.
          </p>
        </Autrement>

        <BookHeading>La couverture de Jazhira</BookHeading>
        <p>
          Quand les personnages sont prêts, ils se retrouvent au bord du puits. Derrière eux, quelqu’un s’est arrêté en haut des marches. C’est Jazhira. Elle est sortie de son dortoir et elle a posé une main sur la pierre, qu’elle ne sent plus.
        </p>
        <p>
          « Il fait froid, en bas. Le jour où Jazhira s’est assise, elle n’avait pas pris de couverture. Prenez-en une. »
        </p>
        <p>
          Elle ne regarde personne en particulier, mais tout le monde pense au siège. Demandez aux joueurs qui prend la couverture, puis qui saute le premier. Quand un personnage s’élance vers le premier palier, arrêtez la partie. Le scénario 14 reprend dans le puits.
        </p>
        <Autrement titre="Si le groupe n’a jamais vu Jazhira">
          <p>
            Personne ne vient. On entend seulement une berceuse, très faible, derrière la petite porte basse. Demandez qui saute le premier et arrêtez-vous là.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir.
        </p>
        <p>
          Ensuite, cochez ce qui s’est passé à votre table. Presque tout servira dès la prochaine séance, pendant la bataille contre Vaelion.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le groupe a ouvert la porte enterrée avec le fragment.', change: 'Vaelion a vu la lumière. Au combat, ses gardes et lui agiront les premiers.', quand: 'Scénario 14' },
            { fait: 'Le groupe s’est battu contre les deux gardes morts.', change: 'Des lames de pierre tournent dans le puits. Il faudra passer entre elles.', quand: 'Scénario 14' },
            { fait: 'Le groupe a réussi à aligner les bras de l’instrument.', change: 'Le personnage choisi par les joueurs a +2 pour accorder le fragment au Pylône.', quand: 'Scénario 14' },
            { fait: 'Le groupe a dit la vérité à Jazhira et le jet était réussi.', change: 'Grâce à son geste contre la peur, un personnage peut relancer un jet de Sang-froid.', quand: 'Scénario 14' },
            { fait: 'Jazhira sait qu’elle est morte.', change: 'Si quelqu’un reste sur Masser, elle pourra lui tenir compagnie.', quand: 'Scénario 15' },
            { fait: 'Le groupe n’a pas rencontré Jazhira.', change: 'Elle viendra elle-même expliquer le siège.', quand: 'Scénario 15' },
            { fait: 'Un personnage a promis à Jazhira de chercher les gens du navire.', change: 'Il ira en Elsweyr, où quelqu’un connaît encore la berceuse.', quand: 'Épilogues du scénario 15' },
            { fait: 'Un personnage a eu une vision dans la serre.', change: 'Vaelion lui proposera cette vie. Gardez les mots exacts du joueur.', quand: 'Scénario 14' },
            { fait: 'Le groupe a rattrapé Vedran.', change: 'Vedran pense qu’il leur doit la vie. Si on le lui demande, il acceptera de s’asseoir dans le siège.', quand: 'Scénario 15' },
            { fait: 'Vedran a disparu au-dessus du cratère.', change: 'Il manquera pendant la bataille. Quelqu’un devra rapporter sa bague à sa fille, en Morrowind.', quand: 'Scénarios 14 et 15' },
            { fait: 'Helvion ou Corvus a disparu à la place de Vedran.', change: 'Il est mort. Retirez-le des scènes suivantes et donnez ses répliques à Calara ou à Silene.', quand: 'Scénarios 14 et 15' },
            { fait: 'Le groupe a aligné les anneaux de la porte ronde.', change: 'Il peut la refermer derrière lui. Il a 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe a construit une barricade en haut du puits.', change: 'Vaelion devra la dégager. Le groupe a 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe est descendu sans se reposer.', change: 'Il garde ses blessures, mais il a 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe a dormi, ou il est rentré au navire remplir la lanterne.', change: 'Il n’a pas ce tour d’avance. S’il a dormi, il a retrouvé toute sa Santé et toute sa Magie.', quand: 'Scénario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
