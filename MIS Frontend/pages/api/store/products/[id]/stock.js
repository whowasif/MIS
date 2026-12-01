import { requireStoreApiAuth } from '../../../../../lib/auth/require-store-api'
import { updateStoreStock } from '../../../../../lib/server/store-api'
import { logAdminActivity } from '../../../../../lib/server/activity-log'

const clientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null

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
    const inStock = req.body?.in_stock
    const result = await updateStoreStock(req.query.id, inStock)
    await logAdminActivity({
      adminId: null,
      adminEmail: 'price-lagbe@store-api',
      action: 'update',
      resource: 'store_api',
      resourceId: result.id,
      details: JSON.stringify({ op: 'update_stock', in_stock: result.in_stock }),
      ipAddress: clientIp(req),
    })
    return res.status(200).json({ success: true, ...result })
  } catch (error) {
    const status = error.status || 500
    return res.status(status).json({
      success: false,
      error: error.message || 'Store stock update failed',
    })
  }
}
