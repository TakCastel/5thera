/**
 * Le site en plusieurs langues.
 *
 * Le français est l'original, à la racine du dépôt. Chaque autre langue est un dossier i18n/<langue>/ qui contient
 * la copie traduite des fichiers, au même chemin (i18n/en/app/page.tsx traduit app/page.tsx). À la construction, on
 * recopie le site, on pose les fichiers traduits par-dessus et on range le résultat dans out/<langue>/.
 *
 *   node scripts/langues.mjs construire          construit toutes les langues (après `next build`)
 *   node scripts/langues.mjs construire en       une seule langue
 *   node scripts/langues.mjs verifier            liste ce qui manque ou n'est plus à jour
 *   node scripts/langues.mjs valider en [f...]   note que ces traductions suivent le français actuel (toutes par défaut)
 */
import { createHash } from 'node:crypto'
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const RACINE = path.resolve(import.meta.dirname, '..')
const I18N = path.join(RACINE, 'i18n')
const [, , action, ...args] = process.argv
const langues = fs.readdirSync(I18N, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)

function fichiers(dir, base = dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    return d.isDirectory() ? fichiers(p, base) : [path.relative(base, p)]
  })
}
const empreinte = (f) => createHash('sha1').update(fs.readFileSync(path.join(RACINE, f))).digest('hex').slice(0, 12)
const propres = new Set(['suivi.json', 'plans-svg.json', 'GLOSSAIRE.md', 'noms.txt'])
const traduits = (l) => fichiers(path.join(I18N, l)).filter((f) => !propres.has(f))
/** Les fichiers français qui contiennent du texte. */
const aTraduire = () => [
  ...fichiers(path.join(RACINE, 'app')).filter((f) => f.endsWith('.tsx') && !f.startsWith('bobine')).map((f) => path.join('app', f)),
  ...fichiers(path.join(RACINE, 'data', 'npcs')).map((f) => path.join('data', 'npcs', f)),
  'data/plans.json',
  'data/images.json',
  'lib/scenarios.ts',
  'lib/navigation.ts',
  'lib/character-creation.ts',
  ...fichiers(path.join(I18N, 'en')).filter((f) => f.startsWith('components'))
]

function traduirePlans(langue, dossier) {
  const table = path.join(I18N, langue, 'plans-svg.json')
  if (!fs.existsSync(table)) return
  const mots = JSON.parse(fs.readFileSync(table, 'utf8'))
  for (const f of fichiers(dossier).filter((x) => x.endsWith('.svg'))) {
    const p = path.join(dossier, f)
    const svg = fs.readFileSync(p, 'utf8').replace(/<text[\s\S]*?<\/text>/g, (bloc) => {
      const lignes = [...bloc.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((m) => m[1])
      // « carte|texte » sert quand un même mot ne se traduit pas pareil d'une carte à l'autre.
      const cherche = (x) => mots[`${path.basename(f, '.svg').replace(/-joueurs$/, '')}|${x}`] ?? mots[x]
      if (!lignes.length) return bloc.replace(/>([^<]+)</, (tout, x) => (cherche(x) ? `>${cherche(x)}<` : tout))
      const t = cherche(lignes.join('\n'))
      if (!t) return bloc
      const neuves = t.split('\n')
      let i = 0
      return bloc.replace(/(<tspan[^>]*>)([^<]*)(<\/tspan>)/g, (_, a, __, c) => a + (neuves[i++] ?? '') + c)
    })
    fs.writeFileSync(p, svg)
  }
}

function construire(langue) {
  const copie = path.join(RACINE, '.langues', langue)
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  fs.rmSync(copie, { recursive: true, force: true })
  fs.mkdirSync(copie, { recursive: true })
  for (const d of ['app', 'components', 'lib', 'data', 'public', 'next.config.mjs', 'postcss.config.cjs', 'tailwind.config.cjs', 'tsconfig.json', 'next-env.d.ts', 'package.json'])
    fs.cpSync(path.join(RACINE, d), path.join(copie, d), { recursive: true })
  for (const f of traduits(langue)) fs.cpSync(path.join(I18N, langue, f), path.join(copie, f))
  traduirePlans(langue, path.join(copie, 'public', 'assets', 'plans'))
  fs.symlinkSync(path.join(RACINE, 'node_modules'), path.join(copie, 'node_modules'))
  execSync('node node_modules/next/dist/bin/next build', {
    cwd: copie,
    stdio: 'inherit',
    env: { ...process.env, NEXT_PUBLIC_BASE_PATH: `${base}/${langue}`, NEXT_PUBLIC_LANGUE: langue, NEXT_PUBLIC_RACINE: base }
  })
  fs.rmSync(path.join(RACINE, 'out', langue), { recursive: true, force: true })
  fs.cpSync(path.join(copie, 'out'), path.join(RACINE, 'out', langue), { recursive: true })
}

if (action === 'construire') {
  for (const l of args.length ? args : langues) construire(l)
} else if (action === 'verifier') {
  for (const l of langues) {
    const p = path.join(I18N, l, 'suivi.json')
    const suivi = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {}
    const faits = new Set(traduits(l))
    console.log(`${l} : ${faits.size} fichiers traduits`)
    for (const f of aTraduire()) if (!faits.has(f)) console.log(`  manque   ${f}`)
    for (const f of faits) if (!fs.existsSync(path.join(RACINE, f))) console.log(`  orphelin ${f}`)
    else if (suivi[f] !== empreinte(f)) console.log(`  à revoir ${f}`)
  }
} else if (action === 'valider') {
  const [l, ...liste] = args
  const p = path.join(I18N, l, 'suivi.json')
  const suivi = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {}
  for (const f of liste.length ? liste : traduits(l)) suivi[f] = empreinte(f)
  fs.writeFileSync(p, JSON.stringify(Object.fromEntries(Object.entries(suivi).sort()), null, 2) + '\n')
} else console.log('construire | verifier | valider')
