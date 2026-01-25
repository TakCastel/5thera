import { promises as fs } from 'node:fs'
import path from 'node:path'

export type NpcFaction =
  | 'Imperial Legion'
  | 'Thalmor'
  | 'Temple of Mara'
  | 'Local'
  | 'Independent'
  | 'Anti-Dominion dissident'
  | string

export interface NpcConnection {
  slug: string
  relation: string
  note?: string
}

export interface NpcFirstAppearance {
  act?: string
  location?: string
}

export interface NpcData {
  slug: string
  name: string
  race?: string
  faction?: NpcFaction
  roles?: string[]
  firstAppearance?: NpcFirstAppearance
  summary?: string
  appearance?: string
  personality?: string[]
  goals?: string[]
  secrets?: string[]
  useInPlay?: string[]
  hooks?: string[]
  connections?: NpcConnection[]
  tags?: string[]
}

const NPC_DIR = path.join(process.cwd(), 'data', 'npcs')

function asStringArray(value: unknown): string[] | undefined {
  if (!value) return undefined
  if (Array.isArray(value)) {
    const out = value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    return out.length ? out : undefined
  }
  if (typeof value === 'string') {
    const s = value.trim()
    return s ? [s] : undefined
  }
  return undefined
}

function normalizeFirstAppearance(value: unknown): NpcFirstAppearance | undefined {
  if (!value) return undefined
  if (typeof value === 'string') {
    const s = value.trim()
    return s ? { location: s } : undefined
  }
  if (typeof value === 'object') {
    const v = value as { act?: unknown; location?: unknown }
    const act = typeof v.act === 'string' ? v.act.trim() : undefined
    const location = typeof v.location === 'string' ? v.location.trim() : undefined
    if (act || location) return { act, location }
  }
  return undefined
}

function normalizeConnections(value: unknown): NpcConnection[] | undefined {
  if (!Array.isArray(value)) return undefined
  const out = value
    .map((v) => {
      if (!v || typeof v !== 'object') return null
      const c = v as { slug?: unknown; relation?: unknown; note?: unknown }
      const slug = typeof c.slug === 'string' ? c.slug.trim() : ''
      const relation = typeof c.relation === 'string' ? c.relation.trim() : ''
      const note = typeof c.note === 'string' ? c.note.trim() : undefined
      if (!slug || !relation) return null
      return { slug, relation, ...(note ? { note } : {}) }
    })
    .filter((v): v is NpcConnection => Boolean(v))
  return out.length ? out : undefined
}

function normalizeNpc(raw: unknown): NpcData | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>

  const slug = typeof r.slug === 'string' ? r.slug.trim() : ''
  const name = typeof r.name === 'string' ? r.name.trim() : ''
  if (!slug || !name) return null

  const race = typeof r.race === 'string' ? r.race.trim() : undefined
  const faction = typeof r.faction === 'string' ? r.faction.trim() : undefined
  const roles = asStringArray(r.roles)
  const firstAppearance = normalizeFirstAppearance(r.firstAppearance)
  const summary = typeof r.summary === 'string' ? r.summary.trim() : undefined
  const appearance = typeof r.appearance === 'string' ? r.appearance.trim() : undefined
  const personality = asStringArray(r.personality)
  const goals = asStringArray(r.goals)
  const secrets = asStringArray(r.secrets)
  const useInPlay = asStringArray(r.useInPlay)
  const hooks = asStringArray(r.hooks)
  const connections = normalizeConnections(r.connections)
  const tags = asStringArray(r.tags)

  return {
    slug,
    name,
    ...(race ? { race } : {}),
    ...(faction ? { faction } : {}),
    ...(roles ? { roles } : {}),
    ...(firstAppearance ? { firstAppearance } : {}),
    ...(summary ? { summary } : {}),
    ...(appearance ? { appearance } : {}),
    ...(personality ? { personality } : {}),
    ...(goals ? { goals } : {}),
    ...(secrets ? { secrets } : {}),
    ...(useInPlay ? { useInPlay } : {}),
    ...(hooks ? { hooks } : {}),
    ...(connections ? { connections } : {}),
    ...(tags ? { tags } : {})
  }
}

export async function getNpcSlugs(): Promise<string[]> {
  const files = await fs.readdir(NPC_DIR)
  return files
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
    .sort((a, b) => a.localeCompare(b))
}

export async function getNpc(slug: string): Promise<NpcData | null> {
  try {
    const raw = await fs.readFile(path.join(NPC_DIR, `${slug}.json`), 'utf8')
    return normalizeNpc(JSON.parse(raw))
  } catch {
    return null
  }
}

export async function getAllNpcs(): Promise<NpcData[]> {
  const slugs = await getNpcSlugs()
  const npcs = await Promise.all(slugs.map((s) => getNpc(s)))
  return npcs
    .filter((n): n is NpcData => Boolean(n))
    .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
}

