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

export const metadata: Metadata = { title: 'Les Ombres de la Lanterne sourde' }

export default function Page() {
  return (
    <ScenarioPage id="act-ii/quiet-work-and-sharp-teeth">
      <BookSection title="L’essentiel">
        <p>
          Toutes les nuits, des hommes au visage gris pillent un hameau au pied de la montagne. En ville, un aubergiste verrouille ses portes chaque soir, et chaque matin un client découvre sa bourse vide. Plus haut, des bergers ont barré un col parce que trois des leurs ont disparu. Tous ont appelé la garde à l’aide, et la garde ne s’est pas déplacée. Ce matin, leurs lettres arrivent sur la table de vos joueurs.
        </p>
        <p>
          Eux sont pressés. Leur carte mène à l’Airain creux, une ruine enfouie sous la montagne par les Dwemers, un peuple d’ingénieurs disparu depuis des millénaires. Le Thalmor, le parti qui gouverne les Hauts-Elfes, va bientôt la vider. Mais le chemin part de la borne sept, une vieille pierre dont la ville a oublié l’emplacement, et seuls les auteurs des trois lettres peuvent les y mener.
        </p>
        <p>
          N’importe laquelle de ces affaires conduit à la borne. Avec une deuxième, le groupe gagne de l’argent, un objet utile ou des amis, et il perd des jours sur l’ennemi. Il ne pourra pas aider tout le monde, et il reverra avant de partir ceux à qui il a dit non.
        </p>
      </BookSection>

      <BookSection title="Ce que les joueurs ne savent pas">
        <p>
          Le Thalmor est derrière les trois lettres. Il achète en secret des pièces de machines dwemers, et comme ses caisses faisaient jaser en ville, il les fait déposer de nuit à la borne sept. Une fois par semaine, un chariot les emporte vers la côte, puis vers Alinor, la capitale des Hauts-Elfes. Les gens du coin appellent cette borne « la pierre aux chèvres ». La mousse a recouvert le numéro, et ils y attachent leurs bêtes sans se douter de ce qu’elle est.
        </p>
        <p>
          Les pillards du hameau cherchent pour lui un coffret de ces pièces. La voleuse de l’auberge fouille les voyageurs sur son ordre, pour rembourser les dettes de son père. Quant aux trois bergers, il les a payés pour descendre les premiers dans l’Airain creux et voir si l’endroit était dangereux. C’était il y a une dizaine de jours.
        </p>
        <p>
          Au fond de la ruine, il convoite surtout une tablette de métal qui contient les plans d’un « vaisseau éthernautique », un navire volant capable de quitter le monde. Les joueurs vont croiser ces deux mots pendant tout le chapitre, et ils en apprendront le sens la veille du départ.
        </p>
      </BookSection>

      <BookSection title="Trois lettres sur la table">
        <p>
          Au scénario 4, les personnages ont trouvé un allié capable de lire leur carte. À Haltevoie, la grande ville des Bretons, c’est l’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj>. À Sentinelle, le port des Rougegardes, c’est le marchand <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj>. Cette page l’appelle « le contact ». Il leur a donné rendez-vous à l’aube à la Lanterne sourde, l’auberge de la place du marché.
        </p>
        <ALire>
          <p>
            L’auberge n’a pas encore ouvert ses volets. Le patron lave le sol à grande eau entre les bancs retournés. Une seule lanterne de fer brûle au-dessus de votre table, et le fond de la salle est noir. Vous y devinez une petite table, avec un verre de vin encore plein.
          </p>
          <p>
            Votre contact vous attend, les yeux rouges. Trois lettres sont étalées devant lui, chacune coincée sous un bol. La première est écrite sur du papier d’emballage, la deuxième sent le ragoût, et la pluie a fait couler l’encre de la dernière.
          </p>
          <p>« Tous ces gens ont écrit à la garde. La garde a répondu qu’elle verrait. » Il retire les bols. « Lisez. »</p>
        </ALire>
        <p>
          Distribuez les lettres à trois joueurs, qui les lisent à voix haute. La première est de Mira Tilsen, la doyenne d’un hameau.
        </p>
        <ALire titre="La lettre sur du papier d’emballage">
          <p>
            « Des morts viennent chez nous la nuit. Ils ont la figure grise et ils ont tué les Orsel dans leur lit. Mais ils ont laissé le grain, et ils ont pris les poulies de la grange. J’ai soixante-treize ans et je n’ai jamais vu un mort voler une poulie. Il ne leur reste plus beaucoup de maisons à faire. Mira Tilsen, à Val-aux-Gerbes. »
          </p>
        </ALire>
        <p>La deuxième est de Bren Kastor, le patron, qui frotte le même carreau depuis un moment pour écouter.</p>
        <ALire titre="La lettre qui sent le ragoût">
          <p>
            « On vole mes clients pendant qu’ils dorment. Je verrouille la porte de derrière moi-même, et le matin elle est ouverte. On leur prend leur bourse et on lit leur courrier. La moitié sont déjà partis. N’envoyez pas de soldats, l’autre moitié partirait. Bren Kastor. »
          </p>
        </ALire>
        <p>
          La dernière est de Ra’zzir, un marchand rencontré au scénario 3. C’est un Khajiit, un homme-chat, et il dit « Ra’zzir » au lieu de « je ».
        </p>
        <ALire titre="La lettre mouillée">
          <p>
            « Ra’zzir a trois chariots arrêtés sous un col. Des bergers bloquent la route. Ils racontent que des étrangers très polis ont emmené trois hommes de leur village, et qu’on ne les a jamais revus. Ra’zzir est poli lui aussi, et maintenant on pointe des arcs sur lui. Il paiera ceux qui le feront passer. »
          </p>
        </ALire>
        <p>
          Le contact baisse la voix. « Des poulies, du courrier ouvert, des étrangers très polis. Pour moi, c’est le Thalmor à chaque fois. Ses caisses montent quelque part dans la montagne, et je parie qu’elles passent par votre borne. L’un de ces gens l’a forcément vue. »
        </p>
        <p>
          Si on lui demande par où commencer, il écarte les mains. « J’ai passé la nuit à me le demander. Si vous n’y allez pas, je ne connais personne d’autre à envoyer. »
        </p>
        <p>
          Annoncez alors le prix de chaque affaire et laissez les joueurs en discuter. Comptez une heure ou deux de jeu par affaire. Si l’un d’eux s’intéresse au verre de vin, Bren se rappelle l’avoir servi hier soir, mais il a oublié à qui. C’était à sa voleuse.
        </p>
        <RuleBox title="Les jours d’avance sur le Thalmor" label="Règle">
          <p>
            Les éclaireurs du Thalmor partiront pour la ruine dans quatre jours, et le gros de l’expédition dans huit. L’Avance compte les jours qui restent avant les éclaireurs. Écrivez un 4 au milieu de la table, ou un 3 si le groupe n’a pas entendu la date du départ au scénario 4, car le contact a passé une journée à la découvrir.
          </p>
          <ul>
            <li><strong>Le hameau :</strong> 2 points, retour compris.</li>
            <li><strong>L’auberge :</strong> 1 point.</li>
            <li><strong>Le col :</strong> 2 points, retour compris.</li>
            <li><strong>Un jour de repos ou un détour :</strong> 1 point.</li>
          </ul>
          <p>
            Si le groupe se sépare, seule l’affaire la plus longue compte. Prévenez-le qu’il affrontera peut-être cinq hommes armés au hameau, ou cinq archers au col. À la sortie de la ruine, des mercenaires l’attendront, d’autant plus nombreux que l’Avance sera basse.
          </p>
        </RuleBox>
        <Autrement titre="Si les joueurs refusent les trois affaires">
          <p>
            Le contact épluche de vieilles cartes de mines et finit par y trouver la borne. Ces recherches coûtent 2 points d’Avance. Passez à « La dernière soirée en ville ».
          </p>
        </Autrement>
        <Autrement titre="Si le contact a été arrêté au scénario 4">
          <p>
            La libraire <Pnj slug="bookseller-nahla-bint-sahir">Nahla bint-Sahir</Pnj>, qui avait organisé leur première rencontre, tient son rôle jusqu’au scénario 8. Elle risque la prison, et elle réclame vingt septims, les pièces d’or de l’Empire. Un groupe sans le sou la paiera après la première affaire.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Le hameau pillé la nuit">
        <p>
          À Val-aux-Gerbes, la moisson pourrit sur pied. Depuis une semaine, dès que le soir tombe, les onze familles s’enferment chez elles et écoutent marcher dehors. Elles croient à des draugr, les morts-vivants des vieux tombeaux. Beaucoup sont rougegardes, et pour ce peuple, frapper un mort est un sacrilège, si bien que personne n’a levé la main sur les visiteurs. La quatrième nuit, un couple a été étranglé dans son lit, les Orsel.
        </p>
        <p>
          Les morts sont cinq pillards au visage barbouillé de cendre. L’an dernier, un acheteur du Thalmor est venu au hameau demander de la ferraille des Nains, et un enfant lui a montré un joli rouage dwemer. L’acheteur n’a pas su de quelle maison il sortait, alors les pillards les fouillent toutes.
        </p>
        <p>
          Le coffret est chez Odran Sel, un fermier. Les Orsel étaient ses voisins. Il a compris qu’ils étaient morts à sa place, il se tait, et sa maison est la dernière de la liste. Les pillards viendront cette nuit.
        </p>

        <BookHeading>Mira vide sa bourse sur la table</BookHeading>
        <p>
          Quand le groupe arrive, en plein après-midi, la place est vide et les volets sont clos. Un seau est resté renversé près du puits. Derrière une fenêtre, un enfant demande si ce sont eux, les soldats, et on le fait taire.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="hameau" />
        <p>
          <Pnj slug="elder-mira-tilsen">Mira Tilsen</Pnj> les fait entrer dans sa cuisine encombrée de couvertures, où dorment ceux qui n’osent plus rester chez eux. Elle dégage un coin de table et y vide une bourse de trente septims, presque tout en petites pièces.
        </p>
        <p>
          « Tout le monde a donné. Comptez, si vous voulez, moi j’ai compté deux fois. Vous avez mangé ? » Elle cherche des bols. « Les Orsel, c’est moi qui les ai mariés, et c’est moi qui les ai trouvés. Le prêtre d’Arkay ne veut pas monter tant que ça dure. Alors ils attendent, et ce n’est pas bien, de faire attendre des morts. »
        </p>
        <p>
          Arkay est le dieu des morts, que les Rougegardes appellent Tu’whacca. Un corps enterré avec sa bénédiction ne se relèvera jamais, dit-on. Les Orsel ne l’ont pas reçue, et depuis trois jours, les voisins pressent le pas devant leur porte.
        </p>

        <BookHeading>Des morts qui volent des poulies</BookHeading>
        <p>
          Le groupe a quelques heures avant la nuit. Montrez-lui ces indices sans jet, à mesure qu’il visite, et laissez les joueurs conclure.
        </p>
        <ul>
          <li><strong>À la grange,</strong> le cadenas a été crocheté proprement. Le grain est intact, mais il manque une corde, de l’huile et deux poulies.</li>
          <li><strong>Chez les Orsel,</strong> le plancher est arraché. Les voisins l’ont entendu craquer la nuit d’après le meurtre.</li>
          <li><strong>Sur le montant du lit,</strong> une main a laissé une trace de cendre.</li>
        </ul>
        <p>
          La conclusion est à eux : des vivants déguisés cherchent un objet caché, et ils préparent une descente dans un trou profond. Ce trou, c’est le puits de l’Airain creux.
        </p>
        <Choix
          options={[
            {
              quoi: 'Lire les traces dans les champs',
              test: 'Survie ou Perception DD 11',
              suite: 'Cinq paires de bottes, venues du petit bois. Elles ont visité les maisons dans l’ordre, et il ne manque que celle d’Odran.',
              rate: 'impossible de deviner leur prochaine cible. La nuit venue, les pillards surprennent le groupe avant qu’il ait préparé une embuscade.'
            },
            {
              quoi: 'Faire parler Odran',
              test: 'Discours DD 12',
              suite: 'Il avoue, il montre le coffret et il indique un ravin derrière le petit bois. En s’y cachant, le groupe a +2 à la Furtivité cette nuit.',
              rate: 'il se réfugie chez lui. Au milieu de la nuit, pris de panique, il traverse la cour pour changer le coffret de cachette, sous les yeux du groupe et des pillards.'
            },
            {
              quoi: 'Préparer le terrain',
              suite: 'À Haltevoie, le blé trempé est assez haut pour cacher un homme. À Sentinelle, l’orge est trop basse, mais une vanne permet d’inonder le champ avec l’eau du canal. Les pillards s’embourbent alors, et le groupe joue avant eux pendant tout le combat.'
            }
          ]}
        />

        <BookHeading>Odran a entendu du bruit</BookHeading>
        <p>
          <Pnj slug="farmer-hadrin-sel">Odran Sel</Pnj>, un grand Rougegarde maigre, vit avec sa femme et ses enfants. Il a ramassé dans le ravin des rouages dwemers que ses petits font tourner comme des toupies. Dès le premier pillage, il a caché le coffret sous la mangeoire de son étable. L’étable est de l’autre côté d’une petite cour, et une échelle mène au toit plat de la maison.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="odran" />
        <p>
          La nuit du meurtre, il a tout entendu à travers le mur. Il évite Mira depuis, et le secret l’étouffe. Il parle d’abord du temps qu’il fait.
        </p>
        <p>
          « Il va pleuvoir, je crois. Enfin, peut-être pas. » Il regarde ses bottes. « C’est moi qui l’ai, ce qu’ils cherchent. Les Orsel, je les ai entendus, cette nuit-là. Je me suis dit, c’est leur chien. Et je me suis rendormi. Enfin non, je ne me suis pas rendormi. Ils n’ont pas de chien. »
        </p>
        <p>
          Si on lui demande pourquoi il n’a pas rendu le coffret, il y a pensé. « Et je le pose où ? Devant ma porte ? Mira le verrait avant eux. Prenez-le, vous. Demain, quand ils seront partis. Mais ne lui dites pas. »
        </p>
        <p>
          Il tient parole au matin, même s’il n’avait rien avoué la veille, à condition que les pillards n’aient pas pris le coffret. Le groupe y trouve une tige d’airain, un outil dwemer qui donnera +2 à un seul jet sur un mécanisme, au scénario 6.
        </p>

        <BookHeading>Les pillards traversent le champ</BookHeading>
        <p>
          Au milieu de la nuit, cinq silhouettes grises quittent le petit bois et avancent vers la maison d’Odran. <Pnj slug="bandit-captain-ronvek">Ronvek</Pnj>, leur chef, a été chassé de la Légion, l’armée de l’Empire, pour avoir vendu le grain de son fort. Il a inventé les draugr pour que les habitants restent enfermés et que personne ne soit blessé. Mais Skerr, un de ses hommes, a étranglé les Orsel, et Ronvek a maintenant aussi peur de lui que le hameau.
        </p>
        <p>Les personnages cachés près du champ les entendent chuchoter.</p>
        <p>« Cette nuit, on ne touche à personne. Skerr, tu m’écoutes ? »</p>
        <p>« Je vous écoute, chef. »</p>
        <p>« Tu m’écoutais aussi, l’autre fois. »</p>
        <Choix
          options={[
            {
              quoi: 'Tendre une embuscade',
              test: 'Furtivité DD 12, en groupe',
              suite: 'La première attaque de chacun inflige 1d6 dégâts de plus. Un piège, ou le coffret posé en appât, donne +2 au jet. Ronvek sonne la retraite au deuxième pillard à terre, et il se rend si on lui barre la route.',
              rate: 'un pillard repère le groupe. Le combat s’engage sans les dégâts supplémentaires.'
            },
            {
              quoi: 'Interpeller Ronvek',
              test: 'Discours DD 13',
              suite: 'Il lève la main et ses hommes s’arrêtent. Le groupe a +2 s’il accuse Skerr par son nom.',
              rate: 'Skerr se jette sur le personnage le plus proche, et le combat commence.'
            },
            {
              quoi: 'Les laisser faire et les suivre',
              test: 'Furtivité DD 12',
              suite: 'Mettez d’abord Odran et sa famille à l’abri chez Mira, et dites aux joueurs que c’est nécessaire. Un seul personnage lance le dé. Les pillards emportent le coffret vers la montagne : jouez « Suivre les pillards jusqu’à la borne ».',
              rate: 'à mi-chemin, ils se retournent. Le groupe doit se battre ou négocier.'
            }
          ]}
        />
        <Autrement titre="Si le groupe perd le combat">
          <p>
            Ronvek empêche ses hommes d’achever les blessés et repart avec le coffret. Mira recoud tout le monde sur sa table de cuisine. Au matin, des empreintes toutes fraîches conduisent à la borne.
          </p>
        </Autrement>

        <BookHeading>Que faire de Ronvek et de Skerr</BookHeading>
        <p>
          Si Ronvek s’est rendu ou s’il négocie, il s’essuie le visage d’un revers de manche. Sous la cendre, c’est un homme de cinquante ans, épuisé, qui regarde Skerr et plus du tout les personnages.
        </p>
        <p>« J’avais dit qu’on ne touchait à personne. »</p>
        <p>
          « Elle était réveillée. Elle allait crier et tout le hameau serait sorti. Vous étiez dehors, chef. Vous m’avez demandé si c’était réglé, et j’ai dit oui. »
        </p>
        <p>
          Si les joueurs demandent à Ronvek pourquoi il l’a gardé, il répond sans baisser la voix. « Parce que je dors à côté de lui. » Il leur propose un marché : ils gardent Skerr, et lui s’en va.
        </p>
        <Choix
          options={[
            {
              quoi: 'Accepter le marché',
              suite: 'Il livre Skerr et le billet de son employeur, puis il disparaît avec ses trois autres hommes. Sans le coffret, il n’ose plus se présenter à la borne, et il quitte la région.'
            },
            {
              quoi: 'Vouloir les arrêter tous',
              suite: 'La garde le pendrait à côté de Skerr, et il le sait. Il préfère se battre.'
            }
          ]}
        />
        <p>
          Les habitants attachent Skerr au puits. Une moitié du hameau réclame une corde, l’autre veut le livrer à la garde, et on commence à se bousculer. Mira demande au groupe de trancher devant tout le monde. « Si c’est moi, je le pends. Et après, il faut que je vive ici avec ceux qui ne voulaient pas. » Tous se plieront à la réponse des personnages.
        </p>

        <BookHeading>Suivre les pillards jusqu’à la borne</BookHeading>
        <p>
          Après une heure de marche dans le noir, les pillards s’arrêtent devant une pierre dressée au bord d’un chemin. Un homme en gris sort de derrière. C’est un messager de Vaelor, le jeune espion du Thalmor lancé aux trousses des personnages. Il compte les rouages un par un et paie Ronvek.
        </p>
        <p>
          « Il ne manque plus que la tablette du vaisseau. Celle-là, elle est au fond du grand puits. »
        </p>
        <p>« Un vaisseau ? demande Ronvek. Ici ? »</p>
        <p>
          L’homme en gris referme le coffret et reprend seul la route de la ville. Les personnages viennent de trouver la borne sept, sans un coup d’épée. Ils peuvent aussi récupérer le coffret, avec sa tige d’airain, s’ils osent arrêter le messager.
        </p>
        <Autrement titre="Si le groupe attaque l’homme en gris">
          <p>
            C’est un soldat du Thalmor en civil, et les cinq pillards l’aident s’ils sont encore là. Le groupe reprend le coffret. Vaelor, lui, ne voit pas revenir son messager, et l’Attention, qui mesure à quel point le Thalmor recherche le groupe, monte de 1.
          </p>
        </Autrement>

        <BookHeading>L’enterrement des Orsel</BookHeading>
        <p>
          À l’aube, il suffit de remonter les traces des pillards pour arriver à la pierre aux chèvres. Sous la mousse, un sept est gravé. Il n’y a plus de caisses à voler : le chariot du Thalmor est passé la veille, et il ne reste que de la laine d’emballage et des marques de roues. L’homme en gris a attendu le coffret jusqu’à la fin de la nuit, puis il est parti. Si Ronvek a parlé assez tôt pour qu’on aille l’y surprendre, servez-vous de l’encadré ci-dessus.
        </p>
        <p>
          Ronvek, vivant ou mort, avait sur lui le billet de son employeur. Le cachet représente trois plumes autour d’un œil, comme sur le dossier, les papiers volés au Thalmor qui valent aux personnages d’être pourchassés. Un trait relie la borne à un « grand puits » par le chemin des mines. Au dos, Ronvek a griffonné : « Tablette. Vaisseau éthernautique. »
        </p>
        <p>
          Au hameau, les volets sont ouverts et le prêtre d’Arkay est enfin monté. Odran a tenu à creuser la tombe lui-même. Mira remercie le groupe, puis elle demande : « Pourquoi eux ? Ils n’avaient rien, chez eux. » Derrière elle, la pelle s’arrête.
        </p>
        <p>Si les joueurs connaissent la vérité, taisez-vous et laissez-les se regarder.</p>
        <Choix
          options={[
            {
              quoi: 'Garder le secret d’Odran',
              suite: 'Mira hoche la tête et rejoint les autres. Odran se remet à creuser, et il ne lèvera plus les yeux de la journée.'
            },
            {
              quoi: 'Dire la vérité à Mira',
              suite: 'Autour d’Odran, les voisins reculent. Il doit quitter le hameau avant le soir avec les siens, et il demande au groupe une escorte jusqu’en ville. Le contact lui trouvera une place dans une écurie.'
            }
          ]}
        />
        <RuleBox title="Un bol de trop" label="Quelque chose cloche">
          <p>
            Après l’enterrement, Mira sert à manger à tout le monde. Quand chacun est assis, elle reste debout avec un bol dans la main et elle recompte les gens autour de la table.
          </p>
          <p>
            « C’est drôle, dit-elle. J’ai sorti celui de mon fils. » Elle fronce les sourcils. « Je n’ai pas eu de fils. » Le bol est petit, avec un poisson bleu peint au fond, et le bord est usé d’avoir beaucoup servi. Elle le range tout en haut du buffet, derrière les autres. Si on lui en reparle, elle demande quel bol.
          </p>
          <p>
            <strong>Pour vous seul :</strong> dans une autre histoire du monde, Mira a un fils, et cette histoire vient de traverser la nôtre. Les joueurs le comprendront au scénario 10. Il n’y a rien d’autre à découvrir ici.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="Le voleur de l’auberge">
        <p>
          <Pnj slug="innkeeper-bren-kastor">Bren Kastor</Pnj> a mis toute sa solde d’ancien soldat dans la Lanterne sourde, et il la regarde se vider. Il promet cinquante septims, une chambre et les repas à qui démasquera le voleur. Il refuse que la garde s’en mêle, et il a une autre condition, qu’il énonce en essuyant une table déjà propre.
        </p>
        <p>
          « Quand vous saurez qui c’est, vous me le dites à moi d’abord. J’ai mes habitués. Il y en a que je nourris depuis des années. » Il essuie encore. « Prenez du ragoût, il est bon, ce soir. »
        </p>
        <RuleBox title="La voleuse mange la soupe de Bren" label="Pour le MJ">
          <p>
            <Pnj slug="thief-kesta-rook">Kesta Rook</Pnj>, vingt-deux ans, dort dans un réduit secret sous l’escalier. Sa broche magique efface son visage des mémoires dès qu’on tourne la tête. Tous les soirs, Bren garde une soupe pour une jeune fille timide, et il serait incapable de la décrire.
          </p>
          <p>
            Elle cherche dans les bagages les trois feuilles du dossier. Les bourses qu’elle vole font croire à un voleur ordinaire. Les sacs du groupe sont les prochains.
          </p>
        </RuleBox>
        <RuleBox title="L’Attention du Thalmor" label="Règle">
          <p>
            L’Attention va de 0 à 6 et mesure à quel point le Thalmor recherche le groupe. Elle garde sa valeur de la fin du scénario 4.
          </p>
          <p>
            En ville, un jet raté l’augmente de 1. S’il manquait moins de 5 points, le personnage réussit quand même, mais on l’a remarqué. Hors de la ville, les jets ratés ne comptent pas.
          </p>
          <p>
            À 6, trois soldats attaquent la nuit suivante, comme dans « La nuit avant le départ », puis l’Attention retombe à 3.
          </p>
        </RuleBox>

        <BookHeading>Une soirée dans la salle</BookHeading>
        <p>
          Ce soir-là, il reste une dizaine de clients, et tous mangent un pied posé sur leur sac. Une marchande de rubans a noué le sien à sa cheville. Bren sert, compte les tables vides et rapporte un verre de vin à la petite table du fond, contre la porte de derrière, sous l’escalier des chambres. Personne n’a l’air d’y être assis.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="auberge" />
        <p>
          Laissez les joueurs passer de table en table. Pip, le garçon de courses, treize ans, leur présente les victimes : que des nouveaux venus, au courrier décacheté. Trois d’entre elles ont croisé le voleur. La première décrit un grand barbu, la deuxième une vieille dame. La dernière commence sa phrase et s’aperçoit qu’elle ne sait plus.
        </p>
        <Choix
          options={[
            {
              quoi: 'Observer la salle',
              test: 'Perception DD 13',
              suite: 'Les clients contournent tous la petite table sans la regarder. Une jeune femme en capuche y boit sa soupe.',
              rate: 'le personnage la remarque quand elle a déjà la main dans un sac. Le groupe s’est fait voler un objet ou une feuille du dossier.'
            },
            {
              quoi: 'Examiner la porte de derrière',
              test: 'Perception ou Crochetage DD 12',
              suite: 'Un loquet dissimulé dans le cadre fait pivoter un panneau. Le réduit contient une couverture trop courte et un bol à soupe. Kesta reviendra s’y coucher, et le groupe n’a qu’à l’attendre, sans autre jet.',
              rate: 'des empreintes mouillées s’arrêtent net devant un mur de bois, et le groupe n’en tire rien.'
            },
            {
              quoi: 'Tendre un piège au voleur',
              prix: 'Attention +1',
              suite: 'Une lettre dépasse d’un sac, et on prononce un peu fort le nom d’Ammar, le voleur du dossier. Kesta approche, ce qui donne +2 pour l’apercevoir en observant la salle. Un client bavard répétera ce nom en ville.'
            }
          ]}
        />
        <p>
          La liste de paiements du scénario 4, si le groupe l’a lue, porte les dates de trois vols. Elle donne +2 à tous les jets de l’enquête.
        </p>
        <Autrement titre="Si personne ne trouve la voleuse">
          <p>
            Une lame de plancher craque en pleine nuit dans la chambre du groupe. Un personnage ouvre les yeux : Kesta est debout au pied de son lit, une botte à la main.
          </p>
        </Autrement>

        <BookHeading>Kesta raconte tout</BookHeading>
        <p>
          Kesta cherche une issue des yeux. Une main tendue vers elle, et elle file par les toits : il faut un jet d’Athlétisme DD 14 pour la rattraper. Si on lui parle doucement et qu’on dégage la porte, elle reste.
        </p>
        <p>
          « Je sais rien, moi. J’ai rien pris. Enfin si, mais je l’ai plus. » Elle s’assoit sur une marche. « Il le sait, Bren, que c’est moi ? Parce qu’il me met du pain avec la soupe, maintenant. Je lui ai jamais demandé de pain. Vous allez lui dire quoi ? »
        </p>
        <p>
          Laissez les joueurs répondre. Quand ils lui demandent pourquoi elle vole, les mots se bousculent.
        </p>
        <p>
          « Mon père devait de l’argent. Il est mort, et un Haut-Elfe a racheté la dette. Syllandil, il s’appelle. Il est très gentil, il me demande toujours si j’ai mangé. Quand je lui rapporte quelque chose, il raye une ligne dans son carnet. J’ai regardé, une fois. Il en rajoute en bas. »
        </p>
        <p>
          Syllandil est l’inquisiteur aux cheveux blancs qui présidait la réunion du scénario 4. Demandez aux joueurs si leurs personnages le reconnaissent et ce qu’ils en disent devant elle. S’ils veulent savoir ce qu’il cherche, elle les dévisage l’un après l’autre.
        </p>
        <p>
          « Des gens qui ont lu un dossier. C’est vous, non ? J’étais sous l’escalier, l’autre matin, quand on vous a donné les lettres. Je lui ai rien dit. Le jour où il vous trouve, il a plus besoin de moi. »
        </p>
        <p>
          Elle leur rend leurs affaires, avec une page dérobée à Syllandil qu’elle gardait pour se défendre. C’est la liste des objets convoités par le Thalmor, et une ligne y est entourée : « Tablette, dite du vaisseau éthernautique. Grand puits, au nord de la borne sept, par le vieux chemin des mines. » Le nom de ce chemin suffira au contact pour situer la borne.
        </p>
        <Autrement titre="Si Kesta s’est enfuie">
          <p>
            Au matin, Bren découvre le réduit ouvert. La page et les affaires volées au groupe sont restées sous la couverture. Kesta fuit Syllandil autant que les personnages et ne parlera à personne. Les vols cessent sans que Bren sache pourquoi, et il ne verse que vingt-cinq septims.
          </p>
        </Autrement>

        <BookHeading>Que faire de Kesta</BookHeading>
        <p>
          Kesta veut disparaître, mais elle n’a ni argent ni refuge. Si le groupe lui propose de mentir à Syllandil, elle pâlit. « S’il comprend, il va pas crier. Il va me demander si j’ai mangé, et il fermera la porte. » Que les joueurs décident en sachant ce qu’elle risque.
        </p>
        <Choix
          options={[
            {
              quoi: 'La cacher',
              prix: 'Attention +1',
              suite: (
                <>
                  <Pnj slug="healer-maren-dusk">Maren Dusk</Pnj>, la guérisseuse du quartier, l’accueille gratuitement dans son dispensaire. Elle y est en sécurité, sa broche au col, et elle promet un service au groupe. Syllandil, privé de son espionne, lance des recherches.
                </>
              )
            },
            {
              quoi: 'La convaincre de mentir à Syllandil',
              test: 'Discours DD 13',
              suite: 'Elle garde son réduit, renonce au vol et invente pour Syllandil des voyageurs imaginaires. L’Attention baisse de 2, ou de 1 s’il manquait de 1 à 4 points. Le danger est désormais pour elle.',
              rate: 'la peur l’emporte et elle s’enfuit. Exceptionnellement, l’Attention ne bouge pas.'
            },
            {
              quoi: 'La livrer à la garde',
              prix: 'Attention +2',
              suite: 'Depuis sa cellule, elle raconte tout ce qu’elle sait des personnages. Bren, furieux d’avoir eu des soldats chez lui, les paie vingt-cinq septims et les met dehors.'
            }
          ]}
        />
        <p>
          Si elle est cachée ou si elle ment à Syllandil, Bren compte les cinquante septims et demande le nom du voleur. Quand on le lui donne, il remue longuement sa marmite. « Elle aurait pu m’en parler, de cette dette. » Puis il remplit un bol, coupe du pain et demande où il faut le porter.
        </p>
        <Autrement titre="Si Maren cache déjà quelqu’un">
          <p>
            Maren n’a qu’un lit. S’il est pris par Sera Linne, l’apprentie sauvée au scénario 4, la libraire Nahla installe Kesta dans son arrière-boutique contre vingt septims.
          </p>
        </Autrement>
      </BookSection>

      <BookSection title="Les bergers qui bloquent la route">
        <p>
          <Pnj slug="caravan-master-razzir">Ra’zzir</Pnj> attend dans la cour de l’auberge, en veste brodée, couvert de poussière. Le groupe l’a connu à Puits-Maigre, où il cherchait sa mule, et si vous jouez à Sentinelle, il a voyagé avec lui jusqu’ici. À Haltevoie, c’est un nouveau client qui l’amène. Il s’inquiète du sommeil de chacun et du déjeuner, puis il parle d’argent.
        </p>
        <p>
          « Trente septims ce matin et trente de l’autre côté. Ra’zzir trouve ça honnête. À Puits-Maigre, il a vu un avis de recherche avec des visages dessus, et il n’en a parlé à personne. Alors vous, mes amis, vous ne demanderez pas à Ra’zzir pourquoi il est pressé. »
        </p>
        <p>
          Un client l’a grassement payé pour livrer une caisse dans la montagne sans l’ouvrir. Elle voyage dans le troisième chariot, sous des sacs de poivre, et elle appartient au Thalmor.
        </p>
        <Autrement titre="Si Ra’zzir est mort ou fâché avec le groupe">
          <p>
            Sa nièce Zahrasha a écrit la lettre et mène les chariots. Elle propose le même marché et le remplace dans toute cette affaire.
          </p>
        </Autrement>

        <BookHeading>La caisse cachée sous le poivre</BookHeading>
        <p>
          La montée prend une matinée, au pas des mules. La roue du deuxième chariot grince à chaque tour. À la dernière halte, un cahot fait glisser les sacs du troisième, et une odeur d’huile se mêle à celle du poivre. Demandez aux joueurs qui va voir.
        </p>
        <p>
          Une caisse est scellée du cachet du Thalmor, trois plumes autour d’un œil. Elle est pleine de pièces dwemers emballées dans de la laine. Sous le couvercle, une étiquette est clouée : « À déposer borne sept, vieux chemin des mines, après le col. À compléter par la tablette du vaisseau éthernautique, au grand puits. Puis Alinor. »
        </p>
        <p>
          « Ra’zzir a senti l’huile, oui. On le payait bien pour ne pas regarder, alors il n’a pas regardé. » Si on lui reproche son silence, il a l’air sincèrement surpris. « Vous auriez demandé plus cher. »
        </p>
        <p>
          Les personnages savent maintenant où est la borne, juste après le col. Il leur reste à franchir les bergers avec cette caisse sur les bras.
        </p>
        <Choix
          titre="Pendant la halte"
          options={[
            {
              quoi: 'Examiner les pièces dwemers',
              test: 'Savoir (Dwemers) DD 13',
              suite: 'Des genoux et des coudes. Assemblés, ils formeraient un homme de métal haut comme une tour.',
              rate: 'une pièce se met à bourdonner et les mules s’affolent. On l’entend jusqu’au col, et la meneuse des bergers ira droit au troisième chariot.'
            }
          ]}
        />

        <BookHeading>Un tas de rochers en travers de la route</BookHeading>
        <ALire>
          <p>
            La route tourne une dernière fois entre deux pentes raides et bute sur un éboulis plus haut qu’un homme. La pierre porte des coups de pioche tout frais. Derrière vous, les cochers serrent les freins en jurant.
          </p>
          <p>
            « Pas plus loin ! » La voix est enrouée. Sur la pente de droite, cinq personnes sont blotties sous des couvertures autour d’un feu éteint. Une femme se lève, un arc à la main, les lèvres gercées par le froid. « Dites à votre marchand de descendre. Et vous, montrez-moi vos visages. »
          </p>
        </ALire>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="col" />
        <p>
          La meneuse des bergers veut savoir où sont les trois hommes de son village. Des étrangers bien habillés les ont engagés comme guides pour l’Airain creux, et depuis, plus rien. Elle a fait tomber la moitié d’un talus sur la route et elle attend que ces étrangers repassent. Elle s’appelle Ysolde près de Haltevoie, dans la bruyère et le brouillard, et Hajar près de Sentinelle, où le vent sec porte les voix très loin.
        </p>
        <p>Elle interpelle Ra’zzir sans quitter sa pente. « Vous êtes avec ceux qui ont emmené les nôtres ? »</p>
        <p>« Ra’zzir n’est avec personne. Ra’zzir transporte du poivre. »</p>
        <p>« Eux, c’était du safran. Ouvrez les chariots. »</p>
        <p>
          Ra’zzir supplie les personnages du regard. Le cachet de la caisse figurait aussi sur les papiers des étrangers, et si la meneuse le découvre toute seule, elle prendra le groupe pour leurs complices. Demandez aux joueurs ce qu’ils répondent.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner la caisse à la meneuse',
              prix: 'Attention +1',
              suite: 'Elle dégage la route et guide en personne le groupe jusqu’à la borne. Le Thalmor cherchera qui lui a pris sa caisse. Ra’zzir a perdu un gros client, et il garde les trente derniers septims.'
            },
            {
              quoi: 'Promettre de chercher ses trois hommes',
              test: 'Discours DD 13',
              suite: 'Elle garde la caisse en gage jusqu’à leur retour et laisse passer les chariots. Ra’zzir paie tout. S’il manquait de 1 à 4 points, elle accepte aussi, mais le groupe déblaie les rochers seul et y passe la nuit.',
              rate: 'elle confisque le troisième chariot avec son chargement. À l’arrivée, Ra’zzir ne verse que quinze septims.'
            },
            {
              quoi: 'Faire demi-tour et passer par le sentier',
              test: 'Survie DD 12, en groupe',
              suite: 'La meneuse veut seulement que personne ne passe, et des chariots qui redescendent lui conviennent. Le groupe revient de nuit : jouez « Passer par le sentier des chèvres ».'
            },
            {
              quoi: 'Passer de force',
              suite: 'Cinq arcs tirent depuis de gros blocs, dix mètres plus haut. Il faut un tour d’escalade pour arriver au corps à corps. Au premier mort, d’un côté ou de l’autre, les bergers cessent le combat.'
            }
          ]}
        />
        <p>
          Si le groupe parle de l’Airain creux, la meneuse baisse son arc. « Alors vous descendrez, vous. Moi, je suis allée jusqu’au bord du puits. J’ai appelé, et je suis rentrée. » Elle range sa flèche. « Revenez me dire ce qu’ils sont devenus. Même s’ils sont morts. J’ai trois mères qui me le demandent tous les matins. » Notez la promesse si les joueurs la font.
        </p>

        <BookHeading>Passer par le sentier des chèvres</BookHeading>
        <p>
          Le sentier quitte la route à gauche, sous les rochers, et longe un ravin. Il faut y pousser les chariots à la main, sans lumière, pendant que les bergers toussent juste au-dessus. Faites lancer le jet de groupe à ce moment-là. S’il est raté, la roue grinçante cède et le deuxième chariot bascule dans le vide. Le groupe passe, mais Ra’zzir réduit son dernier paiement à quinze septims.
        </p>
        <p>
          À la borne, un homme en gris réceptionne la caisse et prend les personnages pour de simples gardes du corps. L’Attention baisse de 1, et les pièces dwemers partiront pour Alinor. S’ils préfèrent lui reprendre la caisse, c’est un soldat du Thalmor en civil. L’Attention monte alors de 1 au lieu de baisser, et Ra’zzir ne paie plus rien.
        </p>
        <Autrement titre="Si un berger meurt">
          <p>
            Ses compagnons l’emportent sans un mot et laissent la route libre. La caisse est livrée comme par le sentier. Aux scénarios 6 et 7, les gens du col refuseront toute aide au groupe.
          </p>
        </Autrement>
        <Autrement titre="Si les bergers gagnent le combat">
          <p>
            La meneuse confisque la caisse, fait panser les blessés et leur montre le chemin du retour. Si les personnages n’avaient pas lu l’étiquette, Ra’zzir l’a arrachée à temps et la leur donne. Il garde ses trente derniers septims.
          </p>
        </Autrement>
        <Autrement titre="Si personne n’a ouvert la caisse">
          <p>
            En quittant le groupe, Ra’zzir lui glisse l’étiquette, qui indique la borne. Il ne veut surtout pas qu’on la trouve dans ses poches.
          </p>
        </Autrement>
      </BookSection>

      <Adversaires
        liste={[
          { nom: 'Ronvek', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Le chef des pillards du hameau. Il se rend si on lui coupe la route.' },
          { nom: 'Pillard', nombre: '4, dont Skerr', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Au hameau. Fuit à la moitié de sa Santé, sauf Skerr qui se bat jusqu’au bout.' },
          { nom: 'Berger du col', nombre: '4', sante: 8, garde: 11, attaque: 11, degats: '1d6', note: 'Tire caché derrière un rocher, plus haut que la route.' },
          { nom: 'La meneuse des bergers', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Se bat à l’arc, au même endroit.' },
          { nom: 'Soldat du Thalmor en civil', nombre: '3', sante: 12, garde: 12, attaque: 13, degats: '1d8', note: 'Trois à l’auberge si l’Attention arrive à 6, et ils s’en vont dès qu’ils ont les papiers. L’homme en gris de la borne a les mêmes chiffres, mais il est seul.' }
        ]}
      />

      <BookSection title="La dernière soirée en ville">
        <p>
          Les personnages savent où est la borne. Leur contact les attend à la Lanterne sourde pour préparer le départ, ou chez la libraire Nahla si Bren les a mis dehors.
        </p>
        <Autrement titre="Si le groupe part à la ruine sans repasser par la ville">
          <p>
            Depuis le hameau ou le col, la borne est toute proche. Rappelez aux joueurs que le contact leur prépare du matériel. S’ils filent quand même, ils regagnent 1 point d’Avance et vous sautez cette soirée, avec son cadeau et la visite de Riven.
          </p>
          <p>
            Mira ou la meneuse leur présente Yara, la guide, et prévient le contact. Yara connaît l’entrée par le puits, car la grande porte est condamnée. Le sens de « vaisseau éthernautique » attendra le fond de la ruine. Si Salim gardait le dossier, il le rapportera à la fin du scénario 7.
          </p>
        </Autrement>

        <BookHeading>Ceux à qui le groupe a dit non</BookHeading>
        <p>
          Avant l’arrivée du contact, faites entrer une personne pour chaque affaire refusée. Elle ne réclame rien, et les joueurs peuvent lui parler, lui offrir à manger ou de l’argent. Il est trop tard pour reprendre l’affaire.
        </p>
        <ul>
          <li>
            <strong>Le hameau.</strong> Mira a marché toute la journée pour vendre la vaisselle des Orsel et payer leur enterrement. Les pillards ont trouvé le coffret et cassé le bras d’Odran, qui voulait les retenir. Ils ne reviendront plus. « C’était chez lui, depuis le début. Il me l’a dit hier. Je ne sais pas encore si je lui parle. »
          </li>
          <li>
            <strong>L’auberge.</strong> Bren pose un bol de soupe et du pain sur la petite table du fond, puis il les reprend, froids. La jeune fille timide n’est pas venue. Syllandil a envoyé Kesta dans une autre auberge, et les vols ont cessé ici. « Elle vous a parlé, à vous ? Elle mangeait bien, pourtant. »
          </li>
          <li>
            <strong>Le col.</strong> Ra’zzir est passé par le sentier, de nuit, et il a perdu un chariot dans le ravin. Il a livré sa caisse. Il commande à boire pour tout le monde, très aimable. « Les bergers sont encore là-haut. Ils n’ont plus de bois. Ra’zzir leur en a laissé un peu, et il ne sait pas pourquoi il vous le raconte. »
          </li>
        </ul>

        <BookHeading>Le contact connaît ce mot</BookHeading>
        <ALire>
          <p>
            Les derniers clients sont montés se coucher. Sous la lanterne de fer, une grande carte a remplacé les lettres, couverte de traits de crayon, avec une tache de thé en pleine mer. Votre contact y suit du doigt un chemin presque effacé et pose un petit caillou au pied des montagnes.
          </p>
          <p>
            « Votre borne est là, à moins d’une journée d’ici. J’ai retourné toutes les archives de la ville, et les gens y attachent leurs chèvres. » Il pousse la lampe vers vous. « Montrez-moi ce que vous avez trouvé d’autre. »
          </p>
        </ALire>
        <p>
          Laissez les joueurs sortir la page de Kesta, le billet de Ronvek ou l’étiquette de la caisse, et lire eux-mêmes les mots « vaisseau éthernautique ». S’ils n’ont rien rapporté, le contact les a trouvés dans la marge d’une vieille carte. Il relit la ligne deux fois avant de lever la tête.
        </p>
        <p>
          « C’est un navire volant. Il traverse le Vide, le grand noir entre notre monde et les autres. »
        </p>
        <p>
          Attendez les questions des joueurs, et répondez-leur avec ce qu’il sait.
        </p>
        <ul>
          <li><strong>Ça existe vraiment ?</strong> « L’Empire en a eu, autrefois. Ils coûtaient si cher en magie qu’il y a renoncé. »</li>
          <li><strong>Que veut en faire le Thalmor ?</strong> « Je n’en sais rien. Mais il a déjà fait tuer des gens pour cette tablette, et j’aimerais autant que vous arriviez les premiers. »</li>
          <li><strong>Comment y va-t-on ?</strong> « Deux jours de marche, par la borne puis le chemin des mines, plein nord. La grande porte est condamnée, il faudra descendre par le puits. Je vous ai trouvé une guide, Yara. Ne vous attendez pas à de la conversation. »</li>
          <li><strong>Et les pièces de la caisse de Ra’zzir ?</strong> « Des genoux et des coudes, sur un navire ? Non. Ça irait mieux avec leur grand chantier, près d’Alinor. » Il a vu juste, le Thalmor y reconstruit un géant de métal, mais n’en dites pas plus.</li>
        </ul>

        <BookHeading>Le cadeau du contact</BookHeading>
        <p>
          <strong>À Haltevoie,</strong> Celinne leur tend une notice dwemer, traduite pendant ses nuits blanches. Elle donne +2 à un seul jet de Savoir dans la ruine. « S’il y a des inscriptions sur les murs, recopiez-les, même les petites. Surtout les petites. » Elle rougit. « Et revenez, bien sûr. J’aurais dû commencer par là. »
        </p>
        <p>
          <strong>À Sentinelle,</strong> deux mules chargées de cordes et de vivres attendent dans la cour de Salim, et le voyage se fera sans aucun jet. Si Salim gardait le dossier, il l’a glissé sous un sac de dattes. « Mangez les dattes en premier, elles supportent mal la montagne. Moi aussi, mes amis, sinon je venais. »
        </p>
        <Autrement titre="Si Nahla remplace le contact">
          <p>
            Nahla prête son relevé de mines annoté, qui vaut lui aussi +2 à un seul jet de Savoir dans la ruine. Si Salim avait enfoui le dossier dans une cargaison de sel, elle l’a repris avant la fouille du Thalmor et le rend au groupe.
          </p>
        </Autrement>

        <BookHeading>Riven Sloane vient réclamer son dû</BookHeading>
        <p>
          Le faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj> a fabriqué un faux avis de recherche pour le groupe au scénario 3. S’il attend toujours un service en échange, il tire une chaise et s’installe à la table. Sinon, passez cette scène.
        </p>
        <p>
          « Vous me devez un service. Je ne veux pas d’argent, je veux un nom. L’hiver dernier, j’ai livré des caisses marquées de trois plumes, et mon associé en a ouvert une. On l’a tué pour ça. » Il lisse un pli de la nappe. « Tobin, c’était… enfin, il travaillait avec moi. Lequel de ces gens-là paie les autres ? »
        </p>
        <p>
          C’est Syllandil. Si on demande à Riven ce qu’il fera de ce nom, il répond qu’il l’a promis à la femme de Tobin, et que pour la suite, il n’en sait rien encore. Il flaire tout de suite un faux nom, et vous traitez alors ce mensonge comme un refus.
        </p>
        <Choix
          options={[
            {
              quoi: 'Donner le nom de Syllandil',
              prix: 'Attention +1',
              suite: 'La dette est payée. Riven interroge la moitié de la ville sans aucune prudence, et le Thalmor se demande qui l’a renseigné.'
            },
            {
              quoi: 'Refuser',
              prix: 'Avance -1',
              suite: 'Il obtient le nom d’un homme de l’espion Vaelor, contre l’heure de départ du groupe. Les mercenaires avancent le leur. La dette est éteinte malgré tout.'
            }
          ]}
        />
        <p>
          S’rifa, la contrebandière évadée avec eux au scénario 1, patientera jusqu’au scénario 8 pour réclamer le sien.
        </p>

        <BookHeading>Kesta rend service</BookHeading>
        <p>
          Si le groupe a caché Kesta, un joueur tend la main vers le pain et la découvre debout contre la table. Elle vient de voler sur le bureau de Syllandil le portrait qu’il a dressé de chaque personnage pour ses soldats. Laissez les joueurs demander ce qu’il a écrit sur eux, et inventez une ligne pour chacun. « Pour toi, il a mis “l’air fatigué”. C’est vrai, remarque. » L’Attention baisse de 1.
        </p>

        <BookHeading>La nuit avant le départ</BookHeading>
        <p>Le groupe monte se coucher. La suite dépend de l’Attention.</p>
        <p>
          <strong>À 2 ou moins,</strong> Pip vient dire au revoir et refuse la pièce qu’on lui tend. « On m’a déjà payé. Un monsieur voulait savoir par quelle porte vous partiez. J’ai dit celle du nord. Alors sortez par le sud et faites le tour. » Personne ne voit le groupe quitter la ville.
        </p>
        <p>
          <strong>De 3 à 5,</strong> un homme déjà croisé le matin attend sous la fenêtre. Il lève les yeux, s’éloigne sans se presser et va décrire les personnages à Vaelor. Au scénario 7, le capitaine des mercenaires les reconnaîtra au premier coup d’œil.
        </p>
        <p>
          <strong>À 6,</strong> trois soldats du Thalmor en civil défoncent la porte de la chambre en pleine nuit. Ils viennent chercher les feuilles du dossier ou, s’ils les ont déjà, la copie de la carte. Chez Nahla, l’attaque a lieu dans l’arrière-boutique.
        </p>
        <Plan id="act-ii/quiet-work-and-sharp-teeth" cle="chambre" />
        <p>
          Si Celinne avait un double du dossier, une autre patrouille le saisit chez elle à la même heure.
        </p>
        <Choix
          titre="Comment finit l’attaque"
          options={[
            {
              quoi: 'Le groupe repousse les soldats',
              suite: 'Les papiers sont saufs, et il vaut mieux partir avant l’aube.'
            },
            {
              quoi: 'Le groupe perd le combat',
              prix: 'Avance -1',
              suite: 'Les papiers sont perdus. Le jour du départ était noté dans une marge, et Vaelor presse ses hommes. Si le groupe n’avait aucun papier, un personnage est emmené, interrogé par Syllandil, puis relâché le lendemain avec un espion sur les talons.'
            }
          ]}
        />
        <Autrement titre="Si l’Attention arrive à 6 avant la dernière soirée">
          <p>
            L’attaque a lieu la nuit même. Une défaite ne coûte alors aucun point d’Avance, car la date du départ n’est encore notée nulle part. Le contact redessine la carte de mémoire si on l’a volée.
          </p>
        </Autrement>

        <BookHeading>Le départ</BookHeading>
        <ALire>
          <p>
            Il fait encore nuit et les rues sont vides. Derrière les remparts, une petite femme sèche vous attend, une corde bleue en travers de l’épaule. Sur votre gauche, Masser, la grande lune rouge, touche presque l’horizon. Devant vous, la montagne est toute noire.
          </p>
          <p>
            La femme vous compte du bout du doigt. Puis elle baisse les yeux vers vos pieds et elle y reste un long moment. « Vous n’avez que ça, comme chaussures ? »
          </p>
        </ALire>
        <p>
          Laissez les joueurs répondre à <Pnj slug="guide-yara-stonepath">Yara Stonepath</Pnj>, leur guide. Elle se met en marche sans vérifier qu’on la suit, et la séance s’arrête là. Le scénario 6 reprend le soir, autour d’un feu de camp.
        </p>
      </BookSection>

      <BookSection title="Ce qu’il faut noter pour la suite">
        <p>
          Chaque personnage gagne +1 dans une compétence utilisée pendant ce chapitre.
        </p>
        <p>
          Notez aussi l’Avance finale, sans descendre sous 0, puis cochez ce qui s’est passé à votre table.
        </p>
        <Bilan
          lignes={[
            { fait: 'Il reste au moins 2 points d’Avance.', change: 'Trois mercenaires guetteront la sortie de la ruine.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il reste 1 point d’Avance.', change: 'Les mercenaires seront quatre.', quand: 'Scénarios 6 et 7' },
            { fait: 'Il ne reste plus d’Avance.', change: 'Les mercenaires seront cinq, et leurs éclaireurs épieront la descente dans le puits.', quand: 'Scénarios 6 et 7' },
            { fait: 'L’Attention est à 3 ou plus au départ.', change: 'Le capitaine des mercenaires reconnaîtra les personnages.', quand: 'Scénario 7' },
            { fait: 'Odran a donné son coffret.', change: 'La tige d’airain vaut +2 à un seul jet sur un mécanisme.', quand: 'Scénario 6' },
            { fait: 'Mira sait pourquoi les Orsel sont morts.', change: 'Si le groupe le lui a dit, Odran vit en ville avec les siens et travaille dans une écurie.' },
            { fait: 'Le groupe a débarrassé le hameau des pillards.', change: 'La moisson est sauvée. La légate Serena, générale de l’Empire, en entendra parler et écoutera mieux le groupe.', quand: 'Scénario 8' },
            { fait: 'Kesta est cachée, ou elle ment à Syllandil.', change: 'L’espionne Silene Noct, encore inconnue du groupe, lui fera plus facilement confiance.', quand: 'Scénario 8' },
            { fait: 'Aucun berger n’est mort au col.', change: 'Un berger viendra aux nouvelles à la sortie de la ruine, promesse ou non. Si on lui dit la vérité, les siens aideront le groupe contre les mercenaires.', quand: 'Scénarios 6 et 7' },
            { fait: 'Un berger est mort à cause du groupe.', change: 'Aucun berger ne viendra aux nouvelles. Si le groupe s’enfuit par l’éboulis près de la ruine, il recevra des pierres.', quand: 'Scénarios 6 et 7' },
            { fait: 'Le groupe a laissé partir la caisse de Ra’zzir ou le coffret d’Odran.', change: 'Vedran Relas, l’envoyé de Morrowind, a vu passer cette livraison et lui demandera des comptes. Une affaire refusée ne compte pas.', quand: 'Scénario 8' },
            { fait: 'Le groupe a reçu le cadeau du contact ou de Nahla.', change: 'La notice et le relevé valent +2 à un seul jet de Savoir. Les mules de Salim évitent tout jet pendant le voyage.', quand: 'Scénario 6' },
            { fait: 'Les soldats du Thalmor ont pris les papiers.', change: 'Le groupe se rappelle le chemin, mais il n’a plus de preuves contre le Thalmor.', quand: 'Scénario 8' }
          ]}
        />
      </BookSection>
    </ScenarioPage>
  )
}
