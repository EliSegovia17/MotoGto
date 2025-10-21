export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
}

export interface OrderItem {
  motorcycle: {
    _id: string
    name: string
    model: string
    price: number
    images: string[]
  }
  quantity: number
  price: number
}

export interface Order {
  _id: string
  user: {
    _id: string
    name: string
    email: string
  }
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  paymentMethod: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderCreate {
  items: {
    motorcycle: string
    quantity: number
    price: number
  }[]
  totalAmount: number
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  paymentMethod: string
  notes?: string
}
