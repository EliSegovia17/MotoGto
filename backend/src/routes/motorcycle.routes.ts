import { Router } from "express"
import {
  getAllMotorcycles,
  getMotorcycleById,
  createMotorcycle,
  updateMotorcycle,
  deleteMotorcycle,
} from "../controllers/motorcycle.controller"
import { protect, restrictTo, optionalAuth } from "../middlewares/auth.middleware"
import { UserRole } from "../models/user.model"

const router = Router()

router.get("/", optionalAuth, getAllMotorcycles)
router.get("/:id", optionalAuth, getMotorcycleById)
router.post("/", protect, restrictTo(UserRole.ADMIN), createMotorcycle)
router.patch("/:id", protect, restrictTo(UserRole.ADMIN), updateMotorcycle)
router.delete("/:id", protect, restrictTo(UserRole.ADMIN), deleteMotorcycle)

export default router
