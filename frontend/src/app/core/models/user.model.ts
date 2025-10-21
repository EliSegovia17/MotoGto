export enum UserRole {
  GUEST = "guest",
  USER = "user",
  ADMIN = "admin",
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  phone?: string
  address?: string
  createdAt: Date
  updatedAt: Date
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phone?: string
  address?: string
}

export interface AuthResponse {
  status: string
  data: {
    user: User
    token: string
  }
}
