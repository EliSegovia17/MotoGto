import type { Request, Response, NextFunction } from "express"
import Brand from "../models/brand.model"
import { AppError } from "../utils/app-error"

export const getAllBrands = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brands = await Brand.find({ isActive: true }).sort({ name: 1 })

    res.json({
      status: "success",
      results: brands.length,
      data: { brands },
    })
  } catch (error) {
    next(error)
  }
}

export const getBrandById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brand = await Brand.findById(req.params.id)

    if (!brand) {
      return next(new AppError("Marca no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { brand },
    })
  } catch (error) {
    next(error)
  }
}

export const createBrand = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brand = await Brand.create(req.body)

    res.status(201).json({
      status: "success",
      data: { brand },
    })
  } catch (error) {
    next(error)
  }
}

export const updateBrand = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

    if (!brand) {
      return next(new AppError("Marca no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { brand },
    })
  } catch (error) {
    next(error)
  }
}

export const deleteBrand = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id)

    if (!brand) {
      return next(new AppError("Marca no encontrada", 404))
    }

    res.status(204).json({
      status: "success",
      data: null,
    })
  } catch (error) {
    next(error)
  }
}
