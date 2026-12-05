"use strict";
exports.id = 9942;
exports.ids = [9942];
exports.modules = {

/***/ 5035:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "R": () => (/* binding */ requireStoreApiAuth)
/* harmony export */ });
/* harmony import */ var crypto__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6113);
/* harmony import */ var crypto__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(crypto__WEBPACK_IMPORTED_MODULE_0__);

const getBearerToken = (req)=>{
    const header = req.headers?.authorization || req.headers?.Authorization || "";
    const value = String(header);
    if (!value.toLowerCase().startsWith("bearer ")) return "";
    return value.slice(7).trim();
};
const safeEqual = (a, b)=>{
    const left = Buffer.from(String(a || ""), "utf8");
    const right = Buffer.from(String(b || ""), "utf8");
    if (left.length !== right.length) return false;
    try {
        return (0,crypto__WEBPACK_IMPORTED_MODULE_0__.timingSafeEqual)(left, right);
    } catch  {
        return false;
    }
};
/**
 * Machine auth for Price Lagbe Store API.
 * Env: PRICE_LAGBE_API_KEY — if empty, API returns 503 (not configured).
 */ const requireStoreApiAuth = (req)=>{
    const expected = String(process.env.PRICE_LAGBE_API_KEY || "").trim();
    if (!expected) {
        return {
            ok: false,
            status: 503,
            error: "Store API is not configured (PRICE_LAGBE_API_KEY missing)."
        };
    }
    const provided = getBearerToken(req);
    if (!provided || !safeEqual(provided, expected)) {
        return {
            ok: false,
            status: 401,
            error: "Unauthorized"
        };
    }
    return {
        ok: true
    };
};


/***/ }),

/***/ 3154:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "KY": () => (/* binding */ createStoreProduct),
/* harmony export */   "Yn": () => (/* binding */ linkStoreProduct),
/* harmony export */   "bT": () => (/* binding */ updateStoreContent),
/* harmony export */   "bz": () => (/* binding */ scrubCompetitorLeakage),
/* harmony export */   "f": () => (/* binding */ listStoreProducts),
/* harmony export */   "oK": () => (/* binding */ unlinkStoreProduct),
/* harmony export */   "pP": () => (/* binding */ updateStoreStock),
/* harmony export */   "z9": () => (/* binding */ updateStorePrice)
/* harmony export */ });
/* unused harmony export ensureStoreSchema */
/* harmony import */ var crypto__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6113);
/* harmony import */ var crypto__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(crypto__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7147);
/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(fs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1017);
/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6548);




