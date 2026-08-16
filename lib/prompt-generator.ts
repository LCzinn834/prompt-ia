import type { FormData, Platform } from './types'
import { COLOR_PRESETS, PLATFORMS } from './options'
import { buildFeatureSpecs } from './feature-specs'

const PLATFORM_LABEL: Record<Platform, string> = {
  lovable: 'Lovable',
  bolt: 'Bolt',
  lazy: 'Lazy AI',
  cursor: 'Cursor',
}

function resolveColors(data: FormData) {
  if (data.colorScheme === 'Personalizado') {
    return {
      name: 'Personalizado',
      primary: data.customColors.primary,
      secondary: data.customColors.secondary,
      background: data.customColors.background,
      text: data.customColors.text,
    }
  }
  const preset = COLOR_PRESETS.find((p) => p.value === data.colorScheme)
  if (preset) return preset
  // fallback coerente
  return {
    name: data.colorScheme || 'Dark Mode',
    primary: '#6366F1',
    secondary: '#8B5CF6',
    background: '#07070D',
    text: '#FFFFFF',
  }
}

function effectsForStyle(style: string): string {
  const s = style.toLowerCase()
  if (s.includes('neon glow'))
    return 'Brilhos suaves (\`box-shadow\` colorido), realces luminosos em bordas e hover, contraste alto sobre fundo escuro. Usar o glow com moderação para não cansar.'
  if (s.includes('neon'))
    return 'Acentos vibrantes, bordas destacadas e detalhes luminosos pontuais sobre base escura, mantendo a leitura confortável.'
  if (s.includes('apple'))
    return 'Vidro fosco sutil, transições suaves, muito espaço em branco e sombras discretas. Nada de excessos.'
  if (s.includes('minimal'))
    return 'Sem ornamentos: foco em tipografia, espaçamento e hierarquia. Sombras quase imperceptíveis.'
  if (s.includes('premium'))
    return 'Detalhes refinados, contraste elegante, microtransições precisas e uso pontual de gradientes.'
  return 'Transições suaves, sombras discretas e microinterações elegantes coerentes com a identidade escolhida.'
}

function line(char = '=', len = 60) {
  return char.repeat(len)
}

