'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Sparkles, AlertCircle } from 'lucide-react'
import type { FormData, SavedPrompt } from '@/lib/types'
import { emptyFormData } from '@/lib/types'
import { TOTAL_STEPS } from '@/lib/options'
import { generatePrompt } from '@/lib/prompt-generator'
import { savePrompt, saveDraft, getDraft, clearDraft, createId } from '@/lib/storage'
import { ProgressBar } from './wizard/progress-bar'
import { Step } from './wizard/steps'
import { GeneratingOverlay } from './generating-overlay'
import { PromptResult } from './prompt-result'

type Phase = 'form' | 'generating' | 'result'

interface Missing {
  step: number
  label: string
}

function validate(data: FormData): Missing[] {
  const missing: Missing[] = []
  if (!data.companyName.trim()) missing.push({ step: 1, label: 'Nome da empresa' })
  if (!data.projectType) missing.push({ step: 2, label: 'Tipo de projeto (site ou app)' })
  if (!data.description.trim()) missing.push({ step: 9, label: 'Descrição do projeto' })
  return missing
}

export function PromptGenerator() {
  const [phase, setPhase] = useState<Phase>('form')
  const [step, setStep] = useState(1)
  const [data, setData] = useState<FormData>(emptyFormData)
  const [errors, setErrors] = useState<Missing[]>([])
  const [current, setCurrent] = useState<SavedPrompt | null>(null)
  const hydrated = useRef(false)

  // Hidratação: template pendente, sinal de "novo" ou rascunho salvo.
  useEffect(() => {
    if (hydrated.current) return
    hydrated.current = true
    if (typeof window === 'undefined') return

    if (window.sessionStorage.getItem('pf-new')) {
      window.sessionStorage.removeItem('pf-new')
      clearDraft()
      setData(emptyFormData)
      return
    }
    const tpl = window.sessionStorage.getItem('pf-template')
    if (tpl) {
      window.sessionStorage.removeItem('pf-template')
      try {
        setData({ ...emptyFormData, ...(JSON.parse(tpl) as FormData) })
        return
      } catch {
        /* ignore */
      }
    }
    const draft = getDraft()
    if (draft) setData(draft)
  }, [])

  // Persistir rascunho.
  useEffect(() => {
    if (!hydrated.current) return
    if (phase === 'form') saveDraft(data)
  }, [data, phase])

  const update = useCallback((patch: Partial<FormData>) => {
    setData((prev) => ({ ...prev, ...patch }))
    setErrors([])
  }, [])

  function next() {
    if (step < TOTAL_STEPS) setStep((s) => s + 1)
    scrollTop()
  }
  function back() {
    if (step > 1) setStep((s) => s - 1)
    scrollTop()
  }
  function scrollTop() {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function generate() {
    const missing = validate(data)
    if (missing.length > 0) {
      setErrors(missing)
      setStep(missing[0].step)
      scrollTop()
      return
    }
    setErrors([])
    setPhase('generating')
  }

  const finishGenerating = useCallback(() => {
    const content = generatePrompt(data)
    const prompt: SavedPrompt = {
      id: current?.id ?? createId(),
      companyName: data.companyName.trim(),
      platform: data.platform,
      featureCount: data.features.filter((f) => f.trim()).length,
      createdAt: Date.now(),
      content,
      formData: data,
    }
    savePrompt(prompt)
    setCurrent(prompt)
    clearDraft()
    setPhase('result')
    scrollTop()
  }, [data, current])

  function onContentChange(content: string) {
    if (!current) return
    const updated = { ...current, content }
    setCurrent(updated)
    savePrompt(updated)
  }

  function editAnswers() {
    setPhase('form')
    setStep(1)
    scrollTop()
  }
  function regenerate() {
    setPhase('generating')
  }
  function newPrompt() {
    setData(emptyFormData)
    setCurrent(null)
    setErrors([])
    setStep(1)
    clearDraft()
    setPhase('form')
    scrollTop()
  }

  if (phase === 'result' && current) {
    return (
      <PromptResult
        prompt={current}
        onContentChange={onContentChange}
        onEditAnswers={editAnswers}
        onRegenerate={regenerate}
        onNew={newPrompt}
      />
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      {phase === 'generating' ? (
        <GeneratingOverlay onDone={finishGenerating} />
      ) : (
        <>
          <div className="mb-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold">Responda às perguntas abaixo</h2>
              <p className="text-sm text-muted-foreground">
                Quanto mais detalhadas forem suas respostas, mais completo será o prompt gerado.
              </p>
            </div>
            <ProgressBar current={step} total={TOTAL_STEPS} />
          </div>

          {errors.length > 0 && (
            <div className="pf-fade-up mb-5 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div>
                <p className="font-medium text-foreground">Complete os campos essenciais para gerar o prompt:</p>
                <ul className="mt-1 list-disc pl-4 text-muted-foreground">
                  {errors.map((e) => (
                    <li key={e.step}>{e.label}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="min-h-[280px]">
            <Step step={step} data={data} update={update} />
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
            <button
              onClick={back}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-card-hover disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
              Voltar
            </button>

            {step < TOTAL_STEPS ? (
              <button
                onClick={next}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-95"
              >
                Continuar
                <ArrowRight className="size-4" />
              </button>
            ) : (
              <button
                onClick={generate}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-[1.02] active:scale-95"
              >
                <Sparkles className="size-4" />
                Gerar Prompt
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
