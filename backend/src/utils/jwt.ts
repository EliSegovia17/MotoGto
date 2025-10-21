import jwt, { type SignOptions } from "jsonwebtoken"
import type { IUser, UserRole } from "../models/user.model"

interface TokenPayload {
  id: string
  role: UserRole
}

export const generateToken = (user: IUser): string => {
  const payload: TokenPayload = {
    id: (user._id as any).toString(),
    role: user.role,
  }

  return jwt.sign(payload, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d",
  })
}
