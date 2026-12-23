import type { Metadata } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { BookPage } from '@/components/BookPage'
import { Copier } from '@/components/Copier'

export const metadata: Metadata = {
  title: 'Beyond Nirn, the trailer',
  description: 'Shot list and prompts.',
  robots: { index: false, follow: false }
}

type Plan = { num: number; titre: string; garder: number; generer: number; joindre: string[]; son: string; dit: string; image?: string; video?: string; montage?: string }
type Trailer = {
  duree: number
  portraits: { id: string; nom: string; prompt: string }[]
  plans: Plan[]
  musique: { style: string; exclure: string; structure: string }
}

function Prompt({ nom, texte }: { nom: string; texte: string }) {
  return (
    <details className="border-t border-ui-gold/15">
      <summary className="min-h-11 cursor-pointer py-3 text-sm text-ui-gold">{nom}</summary>
      <p className="!mb-1 whitespace-pre-line text-sm">{texte}</p>
      <Copier texte={texte} />
    </details>
  )
}

export default function Page() {
  const t: Trailer = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'film', 'trailer.json'), 'utf8'))
  return (
    <div lang="en">
      <BookPage>
        <div className="content">
          <Link href="/bobine" className="inline-block py-3">All episodes</Link>
        </div>
        <h1 className="page-title">The trailer</h1>
        <div className="content">
          <p>{t.plans.length} shots, {Math.floor(t.duree / 60)} min {t.duree % 60} s. For each shot: make the picture with ChatGPT, animate it with the video AI, then keep the best seconds in the edit.</p>
          <h2 className="scene-title">1. Character portraits</h2>
          <p>Make these first. Then attach them to every picture where the character appears.</p>
          {t.portraits.map((p) => <Prompt key={p.id} nom={p.nom} texte={p.prompt} />)}
          <h2 className="scene-title mt-12">2. The shots</h2>
          {t.plans.map((p) => (
            <section key={p.num} className="mb-10 border-t border-ui-gold/30 pt-5">
              <h3 className="!mt-0 font-semibold">{p.num}. {p.titre}</h3>
              <p className="!mb-2 text-sm text-ui-muted">
                Keep {p.garder} s{p.generer ? `, generate about ${p.generer} s` : ''}{p.joindre.length ? `. Attach: ${p.joindre.join(', ')}` : ''}
              </p>
              {p.dit ? <p className="!mb-2">{p.dit}</p> : null}
              <p className="!mb-2 text-sm">Sound: {p.son}</p>
              {p.montage ? <p className="!mb-2">{p.montage}</p> : null}
              {p.image ? <Prompt nom="Picture, for ChatGPT" texte={p.image} /> : null}
              {p.video ? <Prompt nom="Movement, for the video AI" texte={p.video} /> : null}
            </section>
          ))}
          <h2 className="scene-title mt-12">3. The music, for Suno</h2>
          <Prompt nom="Style" texte={t.musique.style} />
          <Prompt nom="Exclude" texte={t.musique.exclure} />
          <Prompt nom="Structure, in the lyrics box" texte={t.musique.structure} />
        </div>
      </BookPage>
    </div>
  )
}
