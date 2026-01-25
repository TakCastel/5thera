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
    const npc = JSON.parse(raw) as NpcData
    return npc?.slug ? npc : null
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

