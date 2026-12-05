import express from 'express'
import cors from 'cors'
import { toNodeHandler } from 'better-auth/node'
import { env } from './config/env.js'
import { getAuth } from './config/auth.js'
import serviceRoutes from './routes/serviceRoutes.js'
import locationRoutes from './routes/locationRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import userRoutes from './routes/userRoutes.js'
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js'

export function createApp() {
  const app = express()
  const auth = getAuth()

  app.use(
    cors({
      origin: env.clientUrl,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )

  // Better Auth route handler must be mounted before express.json()
  app.all('/api/auth/*splat', toNodeHandler(auth))

  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (req, res) => {
    res.json({
      success: true,
      service: 'care-server',
      status: 'ok',
      timestamp: new Date().toISOString(),
    })
  })

  app.use('/api/services', serviceRoutes)
  app.use('/api/locations', locationRoutes)
  app.use('/api/bookings', bookingRoutes)
  app.use('/api/users', userRoutes)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
