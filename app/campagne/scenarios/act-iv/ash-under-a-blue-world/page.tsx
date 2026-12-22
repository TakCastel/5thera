import type { Metadata } from 'next'
import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata: Metadata = { title: 'Cendres sous un monde bleu' }

export default function Page() {
  return (
    <ScenarioPage id="act-iv/ash-under-a-blue-world">
      <BookSection title="Les gens qui vivaient ici">
        <p>
          Il y a très longtemps, des mages de l’Ère mérethique ont creusé un observatoire sous le bord d’un cratère de
          Masser. Des siècles plus tard, une expédition de Mananautes impériaux et de Khajiits l’a retrouvé et s’y est
          installée. Ils étaient une quarantaine, avec leurs enfants, et ils avaient fini par comprendre à quoi
          servait la grande colonne au fond du puits. Quand les vivres ont commencé à manquer, une partie d’entre eux
          a pris le navire pour aller chercher du grain sur Nirn. Ils devaient être de retour avant deux mois.
        </p>
        <p>
          Personne n’est jamais revenu. Ceux qui attendaient sont morts les uns après les autres. La dernière était la
          pilote de l’expédition, une Khajiite nommée Jazhira, et elle attend encore, parce qu’elle ne sait pas bien
          qu’elle est morte. Elle est aussi la seule personne au monde qui puisse expliquer aux personnages ce que
          coûte la Clé du Treillis.
        </p>
        <p>
          Le scénario tient donc en peu de choses. Il faut trouver l’entrée avec un air compté, traverser les lieux
          et rencontrer Jazhira. Comme un autre navire vient de quitter Alinor, il faudra aussi décider si l’on se
          repose ou si l’on descend tout de suite. La séance suivante sera beaucoup plus brutale, alors ne bousculez
          pas celle-ci.
        </p>
        <RuleBox title="L’expédition de Masser" label="Invention de campagne">
          <p>
            Dans les jeux, les Mananautes impériaux ont bien exploré le Vide et les Khajiits tiennent les lunes pour
            sacrées. L’observatoire et l’expédition commune racontée ici sont inventés pour la campagne.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Avant de sortir du vaisseau">
        <p>
          Reprenez la Coque. Si elle est de 0 ou de 1, l’Espoir de Cyrodiil est couché sur le flanc et ne repartira
          pas sans réparation. <Pnj slug="mananaut-savant-irius-quill">Irius Quill</Pnj> reste à bord avec les mages
          pour veiller sur le cœur, et on voit bien ce qu’il lui en coûte d’être arrivé si près sans pouvoir sortir.{' '}
          <Pnj slug="magister-calara-vorian">Calara Vorian</Pnj>,{' '}
          <Pnj slug="whisper-agent-silene-noct">Silene Noct</Pnj>,{' '}
          <Pnj slug="redoran-envoy-vedran-relas">Vedran Relas</Pnj> et{' '}
          <Pnj slug="master-artificer-helvion-sarn">Helvion Sarn</Pnj> peuvent accompagner le groupe, s’ils sont en
          vie. Emmener tout le monde use l’air plus vite et coûte un cran dès le départ.
        </p>
        <p>
          Le fragment de l’Airain creux doit descendre avec les personnages. Il vibre dans son coffret depuis
          l’atterrissage.
        </p>
        <RuleBox title="Respirer et marcher sur Masser" label="Règle">
          <p>
            Une lanterne en verre de garde entretient une bulle d’air de dix pas autour de celui qui la porte. Elle a
            6 crans, ou 5 si le navire s’est posé loin du cratère. Elle en perd un par scène et un autre à chaque long
            détour. À 0, chacun perd 1d6 de Santé par scène. Un retour au vaisseau la recharge entièrement.
          </p>
          <p>
            On saute ici trois fois plus haut que sur Nirn, et une fois en l’air, on ne peut plus rien corriger. Tout
            déplacement risqué demande un test d’Athlétisme DD 13. En cas d’échec, le personnage dérive hors de la
            bulle. S’il est attaché à une corde, on le ramène. Sinon il doit retenir son souffle en attendant de
            redescendre, et perd 1d6 de Santé. Les chutes sont longues et rarement mortelles.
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
          Vos joueurs voudront lancer des cailloux, ou voir jusqu’où ils peuvent sauter. Tôt ou tard, l’un d’eux
          remarquera que les traces ne s’effacent jamais dans cette cendre et qu’il y en a d’autres que les leurs,
          très anciennes, dont certaines ont la taille d’un pied d’enfant.
        </p>
        <p>
          C’est alors que Vedran glisse. S’il n’est pas du voyage, prenez Helvion ou l’un des mages. L’envoyé redoran
          marche depuis le début avec beaucoup de dignité, il manque un appui, et quelqu’un tend la main pour le
          retenir. Il est vexé, il la repousse. « Je vous remercie, je sais encore… » Le geste a suffi à le décoller
          du sol. Il part vers le bord du cratère, pas très vite, et il met une seconde ou deux à comprendre que rien
          ne va l’arrêter.
        </p>
        <p>
          On peut lui lancer une corde. S’il est sauvé, il ne remerciera pas tout de suite, mais il s’en souviendra,
          et ce qu’il dira au scénario 15 en dépend. On peut aussi sauter derrière lui avec la lanterne. Cela
          réussit à coup sûr, en coûtant 2 crans d’air, pendant que les autres retiennent leur souffle. Si personne
          ne bouge, il n’appelle pas à l’aide. Il retire la chevalière de sa Maison et la lance vers le groupe de
          toutes ses forces. Elle arrive jusqu’aux personnages, et lui continue.
        </p>
      </BookSection>

      <BookSection title="Une porte sous la cendre">
        <p>
          D’après les notes d’Irius, l’entrée se trouve le long du cratère, et l’on finit par repérer une ligne trop
          droite sur laquelle la poussière ne se dépose pas. Il y a deux façons de l’ouvrir. Si l’on approche le
          fragment, toute la ligne s’allume et la porte se dessine aussitôt, mais cette lumière se voit de très loin
          dans le ciel. L’Oiseau du soleil saura exactement où se poser et ses occupants agiront les premiers au
          scénario 14. On peut aussi balayer la cendre à la main en suivant le dessin des lunes. Cela prend un cran
          d’air, et personne ne le saura.
        </p>
        <p>
          Derrière, un couloir descend en pente douce, coupé de fosses qu’il faut franchir en mesurant bien son élan.
          Deux silhouettes y font une ronde. Elles portent de vieux casques de verre, et quand elles se tournent vers
          la lumière, on voit qu’il n’y a rien derrière la visière. Elles s’arrêtent devant les personnages et leur
          posent une question dans un cyrodiilique si ancien qu’il faut la leur faire répéter. Elles demandent le mot
          de veille.
        </p>
        <p>
          La réponse est gravée sur leurs plastrons, à demi effacée. C’est le mot « Relève ». Quand on le prononce,
          les deux sentinelles se regardent, défont leur casque avec des gestes engourdis et s’assoient contre le mur.
          Elles ne se relèveront plus. On peut emporter un casque, qui permettra à celui qui le porte d’ignorer une
          perte d’air. Si le groupe préfère éviter la rencontre, il faut un test de Furtivité DD 14 pour tout le monde
          et une fosse à sauter dans le noir. S’il attaque, le bruit réveille des lames au fond du puits et elles
          tourneront au scénario 14.
        </p>

        <BookHeading>Sous la coupole</BookHeading>
        <p>
          Le couloir débouche sur l’observatoire, une grande salle ronde occupée par un instrument de pierre et de
          laiton arrêté au milieu d’une mesure. Si les personnages terminent la mesure, l’instrument projette sous
          la coupole une image de Nirn. Un point couleur de laiton s’y déplace, et autour de lui des villes
          apparaissent en double, puis il n’en reste qu’une, sans que ce soit toujours la bonne. On distingue aussi
          une lumière dorée qui vient de quitter Alinor et monte vers la lune.
        </p>
        <p>
          Des inscriptions courent sur le socle. On y reconnaît les mots « ancre », « treillis » et « porter », et le
          sens se précise quand on les rapproche du schéma céleste. Les lunes maintiennent le monde dans une seule
          histoire, à la façon d’une corde qui retient un bateau, et le Pylône permet de tirer sur cette corde. Le
          groupe peut aussi décider de ne toucher à rien. Il ne risque alors pas d’être ébloui, mais il se prive de
          l’image de Nirn, de l’avantage pour le scénario 14, et ne saura pas dans combien de temps l’ennemi arrive.
        </p>
      </BookSection>

      <BookSection title="Jazhira">
        <ALire>
          <p>
            La porte est si basse qu’il faut se pencher. De l’autre côté, vous vous attendiez à une crypte et vous
            trouvez une chambre. Des hamacs pendent encore le long des murs, une quarantaine, dont plusieurs tout
            petits. Sur l’un des montants, on a gravé des traits pour mesurer des enfants, avec un prénom à côté de
            chacun. Une fresque maladroite montre des caravanes qui grimpent vers le ciel.
          </p>
          <p>
            Une femme est assise en tailleur sous la fresque et raccommode un hamac. C’est une Khajiite d’une
            cinquantaine d’années, au poil roux déjà blanc autour du museau, dans une veste de voyage trop grande
            pour elle. Elle coud vite, en fredonnant. Elle ne vous a pas entendus entrer. Vous alliez parler quand
            vous remarquez que l’on voit la fresque à travers son épaule.
          </p>
        </ALire>
        <p>
          « Fermez la porte, dit-elle sans lever les yeux, ça fait courant d’air. La petite du forgeron l’a encore
          déchiré avant de partir. Celle-ci lui a dit cent fois de ne pas monter dedans avec ses bottes. » Elle tire
          sur son fil, puis elle regarde les visiteurs, et son visage s’éclaire. « Ah, mais vous êtes nouveaux. Vous
          venez de Nirn ? Alors vous les avez croisés. La caravane. Est-ce qu’elle est bien rentrée ? »
        </p>
        <p>
          D’après toutes les archives d’Irius, aucun navire de Masser ne s’est jamais posé nulle part. Les joueurs
          le savent et elle attend leur réponse. Si on lui dit la vérité, Jazhira repose son ouvrage. « Celle-ci
          avait dit à Dravi d’attendre le printemps, dit-elle. Il y avait un défaut dans la voile de gauche, et il
          emmenait les deux filles du forgeron. Il a répondu qu’on n’avait plus de grain jusqu’au printemps, et il
          avait raison aussi. » Elle demande combien de temps cela fait. Une fois qu’elle le sait, elle parle
          franchement. On peut aussi lui mentir pour la consoler, avec un test de Discours DD 14. Elle sera si
          heureuse qu’elle voudra tout savoir du voyage, du temps qu’il faisait, de ce que les enfants ont mangé en
          arrivant, et elle ne répondra ensuite qu’à une seule question sérieuse. Si un personnage est khajiit, elle
          devine à sa forme sous quelles lunes il est né, et il gagne +2 avec elle.
        </p>
        <p>
          Quoi qu’il arrive, elle doit expliquer ce qu’elle faisait ici. Si le groupe évite le dortoir, elle viendra
          le trouver au scénario 15 pour le lui dire.
        </p>
        <p>
          « On peut accorder le pilier, raconte-t-elle. Vous verrez, ce n’est pas si dur, à plusieurs. Mais il ne
          tient pas tout seul. Il lui faut quelqu’un dans le siège, et cette personne-là ne se lève plus. Alors
          celle-ci a dit qu’elle voulait bien, puisque ses enfants étaient déjà grands. »
        </p>
        <p>« Vous êtes restée seule ? » demandera sûrement quelqu’un.</p>
        <p>
          « Oh, non. Pas au début. Ils descendaient tous les soirs lui raconter la journée, qui s’était fâché avec
          qui. Et puis ils ont été moins nombreux. Le dernier était très vieux, il fallait tout lui répéter. » Elle
          reprend son aiguille. « Après, celle-ci a chanté, pour rester éveillée. Quand son corps a lâché, le pilier
          s’est rendormi. Elle a essayé de le relancer. Ses mains passent au travers. »
        </p>
        <RuleBox title="La première moitié du prix" label="À ne pas manquer">
          <p>
            Vérifiez que toute la table a compris, en le redisant avec vos propres mots s’il le faut. Pour se servir
            longtemps du Pylône, quelqu’un doit rester sur Masser jusqu’à sa mort. Les joueurs apprendront le reste au
            scénario 15, avant de choisir.
          </p>
        </RuleBox>
        <p>
          Avant de les laisser partir, elle leur demande une faveur. Si jamais ils rentrent, est-ce qu’ils pourraient
          se renseigner sur la caravane ? Quelqu’un se souvient peut-être d’un nom. Notez la réponse des personnages,
          car c’est une promesse et elle comptera dans les épilogues.
        </p>
      </BookSection>

      <BookSection title="La serre">
        <p>
          Une salle voisine servait de serre. Il n’y pousse plus rien, mais des cristaux de sucrelune ont recouvert
          les murs et emprisonné l’air qui s’y trouvait. En soufflant dessus, on libère cet air et la lanterne regagne
          2 crans. Seulement, il est chargé de sucrelune, et ceux qui le respirent doivent tester leur Sang-froid, DD
          13.
        </p>
        <p>
          En cas d’échec, le personnage voit la vie qu’il aurait eue si on ne l’avait jamais arrêté. Demandez au
          joueur de vous la décrire en deux phrases : où il habite, qui se trouve dans la pièce. Ne commentez pas et
          notez bien sa réponse. À la prochaine séance, Vaelion Sul la lui proposera.
        </p>
      </BookSection>

      <BookSection title="Descendre ou dormir">
        <p>
          Sous le grand instrument se trouve une porte ronde, cerclée d’anneaux gravés qui servent à la fois de
          serrure et de calendrier. Un air froid passe dessous. Si le groupe a allumé l’observatoire, il sait que la
          lumière dorée arrivera dans une dizaine d’heures. Il est fatigué, il a sans doute des blessés, et il faut
          maintenant décider.
        </p>
        <p>
          Entrer tout de suite permet de garder son avance et donne un tour de plus avant l’arrivée de l’ennemi au
          scénario 14. Retourner dormir au vaisseau rend toute la Santé et toute la Magie, et Helvion, s’il est en
          vie, en profite pour réparer 1 point de Coque. En contrepartie, l’ennemi suivra le groupe de près dans le
          puits. On peut enfin forcer la porte sans aucun test, mais les anneaux se brisent et il sera impossible de
          la refermer derrière soi.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Rattraper Vedran',
            competence: 'Athlétisme ou Survie',
            dd: 13,
            reussite: 'La corde s’enroule autour de son poignet et on le ramène, furieux contre lui-même.',
            echec: 'Il s’accroche à un rocher trop loin du groupe. Quelqu’un doit sortir de la bulle pour aller le chercher (1d6), ou le laisser partir.'
          },
          {
            situation: 'Repérer l’entrée du cratère',
            competence: 'Perception ou Savoir (ciel et étoiles)',
            dd: 13,
            reussite: 'La ligne est là, sous quelques centimètres de cendre.',
            echec: 'Le groupe la trouve aussi, après avoir tourné en rond. Il perd un cran d’air.'
          },
          {
            situation: 'Terminer la mesure de l’observatoire',
            competence: 'Savoir (ciel et étoiles) ou Altération',
            dd: 15,
            reussite: 'L’image de Nirn s’allume. Un personnage choisi par la table gagne +2 aux tests de résonance du scénario 14.',
            echec: 'L’image s’allume trop fort. Celui qui manipulait l’instrument est ébloui et subit -2 en Perception jusqu’au prochain repos.'
          },
          {
            situation: 'Dire la vérité à Jazhira',
            competence: 'Discours',
            dd: 13,
            reussite: 'Elle montre le geste qui calme le Pylône. Un personnage pourra relancer un test de Sang-froid au scénario 14.',
            echec: 'Elle pleure, explique tout de même le prix, puis retourne à son hamac et ne répond plus.'
          },
          {
            situation: 'Aligner les anneaux de la porte',
            competence: 'Savoir (ciel et étoiles) ou Crochetage',
            dd: 14,
            reussite: 'La porte s’ouvre et l’on pourra la refermer devant l’ennemi.',
            echec: 'Elle s’ouvre au bout d’une heure de travail. Le groupe perd un cran d’air et l’avance d’un tour.'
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
          Les anneaux bougent d’abord d’un doigt, puis ils font un tour complet, et un souffle froid monte du puits.
          Tout le complexe se remet à respirer. En bas, on n’aura plus besoin de la lanterne. Finissez la séance ici,
          au bord des marches, avec la voix de Jazhira qui fredonne quelque chose dans le dortoir et, dans le ciel,
          une lueur dorée qui a grossi depuis tout à l’heure.
        </p>
        <p>
          Notez l’avance que le groupe a gagnée, l’état de la porte et celui des lames du puits. Si Vedran est mort,
          quelqu’un porte sa chevalière dans une poche. Il faudra bien la rapporter en Morrowind, et ce sera l’affaire
          d’un épilogue, tout comme la promesse faite à Jazhira.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
