export interface Review {
  _id: string
  user: {
    _id: string
    name: string
  }
  motorcycle: string
  rating: number
  title: string
  comment: string
  isApproved: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ReviewCreate {
  rating: number
  title: string
  comment: string
}
