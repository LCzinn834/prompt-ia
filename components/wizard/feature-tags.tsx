'use client'

import { useState, type KeyboardEvent } from 'react'
import { X, Plus } from 'lucide-react'

interface FeatureTagsProps {
  value: string[]
  onChange: (features: string[]) => void
  placeholder?: string
}

export function FeatureTags({ value, onChange, placeholder }: FeatureTagsProps) {
  const [input, setInput] = useState('')

  function addFromInput(raw: string) {
    const parts = raw
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
    if (parts.length === 0) return
    const next = [...value]
    for (const p of parts) {
      if (!next.some((f) => f.toLowerCase() === p.toLowerCase())) next.push(p)
    }
    onChange(next)
    setInput('')
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addFromInput(input)
    } else if (e.key === 'Backspace' && input === '' && value.length > 0) {
      onChange(value.slice(0, -1))
    }
  }

  function remove(tag: string) {
    onChange(value.filter((f) => f !== tag))
  }

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 py-1 pl-3 pr-1.5 text-sm text-foreground"
            >
              {tag}
              <button
                type="button"
                onClick={() => remove(tag)}
                aria-label={`Remover ${tag}`}
                className="flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-card-hover hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => addFromInput(input)}
          placeholder={placeholder ?? 'Digite e pressione Enter ou vírgula'}
          className="min-w-0 flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
        <button
          type="button"
          onClick={() => addFromInput(input)}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-card-hover"
        >
          <Plus className="size-4" />
          Adicionar
        </button>
      </div>
    </div>
  )
}
