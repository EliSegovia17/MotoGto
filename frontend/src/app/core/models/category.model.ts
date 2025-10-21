export interface Category {
  _id: string
  name: string
  description: string
  slug: string
  icon?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CategoryCreate {
  name: string
  description: string
  icon?: string
  isActive: boolean
}
