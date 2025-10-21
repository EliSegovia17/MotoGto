import mongoose, { type Document, Schema } from "mongoose"

export interface IReview extends Document {
  user: mongoose.Types.ObjectId
  motorcycle: mongoose.Types.ObjectId
  rating: number
  title: string
  comment: string
  isApproved: boolean
  createdAt: Date
  updatedAt: Date
}

const reviewSchema = new Schema<IReview>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "El usuario es requerido"],
    },
    motorcycle: {
      type: Schema.Types.ObjectId,
      ref: "Motorcycle",
      required: [true, "La motocicleta es requerida"],
    },
    rating: {
      type: Number,
      required: [true, "La calificación es requerida"],
      min: [1, "La calificación mínima es 1"],
      max: [5, "La calificación máxima es 5"],
    },
    title: {
      type: String,
      required: [true, "El título es requerido"],
      trim: true,
    },
    comment: {
      type: String,
      required: [true, "El comentario es requerido"],
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

// One review per user per motorcycle
reviewSchema.index({ user: 1, motorcycle: 1 }, { unique: true })

export default mongoose.model<IReview>("Review", reviewSchema)
