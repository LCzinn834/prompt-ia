'use client'

import { useEffect, useRef, useState } from 'react'
import { Sparkles, Loader2, X } from 'lucide-react'
import { suggest } from '@/lib/ai-service'
import type { SuggestionField } from '@/lib/local-suggestions'
import type { FormData } from '@/lib/types'

interface SuggestButtonProps {
  label: string
  field: SuggestionField
  data: FormData
  onApply: (value: string) => void
}

export function SuggestButton({ label, field, data, onApply }: SuggestButtonProps) {
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<string[]>([])
  const [source, setSource] = useState<'ai' | 'local'>('local')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  async function run() {
    if (loading) return
    setLoading(true)
    setOpen(true)
    try {
      const res = await suggest(field, data)
      setItems(res.suggestions)
      setSource(res.source)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/20 disabled:opacity-60"
      >
        {loading ? <Loader2 className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5 text-primary" />}
        {label}
      </button>

      {open && (
        <div className="pf-fade-up absolute left-0 top-full z-30 mt-2 w-[min(20rem,80vw)] rounded-xl border border-border bg-popover p-2 shadow-xl shadow-black/40">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              {loading ? 'Gerando sugestões...' : source === 'ai' ? 'Sugestões da IA' : 'Sugestões'}
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar sugestões">
              <X className="size-3.5 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
          {loading ? (
            <div className="space-y-2 p-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-8 animate-pulse rounded-lg bg-card-hover" />
              ))}
            </div>
          ) : (
            <ul className="pf-scroll max-h-64 space-y-1 overflow-y-auto">
              {items.map((item, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => {
                      onApply(item)
                      setOpen(false)
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-card-hover"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
