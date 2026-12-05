import mongoose from 'mongoose'

// Maps to Better Auth's 'user' collection in MongoDB so profile updates
// stay synchronized with Better Auth session records.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    image: { type: String, default: '' },
    nidNumber: { type: String, default: '', trim: true },
    contactNumber: { type: String, default: '', trim: true },
  },
  {
    timestamps: true,
    collection: 'user',
  }
)

const User = mongoose.models.User || mongoose.model('User', userSchema)
export default User
