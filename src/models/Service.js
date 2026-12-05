import mongoose from 'mongoose'

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
)

const serviceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Child Care', 'Senior Care', 'Recovery & Special Care'],
    },
    tagline: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    hourlyRate: { type: Number, required: true, min: 0 },
    dailyRate: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    features: [{ type: String, trim: true }],
    benefits: [{ type: String, trim: true }],
    faqs: [faqSchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

serviceSchema.index({ title: 'text', shortDescription: 'text', category: 'text' })

const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema)
export default Service
