export interface NavLink {
  label: string
  href: string
}

export interface Pillar {
  id: number
  category: string
  categoryType: 'civic' | 'political' | 'social'
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  id: number
  quote: string
  author: string
  role: string
}

export interface TimelineItem {
  year: string
  title: string
  description: string
}

export interface SupportTier {
  id: 'tiempo' | 'talento' | 'tesoro'
  title: string
  description: string
  cta: string
  href: string
}

export interface ThermometerOption {
  id: string
  label: string
  votes: number
}

export interface AllyPlaceholder {
  id: number
  name: string
}
