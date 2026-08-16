import type { SuggestionField } from './local-suggestions'
import { localSuggestions } from './local-suggestions'
import type { FormData } from './types'

export interface SuggestResult {
  suggestions: string[]
  source: 'ai' | 'local'
}

/**
 * Camada de serviço de IA. Tenta a rota /api/suggest (que usa o AI Gateway);
 * se falhar, cai para as sugestões locais inteligentes. Nunca retorna vazio.
 */
export async function suggest(field: SuggestionField, data: FormData): Promise<SuggestResult> {
  try {
    const res = await fetch('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ field, data }),
    })
    if (!res.ok) throw new Error('request failed')
    const json = (await res.json()) as SuggestResult
    if (json.suggestions?.length) return json
    throw new Error('empty')
  } catch {
    return { suggestions: localSuggestions(field, data), source: 'local' }
  }
}
