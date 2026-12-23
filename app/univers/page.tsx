import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { Hero } from '@/components/Hero'
import { RuleBox } from '@/components/RuleBox'

export const metadata = { title: 'L’univers' }

export default function Page() {
  return (
    <BookPage>
      <Hero
        art="univers"
        eyebrow="Pour les joueurs et le MJ"
        title="L’univers"
        subtitle="Des villes construites dans les arbres, des automates millénaires sous les montagnes, et deux lunes au-dessus de tout ça."
      />

      <BookSection>
        <p>
          Tamriel est un continent. Si vous le traversez du nord au sud, vous partez d’un pays de neige, au pied d’un monastère de moines silencieux, et vous arrivez des semaines plus tard dans une jungle, chez un peuple d’hommes-chats. En chemin, vous aurez dormi dans des villes elfiques conquises par leurs anciens esclaves, et vous aurez marché au-dessus de cités souterraines encore inexplorées.
        </p>
        <p>
          C’est là que se passe notre campagne, dans le monde des jeux vidéo The Elder Scrolls, dont le plus connu est Skyrim. Vous n’avez pas besoin d’y avoir joué. Cette page vous donne les connaissances de n’importe quel habitant de Tamriel, et donc celles de votre personnage. Elle ne dévoile rien de l’aventure, vous pouvez tout lire.
        </p>
      </BookSection>

      <BookSection title="La vie à Tamriel">
        <p>
          On vit à Tamriel à peu près comme dans notre Moyen Âge. On voyage à pied, à cheval ou en bateau, les villes ferment leurs portes le soir, et une lettre met des semaines à arriver. Le continent est partagé en neuf grandes régions, les provinces, et le monde entier, avec ses mers et ses autres continents, s’appelle Nirn.
        </p>
        <p>
          Dix grands peuples y habitent. Quatre sont des humains, quatre sont des elfes, et les deux derniers sont les Khajiits, des hommes-chats, et les Argoniens, des hommes-lézards capables de respirer sous l’eau. Dans un grand port, ils travaillent tous sur les mêmes quais. Dans un village de montagne, on n’a parfois jamais vu un Argonien, et le jour où il en passe un, les enfants le suivent jusqu’à la sortie du village.
        </p>
        <p>
          La magie existe, et tout le monde l’a déjà vue à l’œuvre. Au temple, une guérisseuse referme une plaie en posant les mains dessus. À la guerre, un seul mage peut brûler une rangée de soldats, et on se méfie donc de tous les mages, y compris des guérisseurs. La magie s’apprend en plusieurs années, et la plupart des habitants n’ont jamais essayé.
        </p>
        <p>
          Les dieux existent aussi. On les prie dans les temples, et il leur arrive de répondre. D’autres êtres, les Princes daedriques, sont presque aussi puissants et vivent dans un monde voisin, Oblivion. Eux répondent beaucoup plus volontiers, mais ils réclament toujours quelque chose en échange, et leurs fidèles se cachent.
        </p>
      </BookSection>

      <BookSection title="Les villes sous la montagne">
        <p>
          Avant les royaumes d’aujourd’hui, d’autres peuples ont vécu ici, et ils ont laissé des ruines partout. Les plus étranges sont celles des Dwemers, un peuple d’elfes ingénieurs installé sous les montagnes et entouré d’automates. Un jour, il y a des milliers d’années, ils ont tous disparu au même instant. On n’a retrouvé ni corps ni explication.
        </p>
        <p>
          Leurs machines marchent encore. En collant l’oreille au rocher, les bergers entendent parfois des engrenages tourner tout en bas. Quelques pilleurs courageux ou très endettés y descendent. Les survivants racontent des salles vides mais toujours éclairées, avec des gardiens de métal qui font leur ronde, puis ils vendent leur butin et certains y retournent.
        </p>
      </BookSection>

      <BookSection title="L’Empire et les Hauts-Elfes">
        <p>
          Pendant des siècles, un seul empereur a gouverné presque tout le continent. L’Empire est celui des Impériaux, un peuple humain qui le gouverne depuis la province du centre, Cyrodiil. Il a construit les routes et les forts, et sa monnaie sert encore partout. Puis la famille impériale s’est éteinte, les provinces sont parties l’une après l’autre, et l’empereur d’aujourd’hui ne gouverne plus qu’un tiers du continent.
        </p>
        <p>
          Au sud-ouest, sur des îles, un autre royaume a grandi pendant ce temps. C’est le Domaine aldmeri, celui des Hauts-Elfes. Un parti le gouverne, le Thalmor. Il enseigne que les humains ont volé le monde aux elfes, et il compte bien le reprendre.
        </p>
        <p>
          Il y a une soixantaine d’années, le Domaine a attaqué l’Empire, et cette Grande Guerre a failli le détruire. Pour obtenir la paix, l’empereur a accepté les conditions du Thalmor.
        </p>
      </BookSection>

      <BookSection title="Le prix de la paix">
        <p>
          Le traité interdit de prier Talos, l’empereur qui avait réuni tout Tamriel et que les humains, après sa mort, ont adoré comme un dieu. Pour le Thalmor, un homme qui devient dieu est une insulte. On a donc retiré ses statues des temples, et beaucoup de familles ont enterré la leur au fond du jardin en notant bien l’endroit.
        </p>
        <p>
          Pour faire respecter l’interdiction, le Thalmor a le droit d’envoyer dans l’Empire ses propres soldats, les justiciers. Ils arrivent dans un village, ils posent leurs questions sans élever la voix, et ils repartent parfois avec quelqu’un. Les gardes de l’Empire ont l’ordre de les laisser passer.
        </p>
        <p>
          L’Empire a aussi cédé une partie de Lenclume, la province désertique de l’ouest, sans consulter ses habitants. Les Rougegardes, le peuple du pays, ont refusé. Ils ont quitté l’Empire et chassé les Hauts-Elfes tout seuls. Aujourd’hui encore, un soldat de l’Empire est très mal reçu chez eux.
        </p>
      </BookSection>

      <BookSection title="Un soir à l’auberge">
        <p>
          Pour finir, imaginez que votre personnage entre dans une auberge de l’Empire, un soir d’automne, peu de temps avant le début de la campagne. Il s’assoit près du feu et il écoute.
        </p>
        <p>
          Un marchand de toile s’en prend à l’aubergiste, qui trouve ses prix trop élevés. « J’ai payé quatre gardes pour arriver jusqu’ici, moi ! Avant, il y avait des soldats sur la route, et c’était gratuit. » L’aubergiste lui répond qu’avant, il y avait aussi des clients.
        </p>
        <p>
          À la table voisine, une femme parle bas à sa sœur. « Ils ont emmené le meunier. Il avait une amulette de Talos dans un tiroir, et on n’était que trois à le savoir. » Sa sœur compte sur ses doigts, puis elle demande qui est la troisième.
        </p>
        <p>
          Près de la cheminée, un vieux Nordique, un homme des montagnes du nord, raconte qu’un dragon s’est posé un jour sur le toit de sa grange. Personne n’en doute, car les dragons sont revenus en Bordeciel il y a quelques décennies, après des milliers d’années d’absence. Mais il ajoute que le dragon lui a demandé son chemin, et toute la salle éclate de rire. Vexé, il recommence depuis le début.
        </p>
        <p>
          Dehors, des maçons ont laissé leur échafaudage contre le rempart. La ville répare ses murs depuis le printemps. Quand on demande au capitaine de la garde s’il attend une guerre, il répond que c’est à cause du gel, et l’aubergiste, en l’écoutant, commande dix sacs de farine de plus.
        </p>
      </BookSection>

      <BookSection title="Quelle page lire ensuite">
        <p>
          Si vous n’avez que cinq minutes, cherchez le peuple de votre personnage dans <Link href="/univers/cultures">Peuples et cultures</Link>. Vous connaîtrez sa vie, ses croyances et sa réputation. Cela suffit pour jouer.
        </p>
        <p>
          Pour choisir où il est né, partez en voyage avec la page <Link href="/univers/geographie">Géographie</Link>, qui traverse les neuf provinces et finit dans le ciel.
        </p>
        <p>
          Et si vous voulez savoir comment une esclave a fondé un empire ou pourquoi les lunes ont disparu pendant deux ans, tout est dans la page <Link href="/univers/histoire">Histoire</Link>.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si l’un de vous a joué à Skyrim">
        <p>
          Notre campagne commence quelques décennies après ce jeu, et c’est le joueur qui y décide comment plusieurs grandes histoires se terminent. Si quelqu’un à votre table l’a fini, demandez-lui donc ce qui s’est passé dans sa partie.
        </p>
        <p>
          Qui a gagné la guerre civile en Bordeciel, la province des Nordiques ? Qu’est-il arrivé à Titus Mede II, l’empereur qui avait signé la paix ? Qu’est devenu l’Enfant de dragon, le héros qui a combattu les dragons ? Notez ses réponses, elles seront vraies dans votre campagne.
        </p>
        <p>
          Si personne n’y a joué, dites simplement qu’un nouvel empereur est monté sur le trône. Les gens le trouvent prudent, et on le voit rarement en public.
        </p>
      </RuleBox>

      <RuleBox label="Conseil" title="Le sens des étiquettes">
        <p>
          Sur ce site, certains encadrés portent une étiquette pour indiquer l’origine de l’information.
        </p>
        <p>
          <strong>Canon</strong> veut dire qu’elle vient des jeux vidéo.
        </p>
        <p>
          <strong>Apocryphe</strong> veut dire qu’elle vient d’un texte non officiel ou d’une idée de passionnés, et que tout le monde n’est pas d’accord dessus.
        </p>
        <p>
          <strong>Invention de campagne</strong> veut dire que nous l’avons imaginée. Si elle ne vous plaît pas, changez-la.
        </p>
      </RuleBox>
    </BookPage>
  )
}
