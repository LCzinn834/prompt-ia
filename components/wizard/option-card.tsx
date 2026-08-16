'use client'

import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OptionCardProps {
  title: string
  description?: string
  icon?: ReactNode
  selected: boolean
  onSelect: () => void
}

export function OptionCard({ title, description, icon, selected, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'group relative flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200',
        selected
          ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
          : 'border-border bg-card hover:border-white/15 hover:bg-card-hover',
      )}
    >
      {icon && (
        <span
          className={cn(
            'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors',
            selected ? 'bg-gradient-to-br from-primary to-secondary text-white' : 'bg-card-hover text-muted-foreground',
          )}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-foreground">{title}</span>
        </span>
        {description && <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{description}</span>}
      </span>
      <span
        className={cn(
          'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-all',
          selected ? 'border-primary bg-primary text-white' : 'border-border',
        )}
      >
        {selected && <Check className="size-3.5" />}
      </span>
    </button>
  )
}
