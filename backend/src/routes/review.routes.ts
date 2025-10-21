import { Router } from "express"
import {
  getReviewsByMotorcycle,
  createReview,
  updateReview,
  deleteReview,
  approveReview,
} from "../controllers/review.controller"
import { protect, restrictTo } from "../middlewares/auth.middleware"
import { UserRole } from "../models/user.model"

const router = Router()

router.get("/motorcycle/:motorcycleId", getReviewsByMotorcycle)
router.post("/motorcycle/:motorcycleId", protect, createReview)
router.patch("/:id", protect, updateReview)
router.delete("/:id", protect, deleteReview)
router.patch("/:id/approve", protect, restrictTo(UserRole.ADMIN), approveReview)

export default router
