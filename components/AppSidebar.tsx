'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChoixLangue } from './ChoixLangue'
import { navigation } from '@/lib/navigation'

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p)

export function AppSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = clean(usePathname() ?? '/')
  const isCurrent = (path: string) => pathname === path
  const isInside = (path: string) => path !== '/' && (pathname === path || pathname.startsWith(path + '/'))

  return (
    <>
      {open ? <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={onClose} /> : null}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 w-[min(19rem,88vw)] overflow-y-auto overscroll-contain border-r border-ui-gold/15 bg-ui-bg transition-[transform,visibility] lg:visible lg:translate-x-0',
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        ].join(' ')}
      >
        <div className="p-6">
          <div className="mb-8 flex items-start justify-between gap-3">
            <Link href="/" className="min-w-0" onClick={onClose}>
              <div className="text-xl font-bold leading-tight text-ui-text" style={{ fontFamily: 'Cinzel' }}>
                Au-delà de Nirn
              </div>
              <div className="mt-1 text-sm text-ui-muted">Campagne Elder Scrolls</div>
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ui-gold/25 lg:hidden"
              aria-label="Fermer le menu"
              onClick={onClose}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-ui-gold" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>

          <ChoixLangue className="-mt-4 mb-6" />

          <nav aria-label="Menu principal" className="space-y-9">
            {navigation.map((group) => (
              <div key={group.title}>
                <div className="text-base font-semibold text-ui-gold">{group.title}</div>
                {group.spoilers ? <div className="text-sm text-ui-muted">Joueurs, n’ouvrez pas</div> : null}
                <ul className="mt-2">
                  {group.items.map((item) => (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        onClick={onClose}
                        aria-current={isCurrent(item.path) ? 'page' : undefined}
                        className={`block py-2 text-base leading-snug lg:py-1.5 ${isInside(item.path) || isCurrent(item.path) ? 'text-[rgb(var(--ui-gold-bright))]' : 'text-ui-text/85 hover:text-ui-gold'}`}
                      >
                        {item.title}
                      </Link>
                      {item.children && isInside(item.path) ? (
                        <ul className="mb-2 border-l border-ui-gold/20 pl-3">
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <Link
                                href={child.path}
                                onClick={onClose}
                                aria-current={isCurrent(child.path) ? 'page' : undefined}
                                className={`block py-1.5 text-[0.95rem] leading-snug lg:py-1 ${isCurrent(child.path) ? 'text-[rgb(var(--ui-gold-bright))]' : 'text-ui-text/70 hover:text-ui-gold'}`}
                              >
                                {child.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}