export function generatePrompt(data: FormData): string {
  const platformLabel = data.platform ? PLATFORM_LABEL[data.platform as Platform] : 'a plataforma escolhida'
  const kind = data.projectType === 'app' ? 'aplicativo' : 'site'
  const kindUpper = data.projectType === 'app' ? 'APLICATIVO' : 'SITE'
  const isSite = data.projectType !== 'app'
  const colors = resolveColors(data)
  const font = data.font || 'Inter'
  const company = data.companyName.trim() || 'o projeto'
  const features = data.features.filter((f) => f.trim())
  const featureSpecs = buildFeatureSpecs(features)

  const platformDesc = PLATFORMS.find((p) => p.value === data.platform)?.description

  const out: string[] = []

  // Cabeçalho
  out.push(`# ${company.toUpperCase()} — Especificação Completa para ${platformLabel}`)
  out.push('')
  out.push(
    `Crie um ${kind} PROFISSIONAL e PREMIUM para **${company}**, com o estilo visual "${data.style || 'Moderno'}" e execução de nível SaaS. O resultado deve ser totalmente funcional, responsivo e pronto para produção — sem conteúdo genérico, sem lorem ipsum e sem placeholders.`,
  )
  if (platformDesc) {
    out.push('')
    out.push(`> Plataforma alvo: **${platformLabel}** — ${platformDesc}`)
  }
  out.push('')

  // Contexto
  out.push(line())
  out.push('## CONTEXTO DO PROJETO')
  out.push(line())
  out.push('')
  out.push(`**Descrição:** ${data.description.trim() || 'Não informada — inferir a partir do nome e das funcionalidades.'}`)
  out.push('')
  out.push(`**Público-alvo:** ${data.audience.trim() || 'Não informado — adotar tom profissional e acessível.'}`)
  out.push('')
  out.push(`**Idioma principal do conteúdo:** ${data.language}`)
  out.push('')
  if (data.multiLang === 'multi') {
    out.push(
      `**Suporte multilíngue:** SIM. Implementar seletor de idioma no header, com persistência da escolha. Idiomas: ${
        data.extraLanguages.trim() || 'definir a partir do idioma principal e do público'
      }.`,
    )
  } else {
    out.push('**Suporte multilíngue:** NÃO. Site em idioma único, sem botão de troca.')
  }
  out.push('')

  // Design System
  out.push(line())
  out.push('## 1. DESIGN SYSTEM COMPLETO')
  out.push(line())
  out.push('')
  out.push('### Cores')
  out.push('')
  out.push(`- **Primária:** \`${colors.primary}\``)
  out.push(`- **Secundária:** \`${colors.secondary}\``)
  out.push(`- **Background:** \`${colors.background}\``)
  out.push(`- **Texto:** \`${colors.text}\``)
  out.push('- **Estados:** Success `#22C55E`, Warning `#F59E0B`, Error `#EF4444`, Info `#3B82F6`')
  out.push(
    `- **Gradientes:** derivar gradientes coerentes entre \`${colors.primary}\` e \`${colors.secondary}\` (ex.: 135deg) para CTAs e destaques. Garantir contraste AA do texto sobre o gradiente.`,
  )
  out.push('')
  out.push('### Tipografia')
  out.push('')
  out.push(`- **Fonte:** ${font} (importar via Google Fonts / next/font).`)
  out.push('- **Escala** (desktop → mobile · peso · line-height):')
  out.push('  - Display: 64px → 40px · 700 · 1.05 · letter-spacing -0.02em')
  out.push('  - H1: 48px → 32px · 700 · 1.1')
  out.push('  - H2: 36px → 26px · 600 · 1.2')
  out.push('  - H3: 24px → 20px · 600 · 1.3')
  out.push('  - Body: 16px → 16px · 400 · 1.6')
  out.push('  - Small: 14px → 14px · 400 · 1.5')
  out.push('')
  out.push('### Espaçamento')
  out.push('')
  out.push('- Container máximo: 1200–1280px, centralizado.')
  out.push('- Padding lateral: 16px (mobile), 24px (tablet), 32px+ (desktop).')
  out.push('- Espaçamento entre seções: 80–120px (desktop), 48–64px (mobile).')
  out.push('- Usar escala consistente de gaps (4, 8, 12, 16, 24, 32, 48).')
  out.push('')
  out.push('### Bordas e Raio')
  out.push('')
  out.push('- Inputs e botões: 10–12px · Cards: 16px · Modais: 20px · Avatar: circular.')
  out.push('- Borda sutil: 1px com baixa opacidade sobre o background.')
  out.push('')
  out.push('### Sombras')
  out.push('')
  out.push('- `sm`: elevação leve em hover de itens pequenos.')
  out.push('- `md`: cards padrão. · `lg`: elementos flutuantes/dropdowns. · `xl`: modais e destaques.')
  out.push('')
  out.push('### Efeitos e Identidade')
  out.push('')
  out.push(`- Estilo "${data.style || 'Moderno'}": ${effectsForStyle(data.style)}`)
  out.push('')

  // Estrutura
  out.push(line())
  out.push(`## 2. ESTRUTURA DO ${kindUpper}`)
  out.push(line())
  out.push('')
  out.push('### Header / Navegação')
  out.push('')
  out.push('- Logo à esquerda, navegação central/direita e CTA principal em destaque.')
  out.push('- Comportamento no scroll: header fixo com leve mudança de fundo/altura ao rolar.')
  out.push('- Mobile: menu em drawer/hambúrguer com navegação vertical e CTA no final.')
  if (data.multiLang === 'multi') out.push('- Incluir seletor de idioma acessível no header.')
  out.push('')
  out.push('### Hero')
  out.push('')
  out.push('- Badge curto de posicionamento, headline forte e subtítulo objetivo.')
  out.push('- CTA principal (ação central) e CTA secundário (saber mais).')
  out.push(`- Elemento visual (mockup/imagem) coerente com "${company}". Sem prova social inventada — incluir apenas se o usuário fornecer dados reais.`)
  out.push('')

  // Seções por funcionalidade
  out.push('### Seções Principais (por funcionalidade)')
  out.push('')
  if (featureSpecs.length === 0) {
    out.push('Nenhuma funcionalidade específica informada. Definir seções essenciais a partir da descrição e do público-alvo, mantendo o escopo enxuto.')
    out.push('')
  } else {
    featureSpecs.forEach((spec, i) => {
      out.push(`#### ${i + 1}. ${spec.title}`)
      out.push('')
      out.push(spec.body)
      out.push('')
    })
  }

  // Requisitos especiais
  if (data.requirements.trim()) {
    out.push(line())
    out.push('## 3. REQUISITOS ESPECIAIS')
    out.push(line())
    out.push('')
    out.push(data.requirements.trim())
    out.push('')
    out.push('Implementar cada requisito com objetivo, comportamento e estados definidos. Não adicionar integrações não solicitadas.')
    out.push('')
  }

  // Inspirações
  if (data.inspirations.trim()) {
    out.push(line())
    out.push('## 4. INSPIRAÇÕES E REFERÊNCIAS')
    out.push(line())
    out.push('')
    out.push('Usar como referência de qualidade e direção visual (não copiar conteúdo):')
    out.push('')
    out.push(data.inspirations.trim())
    out.push('')
  }

  // Requisitos transversais
  out.push(line())
  out.push('## 5. REQUISITOS TRANSVERSAIS')
  out.push(line())
  out.push('')
  out.push('### Responsividade (mobile-first)')
  out.push('- Breakpoints: Mobile 320px+, Tablet 768px+, Desktop 1440px+.')
  out.push('- Grids reflow para menos colunas; menus colapsam; textos e imagens escalam; alvos de toque ≥ 44px.')
  out.push('')
  out.push('### Acessibilidade')
  out.push('- Contraste AA, navegação completa por teclado, foco visível, `aria-labels`, `alt` real e HTML semântico.')
  out.push('')
  out.push('### Performance')
  out.push('- Lazy loading, imagens otimizadas, componentes reutilizáveis, JS mínimo e animações performáticas.')
  out.push('')
  out.push('### Animações')
  out.push('- fade-in, slide-up, hover, scale e reveal on scroll — suaves e coerentes com o estilo.')
  out.push('- Respeitar `prefers-reduced-motion`.')
  out.push('')
  if (isSite) {
    out.push('### SEO')
    out.push('- `title`, meta description, headings hierárquicos, Open Graph, URLs amigáveis, `alt` text e dados estruturados quando fizer sentido.')
    out.push('')
  }
  out.push('### Estados da Interface')
  out.push('- Para cada componente interativo: normal, hover, active, focus, disabled, loading, erro, sucesso e vazio.')
  out.push('')

  out.push(line())
  out.push('## 6. REGRAS DE EXECUÇÃO')
  out.push(line())
  out.push('')
  out.push('- Todas as interações devem funcionar; nenhum botão apenas decorativo.')
  out.push('- Sem dados falsos, depoimentos ou métricas não fornecidas pelo usuário.')
  out.push('- Código organizado em componentes reutilizáveis; priorizar UX, acessibilidade e performance.')
  out.push(`- Todo o conteúdo em ${data.language}.`)

  return out.join('\n')
}

export function countWords(text: string): number {
  const t = text.trim()
  if (!t) return 0
  return t.split(/\s+/).length
}
