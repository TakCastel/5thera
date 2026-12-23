import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Premiers pas sur la lune rouge' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="L’essentiel">
        <p>
          Les personnages viennent de se poser sur Masser, la plus grande des deux lunes, à bord de l’Espoir de Cyrodiil, un vieux navire volant dwemer remis en état pour ce voyage. Ils cherchent une machine très ancienne, le Pylône d’Aetherius, que les vieux textes appellent aussi la Clé du Treillis. Elle seule peut arrêter le Numidium, le colosse de métal que le Thalmor, le parti qui gouverne les Hauts-Elfes, a lâché contre l’Empire. Ils savent à peu près où elle se trouve, mais pas comment on y entre ni ce qu’il en coûte de s’en servir.
        </p>
        <p>
          Leur but est de trouver la porte d’un observatoire enterré avant de manquer d’air, d’y rencontrer le fantôme de sa dernière habitante, qui connaît la machine, et d’ouvrir le passage qui descend jusqu’au Pylône. L’ennemi est déjà en route vers la lune. À la fin, le groupe est devant cette dernière porte, et il a choisi entre descendre fatigué avec de l’avance, ou dormir et se laisser rattraper.
        </p>
      </BookSection>

      <BookSection title="Les gens qui vivaient ici">
        <p>
          Il y a des milliers d’années, à l’Ère mérethique, des mages ont creusé un observatoire sous le bord d’un cratère de Masser. Au fond, dans un puits, ils ont dressé une grande colonne : c’est le Pylône. Puis ils sont partis et l’endroit est resté vide. Bien plus tard, une expédition venue de Nirn l’a retrouvé et s’y est installée. Elle réunissait des Mananautes, ces explorateurs que l’Empire envoyait autrefois dans le ciel, et des Khajiits, le peuple félin pour qui les lunes sont sacrées. Ils étaient une quarantaine, avec leurs enfants, et ils avaient fini par comprendre à quoi servait la colonne. Quand les vivres ont commencé à manquer, une partie d’entre eux a pris leur unique navire pour aller chercher du grain sur Nirn. Ils devaient être de retour avant deux mois.
        </p>
        <p>
          Personne n’est jamais revenu, et l’on n’a plus eu de nouvelles du navire. Ceux qui attendaient à l’observatoire sont morts les uns après les autres. La dernière était la pilote de l’expédition, une Khajiite nommée Jazhira. Son fantôme est toujours là, dans l’ancien dortoir, et il attend le retour des autres, parce qu’elle ne sait pas bien qu’elle est morte. Elle est aussi la seule personne au monde qui puisse expliquer aux personnages comment on se sert longtemps du Pylône, et ce que cela coûte à celui qui s’en charge.
        </p>
        <p>
          Pendant que le groupe explore, l’archimage Vaelion Sul, le chef du projet Numidium et le grand adversaire de la campagne, vient de quitter Alinor, la capitale des Hauts-Elfes. Il vole vers Masser à bord d’un autre navire, un vieux vaisseau elfique qu’on appelle un Oiseau du soleil. Vaelion n’arrivera qu’au scénario 14. Cette séance-là sera beaucoup plus brutale, alors ne bousculez pas celle-ci.
        </p>
        <BookHeading>Comment les lieux sont reliés</BookHeading>
        <p>
          Le vaisseau est posé au sud, dans une grande plaine de cendre. En marchant vers le nord, on arrive au rebord du cratère, une longue crête de roche. C’est au pied de cette crête que se cache la porte d’entrée, enfouie sous la poussière. Derrière elle, un couloir en pente, coupé de trois fosses, descend vers le nord et débouche dans l’observatoire, une salle ronde sous une coupole.
        </p>
        <p>
          L’observatoire est le centre de tout. Une porte basse, à l’ouest, donne sur le dortoir où se trouve Jazhira. Une autre, à l’est, donne sur l’ancienne serre. Au milieu de la salle, sous le grand instrument, quelques marches descendent jusqu’à une porte ronde et fermée. Elle ouvre sur le puits, et le Pylône est au fond du puits. Il n’existe pas d’autre chemin pour y aller.
        </p>
        <RuleBox title="L’expédition de Masser" label="Invention de campagne">
          <p>
            Dans les jeux, les Mananautes impériaux ont bien exploré le Vide, l’espace noir qui sépare Nirn des étoiles, et les Khajiits tiennent les lunes pour sacrées. L’observatoire et l’expédition commune racontée ici sont inventés pour la campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de sortir du vaisseau">
        <p>
          Reprenez la Coque, c’est-à-dire les points de résistance du vaisseau que vous comptez depuis le scénario 11. Si elle est de 0 ou de 1, l’Espoir de Cyrodiil est couché sur le flanc et ne repartira pas sans réparation.
        </p>
        <p>
          L’érudit <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj>, qui a compris où chercher le Pylône et tracé la route, reste à bord, s’il est encore en vie, avec les mages pour veiller sur le cœur du navire, la pierre d’éthérium qui le fait voler. Il a rêvé toute sa vie de marcher ici, et on voit bien ce qu’il lui en coûte de ne pas pouvoir sortir.
        </p>
        <p>
          Quatre alliés peuvent accompagner le groupe s’ils sont en vie : <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>, la magistère qui dirige les mages du bord ; <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>, l’espionne du Collège des Murmures ; <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj>, l’envoyé de la Maison Redoran, une grande famille d’Elfes noirs ; et <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj>, l’artificier qui a construit le vaisseau. Les emmener tous les quatre use l’air plus vite et coûte un cran de lanterne dès le départ (voir la règle ci-dessous).
        </p>
        <p>
          Le groupe doit aussi emporter le fragment d’éthérium, ce cristal bleu trouvé au scénario 6 dans l’Airain creux, la ruine dwemer. C’est lui qui servira de clé pour mettre le Pylône en marche. Il vibre dans son coffret depuis l’atterrissage, parce que la machine est toute proche. Si les joueurs veulent le laisser au vaisseau, Irius ou Calara insiste pour qu’ils le prennent.
        </p>
        <RuleBox title="Respirer et marcher sur Masser" label="Règle">
          <p>
            Il n’y a pas d’air sur Masser, ni dehors ni dans l’observatoire. Le groupe emporte donc une lanterne en verre de garde, le même verre enchanté qui protège le pont du vaisseau. Elle entretient une bulle d’air de dix pas autour de celui qui la porte. Dessinez-lui 6 crans, ou 5 si le navire s’est posé loin du cratère au scénario 12. Effacez-en un à la fin de chaque scène et un autre à chaque long détour. Quand il n’en reste plus, chacun perd 1d6 de Santé par scène, faute d’air. Un retour au vaisseau recharge entièrement la lanterne.
          </p>
          <p>
            On pèse aussi beaucoup moins lourd que sur Nirn. On saute trois fois plus haut, et une fois en l’air, on ne peut plus changer de direction avant de retomber. Tout déplacement risqué demande un test d’Athlétisme DD 13. En cas d’échec, le personnage s’envole trop loin et sort de la bulle d’air. S’il est attaché à une corde, les autres le ramènent. Sinon, il doit retenir son souffle jusqu’à ce qu’il redescende, et il perd 1d6 de Santé. Les chutes sont longues et rarement mortelles.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Les premiers pas">
        <ALire>
          <p>
            La passerelle s’abaisse et touche le sol sans faire de bruit. Devant vous, il y a une plaine grise et
            rouge, très plate, qui s’arrête beaucoup trop près, parce que ce monde est petit et que l’horizon tourne.
            Vous posez une botte dans la cendre. Elle s’enfonce jusqu’à la cheville, et quand vous poussez pour
            avancer, vous montez. Vous montez encore. Vous avez le temps de vous demander ce que vous avez fait de
            travers, puis vous redescendez doucement, trois mètres plus loin.
          </p>
          <p>
            Quelqu’un éclate de rire à côté de vous. Vous vous retournez pour lui répondre et vous voyez Nirn. Elle
            est énorme, elle est bleue, et elle se tient juste au-dessus de l’horizon. Il y a des nuages dessus. Sous
            l’un de ces nuages, il pleut sans doute sur un fort en ruine où l’on vous avait enfermés, et vous vous
            rendez compte que votre pouce, à bout de bras, suffit à le cacher.
          </p>
        </ALire>
        <p>
          Vos joueurs voudront lancer des cailloux, ou voir jusqu’où ils peuvent sauter. Laissez-les faire. Tôt ou tard, l’un d’eux remarquera qu’il n’y a pas de vent pour effacer les traces dans cette cendre, et qu’il y en a d’autres que les leurs. Elles ont des siècles, et certaines ont la taille d’un pied d’enfant. Ce sont celles de l’expédition, et elles mènent vers le nord, en direction du cratère. C’est le premier signe que des familles ont vécu ici.
        </p>
        <p>
          Le groupe suit ces traces et longe le bord du cratère quand Vedran glisse. S’il n’est pas du voyage, prenez Helvion ou l’un des mages. L’envoyé redoran marche depuis le début avec beaucoup de dignité, il manque un appui, et quelqu’un tend la main pour le retenir. Vexé, il repousse cette main. « Je vous remercie, je sais encore… » Le geste a suffi à le décoller du sol. Il dérive au-dessus du vide, vers l’intérieur du cratère, pas très vite, et il met une seconde ou deux à comprendre que rien ne va l’arrêter. Encore quelques instants et il sera hors de la bulle d’air, sans moyen de revenir.
        </p>
        <p>
          On peut lui lancer une corde, et c’est le test « Rattraper Vedran » décrit plus bas. On peut aussi sauter derrière lui avec la lanterne. Cela réussit à coup sûr, mais coûte 2 crans d’air, pendant que les autres retiennent leur souffle.
        </p>
        <p>
          S’il est sauvé, il est trop humilié pour remercier tout de suite. Notez-le pourtant : au scénario 15, quand il faudra peut-être que quelqu’un reste pour toujours sur Masser, il acceptera de le faire parce que le groupe lui a sauvé la vie ce jour-là.
        </p>
        <p>
          Si personne ne bouge, il n’appelle pas à l’aide. Il retire de son doigt la chevalière de sa Maison, la bague qui prouve à quelle famille il appartient, et la lance vers le groupe de toutes ses forces, pour qu’on la rapporte aux siens. Elle arrive jusqu’aux personnages. Lui continue de dériver dans le noir, et on ne le reverra pas.
        </p>
      </BookSection>

      <BookSection title="Une porte sous la cendre">
        <p>
          D’après les notes d’Irius, l’entrée se trouve au pied du rebord du cratère. En le longeant, on finit par repérer dans le sol une ligne trop droite pour être naturelle, sur laquelle la poussière ne se dépose pas. C’est le haut d’une porte enfouie, décorée d’un dessin des deux lunes. Il y a deux façons de l’ouvrir.
        </p>
        <p>
          La plus rapide est d’approcher le fragment d’éthérium. Toute la ligne s’allume et la porte se dessine aussitôt. Seulement, cette lumière se voit de très loin dans le ciel, et Vaelion Sul l’aperçoit depuis son navire. Il saura exactement où se poser, il arrivera prêt à se battre, et au scénario 14 il agira avant les personnages au premier tour du combat.
        </p>
        <p>
          L’autre façon est de balayer la cendre à la main et de suivre du doigt le dessin des lunes, ce qui libère le battant. Cela prend un cran d’air, mais l’ennemi n’en saura rien.
        </p>
        <p>
          Derrière la porte, un couloir de trois mètres de large descend en pente douce sur une quarantaine de pas. Trois fosses le coupent sur toute sa largeur. Elles sont profondes et faciles à sauter dans cette pesanteur, à condition de bien mesurer son élan pour ne pas se cogner au plafond.
        </p>
        <p>
          Deux gardes marchent entre la première et la troisième fosse. Ce sont d’anciens membres de l’expédition, morts depuis des siècles, qui continuent leur ronde. Ils portent de vieux casques de verre, et quand ils se tournent vers la lumière, on voit qu’il n’y a rien derrière la visière. Ils s’arrêtent devant les personnages et leur posent une question dans un cyrodiilique, la langue de l’Empire, si ancien qu’il faut la leur faire répéter. Ils demandent le mot de veille, c’est-à-dire le mot de passe que se donnaient les sentinelles.
        </p>
        <p>
          La réponse est gravée sur leurs plastrons, à demi effacée. C’est le mot « Relève ». Ces gardes attendent simplement qu’on vienne les remplacer. Quand quelqu’un le prononce, ils se regardent, défont leur casque avec des gestes engourdis et s’assoient contre le mur. Leur service est fini et ils ne se relèveront plus. On peut emporter un casque, qui garde encore un peu d’air. Une seule fois, il évitera à celui qui le porte de perdre 1d6 de Santé parce qu’il est sorti de la bulle ou que la lanterne est vide.
        </p>
        <p>
          Si le groupe préfère éviter les gardes, il doit attendre qu’ils s’éloignent et passer dans leur dos. Il faut un test de Furtivité DD 14 pour tout le monde, et sauter une fosse sans lumière.
        </p>
        <p>
          S’il attaque, le combat réveille le mécanisme de défense du puits. Au scénario suivant, de grandes lames de pierre tourneront dans le puits que les personnages doivent descendre, et il faudra passer entre elles.
        </p>

        <BookHeading>Sous la coupole</BookHeading>
        <p>
          Le couloir débouche au sud de l’observatoire, une grande salle ronde d’une vingtaine de mètres. En entrant, on voit d’abord l’instrument qui occupe tout le centre, un assemblage de cercles de pierre et de laiton dont les bras s’arrêtent à différentes hauteurs. À gauche, il y a une porte si basse qu’il faut se pencher, celle du dortoir. À droite, une arche couverte de cristaux mène à la serre.
        </p>
        <p>
          L’instrument servait à observer Nirn, et il s’est arrêté au milieu d’une mesure. Il suffit de ramener ses bras dans l’alignement des lunes pour la terminer, ce qui demande un test (voir « En jeu »). Il projette alors sous la coupole une grande image de Nirn. Un point couleur de laiton s’y déplace : c’est le Numidium. Autour de lui, des villes apparaissent en double, puis il n’en reste qu’une, et parfois ce n’est pas la bonne. Les joueurs voient là ce que fait le colosse. Partout où il passe, il mélange plusieurs versions du monde. On distingue aussi une lumière dorée qui vient de quitter Alinor et monte vers la lune. C’est le navire de Vaelion Sul, et on peut calculer qu’il arrivera dans une dizaine d’heures.
        </p>
        <p>
          Des inscriptions courent sur le socle. On y reconnaît les mots « ancre », « treillis » et « porter », et le sens se précise quand on les rapproche du schéma céleste, la carte du ciel rapportée au scénario 11. Voici ce qu’il faut en dire aux joueurs. Les deux lunes maintiennent le monde dans une seule histoire, comme une corde retient un bateau au quai. Le Numidium secoue le bateau. Le Pylône permet de tirer sur la corde, et donc d’immobiliser le colosse.
        </p>
        <p>
          Le groupe peut aussi décider de ne toucher à rien. Il ne risque alors pas d’être ébloui par l’instrument, mais il perd trois choses : l’image de Nirn, le bonus de +2 que l’essai peut donner pour mettre le Pylône en marche, et l’heure d’arrivée de l’ennemi.
        </p>
      </BookSection>

      <BookSection title="Jazhira">
        <ALire>
          <p>
            La porte est si basse qu’il faut se pencher. De l’autre côté, vous vous attendiez à une crypte et vous trouvez une chambre. Des hamacs pendent encore le long des murs, une quarantaine, dont plusieurs tout petits. Sur l’un des montants, on a gravé des traits pour mesurer des enfants, avec un prénom à côté de chacun. Une fresque maladroite montre des caravanes khajiites qui grimpent vers le ciel.
          </p>
          <p>
            Une femme est assise en tailleur sous la fresque et raccommode un hamac. C’est une Khajiite d’une
            cinquantaine d’années, au poil roux déjà blanc autour du museau, dans une veste de voyage trop grande
            pour elle. Elle coud vite, en fredonnant. Elle ne vous a pas entendus entrer. Vous alliez parler quand
            vous remarquez que l’on voit la fresque à travers son épaule.
          </p>
        </ALire>
        <p>
          « Fermez la porte, dit-elle sans lever les yeux, ça fait courant d’air. La petite du forgeron a encore déchiré son hamac avant de partir. Jazhira lui a dit cent fois de ne pas monter dedans avec ses bottes. » Comme beaucoup de Khajiits, elle parle d’elle-même en disant son nom. Elle tire sur son fil, puis elle regarde les visiteurs, et son visage s’éclaire. « Ah, mais vous êtes nouveaux. Vous venez de Nirn ? Alors vous avez vu les nôtres. Ils sont partis chercher du grain, avec le navire. Est-ce qu’ils sont bien arrivés ? »
        </p>
        <p>
          Les personnages connaissent la réponse, alors rappelez-la aux joueurs. Irius, qui a lu toutes les archives des Mananautes, leur en a parlé pendant le voyage ou l’a écrit dans ses notes : aucune ne signale le retour d’un navire venu de Masser. Tout laisse penser que les gens dont elle parle sont morts en route, il y a des siècles. Elle attend, et le groupe doit choisir ce qu’il lui répond.
        </p>
        <p>
          On peut lui dire la vérité, avec un test de Discours DD 13 pour trouver les mots. Jazhira repose son ouvrage. « Jazhira avait dit à Dravi d’attendre le printemps, dit-elle. C’était lui, le capitaine. Il y avait un défaut dans la voile de gauche, et il emmenait les deux filles du forgeron. Il a répondu qu’on n’avait plus de grain jusqu’au printemps, et il avait raison aussi. » Elle demande combien de temps a passé. Une fois qu’elle le sait, elle comprend qu’elle est morte elle-même, et elle parle franchement. Si le test est réussi, elle répond à toutes les questions sur le Pylône. S’il est raté, elle pleure, donne l’explication qui suit, puis ne dit plus rien.
        </p>
        <p>
          On peut aussi lui mentir pour la consoler, avec un test de Discours DD 14. Elle sera si heureuse qu’elle voudra tout savoir du voyage, du temps qu’il faisait, de ce que les enfants ont mangé en arrivant. Trop occupée par ces nouvelles, elle ne répondra ensuite qu’à une seule question sérieuse.
        </p>
        <p>
          Si un personnage est khajiit, elle devine à sa silhouette sous quelle phase des lunes il est né, et il gagne +2 à ses tests avec elle.
        </p>
        <p>
          Quoi que le groupe ait répondu, elle explique ce qu’elle faisait ici, car les joueurs en ont besoin pour la fin de la campagne. S’ils n’entrent pas dans le dortoir, elle viendra les trouver au scénario 15 pour le leur dire. Au pied du Pylône, que l’expédition appelait « le pilier », il y a un siège de pierre, et c’est de ce siège qu’elle parle.
        </p>
        <p>
          « On peut réveiller le pilier, raconte-t-elle. Vous verrez, ce n’est pas si dur, à plusieurs. Mais il ne reste pas réveillé tout seul. Il lui faut quelqu’un assis dans le siège, tout le temps, jour et nuit. Si cette personne se lève, le pilier s’endort. Alors Jazhira a dit qu’elle voulait bien, puisque ses enfants étaient déjà grands. »
        </p>
        <p>« Vous êtes restée seule ? » demandera sûrement quelqu’un.</p>
        <p>
          « Oh, non. Pas au début. Les autres descendaient tous les soirs lui raconter la journée, qui s’était fâché avec qui. Et puis ils ont été moins nombreux. Le dernier était très vieux, il fallait tout lui répéter. » Elle reprend son aiguille. « Après, Jazhira a chanté, pour ne pas s’endormir. Et puis elle est morte dans le siège, et le pilier s’est arrêté. Elle a essayé de le relancer, depuis. Ses mains passent au travers. » </p>
        <p>
          Si on lui a menti, elle ne sait toujours pas qu’elle est morte. Remplacez alors la fin par ceci : elle
          s’est endormie dans le siège, le pilier s’est arrêté, et depuis elle n’arrive plus à le relancer. Les
          joueurs comprendront.
        </p>
        <RuleBox title="La première moitié du prix" label="À ne pas manquer">
          <p>
            Vérifiez que toute la table a compris, en le redisant avec vos propres mots s’il le faut. On peut réveiller le Pylône pour quelques heures sans rien payer. Mais pour qu’il fonctionne longtemps, quelqu’un doit rester assis là, sur Masser, jusqu’à sa mort. L’autre moitié du prix concerne ce qui arrive si l’on détruit la machine. Les joueurs l’apprendront au scénario 15, avant de choisir.
          </p>
        </RuleBox>
        <p>
          Avant de les laisser partir, elle leur demande une faveur. S’ils rentrent sur Nirn, est-ce qu’ils pourraient chercher ce que sont devenus les gens du navire ? Même si tout le monde est mort, une famille se souvient peut-être d’un nom. Notez la réponse des personnages. C’est une promesse, et si l’un d’eux va jusqu’au bout, il aura droit à une scène en Elsweyr, le pays des Khajiits, dans les épilogues du scénario 15.
        </p>
      </BookSection>

      <BookSection title="La serre">
        <p>
          La salle à l’est de l’observatoire servait de serre. Il n’y pousse plus rien, mais des cristaux de sucrelune, le sucre que les Khajiits tirent d’une plante et qui donne des visions, ont recouvert les murs et emprisonné de l’air. Si l’on souffle dessus, ils fondent, cet air se libère et la lanterne regagne 2 crans. Seulement, il est chargé de sucrelune. Tous ceux qui le respirent doivent tester leur Sang-froid, DD 13.
        </p>
        <p>
          En cas d’échec, le personnage voit la vie qu’il aurait eue si on ne l’avait jamais arrêté et jeté dans les cachots de Fort Brisegrès, au scénario 1. Demandez au joueur de vous la décrire en deux phrases : où il habite, qui se trouve dans la pièce. Ne commentez pas et notez bien sa réponse. À la prochaine séance, Vaelion Sul lui proposera de lui rendre exactement cette vie-là s’il accepte de le laisser faire.
        </p>
      </BookSection>

      <BookSection title="Descendre ou dormir">
        <p>
          Au centre de l’observatoire, sous le grand instrument, quelques marches descendent jusqu’à une porte de pierre ronde, dressée comme une meule. Des anneaux gravés de phases lunaires l’entourent. Ils lui servent de serrure, et il faut les tourner pour les aligner sur la phase actuelle des lunes. Un air froid passe dessous. Le puits du Pylône est juste derrière.
        </p>
        <p>
          Si le groupe a allumé l’instrument, il sait que Vaelion arrivera dans une dizaine d’heures. Il est fatigué, il a sans doute des blessés, et il doit maintenant décider.
        </p>
        <p>
          S’il entre tout de suite, il garde son avance. Au scénario 14, il aura un tour de plus pour travailler sur le Pylône avant que l’ennemi n’arrive.
        </p>
        <p>
          S’il retourne dormir au vaisseau, chacun récupère toute sa Santé et toute sa Magie, la lanterne se recharge, et Helvion, s’il est en vie, en profite pour réparer 1 point de Coque. En contrepartie, il perd ce tour d’avance, et Vaelion descendra dans le puits peu après lui.
        </p>
        <p>
          Dans les deux cas, il faut ouvrir la porte. Aligner les anneaux demande un test, et la porte pourra ensuite être refermée au nez de l’ennemi, ce qui le retardera d’un tour. On peut aussi la forcer au pied-de-biche, sans aucun test, mais les anneaux se brisent et il sera impossible de la refermer derrière soi.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Rattraper Vedran',
            competence: 'Athlétisme ou Survie',
            dd: 13,
            reussite: 'La corde s’enroule autour de son poignet et on le ramène, furieux contre lui-même.',
            echec: 'Il s’accroche à un rocher trop loin du groupe. Quelqu’un doit sortir de la bulle d’air pour aller le chercher et perd 1d6 de Santé, ou bien on le laisse partir.'
          },
          {
            situation: 'Repérer l’entrée du cratère',
            competence: 'Perception ou Savoir (ciel et étoiles)',
            dd: 13,
            reussite: 'Le groupe repère aussitôt la ligne droite qui marque le haut de la porte.',
            echec: 'Le groupe la trouve aussi, après avoir tourné en rond. Il perd un cran d’air.'
          },
          {
            situation: 'Terminer la mesure de l’observatoire',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'L’image de Nirn s’allume. Un personnage choisi par la table gagne +2 quand il devra accorder le fragment au Pylône, au scénario 14.',
            echec: 'L’image s’allume trop fort. Celui qui manipulait l’instrument est ébloui et subit -2 en Perception jusqu’au prochain repos.'
          },
          {
            situation: 'Dire la vérité à Jazhira',
            competence: 'Discours',
            dd: 13,
            reussite: 'Elle montre un geste qui aide à garder son calme près du Pylône. Un personnage pourra relancer un test de Sang-froid au scénario 14.',
            echec: 'Elle pleure, explique tout de même le prix, puis retourne à son hamac et ne répond plus.'
          },
          {
            situation: 'Aligner les anneaux de la porte',
            competence: 'Savoir (ciel et étoiles) ou Crochetage',
            dd: 14,
            reussite: 'La porte s’ouvre et l’on pourra la refermer devant l’ennemi, ce qui donne un tour d’avance au scénario 14.',
            echec: 'Elle s’ouvre au bout d’une heure de travail. Le groupe perd un cran d’air et n’aura pas ce tour d’avance.'
          }
        ]}
      />

      <Adversaires
        titre="Si l’on en vient aux armes"
        liste={[
          { nom: 'Veilleur au casque vide', nombre: 'deux', sante: 14, garde: 12, attaque: 14, degats: '1d8', note: 'Même profil que le mort gardien. La Guérison lui inflige +1d6. Il s’arrête dès qu’on prononce le mot « Relève ».' }
        ]}
      />

      <BookSection title="Quand la porte s’ouvre">
        <p>
          Les anneaux bougent d’abord d’un doigt, puis ils font un tour complet, la porte roule sur le côté et un souffle froid monte du puits. De l’air se remet à circuler dans tout le complexe, et à partir d’ici on n’a plus besoin de la lanterne. Finissez la séance à cet endroit, en haut des marches qui descendent vers le Pylône. On entend Jazhira fredonner dans le dortoir. Dehors, dans le ciel, la lueur dorée du navire de Vaelion a grossi depuis tout à l’heure.
        </p>
        <p>
          Pour le scénario 14, notez si le groupe est entré sans dormir, si la porte peut être refermée, si l’on s’est battu contre les gardes du couloir (dans ce cas les lames du puits tournent) et si la porte du cratère a été allumée avec le fragment (dans ce cas l’ennemi agira en premier).
        </p>
        <p>
          Si Vedran est mort, quelqu’un porte sa chevalière dans une poche. Il faudra la rapporter à sa fille en Morrowind, et ce sera l’affaire d’un épilogue, tout comme la promesse faite à Jazhira.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
