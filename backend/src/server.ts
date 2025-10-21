import express, { type Application } from "express"
import mongoose from "mongoose"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import dotenv from "dotenv"
import { errorHandler } from "./middlewares/error.middleware"
import authRoutes from "./routes/auth.routes"
import motorcycleRoutes from "./routes/motorcycle.routes"
import brandRoutes from "./routes/brand.routes"
import categoryRoutes from "./routes/category.routes"
import reviewRoutes from "./routes/review.routes"
import orderRoutes from "./routes/order.routes"

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:4200",
    credentials: true,
  }),
)
app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/motorcycles", motorcycleRoutes)
app.use("/api/brands", brandRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/orders", orderRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "MotoGto API is running" })
})

// Error handling middleware
app.use(errorHandler)

// MongoDB Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/motogto")
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
    process.exit(1)
  }
}

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
})

export default app