const toNumber = (value, fallback = 0)=>{
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
};
const slugify = (value)=>String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 180) || "product";
const HIGHLIGHT_SPEC_KEYS = new Set([
    "processor-brand",
    "processor-model",
    "graphics-card",
    "graphics-model",
    "ram",
    "display-size", 
]);
const COMPETITOR_HOST_RE = /(startech\.com\.bd|ryans\.com|globalbrand\.com\.bd|smartbd\.com)/i;
const isCompetitorAssetUrl = (value)=>{
    const text = String(value || "").trim();
    if (!text) return false;
    return COMPETITOR_HOST_RE.test(text);
};
const labelToSpecKey = (label)=>slugify(label).slice(0, 120);
/** Normalize specs into a flat { key: value } map (MIS products.specifications). */ const normalizeSpecMap = (specs)=>{
    if (specs == null || specs === "") return null;
    if (typeof specs === "object" && !Array.isArray(specs)) {
        const out = {};
        for (const [rawKey, rawVal] of Object.entries(specs)){
            const key = labelToSpecKey(rawKey);
            if (!key || key === "note" && (rawVal == null || rawVal === "")) continue;
            const val = String(rawVal == null ? "" : rawVal).trim();
            if (!val) continue;
            if (COMPETITOR_HOST_RE.test(val)) continue;
            out[key] = val.slice(0, 2000);
        }
        return Object.keys(out).length ? out : null;
    }
    const text = String(specs).trim();
    if (!text) return null;
    try {
        return normalizeSpecMap(JSON.parse(text));
    } catch  {
        // Listing bullets: "Processor: Intel… RAM: 16GB…"
        const out1 = {};
        const parts = text.split(/(?=(?:Processor|RAM|Ram|Storage|Display|Graphics|Features|MPN|Model)\s*:)/i);
        for (const part of parts){
            const m = part.match(/^\s*([^:]{2,60})\s*:\s*([\s\S]+)$/);
            if (!m) continue;
            const key1 = labelToSpecKey(m[1]);
            const val1 = m[2].replace(/\s+/g, " ").trim();
            if (key1 && val1 && !COMPETITOR_HOST_RE.test(val1)) out1[key1] = val1.slice(0, 2000);
        }
        if (Object.keys(out1).length) return out1;
        if (COMPETITOR_HOST_RE.test(text)) return null;
        return {
            note: text.slice(0, 2000)
        };
    }
};
const parseSpecs = (specs)=>{
    const map = normalizeSpecMap(specs);
    return map ? JSON.stringify(map) : null;
};
const resolveSpecOwnerCategoryId = async (db, categoryId)=>{
    const [own] = await db.execute("SELECT id FROM category_specs WHERE category_id = ? LIMIT 1", [
        categoryId
    ]);
    if (own.length) return categoryId;
    const [catRows] = await db.execute("SELECT parent_id FROM categories WHERE id = ? LIMIT 1", [
        categoryId, 
    ]);
    const parentId = catRows[0]?.parent_id;
    if (parentId) {
        const [parentSpecs] = await db.execute("SELECT id FROM category_specs WHERE category_id = ? LIMIT 1", [
            parentId
        ]);
        if (parentSpecs.length) return parentId;
    }
    return categoryId;
};
/** Ensure category_specs rows exist for every key in the product JSON. */ const ensureCategorySpecs = async (db, categoryId, specMap)=>{
    if (!specMap || !categoryId) return {
        created: 0
    };
    const ownerId = await resolveSpecOwnerCategoryId(db, categoryId);
    const [existing] = await db.execute("SELECT spec_name FROM category_specs WHERE category_id = ?", [
        ownerId
    ]);
    const have = new Set(existing.map((r)=>String(r.spec_name || "").toLowerCase()));
    let created = 0;
    let order = existing.length;
    for (const key of Object.keys(specMap)){
        if (!key || have.has(key.toLowerCase())) continue;
        const label = key.split("-").filter(Boolean).map((w)=>w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        const isHighlight = HIGHLIGHT_SPEC_KEYS.has(key) ? 1 : 0;
        order += 1;
        try {
            await db.execute(`INSERT INTO category_specs
          (category_id, spec_name, spec_label, display_order, is_filterable, is_highlight)
         VALUES (?, ?, ?, ?, 0, ?)`, [
                ownerId,
                key,
                label || key,
                order,
                isHighlight
            ]);
        } catch (error) {
            // Older schema without is_highlight
            if (!String(error.message || "").toLowerCase().includes("is_highlight")) throw error;
            await db.execute(`INSERT INTO category_specs
          (category_id, spec_name, spec_label, display_order, is_filterable)
         VALUES (?, ?, ?, ?, 0)`, [
                ownerId,
                key,
                label || key,
                order
            ]);
        }
        have.add(key.toLowerCase());
        created += 1;
    }
    return {
        created,
        ownerId
    };
};
const uploadsDirectory = path__WEBPACK_IMPORTED_MODULE_2___default().join(process.cwd(), "public", "uploads", "admin");
const saveImageBuffer = async (buf, preferredExt = ".jpg")=>{
    if (!buf || !buf.length || buf.length > 8 * 1024 * 1024) return "";
    let ext = preferredExt || ".jpg";
    if (!ext.startsWith(".")) ext = `.${ext}`;
    ext = ext.toLowerCase().slice(0, 5);
    await fs__WEBPACK_IMPORTED_MODULE_1__.promises.mkdir(uploadsDirectory, {
        recursive: true
    });
    const fileName = `pl-${Date.now()}-${crypto__WEBPACK_IMPORTED_MODULE_0___default().randomBytes(6).toString("hex")}${ext}`;
    const destination = path__WEBPACK_IMPORTED_MODULE_2___default().join(uploadsDirectory, fileName);
    await fs__WEBPACK_IMPORTED_MODULE_1__.promises.writeFile(destination, buf);
    return `/uploads/admin/${fileName}`;
};
/** Accept data URL or raw base64 from Price Lagbe (avoids server outbound blocks). */ const ingestImageBase64 = async (raw, extHint = "")=>{
    const input = String(raw || "").trim();
    if (!input) return "";
    let ext = extHint || ".jpg";
    let b64 = input;
    const dataUrl = input.match(/^data:image\/([a-z0-9+.-]+);base64,(.+)$/i);
    if (dataUrl) {
        ext = `.${dataUrl[1].toLowerCase().replace("jpeg", "jpg")}`;
        b64 = dataUrl[2];
    }
    try {
        const buf = Buffer.from(b64, "base64");
        return await saveImageBuffer(buf, ext);
    } catch  {
        return "";
    }
};
const candidateImageUrls = (input)=>{
    const urls = [
        input
    ];
    // StarTech often 404s unsized cache paths; try larger sized variants instead.
    if (/-\d+x\d+(?=\.(?:jpg|jpeg|png|webp|gif))/i.test(input)) {
        for (const size of [
            "800x800",
            "500x500",
            "300x300"
        ]){
            urls.push(input.replace(/-\d+x\d+(?=\.(?:jpg|jpeg|png|webp|gif))/i, `-${size}`));
        }
    }
    return [
        ...new Set(urls)
    ];
};
/**
 * Download a remote product image into /uploads/admin so the storefront never
 * hotlinks competitor CDNs. Local /uploads paths pass through.
 */ const ingestProductImage = async (rawUrl)=>{
    const input = String(rawUrl || "").trim();
    if (!input) return "";
    if (input.startsWith("/uploads/")) return input;
    if (!/^https?:\/\//i.test(input)) return "";
    let parsed;
    try {
        parsed = new URL(input);
    } catch  {
        return "";
    }
    for (const fetchUrl of candidateImageUrls(input)){
        try {
            const resp = await fetch(fetchUrl, {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
                    Referer: `${parsed.protocol}//${parsed.host}/`
                },
                redirect: "follow"
            });
            if (!resp.ok) continue;
            const contentType = String(resp.headers.get("content-type") || "").toLowerCase();
            if (contentType && !contentType.startsWith("image/")) continue;
            const buf = Buffer.from(await resp.arrayBuffer());
            let ext = path__WEBPACK_IMPORTED_MODULE_2___default().extname(new URL(fetchUrl).pathname || "").toLowerCase();
            if (!ext || ext.length > 5) {
                if (contentType.includes("png")) ext = ".png";
                else if (contentType.includes("webp")) ext = ".webp";
                else if (contentType.includes("gif")) ext = ".gif";
                else ext = ".jpg";
            }
            const saved = await saveImageBuffer(buf, ext);
            if (saved) return saved;
        } catch  {
        // try next candidate
        }
    }
    return "";
};
const resolveProductImage = async (body = {})=>{
    const fromB64 = await ingestImageBase64(body.image_base64 || body.imageBase64, body.image_ext || "");
    if (fromB64) return fromB64;
    return ingestProductImage(String(body.image || body.thumbnail_1 || "").trim());
};
/** Clear competitor URLs mistakenly stored in public product fields. */ const scrubCompetitorLeakage = async ()=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const [descResult] = await db.execute(`UPDATE products
     SET short_desc = NULL, updated_at = NOW()
     WHERE deleted_at IS NULL
       AND short_desc IS NOT NULL
       AND short_desc <> ''
       AND (
         short_desc LIKE '%startech.com.bd%'
         OR short_desc LIKE '%ryans.com%'
         OR short_desc LIKE '%globalbrand.com.bd%'
         OR short_desc LIKE '%smartbd.com%'
       )`);
    const [imageResult] = await db.execute(`UPDATE products
     SET thumbnail_1 = NULL, updated_at = NOW()
     WHERE deleted_at IS NULL
       AND thumbnail_1 IS NOT NULL
       AND thumbnail_1 <> ''
       AND (
         thumbnail_1 LIKE '%startech.com.bd%'
         OR thumbnail_1 LIKE '%ryans.com%'
         OR thumbnail_1 LIKE '%globalbrand.com.bd%'
         OR thumbnail_1 LIKE '%smartbd.com%'
       )`);
    return {
        short_desc_cleared: descResult.affectedRows || 0,
        thumbnail_cleared: imageResult.affectedRows || 0
    };
};
// ---------------------------------------------------------------------------
// Product ↔ shop links (private; never shown on the storefront)
// ---------------------------------------------------------------------------
const SHOP_RE = /^[a-z0-9_-]{2,40}$/;
const httpError = (status, message, extra = {})=>{
    const err = new Error(message);
    err.status = status;
    Object.assign(err, extra);
    return err;
};
let schemaReady = null;
/** Create product_sources on first use (additive, safe on live MariaDB). */ const ensureStoreSchema = async ()=>{
    if (!schemaReady) {
        schemaReady = (async ()=>{
            const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
            await db.query(`CREATE TABLE IF NOT EXISTS product_sources (
        id INT NOT NULL AUTO_INCREMENT,
        product_id INT NOT NULL,
        shop VARCHAR(40) NOT NULL,
        shop_code VARCHAR(64) NOT NULL,
        shop_url VARCHAR(512) DEFAULT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_product_sources_shop_code (shop, shop_code),
        KEY idx_product_sources_product (product_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);
        })().catch((error)=>{
            schemaReady = null;
            throw error;
        });
    }
    return schemaReady;
};
const parseSource = (raw, { required =false  } = {})=>{
    if (!raw || typeof raw !== "object") {
        if (required) throw httpError(400, "source {shop, code} is required");
        return null;
    }
    const shop = String(raw.shop || "").trim().toLowerCase();
    const code = String(raw.code || raw.shop_code || "").trim();
    const url = String(raw.url || raw.shop_url || "").trim().slice(0, 512);
    if (!SHOP_RE.test(shop) || !code || code.length > 64) {
        throw httpError(400, "source.shop and source.code are required");
    }
    return {
        shop,
        code,
        url: url || null
    };
};
/** Live product currently linked to this shop product, or null (stale links are removed). */ const findLinkedProduct = async (conn, source)=>{
    const [rows] = await conn.execute(`SELECT ps.id AS link_id, p.id AS product_id, p.deleted_at
       FROM product_sources ps
       LEFT JOIN products p ON p.id = ps.product_id
      WHERE ps.shop = ? AND ps.shop_code = ? LIMIT 1`, [
        source.shop,
        source.code
    ]);
    if (!rows.length) return null;
    const row = rows[0];
    if (!row.product_id || row.deleted_at) {
        await conn.execute("DELETE FROM product_sources WHERE id = ?", [
            row.link_id
        ]);
        return null;
    }
    return row.product_id;
};
const upsertLink = async (conn, productId, source)=>{
    await conn.execute(`INSERT INTO product_sources (product_id, shop, shop_code, shop_url)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE product_id = VALUES(product_id), shop_url = VALUES(shop_url)`, [
        productId,
        source.shop,
        source.code,
        source.url
    ]);
};
const linkStoreProduct = async (id, body = {})=>{
    await ensureStoreSchema();
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const source = parseSource(body.source || body, {
        required: true
    });
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();
        const existing = await findLinkedProduct(conn, source);
        if (existing && Number(existing) !== Number(row.id)) {
            await conn.rollback();
            throw httpError(409, `This ${source.shop} product is already linked to product ${existing}`, {
                existing_id: existing
            });
        }
        // One link per shop per product: replace an older link from the same shop.
        await conn.execute("DELETE FROM product_sources WHERE product_id = ? AND shop = ? AND shop_code <> ?", [
            row.id,
            source.shop,
            source.code, 
        ]);
        await upsertLink(conn, row.id, source);
        await conn.commit();
        return {
            id: row.id,
            linked: true,
            shop: source.shop,
            code: source.code
        };
    } catch (error) {
        try {
            await conn.rollback();
        } catch  {
        // already rolled back
        }
        throw error;
    } finally{
        conn.release();
    }
};
const unlinkStoreProduct = async (id, body = {})=>{
    await ensureStoreSchema();
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const productId = Number(id);
    const shop = String(body.shop || "").trim().toLowerCase();
    if (!Number.isFinite(productId) || !SHOP_RE.test(shop)) throw httpError(400, "id and shop are required");
    const [result] = await db.execute("DELETE FROM product_sources WHERE product_id = ? AND shop = ?", [
        productId,
        shop, 
    ]);
    return {
        id: productId,
        removed: result.affectedRows || 0
    };
};
// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------
const MAX_IMAGES = 8;
/** Save up to 8 images; each item is {base64, ext} or a data URL string. Returns local paths. */ const saveImageList = async (images)=>{
    const list = Array.isArray(images) ? images.slice(0, MAX_IMAGES) : [];
    const saved = [];
    for (const item of list){
        const raw = typeof item === "string" ? item : item?.base64 || item?.data || "";
        const ext = typeof item === "object" && item ? item.ext || "" : "";
        const local = await ingestImageBase64(raw, ext);
        if (local && !saved.includes(local)) saved.push(local);
    }
    return saved;
};
const removeSavedImages = async (paths)=>{
    for (const p of paths || []){
        if (!String(p).startsWith("/uploads/admin/pl-")) continue;
        try {
            await fs__WEBPACK_IMPORTED_MODULE_1__.promises.unlink(path__WEBPACK_IMPORTED_MODULE_2___default().join(process.cwd(), "public", p));
        } catch  {
        // ignore
        }
    }
};
// ---------------------------------------------------------------------------
// Read
// ---------------------------------------------------------------------------
const parseJsonColumn = (value)=>{
    if (value == null || value === "") return null;
    if (typeof value === "object") return value;
    try {
        return JSON.parse(value);
    } catch  {
        return null;
    }
};
const mapProductRow = (row, { full =false  } = {})=>{
    const out = {
        id: row.id,
        name: row.name || "",
        slug: row.slug || "",
        brand: row.brand || "",
        model: row.model || "",
        mpn: row.mpn || "",
        sku: row.model || "",
        price: toNumber(row.price),
        regular_price: toNumber(row.regular_price),
        stock_qty: toNumber(row.stock_qty),
        in_stock: toNumber(row.stock_qty) > 0,
        category_id: row.category_id == null ? null : Number(row.category_id),
        thumbnail_1: row.thumbnail_1 || "",
        image: row.thumbnail_1 || "",
        is_active: Boolean(row.is_active),
        sources: String(row.sources || "").split("|").filter(Boolean).map((part)=>{
            const [shop, ...rest] = part.split(":");
            return {
                shop,
                code: rest.join(":")
            };
        })
    };
    if (full) {
        out.specifications = parseJsonColumn(row.specifications) || {};
        out.photos = parseJsonColumn(row.photos) || [];
        out.thumbnail_2 = row.thumbnail_2 || "";
        out.short_desc = row.short_desc || "";
    }
    return out;
};
const listStoreProducts = async ({ limit =500 , offset =0 , categoryIds ="" , full =false  } = {})=>{
    await ensureStoreSchema();
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const safeLimit = Math.min(Math.max(Number(limit) || 500, 1), 2000);
    const safeOffset = Math.max(Number(offset) || 0, 0);
    const ids = String(categoryIds || "").split(",").map((v)=>Number(v)).filter((v)=>Number.isInteger(v) && v > 0).slice(0, 200);
    const where = [
        "p.deleted_at IS NULL"
    ];
    if (ids.length) where.push(`p.category_id IN (${ids.join(",")})`);
    const extra = full ? ", p.specifications, p.photos, p.thumbnail_2, p.short_desc" : "";
    const [rows] = await db.query(`SELECT p.id, p.name, p.slug, p.brand, p.model, p.mpn, p.price, p.regular_price, p.stock_qty,
            p.category_id, p.thumbnail_1, p.is_active${extra},
            (SELECT GROUP_CONCAT(CONCAT(ps.shop, ':', ps.shop_code) SEPARATOR '|')
               FROM product_sources ps WHERE ps.product_id = p.id) AS sources
       FROM products p
      WHERE ${where.join(" AND ")}
      ORDER BY p.id ASC
      LIMIT ${safeLimit} OFFSET ${safeOffset}`);
    return rows.map((row)=>mapProductRow(row, {
            full
        }));
};
const ensureProductExists = async (db, id)=>{
    const productId = Number(id);
    if (!Number.isFinite(productId) || productId <= 0) throw httpError(400, "Invalid product id");
    const [rows] = await db.execute("SELECT id, price, regular_price, stock_qty, category_id FROM products WHERE id = ? AND deleted_at IS NULL LIMIT 1", [
        productId
    ]);
    if (!rows.length) throw httpError(404, "Product not found");
    return rows[0];
};
const ensureCategoryExists = async (db, categoryId)=>{
    const cid = Number(categoryId);
    if (!Number.isFinite(cid) || cid <= 0) throw httpError(400, "category_id is required");
    const [rows] = await db.execute("SELECT id FROM categories WHERE id = ? AND deleted_at IS NULL LIMIT 1", [
        cid
    ]);
    if (!rows.length) throw httpError(400, "category_id not found");
    return cid;
};
const uniqueSlug = async (db, base)=>{
    const slug = slugify(base);
    for(let n = 0; n <= 500; n += 1){
        const candidate = n === 0 ? slug : `${slug}-${n}`;
        const [rows] = await db.execute("SELECT id FROM products WHERE slug = ? LIMIT 1", [
            candidate
        ]);
        if (!rows.length) return candidate;
    }
    return `${slug}-${Date.now()}`;
};
// ---------------------------------------------------------------------------
// Write
// ---------------------------------------------------------------------------
const updateStorePrice = async (id, priceInput)=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const price = toNumber(priceInput, NaN);
    if (!Number.isFinite(price) || price <= 0) throw httpError(400, "price must be a positive number");
    const regular = toNumber(row.regular_price);
    const nextRegular = Math.max(regular, price);
    await db.execute("UPDATE products SET price = ?, regular_price = ?, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL", [
        price,
        nextRegular,
        row.id
    ]);
    return {
        id: row.id,
        old_price: toNumber(row.price),
        price,
        regular_price: nextRegular
    };
};
const updateStoreStock = async (id, inStock)=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const wantInStock = Boolean(inStock);
    let nextQty = toNumber(row.stock_qty);
    if (!wantInStock) nextQty = 0;
    else if (nextQty <= 0) nextQty = 1;
    await db.execute("UPDATE products SET stock_qty = ?, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL", [
        nextQty,
        row.id, 
    ]);
    return {
        id: row.id,
        stock_qty: nextQty,
        in_stock: nextQty > 0
    };
};
const updateStoreContent = async (id, body = {})=>{
    await ensureStoreSchema();
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const fields = [];
    const params = [];
    let savedImages = [];
    if (body.name != null && String(body.name).trim()) {
        fields.push("name = ?");
        params.push(String(body.name).trim().slice(0, 500));
    }
    if (body.brand != null) {
        fields.push("brand = ?");
        params.push(String(body.brand).trim().slice(0, 255) || null);
    }
    if (Array.isArray(body.images) && body.images.length) {
        savedImages = await saveImageList(body.images);
        if (!savedImages.length) throw httpError(400, "None of the images could be saved");
        fields.push("thumbnail_1 = ?", "photos = ?");
        params.push(savedImages[0], JSON.stringify(savedImages));
    } else if (body.image != null || body.thumbnail_1 != null || body.image_base64 || body.imageBase64) {
        const img = await resolveProductImage(body);
        fields.push("thumbnail_1 = ?");
        params.push(img || null);
    }
    if (body.specs != null || body.specifications != null) {
        const specMap = normalizeSpecMap(body.specs ?? body.specifications);
        fields.push("specifications = ?");
        params.push(specMap ? JSON.stringify(specMap) : null);
        if (specMap && row.category_id) await ensureCategorySpecs(db, row.category_id, specMap);
    }
    if (body.short_desc != null) {
        const desc = String(body.short_desc);
        fields.push("short_desc = ?");
        params.push(isCompetitorAssetUrl(desc) ? null : desc);
    }
    if (body.mpn != null) {
        fields.push("mpn = ?");
        params.push(String(body.mpn).trim().slice(0, 120) || null);
    }
    if (body.model != null || body.sku != null || body.product_code != null) {
        fields.push("model = ?");
        params.push(String(body.model ?? body.sku ?? body.product_code ?? "").trim().slice(0, 255) || null);
    }
    if (!fields.length) throw httpError(400, "No updatable content fields provided");
    params.push(row.id);
    try {
        await db.execute(`UPDATE products SET ${fields.join(", ")}, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL`, params);
    } catch (error) {
        await removeSavedImages(savedImages);
        throw error;
    }
    const source = parseSource(body.source);
    if (source) await linkStoreProduct(row.id, {
        source
    });
    return {
        id: row.id,
        updated: true,
        images: savedImages.length || undefined
    };
};
/**
 * Create a product from an approved shop listing.
 * Duplicate guard, in order: same shop product (product_sources) → same MPN → same name.
 * When a duplicate is found nothing is created and the existing id is returned.
 */ const createStoreProduct = async (body = {})=>{
    await ensureStoreSchema();
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const name = String(body.name || "").trim().slice(0, 500);
    if (!name) throw httpError(400, "name is required");
    const price = toNumber(body.price, NaN);
    if (!Number.isFinite(price) || price <= 0) throw httpError(400, "price must be a positive number");
    const categoryId = await ensureCategoryExists(db, body.category_id);
    const source = parseSource(body.source, {
        required: true
    });
    const mpn = String(body.mpn || "").trim().slice(0, 120);
    const model = String(body.model || body.sku || "").trim().slice(0, 255);
    const brand = String(body.brand || "").trim().slice(0, 255);
    const specMap = normalizeSpecMap(body.specs || body.specifications);
    const shortDescRaw = String(body.short_desc || "").trim();
    const shortDesc = isCompetitorAssetUrl(shortDescRaw) ? "" : shortDescRaw;
    const type = String(body.type || "Hardware").trim().slice(0, 100) || "Hardware";
    const regular = Math.max(body.regular_price != null ? toNumber(body.regular_price) : price, price);
    const stockQty = body.in_stock != null ? body.in_stock ? 1 : 0 : body.stock_qty != null ? Math.max(0, toNumber(body.stock_qty)) : 1;
    const conn = await db.getConnection();
    let savedImages = [];
    try {
        await conn.beginTransaction();
        const linked = await findLinkedProduct(conn, source);
        if (linked) {
            await conn.commit();
            return {
                id: linked,
                created: false,
                matched: "source"
            };
        }
        if (mpn) {
            const [byMpn] = await conn.execute("SELECT id FROM products WHERE mpn = ? AND deleted_at IS NULL LIMIT 1", [
                mpn
            ]);
            if (byMpn.length) {
                await conn.commit();
                return {
                    id: byMpn[0].id,
                    created: false,
                    matched: "mpn"
                };
            }
        }
        const [byName] = await conn.execute("SELECT id FROM products WHERE LOWER(TRIM(name)) = LOWER(?) AND deleted_at IS NULL LIMIT 1", [
            name
        ]);
        if (byName.length) {
            await conn.commit();
            return {
                id: byName[0].id,
                created: false,
                matched: "name"
            };
        }
        savedImages = await saveImageList(body.images);
        if (!savedImages.length) throw httpError(400, "At least one product photo is required");
        const slug = await uniqueSlug(conn, body.slug || name);
        const [result] = await conn.execute(`INSERT INTO products
        (name, slug, short_desc, brand, model, mpn, type, category_id,
         regular_price, price, stock_qty, is_active, is_featured, thumbnail_1, photos, specifications)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?, ?)`, [
            name,
            slug,
            shortDesc || null,
            brand || null,
            model || null,
            mpn || null,
            type,
            categoryId,
            regular,
            price,
            stockQty,
            savedImages[0],
            JSON.stringify(savedImages),
            specMap ? JSON.stringify(specMap) : null, 
        ]);
        await upsertLink(conn, result.insertId, source);
        if (specMap) await ensureCategorySpecs(conn, categoryId, specMap);
        await conn.commit();
        return {
            id: result.insertId,
            created: true,
            slug,
            images: savedImages.length
        };
    } catch (error) {
        try {
            await conn.rollback();
        } catch  {
        // ignore
        }
        await removeSavedImages(savedImages);
        if (error && error.code === "ER_DUP_ENTRY") {
            // Another request linked the same shop product a moment ago.
            const linked1 = await findLinkedProduct(db, source);
            if (linked1) return {
                id: linked1,
                created: false,
                matched: "source"
            };
        }
        throw error;
    } finally{
        conn.release();
    }
};


/***/ })

};
;