import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Travail discret, dents longues' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="Trois services à rendre">
        <ALire>
          <p>
            Votre contact a mal dormi, cela se voit. Il a poussé sa vaisselle du matin au bout de la table pour faire de
            la place, et il a posé devant vous trois bouts de papier, chacun coincé sous un verre pour que le courant
            d’air ne les emporte pas. Ce sont des lettres, en fait. L’une est écrite sur du papier d’emballage, d’une
            main qui n’a pas l’habitude.
          </p>
          <p>
            « Elles sont arrivées ici parce que la garde n’a pas voulu les prendre », explique votre contact. Il les relit
            une dernière fois, puis il les tourne vers vous. Il est question d’un hameau qu’on pille la nuit, où deux
            personnes sont mortes. Il est question d’une auberge que vous connaissez bien, puisque vous y avez dormi. La
            troisième parle d’une caravane bloquée devant un col, et de quelqu’un qui paie comptant.
          </p>
        </ALire>
        <p>
          Les personnages savent maintenant que le Thalmor vise l’Airain creux. Ils savent aussi que le chemin de la
          ruine se mesure à partir d’une vieille borne, la septième, et que personne en ville n’a pu leur dire où elle
          se trouve. Leur contact connaît des gens qui l’ont peut-être sous les yeux sans le savoir. Il s’agit
          de <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> à Haltevoie, ou
          de <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> à Sentinelle. S’il a été livré à Syllandil au scénario
          précédent, <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> prend sa place et demande plus cher.
        </p>
        <p>
          Il propose trois travaux. Chacun d’eux mène à la borne, par un chemin différent, et les joueurs peuvent choisir selon leur envie sans risquer de se tromper. Le premier travail terminé leur donne
          l’emplacement. Le deuxième, s’ils ont le courage d’en faire un autre, leur rapporte de l’argent, un allié et
          un avantage pour la ruine. Je vous déconseille d’en jouer trois, car ils y perdraient trop de jours.
        </p>
        <p> Le contact insiste sur un point avant de les laisser choisir. Ces gens ont peur, et il leur a promis qu’on réglerait leurs ennuis sans que toute la ville en parle. </p>
        <RuleBox title="L’Avance" label="Règle">
          <p>
            L’expédition part dans huit jours, mais ses éclaireurs la précèdent. Le groupe commence avec 4 jours
            d’Avance sur eux. Aller s’occuper du hameau en coûte 2, l’auberge 1, et la caravane 2. Chaque journée de repos ou de détour en coûte 1. </p> <p> Le hameau et le col se trouvent déjà sur la route de la montagne, à moins d’une journée de la ville, et ces chiffres comprennent l’aller et le retour. Les trois jours de marche jusqu’à la ruine n’entrent pas dans le compte, puisque les éclaireurs doivent les faire aussi. </p>
          <p>
            S’il lui reste au moins 2 jours, le groupe arrivera le premier à la ruine et pourra préparer sa sortie. Avec
            un seul jour, il verra des feux de camp dans la vallée en arrivant. À 0 ou moins, des éclaireurs l’auront
            précédé, et des cordes neuves pendront déjà près de l’entrée. Annoncez ces chiffres aux joueurs avant qu’ils choisissent.
          </p>
          <p>
            L’Attention garde sa valeur et ses règles du scénario précédent.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le hameau qu’on pille la nuit">
        <p>
          Val-aux-Gerbes compte onze familles et un seul puits. Près de Haltevoie, c’est un pays de blé trempé et de
          chemins boueux, où les traces se lisent facilement. Du côté de Sentinelle, on y cultive une orge basse entre
          des canaux d’irrigation. On s’y cache mal, mais on peut inonder une parcelle en ouvrant une vanne. Depuis une
          semaine, des visiteurs y viennent chaque nuit. La quatrième fois, ils ont laissé un couple mort dans son lit,
          les Orsel, avec des marques au cou et aux poignets. On raconte que ce sont des draugr. La garde a répondu que
          c’étaient sûrement des bandits, et elle n’a envoyé personne.
        </p>
        <p>
          C’est <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne, qui reçoit le groupe, dans une cuisine où
          quelqu’un a visiblement dormi par terre. Elle a passé soixante-dix ans. Elle pose une bourse sur la table
          avant même de dire bonjour.
        </p>
        <p>
          « On a fait la quête. Comptez, si vous voulez, moi je l’ai compté deux fois. On a demandé à la ville, et le
          monsieur nous a dit qu’on lui faisait perdre son temps. » Elle repousse la bourse vers eux. « Les Orsel, je
          les ai mariés. C’est moi qui les ai trouvés. Alors draugr ou pas draugr, je voudrais que ça s’arrête, et je
          voudrais qu’on puisse les enterrer sans se dépêcher de rentrer avant la nuit. »
        </p>

        <BookHeading>Une journée à chercher</BookHeading>
        <p>
          En posant des questions, les personnages remarqueront vite que ces draugr ont des goûts étranges. Ils ont
          laissé le grain, alors qu’ils ont pris de la corde, de l’huile, des clous et deux poulies, c’est-à-dire de
          quoi descendre dans un puits profond. Les tiges cassées dessinent un trajet bien droit à travers les champs,
          et le cadenas de la grange a été ouvert avec soin. Ils ont aussi arraché le plancher des Orsel. Mira l’a vu et
          elle n’y comprend rien.
        </p>
        <p>
          Le voisin, lui, a compris. <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> a trouvé l’an dernier, au fond d’un
          ravin, des fragments de métal qui lui ont paru jolis, et il les garde dans un coffret sous sa mangeoire. C’est
          ce coffret que l’on cherche. Les pillards se sont trompés de maison, et les Orsel sont morts pour cela. Odran
          n’a rien dit à personne. Il en a honte au point de ne plus traverser la cour quand Mira s’y trouve.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Il garde les yeux sur ses bottes. « Écoutez, c’était de la
          ferraille. Du métal qui rouille pas comme il faut. Je me suis dit que c’était vieux, plus vieux que tout ce
          qu’on a ici, et que ça ferait plaisir aux petits. J’ai entendu du bruit chez eux, cette nuit-là. J’ai cru…
          Non, j’ai pas cru, j’ai bien su. J’y suis pas allé. »
        </p>

        <BookHeading>Ronvek et ses quatre draugr</BookHeading>
        <p>
          Les visiteurs reviennent à la nuit, le visage gris de cendre. Leur
          chef, <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, est un ancien soldat, un Nordique qui a pris l’habitude
          de piller avec méthode. Il a répandu lui-même l’histoire des draugr pour que les gens restent chez eux et que
          personne ne soit blessé. Il avait interdit de tuer. L’un de ses quatre hommes, Skerr, a étranglé les Orsel
          quand ils se sont réveillés, et Ronvek ne sait plus quoi faire de lui. Il en a peur, et il a besoin de tous
          ses bras.
        </p>
        <p>
          La plupart des groupes voudront leur tendre une embuscade. On peut se poster sur un toit, dans la grange ou au milieu du champ. Une Furtivité réussie, DD 12, ajoute 1d6 dégâts à la première attaque. Dès
          que deux de ses hommes sont tombés, Ronvek sonne la retraite.
        </p>
        <p>
          On peut aussi lui parler, par exemple en l’appelant depuis une fenêtre. Le test de Discours est à DD 13, avec
          +2 si quelqu’un prononce le nom de Skerr.</p> <p>« Baissez ça, vous autres, ordonne Ronvek à ses hommes. Qui vous a donné ce nom ? » On lui parle des Orsel. Il s’essuie la figure, et la cendre s’en va par plaques. « J’avais dit qu’on ne touchait à personne. Je l’avais dit devant tout le monde. »</p> <p>« Elle allait crier, dit Skerr. Vous étiez dehors, vous, chef. Elle me regardait et elle allait crier. »</p> <p>« Tais-toi. Tais-toi, maintenant. »</p> <p> Contre un départ libre, il livrera l’assassin et dira où il devait remettre le coffret. Le hameau voudra pendre Skerr
          dans l’heure, et Mira demandera aux personnages de trancher, devant tout le monde.
        </p>
        <p>
          La troisième solution consiste à donner le coffret aux pillards et à les suivre, avec un test de Furtivité DD
          12. Personne ne se bat cette nuit-là. Le groupe voit un acheteur vêtu de gris, qui travaille pour Vaelor,
          payer Ronvek au pied d’une vieille borne et repartir vers la ville. Le hameau est tranquille, mais le Thalmor
          a obtenu ses fragments.
        </p>
        <p>
          Dans tous les cas, le lieu du rendez-vous est la borne sept. Ronvek porte sur lui un billet fermé par une cire
          aux trois plumes, avec un croquis du vieux chemin et les mots « puits d’admission ». Au dos, il a recopié sans
          comprendre ce que disait son acheteur : « Tablette. Vaisseau éthernautique. »
        </p>
        <p>
          Si le coffret est encore là, Odran veut bien le donner, à condition que l’on n’explique pas à Mira pourquoi
          les Orsel sont morts. On y trouve une tige d’airain qui donnera +2 à un seul test sur un mécanisme de la
          ruine. Rien n’oblige les personnages à tenir leur promesse. Avant leur départ, Mira les remercie, puis elle leur demande s’ils ont compris, eux, pourquoi c’est tombé sur les Orsel. Odran est juste derrière elle, avec une pelle, parce qu’il creuse la tombe.
        </p>
      </BookSection>

      <BookSection title="Les bourses de la Lanterne sourde">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj> tient son auberge depuis vingt ans et il est en train de
          la perdre. Des bourses disparaissent alors que les ceintures n’ont pas bougé. La porte de derrière, qu’il
          ferme lui-même, se retrouve ouverte le matin. Un habitué jure avoir vu un homme qui, d’après tous les autres,
          n’était pas dans la salle. Bren ne veut pas de la garde chez lui. Il offre une chambre, les repas et cinquante
          septims.
        </p>
        <p>
          « Moi, je ne demande pas grand-chose, dit-il. Vous vous installez, vous mangez, vous regardez. Le ragoût est
          bon, ce soir. Si vous trouvez qui c’est, vous venez me le dire à moi, d’accord ? À moi d’abord. »
        </p>
        <p>
          C’est une enquête en une soirée, dans un seul lieu, et elle convient bien à un groupe qui aime discuter avec
          tout le monde. Trois choses finissent par se recouper. Les témoins décrivent chaque fois un voleur différent.
          Un verre est commandé tous les soirs à la table proche de la porte de derrière, et Bren le retrouve plein.
          Enfin, les victimes étaient toutes des voyageurs arrivés depuis peu, et on a fouillé leurs papiers. Le voleur
          s’intéresse aux cachets bien plus qu’à l’argent.
        </p>
        <p>
          Si les personnages ont lu la liste de paiements au scénario 4, ils s’aperçoivent que les trois dates
          correspondent aux vols, et ils ont +2 pour toute l’enquête. Ils peuvent examiner la porte, avec un test de
          Perception ou de Crochetage DD 12. Un loquet est caché dans le montant et ouvre sur une soupente, où quelqu’un
          dort sous une couverture trop courte. Une page de catalogue, frottée au fusain, est glissée dessous. Ils
          peuvent aussi tendre un appât. L’un d’eux laisse dépasser un pli scellé, parle un peu fort d’Ammar, et la
          voleuse vient à lui, ce qui donne +2 pour la repérer. L’Attention monte de 1, car elle n’est pas la seule à
          avoir entendu.
        </p>

        <BookHeading>La fille que personne ne se rappelle</BookHeading>
        <p>
          <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj> a vingt-deux ans et une dette que son père lui a laissée.
          Syllandil l’a rachetée. Il lui a donné une broche enchantée qui brouille le souvenir de son visage, et depuis,
          elle fouille les voyageurs pour lui. Elle prend les bourses pour que cela ressemble à du vol. Acculée, elle
          file par les toits, et il faut un test d’Athlétisme DD 14 pour la rattraper. Mais si on lui laisse la porte
          libre et qu’on lui parle, elle reste.
        </p>
        <p>
          « Je sais rien, moi. Lâchez-moi. » On ne la tenait pas. Elle s’en rend compte et elle s’assoit sur une marche.
          « Il est au courant, Bren ? » </p> <p> Elle insiste jusqu’à ce qu’on lui réponde. « Il me met de la soupe de côté, vous savez. Il croit que
          je suis timide. » Elle s’essuie le nez avec sa manche. « J’ai pas fait ça pour m’amuser. Je rembourse. Ils sont
          venus avec le papier, ils avaient racheté toute la dette, et ils ont dit que c’était pour rendre service. Vous
          auriez fait quoi, vous ? »
        </p>
        <p>
          La livrer à la garde coûte 2 points d’Attention, car elle parlera en cellule. Bren, qui voulait justement
          éviter cela, ne paie que la moitié et ne loge plus le groupe. La cacher coûte 1 point, puisque Syllandil se
          demande où est passée son informatrice. Il lui faut alors un toit,
          que <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> offrira et que Nahla fera payer. En échange, elle donne la
          page, garde sa broche et devra un service aux personnages.
        </p>
        <p>
          On peut enfin la convaincre de travailler contre Syllandil, avec un test de Discours DD 13. Elle lui décrit
          alors d’autres voyageurs et l’Attention baisse de 2. Si le test échoue de 1 à 4 points, l’effet est le même,
          mais Syllandil comprendra d’ici une semaine et elle le sait très bien. Si l’échec est plus grave, elle
          s’enfuit en abandonnant la page.
        </p>
        <p>
          Cette page est ce que le groupe cherchait. Kesta l’a volée à Syllandil lui-même, pour avoir de quoi se
          défendre un jour. Une entrée y est cerclée : « Tablette, dite du vaisseau éthernautique. Provenance : puits
          d’admission, une demi-journée au nord de la borne sept, vieux chemin des mines. »
        </p>
      </BookSection>

      <BookSection title="Le col fermé">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> doit faire passer ses chariots par un col que plus personne
          n’emprunte, et il cherche une escorte. Les personnages l’ont sans doute rencontré à Puits-Maigre. Si la
          campagne se passe à Haltevoie, il est arrivé de Sentinelle par la mer et il a loué des chariots sur place, ce
          dont il se plaint beaucoup. Si le groupe l’a perdu à l’acte I, c’est sa nièce Zahrasha qui tient les rênes.
        </p>
        <p>
          « Ra’zzir paie la moitié ce matin et l’autre moitié en bas, de l’autre côté, dit-il. C’est honnête, non ? Il
          ne demande pas pourquoi vos portraits circulent. Vous, vous ne demandez pas pourquoi il est pressé. Et
          surveillez le deuxième chariot, la roue fait un bruit que Ra’zzir n’aime pas du tout. »
        </p>
        <p>
          Côté Haltevoie, le col est noyé de brouillard et couvert de bruyère, et l’on y entend les gens avant de les
          voir. Côté Sentinelle, la pierre est nue et le vent très sec. On voit arriver l’ennemi de loin, mais il voit
          aussi très bien la caravane.
        </p>

        <ALire>
          <p>
            La route s’arrête net. Des rochers gros comme des veaux sont tombés en travers, et la caravane s’immobilise
            derrière vous dans un concert de freins et de jurons. En descendant de votre chariot, vous passez la main
            sur la pierre la plus proche. Elle porte des marques de pioche, et elles sont fraîches.
          </p>
          <p>
            Alors quelqu’un vous appelle d’en haut. Ils sont cinq, assis sur la pente, enveloppés dans des couvertures.
            Une femme se lève, un arc à la main, la corde détendue. Elle doit attendre ici depuis plusieurs jours. Elle
            a les lèvres gercées et, quand elle parle, sa voix est enrouée. « Pas plus loin. Dites à votre marchand de
            descendre aussi, je veux voir tout le monde. »
          </p>
        </ALire>
        <p>
          À Haltevoie, ces gens sont des Crevassais de la montagne et leur meneuse s’appelle Ysolde. À Sentinelle, ce
          sont des bergers, d’une famille attachée à la faction des Couronnes qui garde ce col depuis toujours, et elle
          s’appelle Hajar. La marchandise ne l’intéresse pas. Des étrangers bien habillés sont venus au village parce
          qu’ils voulaient rouvrir la vieille ruine, et ils ont engagé trois des siens comme guides. Aucun n’est revenu.
          Elle a donc fermé la route, en se disant que quelqu’un finirait bien par venir s’expliquer.
        </p>
        <p>
          « Vous êtes avec eux ? » demande-t-elle.
        </p>
        <p>
          « Avec personne, répond Ra’zzir. Ra’zzir transporte des épices. »
        </p>
        <p>
          « Eux aussi, ils disaient qu’ils avaient des épices. » Elle le regarde un moment. « Ouvrez les chariots. »
        </p>
        <p>
          « Tous ? »
        </p>
        <p>
          « Tous, oui. J’ai le temps. »
        </p>

        <BookHeading>La troisième voiture</BookHeading>
        <p>
          Il y a dans le troisième chariot une caisse qui sonne bizarrement quand on la déplace. Sous une couche
          d’épices, elle contient des pièces dwemers emballées dans de la laine, avec le cachet aux trois plumes, à
          destination du chantier d’Alinor. Ra’zzir s’en doutait un peu. On l’a très bien payé, il n’a pas posé la
          question, et il n’en est pas fier quand on la lui pose.
        </p>
        <p>
          Donner la caisse à la meneuse règle tout de suite l’affaire. Elle ouvre le col et montre elle-même la borne
          sept au groupe. Mais Ra’zzir perd un gros client, il refuse de payer, et l’Attention monte de 1. À l’inverse,
          les personnages peuvent se taire et livrer la caisse. Ils touchent la paie entière et l’Attention baisse de 1,
          puisque le Thalmor les prend désormais pour des employés. Le chantier, lui, recevra ses pièces.
        </p>
        <p>
          On peut aussi négocier en gardant la caisse, avec un test de Discours DD 13. La meneuse demande alors qu’on
          cherche ses trois guides dans la ruine et qu’on revienne lui dire ce qu’ils sont devenus, même si la nouvelle
          est mauvaise. Notez bien cette promesse, elle comptera aux scénarios 6 et 7. Si le test échoue de plus de 4
          points, elle garde un chariot en gage jusqu’à la réponse et laisse passer les autres.
        </p>
        <p>
          Reste à passer sans son accord. De front, il faut affronter cinq combattants bien abrités dans les rochers. Un
          sentier de chèvres permet de les contourner, avec un test de groupe en Survie DD 12, et l’on y perd un chariot
          si le test échoue.
        </p>
        <p>
          L’étiquette d’expédition de la caisse indique le vieux chemin, la borne sept et le « puits d’admission », qui
          sert de point de collecte. Si personne n’a ouvert la caisse, Ra’zzir glissera cette étiquette au groupe au
          moment de se quitter, l’air gêné, en disant qu’il préfère ne pas l’avoir sur lui.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Lire les traces du hameau',
            competence: 'Survie ou Perception',
            dd: 11,
            reussite: 'Ils étaient cinq, ils suivent toujours le même trajet, et la prochaine maison sera celle d’Odran.',
            echec: 'On comprend qu’ils reviendront, mais on ne sait pas où. Ronvek agira avant le groupe cette nuit.'
          },
          {
            situation: 'Faire avouer Odran',
            competence: 'Discours',
            dd: 12,
            reussite: 'Il montre le coffret, puis le ravin où il l’a trouvé.',
            echec: 'Il se ferme, et il essaiera de déplacer le coffret tout seul à la tombée de la nuit.'
          },
          {
            situation: 'Repérer la voleuse dans la salle',
            competence: 'Perception',
            dd: 13,
            reussite: 'Le personnage remarque une chaise que tout le monde contourne sans jamais la regarder. Kesta y est assise.',
            echec: 'On ne la voit qu’une fois sa main dans un sac. Un personnage y perd un objet ou un feuillet, jusqu’à ce qu’elle soit prise.'
          },
          {
            situation: 'Comprendre à quoi servent les pièces',
            competence: 'Savoir (Dwemers)',
            dd: 13,
            reussite: 'Ce sont des articulations. Celui à qui on les destine serait haut comme une tour.',
            echec: 'Une pièce se met à bourdonner dans la main du personnage. Les bêtes s’affolent et le bruit s’entend de loin.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Au hameau. Il se replie quand deux de ses hommes sont tombés, et il se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Fuit à la moitié de sa Santé, sauf Skerr, qui sait ce qui l’attend s’il est pris.' },
          { nom: 'Gens du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au col. Ils sont à couvert et en hauteur. Ils arrêtent de se battre au premier mort, d’un côté ou de l’autre.' },
          { nom: 'La meneuse du col', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Au col. Elle se bat à l’arc.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Seulement si l’Attention atteint 6. Ils viennent de nuit reprendre le dossier et ne cherchent rien d’autre.' }
        ]}
      />

      <BookSection title="La dernière nuit en ville">
        <p>
          Le groupe revoit son contact une dernière fois et peut enfin lui montrer sur une carte où se dresse la borne
          sept. Celinne a passé trois soirées sur une notice dwemer et leur en remet la traduction, qui donnera +2 à un
          seul test de Savoir dans la ruine. Salim, de son côté, a préparé deux mules, des cordes et des vivres, et le voyage ne demandera aucun test. L’un comme l’autre conseillent de prendre une
          guide, <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>.
        </p>
        <p>
          « Elle vous parlera sèchement, ne le prenez pas pour vous, dit Celinne. Vous m’écrirez ? » Elle se reprend. « Non, n’écrivez pas, ce serait imprudent. Mais revenez. Je voudrais savoir ce qu’il y avait en bas. »</p> <p> Salim, lui, fait deux fois le tour des mules, resserre une sangle qui tenait très bien et glisse un sac de dattes dans les bagages. « C’est pour la route. Yara ne vous donnera rien, elle, je la connais. Allez, partez, partez, sinon je vais pleurer devant mes porteurs. »
        </p>
        <p>
          Terminez la séance sur un signe que la ville les a remarqués, et choisissez-le d’après l’Attention. À 2 ou
          moins, Pip vient leur dire au revoir et refuse la pièce qu’on lui tend. « Non, c’est bon, on m’a déjà payé. Un
          monsieur voulait savoir par quelle porte vous sortiez. J’ai dit celle du nord. » Bien sûr, ils partent par une
          autre. Entre 3 et 5, un personnage croise le même visage dans deux rues différentes, et quand il se retourne
          pour en être sûr, l’homme n’est plus là.
        </p>
        <p>
          À 6, trois soldats en civil forcent la porte de leur chambre pendant la nuit. S’ils réussissent à prendre le
          dossier, le groupe peut quand même continuer, puisqu’il connaît maintenant l’emplacement de la borne.
          L’expédition gagne un jour sur lui, et l’Avance baisse de 1.
        </p>
        <p>
          Le scénario suivant dépend de l’Avance qui reste, du coffret d’Odran si le groupe l’a gardé et de la promesse faite aux gens du col. Gardez aussi une trace de ce qu’est devenue Kesta. Chaque personnage gagne +1 dans une compétence qu’il a utilisée
          quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
