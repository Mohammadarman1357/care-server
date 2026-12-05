import mongoose from 'mongoose'
import User from '../models/User.js'

function formatUserProfile(doc) {
  return {
    id: doc._id?.toString(),
    fullName: doc.name || '',
    name: doc.name || '',
    email: doc.email || '',
    nidNumber: doc.nidNumber || '',
    contactNumber: doc.contactNumber || '',
    photoURL: doc.image || '',
    image: doc.image || '',
  }
}

export async function getMyProfile(req, res, next) {
  try {
    const filter = mongoose.Types.ObjectId.isValid(req.user.id)
      ? { _id: req.user.id }
      : { email: req.user.email }

    const userDoc = await User.findOne(filter).lean()
    if (!userDoc) {
      return res.json({
        success: true,
        data: {
          id: req.user.id,
          fullName: req.user.name || '',
          name: req.user.name || '',
          email: req.user.email || '',
          nidNumber: req.user.nidNumber || '',
          contactNumber: req.user.contactNumber || '',
          photoURL: req.user.image || '',
          image: req.user.image || '',
        },
      })
    }

    return res.json({
      success: true,
      data: formatUserProfile(userDoc),
    })
  } catch (err) {
    return next(err)
  }
}

export async function updateMyProfile(req, res, next) {
  try {
    const { fullName, name, nidNumber, contactNumber, photoURL, image } = req.body
    const nextName = (fullName ?? name ?? '').trim()

    if (!nextName || nextName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Full name must be at least 2 characters.',
      })
    }

    if (nidNumber !== undefined && nidNumber !== '' && !/^[0-9]{10,17}$/.test(String(nidNumber))) {
      return res.status(400).json({
        success: false,
        message: 'NID number must be 10 to 17 digits.',
      })
    }

    const filter = mongoose.Types.ObjectId.isValid(req.user.id)
      ? { _id: req.user.id }
      : { email: req.user.email }

    const updates = {
      name: nextName,
    }
    if (nidNumber !== undefined) updates.nidNumber = String(nidNumber).trim()
    if (contactNumber !== undefined) updates.contactNumber = String(contactNumber).trim()
    if (photoURL !== undefined || image !== undefined) {
      updates.image = String(photoURL ?? image ?? '').trim()
    }

    const updated = await User.findOneAndUpdate(
      filter,
      { $set: updates },
      { new: true }
    ).lean()

    if (!updated) {
      return res.status(404).json({ success: false, message: 'User record not found.' })
    }

    return res.json({
      success: true,
      data: formatUserProfile(updated),
    })
  } catch (err) {
    return next(err)
  }
}
