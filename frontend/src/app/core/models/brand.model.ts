export interface Brand {
  _id: string
  name: string
  description: string
  logo?: string
  country: string
  website?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface BrandCreate {
  name: string
  description: string
  logo?: string
  country: string
  website?: string
  isActive: boolean
}
