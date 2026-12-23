import fs from 'node:fs'
import path from 'node:path'

export type Bloc =
  | { type: 'plan'; num: string; cadre: string; texte: string; instruction?: string; dit?: string[] }
  | { type: 'replique'; nom: string; jeu?: string; texte: string; fr?: string }
  | { type: 'action'; texte: string }
  | { type: 'transition'; texte: string }

export type Sequence = { num: number; titre: string; acte: string; blocs: Bloc[] }
export type Reference = { id: string; nom: string; fr: string; en: string }

const DOSSIER = path.join(process.cwd(), 'data', 'film')

const NOMS: Record<string, string> = {
  ISZARA: 'Iszara', DROZHAN: 'Dro’zhan', ORIANE: 'Oriane', SRIFA: 'S’rifa', VAELION: 'Vaelion', LARETHIL: 'Larethil', NIRYA: 'Nirya',
  AMMAR: 'Ammar', DALIA: 'Dalia', QUINTUS: 'Quintus', IRIUS: 'Irius', CALARA: 'Calara', SERENA: 'Serena', CASSIAN: 'Cassian',
  LINNEVE: 'Linneve', NILO: 'Nilo', ODALIE: 'Odalie', JAZHIRA: 'Jazhira', JOREN: 'Joren', HILD: 'Hild'
}

function references() {
  const d = JSON.parse(fs.readFileSync(path.join(DOSSIER, 'references.json'), 'utf8'))
  const liste = (x: Record<string, Omit<Reference, 'id'>>): Reference[] => Object.entries(x ?? {}).map(([id, r]) => ({ id, ...r }))
  return { style: d.style as string, personnages: liste(d.personnages), lieux: liste(d.lieux) }
}

/** Lit data/film/script.txt. Le format est simple : ## séquence, [cadre] plan, > instruction pour l'IA, @NOM réplique, ~ traduction, = transition. */
export function lireFilm() {
  const refs = references()
  // Le nom devant la description aide l'IA à savoir qui parle.
  const table = new Map([
    ...refs.personnages.map((r) => {
      const nom = NOMS[r.id.split('_')[0]]
      return [r.id, `${nom ? `${nom}, ` : ''}${r.en.replace(/\.$/, '')}`] as const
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
  const texte = fs.readFileSync(path.join(DOSSIER, 'script.txt'), 'utf8')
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
      const [en, fr] = m[3].split(/\n~\s*/)
      s.blocs.push({ type: 'replique', nom: m[1], jeu: m[2], texte: en.trim(), fr: fr?.trim() })
      const p = [...s.blocs].reverse().find((b) => b.type === 'plan')
      if (p?.type === 'plan') (p.dit ??= []).push(`${m[1]}${/champ|off/.test(m[2] ?? '') ? ' (off-screen)' : ''}: “${en.trim().replace(/\n/g, ' ')}”`)
    } else if (para.startsWith('= ')) s.blocs.push({ type: 'transition', texte: para.slice(2) })
    else s.blocs.push({ type: 'action', texte: para })
  }
  return { ...refs, sequences }
}
