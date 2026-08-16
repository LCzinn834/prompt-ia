import { TemplatesList } from '@/components/templates-list'

export default function ModelosPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8 sm:pt-12">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Modelos</h1>
        <p className="mt-1.5 text-pretty text-sm text-muted-foreground">
          Comece com um modelo pronto. Ele preenche o formulário e você ajusta o que quiser antes de gerar.
        </p>
      </header>
      <TemplatesList />
    </main>
  )
}
