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

export const metadata: Metadata = { title: 'La Lumière du Pylône' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/the-aetherius-pylon">
      <BookSection title="L’essentiel">
        <p>
          C’est la grande bataille de la campagne, et elle se passe sur la lune. Un géant de métal, le Numidium, marche sur l’Empire et écrase les villes sur son passage. Aucune armée ne peut l’arrêter. Il existe pourtant une très vieille machine qui en est capable, le Pylône d’Aetherius. Elle est cachée sous le sol de Masser, la grande lune rouge.
        </p>
        <p>
          Les personnages ont fait le voyage dans un vaisseau volant. Ils viennent d’ouvrir la porte d’un puits très profond, et le Pylône est tout au fond. Il dort. Pour le réveiller, il faut une clé, et ils l’ont déjà : c’est un petit cristal bleu qu’ils ont trouvé dans une ruine, au scénario 6. Dans toute la campagne, on l’appelle « le fragment ».
        </p>
        <p>
          Le grand méchant arrive juste derrière eux. Vaelion Sul est un mage haut-elfe, et c’est lui qui a reconstruit le géant. Il a besoin de la machine lui aussi, mais il n’a pas la clé. Il va d’abord essayer de convaincre les personnages de le laisser faire. S’ils refusent, il se battra.
        </p>
        <p>
          Les joueurs n’ont pas besoin de le tuer pour gagner. Ils doivent réussir six gestes sur la machine pendant que Vaelion essaie de les en empêcher. À la sixième réussite, le Pylône se réveille, le géant s’arrête et la bataille est finie.
        </p>
      </BookSection>

      <BookSection title="Qui est Vaelion Sul et ce qu’il veut">
        <p>
          Les joueurs connaissent <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj> sans l’avoir jamais vu. Son nom était en bas d’un ordre, dans les papiers trouvés la nuit de leur évasion. Plus tard, pendant la bataille du port d’Anvil, ils ont entendu sa voix, qu’il faisait porter par magie dans toute la ville. Ce soir, ils le rencontrent enfin, et vous allez le jouer pendant presque toute la séance. Prenez donc le temps de le comprendre.
        </p>
        <p>
          Vaelion était professeur de magie à Alinor, la capitale des Hauts-Elfes. Il y a une soixantaine d’années, son peuple a fait la guerre à l’Empire. On l’appelle la Grande Guerre. L’armée lui a demandé ses meilleurs élèves, et il en a choisi soixante lui-même. Quatre sont revenus. Ils ne l’ont plus jamais quitté, et ce soir, ce sont eux qui le protègent.
        </p>
        <p>
          Il a passé des années à chercher à qui la faute. Il en a d’abord voulu aux généraux. Puis il a pensé à Tiber Septim, l’homme qui a fondé l’Empire il y a des siècles. Si l’Empire n’avait jamais existé, il n’y aurait pas eu de guerre, et ses élèves seraient encore vivants. Depuis ce jour-là, il cherche comment effacer l’Empire.
        </p>
        <p>
          Il est devenu l’archimage du Thalmor, le parti qui gouverne les Hauts-Elfes, et il a trouvé la solution dans de vieux livres. Le Pylône commande les deux lunes, et ce sont les lunes qui obligent le monde à n’avoir qu’une seule histoire. Imaginez un bateau attaché au quai par une corde : le bateau, c’est le monde, et la corde, ce sont les lunes. Avec le Pylône, on peut détacher la corde et l’attacher à une autre histoire. Vaelion a choisi une histoire où personne n’a fondé l’Empire.
        </p>
        <p>
          Le Numidium lui sert à desserrer le nœud. Partout où le géant passe, plusieurs histoires du monde se mélangent, et la vraie devient plus facile à changer.
        </p>
        <p>
          D’habitude, le géant s’arrête quand Masser brille au-dessus de lui. Mais cette nuit, il ne reste qu’un mince croissant de lune, et demain ce sera la nouvelle lune : on ne verra plus Masser du tout. Il faut donc que le Pylône soit réveillé cette nuit.
        </p>
        <p>
          Vaelion sait que son géant a tué beaucoup de gens. Il se dit que ce n’est pas grave, puisqu’ils seront en vie dans l’autre histoire. Il pense moins à tous ceux qui n’y seront pas, parce que leurs parents ne se seraient jamais rencontrés sans l’Empire. C’est le gros défaut de son plan, et les joueurs peuvent le lui dire en face.
        </p>
        <RuleBox title="L’ancre de chaque personnage" label="À préparer">
          <p>
            Au scénario 12, quand le vaisseau a décollé, vous avez demandé à chaque joueur quel lieu ou quelle personne son personnage cherchait des yeux, en bas. On appelle ça son ancre. Elle va servir ce soir. Quand la machine embrouille l’esprit d’un personnage, un compagnon peut lui crier le nom de son ancre pour le ramener à lui.
          </p>
          <p>
            Vérifiez que chacun en a une. Si ce n’est pas le cas, posez la question maintenant : à qui ou à quoi pense ton personnage quand il a envie de rentrer chez lui ?
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Ce qu’il faut préparer avant la séance">
        <p>
          Les personnages arrivent au Pylône avant Vaelion. Pendant quelques tours, ils pourront donc travailler sur la machine sans que personne les attaque. Un tour, c’est le temps que chaque joueur fasse une action, comme en combat.
        </p>
        <p>
          Le nombre de tours dépend de ce que le groupe a fait dans les scénarios précédents. Reprenez vos notes et faites le compte.
        </p>
        <RuleBox title="Combien de tours avant l’arrivée de Vaelion" label="Règle">
          <p>
            Le groupe a <strong>1 tour</strong> d’avance dans tous les cas. Ajoutez ou retirez ensuite ce qui suit.
          </p>
          <p>
            <strong>+1 tour</strong> si le groupe est descendu dans le puits dès qu’il l’a ouvert, sans dormir et sans être repassé par le vaisseau.
          </p>
          <p>
            <strong>+1 tour</strong> si le groupe a ouvert la porte du puits en alignant ses anneaux, à la fin du scénario 13. Une porte ouverte de cette façon peut se refermer. Le groupe l’a refermée derrière lui, et Vaelion perd du temps à la forcer.
          </p>
          <p>
            <strong>+1 tour</strong> si le groupe a construit une barricade en haut du puits. Il fallait pour ça avoir pris vivant Lucan Meroval, un saboteur du Thalmor, au scénario 11.
          </p>
          <p>
            <strong>-1 tour</strong> si une marque magique brille encore sur la porte du vaisseau. Un démon l’a gravée pendant le voyage, au scénario 12. Vaelion n’a eu qu’à suivre sa lueur.
          </p>
          <p>
            Si vous arrivez à 0, Vaelion entre juste après la description de la salle.
          </p>
        </RuleBox>

        <BookHeading>Est-ce que Vaelion a pu se préparer ?</BookHeading>
        <p>
          Il y a deux façons pour lui d’avoir su d’avance où se poser. Au scénario 13, si le groupe a ouvert la première porte avec le fragment, un rayon de lumière est monté dans le ciel et Vaelion l’a vu. Aux scénarios 7 et 8, le Thalmor a aussi pu voler ou recopier la tablette de l’Airain creux, la plaque de métal où est gravée la route de Masser.
        </p>
        <p>
          Si l’une de ces deux choses est arrivée, Vaelion et ses gardes agiront avant tous les joueurs au premier tour du combat.
        </p>
        <p>
          Vérifiez aussi si le Thalmor a emporté des plaques de verre de garde, au scénario 11. C’est un verre enchanté qui protège les navires pendant le voyage entre les mondes. Le navire de Vaelion s’appelle l’Oiseau du soleil, et il va tirer sur la salle pendant la bataille. Avec ce verre, il est plus solide et il tirera deux fois au lieu d’une.
        </p>

        <BookHeading>Les alliés qui sont descendus avec le groupe</BookHeading>
        <p>
          Au scénario 13, les joueurs ont choisi quels alliés les accompagnaient. Chacun peut les aider une fois pendant la bataille. Il suffit qu’un joueur le lui demande, et ça ne coûte pas d’action. Le reste du temps, les alliés restent à l’abri et l’ennemi ne s’occupe pas d’eux.
        </p>
        <RuleBox title="Ce que chaque allié peut faire" label="Règle">
          <p>
            Certains alliés donnent « une réussite ». C’est un des six gestes à accomplir sur la machine, et on vous explique lesquels un peu plus bas.
          </p>
          <p>
            <strong><Pnj slug="magister-calara-vorian">Calara Vorian</Pnj></strong> est une grande mage de l’Empire. Elle étudie ce genre de cristal depuis quarante ans. Elle donne une réussite sur le fragment.
          </p>
          <p>
            <strong><Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj></strong> est l’artisan qui répare le vaisseau. Il donne une réussite sur les anneaux.
          </p>
          <p>
            <strong><Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj></strong> est l’envoyé des Elfes noirs, et il sait se battre. Il occupe un garde jusqu’à la fin du combat.
          </p>
          <p>
            <strong><Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj></strong> est une espionne. Elle surveille les murs, et vous n’avez pas besoin d’attendre qu’on l’appelle : elle aura une scène à elle au deuxième tour du combat.
          </p>
          <p>
            <strong><Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj></strong> est le savant de l’expédition. Il est resté à bord du vaisseau, mais on entend sa voix sortir du fragment. Il donne +2 à un jet de Sang-froid.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="La descente dans le puits">
        <p>
          La séance commence en haut du puits. Les personnages arrivent d’un vieil observatoire bâti juste au-dessus, et ils viennent d’ouvrir la porte de pierre ronde qui le séparait du puits. Jusqu’ici, il leur fallait une lanterne magique pour respirer. Elle ne sert plus à rien, parce que le puits est plein d’air.
        </p>
        <p>
          C’est un grand trou rond, de dix mètres de large et quarante de profondeur. Trois paliers de pierre sont accrochés à la paroi, un en haut, un au milieu et un tout en bas. Il n’y a pas d’escalier. Mais sur la lune on tombe très lentement, alors on descend en sautant d’un palier à l’autre.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="puits" />
        <p>
          Entre le palier du haut et celui du bas, quatre grandes lames de pierre sortent des murs. Les gens qui ont construit cet endroit les ont mises là contre les voleurs. Un volant de pierre, sur le premier palier, sert à les mettre en marche et à les arrêter.
        </p>
        <p>
          Regardez vos notes du scénario 13. Dans le couloir de l’observatoire, le groupe a croisé deux gardes morts qui tournaient encore. S’il ne les a pas combattus, les lames ne bougent pas et tout le monde descend sans faire de jet. S’il s’est battu contre eux, l’un d’eux a tiré la chaîne d’alarme et les lames balaient tout le puits.
        </p>
        <p>
          Si les lames dorment, un joueur aura peut-être l’idée de les mettre en marche pour gêner Vaelion. C’est possible, avec le volant. Jouez alors le troisième choix.
        </p>
        <Choix
          options={[
            {
              quoi: 'Sauter entre les lames',
              test: 'Athlétisme DD 14',
              suite: 'Chaque personnage fait son jet. Il regarde passer la lame, il compte dans sa tête et il saute au bon moment. Les lames continuent de tourner derrière le groupe, et Vaelion y perdra un garde en descendant.',
              rate: 'une lame le frappe au passage et lui inflige 1d10 dégâts. Il arrive quand même en bas.'
            },
            {
              quoi: 'Arrêter les lames avec le volant',
              test: 'Crochetage DD 15',
              suite: 'Les lames s’immobilisent. Tout le monde descend sans danger, et le groupe pourra remonter sans danger lui aussi.',
              rate: 'le volant repart en arrière et cogne le personnage dans les côtes. Il reçoit 1d6 dégâts et les lames tournent toujours.'
            },
            {
              quoi: 'Laisser tourner les lames pour gêner Vaelion',
              test: 'Athlétisme DD 14 pour le dernier',
              suite: 'Un personnage reste au volant et bloque les lames pendant que les autres descendent. Ensuite, il les remet en marche et il saute à son tour, en faisant son jet. Vaelion devra passer entre les lames et il y perdra un garde. Prévenez les joueurs que le groupe devra repasser par là pour ressortir.',
              rate: 'une lame frappe le personnage. Il reçoit 1d10 dégâts, mais il arrive en bas et les lames tournent bien.'
            }
          ]}
        />
        <p>
          Sur le dernier palier, on passe sous une arche pour entrer dans la salle du Pylône. Une phrase est gravée dessus : « Ici, ce que vous dites est entendu. » Dites tout de suite aux joueurs ce que ça signifie. Quand quelqu’un ment dans cette salle, la lumière de la machine pâlit, et tout le monde le voit. Ça vaut pour eux et pour Vaelion.
        </p>
      </BookSection>

      <BookSection title="La salle du Pylône">
        <ALire>
          <p>
            Vous entrez dans une salle ronde, si haute que vous n’en voyez pas le plafond. Au milieu se dresse une colonne de cristal et de métal, plus large qu’une tour de garde. Trois anneaux de pierre flottent autour, à hauteur d’épaule. Des rayons dorés partent de la colonne et vont toucher les murs, où des lunes gravées s’allument puis s’éteignent.
          </p>
          <p>
            Au pied de la colonne, il y a un vieux siège de pierre, et quelqu’un y est encore assis. C’est un squelette de Khajiite, tout petit, avec un châle bleu sur les épaules. Des petits traits sont gravés tout autour, par paquets de sept, jusque sur le sol. Une lueur blanche passe sur vos visages, l’un après l’autre, et la machine se met à bourdonner.
          </p>
        </ALire>
        <Plan id="act-iv/the-aetherius-pylon" cle="salle" />
        <p>
          Montrez ce plan aux joueurs. La colonne, au milieu, c’est le Pylône. La salle fait trente mètres de large et on n’y entre que par l’arche, au sud. Expliquez ensuite à quoi sert chaque chose.
        </p>
        <p>
          <strong>Les trois anneaux</strong> tournent autour de la colonne quand on les pousse avec l’épaule. Il faut les arrêter au bon endroit, et les lunes gravées sur les murs montrent où.
        </p>
        <p>
          <strong>L’encoche</strong> est un trou grand comme un pouce, creusé dans la colonne, du côté est. C’est là que va le fragment. Le cristal vibre dès qu’on l’en approche. Le personnage qui s’en occupe doit rester devant l’encoche, et il n’a rien pour s’abriter.
        </p>
        <p>
          <strong>Les six rayons</strong> brûlent. On passe dessous en se baissant, sans jet. Mais si quelqu’un est poussé dans un rayon, ami ou ennemi, il reçoit 1d10 dégâts et son armure ne le protège pas.
        </p>
        <p>
          <strong>Le siège</strong> ne sert à rien ce soir, mais décrivez-le bien, parce qu’il sera très important au scénario 15. C’était celui de Jazhira, une pilote khajiite. Les personnages ont peut-être rencontré son fantôme dans l’observatoire, avec le même châle. Elle a passé sa vie dans ce siège pour garder la machine éveillée, elle gravait un trait par jour, et elle y est morte.
        </p>
        <p>
          Elle leur a peut-être fait emporter une couverture. Si un joueur veut la poser sur elle, laissez-le faire. Ça ne prend pas d’action.
        </p>
      </BookSection>

      <BookSection title="Comment réveiller le Pylône">
        <p>
          Dessinez six cases sur une feuille et posez-la au milieu de la table. Chaque geste réussi sur la machine remplit une case. Quand les six sont pleines, le Pylône est réveillé et les joueurs ont gagné.
        </p>
        <RuleBox title="Les six cases à remplir" label="Règle">
          <p>
            <strong>Il y a trois étapes, et chacune prend deux cases.</strong> Il faut pousser les anneaux deux fois, accorder le fragment deux fois, puis penser deux fois au vrai monde. On appelle cette dernière étape « l’esprit ».
          </p>
          <p>
            <strong>L’ordre.</strong> Les anneaux et le fragment se font dans l’ordre qu’on veut, ou en même temps. L’esprit vient toujours en dernier, quand les quatre premières cases sont pleines.
          </p>
          <p>
            <strong>Un geste prend une action.</strong> Le personnage qui travaille sur la machine ne peut donc pas attaquer dans le même tour.
          </p>
          <p>
            <strong>On remplit une case par tour au maximum.</strong> Plusieurs personnages peuvent essayer dans le même tour pour avoir plus de chances, mais une seule réussite compte. Les réussites données par les alliés s’ajoutent à celle-là.
          </p>
          <p>
            <strong>Si le jet est raté de 1 à 4 points,</strong> la case se remplit quand même, mais le personnage le paie. Il perd 1d6 de Santé ou un objet.
          </p>
          <p>
            <strong>Si le jet est raté de 5 points ou plus,</strong> la case reste vide et il arrive un ennui. Il est écrit à la ligne « Raté » de chaque geste, juste en dessous.
          </p>
          <p>
            <strong>À la quatrième case, le Pylône se met à chanter.</strong> On l’entend jusqu’à la surface. Si Vaelion n’est pas encore là, il comprend ce qui se passe. Il fait sauter la porte et tout ce qui le retient, et il entre aussitôt, même s’il restait des tours d’avance.
          </p>
        </RuleBox>
        <Choix
          titre="Les trois gestes"
          options={[
            {
              quoi: 'Pousser un anneau',
              test: 'Athlétisme ou Crochetage DD 15',
              suite: 'L’anneau tourne et se bloque au bon endroit, avec un bruit de porte de château.',
              rate: 'l’anneau revient d’un coup et jette le personnage dans un rayon. Il reçoit 1d10 dégâts. Un compagnon juste à côté peut le rattraper avant, s’il ne s’est pas encore déplacé pendant ce tour.'
            },
            {
              quoi: 'Accorder le fragment',
              test: 'Altération ou Savoir (ciel ou Dwemers) DD 15',
              suite: 'Le personnage tourne doucement le cristal dans l’encoche, comme on accorde un luth. La colonne change de note.',
              rate: 'le cristal saute de l’encoche et part flotter dans la salle. Le prochain qui agit, ami ou ennemi, peut l’attraper en se déplaçant. Si c’est un garde qui l’a, un personnage peut le lui arracher avec un jet de Combat au contact, d’Athlétisme ou de Vol à la tire. Le chiffre à atteindre est la Garde du garde.'
            },
            {
              quoi: 'Penser au vrai monde (l’esprit)',
              test: 'Sang-froid DD 15',
              suite: 'Le personnage pose la main sur la colonne et pense au monde qu’il connaît. Son joueur raconte un petit détail de Nirn, leur monde, que le personnage a vu pendant la campagne. C’est comme ça que la machine sait à quelle histoire attacher la corde.',
              rate: 'le personnage voit deux versions de ce détail et ne sait plus laquelle est la vraie. Il a -2 à tous ses jets, jusqu’à ce qu’un compagnon lui crie le nom de son ancre. Crier ne coûte pas d’action.'
            }
          ]}
        />

        <BookHeading>Les bonus gagnés dans les scénarios précédents</BookHeading>
        <p>
          Regardez dans vos notes si le groupe a droit à un de ces coups de pouce, et rappelez-les aux joueurs. Ils ne penseront pas tous à les demander.
        </p>
        <RuleBox title="Qui a droit à quoi" label="Rappel">
          <p>
            <strong>+2 pour accorder le fragment.</strong> Au scénario 13, le groupe a pu remettre en marche le grand instrument de l’observatoire. S’il a réussi, la table a choisi un personnage, et c’est lui qui a ce bonus.
          </p>
          <p>
            <strong>+2 à un jet de Sang-froid.</strong> Au scénario 11, un greffier fantôme demandait la vérité dans une bibliothèque. Le personnage qui la lui a dite a ce bonus, s’il ne s’en est pas déjà servi.
          </p>
          <p>
            <strong>Un jet de Sang-froid à relancer.</strong> Au scénario 13, le fantôme de Jazhira a pu montrer au groupe un geste contre la peur. Dans ce cas, un personnage peut relancer un jet.
          </p>
          <p>
            <strong>Un autre jet de Sang-froid à relancer.</strong> Au scénario 10, le groupe a pu sauver Livia, une messagère de l’Empire. Si elle est vivante, un personnage pense à elle et relance son jet.
          </p>
          <p>
            Sur un même jet, on ne prend qu’un seul de ces +2 et une seule relance. L’aide d’un compagnon s’ajoute.
          </p>
        </RuleBox>

        <BookHeading>Les premiers tours sans ennemi</BookHeading>
        <p>
          Jouez maintenant les tours d’avance, un par un. À chaque tour, un ou deux personnages travaillent sur la machine. Les autres peuvent les aider, ce qui donne +2 au jet, ou choisir où ils se placeront pour la bataille.
        </p>
        <p>
          À la fin de chaque tour, remplissez la case si quelqu’un l’a gagnée. Ensuite, faites entendre un bruit qui vient du puits, pour que les joueurs sentent que l’ennemi approche. Au premier tour, quelqu’un déplace des pierres, tout là-haut. Au tour suivant, on entend des voix.
        </p>
        <Autrement titre="Si le fragment est resté au vaisseau">
          <p>
            Le groupe est peut-être descendu sans le cristal. Dans ce cas, Corvus arrive en courant, tout essoufflé, avec le coffret dans les bras. C’est le plus jeune des mages qui étaient restés à bord. Il donne le coffret et il remonte se cacher dans l’observatoire. Le groupe a perdu un tour d’avance à l’attendre.
          </p>
          <p>
            Si Corvus est mort au scénario 13, c’est Aude, une autre jeune mage du bord, qui apporte le coffret.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Vaelion Sul arrive et veut discuter">
        <p>
          Quand les tours d’avance sont finis, on entend des pas dans le puits. Vaelion passe sous l’arche avec ses trois gardes. C’est un très grand Haut-Elfe, maigre, avec des cheveux blancs attachés dans le cou. Le bas de sa robe ivoire est gris de cendre. Il lève les yeux vers la colonne, et pendant un moment il oublie qu’il n’est pas seul.
        </p>
        <p>
          « Onze ans que j’étudie cet endroit. Je ne pensais pas qu’il serait si beau. » Il fait signe à ses gardes de ne pas bouger. Puis il voit le cristal. « Je l’ai fait chercher partout, et c’est vous qui me l’apportez. Est-ce qu’on peut se parler, avant de faire une bêtise ? »
        </p>
        <p>
          Il est sincère, et il est aussi très fatigué, parce qu’il a fait voler son navire jusqu’ici avec sa seule magie. Mais il a une autre raison de discuter. Il a besoin que les anneaux et le fragment soient en place, et les personnages sont en train de le faire pour lui. Tant qu’ils travaillent à ces deux étapes, ça l’arrange.
        </p>
        <p>
          La dernière étape, l’esprit, c’est autre chose. La personne qui pose la main sur la colonne choisit l’histoire du monde, et Vaelion veut que ce soit lui. C’est pour ça qu’il finira par attaquer.
        </p>
        <p>
          Les trois gardes sont d’anciens élèves à lui. Il en avait envoyé soixante à la guerre et quatre sont rentrés. Ces trois-là en font partie, et le quatrième est resté dans le navire pour le tenir en l’air. Si les lames du puits en ont tué un, il n’en reste que deux, et Vaelion a du sang sur sa manche. « Elle s’appelait Nirya, dit-il. Elle avait survécu à la guerre. »
        </p>
        <p>
          Regardez si la <Pnj slug="justiciar-larethil">justicière Larethil</Pnj> est sortie libre du scénario 11. C’est l’officière du Thalmor qui commandait l’attaque de la prison, au tout début de la campagne. Si elle est libre, elle est venue avec Vaelion et elle remplace un des trois gardes, qui est resté dans le navire. Les joueurs la reconnaissent tout de suite.
        </p>

        <BookHeading>Ce que Vaelion répond aux joueurs</BookHeading>
        <p>
          Jouez une vraie discussion, et laissez les joueurs chercher leurs arguments. Vaelion ne cache rien. Il commence par dire ce qu’il est venu faire.
        </p>
        <p>
          « Je vais choisir une histoire où Tiber Septim n’a jamais fondé l’Empire. Il n’y a pas de guerre et mes élèves sont en vie. Les gens que vous avez perdus aussi, peut-être. »
        </p>
        <p>
          Si les joueurs lui parlent des villes que son géant a écrasées, il ne nie pas. « Oui. Et il y a eu beaucoup de villages, aussi. Laissez-moi finir, et ce soir tous ces gens dormiront chez eux. »
        </p>
        <p>
          S’ils lui demandent de quel droit il décide pour tout le monde, il leur retourne la question. « Vous avez perdu quelqu’un, vous aussi. Si on vous donnait le moyen de le revoir, vous iriez demander la permission ? »
        </p>
        <p>
          Un joueur pensera peut-être aux gens qui n’existeront pas dans l’autre histoire, comme les enfants nés de deux personnes qui ne se seraient jamais croisées. C’est la seule question qui le gêne, et il met du temps à répondre. « Ils ne souffriront pas. Ils n’auront jamais existé. »
        </p>
        <p>
          Si la mage Calara est descendue avec le groupe, elle n’en croit pas ses oreilles. « Vous vous entendez parler ? »
        </p>
        <p>
          « Oui, magistère, répond Vaelion. J’ai eu soixante élèves, et eux ont souffert. »
        </p>
        <p>
          La discussion dure un tour. Pendant qu’un personnage parle avec Vaelion, les autres ont le droit d’agir.
        </p>
        <Choix
          titre="Pendant que Vaelion parle"
          options={[
            {
              quoi: 'Continuer à travailler sur la machine',
              suite: 'Les anneaux et le fragment se jouent comme avant. Vaelion voit très bien ce qu’ils font et il les laisse faire. Si le Pylône se met à chanter, il sourit et il finit sa phrase.'
            },
            {
              quoi: 'Faire durer la discussion',
              test: 'Discours DD 16',
              suite: 'Vaelion reste un tour de plus à discuter. Le personnage a +2 à ce jet s’il lui a parlé des gens qui n’existeraient plus.',
              rate: 'Vaelion en a assez. Le combat commence à la fin de ce tour.'
            },
            {
              quoi: 'Poser la main sur la colonne',
              suite: 'C’est le geste de la dernière étape, celui que Vaelion se réserve. Il s’arrête au milieu d’un mot et il attaque. Le combat commence.'
            },
            {
              quoi: 'Attaquer les premiers',
              suite: 'Vaelion s’y attendait, donc il n’y a pas d’effet de surprise. Le combat commence, et le groupe a perdu un tour où il aurait pu travailler tranquillement.'
            }
          ]}
        />

        <BookHeading>Vaelion propose une autre vie à un personnage</BookHeading>
        <p>
          Avant la fin de la discussion, Vaelion se tourne vers un seul personnage et lui fait une offre. Choisissez bien lequel. Au scénario 13, dans la serre de l’observatoire, un personnage a peut-être eu une vision : il a vu la vie qu’il aurait eue si on ne l’avait jamais arrêté. Si c’est le cas, prenez celui-là, et reprenez les mots exacts de son joueur.
        </p>
        <p>
          Si personne n’a eu de vision, choisissez un personnage dont vous connaissez bien le passé. Rappelez-vous pourquoi il était en prison, et imaginez sa vie sans cette arrestation.
        </p>
        <p>
          La lueur blanche de la colonne s’arrête alors sur le visage de ce personnage. Au-dessus des anneaux, une image apparaît, et tout le monde la voit : sa maison, sa table, les gens assis autour. Vaelion la regarde lui aussi.
        </p>
        <p>
          « Il y a une histoire où personne n’est venu vous arrêter. Vous habitez la même maison. Vous y avez vieilli, et vous ne savez pas qui je suis. Je peux choisir celle-là. Laissez-moi la clé et reculez, c’est tout. »
        </p>
        <p>
          Dites aux joueurs que la lumière ne pâlit pas. Vaelion dit donc la vérité, il peut vraiment le faire. Ensuite, taisez-vous et attendez la réponse de ce joueur, même si les autres veulent répondre à sa place. Notez ce qu’il dit, vous vous en servirez à la fin de la campagne.
        </p>
        <Autrement titre="Si ce personnage a envie d’accepter">
          <p>
            Laissez les joueurs en parler entre eux, sans lancer de dé. Vaelion a besoin que tout le groupe s’écarte. Si un seul personnage refuse, le combat a lieu quand même. Le joueur qui était tenté décide alors de ce que fait le sien pendant la bataille.
          </p>
        </Autrement>
        <Autrement titre="Si tout le groupe accepte">
          <p>
            Dites franchement aux joueurs que la campagne s’arrête là s’ils acceptent, et laissez-leur une chance de changer d’avis. S’ils sont sûrs d’eux, Vaelion réveille la machine et choisit son histoire. Les personnages se réveillent chez eux, dans un monde où l’Empire n’a jamais existé. Ils ne se connaissent pas. Un seul se souvient des autres.
          </p>
          <p>
            C’est une fin très triste, mais vous pouvez en faire le début d’une autre campagne. On ne joue pas le scénario 15.
          </p>
        </Autrement>

        <BookHeading>Larethil commence à douter</BookHeading>
        <p>
          Ne jouez cette scène que si Larethil est là. Elle obéit à Vaelion depuis des années, mais une question lui fait peur. Elle est née longtemps après la fondation de l’Empire. Dans un monde sans Empire, est-ce qu’elle existera encore ? Elle n’a jamais osé le demander.
        </p>
        <p>
          Si un joueur pose cette question devant elle, elle se tourne vers son maître et attend sa réponse.
        </p>
        <p>
          « Bien sûr », dit Vaelion. La lumière de la colonne pâlit, et tout le monde voit qu’il ment.
        </p>
        <p>
          « Et mes sœurs ? » Elle en a deux, à Alinor. Cette fois, il ne répond pas.
        </p>
        <Choix
          options={[
            {
              quoi: 'Convaincre Larethil de partir',
              test: 'Discours DD 15',
              prix: 'une action',
              suite: 'Elle range son épée et elle remonte dans l’observatoire. Vaelion se battra sans elle. On peut aussi tenter ce jet plus tard, au milieu du combat.',
              rate: 'elle doit toute sa carrière à cet homme et elle n’arrive pas à le quitter. Elle reste, et elle sera la première à frapper.'
            }
          ]}
        />

        <BookHeading>Vaelion arrête de parler et attaque</BookHeading>
        <p>
          Au bout d’un moment, Vaelion comprend que les personnages ne le laisseront pas poser la main sur la colonne. « Dommage. J’aurais aimé vous avoir dans ma classe, il y a trente ans. Écartez-vous de cette machine. »
        </p>
        <p>
          Il baisse la main et ses gardes avancent. Le combat commence.
        </p>
      </BookSection>

      <BookSection title="La bataille autour du Pylône">
        <p>
          Rappelez aux joueurs ce qu’ils ont à faire. Il faut remplir les cases qui restent, et empêcher l’ennemi d’approcher de la machine. Ils ne sont pas obligés de battre Vaelion. Laissez-les décider qui travaille et qui protège, puis lancez les dés.
        </p>
        <Plan id="act-iv/the-aetherius-pylon" cle="bataille" />
        <RuleBox title="Comment se passe un tour" label="Règle">
          <p>
            Posez au milieu de la table le plan, la feuille aux six cases et un dé qui montre le numéro du tour. Vaelion et ses gardes commencent devant l’arche.
          </p>
          <p>
            Comme au début de chaque combat, tous les joueurs font un jet de Perception DD 12. Ceux qui réussissent jouent avant l’ennemi, et les autres jouent après lui. On garde cet ordre jusqu’à la fin. Ensuite, chaque tour se déroule comme ceci.
          </p>
          <p>
            <strong>1. Vous annoncez</strong> le numéro du tour et ce que l’ennemi a l’air de préparer.
          </p>
          <p>
            <strong>2. Les joueurs rapides agissent.</strong> Chacun a un déplacement et une action. Si l’un d’eux réussit un geste sur la machine, ne remplissez pas la case tout de suite. Posez un jeton à côté : la case est gagnée si le personnage tient jusqu’à la fin du tour.
          </p>
          <p>
            <strong>3. L’ennemi agit.</strong> Vaelion joue d’abord, puis ses gardes. S’il y a un événement prévu ce tour-ci, il arrive juste après. Il y en a deux : un portail s’ouvre au deuxième tour, et le navire ennemi tire au quatrième.
          </p>
          <p>
            <strong>4. Les joueurs lents agissent.</strong> Ils peuvent aussi travailler sur la machine. L’ennemi a déjà frappé, donc personne ne viendra les déranger.
          </p>
          <p>
            <strong>5. Vous remplissez la case</strong> si le jeton est toujours là. À la sixième case, le combat est fini.
          </p>
        </RuleBox>
        <RuleBox title="Protéger ceux qui travaillent" label="Règle">
          <p>
            <strong>Quand on blesse un personnage qui travaille,</strong> il risque de lâcher la machine. Il fait un jet d’Athlétisme DD 13. S’il le rate, même d’un seul point, il lâche et vous retirez le jeton. S’il tombe à 0 de Santé, il lâche sans faire de jet.
          </p>
          <p>
            <strong>Un compagnon peut le couvrir.</strong> Une fois par tour, un personnage placé juste à côté de lui peut faire le jet de Défense à sa place. S’il rate, c’est lui qui prend le coup. Ça ne coûte pas d’action.
          </p>
        </RuleBox>

        <BookHeading>Un exemple de tour joué</BookHeading>
        <p>
          Voici un tour entier, pour voir comment tout s’enchaîne. Nadia joue Iszara, une guerrière avec un bouclier. Chloé joue Oriane, une mage sans armure. Bastien joue Dro’zhan, un archer. Trois cases sont déjà remplies, et il manque une réussite sur le fragment. Leur allié Vedran occupe un des trois gardes. Nadia et Chloé sont rapides, Bastien est lent.
        </p>
        <p>
          « Tour 1, annonce le MJ. Vaelion regarde l’encoche et deux gardes courent vers vous. » Chloé commence, et sa mage essaie d’accorder le fragment. Elle fait 5, plus 8, soit 13 contre 15. C’est raté de 2 points seulement, donc ça marche quand même, mais la vibration du cristal coûte 3 points de Santé à Oriane. Le MJ pose un jeton à côté de la quatrième case.
        </p>
        <p>
          Nadia place Iszara juste à côté d’Oriane et frappe un garde. Elle fait 19 contre une Garde de 12, et le garde perd 6 points de Santé.
        </p>
        <p>
          C’est au tour de l’ennemi. Vaelion lance un premier éclair sur Oriane, puisque c’est elle qui touche à la machine. « Je me mets devant ! » dit Nadia. Elle fait 18 en Défense contre une Attaque de 16, et l’éclair glisse sur le bouclier. Le second éclair part sur Dro’zhan. Bastien rate son esquive et perd 5 points de Santé.
        </p>
        <p>
          Les gardes attaquent ensuite. Iszara pare le premier. L’autre touche Oriane, qui perd 4 points de Santé, et Nadia ne peut plus la couvrir parce qu’elle l’a déjà fait ce tour-ci. Oriane doit donc réussir un jet d’Athlétisme DD 13 pour ne pas lâcher le cristal. Chloé fait 14, et le jeton reste.
        </p>
        <p>
          Bastien joue en dernier. Dro’zhan tire sur le garde déjà blessé. Il fait 20 contre 12 et lui inflige 7 dégâts. Le garde tombe.
        </p>
        <p>
          Le tour est fini et le jeton est toujours là. Le MJ remplit la quatrième case, et le Pylône se met à chanter. « Encore deux. Qui met la main sur la colonne ? »
        </p>

        <BookHeading>Comment jouer Vaelion</BookHeading>
        <p>
          Vaelion lance deux éclairs par tour, et il peut toucher n’importe qui dans la salle. Le premier vise le personnage qui travaille sur la machine, ou le dernier à y avoir touché. Le second vise quelqu’un d’autre. Il reste près de l’arche et il fait très attention, parce qu’il ne veut surtout pas abîmer la colonne.
        </p>

        <BookHeading>Comment jouer ses gardes</BookHeading>
        <p>
          Ces gardes sont rentrés vivants de la guerre et leurs camarades y sont restés. Ils ont suivi leur professeur jusque sur la lune parce qu’il leur a promis de les faire revenir. Ils ont peur, eux aussi. À chaque tour, l’un d’eux va droit vers la machine. Les autres attaquent les personnages qui la protègent. Si Larethil est là, elle s’en prend au personnage le plus dangereux.
        </p>
        <p>
          Les gardes portent quelque chose d’utile. Vaelion avait trouvé dans ses livres un dessin qui montre comment réveiller le Pylône. Il l’a découpé en morceaux et il les a fait coudre dans leurs manches, pour qu’ils puissent finir le travail s’il mourait.
        </p>
        <p>
          Quand le premier garde tombe, dites aux joueurs que sa manche se déchire et qu’on voit dessous un bout de tissu couvert de signes. Larethil n’en a pas.
        </p>
        <Choix
          titre="Ce que les joueurs peuvent aussi faire pendant le combat"
          options={[
            {
              quoi: 'Lire le tissu d’un garde',
              prix: 'une action',
              suite: 'Le dessin montre le bon geste. Une case se remplit aussitôt, pour les anneaux ou pour le fragment, en plus de celle du tour. Si ces deux étapes sont finies, le tissu donne +2 au prochain jet de l’esprit. Chaque morceau sert une seule fois. Si un garde s’est rendu, il donne le sien sans discuter.'
            },
            {
              quoi: 'Pousser un ennemi dans un rayon',
              test: 'Combat au contact ou Athlétisme contre sa Garde',
              suite: 'L’ennemi reçoit 1d10 dégâts malgré son armure. Il part en l’air et il perd son prochain tour. Avec Vaelion, ça ne marche complètement qu’une fois. Ensuite, le rayon le brûle toujours, mais il ne perd plus son tour.',
              rate: 'le personnage se retrouve coincé entre l’ennemi et le rayon. C’est lui que l’ennemi attaquera en premier.'
            },
            {
              quoi: 'Casser une lentille',
              test: 'Attaque DD 15',
              suite: 'Chaque rayon sort d’une lentille de verre fixée sur la colonne. Il y en a six. Quand on en casse une, son rayon part de travers et frappe l’ennemi que le joueur choisit, pour 1d10 dégâts. Chaque lentille ne sert qu’une fois.'
            }
          ]}
        />

        <BookHeading>Un portail s’ouvre au deuxième tour</BookHeading>
        <p>
          Quelques mages de Vaelion sont restés dans son navire, et ils essaient de lui envoyer un soldat de plus. C’est un sort très long à préparer, et ils l’ont commencé en arrivant. Au deuxième tour, juste après les attaques de l’ennemi, l’air se met à trembler contre le mur nord et du givre couvre la pierre. Un passage magique est en train de s’ouvrir.
        </p>
        <p>
          L’espionne Silene comprend la première, si elle est descendue avec le groupe. Autrefois, elle a espionné Vaelion pendant trois mois, et elle l’a déjà vu faire ça. « Il fait venir du monde ! Restez sur la machine, je le ferme ! » Elle court vers le mur et attrape le bord du portail à mains nues.
        </p>
        <p>
          Prévenez tout de suite les joueurs. Si personne ne vient l’aider, Silene fermera le portail, mais elle en mourra. Ils ont jusqu’aux prochaines attaques de l’ennemi. Les joueurs lents peuvent donc agir à ce tour-ci, et les joueurs rapides au début du tour suivant.
        </p>
        <Choix
          options={[
            {
              quoi: 'Fermer le portail',
              test: 'Athlétisme, Altération ou Conjuration DD 15',
              prix: 'une action',
              suite: 'Le portail claque. Silene revient couverte de givre, elle claque des dents et elle jure comme un charretier.',
              rate: 'le froid repousse le personnage. Un autre peut essayer avant les prochaines attaques de l’ennemi.'
            },
            {
              quoi: 'Rester sur la machine',
              suite: 'Le portail se referme sur Silene et elle meurt.'
            }
          ]}
        />
        <Autrement titre="Si Silene n’est pas là">
          <p>
            Les personnages voient quand même le portail s’ouvrir, et ils peuvent essayer de le fermer avec le même jet. S’ils n’y arrivent pas, un garde de plus entre au troisième tour. Celui-là n’a pas de tissu dans la manche.
          </p>
        </Autrement>

        <BookHeading>Le navire de Vaelion tire au quatrième tour</BookHeading>
        <p>
          Au-dessus de leurs têtes, les mages restés dans l’Oiseau du soleil s’inquiètent. Ils entendent qu’on se bat et leur maître ne remonte pas. Ils décident donc de tirer sur le sol, pour percer un trou jusqu’à la salle et venir l’aider.
        </p>
        <p>
          Vaelion ne leur a rien demandé et il est furieux. « Pas la salle ! Ils vont abîmer la colonne ! » Mais là-haut, personne ne l’entend.
        </p>
        <p>
          Le groupe a un moyen de l’éviter. Son vaisseau, l’Espoir de Cyrodiil, peut se mettre en travers du tir. Au début du quatrième tour, on entend dans le fragment la voix d’Irius, le savant resté à bord. S’il est mort, c’est la jeune mage Aude qui parle. Derrière, on entend courir l’équipage.
        </p>
        <p>
          « Leur navire descend sur vous, il va tirer ! Je peux nous mettre en travers, mais dites-le maintenant ! »
        </p>
        <p>
          Avant que les joueurs répondent, rappelez-leur combien de Coque il reste à leur vaisseau. La Coque, c’est sa solidité, et vous la comptez depuis le scénario 11. Il en faut au moins 2 pour rentrer.
        </p>
        <Choix
          options={[
            {
              quoi: 'Dire oui à l’équipage',
              prix: '2 points de Coque',
              suite: 'On entend un choc énorme, très loin au-dessus. Un peu de poussière tombe dans la salle, et c’est tout.'
            },
            {
              quoi: 'Dire non',
              suite: 'Après les attaques de l’ennemi, le tir secoue toute la salle. Le plafond est trop épais pour s’ouvrir, mais de gros morceaux s’écroulent. Chaque personnage fait un jet d’Athlétisme DD 15. S’il le rate, il reçoit 1d10 dégâts.'
            }
          ]}
        />
        <p>
          Si le vaisseau n’a plus que 0 ou 1 point de Coque, il ne peut pas décoller. La voix prévient seulement que le tir arrive, et le plafond tombe.
        </p>
        <p>
          Si le Thalmor a emporté du verre de garde au scénario 11, l’Oiseau du soleil revient au sixième tour. La voix repose alors la même question.
        </p>
        <RuleBox title="Un autre géant vient les aider" label="Option, invention de campagne">
          <p>
            Cette option est pour les joueurs qui aiment Morrowind, un des jeux de la série Elder Scrolls. Dans ce jeu, on incarne un héros appelé le Nérévarine, et il y a un deuxième géant de laiton, Akulakhan.
          </p>
          <p>
            Au quatrième tour, Akulakhan percute l’Oiseau du soleil avant qu’il tire. C’est le Nérévarine qui le dirige. Dans la salle, les personnages sentent un grand choc et le tir n’arrive jamais.
          </p>
          <p>
            Dans le jeu, le Nérévarine a détruit Akulakhan. L’idée qu’il le dirige vient d’un texte écrit en marge des jeux, <em>Landfall: Day One</em>.
          </p>
        </RuleBox>

        <BookHeading>Vaelion essaie d’arracher le cristal</BookHeading>
        <p>
          Vers la fin du combat, Vaelion perd son calme. Ça arrive quand il n’a plus que 24 points de Santé, ou dès que la cinquième case est remplie. Il marche vers le fragment sans plus se protéger, et il appelle ses élèves morts par leurs prénoms, dans l’ordre où il faisait l’appel. À partir de là, il a 13 en Garde et 18 en Attaque.
        </p>
        <p>
          Ses gardes étaient en classe avec eux. Ils arrêtent de se battre et ils regardent leur maître avec de la peine. Larethil s’arrête elle aussi.
        </p>
        <p>
          À chaque tour, Vaelion lance encore un éclair sur le personnage qui travaille. Mais il n’en lance plus de second. À la place, il essaie d’arracher le cristal de l’encoche, et il faut que quelqu’un l’en empêche. Dites-le aux joueurs.
        </p>
        <Choix
          options={[
            {
              quoi: 'Garder l’encoche',
              test: 'Combat au contact, Défense ou Athlétisme contre 18',
              suite: 'Un personnage se met devant l’encoche. Quand Vaelion s’approche, il fait ce jet et il le repousse. Ça ne prend pas son action.',
              rate: 'Vaelion arrache le cristal. Si personne ne garde l’encoche, il l’arrache sans que vous demandiez de jet.'
            },
            {
              quoi: 'Reprendre le cristal à Vaelion',
              test: 'Combat au contact, Athlétisme ou Vol à la tire contre 13',
              prix: 'une action',
              suite: 'Le personnage récupère le cristal et le remet aussitôt dans l’encoche.',
              rate: 'Vaelion s’accroche au cristal et ne le lâche pas.'
            }
          ]}
        />
        <p>
          Sans le cristal, la machine continue à tourner pendant un tour, et les autres peuvent encore remplir une case. Mais si Vaelion a toujours le cristal quand son tour revient, le Pylône s’arrête. On ne peut alors plus remplir de case tant qu’on ne lui a pas repris le cristal. Ses gardes reprennent aussi courage : ils se remettent à se battre, et ils agissent avant tout le monde.
        </p>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Vaelion Sul', sante: 36, garde: 15, attaque: 16, degats: '1d10', note: 'Deux attaques par tour, à toute distance, sur deux cibles différentes. À 24 de Santé ou à la cinquième case, il passe à 13 en Garde et 18 en Attaque.' },
          { nom: 'Garde de l’archimage', nombre: 'trois, ou deux si Larethil est là', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Ce sont d’anciens élèves de Vaelion. Il y en a un de moins si les lames du puits tournaient à leur passage. Chacun a un morceau de tissu dans la manche.' },
          { nom: 'Justicière Larethil', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques par tour. Elle est là si elle est sortie libre du scénario 11.' }
        ]}
      />

      <BookSection title="Le Pylône se réveille">
        <p>
          Les deux dernières cases sont celles de l’esprit. Un personnage pose la main sur la colonne et pense au vrai monde, celui qu’il connaît, même avec ses défauts. Avant qu’il lance le dé, demandez à son joueur un souvenir précis de la campagne. Demandez-en un autre à l’un de ses compagnons, même en plein combat, parce que la colonne entend tout ce qu’on dit autour d’elle.
        </p>
        <p>
          Si les joueurs n’ont pas d’idée, rappelez-leur des endroits où ils sont passés. Il y a l’auberge de Mara-Lys et la forge de Hadring à Puits-Maigre, le village où ils se sont réfugiés après la prison. Il y a aussi le port d’Anvil, un matin de marché. L’ancre de leur personnage marche très bien aussi.
        </p>
        <p>
          À la sixième case, arrêtez le combat, même si quelqu’un était en train de frapper. Les personnages à terre sont hors de danger. Lisez ce texte.
        </p>
        <ALire>
          <p>
            Le chant de la colonne devient une seule note, très claire. Vous la sentez dans vos dents. Une image de Nirn, votre monde, s’allume au-dessus des anneaux, grande comme la salle. Il fait nuit sur Cyrodiil. Vous reconnaissez le fleuve.
          </p>
          <p>
            Le géant de métal est dans la plaine, arrêté au milieu d’un pas. Son pied est levé au-dessus d’un village entier. Des gens courent dans les rues avec des lanternes. L’un d’eux ralentit, se retourne et lève sa lumière. Les autres s’arrêtent à leur tour et regardent en l’air.
          </p>
        </ALire>

        <BookHeading>Que faire de Vaelion</BookHeading>
        <p>
          Vaelion voit la même image que les autres. Ses gardes baissent leurs armes. Lui n’attaque plus personne, mais il marche encore vers la colonne, parce qu’il veut poser la main dessus et tout recommencer.
        </p>
        <p>
          Demandez au joueur le plus proche ce que fait son personnage. Il peut le retenir ou le frapper, les deux marchent, et il n’y a pas de jet à faire. Vaelion tombe à genoux. S’il était déjà à 0 de Santé, il est couché au pied de la colonne et il respire encore.
        </p>
        <p>
          Il ne se bat plus. Il pense à une de ses soixante élèves. « J’avais une élève, Ilmiril. Elle ne voulait pas partir. Elle est venue me le dire dans mon bureau. » Il reprend son souffle. « Je l’ai laissée sur la liste. »
        </p>
        <p>
          Les joueurs décident de ce qu’ils font de lui. Ils peuvent l’achever, le soigner ou le laisser là. Notez-le, ça changera des choses au scénario 15.
        </p>

        <Autrement titre="Si Vaelion tombe avant la sixième case">
          <p>
            Le combat est gagné. Ses gardes se rendent, Larethil aussi, et son navire ne tire plus. Vous pouvez ranger les dés. Laissez les joueurs raconter comment ils remplissent les cases qui manquent, avec leurs souvenirs de Nirn pour les dernières. Lisez ensuite le texte du géant arrêté.
          </p>
        </Autrement>
        <Autrement titre="Si tous les personnages sont à terre">
          <p>
            Vaelion enjambe les corps et finit de préparer la machine. Il pose la main sur la colonne et il essaie de penser à ses élèves. Mais les gens qu’il vient de frapper sont étendus par terre, juste derrière lui, et ils sont peut-être en train de mourir. Il ne pense plus qu’à eux, et le Pylône ne comprend pas ce qu’il veut.
          </p>
          <p>
            La machine cherche alors quelqu’un d’autre. La lueur blanche fait le tour de la salle et s’arrête sur le visage d’un personnage. Choisissez lequel, et demandez à son joueur à quoi il pense, étendu par terre.
          </p>
          <p>
            Le Pylône choisit ce souvenir-là. Le choc jette Vaelion au sol, à 0 de Santé. Lisez le texte du géant arrêté. Les gardes ont lâché leurs armes et ils relèvent les blessés. Tous ceux qui étaient encore en vie se réveillent avec 1 point de Santé.
          </p>
          <p>
            Le personnage choisi reçoit une Blessure de plus, mais elle ne peut pas le tuer. Jusqu’à la fin de la campagne, il entendra penser le Pylône. Comme des heures ont passé, le groupe aura moins de temps au scénario 15 : l’horloge de la nuit aura 4 crans au lieu de 6.
          </p>
        </Autrement>
        <Autrement titre="Si le groupe s’enfuit par le puits">
          <p>
            Si les personnages emportent le fragment, ils peuvent souffler dix minutes dans l’observatoire. Vaelion a besoin du cristal et il les attend en bas. Quand ils redescendent, les cases remplies le sont toujours. Le combat reprend au tour où il s’était arrêté, et l’ennemi agit le premier. Ils ne peuvent faire ça qu’une fois.
          </p>
          <p>
            S’ils laissent le fragment en bas, Vaelion a tout ce qu’il lui faut pour réveiller la machine et choisir son histoire. Prévenez les joueurs que la campagne s’arrête là. S’ils partent quand même, jouez la même fin que pour un groupe qui accepte son offre : ils se réveillent chacun chez soi, dans un monde sans Empire.
          </p>
        </Autrement>
        <Autrement titre="Si quelqu’un veut détruire le fragment">
          <p>
            Prévenez le joueur avant qu’il le fasse. Sans le fragment, plus personne ne pourra réveiller la machine, et rien n’arrêtera le géant. S’il le casse quand même, Vaelion s’assoit au pied de la colonne et ses gardes baissent leurs armes. Le combat est fini, mais le géant continue de marcher. Passez au scénario 15 et allez à la partie « L’aube sans réponse ».
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le géant est arrêté pour une nuit seulement">
        <p>
          Gardez un quart d’heure pour cette dernière scène. Les joueurs pensent sûrement qu’ils ont gagné la campagne. Vous allez leur apprendre, ou leur rappeler, que le fragment ne donne de la force au Pylône que pour une nuit. Jazhira le leur a peut-être dit dans l’observatoire, mais après une bataille pareille, ils l’ont oublié.
        </p>
        <ALire>
          <p>
            Vous n’entendez plus que la note de la colonne et votre propre souffle. La poussière retombe lentement. Au loin, un choc sourd fait trembler la roche. Le navire doré de Vaelion vient de tomber quelque part dans la cendre. C’était sa magie qui le portait.
          </p>
          <p>
            L’image de Nirn tourne au-dessus de vous. À l’est, au bord de la mer, il y a maintenant une ligne claire. Des lettres s’allument une par une sur le cristal de la colonne : « Tenu jusqu’à l’aube. »
          </p>
        </ALire>
        <p>
          La voix du savant Irius sort du fragment. Il a tout suivi depuis le vaisseau. « Il s’est arrêté. Vous l’avez vraiment arrêté. » Puis il ne dit plus rien pendant un moment. « Il y a quelque chose d’écrit, non ? Lisez-le-moi. »
        </p>
        <p>
          Laissez un joueur lire l’inscription à voix haute. Irius comprend tout de suite.
        </p>
        <p>
          « C’est ce que je craignais. Votre cristal donne de la force au Pylône pour une nuit. Au matin, il sera vide, le soleil effacera la lune et le colosse finira son pas. »
        </p>
        <p>
          Un joueur demandera sans doute ce qui se passe la nuit d’après. « C’est la nouvelle lune. Plus de Masser du tout. Il marchera trois jours et trois nuits, et après ça il n’y aura plus grand-chose à sauver. Soignez-vous, asseyez-vous. J’arrive. Sur un pied, mais j’arrive. On a jusqu’à l’aube pour trouver mieux. »
        </p>
        <p>
          Terminez en montrant l’image de Nirn une dernière fois. Sous le pied levé du géant, les gens du village commencent à charger des charrettes. Arrêtez la partie ici. Le scénario 15 reprend dans cette salle, quelques minutes plus tard.
        </p>
        <Autrement titre="Si Irius est mort">
          <p>
            La mage Calara ou l’artisan Helvion explique la même chose. S’ils ne sont pas là, c’est Vaelion qui le fait, assis contre le mur. La lumière ne pâlit pas, donc les joueurs savent qu’il dit vrai. S’il est mort lui aussi, expliquez-le vous-même aux joueurs, en leur montrant la ligne claire sur l’image.
          </p>
        </Autrement>
        <Autrement titre="Si Larethil est restée jusqu’au bout avec Vaelion">
          <p>
            Pendant que tout le monde regardait l’image, elle a remonté le puits. Elle marche vers l’épave de l’Oiseau du soleil, à une heure de là. Quelques mages de Vaelion y attendent, et ils n’ont aucune envie de se battre.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          D’abord, la récompense : chaque personnage gagne +1 dans une compétence dont il s’est servi ce soir.
        </p>
        <p>
          Cochez ensuite ce qui s’est passé à votre table. Presque tout va servir dès la prochaine séance, qui est la dernière.
        </p>
        <Bilan
          lignes={[
            { fait: 'Le Pylône est réveillé et au moins un personnage est resté debout.', change: 'Le géant est arrêté jusqu’à l’aube. L’horloge de la dernière nuit aura 6 crans.', quand: 'Scénario 15' },
            { fait: 'Tous les personnages sont tombés.', change: 'La machine s’est servie du souvenir de l’un d’eux, et des heures ont passé. L’horloge n’aura que 4 crans.', quand: 'Scénario 15' },
            { fait: 'Vaelion est vivant.', change: 'Il ne se battra plus. Il proposera de s’asseoir dans le siège du Pylône, et cette offre cache un danger.', quand: 'Scénario 15' },
            { fait: 'Vaelion est mort.', change: 'On trouvera dans sa manche un carnet où il a noté ce que la machine fait payer à ceux qui s’en servent.', quand: 'Scénario 15' },
            { fait: 'Larethil a quitté la salle avant la fin du combat.', change: 'Elle attend dans l’observatoire, son épée posée devant elle. Elle demandera une place à bord du vaisseau.', quand: 'Scénario 15' },
            { fait: 'Larethil est restée avec Vaelion et elle a survécu.', change: 'Elle s’est réfugiée dans l’épave du navire ennemi. Elle ne reviendra pas se battre.', quand: 'Scénario 15' },
            { fait: 'Silene est morte en fermant le portail.', change: 'Elle voulait détruire la machine. Quand le groupe discutera de ce qu’il faut en faire, vous rappellerez son avis à sa place.', quand: 'Scénario 15' },
            { fait: 'Le fragment est détruit ou perdu.', change: 'Le Pylône ne se réveillera plus et le géant continue de marcher.', quand: 'Scénario 15' },
            { fait: 'L’Espoir de Cyrodiil s’est mis en travers du tir.', change: 'Le vaisseau a perdu 2 points de Coque à chaque tir. Il lui en faut au moins 2 pour rentrer, et le réparer prendra du temps.', quand: 'Scénario 15' },
            { fait: 'L’Oiseau du soleil s’est écrasé.', change: 'Le navire de Vaelion ne volera plus. Son épave est à une heure de marche, et on peut y prendre des pièces pour réparer l’Espoir.', quand: 'Scénario 15' },
            { fait: 'Les lames tournent encore dans le puits.', change: 'Il faudra remonter jusqu’au volant pour les arrêter, avec un jet d’Athlétisme DD 14. Si le jet est raté, une lame inflige 1d10 dégâts.', quand: 'Scénario 15' },
            { fait: 'Un personnage a refusé la vie que Vaelion lui offrait.', change: 'Gardez les mots de sa réponse. Ils aideront le joueur à raconter ce que son personnage est devenu.', quand: 'Épilogues du scénario 15' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
