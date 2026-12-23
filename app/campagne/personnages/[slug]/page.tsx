import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Adversaires } from '@/components/Adversaires'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { getAllNpcs, getNpc, getNpcSlugs } from '@/lib/npcs'
import { getScenario, scenarioHref } from '@/lib/scenarios'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getNpcSlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return { title: (await getNpc((await params).slug))?.name ?? 'PNJ' }
}

/** Met une minuscule au premier mot, pour les listes écrites à la suite. */
const minuscule = (texte: string) => texte.replace(/^./, (c) => c.toLowerCase())

function Liste({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <BookSection title={title}>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </BookSection>
  )
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const npc = await getNpc(slug)
  if (!npc) notFound()

  const names = new Map((await getAllNpcs()).map((n) => [n.slug, n.name]))
  const scenarios = (npc.scenarios ?? []).map(getScenario).filter((s) => s !== undefined)

  return (
    <BookPage>
      <Link href="/campagne/personnages" className="pnj text-base">
        Retour à tous les personnages
      </Link>
      <h1 className="page-title mt-4 !mb-3">{npc.name}</h1>
      <p className="mb-6 text-ui-muted">{[npc.race, npc.faction, ...(npc.roles ?? []).map(minuscule)].filter(Boolean).join(', ')}</p>
      {npc.summary ? (
        <div className="space-y-4 text-xl leading-normal">
          {npc.summary.split(/\n\s*\n/).map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
        </div>
      ) : null}

      <dl className="fiche">
        {npc.appearance ? (
          <>
            <dt>Allure</dt>
            <dd>{npc.appearance}</dd>
          </>
        ) : null}
        {npc.voix ? (
          <>
            <dt>Voix</dt>
            <dd>{npc.voix}</dd>
          </>
        ) : null}
        {npc.personality?.length ? (
          <>
            <dt>Caractère</dt>
            <dd>{npc.personality.map((trait, i) => (i ? minuscule(trait) : trait)).join(', ')}</dd>
          </>
        ) : null}
        {npc.firstAppearance?.location ? (
          <>
            <dt>Première rencontre</dt>
            <dd>{npc.firstAppearance.location}</dd>
          </>
        ) : null}
        {scenarios.length ? (
          <>
            <dt>Scénarios</dt>
            <dd>
              {scenarios.map((s, i) => (
                <span key={s.id}>
                  {i ? ', ' : ''}
                  <Link href={scenarioHref(s.id)} className="pnj">
                    {s.title}
                  </Link>
                </span>
              ))}
            </dd>
          </>
        ) : null}
      </dl>

      {npc.stats ? <Adversaires titre="En combat" liste={[{ nom: npc.name, ...npc.stats }]} /> : null}

      <Liste title="Ses envies et ses craintes" items={npc.goals} />
      <Liste title="Ses secrets" items={npc.secrets} />
      <Liste title="Comment jouer ses scènes" items={npc.useInPlay} />
      <Liste title="Ce qui peut arriver ensuite" items={npc.hooks} />

      {npc.connections?.length ? (
        <BookSection title="Les gens de son entourage">
          <ul>
            {npc.connections.map((c) => (
              <li key={`${c.slug}:${c.relation}`}>
                {names.has(c.slug) ? <Link href={`/campagne/personnages/${c.slug}`}>{names.get(c.slug)}</Link> : c.slug} :{' '}
                {c.relation}
                {c.note ? `. ${c.note}` : null}
              </li>
            ))}
          </ul>
        </BookSection>
      ) : null}
    </BookPage>
  )
}
