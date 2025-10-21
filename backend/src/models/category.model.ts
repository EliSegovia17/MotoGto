import mongoose, { type Document, Schema } from "mongoose"

export interface ICategory extends Document {
  name: string
  description: string
  slug: string
  icon?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, "El nombre de la categoría es requerido"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "La descripción es requerida"],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    icon: {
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

// Generate slug before saving
categorySchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, "-")
  }
  next()
})

export default mongoose.model<ICategory>("Category", categorySchema)
