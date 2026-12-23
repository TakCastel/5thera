import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Les personnages sont toujours en ville, à Haltevoie ou à Sentinelle. Ils savent que le Thalmor, les Hauts-Elfes qui
          les poursuivent depuis le début, va envoyer une expédition piller l’Airain creux, une ruine perdue dans la montagne.
          Ils veulent y arriver avant elle, mais ils ne savent pas où elle est. Leurs papiers mesurent le chemin à partir
          d’une vieille borne de pierre, la borne sept, et personne ne sait où se dresse cette borne.
        </p>
        <p>
          Leur contact leur propose trois affaires à régler dans les environs. Dans chacune, quelqu’un possède, souvent sans le
          savoir, un papier qui indique la borne. Une seule affaire suffit donc pour continuer. Les joueurs peuvent en faire une
          deuxième pour gagner de l’argent et un allié, mais chaque affaire prend des jours, et l’expédition se prépare pendant
          ce temps. Le scénario se termine quand le groupe quitte la ville pour la montagne.
        </p>
      </BookSection>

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
          La scène se passe le lendemain de la réunion secrète que le groupe a espionnée au scénario 4. Le contact est
          l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> à Haltevoie, ou le
          courtier <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> à Sentinelle. Si les personnages l’ont dénoncé à
          l’inquisiteur Syllandil pendant leur interrogatoire et qu’il a été pris,
          la libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj> joue son rôle et demande vingt septims, la monnaie de l’Empire, pour cela.
        </p>
        <p>
          Il propose trois travaux, et chacun mène à la borne sept. Dites aux joueurs qu’ils peuvent choisir selon leur envie sans
          risquer de se tromper. Le premier travail terminé leur donne l’emplacement. Le deuxième, s’ils ont le courage d’en faire
          un autre, leur rapporte une récompense, un allié et un avantage pour explorer la ruine. Je vous déconseille d’en jouer
          trois, car ils y perdraient trop de jours.
        </p>
        <p> Le contact leur demande enfin d’être discrets. Ces gens ont peur, et il leur a promis qu’on réglerait leurs ennuis sans
          que toute la ville en parle.
        </p>
        <RuleBox title="L’Avance" label="Règle">
          <p>
            L’Avance est le nombre de jours que le groupe a gagnés sur les éclaireurs du Thalmor. Le gros de l’expédition part dans
            huit jours, mais ces éclaireurs prennent la route plus tôt, dans quatre jours. Le groupe commence donc avec 4 points
            d’Avance, et il en perd 1 par jour passé avant de partir. S’occuper du hameau coûte 2 jours, de l’auberge 1, et de la
            caravane 2. Chaque journée de repos ou de détour en coûte 1.
          </p> <p> Le hameau et le col se trouvent déjà sur la route de la montagne, à moins d’une journée de la ville, et ces chiffres comprennent l’aller et le retour. Les trois jours de marche de la ville à la ruine n’entrent pas dans le compte, puisque les éclaireurs doivent les faire aussi. </p>
          <p>
            Ce chiffre décide du nombre d’ennemis qui attendront le groupe à la sortie de la ruine, au scénario 7. S’il lui reste au moins 2 jours, le groupe arrivera le premier et n’aura affaire qu’à trois mercenaires. Avec un seul jour, il verra leurs feux de camp dans la vallée en arrivant, et il y aura un adversaire de plus. À 0 ou moins, des éclaireurs l’auront précédé, des cordes neuves pendront déjà près de l’entrée, et il y aura deux adversaires de plus. Annoncez ces chiffres aux joueurs avant qu’ils choisissent.
          </p>
          <p>
            L’Attention, le compteur qui mesure ce que le Thalmor sait des personnages, garde sa valeur et ses règles du scénario précédent.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le hameau qu’on pille la nuit">
        <p>
          Val-aux-Gerbes est un hameau de onze familles, à moins d’une journée de la ville. Depuis une semaine, des visiteurs le
          pillent chaque nuit. La quatrième fois, ils ont étranglé un couple dans son lit, les Orsel. Les habitants racontent que
          ce sont des draugr, les morts-vivants des vieux tombeaux nordiques, parce que ceux qui les ont aperçus parlent de
          visages gris. La garde de la ville a répondu que c’étaient sûrement des bandits, et elle n’a envoyé personne.
        </p>
        <p>
          La garde a raison. Ce sont cinq pillards humains, le visage couvert de cendre. Un acheteur du Thalmor les paie pour
          retrouver un coffret de fragments dwemers, caché quelque part dans le hameau. Ils ont cru qu’il était chez les Orsel.
          Il est en réalité chez le voisin, Odran Sel, qui l’a compris et n’ose rien dire.
        </p>
        <p>
          Voici les lieux. Le chemin de la ville arrive par le sud et s’arrête au puits, au milieu d’une petite place. La maison
          de la doyenne est au nord de cette place, et les autres familles habitent autour. La grange commune est au sud-ouest.
          À l’ouest, la dernière rangée avant les champs compte deux maisons voisines, celle des Orsel puis, juste au nord, celle
          d’Odran, avec son étable. Les pillards arrivent toujours par ces champs, tout droit depuis un bosquet, à l’ouest. Le
          ravin où Odran a trouvé son métal est au nord-ouest, à une demi-heure.
        </p>
        <p>
          Près de Haltevoie, c’est un pays de blé trempé et de boue, où les traces se lisent facilement. Du côté de Sentinelle, on
          cultive une orge basse entre des canaux d’irrigation. On s’y cache mal, mais on peut inonder un champ en ouvrant une
          vanne, pour ralentir les pillards.
        </p>
        <p>
          C’est <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj>, la doyenne, qui reçoit le groupe, dans sa cuisine. Il y a des couvertures par terre, car plusieurs voisins n’osent plus dormir chez eux. Elle a passé soixante-dix ans. Elle pose une bourse sur la table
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
          En posant des questions, les personnages remarqueront vite que ces draugr volent des choses étranges. Ils ont laissé le
          grain. Ils ont pris de la corde, de l’huile, des clous et deux poulies, de quoi descendre dans un puits profond. Leur
          acheteur le leur a demandé, car il prépare l’exploration de la ruine. Les tiges cassées dessinent un trajet bien droit à
          travers les champs, et le cadenas de la grange a été ouvert avec soin, ce qu’un mort-vivant ne ferait pas. Ils ont
          aussi arraché le plancher des Orsel. Ils cherchaient donc quelque chose de caché. Mira l’a vu et ne sait pas quoi en
          penser.
        </p>
        <p>
          Le voisin, lui, a compris. L’an dernier, <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj> a trouvé au fond d’un ravin des
          fragments de métal qui ne rouillaient pas. Il les a trouvés jolis et les garde dans un coffret, sous la mangeoire de son
          étable. C’est ce coffret que cherchent les pillards. Ils se sont trompés de maison, et les Orsel sont morts à sa
          place. La nuit du meurtre, Odran a entendu du bruit chez eux et n’est pas sorti. Il n’a rien dit à personne. Il en a
          si honte qu’il ne traverse plus la cour quand la doyenne s’y trouve. Il faut un test pour qu’il se confie, décrit
          dans « En jeu ».
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Odran garde les yeux sur ses bottes. « Écoutez, c’est moi qui l’ai, ce qu’ils cherchent.
          C’était de la ferraille. Du métal qui rouille pas comme il faut. Je me suis dit que c’était vieux et que ça ferait plaisir
          aux petits. J’ai entendu du bruit chez les Orsel, cette nuit-là. J’ai cru… Non, j’ai pas cru, j’ai bien su. J’y suis pas
          allé. »
        </p>

        <BookHeading>Ronvek et ses quatre draugr</BookHeading>
        <p>
          Les pillards reviennent à la nuit. Leur chef, <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, est un ancien soldat
          nordique qui s’est mis à voler quand la Légion a cessé de le payer. C’est lui qui a inventé l’histoire des draugr et
          la cendre sur les visages, pour que les habitants restent enfermés chez eux et que personne ne soit blessé. Il avait
          interdit de tuer. Mais les Orsel se sont réveillés, et l’un de ses quatre hommes, Skerr, les a étranglés. Ronvek
          voudrait le punir et n’ose pas. Skerr lui fait peur, et il a besoin de lui pour finir ce travail.
        </p>
        <p>
          La plupart des groupes voudront leur tendre une embuscade. On peut se poster sur le toit d’Odran, dans la grange ou au
          milieu du champ, sur leur trajet. Un test de Furtivité DD 12 réussi ajoute 1d6 dégâts à la première attaque. Dès que
          deux de ses hommes sont tombés, Ronvek sonne la retraite.
        </p>
        <p>
          On peut aussi lui parler, par exemple en l’appelant depuis une fenêtre. C’est un test de Discours DD 13, avec +2 si
          quelqu’un cite le nom de Skerr et l’accuse du meurtre. On peut entendre ce nom en écoutant les pillards approcher.</p> <p>« Baissez ça, vous autres, ordonne Ronvek à ses hommes. Qui vous a donné ce nom ? » On lui répond que les Orsel sont morts étranglés, et que le hameau sait par qui. Il s’essuie la figure, et la cendre s’en va par plaques. « J’avais dit qu’on ne touchait à personne. Je l’avais dit devant tout le monde. »</p> <p>« Elle allait crier, dit Skerr. Vous étiez dehors, vous, chef. Elle me regardait et elle allait crier. »</p> <p>« Tais-toi. Tais-toi, maintenant. »</p> <p> Si on lui promet de le laisser partir, il livrera Skerr et dira où il devait remettre le coffret : au pied de la borne sept.
          Le problème suivant est de savoir quoi faire du prisonnier. Une partie du hameau veut le pendre tout de suite, d’autres
          veulent l’amener à la garde. Mira demande aux personnages de décider, devant tout le monde. Il n’y a pas de bonne
          réponse prévue.
        </p>
        <p>
          La troisième solution consiste à laisser les pillards prendre le coffret et à les suivre, avec un test de Furtivité DD 12.
          Personne ne se bat cette nuit-là. Ils marchent jusqu’à une vieille borne de pierre. Un homme vêtu de gris les y attend, prend le coffret, paie Ronvek et repart vers la ville. C’est un employé de Vaelor, l’agent du Thalmor
          que le groupe a vu à la réunion. Le hameau est tranquille, mais le Thalmor a obtenu ses fragments et le groupe n’aura
          pas la récompense d’Odran.
        </p>
        <p>
          Dans tous les cas, cette borne est la borne sept, et les personnages savent maintenant où elle est. Si les pillards se sont enfuis, leurs traces y mènent tout droit le lendemain. S’ils ont fouillé
          Ronvek ou négocié avec lui, ils obtiennent aussi le billet de l’acheteur. Il est fermé par un cachet aux trois plumes,
          le même que celui du dossier. On y voit un croquis du vieux chemin des mines, de la borne jusqu’à un point marqué
          « puits d’admission ». C’est l’entrée de la ruine. Au dos, Ronvek a noté des mots que son acheteur a prononcés et
          qu’il ne comprend pas : « Tablette. Vaisseau éthernautique. » Un vaisseau éthernautique est un navire capable de voyager dans le Vide, l’espace entre les mondes. Les joueurs apprennent ainsi ce que le Thalmor cherche là-bas : les plans d’un tel navire, gravés sur une tablette.
        </p>
        <p>
          Si le coffret est encore là, Odran veut bien le donner, à condition que le groupe ne dise pas à Mira que les Orsel sont
          morts à cause de lui. On y trouve une tige d’airain qui donnera +2 à un seul test sur un mécanisme de la ruine.
        </p>
        <p>
          Avant leur départ, Mira remercie les personnages, puis elle leur demande pourquoi les pillards s’en sont pris aux Orsel
          et pas à une autre maison. Odran est juste derrière elle, avec une pelle, parce qu’il creuse la tombe. Les joueurs
          peuvent se taire ou dire la vérité. Rien ne les punit s’ils trahissent leur promesse, mais Odran devra quitter le
          hameau et demandera à les suivre.
        </p>
      </BookSection>

      <BookSection title="Les bourses de la Lanterne sourde">
        <p>
          La deuxième affaire se passe en ville, à la Lanterne sourde, l’auberge où les personnages ont sans doute dormi. Son
          patron, <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj>, la tient depuis vingt ans. Depuis quelque temps, on y vole
          les clients et ils ne reviennent plus. Les bourses disparaissent des ceintures sans que personne ne sente rien. La
          porte de derrière, qu’il ferme lui-même le soir, se retrouve ouverte le matin. Bren ne veut pas de la garde chez lui,
          car elle ferait fuir le reste. Il offre une chambre, les repas et cinquante septims à qui trouvera le voleur.
        </p>
        <p>
          La coupable est une jeune femme, Kesta Rook. Une broche enchantée fait oublier son visage dès qu’on ne la regarde plus.
          Le Thalmor la force à fouiller les bagages des voyageurs pour trouver des papiers scellés, et surtout le dossier des
          personnages.
        </p>
        <p>
          La salle commune est au rez-de-chaussée. On entre par la place, le comptoir est à droite et la porte de derrière se
          trouve au fond, à côté d’une petite table. Kesta s’assoit là tous les soirs. Dans le montant de cette porte, un loquet
          caché ouvre un panneau, et derrière, une soupente sous l’escalier lui sert de chambre.
        </p>
        <p>
          « Moi, je ne demande pas grand-chose, dit Bren. Vous vous installez, vous mangez, vous regardez. Le ragoût est
          bon, ce soir. Si vous trouvez qui c’est, vous venez me le dire à moi, d’accord ? À moi d’abord. »
        </p>
        <p>
          C’est une enquête en une soirée, dans un seul lieu, et elle convient bien à un groupe qui aime discuter avec tout le
          monde. En interrogeant les clients, on apprend trois choses. D’abord, chaque témoin décrit un voleur différent, ce
          qui fait penser à de la magie. Ensuite, quelqu’un commande tous les soirs un verre à la petite table du fond, et Bren
          le retrouve plein sans se rappeler à qui il l’a servi. Enfin, toutes les victimes étaient des voyageurs arrivés depuis
          peu, et on avait aussi fouillé leurs papiers. Le voleur s’intéresse donc aux documents plus qu’à l’argent.
        </p>
        <p>
          Au scénario 4, les personnages ont pu lire une liste de paiements du Thalmor où figuraient le nom de l’auberge et trois
          dates. S’ils l’ont fait, ils s’aperçoivent que ces dates sont celles des vols, et ils ont +2 pour toute l’enquête.
        </p>
        <p>
          Pour trouver la voleuse, ils peuvent examiner la porte de derrière, avec un test de Perception ou de Crochetage DD 12. Ils
          découvrent alors le loquet et la soupente. Quelqu’un y dort, sous une couverture trop courte. Dessous est glissée une
          page de catalogue, un peu effacée, que quelqu’un a repassée au fusain. C’est elle qui indique la borne sept.
        </p>
        <p>
          Ils peuvent aussi tendre un piège. L’un d’eux laisse dépasser de sa poche un pli scellé et parle un peu fort d’Ammar
          al-Rihad, l’homme qui a volé le dossier. La voleuse vient à lui, ce qui donne +2 pour la repérer. Mais d’autres oreilles
          ont entendu ce nom, et l’Attention monte de 1.
        </p>

        <BookHeading>La fille que personne ne se rappelle</BookHeading>
        <p>
          <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj> a vingt-deux ans. À sa mort, son père lui a laissé une dette énorme.
          L’inquisiteur Syllandil, l’homme du Thalmor qui présidait la réunion du scénario 4, l’a rachetée au prêteur, si bien que
          c’est à lui qu’elle doit cet argent. Il l’oblige à le rembourser en espionnant les voyageurs. Il lui a donné la broche
          pour cela. Elle vole aussi les bourses, afin que tout le monde croie à de simples vols.
        </p>
        <p>
          Quand on la découvre, elle a surtout peur. Si on essaie de l’attraper, elle s’enfuit par les toits, et il faut un test
          d’Athlétisme DD 14 pour la rattraper. Si au contraire on lui laisse la porte libre et qu’on lui parle calmement, elle
          reste.
        </p>
        <p>
          « Je sais rien, moi. Lâchez-moi. » On ne la tenait pas. Elle s’en rend compte et elle s’assoit sur une marche.
          « Il est au courant, Bren ? » </p> <p> Elle insiste jusqu’à ce qu’on lui réponde. « Il me met de la soupe de côté tous les soirs, vous savez. Il me voit seule, il croit que je suis timide. Il sait pas que c’est moi qui vole ses clients. » Elle s’essuie le nez avec sa manche. « J’ai pas fait ça pour m’amuser. Je rembourse. C’était la dette de mon père. Des Hauts-Elfes sont venus avec le papier, ils l’avaient rachetée, et ils
          ont dit que je pouvais payer en fouillant des sacs. Vous auriez fait quoi, vous ? »
        </p>
        <p>
          Les joueurs doivent maintenant décider ce qu’ils font d’elle. S’ils la livrent à la garde, elle racontera tout en
          cellule, y compris qui l’a arrêtée, et l’Attention monte de 2. Bren voulait justement éviter de voir la garde chez lui. Mécontent, il ne paie que
          la moitié de la somme et ne loge plus le groupe.
        </p>
        <p>
          S’ils la cachent, l’Attention monte de 1, puisque Syllandil se demande où est passée son espionne. Il lui faut un toit.
          La guérisseuse <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj> l’accueille gratuitement dans son dispensaire, si Sera
          Linne n’y est pas déjà, et la libraire Nahla l’accepte contre de l’argent. Kesta garde sa broche, donne la page de
          catalogue au groupe et lui devra un service.
        </p>
        <p>
          On peut enfin la convaincre de tromper Syllandil, avec un test de Discours DD 13. Elle continue alors à lui faire des
          rapports, mais elle décrit de faux voyageurs. Le Thalmor cherche au mauvais endroit et l’Attention baisse de 2. Si le
          test échoue de 1 à 4 points, elle accepte aussi, mais Syllandil s’en apercevra d’ici une semaine. Elle le sait, et elle
          devra avoir quitté la ville avant. Si l’échec est plus grave, elle s’enfuit en abandonnant la page.
        </p>
        <p>
          Cette page est ce que le groupe cherchait. Kesta l’a volée à Syllandil lui-même, en se disant qu’elle pourrait
          un jour s’en servir pour le faire chanter. C’est un extrait du catalogue des objets que le Thalmor veut trouver. Une ligne y est entourée : « Tablette, dite du vaisseau éthernautique. Provenance : puits d’admission, une
          demi-journée au nord de la borne sept, vieux chemin des mines. » Le mot « éthernautique » désigne un navire fait pour voyager dans le Vide, l’espace entre les mondes. L’archiviste ou le courtier connaît ce vieux chemin,
          et avec cette ligne il peut enfin retrouver la borne sur une carte.
        </p>
      </BookSection>

      <BookSection title="Le col fermé">
        <p>
          La troisième affaire est un travail d’escorte. <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj>, un marchand khajiit, du peuple des hommes-chats, doit faire passer trois chariots par un col de montagne, à moins d’une journée de la ville. Plus personne n’emprunte ce
          col, parce que des gens armés en bloquent le passage. Les personnages ont sans doute rencontré Ra’zzir au scénario 3,
          dans le village de Puits-Maigre. Si la campagne se passe à Haltevoie, il est arrivé de Sentinelle par la mer et il a
          loué des chariots sur place, ce dont il se plaint beaucoup. S’il est mort ou fâché avec le groupe depuis l’acte I, c’est
          sa nièce Zahrasha qui mène la caravane.
        </p>
        <p>
          « Ra’zzir paie la moitié ce matin et l’autre moitié en bas, de l’autre côté, dit-il. C’est honnête, non ? Ra’zzir a vu vos portraits sur un avis de recherche, et Ra’zzir ne pose pas de
          questions. Alors vous, vous ne demandez pas à Ra’zzir pourquoi il est si pressé. Et surveillez le deuxième chariot, la
          roue fait un bruit que Ra’zzir n’aime pas du tout. »
        </p>
        <p>
          Le col est un passage encaissé qui monte entre deux pentes raides. Des rochers barrent la route au point le plus étroit.
          Les gens qui l’ont bloquée se tiennent sur la pente de droite, à l’abri de gros blocs, une dizaine de mètres au-dessus
          des chariots. À gauche, un sentier de chèvres quitte la route avant le barrage et la rejoint de l’autre côté.
        </p>
        <p>
          Côté Haltevoie, tout est noyé de brouillard et couvert de bruyère, et l’on entend les gens avant de les voir. Côté
          Sentinelle, la pierre est nue et le vent très sec. On voit de loin, mais on est vu aussi.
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
          Ces gens habitent la montagne et vivent de leurs bêtes. À Haltevoie, ce sont des Crevassais, un peuple des hautes terres
          que les Bretons n’aiment guère, et leur meneuse s’appelle Ysolde. À Sentinelle, ce sont des bergers rougegardes dont la
          famille garde ce col depuis toujours, et elle s’appelle Hajar.
        </p>
        <p>
          La meneuse n’en veut pas à la marchandise. Il y a un peu plus d’une semaine, des étrangers bien habillés sont venus au
          village. Ils se disaient marchands d’épices. Ils voulaient rouvrir la vieille ruine de la montagne et ils ont engagé
          trois des siens comme guides. Aucun n’est revenu. C’étaient des agents du Thalmor, et la ruine est l’Airain creux. Elle
          a donc fermé la route, en se disant que ces étrangers finiraient par repasser et qu’elle les obligerait à dire ce que les
          trois hommes sont devenus.
        </p>
        <p>
          « Vous êtes avec les étrangers qui ont emmené nos hommes ? » demande-t-elle.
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

        <BookHeading>La caisse du troisième chariot</BookHeading>
        <p>
          Il y a dans le troisième chariot une caisse qui sonne comme du métal quand on la déplace. Sous une couche d’épices, elle
          contient des pièces de machines dwemers emballées dans de la laine. Elle porte le cachet aux trois plumes et doit
          rejoindre le chantier d’Alinor, où le Thalmor construit quelque chose d’énorme. Ra’zzir transporte donc une
          marchandise du Thalmor. Il s’en doutait un peu. On l’a très bien payé, il n’a pas posé de question, et il en a honte
          quand la caisse est ouverte.
        </p>
        <p>
          La meneuse reconnaîtra ce cachet, car les étrangers en avaient un pareil. Les joueurs ont donc un choix à faire, avant
          qu’elle fouille ou juste après.
        </p>
        <p>
          Ils peuvent lui donner la caisse. Elle ouvre aussitôt le col et montre elle-même la borne sept au groupe, un peu plus haut
          sur le vieux chemin. Mais Ra’zzir perd un gros client et refuse de payer, et l’Attention monte de 1, parce que le Thalmor
          cherchera qui a fait disparaître sa marchandise.
        </p>
        <p>
          Ils peuvent au contraire cacher la caisse à la meneuse, passer et la livrer. Il faut alors l’éviter ou forcer le passage,
          comme expliqué plus bas. Ils touchent la paie entière et l’Attention baisse de 1, puisque le Thalmor les prend pour de
          simples employés de Ra’zzir. En revanche, le chantier d’Alinor reçoit ses pièces.
        </p>
        <p>
          Ils peuvent aussi négocier et garder la caisse, avec un test de Discours DD 13. La meneuse demande alors qu’on cherche ses
          trois guides dans la ruine et qu’on revienne lui dire ce qu’ils sont devenus, même s’ils sont morts. Ra’zzir garde son client et paie la somme entière. Notez bien la promesse faite à la meneuse. Le groupe trouvera les trois hommes au scénario 6, et la réponse qu’il donnera décidera si les bergers
          l’aident ou non au scénario 7. Si le test échoue de plus de 4 points, elle garde un chariot en gage jusqu’à la réponse
          et laisse passer les autres.
        </p>
        <p>
          Ils peuvent enfin passer sans son accord. De front, il faut affronter cinq combattants bien abrités dans les rochers. Par
          le sentier de chèvres, on contourne le barrage avec les chariots, en les poussant à la main. C’est un test de groupe en
          Survie DD 12, et un chariot tombe dans le ravin si le test échoue.
        </p>
        <p>
          Quel que soit leur choix, ils obtiennent l’emplacement de la borne. L’étiquette de la caisse mentionne le vieux chemin des
          mines, la borne sept et le « puits d’admission », où le Thalmor compte rassembler ce que l’on sortira de la ruine. Si
          personne n’a ouvert la caisse, Ra’zzir détache cette étiquette et la donne au groupe au moment de se quitter, l’air
          gêné, parce qu’il préfère ne pas être pris avec.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Lire les traces du hameau',
            competence: 'Survie ou Perception',
            dd: 11,
            reussite: 'Ce sont cinq hommes vivants, ils suivent toujours le même trajet depuis le bosquet, et la prochaine maison sur leur chemin est celle d’Odran.',
            echec: 'On comprend qu’ils reviendront, mais on ne sait pas où. Cette nuit, les pillards agiront avant que le groupe soit en place.'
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
            reussite: 'Le personnage remarque que tout le monde contourne une chaise, près de la porte de derrière, sans jamais la regarder. Kesta y est assise.',
            echec: 'On ne la voit qu’une fois sa main dans un sac. Un personnage y perd un objet ou un feuillet, jusqu’à ce qu’elle soit prise.'
          },
          {
            situation: 'Comprendre à quoi servent les pièces',
            competence: 'Savoir (Dwemers)',
            dd: 13,
            reussite: 'Ce sont des articulations, comme des genoux ou des coudes. La machine à laquelle on les destine a une forme humaine et serait haute comme une tour.',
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
          Le groupe retrouve son contact une dernière fois. Avec ce que les personnages rapportent, ils repèrent ensemble la borne
          sept sur une carte. Le contact leur a préparé un cadeau. Celinne a passé trois soirées à traduire une notice dwemer, qui
          donnera +2 à un seul test de Savoir dans la ruine. Salim a préparé deux mules, des cordes et des vivres, si bien que
          le voyage ne demandera aucun test. L’un comme l’autre conseillent d’engager une guide de montagne, <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>.
        </p>
        <p>
          « Elle vous parlera sèchement, ne le prenez pas pour vous, dit Celinne. Vous m’écrirez ? » Elle se reprend. « Non, n’écrivez pas, ce serait imprudent. Mais revenez. Je voudrais savoir ce qu’il y avait en bas. »</p> <p> Salim, lui, fait deux fois le tour des mules, resserre une sangle qui tenait très bien et glisse un sac de dattes dans les bagages. « C’est pour la route. Yara ne partagera pas ses provisions, je la connais. Allez, partez, partez, sinon je vais pleurer devant mes porteurs. »
        </p>
        <p>
          Terminez la séance sur un signe que le Thalmor les a remarqués, selon la valeur de l’Attention. À 2 ou moins, il en sait
          peu. Pip, le garçon de courses de l’auberge, vient leur dire au revoir et refuse la pièce qu’on lui tend. « Non, c’est
          bon, on m’a déjà payé. Un monsieur voulait savoir par quelle porte vous sortiez. J’ai dit celle du nord. Alors prenez pas
          celle du nord. » Le Thalmor les attendra donc au mauvais endroit.
        </p>
        <p> Entre 3 et 5, on les suit. Un personnage croise le même visage dans deux rues différentes, et quand il se retourne pour en être sûr, l’homme n’est plus là.
        </p>
        <p>
          À 6, trois soldats du Thalmor en civil forcent la porte de leur chambre pendant la nuit, pour reprendre le dossier. S’ils
          y arrivent, le groupe peut quand même continuer, puisqu’il connaît maintenant l’emplacement de la borne. Mais le
          Thalmor a appris lui aussi quelque chose dans ces papiers, ses éclaireurs gagnent un jour et l’Avance baisse de 1.
        </p>
        <p>
          Pour le scénario suivant, notez l’Avance qui reste, la tige d’airain d’Odran si le groupe l’a obtenue, et la promesse
          faite à la meneuse du col, celle de lui dire ce que sont devenus ses trois guides. Gardez aussi une trace de ce qu’est
          devenue Kesta. Chaque personnage gagne +1 dans une compétence qu’il a utilisée
          quand quelque chose était en jeu.
        </p>
      </BookSection>
    </ScenarioPage>
  )
}
