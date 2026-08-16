'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, LayoutTemplate } from 'lucide-react'
import { TEMPLATES, templateToFormData } from '@/lib/templates'
import type { Template } from '@/lib/templates'

export function TemplatesList() {
  const router = useRouter()

  function useTemplate(t: Template) {
    const data = templateToFormData(t)
    window.sessionStorage.setItem('pf-template', JSON.stringify(data))
    router.push('/')
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => useTemplate(t)}
          className="group flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-5 text-left transition hover:border-primary/50 hover:bg-card/80"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
            <LayoutTemplate className="size-5" />
          </span>
          <span className="flex-1">
            <span className="block text-base font-semibold text-foreground">{t.name}</span>
            <span className="mt-1 block text-pretty text-sm text-muted-foreground">{t.tagline}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            Usar modelo
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </button>
      ))}
    </div>
  )
}
