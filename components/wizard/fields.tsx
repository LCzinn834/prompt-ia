'use client'

import type { ReactNode } from 'react'

export function QuestionShell({
  step,
  title,
  helper,
  action,
  children,
}: {
  step: number
  title: string
  helper?: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="pf-fade-up space-y-5">
      <div className="space-y-2">
        <span className="inline-flex items-center rounded-md bg-card-hover px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Pergunta {step}
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h2>
        {helper && <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{helper}</p>}
      </div>
      {action && <div>{action}</div>}
      <div>{children}</div>
    </div>
  )
}

export function TextField({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
    />
  )
}

export function TextAreaField({
  value,
  onChange,
  placeholder,
  rows = 5,
  maxLength = 1000,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
  maxLength?: number
}) {
  return (
    <div className="space-y-1.5">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
        placeholder={placeholder}
        rows={rows}
        className="pf-scroll w-full resize-y rounded-xl border border-input bg-background px-4 py-3.5 text-base leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
      />
      <div className="text-right text-xs text-muted-foreground">
        {value.length} / {maxLength} caracteres
      </div>
    </div>
  )
}
