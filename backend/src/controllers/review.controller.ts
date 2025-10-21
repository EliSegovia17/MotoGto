import type { Request, Response, NextFunction } from "express"
import Review from "../models/review.model"
import { AppError } from "../utils/app-error"

export const getReviewsByMotorcycle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reviews = await Review.find({
      motorcycle: req.params.motorcycleId,
      isApproved: true,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 })

    res.json({
      status: "success",
      results: reviews.length,
      data: { reviews },
    })
  } catch (error) {
    next(error)
  }
}

export const createReview = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { motorcycleId } = req.params
    const { rating, title, comment } = req.body

    const review = await Review.create({
      user: req.user?._id,
      motorcycle: motorcycleId,
      rating,
      title,
      comment,
    })

    res.status(201).json({
      status: "success",
      data: { review },
    })
  } catch (error) {
    next(error)
  }
}

export const updateReview = async (req: any, res: Response, next: NextFunction) => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user?._id,
    })

    if (!review) {
      return next(new AppError("Reseña no encontrada", 404))
    }

    review.rating = req.body.rating || review.rating
    review.title = req.body.title || review.title
    review.comment = req.body.comment || review.comment
    await review.save()

    res.json({
      status: "success",
      data: { review },
    })
  } catch (error) {
    next(error)
  }
}

export const deleteReview = async (req: any, res: Response, next: NextFunction) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      user: req.user?._id,
    })

    if (!review) {
      return next(new AppError("Reseña no encontrada", 404))
    }

    res.status(204).json({
      status: "success",
      data: null,
    })
  } catch (error) {
    next(error)
  }
}

export const approveReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true })

    if (!review) {
      return next(new AppError("Reseña no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { review },
    })
  } catch (error) {
    next(error)
  }
}
