import mongoose from 'mongoose'
import Service from '../models/Service.js'

function serializeService(doc) {
  return {
    id: doc.slug,
    _id: doc._id,
    slug: doc.slug,
    title: doc.title,
    category: doc.category,
    tagline: doc.tagline,
    shortDescription: doc.shortDescription,
    fullDescription: doc.fullDescription,
    image: doc.image,
    hourlyRate: doc.hourlyRate,
    dailyRate: doc.dailyRate,
    rating: doc.rating,
    reviewCount: doc.reviewCount,
    features: doc.features,
    benefits: doc.benefits,
    faqs: doc.faqs,
  }
}

export async function getAllServices(req, res, next) {
  try {
    const { search = '', category = '' } = req.query
    const filter = { isActive: true }

    if (category && category !== 'All') {
      filter.category = String(category)
    }

    if (search && String(search).trim()) {
      const regex = new RegExp(String(search).trim(), 'i')
      filter.$or = [{ title: regex }, { shortDescription: regex }, { category: regex }]
    }

    const docs = await Service.find(filter).sort({ createdAt: 1 }).lean()
    return res.json({
      success: true,
      data: docs.map(serializeService),
    })
  } catch (err) {
    return next(err)
  }
}

export async function getServiceById(req, res, next) {
  try {
    const { id } = req.params
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { slug: id }], isActive: true }
      : { slug: id, isActive: true }

    const doc = await Service.findOne(query).lean()
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      })
    }

    const relatedDocs = await Service.find({
      isActive: true,
      slug: { $ne: doc.slug },
    })
      .sort({ createdAt: 1 })
      .lean()

    return res.json({
      success: true,
      data: serializeService(doc),
      related: relatedDocs.map(serializeService),
    })
  } catch (err) {
    return next(err)
  }
}
