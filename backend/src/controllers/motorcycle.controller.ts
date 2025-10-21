import type { Request, Response, NextFunction } from "express"
import Motorcycle from "../models/motorcycle.model"
import { AppError } from "../utils/app-error"

export const getAllMotorcycles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { brand, category, minPrice, maxPrice, search } = req.query

    const filter: any = {}

    if (brand) filter.brand = brand
    if (category) filter.category = category
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = Number(minPrice)
      if (maxPrice) filter.price.$lte = Number(maxPrice)
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { model: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ]
    }

    const motorcycles = await Motorcycle.find(filter)
      .populate("brand", "name logo")
      .populate("category", "name slug")
      .sort({ createdAt: -1 })

    res.json({
      status: "success",
      results: motorcycles.length,
      data: { motorcycles },
    })
  } catch (error) {
    next(error)
  }
}

export const getMotorcycleById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const motorcycle = await Motorcycle.findById(req.params.id)
      .populate("brand", "name logo country")
      .populate("category", "name slug description")

    if (!motorcycle) {
      return next(new AppError("Motocicleta no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { motorcycle },
    })
  } catch (error) {
    next(error)
  }
}

export const createMotorcycle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const motorcycle = await Motorcycle.create(req.body)

    res.status(201).json({
      status: "success",
      data: { motorcycle },
    })
  } catch (error) {
    next(error)
  }
}

export const updateMotorcycle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const motorcycle = await Motorcycle.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

    if (!motorcycle) {
      return next(new AppError("Motocicleta no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { motorcycle },
    })
  } catch (error) {
    next(error)
  }
}

export const deleteMotorcycle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const motorcycle = await Motorcycle.findByIdAndDelete(req.params.id)

    if (!motorcycle) {
      return next(new AppError("Motocicleta no encontrada", 404))
    }

    res.status(204).json({
      status: "success",
      data: null,
    })
  } catch (error) {
    next(error)
  }
}
