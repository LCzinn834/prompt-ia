'use client'

import { Globe, Smartphone, Heart, Zap, Wand2, Code2, Languages } from 'lucide-react'
import type { FormData, ProjectType, Platform, MultiLang } from '@/lib/types'
import { PLATFORMS, LANGUAGES, STYLES, COLOR_PRESETS, FONTS } from '@/lib/options'
import { QuestionShell, TextField, TextAreaField } from './fields'
import { OptionCard } from './option-card'
import { FeatureTags } from './feature-tags'
import { SuggestButton } from './suggest-button'

interface StepProps {
  step: number
  data: FormData
  update: (patch: Partial<FormData>) => void
}

const PLATFORM_ICONS: Record<Platform, React.ReactNode> = {
  lovable: <Heart className="size-5" />,
  bolt: <Zap className="size-5" />,
  lazy: <Wand2 className="size-5" />,
  cursor: <Code2 className="size-5" />,
}

/** Tenta casar uma sugestão textual com o valor de uma opção conhecida. */
function matchOption(suggestion: string, values: string[]): string | null {
  const s = suggestion.toLowerCase()
  const found = values.find((v) => s.includes(v.toLowerCase()))
  return found ?? null
}

export function Step({ step, data, update }: StepProps) {
  switch (step) {
    case 1:
      return (
        <QuestionShell
          step={1}
          title="Qual o nome da empresa?"
          helper="Esse nome será usado como base para toda a especificação."
          action={
            <SuggestButton
              label="Sugerir Nome com IA"
              field="companyName"
              data={data}
              onApply={(v) => update({ companyName: v.replace(/^[-•\d.\s]+/, '').trim() })}
            />
          }
        >
          <TextField
            value={data.companyName}
            onChange={(v) => update({ companyName: v })}
            placeholder="Digite o nome da empresa ou projeto"
          />
        </QuestionShell>
      )

    case 2:
      return (
        <QuestionShell step={2} title="O que você deseja criar?" helper="Selecione uma opção.">
          <div className="grid gap-3 sm:grid-cols-2">
            <OptionCard
              title="Desejo criar um Site"
              description="Presença digital, institucional ou de conversão."
              icon={<Globe className="size-5" />}
              selected={data.projectType === 'site'}
              onSelect={() => update({ projectType: 'site' as ProjectType })}
            />
            <OptionCard
              title="Desejo criar um App"
              description="Aplicativo com login, dashboard e funcionalidades."
              icon={<Smartphone className="size-5" />}
              selected={data.projectType === 'app'}
              onSelect={() => update({ projectType: 'app' as ProjectType })}
            />
          </div>
        </QuestionShell>
      )

    case 3:
      return (
        <QuestionShell
          step={3}
          title="Escolha sua plataforma de criação"
          helper="Cada plataforma tem forças diferentes para seu tipo de projeto."
          action={
            <SuggestButton
              label="Recomendar Plataforma"
              field="platform"
              data={data}
              onApply={(v) => {
                const match = matchOption(v, PLATFORMS.map((p) => p.name))
                const found = PLATFORMS.find((p) => p.name === match)
                if (found) update({ platform: found.value })
              }}
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {PLATFORMS.map((p) => (
              <OptionCard
                key={p.value}
                title={p.name}
                description={p.description}
                icon={PLATFORM_ICONS[p.value]}
                selected={data.platform === p.value}
                onSelect={() => update({ platform: p.value })}
              />
            ))}
          </div>
        </QuestionShell>
      )

    case 4:
      return (
        <QuestionShell
          step={4}
          title="Escolha o idioma principal do conteúdo"
          helper="Português (Brasil) é o padrão."
        >
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {LANGUAGES.map((lang) => {
              const selected = data.language === lang
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => update({ language: lang })}
                  aria-pressed={selected}
                  className={
                    'flex items-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-medium transition-all ' +
                    (selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-card text-muted-foreground hover:bg-card-hover hover:text-foreground')
                  }
                >
                  <Languages className="size-4 shrink-0 opacity-70" />
                  {lang}
                </button>
              )
            })}
          </div>
        </QuestionShell>
      )

    case 5:
      return (
        <QuestionShell step={5} title="O site terá suporte a múltiplos idiomas?">
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <OptionCard
                title="Apenas um idioma"
                description="Site em um único idioma, sem botão de troca."
                selected={data.multiLang === 'single'}
                onSelect={() => update({ multiLang: 'single' as MultiLang })}
              />
              <OptionCard
                title="Múltiplos idiomas"
                description="Site internacional com botão para trocar idioma."
                selected={data.multiLang === 'multi'}
                onSelect={() => update({ multiLang: 'multi' as MultiLang })}
              />
            </div>
            {data.multiLang === 'multi' && (
              <div className="pf-fade-up space-y-2 rounded-xl border border-border bg-card p-4">
                <label className="text-sm font-medium text-foreground">Quais idiomas?</label>
                <TextField
                  value={data.extraLanguages}
                  onChange={(v) => update({ extraLanguages: v })}
                  placeholder="Ex.: Português, Inglês, Espanhol"
                />
              </div>
            )}
          </div>
        </QuestionShell>
      )

    case 6:
      return (
        <QuestionShell
          step={6}
          title="Qual será a identidade visual?"
          helper="Isso define o tom estético de toda a especificação."
          action={
            <SuggestButton
              label="Sugerir Estilo com IA"
              field="style"
              data={data}
              onApply={(v) => {
                const match = matchOption(v, STYLES.map((s) => s.value))
                if (match) update({ style: match })
              }}
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STYLES.map((s) => (
              <OptionCard
                key={s.value}
                title={s.name}
                description={s.description}
                selected={data.style === s.value}
                onSelect={() => update({ style: s.value })}
              />
            ))}
          </div>
        </QuestionShell>
      )

    case 7:
      return (
        <QuestionShell
          step={7}
          title="Quais serão as cores principais?"
          action={
            <SuggestButton
              label="Sugerir Cores com IA"
              field="colors"
              data={data}
              onApply={(v) => {
                const match = matchOption(v, COLOR_PRESETS.map((c) => c.value))
                if (match) update({ colorScheme: match })
              }}
            />
          }
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {COLOR_PRESETS.map((c) => {
                const selected = data.colorScheme === c.value
                return (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => update({ colorScheme: c.value })}
                    aria-pressed={selected}
                    className={
                      'flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ' +
                      (selected
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-card hover:bg-card-hover')
                    }
                  >
                    <span className="flex -space-x-1.5">
                      <span className="size-5 rounded-full border border-black/20" style={{ background: c.primary }} />
                      <span className="size-5 rounded-full border border-black/20" style={{ background: c.secondary }} />
                    </span>
                    <span className="min-w-0 truncate text-sm font-medium text-foreground">{c.name}</span>
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => update({ colorScheme: 'Personalizado' })}
                aria-pressed={data.colorScheme === 'Personalizado'}
                className={
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ' +
                  (data.colorScheme === 'Personalizado'
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:bg-card-hover')
                }
              >
                <span
                  className="size-5 rounded-full border border-black/20"
                  style={{ background: 'conic-gradient(from 0deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #8b5cf6, #ef4444)' }}
                />
                <span className="text-sm font-medium text-foreground">Personalizado</span>
              </button>
            </div>

            {data.colorScheme === 'Personalizado' && (
              <div className="pf-fade-up grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
                {(
                  [
                    ['primary', 'Cor primária'],
                    ['secondary', 'Cor secundária'],
                    ['background', 'Cor de fundo'],
                    ['text', 'Cor dos textos'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">{label}</label>
                    <div className="flex items-center gap-2 rounded-lg border border-input bg-background p-1.5">
                      <input
                        type="color"
                        value={data.customColors[key]}
                        onChange={(e) => update({ customColors: { ...data.customColors, [key]: e.target.value } })}
                        aria-label={label}
                        className="size-8 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0"
                      />
                      <input
                        value={data.customColors[key]}
                        onChange={(e) => update({ customColors: { ...data.customColors, [key]: e.target.value } })}
                        className="w-full bg-transparent font-mono text-sm uppercase text-foreground outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </QuestionShell>
      )

    case 8:
      return (
        <QuestionShell
          step={8}
          title="Qual fonte para a interface?"
          action={
            <SuggestButton
              label="Sugerir Fonte com IA"
              field="font"
              data={data}
              onApply={(v) => {
                const match = matchOption(v, FONTS.map((f) => f.value))
                if (match) update({ font: match })
              }}
            />
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {FONTS.map((f) => (
              <OptionCard
                key={f.value}
                title={f.name}
                description={f.description}
                selected={data.font === f.value}
                onSelect={() => update({ font: f.value })}
              />
            ))}
          </div>
        </QuestionShell>
      )

    case 9:
      return (
        <QuestionShell
          step={9}
          title="Descreva brevemente seu projeto"
          helper="Quanto mais claro o objetivo, mais preciso será o prompt."
          action={
            <SuggestButton
              label="Sugerir Descrição com IA"
              field="description"
              data={data}
              onApply={(v) => update({ description: v })}
            />
          }
        >
          <TextAreaField
            value={data.description}
            onChange={(v) => update({ description: v })}
            placeholder="Explique o que é seu projeto, qual problema resolve e qual experiência deseja oferecer."
            rows={6}
            maxLength={1200}
          />
        </QuestionShell>
      )

    case 10:
      return (
        <QuestionShell
          step={10}
          title="Quem é seu público-alvo?"
          action={
            <SuggestButton
              label="Sugerir Público com IA"
              field="audience"
              data={data}
              onApply={(v) => update({ audience: v })}
            />
          }
        >
          <TextAreaField
            value={data.audience}
            onChange={(v) => update({ audience: v })}
            placeholder="Ex.: homens e mulheres de 18 a 60 anos, empresários, estudantes, clientes de academia..."
            rows={4}
            maxLength={600}
          />
        </QuestionShell>
      )

    case 11:
      return (
        <QuestionShell
          step={11}
          title="Quais funcionalidades principais você precisa?"
          helper="Separe por vírgulas ou adicione uma a uma. Elas viram seções detalhadas no prompt."
          action={
            <SuggestButton
              label="Sugerir Funcionalidades"
              field="features"
              data={data}
              onApply={(v) => {
                const clean = v.replace(/^[-•\d.\s]+/, '').split('—')[0].trim()
                if (clean && !data.features.some((f) => f.toLowerCase() === clean.toLowerCase())) {
                  update({ features: [...data.features, clean] })
                }
              }}
            />
          }
        >
          <FeatureTags
            value={data.features}
            onChange={(features) => update({ features })}
            placeholder="Ex.: catálogo, login, agendamento, pagamentos, WhatsApp..."
          />
        </QuestionShell>
      )

    case 12:
      return (
        <QuestionShell
          step={12}
          title="Há algum requisito especial ou funcionalidade única?"
          helper="Integrações, APIs, regras de negócio ou qualquer detalhe importante."
          action={
            <SuggestButton
              label="Sugerir Requisitos"
              field="requirements"
              data={data}
              onApply={(v) => update({ requirements: v })}
            />
          }
        >
          <TextAreaField
            value={data.requirements}
            onChange={(v) => update({ requirements: v })}
            placeholder="Ex.: integração com WhatsApp, Google Maps, pagamentos, login, banco de dados, painel administrativo..."
            rows={5}
            maxLength={800}
          />
        </QuestionShell>
      )

    case 13:
      return (
        <QuestionShell
          step={13}
          title="Tem algum exemplo como inspiração?"
          helper="Cole links ou descreva sites/apps que você admira."
          action={
            <SuggestButton
              label="Sugerir Inspirações"
              field="inspirations"
              data={data}
              onApply={(v) =>
                update({ inspirations: data.inspirations ? `${data.inspirations}\n${v}` : v })
              }
            />
          }
        >
          <TextAreaField
            value={data.inspirations}
            onChange={(v) => update({ inspirations: v })}
            placeholder="Cole um ou mais links, um por linha, ou descreva as referências."
            rows={4}
            maxLength={800}
          />
        </QuestionShell>
      )

    default:
      return null
  }
}
