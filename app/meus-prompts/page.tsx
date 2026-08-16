import { SavedPromptsList } from '@/components/saved-prompts-list'

export default function MeusPromptsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8 sm:pt-12">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Meus Prompts</h1>
        <p className="mt-1.5 text-pretty text-sm text-muted-foreground">
          Todos os prompts que você gerou ficam salvos aqui neste navegador.
        </p>
      </header>
      <SavedPromptsList />
    </main>
  )
}
