import fs from 'node:fs'
import path from 'node:path'
import images from '@/data/images.json'
import { withBasePath } from './asset'

/** Une œuvre du domaine public, décrite dans data/images.json. À n'utiliser que côté serveur. */
export interface Artwork {
  id: string
  title: string
  artist: string
  date: string
  license: string
  /** Page de l'œuvre sur Wikimedia Commons. */
  page: string
  /** Nom exact du fichier sur Wikimedia Commons. */
  file: string
  alt: string
  focus?: string
  /** Agrandissement qui cache les bords du papier ou de la toile. */
  zoom?: number
}

const ALL = images as unknown as Artwork[]

export const getArtworks = () => ALL
export const getArt = (id: string) => ALL.find((a) => a.id === id)

const localName = (id: string, width: number) => `/assets/art/${id.replace('/', '--')}-${width}.jpg`

/** Copie locale si `npm run images` a tourné, sinon l'image servie par Wikimedia Commons. */
export function artSrc(art: Artwork, width: 960 | 1920): string {
  const local = localName(art.id, width)
  if (fs.existsSync(path.join(process.cwd(), 'public', local))) return withBasePath(local)
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(art.file)}?width=${width}`
}
