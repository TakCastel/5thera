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
            {navigation.map((section) => (
              <div key={section.path} className="space-y-3">
                <Link
                  href={section.path}
                  className={[
                    'flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300',
                    isActive(section.path)
                      ? 'text-ui-gold'
                      : 'text-ui-muted hover:text-ui-gold'
                  ].join(' ')}
                  onClick={onClose}
                >
                  <span className="truncate">{section.title}</span>
                </Link>

                {section.children && isExpanded(section.path) ? (
                  <div className="ml-2 pl-4 border-l border-ui-gold/10 space-y-2">
                    {section.children.map((child) => (
                      <div key={child.path} className="space-y-2">
                        <Link
                          href={child.path}
                          className={[
                            'flex items-center text-[11px] transition-colors',
                            isActive(child.path)
                              ? 'text-ui-gold font-bold'
                              : 'text-ui-muted/70 hover:text-ui-gold/80'
                          ].join(' ')}
                          onClick={onClose}
                        >
                          <span className="truncate">{child.title}</span>
                        </Link>

                        {child.children && isExpanded(child.path) ? (
                          <div className="ml-2 pl-3 border-l border-ui-gold/5 space-y-1.5">
                            {child.children.map((grandchild) => (
                              <Link
                                key={grandchild.path}
                                href={grandchild.path}
                                className={[
                                  'flex items-center text-[10px] transition-colors',
                                  pathname === grandchild.path
                                    ? 'text-ui-gold'
                                    : 'text-ui-muted/50 hover:text-ui-gold/60'
                                ].join(' ')}
                                onClick={onClose}
                              >
                                <span className="truncate">{grandchild.title}</span>
                              </Link>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}

