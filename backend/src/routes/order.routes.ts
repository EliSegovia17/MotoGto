import { Router } from "express"
import {
  getAllOrders,
  getMyOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/order.controller"
import { protect, restrictTo } from "../middlewares/auth.middleware"
import { UserRole } from "../models/user.model"

const router = Router()

router.get("/", protect, restrictTo(UserRole.ADMIN), getAllOrders)
router.get("/my-orders", protect, getMyOrders)
router.get("/:id", protect, getOrderById)
router.post("/", protect, createOrder)
router.patch("/:id/status", protect, restrictTo(UserRole.ADMIN), updateOrderStatus)
router.delete("/:id", protect, restrictTo(UserRole.ADMIN), deleteOrder)

export default router
