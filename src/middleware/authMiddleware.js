import { fromNodeHeaders } from 'better-auth/node'
import { getAuth } from '../config/auth.js'

export async function requireAuth(req, res, next) {
  try {
    const auth = getAuth()
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    })

    if (!session || !session.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in to continue.',
      })
    }

    req.user = session.user
    req.session = session.session
    return next()
  } catch (err) {
    return next(err)
  }
}
