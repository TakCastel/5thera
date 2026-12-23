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

export const metadata: Metadata = { title: 'Chasse dans les collines' }

export default function Page() {
  return (
    <ScenarioPage id="act-i/the-pursuit">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont dehors. Fort Brisegrès brûle derrière eux, et les soldats du Thalmor descendent la montagne
          pour les rattraper. Il reste quatre heures de nuit. Au lever du soleil, les elfes devront faire demi-tour et le
          groupe pourra marcher tranquillement jusqu’au village de Puits-Maigre.
        </p>
        <p>
          Toute la nuit, le groupe se bat pour garder un peu d’avance. En chemin, il tombe sur Fenn, un gamin blessé qui
          essaie de rentrer chez lui. S’il s’arrête pour l’aider, les soldats se rapprochent. S’il le laisse là, les
          soldats trouveront Fenn.
        </p>
        <p>
          Si la fuite tourne mal, la campagne continue. Le groupe est capturé, on lui prend ses affaires, et il s’évade
          juste avant l’aube.
        </p>
      </BookSection>

      <BookSection title="Une ligne de torches sur la montagne">
        <p>
          La <Pnj slug="justiciar-larethil">justicière Larethil</Pnj>, qui commandait l’attaque du fort, mène aussi la
          poursuite. Elle veut les évadés vivants, pour savoir ce qu’ils ont lu et à qui ils en ont parlé. Ensuite, elle les fera taire.
        </p>
        <p>
          Mais elle est pressée, elle aussi. La frontière de Lenclume passe au milieu des collines. Les Rougegardes ont perdu
          des milliers des leurs pour chasser les Hauts-Elfes de ce pays, et un soldat du Thalmor qui s’y promène en plein jour
          ne rentre pas chez lui.
        </p>
        <p>
          La nuit, Larethil veut bien courir le risque, mais elle sera repartie avant que le premier berger se lève.
          Dites-le tôt aux joueurs : ils n’ont pas à battre la patrouille, il leur suffit de tenir jusqu’au matin.
        </p>
        <p>
          On descend toute la nuit vers l’ouest, de droite à gauche sur le plan. Sous le fort, trois chemins mènent à la
          frontière, une rangée de pierres peintes en rouge.
        </p>
        <p>
          Après les pierres, il y a de hautes herbes, puis une barre de falaises avec un seul passage, le goulet. Juste
          derrière, un creux dans le terrain permet d’attendre le jour à l’abri. Le village est une petite heure plus
          bas.
        </p>
      </BookSection>

      <BookSection title="Le départ des fugitifs">
        <p>
          Reprenez le bilan du scénario 1. Regardez qui marche avec le groupe, qui lui en veut, et où se trouve le dossier, ce
          petit étui de cuir que Larethil est venue chercher.
        </p>

        <BookHeading>Des sifflets sur la pente</BookHeading>
        <p>
          Les elfes avancent sans crier. Ils se répondent par de petits coups de sifflet. Faites-les entendre dès le début et
          ramenez-les toute la nuit, plus près ou plus loin. Au bout d’une heure, les joueurs tendront l’oreille tout seuls.
        </p>
        <p>
          Quatre soldats de l’Empire cherchent aussi les évadés. Ils ont retrouvé un camarade mort près des cachots et ils
          croient connaître les coupables. Si le{' '}
          <Pnj slug="captain-rorik-varo">capitaine Varo</Pnj> est devenu l’allié du groupe, ces soldats ne se montreront pas : il les a
          envoyés fouiller l’autre côté de la montagne.
        </p>

        <BookHeading>Les compagnons d’évasion</BookHeading>
        <p>
          <Pnj slug="srifa">S’rifa</Pnj> connaît ces collines par cœur, elle y est passée des dizaines de fois avec des ballots sur le dos. Une fois dans la nuit, quand les joueurs le demandent, ses conseils donnent +2 à un jet.
        </p>
        <p>
          <Pnj slug="ammar-al-rihad">Ammar</Pnj> a deux côtes cassées et ne peut pas marcher sans s’appuyer sur quelqu’un. Le personnage qui le
          soutient a -2 à l’Athlétisme. Ammar refuse qu’on le porte et s’excuse à chaque fois qu’il trébuche.
        </p>
        <p>
          Demandez aussi qui porte encore ses fers aux poignets : ils donnent toujours -2 à l’Athlétisme, et le groupe
          pourra trouver une clé plus tard dans la nuit. Une armure lourde donne -2 à la Furtivité tant qu’on n’a pas
          emballé les boucles dans du tissu.
        </p>
        <Autrement titre="Si Brolin ou Quintus sont sortis avec le groupe">
          <p>
            Ils s’arrêtent ici. Quintus a la jambe abîmée et sa famille habite la vallée, du côté de l’Empire. Brolin n’a aucune
            envie de passer la nuit à côté de S’rifa. Il prend le garçon par l’épaule et l’emmène. Les elfes cherchent vers
            l’ouest et ne les trouveront pas.
          </p>
        </Autrement>

        <RuleBox title="La Distance entre le groupe et la patrouille" label="Règle">
          <p>
            La Distance va de 0 à 5. C’est l’avance du groupe sur les soldats. Écrivez-la en gros au milieu de la table et
            changez-la devant tout le monde. Sauf pour les jets de groupe, un seul personnage lance le dé pour tous.
          </p>
          <p>
            <strong>Au départ.</strong> 2 par les remparts, 3 par la poterne ou la porte du nord. Ajoutez 1 si le capitaine Varo est leur allié.
          </p>
          <p>
            <strong>Jet raté de moins de 5 points.</strong> Le groupe passe avec un ennui de votre choix, mais la
            Distance ne bouge pas.
          </p>
          <p>
            <strong>Avant le goulet.</strong> La Distance ne dépasse pas 4. Si le groupe devait en gagner plus, il
            s’arrête pour souffler et chacun regagne 1d6 de Santé.
          </p>
          <p>
            <strong>À 0.</strong> Les soldats sont là. Jouez tout de suite « L’assaut de la patrouille ». Lisez cette scène avant
            la partie, elle peut tomber n’importe quand.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Trois chemins dans le noir">
        <ALire>
          <p>
            Vous courez jusqu’à avoir mal aux côtes, puis vous vous laissez tomber derrière un gros rocher. Il ne pleut plus.
            Là-haut, le fort brûle encore et le bas des nuages est orange. Une longue ligne de torches descend vers vous.
          </p>
          <p>
            En bas, il fait presque noir. Vous devinez une crête de pierre sur la gauche et, juste en dessous, une
            ravine pleine de ronces. À droite, une bande de sable clair part dans la nuit, sans doute une rivière à sec.
          </p>
        </ALire>
        <p>S’rifa s’accroupit et montre les chemins du doigt, l’un après l’autre.</p>
        <p>
          « La crête, on y va vite, mais on vous verra de partout. La ravine, personne ne vous voit, mais il y a des
          épines jusque-là. » Elle pose la main sur son ventre. « La rivière, c’est plat, c’est gentil, et ça fait tout
          le tour. Alors ? Vite, s’il vous plaît. S’rifa entend déjà les sifflets. »
        </p>
        <p>
          Si S’rifa n’est pas là, décrivez les chemins vous-même. La carte volée à Varo donne +2 à ce jet. Ce bonus ne
          s’ajoute pas à celui de S’rifa, alors autant garder ses conseils pour plus tard.
        </p>
        <Choix
          titre="Un seul chemin à prendre"
          options={[
            {
              quoi: 'Courir sur la crête',
              test: 'Athlétisme DD 12',
              suite: 'Distance +2. Mais les soldats ont vu des silhouettes se découper sur le ciel, et il sera plus dur de se cacher tout à l’heure dans les herbes.',
              rate: 'Distance -1. Une flèche touche le dernier de la file, 1d8 dégâts, et les soldats ont vu tout le monde.'
            },
            {
              quoi: 'Se glisser dans la ravine',
              test: 'Furtivité DD 12',
              suite: 'Distance +1. La ravine passe au pied d’un rocher où Larethil s’est arrêtée pour donner ses ordres. Jouez dès maintenant « Les ordres de Larethil », un peu plus bas.',
              rate: 'un pan de terre s’écroule et un sac reste accroché dans les épines. Les soldats le trouvent. Distance -1.'
            },
            {
              quoi: 'Suivre la rivière à sec',
              test: 'Survie DD 10',
              prix: 'Pas de repos',
              suite: 'Distance +1. On marche bien sur le sable, mais on marche longtemps. Jusqu’à l’aube, le groupe n’a plus dix minutes pour souffler après un combat.',
              rate: 'le groupe se trompe de bras et finit devant un mur de rocher. Demi-tour, Distance -1.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Les pierres rouges de la frontière">
        <p>
          Les trois chemins se rejoignent à mi-pente. À cent pas devant eux, les personnages voient des pierres rouges plantées
          dans l’herbe, et la ligne se perd dans le noir des deux côtés. Derrière, c’est Lenclume. Des cailloux roulent alors
          dans leur dos. Quelqu’un a couru plus vite que les autres.
        </p>
        <p>
          Ce sont le caporal Decius et ses hommes. Si Varo est l’allié du groupe, ils ne sont pas là : jouez à la place
          « Deux éclaireurs entre les rochers ».
        </p>

        <BookHeading>La colère du caporal Decius</BookHeading>
        <p>
          Quatre soldats de l’Empire arrivent en glissant dans la boue, à bout de souffle. Decius a trouvé son ami
          Marcus mort au pied de l’escalier des cachots, devant les cellules ouvertes. Les elfes l’ont tué. Decius croit
          que ce sont les évadés.
        </p>
        <p>« Arrêtez-vous ! Revenez avec nous et on ne vous fera rien ! »</p>
        <p>« Ah bon ? » dit le plus jeune de ses soldats.</p>
        <p>
          « Tais-toi. » Decius se plie en deux, les mains sur les genoux. « Marcus jouait aux dés avec moi hier soir. Il ne vous
          avait rien fait. Il vous descendait votre soupe ! »
        </p>
        <Choix
          options={[
            {
              quoi: 'Courir jusqu’aux pierres rouges',
              suite: 'Distance +1, sans jet. Un soldat de l’Empire n’a pas le droit d’entrer en Lenclume. Decius s’arrête, le pied contre la borne, et les regarde partir. Puis il voit les torches des elfes et remmène ses hommes.'
            },
            {
              quoi: 'Lui dire la vérité',
              test: 'Discours DD 12',
              suite: 'Decius a vu les éclairs bleus dans la cour du fort. Il se retourne vers les torches et il comprend. Ses hommes et lui remontent la pente, l’épée à la main, pour se battre contre les elfes. Distance +1. Certains n’en reviendront pas.',
              rate: 'il se met à hurler et les elfes l’entendent. Distance -1. Le groupe file de l’autre côté des pierres, où Decius ne le suit pas.'
            },
            {
              quoi: 'Se battre',
              prix: 'Distance -1',
              suite: 'Les quatre hommes sont épuisés et se rendent vite, mais le bruit attire la patrouille.'
            }
          ]}
        />

        <BookHeading>Deux éclaireurs entre les rochers</BookHeading>
        <p>
          Deux elfes sont partis devant pour chercher des traces. Ils s’arrêtent souvent pour écouter, et ils ne sont
          pas sûrs d’être au bon endroit. La frontière ne les arrêtera pas : Larethil leur a dit de la passer.
        </p>
        <Choix
          options={[
            {
              quoi: 'Les envoyer ailleurs',
              test: 'Athlétisme, Furtivité ou Illusion DD 10',
              suite: 'Le groupe lance une pierre sur l’autre versant, fait un bruit magique ou se cache bien, et les elfes partent voir plus loin. Distance +1.',
              rate: 'ils comprennent la ruse et sifflent les autres. Distance -1.'
            },
            {
              quoi: 'Leur tendre une embuscade',
              prix: 'Distance -1',
              suite: 'Le combat prend du temps, mais le groupe y gagne une cape elfique. Demain, le forgeron du village la prendra comme paiement. Si la Distance n’est plus que de 1, prévenez les joueurs : elle tombera à 0 et la patrouille arrivera juste après.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Cachés dans les herbes hautes">
        <p>
          Il reste deux heures de nuit. Après les pierres rouges, l’herbe monte jusqu’à la taille. Larethil a passé la frontière
          à son tour. Elle a coupé sa troupe en deux, et les soldats marchent les uns vers les autres en fouillant chaque
          buisson.
        </p>
        <ALire>
          <p>
            Les sifflets se sont tus. Vous mettez un moment à vous en rendre compte. Puis vous voyez des torches à gauche, au
            bout de l’herbe, et d’autres torches à droite.
          </p>
          <p>
            Elles viennent lentement vers vous. De temps en temps, l’une d’elles se baisse, éclaire un buisson et se relève.
            Vous n’avez plus le temps de courir. L’herbe est haute, elle est trempée, et vous êtes au milieu.
          </p>
        </ALire>
        <p>
          Demandez à chaque joueur où son personnage se couche, et contre qui il est serré. Dites-leur franchement
          qu’attaquer ici serait une folie : Larethil a une dizaine de soldats autour d’elle.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se coucher et ne plus bouger',
              test: 'Jet de groupe, Furtivité ou Survie DD 12 (13 après la crête)',
              suite: 'Un soldat s’arrête si près qu’on sent la chaleur de sa torche. Il regarde l’herbe un moment et il repart. Distance +1.',
              rate: 'un éclaireur marche sur la main de quelqu’un. Le groupe a deux tours pour le mettre hors de combat. S’il est encore debout après, il donne l’alerte et la Distance baisse de 1.'
            },
            {
              quoi: 'Rester écouter Larethil jusqu’au bout',
              prix: 'Distance -1',
              suite: 'Jouez « Les ordres de Larethil », juste après. En restant plus longtemps, le groupe l’entend aussi parler de Vaelion Sul, un archimage à qui elle doit rendre des comptes. Elle n’a pas l’air pressée de le revoir.'
            }
          ]}
        />

        <BookHeading>Les ordres de Larethil</BookHeading>
        <p>
          Larethil passe à quelques pas des personnages avec l’<Pnj slug="operative-elyndor">espion Elyndor</Pnj>. Ils parlent bas, mais on entend tout. Si Elyndor est mort au fort, un autre officier prend sa place.
        </p>
        <p>« Au jour, je veux tout le monde de l’autre côté des pierres. Où en est l’avis de recherche ? »</p>
        <p>
          « Le cavalier attend. C’est un homme du pays, je l’ai payé. L’avis sera affiché dans les villages avant le
          marché. »
        </p>
        <p>« Écrivez que ce sont des voleurs. Pas un mot sur nous. »</p>
        <p>« Et si ça ne donne rien ? »</p>
        <p>
          « Vous irez les chercher vous-même, habillé en marchand. Je les veux vivants, Elyndor. Je veux savoir qui d’autre a lu
          ces feuilles. »
        </p>
        <p>
          Si le groupe a le dossier, elle ajoute : « Et rapportez-moi les trois. » Si elle l’a déjà repris, elle dit
          plutôt : « Quelqu’un avait recollé le cachet. Il y a une copie quelque part, trouvez-la. » À côté des
          personnages, S’rifa rentre la tête dans les épaules.
        </p>
        <p>
          Si Elyndor a croisé les personnages dans la salle des casiers, il décrit leurs visages un par un. Il se garde
          bien d’expliquer comment il les a vus de si près.
        </p>
        <Autrement titre="Si le groupe a déjà tout entendu dans la ravine">
          <p>
            Ne rejouez pas la conversation. Larethil passe sans parler, et les personnages, couchés dans l’herbe, voient
            le bas de sa robe claire à un mètre de leur nez.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le garçon dans les épines">
        <ALire>
          <p>
            Vous repartez à quatre pattes. Les sifflets ont repris, un peu plus loin. Vous alliez contourner un gros buisson
            d’épines quand vous entendez respirer à l’intérieur.
          </p>
          <p>
            C’est un garçon maigre, dans une tunique de la Légion trop grande pour lui. Il a le visage griffé, et sa cheville est
            tournée du mauvais côté. Il se mord le poing pour ne pas crier. Quand il vous voit, il secoue la tête très vite. Dans
            l’autre main, il tient une petite clé.
          </p>
        </ALire>
        <p>
          Fenn a dix-sept ans. Il est né à Puits-Maigre et il s’est engagé au printemps, pour la solde et pour les
          bottes. Cette nuit, il a pris la clé des fers au corps de garde pour aller délivrer un ami au sous-sol. Arrivé
          en haut de l’escalier, il n’a pas osé descendre et il s’est enfui.
        </p>
        <p>
          « Vous étiez en bas, vous aussi ? » Il regarde leurs poignets. « Il y avait un grand, avec une oreille abîmée. C’est
          mon ami. Il est sorti ? »
        </p>
        <p>
          Cet ami est l’un des quatre autres prisonniers du scénario 1, et les joueurs savent s’ils lui ont ouvert ou
          pas. Laissez-les dire la vérité, ou mentir. Puis, à deux cents pas de là, un sifflet répond à un autre. Il
          faut se décider.
        </p>
        <Choix
          options={[
            {
              quoi: 'Emmener Fenn',
              test: 'Guérison ou Survie DD 10',
              suite: 'On lui remet la cheville en place et il peut marcher. Sa clé ouvre tous les fers et il montre le chemin jusqu’au goulet. Demain, son village fera bon accueil au groupe.',
              rate: 'il marchera quand même, mais il a crié. Distance -1.'
            },
            {
              quoi: 'Prendre la clé et partir',
              suite: 'Les fers tombent et le groupe avance plus vite, Distance +1. Quelques minutes plus tard, les soldats trouvent Fenn. Il a très peur et il leur décrit tout le monde. Sur l’avis de recherche, les portraits seront ressemblants.'
            },
            {
              quoi: 'Passer son chemin',
              suite: 'La Distance ne change pas et Fenn garde sa clé. Les soldats le trouvent et lui font décrire tout le monde. Sur l’avis de recherche, les portraits seront ressemblants.'
            },
            {
              quoi: 'Le faire crier pour attirer les soldats',
              suite: 'Distance +2. Les elfes courent vers lui, et le groupe l’entend longtemps. Il décrira tout le monde, et les portraits de l’avis de recherche seront ressemblants. S’rifa a été livrée aux soldats, elle aussi. Elle marche devant sans un mot et n’aide plus personne jusqu’au matin.'
            }
          ]}
        />
      </BookSection>

      <BookSection title="Le piège du goulet">
        <p>
          Une heure avant l’aube, une barre de falaises coupe la route. Le chemin s’enfonce entre deux grandes dalles
          penchées l’une vers l’autre. Ça fait un couloir de vingt pas de long, où on passe un par un. C’est le goulet.
        </p>
        <p>
          Il y a bien une route pour les chevaux, mais elle contourne tout par le nord et prend des heures. Les soldats
          sont à pied et devront passer ici, eux aussi.
        </p>
        <p>
          C’est la dernière chance de les ralentir. Au-dessus de l’entrée, un bloc gros comme une charrette tient à peine en
          équilibre. Une vieille tour écroulée se dresse à côté. En y grimpant, on compte les torches et on voit d’où elles
          viennent.
        </p>
        <p>« S’rifa regarde ce caillou depuis des années, murmure la contrebandière. Elle s’est toujours demandé ce que ça ferait. »</p>
        <p>
          Les joueurs se mettent d’accord sur un seul plan et font un seul jet. La Distance peut maintenant monter
          jusqu’à 5. Acceptez toute autre idée qui tient debout, avec le même DD et les mêmes effets.
        </p>
        <Choix
          titre="Un plan pour le goulet"
          options={[
            {
              quoi: 'Faire tomber le bloc',
              test: 'Athlétisme DD 12',
              suite: 'Le groupe traverse, puis il pousse. Le couloir est bouché et les soldats jurent en elfique de l’autre côté. Distance +2.',
              rate: 'le bloc part trop tôt et roule dans la pente sans rien boucher. Distance -1, et 1d6 dégâts pour celui qui poussait.'
            },
            {
              quoi: 'Laisser une fausse piste',
              test: 'Survie DD 12',
              suite: 'Des traces bien visibles longent la falaise, et les soldats les suivent. Distance +2.',
              rate: 'le guide glisse dans les cailloux et sa chute s’entend de loin. Distance -1, et 1d6 dégâts pour lui.'
            },
            {
              quoi: 'Montrer des fantômes',
              test: 'Illusion DD 12',
              suite: 'Des silhouettes courent sur une crête voisine. Toutes les torches partent derrière elles. Distance +2.',
              rate: 'les silhouettes disparaissent d’un coup et une flèche part vers le lanceur du sort. Distance -1, et 1d6 dégâts pour lui.'
            },
            {
              quoi: 'Retenir les soldats à l’entrée',
              prix: 'Trois tours de combat',
              suite: 'Un volontaire affronte seul un vétéran du Thalmor pendant que les autres préparent leur plan. S’il est encore debout après trois tours, il donne +2 au jet. S’il tombe à 0 Santé, ses amis le tirent dans le couloir par les bras et il garde une Blessure.'
            }
          ]}
        />
        <p>
          Même si le plan rate, le groupe passe. S’il lui reste au moins 1 de Distance, il est tiré d’affaire : allez à
          « Halte au lever du soleil ». Sinon, la patrouille le rattrape et vous jouez la scène suivante.
        </p>
      </BookSection>

      <BookSection title="L’assaut de la patrouille">
        <p>
          La Distance vient de tomber à 0. Un vétéran et deux ou trois éclaireurs surgissent du noir, et le vétéran
          siffle pour appeler les autres. Ils ont l’ordre de prendre tout le monde vivant, alors ils plaquent les gens
          au sol et cherchent des mains à attacher.
        </p>
        <Choix
          options={[
            {
              quoi: 'Se battre',
              suite: 'Le groupe a trois tours pour gagner. Au quatrième, deux éclaireurs de plus arrivent. Les vainqueurs peuvent emporter une cape elfique, et le forgeron du village la prendra comme paiement.'
            },
            {
              quoi: 'S’enfuir',
              test: 'Jet de groupe, Athlétisme ou Furtivité DD 13',
              suite: 'Tout le monde s’échappe. Un personnage qui a raté son propre jet prend un dernier coup en partant, s’il avait un ennemi au contact.',
              rate: 'personne n’arrive à se dégager et le combat continue.'
            },
            {
              quoi: 'Se rendre',
              suite: 'Les soldats attachent tout le monde. Allez à « Prisonniers de Larethil », comme pour un groupe battu.'
            }
          ]}
        />
        <p>
          Après une victoire ou une fuite réussie, la Distance remonte à 2. Reprenez la nuit là où elle s’était arrêtée, sans
          refaire le jet raté.
        </p>
      </BookSection>

      <Adversaires
        titre="La patrouille (pour quatre PJ)"
        liste={[
          { nom: 'Vétéran du Thalmor', nombre: '1', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Siffle au premier tour. Deux éclaireurs arrivent au quatrième.' },
          { nom: 'Éclaireur', nombre: '2 ou 3', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Essaie de capturer sa cible. Fuit à la moitié de sa Santé.' },
          { nom: 'Légionnaire de Brisegrès', nombre: '4, sauf avec Varo pour allié', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'S’arrête aux pierres rouges et se rend facilement. Decius a le même profil.' }
        ]}
      />

      <BookSection title="Prisonniers de Larethil">
        <p>
          Jouez cette scène si le groupe a perdu ou s’est rendu. Elle remplace le reste de la nuit, et aucun personnage
          n’y meurt. Sinon, passez directement à « Halte au lever du soleil ».
        </p>
        <p>
          Les soldats ramènent leurs prisonniers aux pierres rouges, du côté de l’Empire. Ils leur remettent des fers et
          leur prennent tout, même le dossier et la lettre du conseiller Daro. Si S’rifa et Fenn étaient avec le groupe,
          ils se sont jetés dans les buissons au premier coup, et personne ne les a cherchés.
        </p>
        <p>
          Si Ammar était avec eux, deux soldats l’emmènent aussitôt vers la côte, où un bateau l’attend. En passant, il
          laisse tomber un petit bâtonnet d’os et le pousse du pied vers le groupe. Si les personnages l’avaient déjà
          ramassé au fort, ils le gardent : le soldat qui les fouille le prend pour un déchet.
        </p>

        <BookHeading>Les questions de la justicière</BookHeading>
        <p>Larethil s’accroupit devant eux. Elle est très polie.</p>
        <p>
          « Vous étiez au mauvais endroit cette nuit, je le sais bien. Dites-moi seulement ce que vous avez lu. Et qui d’autre
          l’a lu. »
        </p>
        <p>
          Laissez chacun répondre, mentir ou se taire. Quoi qu’ils disent, elle ne les libérera pas. Dans son buisson,
          S’rifa écoute. Si quelqu’un donne son nom, elle ne viendra pas les aider.
        </p>
        <p>
          Larethil se relève et règle la suite devant eux, sans baisser la voix. Un cavalier affichera leur portrait dans les
          villages, et des soldats habillés en marchands iront voir sur place qui les a aidés. Puis elle part rassembler ses
          hommes.
        </p>

        <BookHeading>L’évasion avant l’aube</BookHeading>
        <p>
          Le ciel pâlit. Les soldats bouclent leurs sacs, et un seul homme garde les prisonniers. Il dort debout. Quelqu’un
          rampe dans l’herbe derrière eux.
        </p>
        <p>
          Si le groupe a aidé Fenn, c’est lui. Il est revenu en boitant avec sa clé, et il tremble tellement qu’il rate
          trois fois la serrure.
        </p>
        <p>
          Sinon, c’est S’rifa avec son épingle, à condition que personne n’ait donné son nom ni fait crier Fenn. Un
          personnage qui a échappé aux soldats peut aussi s’en charger. Il n’y a pas de jet à faire : le garde dort
          toujours, et on lui a déjà volé son arme.
        </p>
        <Autrement titre="Si personne ne vient">
          <p>
            Une longue épine ramassée par terre peut ouvrir les fers, avec un jet de Crochetage DD 12. Si le jet rate,
            le garde se réveille et il faut l’assommer avant qu’il siffle. Si le garde a le temps de siffler, les
            archers tirent sur les fuyards : 1d6 dégâts pour chacun, et le groupe part sans arme.
          </p>
        </Autrement>
        <p>
          Tout le monde repasse la frontière en courant, traverse les herbes et arrive au creux abrité avec le soleil.
          Il fait trop clair pour que Larethil les suive. Mais elle a eu le temps de bien les regarder, et les portraits
          de l’avis de recherche seront ressemblants.
        </p>
      </BookSection>

      <BookSection title="Halte au lever du soleil">
        <ALire>
          <p>
            Vous entendez un coup de sifflet, très loin derrière les falaises. Un autre lui répond, plus loin encore. Vous
            attendez le suivant. Il ne vient pas.
          </p>
          <p>
            Le ciel devient gris, puis rose. De la fumée monte encore à l’endroit du fort. Vous êtes assis par terre, dans un
            creux à l’abri du vent. Vous vous êtes tirés par le bras toute la nuit, et vous voyez enfin la tête des autres.
          </p>
        </ALire>
        <p>
          Ne vous pressez pas. Proposez à chaque joueur de poser une question au personnage de son voisin. Demandez qui
          monte la garde, et qui s’endort assis. S’rifa ouvre les derniers fers avec son épingle. Si elle n’est pas là,
          il faudra les cacher sous ses manches jusqu’à la forge du village.
        </p>
        <p>
          Si le groupe a encore le dossier, il peut enfin le lire. Il y trouve une liste de vieilles machines
          payées une fortune, une carte que personne ne sait lire et un ordre de faire taire les témoins, signé Vaelion Sul. Les personnages savent maintenant pourquoi on les poursuit. Ce que les elfes construisent reste un mystère.
        </p>
        <p>
          Si Ammar est là, il en sait plus, mais il respire mal et parle par petits bouts. Il promet de tout raconter au
          village, une fois ses côtes bandées.
        </p>

        <BookHeading>Le secret de S’rifa</BookHeading>
        <p>
          Jouez cette scène si le groupe n’a pas le dossier et s’entend encore bien avec S’rifa. Elle a une copie de la
          carte, cousue dans sa veste, et elle n’ose pas le dire. Un jet de Perception DD 12 suffit pour voir qu’elle
          touche sans arrêt sa doublure.
        </p>
        <p>« Quoi ? S’rifa a froid, c’est tout. »</p>
        <p>
          Si on insiste un peu, elle soupire. Elle défait la couture avec une griffe, mais elle garde le papier plié
          dans sa main.
        </p>
        <p>
          « Bon. Le dossier des elfes, S’rifa l’avait déjà ouvert. Il y a trois semaines. Elle a cru que c’était un trésor, alors
          elle a recopié la carte. Elle allait vous le dire. Elle attendait de voir si vous étiez du genre à la vendre aux
          soldats. »
        </p>
        <p>
          Elle a lu les deux autres feuilles et peut les raconter, avec le nom de Vaelion Sul au bas de l’ordre. Elle donne la
          carte contre un service à rendre plus tard, et elle veut entendre la promesse à voix haute. Notez-la. S’rifa viendra la
          réclamer au scénario 8.
        </p>
        <Autrement titre="Si la copie ne sort pas ce matin">
          <p>
            Si personne n’a rien vu, si S’rifa boude ou si elle n’est pas là, ce n’est pas grave. La copie attendra le
            groupe à l’auberge du scénario 3.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le sentier de Puits-Maigre">
        <p>
          Gardez dix minutes pour finir. Le creux n’a ni eau ni nourriture, et il est temps de repartir.
        </p>
        <ALire>
          <p>
            Le soleil passe par-dessus les falaises et vous chauffe le dos. Devant vous, un sentier descend entre des collines
            jaunes et tourne derrière une bosse. Une petite fumée monte de l’autre côté. Quelqu’un vient d’allumer son feu.
          </p>
          <p>
            Vous vous levez en grimaçant. Vos vêtements ont séché sur vous et la boue craque aux genoux. Vous avez faim,
            et vous vous rendez compte que vous ne chuchotez plus.
          </p>
        </ALire>
        <p>S’rifa renoue sa ceinture en regardant le sentier.</p>
        <p>
          « Les elfes sont rentrés, mais ils ne vont pas vous oublier. D’abord l’affiche, ensuite les faux marchands. Ça vous
          laisse deux ou trois heures. Alors on descend, vous mangez, on vous recoud, et vous trouvez quelqu’un pour vous
          expliquer cette histoire de dossier. »
        </p>
        <p>
          « S’rifa passe devant. Comptez jusqu’à mille et venez à l’auberge, au Seau percé. Et trouvez-vous des noms ! Des noms
          ordinaires. On va vous demander qui vous êtes, et il ne faudra pas réfléchir. »
        </p>
        <p>
          Faites choisir ces faux noms avant de ranger les dés. Le scénario 3 commence une petite heure plus tard, en haut de la
          rue de Puits-Maigre. Un homme avec une lance les regarde arriver.
        </p>
        <Autrement titre="Si S’rifa est partie ou ne leur parle plus">
          <p>
            Fenn ou Ammar peut dire la même chose. Si le groupe est tout seul, il a quand même entendu les ordres de
            Larethil pendant la nuit. Résumez-les vous-même et demandez aux joueurs ce qu’ils répondront à l’entrée du
            village.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le prix d’une nuit de fuite">
        <p>
          Cochez ce qui s’est passé à votre table. La Distance devient du temps au village, avant l’arrivée des faux marchands.
          On le compte en crans d’une demi-heure. Chaque personnage gagne aussi +1 dans une compétence qu’il a utilisée cette
          nuit.
        </p>
        <Bilan
          lignes={[
            { fait: 'La Distance finit à 5.', change: 'Le Thalmor a perdu leur trace. Le groupe a six crans au village.', quand: 'Scénario 3' },
            { fait: 'La Distance finit à 3 ou 4.', change: 'Les éclaireurs ont vu de quel côté ils descendaient. Cinq crans.', quand: 'Scénario 3' },
            { fait: 'La Distance finit à 1 ou 2, ou le groupe a été capturé.', change: 'Le Thalmor sait très bien où va le groupe. Quatre crans.', quand: 'Scénario 3' },
            { fait: 'Fenn est rentré avec eux, ou il les a délivrés.', change: 'Le guetteur Keld a vu grandir Fenn, et il les laisse entrer. +2 au premier jet de Discours au village.', quand: 'Scénario 3' },
            { fait: 'Fenn a été laissé aux soldats, ou le groupe a été capturé.', change: 'Leurs portraits seront ressemblants sur l’avis de recherche. En ville, le Thalmor les reconnaîtra plus facilement.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe a une cape elfique.', change: 'Le forgeron Hadring l’échange contre une arme et une armure légère pour chacun.', quand: 'Scénario 3' },
            { fait: 'Le groupe a toujours le dossier.', change: 'Il a la carte de la ruine et de quoi prouver ce que prépare le Thalmor.', quand: 'Scénarios 3 et 4' },
            { fait: 'S’rifa a donné sa copie.', change: 'Le groupe a la carte, mais pas les preuves. Il doit un service à S’rifa.', quand: 'Acte II et scénario 8' },
            { fait: 'Le groupe n’a ni dossier ni copie.', change: 'La copie l’attend à l’auberge du village.', quand: 'Scénario 3' },
            { fait: 'Ammar a tenu jusqu’au matin.', change: 'Une fois soigné, il raconte tout et donne deux noms.', quand: 'Scénario 3' },
            { fait: 'Ammar a été repris cette nuit.', change: 'Le groupe a son bâtonnet d’os. En ville, un ami d’Ammar le reconnaîtra.', quand: 'Scénarios 3 et 4' },
            { fait: 'Le groupe a été capturé avec la lettre du conseiller Daro.', change: 'La lettre est perdue, et le +2 pour parler à Daro ou à la légate Serena aussi.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
