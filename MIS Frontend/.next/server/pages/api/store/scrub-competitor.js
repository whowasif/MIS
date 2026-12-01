"use strict";
(() => {
var exports = {};
exports.id = 3875;
exports.ids = [3875];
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

/***/ 1434:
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
 * POST /api/store/scrub-competitor
 * Clears competitor peer URLs from short_desc / thumbnail_1 (Price Lagbe cleanup).
 */ async function handler(req, res) {
    const auth = (0,_lib_auth_require_store_api__WEBPACK_IMPORTED_MODULE_0__/* .requireStoreApiAuth */ .R)(req);
    if (!auth.ok) {
        return res.status(auth.status).json({
            success: false,
            error: auth.error
        });
    }
    if (req.method !== "POST") {
        res.setHeader("Allow", [
            "POST"
        ]);
        return res.status(405).json({
            success: false,
            error: "Method not allowed"
        });
    }
    try {
        const result = await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .scrubCompetitorLeakage */ .bz)();
        await (0,_lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__/* .logAdminActivity */ .SC)({
            adminId: null,
            adminEmail: "price-lagbe@store-api",
            action: "update",
            resource: "store_api",
            resourceId: null,
            details: JSON.stringify({
                op: "scrub_competitor",
                ...result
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
            error: error.message || "Scrub failed"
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
var __webpack_exports__ = __webpack_require__.X(0, [174,9942], () => (__webpack_exec__(1434)));
module.exports = __webpack_exports__;

})();