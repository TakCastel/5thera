// Télécharge les œuvres de data/images.json dans public/assets/art, pour que le site les serve lui-même.
// Un échec n'arrête pas la construction : la page utilise alors l'adresse Wikimedia Commons.
import fs from 'node:fs/promises'
import path from 'node:path'

const OUT = path.join('public', 'assets', 'art')
const HEADERS = { 'User-Agent': '5thera-campaign-guide (https://github.com/TakCastel/5thera)' }
const art = JSON.parse(await fs.readFile(path.join('data', 'images.json'), 'utf8'))
await fs.mkdir(OUT, { recursive: true })

let failed = 0
for (const a of art) {
  for (const width of [960, 1920]) {
    const target = path.join(OUT, `${a.id.replace('/', '--')}-${width}.jpg`)
    try {
      await fs.access(target)
      continue
    } catch {}
    try {
      const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(a.file)}?width=${width}`
      const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(60_000) })
      const type = res.headers.get('content-type') ?? ''
      if (!res.ok || !type.startsWith('image/')) throw new Error(`HTTP ${res.status} ${type}`)
      await fs.writeFile(target, Buffer.from(await res.arrayBuffer()))
      await new Promise((r) => setTimeout(r, 500))
    } catch (e) {
      failed++
      console.warn(`Image non téléchargée : ${a.id} (${width}) ${e.message}`)
    }
  }
}
console.log(`Images prêtes, ${failed} échec(s).`)
