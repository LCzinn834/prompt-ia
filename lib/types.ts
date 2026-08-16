export type ProjectType = 'site' | 'app'

export type Platform = 'lovable' | 'bolt' | 'lazy' | 'cursor'

export type MultiLang = 'single' | 'multi'

export interface CustomColors {
  primary: string
  secondary: string
  background: string
  text: string
}

export interface FormData {
  companyName: string
  projectType: ProjectType | ''
  platform: Platform | ''
  language: string
  multiLang: MultiLang | ''
  extraLanguages: string
  style: string
  colorScheme: string
  customColors: CustomColors
  font: string
  description: string
  audience: string
  features: string[]
  requirements: string
  inspirations: string
}

export interface SavedPrompt {
  id: string
  companyName: string
  platform: Platform | ''
  featureCount: number
  createdAt: number
  content: string
  formData: FormData
}

export const emptyFormData: FormData = {
  companyName: '',
  projectType: '',
  platform: '',
  language: 'Português (Brasil)',
  multiLang: '',
  extraLanguages: '',
  style: '',
  colorScheme: '',
  customColors: {
    primary: '#6366F1',
    secondary: '#8B5CF6',
    background: '#07070D',
    text: '#FFFFFF',
  },
  font: '',
  description: '',
  audience: '',
  features: [],
  requirements: '',
  inspirations: '',
}
