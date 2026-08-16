import type { Platform } from './types'

export const PLATFORMS: {
  value: Platform
  name: string
  description: string
}[] = [
  {
    value: 'lovable',
    name: 'Lovable',
    description: 'Geração de apps full-stack com foco em produto.',
  },
  {
    value: 'bolt',
    name: 'Bolt',
    description: 'Prototipagem rápida no navegador com stack moderna.',
  },
  {
    value: 'lazy',
    name: 'Lazy AI',
    description: 'Automação e backends orientados a fluxo.',
  },
  {
    value: 'cursor',
    name: 'Cursor',
    description: 'Editor com IA para projetos e bases de código maiores.',
  },
]

export const LANGUAGES = [
  'Português (Brasil)',
  'Inglês',
  'Espanhol',
  'Alemão',
  'Japonês',
  'Chinês',
  'Coreano',
  'Russo',
  'Árabe',
  'Holandês',
]

export const STYLES: { value: string; name: string; description: string }[] = [
  {
    value: 'Estilo Apple',
    name: 'Estilo Apple',
    description: 'Moderno, minimalista e sofisticado.',
  },
  {
    value: 'Neon',
    name: 'Neon',
    description: 'Cyberpunk com cores vibrantes.',
  },
  {
    value: 'Neon Glow',
    name: 'Neon Glow',
    description: 'Cores brilhantes com efeitos de brilho.',
  },
  {
    value: 'Moderno',
    name: 'Moderno',
    description: 'Cores vibrantes e interface limpa.',
  },
  {
    value: 'Minimalista',
    name: 'Minimalista',
    description: 'Poucos elementos e bastante espaço.',
  },
  {
    value: 'Premium',
    name: 'Premium',
    description: 'Elegante, sofisticado e refinado.',
  },
]

export interface ColorPreset {
  value: string
  name: string
  primary: string
  secondary: string
  background: string
  text: string
}

export const COLOR_PRESETS: ColorPreset[] = [
  { value: 'Azul Foco', name: 'Azul Foco', primary: '#2563EB', secondary: '#60A5FA', background: '#0B1220', text: '#F8FAFC' },
  { value: 'Natureza Calma', name: 'Natureza Calma', primary: '#16A34A', secondary: '#86EFAC', background: '#0C130E', text: '#F0FDF4' },
  { value: 'Energia Criativa', name: 'Energia Criativa', primary: '#F97316', secondary: '#FACC15', background: '#141007', text: '#FFF7ED' },
  { value: 'Tech Roxo', name: 'Tech Roxo', primary: '#7C3AED', secondary: '#C084FC', background: '#0F0A19', text: '#F5F3FF' },
  { value: 'Sunset Laranja', name: 'Sunset Laranja', primary: '#EA580C', secondary: '#F59E0B', background: '#160D08', text: '#FFF7ED' },
  { value: 'Ocean Azul', name: 'Ocean Azul', primary: '#0891B2', secondary: '#22D3EE', background: '#07131A', text: '#ECFEFF' },
  { value: 'Forest Verde', name: 'Forest Verde', primary: '#15803D', secondary: '#4ADE80', background: '#08120C', text: '#F0FDF4' },
  { value: 'Royal Púrpura', name: 'Royal Púrpura', primary: '#6D28D9', secondary: '#A78BFA', background: '#0D0818', text: '#F5F3FF' },
  { value: 'Fire Vermelho', name: 'Fire Vermelho', primary: '#DC2626', secondary: '#F87171', background: '#160808', text: '#FEF2F2' },
  { value: 'Gold Dourado', name: 'Gold Dourado', primary: '#CA8A04', secondary: '#FDE047', background: '#141104', text: '#FEFCE8' },
  { value: 'Cyber Neon', name: 'Cyber Neon', primary: '#06B6D4', secondary: '#D946EF', background: '#08070F', text: '#F0FDFA' },
  { value: 'Dark Mode', name: 'Dark Mode', primary: '#6366F1', secondary: '#8B5CF6', background: '#07070D', text: '#FFFFFF' },
]

export const FONTS: { value: string; name: string; description: string }[] = [
  { value: 'Roboto', name: 'Roboto', description: 'Clara e moderna.' },
  { value: 'Poppins', name: 'Poppins', description: 'Geométrica e amigável.' },
  { value: 'Lato', name: 'Lato', description: 'Leve e elegante.' },
  { value: 'Montserrat', name: 'Montserrat', description: 'Elegante e com forte presença.' },
]

export const TOTAL_STEPS = 13

export const PLATFORM_LABELS: Record<Platform, string> = {
  lovable: 'Lovable',
  bolt: 'Bolt',
  lazy: 'Lazy AI',
  cursor: 'Cursor',
}
