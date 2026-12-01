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
/* harmony export */   "bT": () => (/* binding */ updateStoreContent),
/* harmony export */   "bz": () => (/* binding */ scrubCompetitorLeakage),
/* harmony export */   "f": () => (/* binding */ listStoreProducts),
/* harmony export */   "pP": () => (/* binding */ updateStoreStock),
/* harmony export */   "z9": () => (/* binding */ updateStorePrice)
/* harmony export */ });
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
const mapProductRow = (row)=>({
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
        is_active: Boolean(row.is_active)
    });
const ensureProductExists = async (db, id)=>{
    const productId = Number(id);
    if (!Number.isFinite(productId) || productId <= 0) {
        const err = new Error("Invalid product id");
        err.status = 400;
        throw err;
    }
    const [rows] = await db.execute("SELECT id, price, regular_price, stock_qty FROM products WHERE id = ? AND deleted_at IS NULL LIMIT 1", [
        productId
    ]);
    if (!rows.length) {
        const err1 = new Error("Product not found");
        err1.status = 404;
        throw err1;
    }
    return rows[0];
};
const ensureCategoryExists = async (db, categoryId)=>{
    const cid = Number(categoryId);
    if (!Number.isFinite(cid) || cid <= 0) {
        const err = new Error("category_id is required");
        err.status = 400;
        throw err;
    }
    const [rows] = await db.execute("SELECT id FROM categories WHERE id = ? AND deleted_at IS NULL LIMIT 1", [
        cid
    ]);
    if (!rows.length) {
        const err1 = new Error("category_id not found");
        err1.status = 400;
        throw err1;
    }
    return cid;
};
const uniqueSlug = async (db, base)=>{
    let slug = slugify(base);
    let n = 0;
    for(;;){
        const candidate = n === 0 ? slug : `${slug}-${n}`;
        const [rows] = await db.execute("SELECT id FROM products WHERE slug = ? AND deleted_at IS NULL LIMIT 1", [
            candidate
        ]);
        if (!rows.length) return candidate;
        n += 1;
        if (n > 500) {
            return `${slug}-${Date.now()}`;
        }
    }
};
const listStoreProducts = async ({ limit =500 , offset =0  } = {})=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const safeLimit = Math.min(Math.max(Number(limit) || 500, 1), 2000);
    const safeOffset = Math.max(Number(offset) || 0, 0);
    const sqlWithMpn = `SELECT id, name, slug, brand, model, mpn, price, regular_price, stock_qty,
            category_id, thumbnail_1, is_active
     FROM products
     WHERE deleted_at IS NULL
     ORDER BY id ASC
     LIMIT ${safeLimit} OFFSET ${safeOffset}`;
    const sqlNoMpn = `SELECT id, name, slug, brand, model, price, regular_price, stock_qty,
            category_id, thumbnail_1, is_active
     FROM products
     WHERE deleted_at IS NULL
     ORDER BY id ASC
     LIMIT ${safeLimit} OFFSET ${safeOffset}`;
    try {
        const [rows] = await db.query(sqlWithMpn);
        return rows.map(mapProductRow);
    } catch (error) {
        // Before migration add-price-lagbe-store.sql runs, mpn may be missing.
        if (String(error.message || "").toLowerCase().includes("mpn")) {
            const [rows1] = await db.query(sqlNoMpn);
            return rows1.map((row)=>mapProductRow({
                    ...row,
                    mpn: null
                }));
        }
        throw error;
    }
};
const updateStorePrice = async (id, priceInput)=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const price = toNumber(priceInput, NaN);
    if (!Number.isFinite(price) || price < 0) {
        const err = new Error("price must be a non-negative number");
        err.status = 400;
        throw err;
    }
    const regular = toNumber(row.regular_price);
    const nextRegular = regular > price ? regular : Math.max(regular, price);
    await db.execute("UPDATE products SET price = ?, regular_price = ?, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL", [
        price,
        nextRegular,
        row.id
    ]);
    return {
        id: row.id,
        price,
        regular_price: nextRegular
    };
};
const updateStoreStock = async (id, inStock)=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const wantInStock = Boolean(inStock);
    let nextQty = toNumber(row.stock_qty);
    if (!wantInStock) {
        nextQty = 0;
    } else if (nextQty <= 0) {
        nextQty = 1;
    }
    await db.execute("UPDATE products SET stock_qty = ?, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL", [
        nextQty,
        row.id
    ]);
    return {
        id: row.id,
        stock_qty: nextQty,
        in_stock: nextQty > 0
    };
};
const updateStoreContent = async (id, body = {})=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const row = await ensureProductExists(db, id);
    const fields = [];
    const params = [];
    if (body.name != null && String(body.name).trim()) {
        fields.push("name = ?");
        params.push(String(body.name).trim());
    }
    if (body.image != null || body.thumbnail_1 != null || body.image_base64 || body.imageBase64) {
        const img = await resolveProductImage(body);
        fields.push("thumbnail_1 = ?");
        params.push(img || null);
    }
    if (body.specs != null || body.specifications != null) {
        const specMap = normalizeSpecMap(body.specs ?? body.specifications);
        fields.push("specifications = ?");
        params.push(specMap ? JSON.stringify(specMap) : null);
        if (specMap) {
            const [prodRows] = await db.execute("SELECT category_id FROM products WHERE id = ? AND deleted_at IS NULL LIMIT 1", [
                row.id
            ]);
            const cid = prodRows[0]?.category_id;
            if (cid) await ensureCategorySpecs(db, cid, specMap);
        }
    }
    if (body.short_desc != null) {
        const desc = String(body.short_desc);
        fields.push("short_desc = ?");
        params.push(isCompetitorAssetUrl(desc) ? null : desc);
    }
    if (body.mpn != null) {
        fields.push("mpn = ?");
        params.push(String(body.mpn).trim() || null);
    }
    if (body.model != null || body.sku != null || body.product_code != null) {
        fields.push("model = ?");
        params.push(String(body.model ?? body.sku ?? body.product_code ?? "").trim() || null);
    }
    if (!fields.length) {
        const err = new Error("No updatable content fields provided");
        err.status = 400;
        throw err;
    }
    params.push(row.id);
    await db.execute(`UPDATE products SET ${fields.join(", ")}, updated_at = NOW() WHERE id = ? AND deleted_at IS NULL`, params);
    return {
        id: row.id,
        updated: true
    };
};
const createStoreProduct = async (body = {})=>{
    const db = (0,_db__WEBPACK_IMPORTED_MODULE_3__/* .getDbPool */ .z)();
    const name = String(body.name || "").trim();
    if (!name) {
        const err = new Error("name is required");
        err.status = 400;
        throw err;
    }
    const price = toNumber(body.price, NaN);
    if (!Number.isFinite(price) || price < 0) {
        const err1 = new Error("price must be a non-negative number");
        err1.status = 400;
        throw err1;
    }
    const categoryId = await ensureCategoryExists(db, body.category_id);
    const mpn = String(body.mpn || "").trim();
    const model = String(body.model || body.sku || body.product_code || "").trim();
    const specMap = normalizeSpecMap(body.specs || body.specifications);
    const specs = specMap ? JSON.stringify(specMap) : null;
    if (specMap) {
        await ensureCategorySpecs(db, categoryId, specMap);
    }
    let brand = String(body.brand || "").trim();
    if (!brand && specMap) {
        brand = String(specMap["processor-brand"] || specMap.brand || "").trim();
    }
    const type = String(body.type || "Hardware").trim() || "Hardware";
    // Never fall back to source_url — peer URLs must not appear on the storefront.
    const shortDescRaw = String(body.short_desc || "").trim();
    const shortDesc = isCompetitorAssetUrl(shortDescRaw) ? "" : shortDescRaw;
    // Prefer base64 from Price Lagbe; else download remote URL into /uploads/admin.
    const image = await resolveProductImage(body);
    // Idempotent: same MPN or same slug → return existing id (no duplicate)
    if (mpn) {
        const [byMpn] = await db.execute("SELECT id FROM products WHERE mpn = ? AND deleted_at IS NULL LIMIT 1", [
            mpn
        ]);
        if (byMpn.length) {
            return {
                id: byMpn[0].id,
                created: false,
                matched: "mpn"
            };
        }
    }
    const slug = await uniqueSlug(db, body.slug || name);
    const [bySlug] = await db.execute("SELECT id FROM products WHERE slug = ? AND deleted_at IS NULL LIMIT 1", [
        slug
    ]);
    if (bySlug.length) {
        return {
            id: bySlug[0].id,
            created: false,
            matched: "slug"
        };
    }
    const stockQty = body.stock_qty != null ? Math.max(0, toNumber(body.stock_qty)) : 1;
    const regular = body.regular_price != null ? toNumber(body.regular_price) : price;
    const withMpnParams = [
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
        image || null,
        specs, 
    ];
    try {
        const [result] = await db.execute(`INSERT INTO products
        (name, slug, short_desc, brand, model, mpn, type, category_id,
         regular_price, price, stock_qty, is_active, is_featured, thumbnail_1, specifications)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?)`, withMpnParams);
        return {
            id: result.insertId,
            created: true,
            slug
        };
    } catch (error) {
        if (!String(error.message || "").toLowerCase().includes("mpn")) throw error;
        const [result1] = await db.execute(`INSERT INTO products
        (name, slug, short_desc, brand, model, type, category_id,
         regular_price, price, stock_qty, is_active, is_featured, thumbnail_1, specifications)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?)`, [
            name,
            slug,
            shortDesc || null,
            brand || null,
            model || null,
            type,
            categoryId,
            regular,
            price,
            stockQty,
            image || null,
            specs, 
        ]);
        return {
            id: result1.insertId,
            created: true,
            slug
        };
    }
};


/***/ })

};
;