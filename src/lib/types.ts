export interface ProductSize {
  size: string
  lensWidth: string
  bridgeWidth: string
  templeLength: string
}

export interface Product {
  id: string
  slug: string
  name: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  collection?: string
  description: string
  features: string[]
  sizes: ProductSize[]
  isNew?: boolean
  isSale?: boolean
}

export interface JournalPost {
  id: string
  slug: string
  title: string
  category: string
  image: string
  date: string
  excerpt: string
  content: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  image: string
}

export interface NavItem {
  label: string
  href: string
}

export interface BenefitItem {
  title: string
  description: string
  iconName: string
}

export interface FAQItem {
  question: string
  answer: string
}
