export interface Motorcycle {
  _id: string
  name: string
  brand: {
    _id: string
    name: string
    logo?: string
  }
  category: {
    _id: string
    name: string
    slug: string
  }
  model: string
  year: number
  price: number
  description: string
  specifications: {
    engine: string
    power: string
    weight: string
    fuelCapacity: string
  }
  images: string[]
  stock: number
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

export interface MotorcycleCreate {
  name: string
  brand: string
  category: string
  model: string
  year: number
  price: number
  description: string
  specifications: {
    engine: string
    power: string
    weight: string
    fuelCapacity: string
  }
  images: string[]
  stock: number
  isAvailable: boolean
}
