import { Router } from "express"
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller"
import { protect, restrictTo } from "../middlewares/auth.middleware"
import { UserRole } from "../models/user.model"

const router = Router()

router.get("/", getAllCategories)
router.get("/:id", getCategoryById)
router.post("/", protect, restrictTo(UserRole.ADMIN), createCategory)
router.patch("/:id", protect, restrictTo(UserRole.ADMIN), updateCategory)
router.delete("/:id", protect, restrictTo(UserRole.ADMIN), deleteCategory)

export default router
