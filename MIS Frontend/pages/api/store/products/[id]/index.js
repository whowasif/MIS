import { requireStoreApiAuth } from '../../../../../lib/auth/require-store-api'
import { updateStoreContent } from '../../../../../lib/server/store-api'
import { logAdminActivity } from '../../../../../lib/server/activity-log'

const clientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null

export const config = { api: { bodyParser: { sizeLimit: '12mb' } } }

export default async function handler(req, res) {
  const auth = requireStoreApiAuth(req)
  if (!auth.ok) {
    return res.status(auth.status).json({ success: false, error: auth.error })
  }

  if (req.method !== 'PUT') {
    res.setHeader('Allow', ['PUT'])
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const id = req.query.id
    const result = await updateStoreContent(id, req.body || {})
    await logAdminActivity({
      adminId: null,
      adminEmail: 'price-lagbe@store-api',
      action: 'update',
      resource: 'store_api',
      resourceId: result.id,
      details: JSON.stringify({ op: 'update_content', fields: Object.keys(req.body || {}) }),
      ipAddress: clientIp(req),
    })
    return res.status(200).json({ success: true, ...result })
  } catch (error) {
    const status = error.status || 500
    return res.status(status).json({
      success: false,
      error: error.message || 'Store content update failed',
    })
  }
}
