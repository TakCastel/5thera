import fs from 'node:fs'
import path from 'node:path'

export type Bloc =
  | { type: 'plan'; num: string; cadre: string; texte: string; instruction?: string; dit?: string[] }
  | { type: 'replique'; nom: string; jeu?: string; texte: string }
  | { type: 'action'; texte: string }
  | { type: 'transition'; texte: string }

export type Sequence = { num: number; titre: string; acte: string; blocs: Bloc[] }
export type Reference = { id: string; nom: string; en: string }

const DOSSIER = path.join(process.cwd(), 'data', 'film')

/** Personnages désignés par leur métier : « the guard » et pas « Guard ». */
const ROLES = new Set([
  'GUARD', 'COOK', 'SENTRY', 'INNKEEPER', 'FERRYMAN', 'GRANDMOTHER', 'LANDLADY', 'WARDEN', 'FISHERMAN', 'MOTHER', 'SHEPHERD', 'MULETEER', 'CLERK',
  'GUIDE', 'KYNREEVE', 'SOLDIER', 'OFFICER', 'GIRL', 'BOY'
])
/** Identifiants sans apostrophe, noms avec. */
const APOSTROPHES: Record<string, string> = { DROZHAN: 'Dro’zhan', SRIFA: 'S’rifa', RAZZIR: 'Ra’zzir' }
const capitale = (x: string) => x[0] + x.slice(1).toLowerCase()


function references() {
  const d = JSON.parse(fs.readFileSync(path.join(DOSSIER, 'references.json'), 'utf8'))
  const liste = (x: Record<string, Omit<Reference, 'id'>>): Reference[] => Object.entries(x ?? {}).map(([id, r]) => ({ id, ...r }))
  return { style: d.style as string, personnages: liste(d.personnages), lieux: liste(d.lieux) }
}

const lire = (nom: string) => fs.readFileSync(path.join(DOSSIER, `${nom}.txt`), 'utf8')

/** Les textes présents : « film », puis les épisodes « 1 » à « 15 » écrits. */
export function listerTextes() {
  const f = fs.readdirSync(DOSSIER)
  const eps = f.filter((x) => /^ep\d\d\.txt$/.test(x)).sort().map((x) => {
    const n = String(Number(x.slice(2, 4)))
    const texte = lire(x.slice(0, 4))
    return { id: n, titre: texte.match(/^# (.+)$/m)?.[1] ?? `Episode ${n}`, scenes: (texte.match(/^## /gm) ?? []).length, plans: (texte.match(/^\[/gm) ?? []).length }
  })
  return { episodes: eps, film: f.includes('film.txt') }
}

export function lireReferences() {
  return references()
}

/** Lit un texte de data/film. Format : ## séquence, [cadre] plan, > instruction pour l'IA, @NOM réplique, = transition. */
export function lireFilm(id: string) {
  const texte = lire(id === 'film' ? 'film' : `ep${id.padStart(2, '0')}`)
  const refs = references()
  // Le nom devant la description aide l'IA à savoir qui parle.
  const quiParle = new Set([...texte.matchAll(/^@([^(\n]+)/gm)].map((m) => m[1].trim().replace(/[’']/g, '')))
  const table = new Map([
    ...refs.personnages.map((r) => {
      const base = r.id.split('_')[0]
      const nom = r.id.endsWith('BONES') || !quiParle.has(base) ? '' : ROLES.has(base) ? `the ${base.toLowerCase()}, ` : `${APOSTROPHES[base] ?? capitale(base)}, `
      return [r.id, nom + r.en.replace(/\.$/, '')] as const
    }),
    ...refs.lieux.map((r) => [r.id, r.en.replace(/\.$/, '')] as const)
  ])
  const instruction = (t: string) => {
    const phrase = t.replace(/\{([A-Z0-9_]+)\}/g, (_, id: string) => {
      const d = table.get(id)
      if (!d) throw new Error(`Référence inconnue dans le script : ${id}`)
      return d
    })
    return `${phrase.replace(/(^|[.] )([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())} ${refs.style}`
  }
  const sequences: Sequence[] = []
  let acte = ''
  let plan = 0
  for (const para of texte.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)) {
    const s = sequences[sequences.length - 1]
    let m: RegExpMatchArray | null
    if (para.startsWith('# ')) acte = para.slice(2)
    else if ((m = para.match(/^## (\d+)\. (.+)$/))) {
      sequences.push({ num: Number(m[1]), titre: m[2], acte, blocs: [] })
      plan = 0
    } else if ((m = para.match(/^\[([^\]]+)\]\s*([\s\S]+)$/))) {
      const [fr, en] = m[2].split(/\n>\s*/)
      s.blocs.push({ type: 'plan', num: `${s.num}.${++plan}`, cadre: m[1], texte: fr.trim(), instruction: en && instruction(en.trim()) })
    } else if ((m = para.match(/^@([^(\n]+?)\s*(?:\(([^)]+)\))?\n([\s\S]+)$/))) {
      const en = m[3].trim()
      s.blocs.push({ type: 'replique', nom: m[1], jeu: m[2], texte: en })
      const p = [...s.blocs].reverse().find((b) => b.type === 'plan')
      if (p?.type === 'plan') (p.dit ??= []).push(`${m[1]}${/off/.test(m[2] ?? '') ? ' (off-screen)' : ''}: “${en.replace(/\n/g, ' ')}”`)
    } else if (para.startsWith('= ')) s.blocs.push({ type: 'transition', texte: para.slice(2) })
    else s.blocs.push({ type: 'action', texte: para })
  }
  return { ...refs, sequences }
}
