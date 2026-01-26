'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navigation } from '@/lib/navigation'

export function AppSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname() ?? ''

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/')
  const isExpanded = (path: string) => pathname.startsWith(path + '/') || pathname === path

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-ui-gold/10 bg-ui-bg transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        ].join(' ')}
      >
        <div className="p-8">
          <div className="flex items-start justify-between gap-3 mb-12">
            <Link href="/" className="block group min-w-0" onClick={onClose}>
              <div className="text-xl font-bold gold-gradient-text tracking-widest uppercase group-hover:opacity-80 transition-opacity truncate" style={{ fontFamily: 'Cinzel' }}>
                Beyond Nirn
              </div>
              <div className="text-[10px] text-ui-gold/40 uppercase tracking-[0.2em] mt-1 truncate">Campaign Guide</div>
            </Link>

            <button
              type="button"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-ui-gold/20 hover:bg-ui-gold/5"
              aria-label="Fermer la navigation"
              onClick={onClose}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-ui-gold/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>

          <nav className="space-y-6">
            {navigation.map((section) => {
              // Les scénarios doivent rester faciles d’accès depuis n’importe quelle page.
              // On garde donc cette branche toujours dépliée.
              const alwaysExpanded = section.path === '/campagne/scenarios'

              const sectionActive = isActive(section.path)

              return (
                <div key={section.path} className="space-y-3">
                  <Link
                    href={section.path}
                    className={[
                      'group relative flex items-center gap-3 rounded-md px-2 py-1 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-200',
                      sectionActive
                        ? 'text-ui-gold bg-ui-gold/10 ring-1 ring-ui-gold/15'
                        : 'text-ui-text/80 hover:text-ui-gold hover:bg-ui-gold/5'
                    ].join(' ')}
                    aria-current={sectionActive ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span
                      className={[
                        'absolute left-0 top-1/2 h-5 -translate-y-1/2 rounded-r-sm border-l-2 transition-opacity',
                        sectionActive ? 'border-ui-gold opacity-100' : 'border-ui-gold/0 opacity-0 group-hover:opacity-40'
                      ].join(' ')}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 truncate">{section.title}</span>
                  </Link>

                  {section.children && (alwaysExpanded || isExpanded(section.path)) ? (
                    <div className="ml-2 pl-4 border-l border-ui-gold/15 space-y-2">
                      {section.children.map((child) => {
                        const childActive = isActive(child.path)
                        return (
                          <div key={child.path} className="space-y-2">
                            <Link
                              href={child.path}
                              className={[
                                'group relative flex items-center gap-2 rounded-md px-2 py-1 text-[11px] tracking-wide transition-all duration-200',
                                childActive
                                  ? 'text-ui-gold font-bold bg-ui-gold/10 ring-1 ring-ui-gold/10'
                                  : 'text-ui-text/70 hover:text-ui-gold/90 hover:bg-ui-gold/5'
                              ].join(' ')}
                              aria-current={childActive ? 'page' : undefined}
                              onClick={onClose}
                            >
                              <span
                                className={[
                                  'h-1.5 w-1.5 rounded-full transition-colors',
                                  childActive ? 'bg-ui-gold' : 'bg-ui-gold/20 group-hover:bg-ui-gold/40'
                                ].join(' ')}
                                aria-hidden="true"
                              />
                              <span className="min-w-0 truncate">{child.title}</span>
                            </Link>

                            {child.children && (alwaysExpanded || isExpanded(child.path)) ? (
                              <div className="ml-2 pl-3 border-l border-ui-gold/10 space-y-1.5">
                                {child.children.map((grandchild) => {
                                  const grandActive = pathname === grandchild.path
                                  return (
                                    <Link
                                      key={grandchild.path}
                                      href={grandchild.path}
                                      className={[
                                        'group flex items-start gap-2 rounded-md px-2 py-1 text-[10px] leading-snug transition-all duration-200',
                                        grandActive
                                          ? 'text-ui-gold bg-ui-gold/10 ring-1 ring-ui-gold/10'
                                          : 'text-ui-text/60 hover:text-ui-gold/80 hover:bg-ui-gold/5'
                                      ].join(' ')}
                                      aria-current={grandActive ? 'page' : undefined}
                                      onClick={onClose}
                                    >
                                      <span
                                        className={[
                                          'mt-1 h-1 w-1 rounded-full transition-colors',
                                          grandActive ? 'bg-ui-gold' : 'bg-ui-gold/15 group-hover:bg-ui-gold/35'
                                        ].join(' ')}
                                        aria-hidden="true"
                                      />
                                      <span className="min-w-0 whitespace-normal">
                                        {grandchild.title}
                                      </span>
                                    </Link>
                                  )
                                })}
                              </div>
                            ) : null}
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}

