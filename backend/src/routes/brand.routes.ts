import { Router } from "express"
import { getAllBrands, getBrandById, createBrand, updateBrand, deleteBrand } from "../controllers/brand.controller"
import { protect, restrictTo } from "../middlewares/auth.middleware"
import { UserRole } from "../models/user.model"

const router = Router()

router.get("/", getAllBrands)
router.get("/:id", getBrandById)
router.post("/", protect, restrictTo(UserRole.ADMIN), createBrand)
router.patch("/:id", protect, restrictTo(UserRole.ADMIN), updateBrand)
router.delete("/:id", protect, restrictTo(UserRole.ADMIN), deleteBrand)

export default router
