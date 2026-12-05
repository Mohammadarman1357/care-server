import mongoose from 'mongoose'
import Booking from '../models/Booking.js'
import Service from '../models/Service.js'
import { sendBookingInvoiceEmail } from '../utils/emailService.js'

function serializeBooking(doc) {
  return {
    id: doc.bookingCode,
    _id: doc._id,
    bookingCode: doc.bookingCode,
    serviceId: doc.serviceSlug,
    serviceTitle: doc.serviceTitle,
    serviceImage: doc.serviceImage,
    durationType: doc.durationType,
    durationValue: doc.durationValue,
    unitRate: doc.unitRate,
    totalCost: doc.totalPrice,
    totalPrice: doc.totalPrice,
    location: doc.location,
    bookingDate: doc.bookingDate,
    notes: doc.notes,
    status: doc.status,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
}

export async function createBooking(req, res, next) {
  try {
    const { serviceId, durationType, durationValue, bookingDate, location, notes } = req.body

    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'Service ID is required.' })
    }

    if (!['hours', 'days'].includes(durationType)) {
      return res.status(400).json({
        success: false,
        message: 'Duration type must be either "hours" or "days".',
      })
    }

    const parsedDuration = Number(durationValue)
    if (!Number.isInteger(parsedDuration) || parsedDuration < 1) {
      return res.status(400).json({
        success: false,
        message: 'Duration value must be a positive whole number.',
      })
    }
    if (durationType === 'hours' && parsedDuration > 24) {
      return res.status(400).json({
        success: false,
        message: 'Hourly bookings cannot exceed 24 hours. Please use daily pricing.',
      })
    }
    if (durationType === 'days' && parsedDuration > 30) {
      return res.status(400).json({
        success: false,
        message: 'Daily bookings cannot exceed 30 days.',
      })
    }

    if (!bookingDate || !String(bookingDate).trim()) {
      return res.status(400).json({ success: false, message: 'Booking date is required.' })
    }

    if (
      !location ||
      !location.division ||
      !location.district ||
      !location.city ||
      !location.area ||
      !location.address ||
      String(location.address).trim().length < 6
    ) {
      return res.status(400).json({
        success: false,
        message: 'Complete location (division, district, city, area, and full address) is required.',
      })
    }

    const serviceQuery = mongoose.Types.ObjectId.isValid(serviceId)
      ? { $or: [{ _id: serviceId }, { slug: serviceId }], isActive: true }
      : { slug: serviceId, isActive: true }

    const service = await Service.findOne(serviceQuery)
    if (!service) {
      return res.status(404).json({ success: false, message: 'Selected service not found.' })
    }

    // Prevent duplicate active bookings for the same user, service, date, and duration
    const existingDuplicate = await Booking.findOne({
      userId: req.user.id,
      serviceSlug: service.slug,
      bookingDate: String(bookingDate).trim(),
      durationType,
      durationValue: parsedDuration,
      status: { $in: ['Pending', 'Confirmed'] },
    })

    if (existingDuplicate) {
      return res.status(409).json({
        success: false,
        message: `You already have an active booking (${existingDuplicate.bookingCode}) for ${service.title} on ${bookingDate}.`,
      })
    }

    // Server-side price calculation using database service pricing
    const unitRate = durationType === 'days' ? service.dailyRate : service.hourlyRate
    const totalPrice = parsedDuration * unitRate
    const bookingCode = `BK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`

    const created = await Booking.create({
      bookingCode,
      userId: req.user.id,
      userName: req.user.name || req.user.email,
      userEmail: req.user.email,
      service: service._id,
      serviceSlug: service.slug,
      serviceTitle: service.title,
      serviceImage: service.image,
      durationType,
      durationValue: parsedDuration,
      unitRate,
      totalPrice,
      location: {
        division: String(location.division).trim(),
        district: String(location.district).trim(),
        city: String(location.city).trim(),
        area: String(location.area).trim(),
        address: String(location.address).trim(),
      },
      bookingDate: String(bookingDate).trim(),
      notes: notes ? String(notes).trim() : '',
      status: 'Pending',
    })

    const emailResult = await sendBookingInvoiceEmail({
      booking: created,
      customer: {
        name: req.user.name || req.user.email,
        email: req.user.email,
      },
    })

    return res.status(201).json({
      success: true,
      data: serializeBooking(created),
      emailInvoice: emailResult,
    })
  } catch (err) {
    return next(err)
  }
}

export async function getUserBookings(req, res, next) {
  try {
    const { status = '', search = '' } = req.query
    const filter = { userId: req.user.id }

    if (status && status !== 'All') {
      filter.status = String(status)
    }

    if (search && String(search).trim()) {
      const regex = new RegExp(String(search).trim(), 'i')
      filter.$or = [
        { bookingCode: regex },
        { serviceTitle: regex },
        { 'location.area': regex },
        { 'location.city': regex },
        { 'location.division': regex },
      ]
    }

    const docs = await Booking.find(filter).sort({ createdAt: -1 }).lean()
    return res.json({
      success: true,
      data: docs.map(serializeBooking),
    })
  } catch (err) {
    return next(err)
  }
}

export async function getBookingById(req, res, next) {
  try {
    const { id } = req.params
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { bookingCode: id }] }
      : { bookingCode: id }

    const doc = await Booking.findOne(query).lean()
    if (!doc) {
      return res.status(404).json({ success: false, message: 'Booking not found.' })
    }

    if (doc.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view this booking.',
      })
    }

    return res.json({
      success: true,
      data: serializeBooking(doc),
    })
  } catch (err) {
    return next(err)
  }
}

export async function cancelBooking(req, res, next) {
  try {
    const { id } = req.params
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { bookingCode: id }] }
      : { bookingCode: id }

    const booking = await Booking.findOne(query)
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' })
    }

    if (booking.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to cancel this booking.',
      })
    }

    if (!['Pending', 'Confirmed'].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel a booking with status "${booking.status}".`,
      })
    }

    booking.status = 'Cancelled'
    await booking.save()

    return res.json({
      success: true,
      data: serializeBooking(booking),
    })
  } catch (err) {
    return next(err)
  }
}
