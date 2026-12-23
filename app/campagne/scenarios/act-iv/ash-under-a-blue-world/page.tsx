import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { Autrement } from '@/components/Autrement'
import { Bilan } from '@/components/Bilan'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { Choix } from '@/components/Choix'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Premiers pas sur la lune rouge' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="L’essentiel">
        <p>
          Le groupe vient de se poser sur Masser, la plus grande des deux lunes. Le Pylône d’Aetherius dort quelque part
          sous la cendre. Cette vieille machine commande les lunes, et elle seule peut arrêter le Numidium, le géant de
          métal lâché contre l’Empire.
        </p>
        <p>
          Il faut la réveiller cette nuit. Demain, ce sera la nouvelle lune. On ne verra plus
          Masser depuis le sol et plus rien ne retiendra le géant.
        </p>
        <p>
          Les personnages vont trouver une porte sous la cendre, traverser une maison abandonnée et rencontrer sa dernière
          habitante. Cette femme est morte depuis des siècles. Elle leur dira ce que la machine demande en échange de son
          aide.
        </p>
        <p>
          Il n’y a pas d’air sur la lune. Une lanterne magique en fabrique, mais elle s’épuise, et chaque salle visitée la
          vide un peu plus. À la fin, les joueurs devront choisir. S’ils descendent tout de suite vers la machine, ils y
          arriveront fatigués. S’ils dorment un peu, l’ennemi les rattrapera.
        </p>
      </BookSection>

      <BookSection title="L’expédition oubliée sur la lune">
        <p>
          Il y a des milliers d’années, des mages dont on a perdu le nom ont construit le Pylône au fond d’un puits, avec
          un observatoire au-dessus. Puis ils sont partis.
        </p>
        <p>
          Bien plus tard, une quarantaine de personnes ont quitté Nirn, le monde des personnages, pour venir y vivre avec leurs
          enfants. Il y avait des Mananautes, les anciens explorateurs de l’Empire, et des Khajiits, le peuple félin, pour
          qui les lunes sont sacrées.
        </p>
        <p>
          Le Pylône leur donnait de l’air. Pour le réveiller, on glisse dans son encoche un petit cristal bleu, un
          fragment d’éthérium comme celui que le groupe apporte. La machine marche alors toute une nuit.
        </p>
        <p>
          Ensuite, elle s’arrête, sauf si quelqu’un reste assis dans le siège de pierre à son pied. Les gens de
          l’expédition se relayaient chaque soir. Pendant qu’ils changeaient de place, le cristal gardait la machine
          éveillée.
        </p>
        <p>
          Un jour, la nourriture a manqué. Le capitaine, Dravi, a embarqué la moitié des gens pour chercher du grain sur
          Nirn. Il comptait revenir dans deux mois. Son navire était à bout de forces, alors il a pris le cristal pour le
          faire voler.
        </p>
        <p>
          Sans le cristal, on ne pouvait plus se relayer. Il fallait quelqu’un pour rester dans le siège, sans se lever
          une seule fois, jusqu’au retour du navire. La pilote de l’expédition, une Khajiite nommée Jazhira, a dit qu’elle
          voulait bien.
        </p>
        <p>
          Le navire n’est jamais revenu. Autour de Jazhira, les gens restés sur Masser ont vieilli, puis ils sont morts un
          par un. Le soir où elle est morte à son tour, la machine s’est arrêtée et l’air a disparu.
        </p>
        <p>
          Son fantôme est
          toujours dans le dortoir. Elle ne sait pas bien qu’elle est morte. Elle se demande si les siens sont arrivés.
        </p>

        <BookHeading>Un navire doré dans le ciel</BookHeading>
        <p>
          <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>, l’archimage du Thalmor, a fait reconstruire le Numidium. Il
          veut maintenant le Pylône. Avec cette machine, il pourrait choisir une autre histoire du monde, où l’Empire n’a
          jamais existé. Mais il lui manque la clé, le cristal bleu que le groupe a trouvé dans la ruine de l’Airain
          creux. Il vient la prendre.
        </p>
        <p>
          Il a décollé la même nuit que le groupe, quelques heures plus tard. Son navire est un Oiseau du soleil, un vieux
          vaisseau des Hauts-Elfes. Il arrivera au scénario 14 et ce sera brutal. Ce soir, faites seulement sentir qu’il
          approche. Prenez votre temps.
        </p>

        <BookHeading>De la plaine de cendre au puits</BookHeading>
        <p>
          Le vaisseau est posé dans une plaine, au sud. En marchant vers le nord, on arrive à une longue crête de roche,
          et derrière elle le sol tombe à pic dans un cratère. La porte de l’observatoire est avant la crête, à son pied,
          enfouie sous la cendre.
        </p>
        <p>
          Un couloir en pente descend jusqu’à l’observatoire, une grande salle ronde. Le dortoir est à l’ouest, la serre à
          l’est. Au centre, sous un énorme instrument, quelques marches mènent à une porte de pierre ronde. Le puits est
          derrière, et le Pylône tout au fond.
        </p>
        <RuleBox title="L’expédition de Masser" label="Invention de campagne">
          <p>
            Les Mananautes viennent des jeux, tout comme les Khajiits et leur amour des lunes. L’observatoire,
            l’expédition et Jazhira sont inventés pour cette campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Derniers préparatifs à bord">
        <p>
          C’est le matin et le navire vient de se poser. Regardez dans quel état il est : c’est la Coque, le chiffre que
          vous suivez depuis le scénario 11.
        </p>
        <p>
          À 2 ou plus, l’Espoir de Cyrodiil tient debout et pourra repartir. À 0 ou 1,
          il est couché dans la cendre et il faudra le réparer. Dites-le aux joueurs : ils n’ont pas d’autre moyen de
          rentrer.
        </p>
        <p>
          Le fragment d’éthérium vibre dans son coffret de plomb. La machine est tout près. Le groupe doit l’emporter. Si
          un joueur trop prudent veut le laisser à bord, un allié lui rappelle que rien ne marchera sans lui. La grosse
          pierre d’Anvil, elle, reste dans le cœur du navire et le fait voler.
        </p>

        <BookHeading>Ceux qui marcheront sur Masser</BookHeading>
        <p>
          Le savant <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> a rêvé toute sa vie de marcher ici. Mais il
          faut surveiller le cœur du navire, et il reste à bord avec les jeunes mages Aude, Corvus et Tibère. Avant le
          départ, il vérifie trois fois les sangles des autres.
        </p>
        <p>
          « Regardez bien, d’accord ? Tout. Même les cailloux. Vous me raconterez les cailloux. »
        </p>
        <p>
          Quatre alliés veulent venir, s’ils sont encore en vie. La{' '}
          <Pnj slug="magister-calara-vorian">magistère Calara Vorian</Pnj> étudie l’éthérium depuis quarante ans et ne quitte
          plus le coffret des yeux. L’artificier <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> a très peur de sortir, mais il a déjà mis ses bottes.
        </p>
        <p>
          L’espionne <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj> veut être sûre que personne ne rapportera les
          plans de la machine. <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé des Elfes noirs, veut
          pouvoir dire que son peuple a marché sur la lune.
        </p>
        <p>
          Demandez aux joueurs qui ils emmènent. Chaque allié présent les aidera une fois au scénario 14, dans la salle du
          Pylône. Mais si les quatre viennent, la lanterne commence avec un cran de moins.
        </p>
        <RuleBox title="L’air de la lanterne et les grands sauts" label="Règle">
          <p>
            La lanterne crée une bulle d’air de dix pas autour d’elle. Demandez qui la porte, puis dessinez 6 crans.
            Annoncez toujours une dépense avant que les joueurs décident.
          </p>
          <p>
            <strong>Au départ.</strong> Retirez 1 cran si le navire s’est posé loin du cratère au scénario 12. Retirez-en
            1 aussi si le groupe n’a rapporté aucune plaque de verre au scénario 11 : la lanterne est taillée dans les
            vitres de la serre de Calara, et elle fuit.
          </p>
          <p>
            <strong>À la fin d’une scène.</strong> Retirez 1 cran. Cinq scènes comptent : la marche dehors, la porte et
            son couloir, l’observatoire, le dortoir, la serre.
          </p>
          <p>
            <strong>Lanterne vide.</strong> Chacun perd 1d6 de Santé à la fin de chaque scène.
          </p>
          <p>
            <strong>Retour au vaisseau.</strong> À bord, on remplit la lanterne et on peut dormir. Mais l’aller-retour
            prend des heures et le groupe perd son avance sur Vaelion. Il ne peut le faire qu’une fois.
          </p>
          <p>
            <strong>Grands sauts.</strong> Sur Masser, on saute trois fois plus haut et on retombe doucement. Un saut
            risqué demande un jet d’Athlétisme DD 13. Raté, le personnage sort de la bulle et perd 1d6 de Santé, sauf si
            une corde le retient.
          </p>
        </RuleBox>
        <Autrement titre="Si tout le groupe s’effondre">
          <p>
            L’équipage vient chercher les personnages avec une lanterne de secours. Ils se réveillent à bord avec une
            Blessure chacun. Ils ont dormi, leur Santé et leur Magie sont revenues et la lanterne est pleine, mais Vaelion
            a rattrapé son retard.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Des empreintes dans la cendre">
        <ALire>
          <p>
            La passerelle touche le sol sans un bruit. Devant vous, une plaine de cendre rouge s’étend sous un ciel noir
            plein d’étoiles. Vous posez une botte, vous poussez un peu, et vous voilà en l’air. Vous retombez trois mètres
            plus loin, tout doucement. Quelqu’un éclate de rire.
          </p>
          <p>
            Vous vous retournez et vous voyez Nirn. Votre monde flotte au-dessus de l’horizon, énorme et bleu. Cet
            automne, vous étiez enfermés là-bas, au sous-sol d’un fort. Vous tendez le bras. Votre pouce cache le pays
            tout entier.
          </p>
        </ALire>
        <p>
          Laissez la table profiter. Quelqu’un voudra lancer un caillou ou sauter par-dessus le mage. C’est exactement ce
          qu’il faut faire.
        </p>
        <p>
          Au bout d’un moment, un personnage remarque des empreintes qui ne sont pas celles du groupe. Il n’y a pas de vent sur
          Masser, et la cendre les a gardées pendant des siècles. Certaines sont toutes petites. Un enfant a couru ici, il
          a sauté le plus loin possible et il a recommencé. Les empreintes partent vers le nord.
        </p>

        <BookHeading>Vedran au-dessus du vide</BookHeading>
        <p>
          Les traces se perdent dans les éboulis, au pied de la crête. Le groupe grimpe au sommet pour chercher l’entrée
          de là-haut. Depuis le vaisseau, l’envoyé Vedran marche avec beaucoup de dignité. Arrivé sur la crête, il glisse.
          Un compagnon lui tend la main et il la repousse.
        </p>
        <p>
          « Je vous remercie, je sais encore… »
        </p>
        <p>
          Ce petit geste suffit à le décoller du sol. Il part en arrière, par-dessus la crête, et le voilà au-dessus du
          cratère sans rien à attraper. Il lui faut une seconde pour comprendre. Il finira bien par retomber, mais très
          loin, et il n’aura plus d’air depuis longtemps.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lui lancer une corde',
              test: 'Athlétisme ou Survie DD 13',
              suite: 'La corde s’enroule autour de son poignet et on le ramène, furieux contre lui-même.',
              rate: 'la corde passe à côté. Vedran se rattrape à un rocher, hors de la bulle d’air. Un personnage peut aller le chercher, mais il y perd 1d6 de Santé. Si personne n’y va, Vedran finit par lâcher.'
            },
            {
              quoi: 'Sauter derrière lui avec la lanterne',
              prix: '2 crans',
              suite: 'Ça marche à tous les coups. Les autres se retrouvent sans air au bord du vide et retiennent leur souffle jusqu’au retour de la lanterne.'
            },
            {
              quoi: 'Le laisser partir',
              suite: 'Il n’appelle pas à l’aide. Il retire sa chevalière et la lance de toutes ses forces vers le groupe. « Pour ma fille ! » Quelqu’un attrape la bague. Vedran continue de dériver, et bientôt on ne le voit plus.'
            }
          ]}
        />
        <p>
          S’il est sauvé, Vedran s’assoit et regarde longtemps ses mains. Il dira merci plus tard, à voix basse, pendant
          la marche. Il pense qu’il doit la vie au groupe, et il s’en souviendra au scénario 15.
        </p>
        <Autrement titre="Si Vedran n’est pas là">
          <p>
            C’est Helvion qui glisse. Si on ne le rattrape pas, il lance au groupe le carnet de réparations du navire. Si
            Helvion n’est pas là non plus, prenez Corvus, le plus jeune des mages. Il avait supplié qu’on le laisse porter
            les cordes. Si on le laisse partir, il crie qu’il faut prévenir sa mère, à l’auberge.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La porte aux deux lunes">
        <p>
          Les vieux carnets d’Irius parlent d’une entrée au pied de la crête, côté plaine. Avec un jet de Perception ou de
          Savoir (ciel et étoiles) DD 13, on repère dans le sol une ligne bien droite, où la cendre ne tient pas. Si le
          jet est raté, le groupe tourne en rond et perd 1 cran avant de tomber dessus.
        </p>
        <p>
          C’est le haut d’une porte enterrée, où quelqu’un a gravé les deux lunes. Le personnage qui porte le fragment
          sent le coffret vibrer plus fort dans sa main.
        </p>
        <Choix
          titre="Deux façons d’ouvrir"
          options={[
            {
              quoi: 'Approcher le fragment',
              suite: 'Prévenez d’abord les joueurs qu’on risque de voir la lumière de très loin. S’ils continuent, les lunes gravées s’allument, la cendre glisse et la porte s’ouvre. Un rayon monte très haut dans le ciel, et Vaelion saura où se poser. Au scénario 14, ses gardes et lui agiront les premiers.'
            },
            {
              quoi: 'Dégager la porte à la main',
              prix: '1 cran',
              suite: 'On balaie la cendre et on suit du doigt le dessin des lunes, dans l’ordre où elles se lèvent. Quelque chose claque derrière la pierre et la porte s’ouvre. Vaelion n’a rien vu. Il trouvera quand même l’endroit, mais sans avoir pu se préparer.'
            }
          ]}
        />

        <BookHeading>La ronde des gardes morts</BookHeading>
        <p>
          Un couloir de trois mètres de large descend dans le noir. Trois fosses le coupent d’un mur à l’autre. On les
          saute sans peine, en faisant attention au plafond.
        </p>
        <p>
          Au milieu, deux silhouettes marchent d’un pas régulier. Elles se tournent vers la lanterne. Sous leurs casques
          de verre, il n’y a plus de visage.
        </p>
        <p>
          Ces deux-là gardaient la porte pour ouvrir au capitaine Dravi dès son retour. Personne n’est venu les remplacer
          et ils tournent encore. Ils barrent la route au groupe et lui demandent quelque chose, dans un parler si ancien
          qu’il faut les faire répéter. « Le mot de veille ? »
        </p>
        <p>
          La réponse est écrite sur eux. Quand on lève la lanterne, on lit sur leurs plastrons une consigne à moitié
          effacée : « Ne quitte ton poste qu’à la relève. »
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire « Relève »',
              suite: 'Les gardes se regardent. Ils enlèvent leurs casques avec des gestes engourdis et s’assoient côte à côte contre le mur. Ils ne se relèveront plus. Il reste un peu d’air dans l’un des casques. Le personnage qui l’emporte évite, une seule fois, de perdre 1d6 de Santé par manque d’air.'
            },
            {
              quoi: 'Passer dans leur dos',
              test: 'Furtivité DD 14, puis Athlétisme DD 13',
              suite: 'On cache la lanterne, on attend qu’ils s’éloignent et on saute une fosse dans le noir.',
              rate: 'ils reviennent et redemandent le mot.'
            },
            {
              quoi: 'Se battre',
              suite: 'Ils se défendent et laissent partir ceux qui reculent. Mais le bruit réveille autre chose. Le sol gronde. Loin en dessous, de grandes lames de pierre se sont mises à tourner dans le puits, et il faudra passer entre elles au scénario 14.'
            }
          ]}
        />
        <p>
          Un mauvais mot ne les fâche pas. Ils reposent la question, toujours sur le même ton.
        </p>
      </BookSection>

      <BookSection title="Le reflet de Nirn sous la coupole">
        <p>
          Le couloir débouche dans une salle ronde de vingt mètres. Au centre se dresse un instrument immense, fait de
          cercles de pierre et de laiton emboîtés les uns dans les autres. À gauche, une petite porte très basse. À
          droite, une arche couverte de cristaux qui brillent. Sous l’instrument, des marches descendent vers une porte
          ronde.
        </p>
        <p>
          Les joueurs vont où ils veulent, dans l’ordre qu’ils veulent. Ils peuvent même filer droit à la porte ronde.
          Montrez la lanterne et rappelez que chaque salle coûte 1 cran.
        </p>
        <p>
          L’instrument servait à regarder Nirn. Il s’est arrêté en pleine mesure, le soir où Jazhira est morte. Pour le
          remettre en marche, il faut aligner ses longs bras sur les lunes.
        </p>
        <Choix
          options={[
            {
              quoi: 'Terminer la mesure',
              test: 'Savoir (ciel et étoiles) ou Altération DD 15',
              suite: 'L’image s’allume, et vous lisez le texte ci-dessous. La table choisit un personnage, qui aura +2 au scénario 14 pour accorder le fragment au Pylône.',
              rate: 'l’image s’allume aussi et vous lisez le texte, mais la lumière est beaucoup trop forte. Le personnage est ébloui : -2 à la Perception jusqu’au prochain repos, et pas de bonus.'
            },
            {
              quoi: 'Lire les inscriptions du socle',
              suite: 'La carte du ciel du scénario 11 aide à les déchiffrer. Elles expliquent à quoi sert le Pylône. Leur contenu est dans l’encadré « Les lunes et la corde ».'
            },
            {
              quoi: 'Ne toucher à rien',
              suite: 'Personne n’est ébloui. Mais le groupe ne saura pas dans combien de temps Vaelion arrive.'
            }
          ]}
        />
        <ALire>
          <p>
            Les cercles se mettent à tourner sans bruit. Nirn apparaît sous la coupole, aussi grande que la salle. Un
            point de laiton traverse les champs, au sud de la Cité impériale. Autour de lui, les villages se dédoublent.
            Vous voyez le même village debout et brûlé, puis il n’en reste qu’un. Parfois, c’est le village brûlé.
          </p>
          <p>
            Une autre lumière se détache, petite et dorée. Elle est entre Nirn et vous. Elle a déjà fait plus de la moitié
            du chemin.
          </p>
        </ALire>
        <p>
          Le point de laiton, c’est le Numidium. La lumière dorée, c’est le navire de Vaelion. Si le saboteur Lucan a été
          pris au scénario 11, mort ou vif, le groupe connaît déjà ce vaisseau. Sinon, un allié reconnaît un Oiseau du
          soleil. Il ne voit qu’un mage au monde capable d’en faire voler un, l’archimage Vaelion.
        </p>
        <p>
          D’après les graduations de l’instrument, Vaelion sera là dans une dizaine d’heures. Dites-le bien aux joueurs.
          Ils ont le temps d’ouvrir le puits, puis de se reposer ou de prendre de l’avance. Ils n’auront pas le temps de
          faire les deux.
        </p>
        <RuleBox title="Les lunes et la corde" label="À dire aux joueurs">
          <p>
            Les inscriptions du socle parlent d’une ancre, et cette ancre, ce sont les deux lunes. Elles obligent le monde
            à n’avoir qu’une seule histoire, comme une corde retient un bateau au quai.
          </p>
          <p>
            Le Numidium secoue le bateau. Le géant n’existe que là où plusieurs histoires se mélangent, et il s’arrête
            quand Masser brille au-dessus de lui. Le Pylône peut tendre la corde encore plus fort et l’immobiliser.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Jazhira attend toujours le navire">
        <p>
          Voici le cœur de la soirée. Jouez cette rencontre doucement. Jazhira ne fait pas peur, elle est contente d’avoir
          de la visite.
        </p>
        <ALire>
          <p>
            Vous vous baissez pour passer la porte et vous entrez dans une chambre. Une quarantaine de hamacs pendent le
            long des murs. Plusieurs sont tout petits. Sur un montant de bois, des traits marquent la taille des enfants,
            avec leurs prénoms. Les deux derniers s’appellent Nisha et Zaïra.
          </p>
          <p>
            Au fond, une Khajiite au museau blanc est assise par terre, sous une fresque. Elle recoud un hamac d’enfant en
            fredonnant une berceuse. L’aiguille passe et repasse, mais le trou reste ouvert. Vous voyez la fresque à
            travers son épaule.
          </p>
        </ALire>
        <p>
          « Fermez la porte, ça fait courant d’air, dit-elle sans lever les yeux. Nisha a encore déchiré son hamac juste
          avant de partir. Jazhira lui a dit cent fois de ne pas monter là-dedans avec ses bottes. » Jazhira, c’est elle.
          Elle dit son nom au lieu de dire « je ».
        </p>
        <p>
          Puis elle les voit, et son visage s’éclaire. « Oh, mais vous êtes nouveaux ! Vous venez de Nirn ? Alors vous
          avez vu les nôtres. Ils sont partis chercher du grain. Deux mois, ils ont dit. » Elle pose son ouvrage sur ses
          genoux. « Est-ce qu’ils sont bien arrivés ? »
        </p>
        <p>
          Pendant la traversée, Irius leur a parlé de ce navire. Il a cherché vingt ans dans les archives et n’a trouvé
          aucune trace d’une arrivée. Rappelez-le à la table, puis taisez-vous. C’est aux joueurs de répondre.
        </p>
        <p>
          Un personnage khajiit a +2 pour lui parler, tellement elle est heureuse de voir quelqu’un de son peuple. Donnez
          le même bonus à un personnage qui sort une vraie aiguille et recoud le petit hamac. Elle regarde le trou se
          refermer et ne sait pas pourquoi ça lui fait autant plaisir.
        </p>
        <Choix
          titre="Que lui répondre ?"
          options={[
            {
              quoi: 'Lui dire la vérité',
              test: 'Discours DD 13',
              suite: 'Elle est triste, mais soulagée qu’on lui parle franchement, et elle répond à toutes les questions. Elle montre aussi son geste contre la peur : on touche son pouce avec chaque doigt et on dit chaque fois le prénom de quelqu’un qu’on aime. Grâce à ce geste, un personnage pourra relancer un jet de Sang-froid au scénario 14.',
              rate: 'les mots sont trop brutaux et elle pleure. Elle explique quand même le siège, puis retourne à son hamac et ne répond plus.'
            },
            {
              quoi: 'Lui dire que tout le monde est arrivé',
              test: 'Discours DD 14',
              suite: 'Elle est folle de joie. Quel temps faisait-il ? Qu’est-ce que les petites ont mangé ? Dravi s’est-il excusé pour le retard ? Le menteur va devoir inventer tout ça devant elle. Elle explique le siège, puis ne répond qu’à une seule autre question.',
              rate: 'elle devine tout. « Vous êtes gentils », dit-elle. Elle explique le siège et demande qu’on la laisse seule.'
            },
            {
              quoi: 'Ne pas oser répondre',
              suite: 'Elle comprend tout à leur silence. Elle explique le siège et demande qu’on la laisse seule.'
            }
          ]}
        />

        <BookHeading>La vérité sur le dernier voyage</BookHeading>
        <p>
          « Des siècles », répète-t-elle quand on lui a tout dit. Elle regarde la porte, puis les hamacs. « C’est Jazhira,
          la pilote. C’était à elle de tenir la barre. Mais elle était dans le siège, en bas, alors Dravi l’a tenue à sa
          place. »
        </p>
        <p>
          Elle cherche ses mots. « La voile de gauche avait un défaut. Elle lui a dit d’attendre la réparation. Il a
          répondu que les petites avaient faim. Et il avait raison aussi. »
        </p>
        <p>
          Elle leur demande si le navire serait arrivé avec elle à la barre. Il n’y a pas de jet pour ça. Laissez un
          joueur répondre.
        </p>
        <p>
          Ensuite, elle veut prendre la main de ce personnage, mais ses doigts passent au travers. Elle les regarde un
          moment. « Alors Jazhira aussi est morte. »
        </p>

        <BookHeading>Toute une vie dans le siège</BookHeading>
        <p>
          Jazhira a senti le cristal dans leurs affaires. Elle comprend qu’ils veulent réveiller la machine. Même si elle
          a de la peine, elle ne les laissera pas y aller sans leur parler du siège.
        </p>
        <p>
          « Pour réveiller le pilier, il faut une pierre comme la vôtre. Une fois réveillé, il donne de l’air dans toutes
          les chambres et il tient les lunes bien droites. Mais la pierre ne dure qu’une nuit. Après, il faut quelqu’un
          dans le siège. »
        </p>
        <p>« Et si cette personne se lève ? » demandera un joueur.</p>
        <p>
          « Il s’endort. Au début, ce n’était pas grave, on se relayait tous les soirs. Et puis Dravi a eu besoin de la
          pierre pour le navire. Il restait des enfants dans ces hamacs, il leur fallait de l’air. »
        </p>
        <p>
          Elle hausse les épaules. « On peut fermer l’œil, là-dedans, mais on ne peut pas descendre. Les enfants de
          Jazhira étaient grands. Elle a dit qu’elle voulait bien. Deux mois, ce n’est pas si long. »
        </p>
        <p>
          On lui demandera si elle est restée seule tout ce temps. Elle secoue la tête. « Oh, non. Pas au début. Les
          autres descendaient le soir lui raconter qui s’était fâché avec qui. Le pilier vous nourrit, vous savez, on n’a jamais faim. »
        </p>
        <p>
          Elle regarde les hamacs. « Et puis les gens ont vieilli. Le dernier était très sourd, il fallait tout lui répéter. Après lui,
          Jazhira a chanté. »
        </p>
        <p>
          La fin de son histoire dépend de ce qu’on lui a répondu. Si elle a compris qu’elle est morte : « Un soir, elle
          est morte dans le siège et le pilier s’est arrêté. Elle a voulu le remettre en marche, mais ses mains passent au
          travers. »
        </p>
        <p>
          Si elle a cru au mensonge : « Un soir, elle s’est endormie et le pilier s’est arrêté. Depuis, ses mains glissent
          dessus. Elle doit être fatiguée. » Ne dites rien. Les joueurs comprendront.
        </p>
        <RuleBox title="Le prix du siège de pierre" label="À ne pas manquer">
          <p>
            Vérifiez que toute la table a compris, et redites-le avec vos mots s’il le faut.
          </p>
          <p>
            <strong>Une nuit.</strong> Le fragment réveille le Pylône et fige le géant jusqu’au matin. Personne n’a rien à
            payer.
          </p>
          <p>
            <strong>Pour toujours.</strong> Quelqu’un s’assoit dans le siège et y passe sa vie, ici, sur la lune. S’il se
            lève, le Numidium repart.
          </p>
          <p>
            <strong>Se relayer.</strong> C’est possible, à condition que d’autres refassent un jour le voyage. Jazhira
            aussi attendait un navire.
          </p>
          <p>
            On peut aussi détruire la machine. Jazhira n’a aucune idée de ce qui se passerait ensuite. Les joueurs
            l’apprendront au scénario 15.
          </p>
        </RuleBox>

        <BookHeading>Une promesse à la vieille pilote</BookHeading>
        <p>
          Au moment où ils sortent, Jazhira les rappelle, même si elle ne voulait plus parler. Elle aimerait qu’ils
          cherchent les siens, une fois rentrés. Quelqu’un en Elsweyr, le pays des Khajiits, se souvient peut-être de
          Nisha, de Zaïra ou de Dravi.
        </p>
        <p>
          Si elle a cru au mensonge, elle leur confie juste un message : « Dites aux petites que le hamac est prêt. »
        </p>
        <p>
          Puis elle reprend sa berceuse. Notez la réponse des joueurs, et notez qu’ils ont entendu cette chanson. Gardez
          le reste pour vous : les deux petites filles ont survécu, et une vieille dame l’apprendra aux personnages à la
          fin de la campagne.
        </p>
        <Autrement titre="Si personne n’entre dans le dortoir">
          <p>
            Faites entendre quelqu’un qui fredonne derrière la petite porte. Si les joueurs n’y vont vraiment pas, Jazhira
            viendra les trouver au scénario 15 pour leur parler du siège.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les rêves sucrés de la serre">
        <p>
          Derrière l’arche, des bacs de terre sont encore alignés, avec le nom des légumes sur de petites planches. Cette
          serre nourrissait vingt personnes. Ils étaient quarante.
        </p>
        <p>
          Les Khajiits y faisaient aussi pousser de quoi fabriquer du sucrelune, un sucre qui donne des visions. Avec les
          siècles, le sucre a formé des cristaux sur les murs, et de l’air est resté pris dedans. Quand on souffle dessus,
          ils fondent et libèrent cet air.
        </p>
        <Choix
          options={[
            {
              quoi: 'Souffler sur les cristaux',
              test: 'Sang-froid DD 13 pour chacun',
              suite: 'La lanterne regagne 2 crans en tout, sans dépasser sa réserve de départ. Le personnage a un goût de sucre dans la bouche et voit danser quelques couleurs.',
              rate: 'la lanterne regagne quand même ses 2 crans, mais le personnage voit la vie qu’il aurait eue si on ne l’avait jamais arrêté.'
            },
            {
              quoi: 'Regarder sans toucher',
              suite: 'Il n’y a aucun danger. La visite coûte 1 cran, comme partout.'
            }
          ]}
        />
        <p>
          Si un personnage a cette vision, demandez à son joueur de la décrire en deux ou trois phrases. Dans quelle
          maison est-il ? Qui est assis à table avec lui ? Que lui demande-t-on en souriant ? C’est une vie heureuse.
          Aucun de ses compagnons n’y est, il ne les a jamais rencontrés.
        </p>
        <p>
          La vision s’efface quand quelqu’un lui prend le bras. Ne faites aucun commentaire, mais notez les mots exacts du
          joueur. Au scénario 14, Vaelion proposera cette vie à son personnage. S’il y a eu plusieurs visions, gardez la
          plus tentante.
        </p>
        <Autrement titre="Si un personnage a la confiance du greffier fantôme">
          <p>
            Au scénario 11, dans la bibliothèque, il a dit la vérité au greffier et gagné +2 à un jet de Sang-froid. S’il
            s’en sert ici, il ne l’aura plus devant le Pylône.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="La dernière porte avant le Pylône">
        <p>
          Quelques marches descendent sous le grand instrument. En bas, une porte de pierre ronde se dresse comme une
          meule. Elle s’est fermée toute seule le soir où la machine s’est arrêtée, et elle a gardé l’air du puits.
        </p>
        <p>
          Des anneaux gravés de lunes lui servent de serrure. On les tourne jusqu’à la lune d’aujourd’hui. La nouvelle
          lune est pour demain, donc il faut chercher un croissant si mince qu’on le voit à peine.
        </p>
        <Choix
          options={[
            {
              quoi: 'Aligner les anneaux',
              test: 'Savoir (ciel et étoiles) ou Crochetage DD 14',
              suite: 'La porte s’ouvre et on pourra la refermer derrière soi. Vaelion devra la forcer, et le groupe aura 1 tour d’avance de plus au scénario 14.',
              rate: 'un anneau se fausse. La porte s’ouvre au bout d’une heure et ne se referme plus. Le groupe perd 1 cran.'
            },
            {
              quoi: 'La forcer au pied-de-biche',
              suite: 'C’est rapide et ça marche. Les anneaux se brisent et la porte restera ouverte derrière eux.'
            },
            {
              quoi: 'Préparer une barricade',
              suite: 'Possible seulement si le saboteur Lucan a été pris vivant au scénario 11. Il a dit que Vaelion viendrait, et le groupe a emporté des câbles. Un joueur raconte comment son personnage les tend en haut du puits et y entasse des pierres. Le groupe gagne 1 tour d’avance, en plus de celui de la porte.'
            }
          ]}
        />
      </BookSection>

      <Adversaires
        titre="Si l’on en vient aux armes"
        liste={[
          { nom: 'Veilleur au casque vide', nombre: 'deux', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Les gardes du couloir, avec le profil du mort gardien. La Guérison leur inflige +1d6 dégâts. Ils s’arrêtent dès qu’on dit « Relève ».' }
        ]}
      />

      <BookSection title="Au bord du puits">
        <p>
          Gardez vingt minutes pour cette dernière scène. Les joueurs vont souffler, au sens propre, et prendre la grande
          décision de la soirée.
        </p>
        <ALire>
          <p>
            La porte ronde roule sur le côté et un souffle froid vous arrive au visage. C’est du vent. Vous n’en aviez pas
            senti depuis Nirn. Il file entre les bras de l’instrument et remonte le couloir. La flamme de la lanterne se
            couche, puis se redresse. Vous respirez sans elle.
          </p>
          <p>
            Devant vous s’ouvre un trou très large. Des paliers de pierre s’enfoncent dans le noir. Tout au fond, une
            lumière pâle bat lentement. Dans son coffret, votre cristal bat au même rythme.
          </p>
        </ALire>
        <p>
          Rangez la feuille des crans. Il y a de l’air dans tout l’observatoire pour plusieurs jours. Dans le dortoir, les
          petits hamacs se balancent.
        </p>
        <p>
          Et là, le coffret se met à parler. Le fragment résonne avec la grosse pierre du navire, et on entend la voix
          d’Irius, resté à bord. Si Irius est mort, c’est la jeune Aude qui parle.
        </p>
        <p>
          « Vous m’entendez ? Vraiment ? D’accord. Écoutez, il y a une lumière dorée dans le ciel. Elle grossit et elle
          vient droit sur nous. C’est l’archimage, je ne vois pas qui d’autre. Il lui faut votre cristal. »
        </p>
        <p>
          La voix se coupe, puis revient. « Demain, plus de lune, et plus rien n’arrête le géant. Il faut réveiller la
          machine cette nuit. Si vous descendez maintenant, vous y serez avant lui. Si vous n’en pouvez plus,
          reposez-vous, mais il arrivera juste derrière vous. Alors ? Qu’est-ce que vous faites ? »
        </p>
        <p>
          Les joueurs voudront peut-être lui raconter Jazhira et le siège. Il ne répond pas tout de suite. « Elle est
          restée longtemps toute seule ? » demande-t-il enfin.
        </p>
        <Choix
          titre="Descendre ou dormir"
          options={[
            {
              quoi: 'Descendre tout de suite',
              prix: 'pas de repos',
              suite: 'Ils gardent leurs blessures et la Magie qui leur reste. Au scénario 14, ils auront 1 tour d’avance de plus devant la machine. Il s’ajoute à ceux de la porte et de la barricade.'
            },
            {
              quoi: 'Rentrer dormir au vaisseau',
              prix: 'l’avance est perdue',
              suite: 'Chacun retrouve toute sa Santé et toute sa Magie. Helvion, s’il est là, rend 1 point de Coque au navire. Si la Coque était à 1, elle passe à 2 et le navire pourra repartir.'
            },
            {
              quoi: 'Dormir dans les hamacs',
              prix: 'l’avance est perdue',
              suite: 'Chacun retrouve toute sa Santé et toute sa Magie, mais personne ne répare le navire. Si le groupe a rencontré Jazhira, elle veille sur eux en fredonnant. Des pas les réveillent, là-haut, du côté de la porte aux deux lunes. Vaelion est entré.'
            }
          ]}
        />
        <Autrement titre="Si le groupe est déjà rentré au vaisseau">
          <p>L’avance est déjà perdue et ils n’ont plus le temps de dormir. Il faut descendre.</p>
        </Autrement>
        <p>
          Les personnages se tiennent maintenant au bord du trou. Derrière eux, quelqu’un s’est arrêté en haut des
          marches. C’est Jazhira. Elle a quitté son dortoir et pose une main sur la pierre, qu’elle ne sent plus.
        </p>
        <p>
          « Il fait froid, en bas. Le jour où Jazhira s’est assise, elle n’avait pas pris de couverture. Prenez-en une. »
        </p>
        <p>
          Elle ne regarde personne en particulier. Demandez aux joueurs qui prend la couverture, puis qui saute le
          premier. Quand un personnage s’élance vers le premier palier, arrêtez la séance. Le scénario 14 reprend dans le
          puits.
        </p>
        <Autrement titre="Si le groupe n’a jamais vu Jazhira">
          <p>
            Personne ne vient. On entend seulement une berceuse, très faible, derrière la petite porte basse. Finissez sur
            le premier saut.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce que le groupe emporte dans le puits">
        <p>
          Cochez ce qui s’est passé à votre table. Presque tout servira dès la prochaine séance. Chaque personnage gagne
          aussi +1 dans une compétence qu’il a utilisée ce soir.
        </p>
        <Bilan
          lignes={[
            { fait: 'La porte a été ouverte avec le fragment.', change: 'Vaelion a vu la lumière. Ses gardes et lui agiront les premiers au combat.', quand: 'Scénario 14' },
            { fait: 'Le groupe s’est battu contre les gardes morts.', change: 'Les lames de pierre tournent dans le puits. Il faudra passer entre elles.', quand: 'Scénario 14' },
            { fait: 'La mesure de l’observatoire est réussie.', change: 'Un personnage choisi par la table a +2 pour accorder le fragment au Pylône.', quand: 'Scénario 14' },
            { fait: 'Jazhira a appris la vérité, et le jet était réussi.', change: 'Son geste contre la peur permet de relancer un jet de Sang-froid.', quand: 'Scénario 14' },
            { fait: 'Jazhira sait qu’elle est morte.', change: 'Elle pourra tenir compagnie à la personne qui resterait sur Masser.', quand: 'Scénario 15' },
            { fait: 'Le groupe n’a pas rencontré Jazhira.', change: 'Elle viendra elle-même expliquer le siège.', quand: 'Scénario 15' },
            { fait: 'Un personnage a promis de chercher les gens du navire.', change: 'Il ira en Elsweyr, où quelqu’un connaît encore la berceuse.', quand: 'Épilogues du scénario 15' },
            { fait: 'Un personnage a eu une vision dans la serre.', change: 'Vaelion lui proposera cette vie. Gardez les mots exacts du joueur.', quand: 'Scénario 14' },
            { fait: 'Vedran a été rattrapé.', change: 'Il pense leur devoir la vie. Il acceptera de prendre le siège si on le lui demande.', quand: 'Scénario 15' },
            { fait: 'Vedran a disparu au-dessus du cratère.', change: 'Il manquera au combat. Quelqu’un devra rapporter sa chevalière à sa fille, en Morrowind.', quand: 'Scénarios 14 et 15' },
            { fait: 'Helvion ou Corvus a disparu à la place de Vedran.', change: 'Il est mort. Retirez-le des scènes suivantes et donnez ses répliques à Calara ou à Silene.', quand: 'Scénarios 14 et 15' },
            { fait: 'Les anneaux de la porte ronde sont alignés.', change: 'On peut la refermer. 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Une barricade barre le haut du puits.', change: 'Vaelion devra la dégager. 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe est descendu sans se reposer.', change: 'Il garde ses blessures. 1 tour d’avance.', quand: 'Scénario 14' },
            { fait: 'Le groupe a dormi, ou il est rentré remplir la lanterne.', change: 'Il n’a pas ce tour d’avance. S’il a dormi, toute la Santé et toute la Magie sont revenues.', quand: 'Scénario 14' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
