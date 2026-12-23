import type { Metadata } from 'next'
import Link from 'next/link'
import { ALire } from '@/components/ALire'
import { BookHeading } from '@/components/BookHeading'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { Pnj } from '@/components/Pnj'
import { RuleBox } from '@/components/RuleBox'
import { getAct, getScenario, scenarioHref } from '@/lib/scenarios'

export const metadata: Metadata = { title: 'Acte II. La Conspiration de l’aube' }

function TitreScenario({ id }: { id: string }) {
  const s = getScenario(id)!
  return (
    <BookHeading>
      <Link href={scenarioHref(id)}>
        {s.num}. {s.title}
      </Link>
    </BookHeading>
  )
}

export default function Page() {
  const act = getAct('act-ii')!
  return (
    <BookPage>
      <Hero art="act-ii" eyebrow={`Acte ${act.roman}`} title={act.title} subtitle={act.pitch} />
      <p className="gm-note">Réservé au maître du jeu. Quatre scénarios, 14 à 15 heures de jeu.</p>

      <BookSection title="L’essentiel">
        <p>
          Les personnages ont la carte d’une ruine et ne savent pas la lire. En ville, ils trouvent quelqu’un pour la déchiffrer et apprennent que le Thalmor prépare une expédition au même endroit. Ils décident d’y arriver les premiers.
        </p>
        <p>
          Ils en ressortent avec les plans d’un navire capable d’aller jusqu’à la lune. Pendant tout l’acte, les joueurs hésitent entre se renseigner encore et garder leur avance.
        </p>
      </BookSection>

      <BookSection title="Des fugitifs sur la grande route">
        <p>
          Dix jours ont passé depuis Puits-Maigre. Les personnages sont libres, presque sans argent, et leur tête est mise à prix. Après la nuit de fuite, l’histoire ralentit. On pousse des portes d’auberge, on fait parler les gens, et on finit par monter dans la montagne.
        </p>
        <ALire>
          <p>
            Plus personne ne vous court après. La route s’est élargie et vous croisez des charrettes, des familles, un prêtre sur un âne. Le soir, vous choisissez quand même la table d’où l’on voit la porte.
          </p>
          <p>
            Ce matin, un colporteur vous a vendu du pain. Il a parlé du temps et de son gendre qui ne fait rien de bon. En rendant la monnaie, il vous a demandé si vous veniez de la frontière. Vous avez dit non. Il a hoché la tête et il est reparti.
          </p>
        </ALire>
      </BookSection>

      <BookSection title="Sous les brumes ou face à la mer">
        <p>
          Vous ne jouez qu’une des deux villes, celle que les joueurs ont choisie. L’histoire est la même, et la ruine se trouve à deux jours de marche dans les deux cas.
        </p>
        <BookHeading>Les archives de Haltevoie</BookHeading>
        <p>
          Haltevoie, en Hauteroche, appartient à l’Empire. Depuis la paix, le Traité de l’Or Blanc autorise le Thalmor à enquêter dans l’Empire. Ses hommes se promènent en plein jour avec un mandat, et la garde doit les aider. L’archiviste <Pnj slug="archivist-celinne-fairmont">Celinne Fairmont</Pnj> a remarqué qu’ils lui prenaient tous ses livres sur les Dwemers. Ici, la montagne est humide et noyée de brouillard.
        </p>
        <BookHeading>Les quais de Sentinelle</BookHeading>
        <p>
          Sentinelle est un grand port de Lenclume, interdit au Thalmor. Ses espions s’y font passer pour des savants ou des acheteurs d’antiquités. Le courtier <Pnj slug="factor-salim-jarin">Salim Jarin</Pnj> a vu passer sur son quai des pièces dwemers déclarées comme des chaudrons. Ici, la montagne est sèche et battue par le vent.
        </p>
      </BookSection>

      <BookSection title="De la ville à la ruine">
        <TitreScenario id="act-ii/city-of-paper-and-quiet-knives" />
        <p>
          Le contact du groupe se cache des espions. Une fois retrouvé, il lit les papiers et comprend que quelqu’un construit une machine énorme près d’Alinor, la capitale des Hauts-Elfes.
        </p>
        <p>
          Le lendemain soir, les personnages écoutent une réunion secrète du Thalmor. Une expédition va partir pour l’Airain creux. Trois bergers sont allés repérer l’entrée il y a une semaine et ne donnent plus de nouvelles.
        </p>
        <TitreScenario id="act-ii/quiet-work-and-sharp-teeth" />
        <p>
          Le chemin de la ruine part d’une vieille borne, la numéro sept, et plus personne ne sait où elle est. Un hameau se fait piller, un voleur sévit dans une auberge, une caravane est bloquée sous un col. Chacune de ces affaires mène à la borne et prend un jour ou deux.
        </p>
        <p>
          La veille du départ, si le groupe doit une faveur au faussaire <Pnj slug="riven-sloane">Riven Sloane</Pnj>, il vient la réclamer.
        </p>
        <TitreScenario id="act-ii/the-hollow-brass" />
        <p>
          Les machines de la ruine marchent encore. Si le groupe prend le temps de les comprendre, il passe sans danger. S’il force, le bruit réveille les automates.
        </p>
        <p>
          Au fond, près d’une coque de navire inachevée, il trouve une tablette gravée, un journal et un petit cristal bleu. On peut éteindre la ruine avant de prendre le cristal, ou l’arracher et courir.
        </p>
        <TitreScenario id="act-ii/courtesy-of-steel" />
        <p>
          Le capitaine mercenaire <Pnj slug="mercenary-captain-cassian-vel">Cassian Vel</Pnj> attend le groupe au pied de la falaise et réclame la tablette et le cristal. On peut se battre, négocier ou dévaler les éboulis. Selon la façon dont on l’a traité, Cassian reviendra au scénario 9 en ami ou en ennemi.
        </p>
      </BookSection>

      <BookSection title="Des ennemis qui savent attendre">
        <p>
          Larethil a été rappelée et punie. L’affaire est passée à des gens plus discrets, qui restent polis même quand ils vous arrêtent. Montrez d’abord leurs traces. Des rayons d’archives ont été vidés pendant la nuit. Un artisan refuse soudain d’ouvrir sa porte.
        </p>
        <BookHeading>Vaelor et Syllandil</BookHeading>
        <p>
          L’<Pnj slug="agent-vaelor">espion Vaelor</Pnj> chasse les évadés. Il les attend en ville, il suit les gens et prend des notes. Si on le blesse, il s’en va et revient mieux préparé. Si le Thalmor a repris le dossier, Vaelor a vu que le cachet avait été recollé, et il cherche la copie.
        </p>
        <p>
          L’<Pnj slug="inquisitor-syllandil">inquisiteur Syllandil</Pnj> fait les achats du chantier d’Alinor. Il lui faut des savants pour traduire les textes dwemers. Il leur parle gentiment et menace leur famille. Si le groupe est arrêté, c’est lui qui pose les questions. Il relâche souvent les gens pour les faire suivre.
        </p>
        <BookHeading>La signature de l’archimage</BookHeading>
        <p>
          Leur chef est l’<Pnj slug="archmage-vaelion-sul">archimage Vaelion Sul</Pnj>. Les joueurs n’ont encore vu que son nom. Il termine toutes ses lettres par la même phrase : « Le ciel n’attend pas les empires. »
        </p>
        <p>
          Elle figure sur l’ordre que porte Cassian, ou sur un billet perdu en ville dont le contact leur parlera. Au scénario 9, une voix la prononcera, et ils sauront qui parle.
        </p>
        <RuleBox title="Deux nombres à suivre" label="Règle">
          <p>
            <strong>L’Attention, scénarios 4 et 5.</strong> C’est ce que le Thalmor sait du groupe. Elle part de 0, ou de 1 si l’ennemi connaît déjà leurs visages. Plus elle monte, plus ils risquent d’être arrêtés.
          </p>
          <p>
            <strong>L’Avance, scénarios 5 à 7.</strong> Ce sont les jours gagnés sur l’ennemi. Plus elle est haute, moins il y a de mercenaires à la sortie de la ruine.
          </p>
          <p>
            Notez les deux à la vue des joueurs. Les DD vont de 10 à 15, et aucune compétence ne dépasse 6 avant l’acte III.
          </p>
        </RuleBox>
      </BookSection>

      <BookSection title="En route vers la Cité impériale">
        <p>
          À la fin du scénario 7, le groupe retrouve son contact autour d’un feu. Profitez-en pour vérifier que tout le monde a compris. Les Dwemers ont dessiné un navire pour traverser le Vide, l’espace noir autour du monde, et atteindre Masser, la plus grande des deux lunes.
        </p>
        <p>
          Le fragment, le petit cristal bleu, est fait d’éthérium. C’est la clé d’une machine qui se trouve là-haut. Il est trop petit pour faire voler le navire, et il en faudra un bien plus gros.
        </p>
        <p>
          Le Thalmor mène deux affaires à la fois. Il achète des pièces pour sa machine géante d’Alinor, et il cherchait dans la ruine la route de la lune. Les joueurs apprendront au scénario 10 que la machine s’appelle le Numidium.
        </p>
        <p>
          Cassian a peut-être pris la tablette ou le fragment. Le journal reste toujours au groupe et suffit pour intéresser les mages de l’Empire. Le fragment, lui, se retrouvera à Anvil au scénario 9. Si Cassian a obtenu la tablette ou une copie, Vaelion connaît la route de la lune.
        </p>
        <p>
          Il reste trois semaines de voyage. Dans les auberges, on parle des soldats que l’Empire recrute en vitesse, et des astrologues qui se disputent sur la date de la fin du monde. La lettre du contact arrive au palais avant le groupe, et des gens importants l’ouvrent.
        </p>
      </BookSection>
    </BookPage>
  )
}
