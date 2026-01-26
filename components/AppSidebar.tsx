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
        <div className="p-6">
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

          <nav className="space-y-3">
            {navigation.map((section) => {
              // Les scénarios doivent rester faciles d’accès depuis n’importe quelle page.
              // On garde donc cette branche toujours dépliée.
              const alwaysExpanded = section.path === '/campagne/scenarios'

              const sectionActive = isActive(section.path)

              return (
                <div key={section.path} className="space-y-1.5">
                  <Link
                    href={section.path}
                    className={[
                      'flex items-center rounded px-1.5 py-1 text-sm transition-colors',
                      sectionActive
                        ? 'text-ui-gold font-semibold'
                        : 'text-ui-text/85 hover:text-ui-gold'
                    ].join(' ')}
                    aria-current={sectionActive ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span className="min-w-0 truncate">{section.title}</span>
                  </Link>

                  {section.children && (alwaysExpanded || isExpanded(section.path)) ? (
                    <div className="ml-2 pl-2 border-l border-ui-gold/10 space-y-1.5">
                      {section.children.map((child) => {
                        const childActive = isActive(child.path)
                        return (
                          <div key={child.path} className="space-y-1">
                            <Link
                              href={child.path}
                              className={[
                                'flex items-center rounded px-1.5 py-0.5 text-[12px] leading-snug transition-colors',
                                childActive
                                  ? 'text-ui-gold font-semibold'
                                  : 'text-ui-text/75 hover:text-ui-gold/90'
                              ].join(' ')}
                              aria-current={childActive ? 'page' : undefined}
                              onClick={onClose}
                            >
                              <span className="min-w-0 truncate">{child.title}</span>
                            </Link>

                            {child.children && (alwaysExpanded || isExpanded(child.path)) ? (
                              <div className="ml-2 pl-2 border-l border-ui-gold/10 space-y-0.5">
                                {child.children.map((grandchild) => {
                                  const grandActive = pathname === grandchild.path
                                  return (
                                    <Link
                                      key={grandchild.path}
                                      href={grandchild.path}
                                      className={[
                                        'flex items-start rounded px-1.5 py-0.5 text-[11px] leading-snug transition-colors',
                                        grandActive
                                          ? 'text-ui-gold font-semibold'
                                          : 'text-ui-text/70 hover:text-ui-gold/85'
                                      ].join(' ')}
                                      aria-current={grandActive ? 'page' : undefined}
                                      onClick={onClose}
                                    >
                                      <span className="min-w-0 truncate">{grandchild.title}</span>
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

