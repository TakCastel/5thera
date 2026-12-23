import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'Histoire' }

const REPERES: readonly { date: string; fait: string }[] = [
  { date: 'Ère mérethique', fait: 'Les ancêtres des elfes s’établissent à Tamriel. Les premiers humains arrivent d’Atmora.' },
  { date: '1E 242 et 243', fait: 'Alessia libère les esclaves humains et fonde le premier empire.' },
  { date: 'Vers 1E 700', fait: 'Les Dwemers disparaissent.' },
  { date: '1E 2703', fait: 'Reman Cyrodiil arrête l’invasion d’Akavir et fonde un nouvel empire.' },
  { date: 'Vers 2E 582', fait: 'Trois alliances se disputent le trône impérial.' },
  { date: '2E 896', fait: 'Tiber Septim achève la conquête de Tamriel.' },
  { date: '3E 417', fait: 'La Distorsion de l’Ouest frappe la baie d’Iliaque.' },
  { date: '3E 427', fait: 'Le Nérévarine sauve Morrowind.' },
  { date: '3E 433', fait: 'Les portes d’Oblivion s’ouvrent. La lignée des Septim s’éteint.' },
  { date: '4E 5', fait: 'Le Mont Écarlate ravage Morrowind. C’est l’Année rouge.' },
  { date: '4E 22 à 29', fait: 'Le Thalmor prend le pouvoir et rétablit le Domaine aldmeri.' },
  { date: 'Vers 4E 48', fait: 'La cité volante d’Umbriel traverse l’Empire.' },
  { date: '4E 98 à 100', fait: 'Les deux lunes disparaissent du ciel.' },
  { date: '4E 171 à 175', fait: 'La Grande Guerre oppose le Domaine à l’Empire.' },
  { date: '4E 180', fait: 'Lenclume, abandonnée par l’Empire, repousse seule le Domaine.' },
  { date: '4E 201', fait: 'La guerre civile éclate en Bordeciel, et les dragons reviennent.' },
  { date: 'Aujourd’hui', fait: 'La campagne commence, quelques décennies plus tard.' }
]

