import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import User, { type UserRole } from "../models/user.model"
import { AppError } from "../utils/app-error"

interface JwtPayload {
  id: string
  role: UserRole
}

export const protect = async (req: any, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1]
    }

    if (!token) {
      return next(new AppError("No estás autenticado. Por favor inicia sesión.", 401))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as JwtPayload

    const user = await User.findById(decoded.id)
    if (!user) {
      return next(new AppError("El usuario ya no existe.", 401))
    }

    req.user = user
    next()
  } catch (error) {
    return next(new AppError("Token inválido o expirado.", 401))
  }
}

export const restrictTo = (...roles: UserRole[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("No tienes permisos para realizar esta acción.", 403))
    }
    next()
  }
}

export const optionalAuth = async (req: any, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1]
    }

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as JwtPayload
      const user = await User.findById(decoded.id)
      if (user) {
        req.user = user
      }
    }

    next()
  } catch (error) {
    next()
  }
}
