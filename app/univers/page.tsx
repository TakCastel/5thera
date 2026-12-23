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
        subtitle="Tamriel raconté à ceux qui n’y ont jamais mis les pieds, et à ceux qui veulent y retourner."
      />

      <BookSection>
        <p>
          Vous n’avez pas besoin de connaître les jeux Elder Scrolls pour jouer cette campagne. Ces pages racontent ce que
          votre personnage a appris en grandissant, à l’école du temple ou simplement en écoutant les adultes parler pendant
          le repas. Vous pouvez tout lire sans crainte, car rien ici ne dévoile l’intrigue.
        </p>
      </BookSection>

      <BookSection title="Le monde où vous êtes né">
        <p>
          Le monde s’appelle Nirn, et le continent où se déroule notre histoire s’appelle Tamriel. Il est partagé entre neuf
          provinces et une dizaine de peuples, qui se connaissent depuis si longtemps qu’ils ont tous quelque chose à se
          reprocher. On y trouve quatre peuples humains, des Elfes de plusieurs sortes, auxquels il faut ajouter les Orques,
          et deux peuples qui ne ressemblent à aucun autre : les Khajiits, qui sont des félins, et les Argoniens, qui sont des
          reptiles. Dans une grande ville, on croise tout ce monde le même jour au marché sans se retourner. Dans un village
          de montagne, un étranger fera encore sortir les gens sur le pas de leur porte.
        </p>
        <p>
          La vie quotidienne ressemble à celle d’un monde de campagnes et de villes fortifiées, où l’on se déplace à pied, à
          cheval ou en bateau. La magie y est courante. Un guérisseur de temple referme une plaie avec les mains, un mage de
          la ville voisine peut éclairer une rue entière, et personne ne trouve cela surnaturel, même si beaucoup s’en
          méfient. Les dieux existent aussi, et il leur arrive de répondre à ceux qui les prient. Enfin, le sous-sol est plein
          de ruines laissées par des peuples disparus. Les paysans évitent de creuser trop près, tandis que d’autres gagnent
          leur vie en y descendant.
        </p>
        <p>
          Pendant des siècles, les empereurs de Cyrodiil, la province du centre, ont gouverné presque tout le continent. Les
          anciens en parlent encore, parce que l’on pouvait alors traverser Tamriel avec une seule monnaie et les mêmes lois
          partout. Cette époque est terminée. La Quatrième Ère, celle où vous vivez, a commencé par la mort du dernier
          empereur de la grande dynastie. Une guerre terrible contre les Hauts-Elfes a suivi, et l’Empire n’en est sorti qu’en
          signant une paix très dure.
        </p>
      </BookSection>

      <BookSection title="Ce qu’on raconte à l’auberge">
        <p>
          La campagne commence dans les dernières années de la Quatrième Ère, quelques décennies après le retour des dragons
          en Bordeciel. Si vous vous asseyez dans une auberge et que vous laissez parler les gens, vous entendrez à peu près
          ceci.
        </p>
        <p>
          L’Empire tient toujours Cyrodiil, la province du centre, et il lui reste des alliés, mais ses légions manquent d’hommes. Les patrouilles passent moins souvent qu’avant sur les routes, et les marchands qui en ont les moyens louent leur propre escorte. En face, il y a le Domaine aldmeri. C’est l’État des Hauts-Elfes, et il est dirigé par un parti qu’on appelle le Thalmor, persuadé que les Elfes doivent gouverner le monde. Le Domaine règne sur l’Archipel de l’Automne, les îles des Hauts-Elfes, et sur Val-Boisé, le pays des Elfes des bois. Il pèse lourd aussi dans les affaires des royaumes khajiits.
        </p>
        <p>
          Depuis le traité de paix, les agents du Thalmor, qu’on appelle des justiciers, ont le droit de circuler sur les terres impériales. On les voit arriver à cheval dans un bourg, poser des questions, puis repartir avec quelqu’un.
        </p>
        <p>
          Ce qu’ils cherchent le plus souvent, ce sont des fidèles de Talos. C’était un empereur, le plus grand de tous, et
          l’on a fini par le prier à l’égal des autres dieux. Le traité interdit son culte. Une simple amulette trouvée dans un
          tiroir peut suffire à faire disparaître son propriétaire, si bien que beaucoup de familles ont enterré la leur au
          fond du jardin.
        </p>
        <p>
          À l’ouest, les Rougegardes de Lenclume ont refusé ce traité, qui donnait une partie de leur pays au Domaine. Ils ont continué la guerre sans l’Empire et ils ont gagné leur indépendance. Ils en sont fiers, et ils en veulent encore aux Impériaux de les avoir laissés seuls.
        </p>
        <p>
          Officiellement, donc, tout le monde est en paix. Pourtant les marchands stockent du grain, les officiers font
          réparer les murailles, et quand un enfant demande s’il y aura encore la guerre, les parents changent de sujet.
        </p>
      </BookSection>

      <BookSection title="Pour aller plus loin">
        <p>
          Trois pages complètent celle-ci et vous pouvez les lire dans l’ordre que vous voulez. La{' '}
          <Link href="/univers/geographie">géographie</Link> fait le tour des provinces et explique comment on y voyage. L’
          <Link href="/univers/histoire">histoire</Link> reprend les grands événements, depuis les premiers Elfes jusqu’à
          aujourd’hui. Enfin, <Link href="/univers/cultures">peuples et cultures</Link> présente les dix peuples que l’on
          choisit d’ordinaire pour son personnage, ainsi que les croyances et les gens de pouvoir. Si vous n’en lisez qu’une
          avant la première séance, prenez celle-là, et contentez-vous du passage sur votre peuple.
        </p>
      </BookSection>

      <RuleBox label="Conseil" title="Si l’un de vous a joué aux jeux">
        <p>
          Les jeux laissent plusieurs questions ouvertes. Qui a gagné la guerre civile en Bordeciel ? Qu’est devenu l’empereur Titus Mede II, celui qui avait signé la paix ? Et l’Enfant de dragon, le héros qui a combattu les dragons ? Si quelqu’un à la table a joué cette histoire, demandez-lui comment elle s’est terminée chez lui et gardez sa version, cela lui fera plaisir. Dans le cas contraire, la campagne part de l’hypothèse la plus simple : un nouveau souverain occupe le trône, il est prudent et il se montre peu.
        </p>
      </RuleBox>

      <RuleBox label="Conseil" title="Ce qui vient des jeux et ce qui vient de nous">
        <p>
          Quand la différence a de l’importance, un encadré la signale. « Canon » veut dire que l’information vient des jeux.
          « Apocryphe » désigne ce qui vient de textes officieux ou de passionnés, et sur quoi les habitants de Tamriel
          eux-mêmes ne seraient pas d’accord. « Invention de campagne » annonce ce que nous avons ajouté, et que vous pouvez
          donc changer sans remords.
        </p>
      </RuleBox>
    </BookPage>
  )
}
