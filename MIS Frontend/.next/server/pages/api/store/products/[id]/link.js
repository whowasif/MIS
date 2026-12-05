"use strict";
(() => {
var exports = {};
exports.id = 6926;
exports.ids = [6926];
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

/***/ 9774:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ handler)
/* harmony export */ });
/* harmony import */ var _lib_auth_require_store_api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5035);
/* harmony import */ var _lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3154);
/* harmony import */ var _lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(174);



const clientIp = (req)=>req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket?.remoteAddress || null;
/**
 * POST   {shop, code, url}  link an MIS product to a shop product (Price Lagbe identity)
 * DELETE {shop}             remove that shop's link from the product
 */ async function handler(req, res) {
    const auth = (0,_lib_auth_require_store_api__WEBPACK_IMPORTED_MODULE_0__/* .requireStoreApiAuth */ .R)(req);
    if (!auth.ok) {
        return res.status(auth.status).json({
            success: false,
            error: auth.error
        });
    }
    if (req.method !== "POST" && req.method !== "DELETE") {
        res.setHeader("Allow", [
            "POST",
            "DELETE"
        ]);
        return res.status(405).json({
            success: false,
            error: "Method not allowed"
        });
    }
    try {
        const body = req.body || {};
        const result = req.method === "POST" ? await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .linkStoreProduct */ .Yn)(req.query.id, body) : await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .unlinkStoreProduct */ .oK)(req.query.id, body);
        await (0,_lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__/* .logAdminActivity */ .SC)({
            adminId: null,
            adminEmail: "price-lagbe@store-api",
            action: "update",
            resource: "store_api",
            resourceId: result.id,
            details: JSON.stringify({
                op: req.method === "POST" ? "link_source" : "unlink_source",
                shop: body.shop || body.source?.shop || null,
                code: body.code || body.source?.code || null
            }),
            ipAddress: clientIp(req)
        });
        return res.status(200).json({
            success: true,
            ...result
        });
    } catch (error) {
        const status = error.status || 500;
        return res.status(status).json({
            success: false,
            error: error.message || "Link request failed",
            existing_id: error.existing_id || undefined
        });
    }
}


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [174,9942], () => (__webpack_exec__(9774)));
module.exports = __webpack_exports__;

})();