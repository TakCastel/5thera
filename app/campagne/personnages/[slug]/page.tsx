import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BookPage } from '@/components/BookPage'
import { BookSection } from '@/components/BookSection'
import { RuleBox } from '@/components/RuleBox'
import { getNpc, getNpcSlugs } from '@/lib/npcs'

export async function generateStaticParams() {
  const slugs = await getNpcSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const npc = await getNpc(String(slug || ''))

  if (!npc) notFound()

  return (
    <BookPage>
      <h1 className="page-title">{npc.name}</h1>

      <BookSection title="Quick facts">
        <div className="npc-table-wrap">
          <table className="npc-table">
            <tbody className="npc-tbody">
              <tr>
                <th className="npc-th npc-th--first">Race</th>
                <td className="npc-td">{npc.race || '—'}</td>
              </tr>
              <tr>
                <th className="npc-th">Faction</th>
                <td className="npc-td">{npc.faction || '—'}</td>
              </tr>
              <tr>
                <th className="npc-th">Roles</th>
                <td className="npc-td">{npc.roles?.length ? npc.roles.join(', ') : '—'}</td>
              </tr>
              <tr>
                <th className="npc-th">First appearance</th>
                <td className="npc-td">
                  {npc.firstAppearance?.act || npc.firstAppearance?.location ? (
                    <>
                      {npc.firstAppearance?.act ? `Act ${npc.firstAppearance.act}` : null}
                      {npc.firstAppearance?.act && npc.firstAppearance?.location ? ' — ' : null}
                      {npc.firstAppearance?.location ? npc.firstAppearance.location : null}
                    </>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </BookSection>

      <BookSection title="Summary">
        <p>{npc.summary || '—'}</p>
      </BookSection>

      {npc.appearance ? (
        <BookSection title="Appearance">
          <p>{npc.appearance}</p>
        </BookSection>
      ) : null}

      {npc.personality?.length ? (
        <BookSection title="Personality">
          <ul>
            {npc.personality.map((trait) => (
              <li key={trait}>{trait}</li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.goals?.length ? (
        <BookSection title="Goals">
          <ul>
            {npc.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.secrets?.length ? (
        <BookSection title="Secrets">
          <ul>
            {npc.secrets.map((secret) => (
              <li key={secret}>{secret}</li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.useInPlay?.length ? (
        <BookSection title="Use in play">
          <ul>
            {npc.useInPlay.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.hooks?.length ? (
        <BookSection title="Hooks">
          <ul>
            {npc.hooks.map((hook) => (
              <li key={hook}>{hook}</li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.connections?.length ? (
        <BookSection title="Connections">
          <ul>
            {npc.connections.map((c) => (
              <li key={`${c.slug}:${c.relation}`}>
                <Link href={`/campagne/personnages/${c.slug}`}>{c.slug}</Link>{' '}
                — {c.relation}
                {c.note ? <span> ({c.note})</span> : null}
              </li>
            ))}
          </ul>
        </BookSection>
      ) : null}

      {npc.tags?.length ? (
        <BookSection title="Tags">
          <p>{npc.tags.join(', ')}</p>
        </BookSection>
      ) : null}

      <RuleBox title="Back to NPC list">
        <p>
          <Link href="/campagne/personnages">Return to Non-Player Characters</Link>
        </p>
      </RuleBox>
    </BookPage>
  )
}

