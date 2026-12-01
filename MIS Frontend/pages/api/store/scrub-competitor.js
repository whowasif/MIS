import { requireStoreApiAuth } from '../../../lib/auth/require-store-api'
import { scrubCompetitorLeakage } from '../../../lib/server/store-api'
import { logAdminActivity } from '../../../lib/server/activity-log'

const clientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null

/**
 * POST /api/store/scrub-competitor
 * Clears competitor peer URLs from short_desc / thumbnail_1 (Price Lagbe cleanup).
 */
export default async function handler(req, res) {
  const auth = requireStoreApiAuth(req)
  if (!auth.ok) {
    return res.status(auth.status).json({ success: false, error: auth.error })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const result = await scrubCompetitorLeakage()
    await logAdminActivity({
      adminId: null,
      adminEmail: 'price-lagbe@store-api',
      action: 'update',
      resource: 'store_api',
      resourceId: null,
      details: JSON.stringify({ op: 'scrub_competitor', ...result }),
      ipAddress: clientIp(req),
    })
    return res.status(200).json({ success: true, ...result })
  } catch (error) {
    const status = error.status || 500
    return res.status(status).json({
      success: false,
      error: error.message || 'Scrub failed',
    })
  }
}
