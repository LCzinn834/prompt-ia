'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Sparkles, Plus, Menu, X, LayoutGrid, FileText, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Criar Prompt', icon: Home },
  { href: '/meus-prompts', label: 'Meus Prompts', icon: FileText },
  { href: '/modelos', label: 'Modelos', icon: LayoutGrid },
]

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const goNew = () => {
    setOpen(false)
    // signal the generator to reset
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('pf-new', '1')
    }
    router.push('/')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25">
            <Sparkles className="size-5 text-white" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            PromptForge <span className="text-muted-foreground">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                isActive(item.href)
                  ? 'bg-card-hover text-foreground'
                  : 'text-muted-foreground hover:bg-card hover:text-foreground',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={goNew}
            className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.03] active:scale-95 sm:flex"
          >
            <Plus className="size-4" />
            Novo Prompt
          </button>
          <div
            aria-hidden
            className="hidden size-9 items-center justify-center rounded-full border border-border bg-card text-sm font-semibold text-muted-foreground sm:flex"
          >
            PF
          </div>
          <button
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {NAV.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-card-hover text-foreground'
                      : 'text-muted-foreground hover:bg-card hover:text-foreground',
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              )
            })}
            <button
              onClick={goNew}
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white"
            >
              <Plus className="size-4" />
              Novo Prompt
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
