export type ServiceStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'

export interface ApiProduct {
  id: number
  title: string
  category: string
  brand: string
  sku: string
  price: number
  availabilityStatus: string
  meta?: {
    createdAt?: string
  }
}

export interface ServiceItem {
  id: number
  sku: string
  service: string
  name: string
  category: string
  createdAt: string
  createdAtIso: string
  status: ServiceStatus
  accentColor: string
  price: number
}

