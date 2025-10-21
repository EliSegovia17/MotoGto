import type { Request, Response, NextFunction } from "express"
import Order, { OrderStatus } from "../models/order.model"
import { AppError } from "../utils/app-error"

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.motorcycle", "name model price")
      .sort({ createdAt: -1 })

    res.json({
      status: "success",
      results: orders.length,
      data: { orders },
    })
  } catch (error) {
    next(error)
  }
}

export const getMyOrders = async (req: any, res: Response, next: NextFunction) => {
  try {
    const orders = await Order.find({ user: req.user?._id })
      .populate("items.motorcycle", "name model price images")
      .sort({ createdAt: -1 })

    res.json({
      status: "success",
      results: orders.length,
      data: { orders },
    })
  } catch (error) {
    next(error)
  }
}

export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email phone")
      .populate("items.motorcycle", "name model price images")

    if (!order) {
      return next(new AppError("Orden no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { order },
    })
  } catch (error) {
    next(error)
  }
}

export const createOrder = async (req: any, res: Response, next: NextFunction) => {
  try {
    const order = await Order.create({
      ...req.body,
      user: req.user?._id,
    })

    res.status(201).json({
      status: "success",
      data: { order },
    })
  } catch (error) {
    next(error)
  }
}

export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body

    if (!Object.values(OrderStatus).includes(status)) {
      return next(new AppError("Estado de orden inválido", 400))
    }

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })

    if (!order) {
      return next(new AppError("Orden no encontrada", 404))
    }

    res.json({
      status: "success",
      data: { order },
    })
  } catch (error) {
    next(error)
  }
}

export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)

    if (!order) {
      return next(new AppError("Orden no encontrada", 404))
    }

    res.status(204).json({
      status: "success",
      data: null,
    })
  } catch (error) {
    next(error)
  }
}
