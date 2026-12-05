import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { env } from './env.js'

let authInstance = null

export function initAuth(db) {
  if (authInstance) return authInstance

  const socialProviders = {}
  if (env.googleClientId && env.googleClientSecret) {
    socialProviders.google = {
      clientId: env.googleClientId,
      clientSecret: env.googleClientSecret,
    }
  }

  authInstance = betterAuth({
    database: mongodbAdapter(db),
    secret: env.betterAuthSecret,
    baseURL: env.betterAuthUrl,
    trustedOrigins: [env.clientUrl],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
    },
    socialProviders,
    user: {
      additionalFields: {
        nidNumber: {
          type: 'string',
          required: false,
          defaultValue: '',
        },
        contactNumber: {
          type: 'string',
          required: false,
          defaultValue: '',
        },
      },
    },
    advanced: {
      defaultCookieAttributes: {
        sameSite: env.isProd ? 'none' : 'lax',
        secure: env.isProd,
        httpOnly: true,
      },
    },
  })

  return authInstance
}

export function getAuth() {
  if (!authInstance) {
    throw new Error('Better Auth is not initialized. Call initAuth(db) first.')
  }
  return authInstance
}
