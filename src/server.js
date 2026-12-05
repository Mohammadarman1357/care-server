import { env } from './config/env.js'
import { connectDatabase } from './config/db.js'
import { initAuth } from './config/auth.js'
import { ensureServicesSeeded } from './seed/servicesSeed.js'
import { createApp } from './app.js'

async function startServer() {
  try {
    const { db } = await connectDatabase()
    console.log('Connected to MongoDB.')

    initAuth(db)
    await ensureServicesSeeded()

    const app = createApp()
    app.listen(env.port, () => {
      console.log(`Care.xyz backend running on http://localhost:${env.port}`)
    })
  } catch (err) {
    console.error('Failed to start care-server:', err)
    process.exit(1)
  }
}

startServer()
