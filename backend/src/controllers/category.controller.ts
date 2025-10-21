import type { Request, Response, NextFunction } from "express"
import Category from "../models/category.model"
import { AppError } from "../utils/app-error"

export const getAllCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 })

    res.json({
      status: "success",
      results: categories.length,
      data: { categories },
    })
  } catch (error) {
    next(error)
  }
}

export const getCategoryById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await Category.findById(req.params.id)

    if (!category) {
      return next(new AppError("Categoría no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { category },
    })
  } catch (error) {
    next(error)
  }
}

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await Category.create(req.body)

    res.status(201).json({
      status: "success",
      data: { category },
    })
  } catch (error) {
    next(error)
  }
}

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

    if (!category) {
      return next(new AppError("Categoría no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { category },
    })
  } catch (error) {
    next(error)
  }
}

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id)

    if (!category) {
      return next(new AppError("Categoría no encontrada", 404))
    }

    res.status(204).json({
      status: "success",
      data: null,
    })
  } catch (error) {
    next(error)
  }
}
