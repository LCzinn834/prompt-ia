import type { FormData } from './types'
import { emptyFormData } from './types'

export interface Template {
  id: string
  name: string
  tagline: string
  data: Partial<FormData>
}

function make(partial: Partial<FormData>): FormData {
  return { ...emptyFormData, ...partial }
}

export const TEMPLATES: Template[] = [
  {
    id: 'barbearia',
    name: 'Site de Barbearia',
    tagline: 'Agendamento, serviços e contato rápido.',
    data: {
      companyName: 'Barbearia Navalha',
      projectType: 'site',
      platform: 'lovable',
      style: 'Moderno',
      colorScheme: 'Dark Mode',
      font: 'Montserrat',
      description: 'Barbearia moderna que oferece cortes, barba e cuidados masculinos, com agendamento online e atendimento próximo.',
      audience: 'Homens de 18 a 45 anos que valorizam estilo, praticidade e um atendimento de confiança.',
      features: ['Agendamento', 'Serviços', 'Galeria', 'WhatsApp', 'Localização'],
    },
  },
  {
    id: 'academia',
    name: 'Site de Academia',
    tagline: 'Planos, aulas e captação de alunos.',
    data: {
      companyName: 'Power Fit',
      projectType: 'site',
      platform: 'lovable',
      style: 'Moderno',
      colorScheme: 'Energia Criativa',
      font: 'Poppins',
      description: 'Academia com planos flexíveis, aulas coletivas e acompanhamento, focada em resultado e comunidade.',
      audience: 'Pessoas de 18 a 50 anos em busca de saúde, condicionamento e uma rotina de treino consistente.',
      features: ['Planos', 'Agendamento', 'Galeria', 'WhatsApp', 'Depoimentos'],
    },
  },
  {
    id: 'restaurante',
    name: 'Site de Restaurante',
    tagline: 'Cardápio, reservas e delivery.',
    data: {
      companyName: 'Cantina Bella',
      projectType: 'site',
      platform: 'bolt',
      style: 'Premium',
      colorScheme: 'Sunset Laranja',
      font: 'Lato',
      description: 'Restaurante que combina cozinha artesanal e ambiente acolhedor, com cardápio digital e reservas online.',
      audience: 'Famílias e casais que buscam uma experiência gastronômica de qualidade na região.',
      features: ['Cardápio', 'Reservas', 'Galeria', 'WhatsApp', 'Localização'],
    },
  },
  {
    id: 'loja',
    name: 'Site de Loja',
    tagline: 'Catálogo, carrinho e pagamentos.',
    data: {
      companyName: 'Urban Store',
      projectType: 'site',
      platform: 'lovable',
      style: 'Minimalista',
      colorScheme: 'Azul Foco',
      font: 'Roboto',
      description: 'Loja online de produtos selecionados, com navegação simples, checkout rápido e experiência confiável.',
      audience: 'Consumidores de 20 a 40 anos que compram pelo celular e valorizam praticidade.',
      features: ['Catálogo de produtos', 'Carrinho', 'Pagamentos', 'Login', 'Busca'],
    },
  },
  {
    id: 'portfolio',
    name: 'Site de Portfólio',
    tagline: 'Projetos, sobre e contato.',
    data: {
      companyName: 'Estúdio Vértice',
      projectType: 'site',
      platform: 'cursor',
      style: 'Estilo Apple',
      colorScheme: 'Dark Mode',
      font: 'Montserrat',
      description: 'Portfólio profissional para apresentar projetos, processo criativo e formas de contato.',
      audience: 'Clientes e empresas em busca de um profissional criativo para novos projetos.',
      features: ['Galeria', 'Sobre', 'Formulário de contato', 'Blog'],
    },
  },
  {
    id: 'agencia',
    name: 'Site de Agência',
    tagline: 'Serviços, cases e captação.',
    data: {
      companyName: 'Norte Agência',
      projectType: 'site',
      platform: 'lovable',
      style: 'Premium',
      colorScheme: 'Royal Púrpura',
      font: 'Poppins',
      description: 'Agência digital especializada em marca, performance e produto, com foco em resultados mensuráveis.',
      audience: 'Empresas que querem crescer sua presença digital com uma parceira estratégica.',
      features: ['Serviços', 'Cases', 'Formulário de contato', 'Blog', 'WhatsApp'],
    },
  },
  {
    id: 'landing',
    name: 'Landing Page',
    tagline: 'Uma página focada em conversão.',
    data: {
      companyName: 'Lançamento Pro',
      projectType: 'site',
      platform: 'bolt',
      style: 'Moderno',
      colorScheme: 'Tech Roxo',
      font: 'Poppins',
      description: 'Landing page de alta conversão para apresentar uma oferta e capturar leads qualificados.',
      audience: 'Visitantes vindos de tráfego pago e orgânico interessados na oferta.',
      features: ['Hero de conversão', 'Formulário de contato', 'FAQ', 'WhatsApp'],
    },
  },
  {
    id: 'saas',
    name: 'SaaS',
    tagline: 'App com login, dashboard e planos.',
    data: {
      companyName: 'FlowApp',
      projectType: 'app',
      platform: 'cursor',
      style: 'Estilo Apple',
      colorScheme: 'Cyber Neon',
      font: 'Poppins',
      description: 'Plataforma SaaS que ajuda equipes a organizar o trabalho com automações e relatórios em tempo real.',
      audience: 'Times e pequenas empresas que precisam de produtividade e visibilidade dos processos.',
      features: ['Login', 'Dashboard', 'Notificações', 'Pagamentos', 'Perfil de usuário'],
    },
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    tagline: 'Loja completa com checkout.',
    data: {
      companyName: 'Mercado Vivo',
      projectType: 'site',
      platform: 'lovable',
      style: 'Moderno',
      colorScheme: 'Forest Verde',
      font: 'Lato',
      description: 'E-commerce completo com catálogo, carrinho, pagamentos e área do cliente.',
      audience: 'Consumidores que compram online e esperam uma jornada de compra fluida e segura.',
      features: ['Catálogo de produtos', 'Carrinho', 'Pagamentos', 'Login', 'Busca', 'Notificações'],
    },
  },
]

export function templateToFormData(t: Template): FormData {
  return make(t.data)
}
