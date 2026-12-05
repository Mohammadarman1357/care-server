import { LOCATIONS_DATA } from '../data/locationsData.js'

export function getAllLocations(req, res) {
  return res.json({
    success: true,
    data: LOCATIONS_DATA,
  })
}

export function getDivisions(req, res) {
  const divisions = LOCATIONS_DATA.map((item) => item.division)
  return res.json({
    success: true,
    data: divisions,
  })
}

export function getDistrictsByDivision(req, res) {
  const { division } = req.query
  if (!division) {
    return res.status(400).json({
      success: false,
      message: 'Division query parameter is required.',
    })
  }

  const found = LOCATIONS_DATA.find(
    (d) => d.division.toLowerCase() === String(division).toLowerCase()
  )
  const districts = found ? found.districts.map((dist) => dist.district) : []
  return res.json({
    success: true,
    data: districts,
  })
}

export function getCitiesByDistrict(req, res) {
  const { division, district } = req.query
  if (!district) {
    return res.status(400).json({
      success: false,
      message: 'District query parameter is required.',
    })
  }

  let matchedDistrict = null
  for (const div of LOCATIONS_DATA) {
    if (division && div.division.toLowerCase() !== String(division).toLowerCase()) {
      continue
    }
    const found = div.districts.find(
      (d) => d.district.toLowerCase() === String(district).toLowerCase()
    )
    if (found) {
      matchedDistrict = found
      break
    }
  }

  const cities = matchedDistrict ? matchedDistrict.cities.map((c) => c.city) : []
  return res.json({
    success: true,
    data: cities,
  })
}

export function getAreasByCity(req, res) {
  const { division, district, city } = req.query
  if (!city) {
    return res.status(400).json({
      success: false,
      message: 'City query parameter is required.',
    })
  }

  let matchedAreas = []
  for (const div of LOCATIONS_DATA) {
    if (division && div.division.toLowerCase() !== String(division).toLowerCase()) {
      continue
    }
    for (const dist of div.districts) {
      if (district && dist.district.toLowerCase() !== String(district).toLowerCase()) {
        continue
      }
      const foundCity = dist.cities.find(
        (c) => c.city.toLowerCase() === String(city).toLowerCase()
      )
      if (foundCity) {
        matchedAreas = foundCity.areas
        break
      }
    }
    if (matchedAreas.length > 0) break
  }

  return res.json({
    success: true,
    data: matchedAreas,
  })
}
