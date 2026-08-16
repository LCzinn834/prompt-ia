'use client'

import { useMemo, useState } from 'react'
import {
  Copy,
  Check,
  Download,
  Pencil,
  RefreshCw,
  Plus,
  FileText,
  Calendar,
  Layers,
  Eye,
} from 'lucide-react'
import type { SavedPrompt } from '@/lib/types'
import { PLATFORMS } from '@/lib/options'
import { countWords } from '@/lib/prompt-generator'
import { cn } from '@/lib/utils'

interface PromptResultProps {
  prompt: SavedPrompt
  onContentChange: (content: string) => void
  onEditAnswers: () => void
  onRegenerate: () => void
  onNew: () => void
}

function Highlighted({ content }: { content: string }) {
  const lines = useMemo(() => content.split('\n'), [content])
  return (
    <pre className="pf-scroll max-h-[60vh] overflow-auto whitespace-pre-wrap break-words px-5 py-4 font-mono text-[13px] leading-relaxed">
      {lines.map((line, i) => {
        let cls = 'text-muted-foreground'
        if (/^={5,}/.test(line)) cls = 'text-border'
        else if (/^#\s/.test(line)) cls = 'text-foreground font-bold text-base'
        else if (/^##\s/.test(line)) cls = 'text-primary font-semibold'
        else if (/^###\s/.test(line)) cls = 'text-secondary font-semibold'
        else if (/^####\s/.test(line)) cls = 'text-accent font-medium'
        else if (/^\s*[-*]\s/.test(line)) cls = 'text-foreground/85'
        else if (/^>/.test(line)) cls = 'text-warning'
        else cls = 'text-foreground/80'
        return (
          <span key={i} className={cn('block', cls)}>
            {line || '\u00A0'}
          </span>
        )
      })}
    </pre>
  )
}

export function PromptResult({
  prompt,
  onContentChange,
  onEditAnswers,
  onRegenerate,
  onNew,
}: PromptResultProps) {
  const [copied, setCopied] = useState(false)
  const [editing, setEditing] = useState(false)

  const platformName = PLATFORMS.find((p) => p.value === prompt.platform)?.name ?? '—'
  const chars = prompt.content.length
  const words = countWords(prompt.content)
  const date = new Date(prompt.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível */
    }
  }

  function download() {
    const blob = new Blob([prompt.content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const safe = (prompt.companyName || 'prompt').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    a.href = url
    a.download = `${safe || 'prompt'}-promptforge.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="pf-fade-up space-y-5">
      {/* Cabeçalho do resultado */}
      <div className="rounded-2xl border border-success/25 bg-success/5 p-5">
        <div className="flex items-center gap-2 text-success">
          <Check className="size-5" />
          <span className="font-display text-lg font-bold">Seu prompt está pronto</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Meta icon={<FileText className="size-4" />} label="Projeto" value={prompt.companyName || '—'} />
          <Meta icon={<Layers className="size-4" />} label="Plataforma" value={platformName} />
          <Meta icon={<Layers className="size-4" />} label="Funcionalidades" value={String(prompt.featureCount)} />
          <Meta icon={<Calendar className="size-4" />} label="Criado em" value={date} />
        </div>
      </div>

      {/* Ações */}
      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-95"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? 'Prompt copiado!' : 'Copiar Prompt'}
        </button>
        <ActionButton onClick={download} icon={<Download className="size-4" />}>
          Baixar .TXT
        </ActionButton>
        <ActionButton onClick={() => setEditing((v) => !v)} icon={editing ? <Eye className="size-4" /> : <Pencil className="size-4" />}>
          {editing ? 'Visualizar' : 'Editar Prompt'}
        </ActionButton>
        <ActionButton onClick={onEditAnswers} icon={<Pencil className="size-4" />}>
          Editar Respostas
        </ActionButton>
        <ActionButton onClick={onRegenerate} icon={<RefreshCw className="size-4" />}>
          Gerar Novamente
        </ActionButton>
        <ActionButton onClick={onNew} icon={<Plus className="size-4" />}>
          Novo Prompt
        </ActionButton>
      </div>

      {/* Editor / visualização */}
      <div className="overflow-hidden rounded-2xl border border-border bg-background-secondary">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-destructive/70" />
            <span className="size-3 rounded-full bg-warning/70" />
            <span className="size-3 rounded-full bg-success/70" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">especificacao.md</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {chars.toLocaleString('pt-BR')} caracteres · {words.toLocaleString('pt-BR')} palavras
          </span>
        </div>
        {editing ? (
          <textarea
            value={prompt.content}
            onChange={(e) => onContentChange(e.target.value)}
            className="pf-scroll h-[60vh] w-full resize-none bg-transparent px-5 py-4 font-mono text-[13px] leading-relaxed text-foreground outline-none"
            spellCheck={false}
          />
        ) : (
          <Highlighted content={prompt.content} />
        )}
      </div>
    </div>
  )
}

function Meta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold text-foreground" title={value}>
        {value}
      </div>
    </div>
  )
}

function ActionButton({
  onClick,
  icon,
  children,
}: {
  onClick: () => void
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-card-hover"
    >
      {icon}
      {children}
    </button>
  )
}
