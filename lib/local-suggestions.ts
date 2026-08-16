import type { FormData } from './types'

export type SuggestionField =
  | 'companyName'
  | 'platform'
  | 'style'
  | 'colors'
  | 'font'
  | 'description'
  | 'audience'
  | 'features'
  | 'requirements'
  | 'inspirations'

/**
 * Sugestões locais inteligentes usadas como fallback quando não há IA configurada.
 * As respostas do usuário têm prioridade — estas apenas ajudam a preencher lacunas.
 */
export function localSuggestions(field: SuggestionField, data: FormData): string[] {
  const desc = data.description.toLowerCase()
  const kind = data.projectType === 'app' ? 'aplicativo' : 'site'

  switch (field) {
    case 'companyName':
      return ['NovaForge', 'Lumen Studio', 'Vértice Digital', 'Praxis Labs', 'Aurora Sistemas']

    case 'platform':
      return data.projectType === 'app'
        ? ['Lovable — ideal para apps full-stack com produto real', 'Cursor — bom para projetos maiores e evolução contínua']
        : ['Lovable — ótimo para sites profissionais completos', 'Bolt — rápido para landing pages e protótipos']

    case 'style':
      if (desc.includes('luxo') || desc.includes('premium') || desc.includes('advocacia'))
        return ['Premium', 'Estilo Apple']
      if (desc.includes('game') || desc.includes('tech') || desc.includes('cripto'))
        return ['Neon Glow', 'Neon']
      return ['Moderno', 'Estilo Apple', 'Minimalista']

    case 'colors':
      if (desc.includes('saúde') || desc.includes('saude') || desc.includes('natur'))
        return ['Natureza Calma', 'Ocean Azul']
      if (desc.includes('tech') || desc.includes('saas') || desc.includes('app'))
        return ['Tech Roxo', 'Cyber Neon', 'Dark Mode']
      if (desc.includes('comida') || desc.includes('restaurante'))
        return ['Sunset Laranja', 'Fire Vermelho']
      return ['Azul Foco', 'Royal Púrpura', 'Dark Mode']

    case 'font':
      return ['Poppins', 'Montserrat', 'Lato', 'Roboto']

    case 'description':
      return [
        `Plataforma de ${kind} para ${data.audience || 'seu público'} que resolve um problema real com uma experiência simples, rápida e confiável, priorizando clareza e resultados.`,
        `${data.companyName || 'O projeto'} é um ${kind} que centraliza tudo o que o usuário precisa em um só lugar, com foco em usabilidade, credibilidade e conversão.`,
      ]

    case 'audience':
      return [
        'Adultos de 25 a 45 anos, conectados, que valorizam praticidade e uma experiência digital bem-feita.',
        'Pequenas e médias empresas que buscam presença digital profissional e ferramentas fáceis de usar.',
        'Consumidores locais que pesquisam serviços pelo celular e decidem pela confiança e clareza.',
      ]

    case 'features': {
      if (desc.includes('restaurante') || desc.includes('comida'))
        return ['Cardápio', 'Reservas', 'WhatsApp', 'Localização', 'Galeria']
      if (desc.includes('academia') || desc.includes('fitness'))
        return ['Planos', 'Agendamento', 'Login', 'WhatsApp', 'Galeria']
      if (desc.includes('loja') || desc.includes('ecommerce') || desc.includes('e-commerce'))
        return ['Catálogo de produtos', 'Carrinho', 'Pagamentos', 'Login', 'Busca']
      if (desc.includes('saas') || data.projectType === 'app')
        return ['Login', 'Dashboard', 'Notificações', 'Pagamentos', 'Perfil de usuário']
      return ['Catálogo', 'Formulário de contato', 'WhatsApp', 'Blog', 'Localização']
    }

    case 'requirements':
      return [
        'Integração com WhatsApp, formulário de contato com envio de e-mail e otimização de SEO.',
        'Painel administrativo, autenticação de usuários e banco de dados para conteúdo dinâmico.',
        'Integração com sistema de pagamentos e Google Maps para localização.',
      ]

    case 'inspirations':
      return [
        'Linear (linear.app) — interface limpa e microinterações precisas.',
        'Stripe (stripe.com) — clareza, hierarquia e credibilidade.',
        'Apple (apple.com) — minimalismo sofisticado e foco no produto.',
      ]

    default:
      return []
  }
}
