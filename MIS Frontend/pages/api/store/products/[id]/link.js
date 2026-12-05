import { requireStoreApiAuth } from '../../../../../lib/auth/require-store-api'
import { linkStoreProduct, unlinkStoreProduct } from '../../../../../lib/server/store-api'
import { logAdminActivity } from '../../../../../lib/server/activity-log'

const clientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null

/**
 * POST   {shop, code, url}  link an MIS product to a shop product (Price Lagbe identity)
 * DELETE {shop}             remove that shop's link from the product
 */
export default async function handler(req, res) {
  const auth = requireStoreApiAuth(req)
  if (!auth.ok) {
    return res.status(auth.status).json({ success: false, error: auth.error })
  }
  if (req.method !== 'POST' && req.method !== 'DELETE') {
    res.setHeader('Allow', ['POST', 'DELETE'])
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const body = req.body || {}
    const result =
      req.method === 'POST'
        ? await linkStoreProduct(req.query.id, body)
        : await unlinkStoreProduct(req.query.id, body)
    await logAdminActivity({
      adminId: null,
      adminEmail: 'price-lagbe@store-api',
      action: 'update',
      resource: 'store_api',
      resourceId: result.id,
      details: JSON.stringify({
        op: req.method === 'POST' ? 'link_source' : 'unlink_source',
        shop: body.shop || body.source?.shop || null,
        code: body.code || body.source?.code || null,
      }),
      ipAddress: clientIp(req),
    })
    return res.status(200).json({ success: true, ...result })
  } catch (error) {
    const status = error.status || 500
    return res.status(status).json({
      success: false,
      error: error.message || 'Link request failed',
      existing_id: error.existing_id || undefined,
    })
  }
}
