import { connectDatabase } from '../config/db.js'
import Service from '../models/Service.js'
import { INITIAL_SERVICES } from './servicesSeed.js'

async function runSeed() {
  try {
    await connectDatabase()
    for (const item of INITIAL_SERVICES) {
      await Service.findOneAndUpdate(
        { slug: item.slug },
        { $set: item },
        { upsert: true, new: true }
      )
    }
    console.log('Successfully seeded/updated Care.xyz services.')
    process.exit(0)
  } catch (err) {
    console.error('Failed to seed database:', err)
    process.exit(1)
  }
}

runSeed()
