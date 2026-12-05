"use strict";
(() => {
var exports = {};
exports.id = 2029;
exports.ids = [2029];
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

/***/ 5470:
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
    if (req.method !== "PUT") {
        res.setHeader("Allow", [
            "PUT"
        ]);
        return res.status(405).json({
            success: false,
            error: "Method not allowed"
        });
    }
    try {
        const id = req.query.id;
        const result = await (0,_lib_server_store_api__WEBPACK_IMPORTED_MODULE_1__/* .updateStoreContent */ .bT)(id, req.body || {});
        await (0,_lib_server_activity_log__WEBPACK_IMPORTED_MODULE_2__/* .logAdminActivity */ .SC)({
            adminId: null,
            adminEmail: "price-lagbe@store-api",
            action: "update",
            resource: "store_api",
            resourceId: result.id,
            details: JSON.stringify({
                op: "update_content",
                fields: Object.keys(req.body || {})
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
            error: error.message || "Store content update failed"
        });
    }
}


/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [174,9942], () => (__webpack_exec__(5470)));
module.exports = __webpack_exports__;

})();