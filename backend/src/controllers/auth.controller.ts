import type { Request, Response, NextFunction } from "express"
import User, { UserRole } from "../models/user.model"
import { AppError } from "../utils/app-error"
import { generateToken } from "../utils/jwt"

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, phone, address } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return next(new AppError("El email ya está registrado", 400))
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      address,
      role: UserRole.USER,
    })

    const token = generateToken(user)

    res.status(201).json({
      status: "success",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return next(new AppError("Por favor proporciona email y contraseña", 400))
    }

    const user = await User.findOne({ email }).select("+password")
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError("Email o contraseña incorrectos", 401))
    }

    const token = generateToken(user)

    res.json({
      status: "success",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const getMe = async (req: any, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return next(new AppError("Usuario no encontrado", 404))
    }

    res.json({
      status: "success",
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: req.user.role,
          phone: req.user.phone,
          address: req.user.address,
        },
      },
    })
  } catch (error) {
    next(error)
  }
}

export const updateProfile = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { name, phone, address } = req.body

    const user = await User.findByIdAndUpdate(
      req.user?._id,
      { name, phone, address },
      { new: true, runValidators: true },
    )

    if (!user) {
      return next(new AppError("Usuario no encontrado", 404))
    }

    res.json({
      status: "success",
      data: { user },
    })
  } catch (error) {
    next(error)
  }
}
