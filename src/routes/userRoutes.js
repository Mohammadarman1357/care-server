import { Router } from 'express'
import { requireAuth } from '../middleware/authMiddleware.js'
import { getMyProfile, updateMyProfile } from '../controllers/userController.js'

const router = Router()

router.use(requireAuth)

router.get('/me', getMyProfile)
router.patch('/me', updateMyProfile)

export default router
