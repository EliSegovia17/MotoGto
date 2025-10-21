import mongoose, { type Document, Schema } from "mongoose"

export interface IMotorcycle extends Document {
  name: string
  brand: mongoose.Types.ObjectId
  category: mongoose.Types.ObjectId
  modelName: string
  year: number
  price: number
  description: string
  specifications: {
    engine: string
    power: string
    weight: string
    fuelCapacity: string
  }
  images: string[]
  stock: number
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

const motorcycleSchema = new Schema<IMotorcycle>(
  {
    name: {
      type: String,
      required: [true, "El nombre es requerido"],
      trim: true,
    },
    brand: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: [true, "La marca es requerida"],
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "La categoría es requerida"],
    },
    modelName: {
      type: String,
      required: [true, "El modelo es requerido"],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "El año es requerido"],
      min: [1900, "Año inválido"],
      max: [new Date().getFullYear() + 1, "Año inválido"],
    },
    price: {
      type: Number,
      required: [true, "El precio es requerido"],
      min: [0, "El precio debe ser positivo"],
    },
    description: {
      type: String,
      required: [true, "La descripción es requerida"],
    },
    specifications: {
      engine: { type: String, required: true },
      power: { type: String, required: true },
      weight: { type: String, required: true },
      fuelCapacity: { type: String, required: true },
    },
    images: [
      {
        type: String,
      },
    ],
    stock: {
      type: Number,
      required: true,
      min: [0, "El stock no puede ser negativo"],
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.model<IMotorcycle>("Motorcycle", motorcycleSchema)
