import { Router } from 'express'
import { requireAuth } from '../middleware/authMiddleware.js'
import {
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
} from '../controllers/bookingController.js'

const router = Router()

router.use(requireAuth)

router.post('/', createBooking)
router.get('/', getUserBookings)
router.get('/:id', getBookingById)
router.patch('/:id/cancel', cancelBooking)

export default router
