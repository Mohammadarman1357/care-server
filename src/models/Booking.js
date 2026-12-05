import mongoose from 'mongoose'

const locationSchema = new mongoose.Schema(
  {
    division: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true, minlength: 6 },
  },
  { _id: false }
)

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    userId: {
      type: String,
      required: true,
      index: true,
    },
    userName: { type: String, required: true, trim: true },
    userEmail: { type: String, required: true, trim: true, lowercase: true },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    serviceSlug: { type: String, required: true, trim: true },
    serviceTitle: { type: String, required: true, trim: true },
    serviceImage: { type: String, required: true, trim: true },
    durationType: {
      type: String,
      required: true,
      enum: ['hours', 'days'],
    },
    durationValue: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
    },
    unitRate: { type: Number, required: true, min: 0 },
    totalPrice: { type: Number, required: true, min: 0 },
    location: { type: locationSchema, required: true },
    bookingDate: { type: String, required: true, trim: true },
    notes: { type: String, default: '', trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
  },
  { timestamps: true }
)

bookingSchema.index({ userId: 1, createdAt: -1 })
bookingSchema.index({
  userId: 1,
  serviceSlug: 1,
  bookingDate: 1,
  durationType: 1,
  durationValue: 1,
})

const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema)
export default Booking
