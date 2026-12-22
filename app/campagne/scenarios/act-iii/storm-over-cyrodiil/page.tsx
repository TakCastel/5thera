import { Adversaires } from '@/components/Adversaires'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookSection } from '@/components/BookSection'
import { EnJeu } from '@/components/EnJeu'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { ScenarioPage } from '@/components/ScenarioPage'

export const metadata = { title: 'Tempête sur Cyrodiil' }

export default function Page() {
  return (
    <ScenarioPage id="act-iii/storm-over-cyrodiil">
      <BookSection title="Le quatrième matin">
        <p>
          Depuis trois jours, les personnages logent au port d’Anvil, sur la Côte d’Or. La caisse d’éthérium qui
          doit devenir le cœur de leur vaisseau est là, à deux rues de leur lit, sous scellés, dans l’entrepôt
          numéro 7. Au matin du quatrième jour, la flotte du Domaine aldmeri sort de la brume. Une seconde Grande
          Guerre commence ici, et au même moment en Hauteroche.
        </p>
        <p>
          Le Thalmor veut le port, bien sûr. Mais il a surtout besoin que personne ne remarque ce qu’il est venu y
          prendre. Les joueurs vont donc vivre une grande bataille en découvrant peu à peu qu’elle sert à en cacher
          une petite. Et au plus mauvais moment, ils devront choisir entre leur pierre et quarante personnes
          enfermées dans un bâtiment en feu. Construisez toute la séance pour que ce choix leur fasse mal, ce qui
          suppose qu’ils connaissent ces gens par leur nom.
        </p>
      </BookSection>

      <BookSection title="Trois jours à attendre">
        <p>
          Racontez rapidement ces trois journées. Si le groupe a des papiers signés par Serena ou par Daro,
          l’entrepôt doit lui être ouvert le lendemain, quand le contreseing arrivera. Sinon,
          le <Pnj slug="captain-olvar-reet">capitaine Olvar Reet</Pnj>, qui commande le port, refuse tout net. C’est
          un homme épais d’une cinquantaine d’années, à la barbe grise et aux yeux rougis, qui dort trois heures par
          nuit. On lui a ordonné de garder cet entrepôt avant tout le reste, alors qu’il manque déjà de soldats sur
          les quais. Il ne comprend pas pourquoi, et cela le met en colère contre tous ceux qui lui en parlent.
        </p>
        <p>
          La <Pnj slug="sergeant-dalia-cassia">sergente Dalia Cassia</Pnj>, si elle a survécu à l’acte I, dirige
          l’escouade du port. Elle vient s’asseoir à la table des personnages dès le premier soir, et ils ont des
          choses à se dire. Les deux blessés de Brisegrès ont survécu si le groupe l’avait aidée à les porter.
          Sinon, elle en a enterré un sur la route, et elle ne fera pas semblant de l’avoir oublié. Si elle est
          morte, donnez son rôle au caporal Tarn, un pêcheur engagé depuis un mois, qui n’a jamais tiré l’épée
          ailleurs que dans la cour de la caserne.
        </p>
        <p>
          <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> peut également reparaître. S’il a quitté le
          groupe en bons termes, il se présente aux barricades avec son épée et l’escouade commencera la bataille
          avec 6 de Moral au lieu de 5. S’il leur en veut, c’est lui qui conduira la petite troupe de l’entrepôt, et
          il restera ouvert à une offre. Enfin, si le groupe a perdu le fragment de l’Airain creux, le chef de cette
          même troupe le porte au cou, dans un étui de plomb. Il compte l’ouvrir pour trouver la bonne caisse, car
          les deux pierres se répondent.
        </p>

        <BookHeading>La dernière soirée</BookHeading>
        <p>
          Jouez la veille au soir. L’un des personnages aide à empiler des sacs de sable, un autre perd aux dés
          contre l’escouade. Faites-leur surtout rencontrer Odalie, une vieille femme qui répare les filets de tout
          le quartier et qui élève seule son petit-fils Nilo. Il a sept ans, il vient d’apprendre à compter et il en
          profite, et il s’est attaché au plus grand du groupe.
        </p>
        <p>« Tu es déjà monté sur un bateau de guerre ? » demande Nilo.</p>
        <p>« Laisse-les manger », dit Odalie.</p>
        <p>« Mais il a dit qu’il me raconterait la prison. Hier, il l’a dit. »</p>
        <p>
          « Eh bien, il te racontera demain. Demain tu te lèves avec moi pour les filets, alors tu montes. »
        </p>
        <p>
          Le personnage en question n’a peut-être rien promis du tout. À lui de voir s’il raconte quelque chose ce
          soir ou s’il remet à demain, comme on le lui propose.
        </p>
        <p>
          Plus tard, Olvar étale une carte sur un tonneau et demande au groupe ce qu’il pense de ses défenses. Il
          est sincère. Un seul battant de la porte du port se ferme, l’autre étant coincé par une charrette de sel
          que personne n’arrive à déplacer, et la digue est presque sans surveillance. Si quelqu’un lui donne un bon
          conseil, il le suit, et l’escouade gagnera 1 Moral. Les impatients peuvent aussi forcer l’entrepôt cette
          nuit-là, avec un test de Crochetage DD 14. Les clous du bâtiment vibrent quand on approche de la caisse.
          Le groupe aura l’éthérium avant tout le monde, et le grand choix de la séance prendra une autre forme.
        </p>
      </BookSection>

      <BookSection title="La brume se lève">
        <ALire>
          <p>
            Vous avez pris vos habitudes ici. Le pain arrive avant l’aube, on descend le manger sur les marches, et
            la vieille Odalie travaille déjà à ses filets, une couverture sur les genoux. La mer est plate ce matin.
            Il y a une brume épaisse à la sortie du port, d’un blanc presque rose, et Nilo compte les bateaux de
            pêche à mesure qu’ils en sortent. Onze. Douze. Il attend un peu, puis il reprend.
          </p>
          <p>
            À vingt, vous vous dites qu’il y a beaucoup de pêcheurs aujourd’hui. À vingt-cinq, vous levez la tête.
            Les voiles sont trop hautes, et elles avancent toutes à la même allure. Odalie s’est arrêtée de coudre.
            Elle regarde la mer un long moment, puis elle pose son aiguille et dit à l’enfant de rentrer. Il répond
            qu’il n’a pas fini. Derrière vous, dans la ville, une cloche se met à sonner.
          </p>
        </ALire>
        <p>
          Aucun messager ne vient négocier. Pendant que les miliciens courent prendre leur poste, une voix d’homme
          sort de l’eau. Elle vient des seaux, des casseroles et même du bénitier de la chapelle de Dibella, et
          toute la ville l’entend en même temps. Elle est calme, à peine plus forte qu’une conversation.
        </p>
        <p>
          « Habitants d’Anvil, je m’appelle <Pnj slug="archmage-vaelion-sul">Vaelion Sul</Pnj>. Vos murs seront pris
          avant midi. Je vous demande de rester chez vous. Ceux qui le feront y seront encore ce soir, je vous en
          donne ma parole. Le ciel n’attend pas les empires. »
        </p>
        <p>
          Les personnages ont pu lire ce nom dans le dossier scellé, et la dernière phrase dans les ordres de
          Cassian. Autour d’eux, une centaine de miliciens baissent les yeux. Ce sont des boulangers et des marins,
          on vient de leur offrir de rentrer chez eux, et plusieurs en ont très envie. C’est le moment où l’un des
          personnages peut répondre, avant que les premiers ne posent leur pique.
        </p>
        <p>
          <Pnj slug="aide-caeso-vibius">Caeso Vibius</Pnj>, arrivé dans la nuit avec les dépêches, confirme ensuite
          ce que tout le monde redoutait. Les ports de Hauteroche brûlent aussi, et il ne faut compter sur aucun
          renfort avant le soir.
        </p>
      </BookSection>

      <BookSection title="Tenir deux heures">
        <p>
          Olvar a besoin de deux heures pour faire passer les familles derrière les remparts. Il l’explique en
          marchant, avec Dalia ou Tarn sur les talons.
        </p>
        <p>« Il me faut quelqu’un à la porte avec l’escouade, dit-il. Et il faut que ces balistes s’arrêtent. »</p>
        <p>« Quelles balistes, mon capitaine ? »</p>
        <p>
          « Celles qu’ils viennent d’installer sur notre digue. Il y en a trois. Quand elles seront réglées, on ne
          tiendra plus rien ici. »
        </p>
        <p>« On n’a personne à envoyer là-bas. »</p>
        <p>
          « Je sais bien que je n’ai personne. » Il se tourne vers les personnages. « Vous n’êtes pas à moi, je ne
          peux pas vous donner d’ordre. Vous voulez faire quoi ? »
        </p>
        <p>
          Un groupe nombreux peut se séparer et tenter les deux missions, avec moins de bras à chaque
          endroit. Dans ce cas, passez de l’un à l’autre à chaque vague, cela donne un très bon rythme.
        </p>

        <BookHeading>À la porte du port</BookHeading>
        <RuleBox title="Le Moral de l’escouade" label="Règle du scénario">
          <p>
            L’escouade commence avec 5 de Moral, modifiés par ce qui s’est passé avant l’assaut. Elle subit trois
            vagues de deux problèmes chacune, puis un vrai combat. Pour chaque problème, un personnage agit et un
            autre peut l’Aider. C’est un test DD 14, avec la compétence qui correspond à l’action décrite.
          </p>
          <p>
            Si le test est raté de 1 à 4 points, le joueur choisit entre encaisser 1d6 dégâts et faire perdre 1
            Moral à l’escouade. S’il est raté de plus, elle perd 1 Moral. Un problème dont personne ne s’occupe en
            coûte 2. À 0, la ligne cède et se replie vers la chapelle, derrière les remparts.
          </p>
        </RuleBox>
        <p>
          Au début, un bélier avance derrière des boucliers alignés. Dans le même temps, un milicien de seize ans
          jette sa pique et s’enfuit, et l’on voit bien que ses voisins vont le suivre. Les joueurs s’occuperont
          sans doute du bélier d’abord. Rappelez-leur le garçon.
        </p>
        <p>
          L’ennemi revient un quart d’heure plus tard avec un mage, dont la foudre court d’un bouclier à l’autre. La
          charrette de sel prend feu, et le vent rabat la fumée sur les défenseurs, qui toussent et ne voient plus à
          qui ils ont affaire. À la troisième vague, des soldats passent par les toits, pendant qu’une vétérane
          blessée reste coincée du mauvais côté de la barricade et appelle ses camarades par leur prénom.
        </p>
        <p>
          Pour la quatrième vague, un officier vient en personne avec deux soldats. Jouez cette fois un combat
          complet, avec les profils donnés plus bas.
        </p>

        <BookHeading>Sur la digue</BookHeading>
        <p>
          La digue est une longue bande de pierre glissante. On s’en approche à pied par le banc d’algues que la
          marée basse vient de découvrir, ou couché au fond d’une barque, sous une bâche qui sent la sardine.
          Chacune des trois balistes doit être neutralisée séparément. On peut retirer la goupille avec Crochetage
          ou trancher le câble tendu avec Athlétisme. On peut aussi mettre le feu aux réserves avec Destruction, ce
          qui détruit deux machines d’un coup et donne aussitôt l’alerte.
        </p>
        <p>
          L’alerte est donnée de toute façon au deuxième échec. Trois soldats et un mage de bataille remontent alors
          la digue, et les personnages doivent choisir entre plonger et se battre pour la dernière machine. Chaque
          baliste encore debout retire 1 Moral à la porte, que Dalia ou Tarn défend sans eux. Si les trois restent
          en état, les quais sont perdus.
        </p>
      </BookSection>

      <BookSection title="La halle aux filets">
        <p>
          Voici la scène que tout le reste prépare. Où qu’ils soient, les personnages voient la même chose au plus
          fort de l’assaut. Une petite troupe tourne le dos à la bataille, traverse le port d’un pas tranquille et
          force la porte de l’entrepôt numéro 7. L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj> la
          dirige, à moins que ce ne soit Cassian, ou un simple officier si le groupe s’est déjà débarrassé de
          l’inquisiteur.
        </p>
        <ALire>
          <p>
            Vous les suivez des yeux quand une chaleur vous arrive dans le dos. La halle aux filets brûle. C’est un
            grand bâtiment de bois, plein de corde et de goudron jusqu’au plafond, et les flammes montent déjà le
            long du pignon. Les familles qui n’ont pas eu le temps d’atteindre les remparts s’y sont réfugiées tout
            à l’heure. Vous avez vu Odalie y entrer en tenant Nilo par la manche.
          </p>
          <p>
            La porte bouge un peu, puis plus du tout. Quelque chose est tombé derrière. On entend frapper contre le
            bois avec les poings, à beaucoup d’endroits en même temps. À l’autre bout du quai, les hommes du Thalmor
            sortent une caisse de l’entrepôt. Ils la portent à quatre, avec précaution, vers une chaloupe.
          </p>
        </ALire>
        <p>
          Le groupe peut courir à l’entrepôt. Après un court combat contre quatre soldats et leur chef, il récupère
          la caisse intacte. Olvar envoie alors ses derniers hommes à la halle, et ils en sortent une vingtaine de
          personnes. Nilo en fait partie. Odalie est restée à l’intérieur. Ne reprochez rien aux joueurs, ils
          avaient de bonnes raisons. Mais l’enfant demande à tous ceux qui passent s’ils ont vu sa grand-mère, et il
          finira par le demander à celui du groupe qu’il aime bien.
        </p>
        <p>
          S’il ouvre la halle, il sauve tout le monde en cas de réussite, et presque tout le monde sinon. Pendant ce
          temps, la caisse part sur la chaloupe. Un trait, un sort ou un plongeon suffit à l’envoyer par le fond
          avant qu’elle ne quitte la passe. On repêchera l’éthérium le soir même, mais fêlé, et le vaisseau partira
          avec une avarie.
        </p>
        <p>
          Il peut enfin se séparer. Les deux équipes ne pourront plus s’Aider, et chacune affrontera sa part du
          danger avec ses seules forces. C’est risqué, et c’est souvent ce que les joueurs choisissent.
        </p>
        <p>
          Si le groupe a déjà volé l’éthérium pendant la nuit, le chef de la troupe trouve l’entrepôt vide. Il fait
          bloquer la porte de la halle et propose un échange, la pierre contre les quarante. « Je n’ai aucun intérêt
          à les tuer, dit-il. Au contraire. Ils pourront raconter que l’Empire a cédé, et ils auront raison.
          Décidez-vous, s’il vous plaît. Ce toit ne tiendra plus longtemps. » Il tiendra parole. Si les personnages
          acceptent, la chaloupe repart avec la pierre, et il leur reste une chance de la couler.
        </p>
        <p>
          Quoi qu’il arrive, le fragment perdu au scénario 7 doit leur revenir ce jour-là, sans quoi la suite
          devient impossible. À l’entrepôt, ils le prennent sur le chef de la troupe, ou bien il l’abandonne en
          reculant. S’ils ont choisi la halle, il coule avec la chaloupe et on le repêche avec la caisse.
        </p>
      </BookSection>

      <EnJeu
        tests={[
          {
            situation: 'Répondre à la voix devant la milice',
            competence: 'Discours',
            dd: 13,
            reussite: 'L’escouade gagne 1 Moral, et on répétera longtemps cette réponse dans les tavernes du port.',
            echec: 'Un milicien rit nerveusement, puis une dizaine d’hommes s’en vont. L’escouade perd 1 Moral.'
          },
          {
            situation: 'Gagner la digue sans être vus',
            competence: 'Furtivité, test de groupe',
            dd: 13,
            reussite: 'Les servants regardent la bataille et tournent le dos. Le premier test sur une baliste gagne +2.',
            echec: 'Un guetteur approche. Il faut le réduire au silence tout de suite, sinon l’alerte est donnée.'
          },
          {
            situation: 'Neutraliser une baliste',
            competence: 'Crochetage ou Athlétisme',
            dd: 14,
            reussite: 'La machine ne tire plus et son équipage croit à une panne.',
            echec: 'Le bras claque dans le vide avec un bruit de tonnerre. Au deuxième échec, l’alerte est donnée.'
          },
          {
            situation: 'Ouvrir la halle en feu',
            competence: 'Athlétisme ou Altération',
            dd: 15,
            reussite: 'Les quarante civils sortent. Odalie porte Nilo dans ses bras et ne veut le confier à personne.',
            echec: 'La poutre cède trop tôt. Tous ne sortent pas, et le personnage subit 1d8 dégâts en retenant le passage.'
          },
          {
            situation: 'Couler la chaloupe avant la passe',
            competence: 'Archerie, Destruction ou Athlétisme',
            dd: 14,
            reussite: 'La caisse sombre près du quai, facile à repêcher.',
            echec: 'Elle coule au large. La retrouver prend la nuit, et une patrouille ennemie voit le visage des personnages.'
          }
        ]}
      />

      <Adversaires
        liste={[
          { nom: 'Soldat du Thalmor', nombre: '2 à 4', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Vise celui qui donne les ordres.' },
          { nom: 'Mage de bataille', nombre: '1', sante: 12, garde: 13, attaque: 14, degats: '1d10', note: 'Reste à distance et se cache derrière la fumée.' },
          { nom: 'Officier du Thalmor', nombre: '1', sante: 22, garde: 14, attaque: 14, degats: '1d8', note: 'Deux attaques. Se retire à la moitié de sa Santé. Syllandil et Cassian ont ce profil quand ils dirigent la troupe.' }
        ]}
      />

      <BookSection title="La pluie, vers midi">
        <p>
          L’orage qui menaçait depuis l’aube finit par éclater et la flotte aldmeri se retire hors de portée. Si le
          Moral est resté au-dessus de 0, la porte a tenu. Elle a tenu également si tout le groupe est parti sur la
          digue et y a détruit au moins une baliste. Sinon, les quais sont perdus et la ville se bat derrière ses
          remparts. Dans les deux cas, la route de l’est reste ouverte.
        </p>
        <p>
          Dans la sacoche d’un officier mort, les personnages trouvent une « liste de récupération ». On y demande
          de l’éthérium, des tablettes dwemers et des savants, vivants de préférence. La prise d’Anvil n’y figure
          que comme moyen de détourner l’attention, et une ligne résume le but de la guerre entière : « Occuper
          l’Empire jusqu’à l’assemblage, côte d’Alinor. »
        </p>
        <p>
          La <Pnj slug="legate-serena-aquilios">légate Serena Aquilios</Pnj> arrive le soir, trempée, avec les
          renforts qu’on n’attendait plus. Si le groupe travaille sans elle, elle a de quoi l’arrêter. Elle demande
          d’abord à lire la liste, s’assoit sur une caisse, et la lit jusqu’au bout.
        </p>
        <p>« Combien d’hommes avez-vous perdus, capitaine ? »</p>
        <p>« Soixante et un, dit Olvar. Peut-être plus, on n’a pas fini. »</p>
        <p>
          « Trois mille soldats en face, et ils venaient pour une caisse. » Elle replie la feuille et la rend au
          groupe. « Partez ce soir. Demain matin, j’aurai des ordres à votre sujet, et je préférerais ne pas avoir à
          les suivre. »
        </p>
        <p>
          Si Olvar n’a pas survécu, c’est Dalia ou Tarn qui répond, et qui n’arrive pas à donner le chiffre. S’il
          est vivant, il signe avant leur départ un ordre de mission de la Légion, qui leur ouvrira bien des portes
          et leur évitera beaucoup de questions.
        </p>
        <p>
          Faites le compte de ce que le groupe emporte. Il a le cœur du vaisseau, intact ou fêlé, auquel cas vous
          notez une avarie, et le fragment de l’Airain creux s’il l’avait perdu. Il laisse derrière lui une escouade
          qui l’aime bien ou un quartier qui lui en veut, selon la porte qu’il a choisi d’ouvrir. Enfin, son
          portrait, dessiné de mémoire, circule désormais dans toute l’armée aldmeri.
        </p>
        <p>
          Il peut arriver que tout le groupe tombe au combat. Les personnages se réveillent alors prisonniers dans
          la cale d’une galère échouée. Tout l’éthérium se trouve à bord, et ils peuvent encore s’enfuir avec, au
          prix d’une avarie et d’une partie de leur équipement.
        </p>
        <p>Chaque personnage gagne +1 dans une compétence qu’il a utilisée quand quelque chose était en jeu.</p>
      </BookSection>
    </ScenarioPage>
  )
}
