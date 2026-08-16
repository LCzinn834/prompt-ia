'use client'

import { useEffect, useState } from 'react'
import { Check, Loader2, Sparkles } from 'lucide-react'

const STEPS = [
  'Analisando seu projeto...',
  'Organizando a identidade visual...',
  'Estruturando as funcionalidades...',
  'Finalizando o prompt...',
]

export function GeneratingOverlay({ onDone }: { onDone: () => void }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setActive(i + 1), (i + 1) * 550))
    })
    timers.push(setTimeout(onDone, STEPS.length * 550 + 400))
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  return (
    <div className="pf-fade-up flex flex-col items-center justify-center gap-8 py-16 text-center">
      <span className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-xl shadow-primary/30">
        <span className="pf-pulse-glow absolute inset-0 rounded-2xl bg-primary/40 blur-xl" />
        <Sparkles className="relative size-8 text-white" />
      </span>
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold">Gerando seu prompt</h2>
        <p className="text-sm text-muted-foreground">Transformando suas respostas em uma especificação completa.</p>
      </div>
      <ul className="w-full max-w-sm space-y-2.5 text-left">
        {STEPS.map((label, i) => {
          const done = active > i
          const current = active === i
          return (
            <li
              key={label}
              className={
                'flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all ' +
                (done
                  ? 'border-success/30 bg-success/10 text-foreground'
                  : current
                    ? 'border-primary/40 bg-primary/10 text-foreground'
                    : 'border-border bg-card text-muted-foreground')
              }
            >
              <span className="flex size-5 shrink-0 items-center justify-center">
                {done ? (
                  <Check className="size-4 text-success" />
                ) : current ? (
                  <Loader2 className="size-4 animate-spin text-primary" />
                ) : (
                  <span className="size-2 rounded-full bg-current opacity-40" />
                )}
              </span>
              {label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
