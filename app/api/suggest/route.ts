import { generateText } from 'ai'
import { localSuggestions, type SuggestionField } from '@/lib/local-suggestions'
import type { FormData } from '@/lib/types'

export const maxDuration = 30

const PROMPTS: Record<SuggestionField, (d: FormData) => string> = {
  companyName: () => 'Sugira 5 nomes de marca curtos, memoráveis e profissionais.',
  platform: (d) =>
    `Recomende a melhor plataforma (Lovable, Bolt, Lazy AI ou Cursor) para um ${
      d.projectType === 'app' ? 'aplicativo' : 'site'
    }. Dê 2 opções com uma justificativa curta cada.`,
  style: () =>
    'Sugira 2 ou 3 estilos visuais dentre: Estilo Apple, Neon, Neon Glow, Moderno, Minimalista, Premium. Responda apenas com os nomes.',
  colors: () =>
    'Sugira 2 ou 3 paletas dentre: Azul Foco, Natureza Calma, Energia Criativa, Tech Roxo, Sunset Laranja, Ocean Azul, Forest Verde, Royal Púrpura, Fire Vermelho, Gold Dourado, Cyber Neon, Dark Mode. Responda apenas com os nomes.',
  font: () =>
    'Sugira 2 ou 3 fontes dentre: Roboto, Poppins, Lato, Montserrat. Responda apenas com os nomes.',
  description: () => 'Escreva 2 descrições de projeto, cada uma com 2 a 3 frases, específicas e sem clichês.',
  audience: () => 'Descreva 3 opções de público-alvo específico, uma frase cada.',
  features: () => 'Liste de 5 a 7 funcionalidades principais, curtas (1 a 3 palavras cada).',
  requirements: () => 'Sugira 3 conjuntos de requisitos técnicos especiais, uma frase cada.',
  inspirations: () => 'Sugira 3 sites/apps de referência reais, com nome e uma qualidade em uma frase.',
}

export async function POST(req: Request) {
  let field: SuggestionField
  let data: FormData
  try {
    const body = await req.json()
    field = body.field
    data = body.data
    if (!field || !PROMPTS[field]) {
      return Response.json({ error: 'campo inválido' }, { status: 400 })
    }
  } catch {
    return Response.json({ error: 'requisição inválida' }, { status: 400 })
  }

  const fallback = localSuggestions(field, data)

  try {
    const context = [
      data.companyName && `Empresa: ${data.companyName}`,
      data.projectType && `Tipo: ${data.projectType === 'app' ? 'aplicativo' : 'site'}`,
      data.description && `Descrição: ${data.description}`,
      data.audience && `Público: ${data.audience}`,
    ]
      .filter(Boolean)
      .join('\n')

    const { text } = await generateText({
      model: 'openai/gpt-4o-mini',
      system:
        'Você ajuda a preencher um formulário de briefing de projeto em Português do Brasil. Responda SOMENTE com um array JSON de strings (ex.: ["opção 1","opção 2"]). Sem markdown, sem texto extra. Seja específico e evite clichês de IA.',
      prompt: `${PROMPTS[field](data)}\n\nContexto do projeto:\n${context || 'sem contexto ainda'}`,
      temperature: 0.8,
    })

    const cleaned = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
    const parsed = JSON.parse(cleaned)
    if (Array.isArray(parsed) && parsed.length > 0) {
      const suggestions = parsed.map((s) => String(s)).filter(Boolean).slice(0, 7)
      if (suggestions.length > 0) {
        return Response.json({ suggestions, source: 'ai' })
      }
    }
    return Response.json({ suggestions: fallback, source: 'local' })
  } catch {
    // Sem API configurada ou erro de rede: usa fallback local inteligente.
    return Response.json({ suggestions: fallback, source: 'local' })
  }
}
