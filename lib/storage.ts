import type { FormData, SavedPrompt } from './types'

const KEY = 'promptforge:prompts'
const DRAFT_KEY = 'promptforge:draft'

export function getPrompts(): SavedPrompt[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as SavedPrompt[]
    return Array.isArray(parsed) ? parsed.sort((a, b) => b.createdAt - a.createdAt) : []
  } catch {
    return []
  }
}

export function savePrompt(prompt: SavedPrompt): void {
  if (typeof window === 'undefined') return
  const all = getPrompts().filter((p) => p.id !== prompt.id)
  all.unshift(prompt)
  window.localStorage.setItem(KEY, JSON.stringify(all))
}

export function deletePrompt(id: string): void {
  if (typeof window === 'undefined') return
  const all = getPrompts().filter((p) => p.id !== id)
  window.localStorage.setItem(KEY, JSON.stringify(all))
}

export function getPrompt(id: string): SavedPrompt | undefined {
  return getPrompts().find((p) => p.id === id)
}

export function saveDraft(data: FormData): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data))
  } catch {
    /* ignore quota errors */
  }
}

export function getDraft(): FormData | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY)
    return raw ? (JSON.parse(raw) as FormData) : null
  } catch {
    return null
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(DRAFT_KEY)
}

export function createId(): string {
  return `pf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}