export default function Page() {
  return (
    <BookPage>
      <h1 className="page-title">Histoire</h1>

      <BookSection>
        <p>
          L’histoire de Tamriel est divisée en ères. Une nouvelle ère est proclamée lorsqu’un événement bouleverse le continent tout entier, et le compte des années repart alors de un. Quatre se sont succédé jusqu’ici. Elles ont été précédées par l’Ère mérethique, une très longue période dont la chronologie reste incertaine. Les livres abrègent ces dates : « 4E 201 » désigne l’an 201 de la Quatrième Ère.
        </p>
        <p>
          Trois événements pèsent encore sur la vie quotidienne et sont connus de tous les personnages : la révolte d’Alessia, la Grande Guerre et le retour des dragons. Les autres peuvent être découverts au fil de la campagne.
        </p>
        <div className="table-wrap">
          <table className="stat-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Événement</th>
              </tr>
            </thead>
            <tbody>
              {REPERES.map((r) => (
                <tr key={r.date}>
                  <td>{r.date}</td>
                  <td>{r.fait}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Les premiers peuples">
        <p>
          Les elfes règnent d’abord sans partage sur le continent, et beaucoup d’humains y vivent en esclavage. Ceux-ci finissent par se révolter, s’emparent des villes de leurs maîtres et fondent leurs propres royaumes. Les Hauts-Elfes n’ont jamais accepté cette défaite.
        </p>

        <BookHeading>L’arrivée des Aldmers</BookHeading>
        <p>
          Pendant l’Ère mérethique, les Aldmers, les ancêtres de tous les elfes, débarquent à Tamriel après la perte de leur terre natale, dont l’emplacement est aujourd’hui oublié. Ils se dispersent dans les îles, les forêts et les montagnes. En quelques siècles, leurs descendants forment des peuples distincts.
        </p>

        <BookHeading>Ysgramor et les Cinq Cents</BookHeading>
        <p>
          Vers la fin de cette ère, des humains fuient Atmora, un continent du nord que la glace recouvre peu à peu. Ils fondent la ville de Saarthal à proximité des Elfes des neiges, qui l’incendient une nuit et massacrent ses habitants. Leur chef, Ysgramor, s’échappe avec ses deux fils.
        </p>
        <p>
          Il revient d’Atmora à la tête de cinq cents guerriers et conquiert tout le pays. Les Nordiques descendent de cette armée. Leurs chants conservent le nom de chacun de ses navires.
        </p>

        <BookHeading>La guerre des dragons</BookHeading>
        <p>
          Les Nordiques vivent ensuite sous la domination des dragons. Ils leur bâtissent des temples, et des prêtres masqués prélèvent en leur nom de l’or et des vies. Le plus puissant de ces dragons, Alduin, est destiné par une prophétie à dévorer le monde.
        </p>
        <p>
          À la toute fin de l’Ère mérethique, le peuple se soulève. Trois héros affrontent Alduin au sommet de la plus haute montagne de Tamriel. Incapables de le tuer, ils se servent d’un parchemin magique pour le projeter hors du temps. Il ne reparaît que des milliers d’années plus tard.
        </p>

        <BookHeading>La révolte d’Alessia</BookHeading>
        <p>
          Au début de la Première Ère, les humains de Cyrodiil sont les esclaves des Ayléides, des elfes raffinés et cruels qui vivent dans des palais de pierre blanche. En 242, une esclave nommée Alessia s’enfuit et implore l’aide des dieux. Selon la tradition, ceux-ci lui envoient un guerrier en armure et un taureau ailé doué de parole.
        </p>
        <p>
          Alessia soulève son peuple et prend l’année suivante la Tour d’Or Blanc, au cœur de la capitale ayléide. Elle fonde le premier empire des humains. Les Impériaux en sont les héritiers.
        </p>

        <BookHeading>La disparition des Dwemers</BookHeading>
        <p>
          Les Dwemers vivent sous les montagnes, principalement en Morrowind. Ils ne prient aucun dieu et construisent des machines qui n’ont jamais été égalées. Vers l’an 700 de la Première Ère, ils entrent en guerre contre leurs voisins de la surface, les Chimers. Les deux armées se rencontrent au pied d’un volcan, le Mont Écarlate.
        </p>
        <p>
          Au milieu de la bataille, tous les Dwemers disparaissent au même instant, y compris ceux qui se trouvaient à l’autre bout du continent. Certains savants pensent qu’ils avaient tenté de manier une force réservée aux dieux. Leurs villes sont restées éclairées, et leurs machines y travaillent toujours.
        </p>
        <p>
          Les Chimers, de leur côté, ont trahi un serment au cours de cette guerre. La déesse Azura les punit en leur donnant une peau de cendre et des yeux rouges. Ils portent depuis le nom d’Elfes noirs.
        </p>

        <BookHeading>L’empire de Reman</BookHeading>
        <p>
          L’empire d’Alessia s’est effondré depuis longtemps lorsqu’une flotte venue d’Akavir, un continent situé à l’est, envahit Tamriel en 2703. Le chef de guerre Reman Cyrodiil rassemble les royaumes humains et l’arrête. Les chroniques affirment que les soldats ennemis se sont agenouillés en entendant sa voix, convaincus d’avoir trouvé le maître qu’ils cherchaient.
        </p>
        <p>
          Reman les prend à son service et fonde un nouvel empire. Sa dynastie règne pendant deux siècles et envoie les premiers explorateurs humains dans le ciel. L’assassinat de son dernier empereur met fin à la Première Ère.
        </p>
      </BookSection>

      <BookSection title="Le temps des empereurs">
        <p>
          Après la mort du dernier Reman, deux conseillers akaviris gouvernent l’Empire l’un après l’autre pendant plus de quatre siècles. Tous deux sont assassinés. Les chefs de guerre se disputent ensuite le trône pendant plus de quatre cents ans, jusqu’à ce qu’un conquérant unifie le continent. Sa famille le gouverne à son tour pendant plus de quatre siècles, une période que les Impériaux tiennent pour l’apogée de leur histoire.
        </p>

        <BookHeading>La guerre des trois alliances</BookHeading>
        <p>
          Vers l’an 582 de la Deuxième Ère, trois alliances s’affrontent pour un trône vacant. Les Hauts-Elfes mènent la première, qui porte déjà le nom de Domaine aldmeri. La deuxième réunit les Bretons, les Orques et les Rougegardes. La troisième rapproche les Nordiques, les Elfes noirs et les Argoniens, malgré leurs anciennes haines.
        </p>
        <p>
          Molag Bal, un Prince daedrique, profite de ce conflit pour tenter de s’emparer du monde. D’immenses ancres noires descendent du ciel au bout de leurs chaînes et attirent Tamriel vers son royaume. Des héros des trois camps s’unissent pour le repousser. Ces événements sont ceux du jeu The Elder Scrolls Online.
        </p>

        <BookHeading>Tiber Septim</BookHeading>
        <p>
          À la fin de la Deuxième Ère, un général nommé Talos devient empereur sous le nom de Tiber Septim. Il soumet les provinces l’une après l’autre, par la guerre ou par traité, jusqu’à ce que seuls les Hauts-Elfes lui résistent.
        </p>
        <p>
          En 896, il envoie contre eux un géant de métal conçu par les Dwemers. Les Hauts-Elfes, qui n’avaient jamais été vaincus, capitulent. Leur longévité entretient le souvenir de cette humiliation, car leurs vieillards en ont entendu le récit de la bouche des survivants.
        </p>
        <p>
          Tamriel obéit pour la première fois à un seul souverain, et la Troisième Ère commence. Après sa mort, Tiber Septim est adoré sous son ancien nom. Talos devient le neuvième dieu de l’Empire.
        </p>

        <BookHeading>La Distorsion de l’Ouest</BookHeading>
        <p>
          En 417 de la Troisième Ère, quarante-quatre petits royaumes se disputent les rives de la baie d’Iliaque. Pendant trois jours, le cours du temps se rompt. Plusieurs versions des mêmes journées se déroulent simultanément, et un souverain différent l’emporte dans chacune. Lorsque le temps reprend son cours, il ne reste que quatre grands royaumes, dont chacun se souvient d’avoir gagné.
        </p>
        <p>
          Les témoignages se contredisent sans qu’aucun soit mensonger. Les espions de l’Empire ont rapporté sept batailles pour les mêmes dates, livrées par des armées qui n’auraient pas eu le temps de se déplacer. Les prêtres y voient un miracle. Les savants en cherchent encore la cause.
        </p>

        <BookHeading>Le Nérévarine</BookHeading>
        <p>
          Une prophétie des Elfes noirs annonçait le retour de Nérévar, un héros mort depuis des milliers d’années. En 427, l’Empire libère un prisonnier inconnu et le dépose dans un petit port de Morrowind, sans lui en donner la raison. Ce prisonnier accomplit la prophétie et reçoit le nom de Nérévarine. Il descend sous le Mont Écarlate et détruit un faux dieu qui s’emparait des dormeurs par leurs rêves. Ces événements sont ceux du jeu Morrowind.
        </p>

        <BookHeading>La crise d’Oblivion</BookHeading>
        <p>
          En 433, l’empereur et ses héritiers sont assassinés. Une protection très ancienne disparaît avec eux, et des portes de feu s’ouvrent devant les villes. Elles donnent sur Oblivion, le monde des Daedra. Ces démons en sortent par milliers.
        </p>
        <p>
          L’empereur avait un fils caché, Martin, un prêtre qui ignorait sa naissance. Lorsque le Prince daedrique Mehrunes Dagon pénètre dans la capitale, Martin se change en dragon de lumière, le chasse et meurt. Sa forme pétrifiée se dresse encore dans le temple de la Cité impériale. La lignée des Septim et la Troisième Ère s’achèvent avec lui. Ces événements sont ceux du jeu Oblivion.
        </p>
      </BookSection>

      <BookSection title="La Quatrième Ère">
        <p>
          L’ère actuelle dure depuis plus de deux siècles. Elle s’ouvre sur un trône vide et des villes en ruine. Une nouvelle famille d’empereurs, les Mede, relève l’Empire sans parvenir à conserver toutes ses provinces. Au sud-ouest, les Hauts-Elfes préparent leur revanche.
        </p>

        <BookHeading>L’Année rouge</BookHeading>
        <p>
          Un rocher de la taille d’une colline flottait depuis des siècles au-dessus de Vivec, la plus belle ville des Elfes noirs. Un dieu vivant l’avait arrêté dans sa chute. Après la disparition de ce dieu, des mages construisent une machine pour le maintenir en place. Elle se brise en l’an 5.
        </p>
        <p>
          Le rocher anéantit la ville, et le Mont Écarlate entre en éruption. Peu après, les Argoniens, que les Elfes noirs avaient longtemps réduits en esclavage, envahissent le sud du pays. Des milliers de réfugiés gagnent Bordeciel et l’île de Solstheim.
        </p>

        <BookHeading>L’ascension du Thalmor</BookHeading>
        <p>
          Dans l’Archipel de l’Automne, les Hauts-Elfes pleurent encore les victimes de l’invasion des Daedra. Le Thalmor, une faction restée longtemps dans l’ombre, affirme avoir refermé les portes d’Oblivion et gagne ainsi la faveur du peuple. En 22, il renverse les rois et gouverne à leur place.
        </p>
        <p>
          Sept ans plus tard, il aide ses partisans à prendre le pouvoir en Val-Boisé, le pays des Elfes des bois. Les deux provinces s’unissent et reprennent le nom de Domaine aldmeri.
        </p>

        <BookHeading>Umbriel</BookHeading>
        <p>
          Vers l’an 48, une île volante surmontée d’une ville, Umbriel, apparaît au large du Marais noir. Toute vie s’éteint sur son passage, et les morts se relèvent pour la suivre. Elle remonte jusqu’à la Cité impériale, où une poignée d’aventuriers parvient à la chasser de ce monde. L’Empire est sauvé, mais ses pertes sont lourdes, et plusieurs provinces ont constaté qu’il ne pouvait plus les protéger.
        </p>

        <BookHeading>La disparition des lunes</BookHeading>
        <p>
          En 98, Masser et Secunda, les deux lunes de Nirn, cessent d’apparaître dans le ciel. Leur absence dure deux ans. Elle sème la terreur en Elsweyr, où la position des lunes détermine la forme des enfants khajiits.
        </p>
        <p>
          À leur retour, le Thalmor déclare les avoir ramenées. Beaucoup de Khajiits lui en gardent une profonde reconnaissance, et leurs royaumes se rapprochent bientôt du Domaine. La cause de cette disparition n’a jamais été établie.
        </p>

        <BookHeading>La Grande Guerre</BookHeading>
        <p>
          En 171, un ambassadeur du Thalmor exige de l’empereur Titus Mede II de l’or, des terres et l’interdiction du culte de Talos. L’empereur refuse. L’ambassadeur fait alors verser sur le sol les têtes des espions impériaux envoyés dans le Domaine.
        </p>
        <p>
          Les armées elfiques envahissent Lenclume, puis Cyrodiil. Au bout de trois ans, elles prennent la Cité impériale et la mettent à sac. L’empereur feint de négocier sa reddition pendant l’hiver, rassemble ses dernières troupes et reprend la ville au printemps. Cette victoire épuise la Légion, qui n’est plus en état de poursuivre la guerre.
        </p>
        <p>
          Titus Mede II signe donc le Traité de l’Or Blanc, qui reprend presque toutes les conditions qu’il avait refusées. Le culte de Talos est interdit, et les justiciers du Thalmor reçoivent le droit d’arrêter ses fidèles dans tout l’Empire. Le sud de Lenclume est cédé au Domaine.
        </p>

        <BookHeading>L’indépendance de Lenclume</BookHeading>
        <p>
          Les Rougegardes refusent de livrer leur terre. Pour préserver la paix, l’Empire cesse de les soutenir. Un général impérial laisse néanmoins sur place des centaines de soldats qu’il déclare trop blessés pour voyager, et dont beaucoup reprennent le combat après son départ.
        </p>
        <p>
          Les deux factions rivales de la province s’allient et résistent pendant cinq ans. Le Domaine se retire en 180. Lenclume est indépendante depuis cette date et célèbre chaque année le départ des Hauts-Elfes.
        </p>

        <BookHeading>Le retour des dragons</BookHeading>
        <p>
          En Bordeciel, une partie des Nordiques refuse l’interdiction de Talos. Ces rebelles, les Sombrages, prennent les armes contre l’Empire. En 201, alors que la guerre civile ravage la province, Alduin reparaît et réveille les autres dragons. Un héros capable de parler leur langue, l’Enfant de dragon, part l’affronter. Ces événements sont ceux du jeu Skyrim.
        </p>

        <BookHeading>Aujourd’hui</BookHeading>
        <p>
          Quelques décennies ont passé. L’Empire et le Domaine sont toujours officiellement en paix, et chacun reconstitue ses armées.
        </p>
        <p>
          Les astrologues annoncent la fin prochaine de la Quatrième Ère. Les précédentes s’étant achevées par la mort d’un empereur ou par une guerre, cette prédiction inquiète, et les prophètes se multiplient dans les villes.
        </p>
      </BookSection>

      <BookSection title="Le passé des personnages">
        <p>
          Les souvenirs d’un personnage dépendent de son peuple. Les Hauts-Elfes et les Elfes noirs vivent plusieurs siècles et peuvent avoir combattu pendant la Grande Guerre. Un Elfe noir très âgé a même pu assister à l’éruption du Mont Écarlate. Les humains ont une espérance de vie semblable à la nôtre. Un Impérial de quarante ans n’a pas connu la guerre, mais ses grands-parents l’ont vécue.
        </p>
        <p>
          Avant la première séance, chaque joueur peut réfléchir aux questions suivantes.
        </p>
        <ul className="mb-4 list-disc space-y-2 pl-6">
          <li>Qu’a perdu la famille du personnage pendant la Grande Guerre, et qui en tient-elle pour responsable ?</li>
          <li>Comment réagirait-il en voyant un inconnu porter une amulette de Talos, le dieu interdit ?</li>
          <li>Quel camp choisirait-il si la guerre recommençait ?</li>
        </ul>
      </BookSection>

      <BookSection title="Les voyages dans le ciel">
        <p>
          À plusieurs reprises, des navires volants ont quitté Nirn pour explorer le ciel. Ces voyages ont cessé depuis longtemps, et les savants qui les étudient encore passent pour des rêveurs. Un personnage dont le domaine de Savoir est « ciel et étoiles » ou « histoire elfique » connaît les récits qui suivent.
        </p>

        <BookHeading>Les Oiseaux du soleil</BookHeading>
        <p>
          Les premiers voyageurs du ciel sont des Aldmers de l’Ère mérethique. Ils cherchent à atteindre Aetherius, le monde de lumière d’où provient la magie, au-delà des étoiles. Leurs navires et leur ordre portent le même nom, les Oiseaux du soleil.
        </p>
        <p>
          Les légendes affirment que certains sont revenus. Une ville de l’Archipel de l’Automne conserve une immense maquette mobile du ciel, dont les sphères seraient faites d’une matière rapportée d’Aetherius. Des fouilles ont également mis au jour une plume aux couleurs changeantes, dont l’usage reste inconnu. Chaque départ consommait une quantité considérable de magie, ce qui a conduit à la dissolution de l’ordre.
        </p>

        <BookHeading>Les Mananautes</BookHeading>
        <p>
          Des milliers d’années plus tard, les empereurs de la dynastie Reman reprennent ces explorations. Leurs voyageurs, les Mananautes, doivent traverser le Vide, l’étendue noire qui entoure le monde. Un esprit humain mal préparé y sombre dans la folie.
        </p>
        <p>
          Pour s’y accoutumer, ils séjournent dans des lieux intermédiaires où deux réalités contraires coexistent. Une porte peut y être à la fois ouverte et fermée, et une même personne se trouver dans deux pièces. Selon les récits, certains Mananautes en sont revenus si changés que leurs proches ne les reconnaissaient plus.
        </p>
        <p>
          Les Mananautes survivent à la dynastie Reman, avec des moyens de plus en plus réduits. Leurs voyages cessent à la fin de la Troisième Ère. Leurs carnets subsistent dans quelques bibliothèques, où presque personne ne sait plus les déchiffrer.
        </p>

        <BookHeading>Les navires des Dwemers</BookHeading>
        <p>
          Les Dwemers possédaient eux aussi des navires volants. Bien après leur disparition, un mage en a réparé un à l’aide de pièces anciennes et s’est envolé vers le nord. Il s’est écrasé sur l’île de Solstheim, où l’épave est encore visible. L’altitude que pouvaient atteindre ces navires reste inconnue.
        </p>

        <RuleBox label="Apocryphe" title="Récits douteux">
          <p>
            <strong>Le capitaine Cyrus.</strong> Selon les marins de Stros M’Kai, une île au large de Lenclume, ce capitaine aurait acheté un gaz plus léger que l’air aux Sloads, un peuple de sorciers des mers de l’ouest. Il en aurait rempli des outres attachées à son bateau et se serait élevé jusqu’à Masser, la plus grande des deux lunes. Les versions divergent sur la suite.
          </p>
          <p>
            <strong>Le Landfall.</strong> Des livres interdits décrivent sous ce nom une catastrophe future qui rendrait Nirn inhabitable. Les temples les détruisent, et les derniers exemplaires se vendent très cher.
          </p>
        </RuleBox>
      </BookSection>
    </BookPage>
  )
}
