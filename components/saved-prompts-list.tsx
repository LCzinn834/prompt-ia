'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Copy, Check, Trash2, FileText, Plus, Calendar, Layers } from 'lucide-react'
import type { SavedPrompt } from '@/lib/types'
import { getPrompts, deletePrompt } from '@/lib/storage'
import { PLATFORM_LABELS } from '@/lib/options'

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function SavedPromptsList() {
  const [prompts, setPrompts] = useState<SavedPrompt[]>([])
  const [ready, setReady] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    setPrompts(getPrompts())
    setReady(true)
  }, [])

  function handleDelete(id: string) {
    deletePrompt(id)
    setPrompts((prev) => prev.filter((p) => p.id !== id))
    if (openId === id) setOpenId(null)
  }

  async function handleCopy(p: SavedPrompt) {
    try {
      await navigator.clipboard.writeText(p.content)
      setCopiedId(p.id)
      setTimeout(() => setCopiedId((c) => (c === p.id ? null : c)), 2000)
    } catch {
      /* ignore */
    }
  }

  if (!ready) return null

  if (prompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 px-6 py-20 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <FileText className="size-7" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Nenhum prompt salvo ainda</h2>
        <p className="mt-1 max-w-sm text-pretty text-sm text-muted-foreground">
          Gere seu primeiro prompt profissional e ele aparecerá aqui para você reutilizar quando quiser.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          <Plus className="size-4" />
          Criar prompt
        </Link>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {prompts.map((p) => {
        const open = openId === p.id
        return (
          <li
            key={p.id}
            className="overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/40"
          >
            <div className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-semibold text-foreground">
                  {p.companyName || 'Projeto sem nome'}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    {formatDate(p.createdAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="size-3.5" />
                    {p.featureCount} recurso{p.featureCount === 1 ? '' : 's'}
                  </span>
                  {p.platform !== '' && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                      {PLATFORM_LABELS[p.platform]}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(p)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground transition hover:border-primary/40"
                >
                  {copiedId === p.id ? (
                    <>
                      <Check className="size-3.5 text-primary" /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" /> Copiar
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : p.id)}
                  className="rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground transition hover:border-primary/40"
                >
                  {open ? 'Ocultar' : 'Ver'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  aria-label="Excluir prompt"
                  className="rounded-lg border border-border bg-secondary p-2 text-muted-foreground transition hover:border-destructive/50 hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
            {open && (
              <pre className="max-h-96 overflow-auto border-t border-border bg-background/60 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                {p.content}
              </pre>
            )}
          </li>
        )
      })}
    </ul>
  )
}
