import { timingSafeEqual } from 'crypto'

const getBearerToken = (req) => {
  const header = req.headers?.authorization || req.headers?.Authorization || ''
  const value = String(header)
  if (!value.toLowerCase().startsWith('bearer ')) return ''
  return value.slice(7).trim()
}

const safeEqual = (a, b) => {
  const left = Buffer.from(String(a || ''), 'utf8')
  const right = Buffer.from(String(b || ''), 'utf8')
  if (left.length !== right.length) return false
  try {
    return timingSafeEqual(left, right)
  } catch {
    return false
  }
}

/**
 * Machine auth for Price Lagbe Store API.
 * Env: PRICE_LAGBE_API_KEY — if empty, API returns 503 (not configured).
 */
export const requireStoreApiAuth = (req) => {
  const expected = String(process.env.PRICE_LAGBE_API_KEY || '').trim()
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: 'Store API is not configured (PRICE_LAGBE_API_KEY missing).',
    }
  }

  const provided = getBearerToken(req)
  if (!provided || !safeEqual(provided, expected)) {
    return {
      ok: false,
      status: 401,
      error: 'Unauthorized',
    }
  }

  return { ok: true }
}
