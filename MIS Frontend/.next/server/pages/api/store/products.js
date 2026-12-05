"use strict";
(() => {
var exports = {};
exports.id = 8793;
exports.ids = [8793];
exports.modules = {

/***/ 2418:
/***/ ((module) => {

module.exports = require("mysql2/promise");

/***/ }),

/***/ 6113:
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ 7147:
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ 1017:
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ 8260:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "config": () => (/* binding */ config),
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _lib_auth_require_store_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5035);
/* harmony import */ var _lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3154);
/* harmony import */ var _lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(174);



const clientIp = (req)=>req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket?.remoteAddress || null;
const config = {
    api: {
        bodyParser: {
            sizeLimit: "12mb"
        }
    }
};
async function handler(req, res) {
    const auth = (0,_lib_auth_require_store_api__WEBPACK_IMPORTED_MODULE_0__/* .requireStoreApiAuth */ .R)(req);
    if (!auth.ok) {
        return res.status(auth.status).json({
            success: false,
            error: auth.error
        });
    }
    try {
        if (req.method === "GET") {
            const products = await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .listStoreProducts */ .f)({
                limit: req.query?.limit,
                offset: req.query?.offset,
                categoryIds: req.query?.category_ids,
                full: req.query?.full === "1"
            });
            return res.status(200).json({
                success: true,
                api_version: 2,
                count: products.length,
                products
            });
        }
        if (req.method === "POST") {
            const body = req.body || {};
            const result = await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .createStoreProduct */ .KY)(body);
            await (0,_lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__/* .logAdminActivity */ .SC)({
                adminId: null,
                adminEmail: "price-lagbe@store-api",
                action: result.created ? "create" : "view",
                resource: "store_api",
                resourceId: result.id,
                details: JSON.stringify({
                    op: "create_product",
                    created: result.created,
                    matched: result.matched || null,
                    name: body.name || null,
                    shop: body.source?.shop || null,
                    code: body.source?.code || null
                }),
                ipAddress: clientIp(req)
            });
            return res.status(result.created ? 201 : 200).json({
                success: true,
                id: result.id,
                created: result.created,
                slug: result.slug || undefined,
                matched: result.matched || undefined,
                images: result.images || undefined
            });
        }
        res.setHeader("Allow", [
            "GET",
            "POST"
        ]);
        return res.status(405).json({
            success: false,
            error: "Method not allowed"
        });
    } catch (error) {
        const status = error.status || 500;
        return res.status(status).json({
            success: false,
            error: error.message || "Store products request failed"
        });
    }
}


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [174,9942], () => (__webpack_exec__(8260)));
module.exports = __webpack_exports__;

})();