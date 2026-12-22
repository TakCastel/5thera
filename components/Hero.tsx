import { artSrc, getArt } from '@/lib/art'

/** En-tête de page : une œuvre réelle en fond, le titre par-dessus, et son crédit dessous. */
export function Hero({
  art,
  eyebrow,
  title,
  subtitle,
  tall
}: {
  art: string
  eyebrow?: React.ReactNode
  title: string
  subtitle?: React.ReactNode
  tall?: boolean
}) {
  const image = getArt(art)
  return (
    <figure className="hero">
      <div className={`hero-frame ${tall ? 'hero-frame--tall' : ''}`}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artSrc(image, 1920)}
            srcSet={`${artSrc(image, 960)} 960w, ${artSrc(image, 1920)} 1920w`}
            sizes="(min-width: 1024px) 60rem, 100vw"
            alt={image.alt}
            className="hero-img"
            style={{ objectPosition: image.focus || 'center', transform: image.zoom ? `scale(${image.zoom})` : undefined }}
            fetchPriority="high"
          />
        ) : null}
        <div className="hero-veil" />
        <div className="hero-text">
          {eyebrow ? <div className="hero-eyebrow">{eyebrow}</div> : null}
          <h1 className="hero-title">{title}</h1>
          {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
        </div>
      </div>
      {image ? (
        <figcaption className="hero-credit">
          <a href={image.page} target="_blank" rel="noreferrer">
            {image.artist}, <cite>{image.title}</cite>, {image.date}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
