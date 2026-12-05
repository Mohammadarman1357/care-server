import { Router } from 'express'
import {
  getAllLocations,
  getDivisions,
  getDistrictsByDivision,
  getCitiesByDistrict,
  getAreasByCity,
} from '../controllers/locationController.js'

const router = Router()

router.get('/', getAllLocations)
router.get('/divisions', getDivisions)
router.get('/districts', getDistrictsByDivision)
router.get('/cities', getCitiesByDistrict)
router.get('/areas', getAreasByCity)

export default router
