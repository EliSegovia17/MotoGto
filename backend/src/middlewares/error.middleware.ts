import type { Request, Response, NextFunction } from "express"
import { AppError } from "../utils/app-error"

export const errorHandler = (err: Error | AppError, req: Request, res: Response, next: NextFunction) => {
  console.error("[v0] Error:", err)

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    })
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "error",
      message: "Error de validación",
      errors: err.message,
    })
  }

  // Mongoose duplicate key error
  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    return res.status(400).json({
      status: "error",
      message: "Ya existe un registro con esos datos",
    })
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      status: "error",
      message: "Token inválido",
    })
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      status: "error",
      message: "Token expirado",
    })
  }

  // Default error
  res.status(500).json({
    status: "error",
    message: "Error interno del servidor",
    ...(process.env.NODE_ENV === "development" && { error: err.message, stack: err.stack }),
  })
}
