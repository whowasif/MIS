import { requireStoreApiAuth } from '../../../../lib/auth/require-store-api'
import { createStoreProduct, listStoreProducts } from '../../../../lib/server/store-api'
import { logAdminActivity } from '../../../../lib/server/activity-log'

const clientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null

export const config = { api: { bodyParser: { sizeLimit: '12mb' } } }

export default async function handler(req, res) {
  const auth = requireStoreApiAuth(req)
  if (!auth.ok) {
    return res.status(auth.status).json({ success: false, error: auth.error })
  }

  try {
    if (req.method === 'GET') {
      const products = await listStoreProducts({
        limit: req.query?.limit,
        offset: req.query?.offset,
        categoryIds: req.query?.category_ids,
        full: req.query?.full === '1',
      })
      return res.status(200).json({ success: true, api_version: 2, count: products.length, products })
    }

    if (req.method === 'POST') {
      const body = req.body || {}
      const result = await createStoreProduct(body)
      await logAdminActivity({
        adminId: null,
        adminEmail: 'price-lagbe@store-api',
        action: result.created ? 'create' : 'view',
        resource: 'store_api',
        resourceId: result.id,
        details: JSON.stringify({
          op: 'create_product',
          created: result.created,
          matched: result.matched || null,
          name: body.name || null,
          shop: body.source?.shop || null,
          code: body.source?.code || null,
        }),
        ipAddress: clientIp(req),
      })
      return res.status(result.created ? 201 : 200).json({
        success: true,
        id: result.id,
        created: result.created,
        slug: result.slug || undefined,
        matched: result.matched || undefined,
        images: result.images || undefined,
      })
    }

    res.setHeader('Allow', ['GET', 'POST'])
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  } catch (error) {
    const status = error.status || 500
    return res.status(status).json({
      success: false,
      error: error.message || 'Store products request failed',
    })
  }
}
