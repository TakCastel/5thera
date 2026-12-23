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
        subtitle="Le monde où vit votre personnage, expliqué à quelqu’un qui n’y a jamais mis les pieds."
      />

      <BookSection>
        <p>
          Notre campagne se passe dans le monde des jeux vidéo The Elder Scrolls, celui de Skyrim. Si vous n’y avez jamais joué, aucun problème. Cette page vous explique ce qu’il faut savoir pour créer un personnage et comprendre de quoi parlent les gens autour de lui.
        </p>
        <p>
          Votre personnage a grandi dans ce monde, donc il sait déjà tout ce que vous allez lire ici. Vous pouvez y aller tranquillement : on ne raconte rien de ce qui va arriver pendant la campagne.
        </p>
      </BookSection>

      <BookSection title="À quoi ressemble ce monde">
        <p>
          Le monde s’appelle Nirn. L’histoire se passe sur l’un de ses continents, Tamriel, qui est divisé en neuf grandes régions qu’on appelle des provinces. Imaginez un peu notre Moyen Âge, avec des châteaux, des villages et des épées. On voyage à pied, à cheval ou en bateau, et les villes ferment leurs portes le soir.
        </p>
        <p>
          Dix grands peuples vivent à Tamriel. Il y a des humains et des elfes, bien sûr. Il y a aussi les Khajiits, qui ressemblent à des chats, et les Argoniens, qui ressemblent à des lézards. Dans une grande ville, on les croise tous au marché et personne ne se retourne. Dans un petit village de montagne, par contre, tout le monde sort pour voir passer un étranger.
        </p>
        <p>
          La magie existe et tout le monde en a déjà vu. Au temple, une guérisseuse peut refermer une plaie en posant les mains dessus. Un mage peut allumer une lampe sans se lever de sa chaise. Ça s’apprend, mais c’est long, et la plupart des gens n’ont jamais essayé. Ils se méfient donc un peu des mages.
        </p>
        <p>
          Les dieux existent aussi, et il leur arrive de répondre quand on les prie.
        </p>
        <p>
          Enfin, il y a des ruines partout, parce que des peuples très anciens ont vécu là avant tout le monde. On y trouve des trésors, mais aussi des pièges et des monstres. La plupart des paysans préfèrent ne pas s’en approcher. Quelques courageux y descendent quand même, et certains remontent riches.
        </p>
      </BookSection>

      <BookSection title="L’Empire et les Hauts-Elfes">
        <p>
          Si vous ne devez retenir qu’une chose de cette page, prenez celle-ci : deux grandes puissances se partagent une bonne partie de Tamriel, et elles se détestent.
        </p>
        <p>
          La première, c’est l’Empire. Il est dirigé par des humains, les Impériaux, depuis Cyrodiil, la province du centre. Pendant des siècles, ses empereurs ont gouverné presque tout le continent. Puis la famille impériale s’est éteinte, et les provinces sont parties l’une après l’autre. L’Empire a toujours un empereur aujourd’hui, mais il est beaucoup plus petit et beaucoup plus faible qu’avant.
        </p>
        <p>
          La seconde, c’est le Domaine aldmeri, le royaume des Hauts-Elfes. Il se trouve au sud-ouest, sur des îles et dans les forêts d’en face. Il est gouverné par un parti, le Thalmor. Ses membres pensent que les elfes valent mieux que les autres peuples et qu’ils devraient commander partout.
        </p>
        <p>
          Il y a une soixantaine d’années, le Domaine a attaqué l’Empire. On appelle cette guerre la Grande Guerre. Elle a duré quatre ans et l’Empire a failli perdre. Pour que ça s’arrête, il a signé un traité de paix qui lui coûtait très cher. Vos grands-parents ont connu cette époque, et ils sont encore en colère quand ils en parlent.
        </p>
      </BookSection>

      <BookSection title="Ce que le traité de paix a changé">
        <p>
          D’abord, le traité interdit de prier Talos. C’était un empereur, le plus grand de tous, et après sa mort les gens en ont fait un dieu. Les humains l’aimaient beaucoup. Les Hauts-Elfes, eux, ne supportent pas l’idée qu’un homme puisse devenir un dieu.
        </p>
        <p>
          Ensuite, le Thalmor a le droit d’envoyer ses soldats dans l’Empire pour faire respecter cette interdiction. On les appelle des justiciers. Ils arrivent dans un village, ils posent des questions très poliment, et ils repartent parfois avec quelqu’un. Il suffit qu’ils trouvent une amulette de Talos oubliée dans un tiroir. Beaucoup de familles le prient encore, mais elles le font en cachette.
        </p>
        <p>
          Enfin, l’Empire a donné aux Hauts-Elfes une partie de Lenclume. C’est la province des Rougegardes, un peuple humain qui vit dans le désert, à l’ouest. Les Rougegardes ont refusé. Ils ont quitté l’Empire, ils ont continué la guerre tout seuls et ils ont réussi à chasser les Hauts-Elfes. Ils en sont très fiers, et ils en veulent toujours à l’Empire de les avoir abandonnés.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on raconte à l’auberge">
        <p>
          Voilà où on en est quand la campagne commence. Pour savoir ce que les gens ont dans la tête, imaginez que votre personnage s’assoit dans une auberge de l’Empire et qu’il écoute les conversations.
        </p>
        <p>
          À la première table, un marchand se plaint des routes. L’Empire n’a plus assez de soldats pour les surveiller, et il a dû payer quatre gardes pour arriver jusqu’ici. « Alors oui, ma toile a doublé de prix. Allez vous plaindre aux bandits. »
        </p>
        <p>
          À côté, une femme raconte à voix basse que les justiciers sont passés dans son village la semaine dernière. « Ils ont emmené le meunier. Il avait une amulette de Talos dans son tiroir. Tout le monde le savait, personne n’avait rien dit. Enfin, je croyais. »
        </p>
        <p>
          Près du feu, un vieil homme venu de Bordeciel, la province du nord, jure qu’il a vu des dragons dans sa jeunesse. Les autres sourient, mais il dit vrai. Les dragons sont vraiment revenus là-bas, il y a quelques décennies.
        </p>
        <p>
          Tout le monde répète qu’on est en paix. Pourtant, les villes réparent leurs murailles et les gens gardent du grain à la cave. Beaucoup pensent que la guerre va recommencer un jour.
        </p>
      </BookSection>

      <BookSection title="Quelle page lire ensuite">
        <p>
          Si vous n’avez que cinq minutes, ouvrez <Link href="/univers/cultures">Peuples et cultures</Link> et lisez le passage sur le peuple de votre personnage. On y explique comment il vit et ce que les autres pensent de lui. Vous pouvez très bien jouer sans rien lire d’autre.
        </p>
        <p>
          La page <Link href="/univers/geographie">Géographie</Link> décrit les neuf provinces une par une. Elle est pratique pour choisir où votre personnage est né.
        </p>
        <p>
          La page <Link href="/univers/histoire">Histoire</Link> raconte le passé de Tamriel depuis le début. Elle est là pour les curieux.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si l’un de vous a joué aux jeux vidéo">
        <p>
          Notre campagne se passe quelques décennies après le jeu Skyrim. Dans ce jeu, c’est le joueur qui décide comment certaines choses se terminent. Si quelqu’un à votre table y a joué, demandez-lui donc ce qui s’est passé dans sa partie.
        </p>
        <p>
          Qui a gagné la guerre civile en Bordeciel ? Qu’est-il arrivé à Titus Mede II, l’empereur qui avait signé la paix ? Qu’est devenu l’Enfant de dragon, le héros qui a combattu les dragons ? Gardez ses réponses, ce sera la vérité dans votre campagne.
        </p>
        <p>
          Si personne n’a joué, ne vous en faites pas. Dites simplement qu’un nouvel empereur est monté sur le trône. Les gens le trouvent prudent, et on le voit rarement en public.
        </p>
      </RuleBox>

      <RuleBox label="Conseil" title="Ce que veulent dire les étiquettes des encadrés">
        <p>
          Sur ce site, certains encadrés portent une étiquette. Elle vous dit d’où vient l’information.
        </p>
        <p>
          <strong>Canon</strong> veut dire que ça vient des jeux vidéo.
        </p>
        <p>
          <strong>Apocryphe</strong> veut dire que ça vient d’un texte qui n’est pas officiel ou d’une idée de passionnés. Tout le monde n’est pas d’accord dessus.
        </p>
        <p>
          <strong>Invention de campagne</strong> veut dire que nous l’avons inventé. Si ça ne vous plaît pas, changez-le.
        </p>
      </RuleBox>
    </BookPage>
  )
}
