import mongoose, { type Document, Schema } from "mongoose"

export interface IBrand extends Document {
  name: string
  description: string
  logo?: string
  country: string
  website?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const brandSchema = new Schema<IBrand>(
  {
    name: {
      type: String,
      required: [true, "El nombre de la marca es requerido"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "La descripción es requerida"],
    },
    logo: {
      type: String,
    },
    country: {
      type: String,
      required: [true, "El país es requerido"],
    },
    website: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
)

export default mongoose.model<IBrand>("Brand", brandSchema)
