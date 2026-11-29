"use strict";
(() => {
var exports = {};
exports.id = 3131;
exports.ids = [3131,7174];
exports.modules = {

/***/ 870:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "getServerSideProps": () => (/* binding */ getServerSideProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(705);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__]);
_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];




const fallbackServices = [
    {
        id: "maintenance-1",
        name: "Yearly IT Maintenance Contract",
        slug: "yearly-it-maintenance",
        description: "Annual coverage for preventive checks, monitoring, upgrades, and support response."
    },
    {
        id: "maintenance-2",
        name: "On-call Repairs & Troubleshooting",
        slug: "on-call-repairs",
        description: "Fast-response repair support for desktops, servers, network devices, and office systems."
    },
    {
        id: "maintenance-3",
        name: "Project Basis Installation & Delivery",
        slug: "project-installation",
        description: "Project-based setup and commissioning for IT hardware, network, and corporate rollouts."
    }, 
];
const covered = [
    "Desktop & Laptop Systems",
    "Servers & Storage",
    "Network Switches & Routers",
    "Printers & Peripherals",
    "CCTV & Security Systems",
    "UPS & Power Solutions",
    "Software & OS Issues",
    "Data Backup & Recovery", 
];
/* Unique Unsplash assets for this page only (not shared with digital / enterprise). */ const IMG = {
    hero: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1800&q=80",
    storyA: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80",
    storyB: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
    methodIntro: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1400&q=80",
    step1: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    step2: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80",
    step3: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    step4: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80"
};
const MaintenanceSupport = ({ services =[]  })=>{
    const supportItems = Array.isArray(services) && services.length > 0 ? services : fallbackServices;
    const chapters = [
        {
            id: "story",
            num: "01",
            label: "Story",
            title: "Monitor first. Repair fast. Hand over clean.",
            lead: "Maintenance & Support is MIS Solution’s uptime practice — AMC with remote visibility, on-call engineers for hybrid fleets, and install projects documented for the next shift.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.storyA,
                                    alt: "Engineer performing preventive maintenance on equipment"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Prevention with a live pulse"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "Firmware baselines, patch windows, and health checks on endpoints, servers, and network gear — so failures show up as alerts and trends, not as a quiet floor that suddenly stops."
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: `${_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band} ${_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandReverse */ .ZZ.bandReverse}`,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.storyB,
                                    alt: "Technician diagnosing hardware with diagnostic tools"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Human response when it matters"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "On-call repairs for desktops, servers, CCTV, and switches — diagnose, replace, restore, and leave a clear trail so the next incident isn’t starting from zero."
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        },
        {
            id: "plans",
            num: "02",
            label: "Plans",
            title: "Support & maintenance plans",
            lead: "Flexible coverage so systems stay healthy and teams stay productive.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceList */ .ZZ.serviceList,
                children: supportItems.map((item)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                        href: `/services/${encodeURIComponent(item.slug || item.id)}?type=service_maintenance`,
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("a", {
                            className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceCard */ .ZZ.serviceCard,
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceThumb */ .ZZ.serviceThumb,
                                    children: item.iconUrl ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                        src: item.iconUrl,
                                        alt: ""
                                    }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceThumbLetter */ .ZZ.serviceThumbLetter,
                                        children: item.name.charAt(0)
                                    })
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceBody */ .ZZ.serviceBody,
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                            children: item.name
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                            children: item.description
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceMore */ .ZZ.serviceMore,
                                            children: "Learn more →"
                                        })
                                    ]
                                })
                            ]
                        })
                    }, item.id))
            })
        },
        {
            id: "coverage",
            num: "03",
            label: "Coverage",
            title: "What our support covers",
            lead: "End-to-end coverage across the IT ecosystem you already run.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.chipGrid */ .ZZ.chipGrid,
                children: covered.map((label)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.chip */ .ZZ.chip,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.chipDot */ .ZZ.chipDot,
                                "aria-hidden": "true"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                children: label
                            })
                        ]
                    }, label))
            })
        },
        {
            id: "method",
            num: "04",
            label: "Method",
            title: "Support method for always-on floors",
            lead: "From telemetry and AMC cadences to incident restore and clean handoff — a modern ops loop, not a vague “call us if it breaks.”",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metrics */ .ZZ.metrics,
                        style: {
                            marginBottom: 28
                        },
                        children: [
                            {
                                value: "4hr",
                                label: "Avg. Response Time"
                            },
                            {
                                value: "99%",
                                label: "SLA Compliance"
                            },
                            {
                                value: "500+",
                                label: "Issues Resolved"
                            },
                            {
                                value: "365d",
                                label: "Coverage Available"
                            }, 
                        ].map((m)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metric */ .ZZ.metric,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metricValue */ .ZZ.metricValue,
                                        children: m.value
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metricLabel */ .ZZ.metricLabel,
                                        children: m.label
                                    })
                                ]
                            }, m.label))
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band,
                        style: {
                            marginBottom: 32
                        },
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.methodIntro,
                                    alt: "Field engineer working with advanced industrial systems"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Runbooks over guesswork"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "Every AMC and on-call engagement gets asset context, escalation paths, and close-out notes — so remote triage and on-site work share the same picture of your estate."
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.framework */ .ZZ.framework,
                        children: [
                            {
                                num: "01",
                                phase: "Prevent",
                                title: "Monitor & maintain",
                                desc: "Scheduled checks, patch cadence, and health signals across endpoints and infrastructure before users feel the pain.",
                                tags: [
                                    "AMC",
                                    "Patching",
                                    "Health"
                                ],
                                image: IMG.step1,
                                alt: "Team reviewing systems during preventive maintenance planning"
                            },
                            {
                                num: "02",
                                phase: "Respond",
                                title: "Triage & dispatch",
                                desc: "SLA clocks, remote diagnosis where possible, and the right engineer on site with the right spare path when hardware fails.",
                                tags: [
                                    "SLA",
                                    "Remote",
                                    "On-site"
                                ],
                                image: IMG.step2,
                                alt: "Secure operations and incident response environment"
                            },
                            {
                                num: "03",
                                phase: "Restore",
                                title: "Repair & verify",
                                desc: "Fix, replace, re-image, or reconfigure — then verify network, backups, and security posture before declaring green.",
                                tags: [
                                    "Repair",
                                    "Verify",
                                    "Backup"
                                ],
                                image: IMG.step3,
                                alt: "Professionals coordinating a technical restore"
                            },
                            {
                                num: "04",
                                phase: "Stabilize",
                                title: "Handoff & improve",
                                desc: "Documented close-out, recurring risk notes, and install projects that leave labeled, commissioned systems for the next shift.",
                                tags: [
                                    "Docs",
                                    "Install",
                                    "Improve"
                                ],
                                image: IMG.step4,
                                alt: "Team collaborating on post-incident improvement"
                            }, 
                        ].map((step)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkStep */ .ZZ.frameworkStep,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkMedia */ .ZZ.frameworkMedia,
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                            src: step.image,
                                            alt: step.alt
                                        })
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkBody */ .ZZ.frameworkBody,
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkIndex */ .ZZ.frameworkIndex,
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkNum */ .ZZ.frameworkNum,
                                                        children: step.num
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkPhase */ .ZZ.frameworkPhase,
                                                        children: step.phase
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                children: step.title
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                children: step.desc
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkTags */ .ZZ.frameworkTags,
                                                children: step.tags.map((tag)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkTag */ .ZZ.frameworkTag,
                                                        children: tag
                                                    }, tag))
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.frameworkWatermark */ .ZZ.frameworkWatermark,
                                                "aria-hidden": "true",
                                                children: step.num
                                            })
                                        ]
                                    })
                                ]
                            }, step.num))
                    })
                ]
            })
        },
        {
            id: "engage",
            num: "05",
            label: "Engage",
            title: "Need reliable IT support?",
            lead: "Get a maintenance plan sized to your operations and budget.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: `${_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaBlock */ .ZZ.ctaBlock} ${_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaBlockAccent */ .ZZ.ctaBlockAccent}`,
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                        children: "Build a support plan that fits the floor."
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                        children: "AMC, on-call, or project install — scoped with monitoring and clear SLAs, not vague promises."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaActions */ .ZZ.ctaActions,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/request-custom-quote",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnGhost */ .ZZ.btnGhost,
                                    children: "Get a Support Quote"
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/contact",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnSecondary */ .ZZ.btnSecondary,
                                    style: {
                                        borderColor: "rgba(10,16,27,0.35)",
                                        color: "#0a101b"
                                    },
                                    children: "Contact Support Team"
                                })
                            })
                        ]
                    })
                ]
            })
        }, 
    ];
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .PillarDetailLayout */ .vY, {
        title: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [
                "Maintenance &",
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("br", {}),
                "Support"
            ]
        }),
        breadcrumbLabel: "Maintenance & Support",
        metaDescription: "IT maintenance contracts, monitored AMC, on-call repairs, troubleshooting, and project-based installation services by MIS Solution.",
        subtitle: "Monitored AMC, fast on-call repair, and documented installs — built for hybrid fleets and always-on offices across Bangladesh.",
        heroImage: IMG.hero,
        heroImageAlt: "Technician working on hardware equipment",
        primaryCta: {
            href: "/request-custom-quote",
            label: "Get a Support Quote"
        },
        secondaryCta: {
            href: "/contact",
            label: "Contact Support Team"
        },
        chapters: chapters
    });
};
async function loadPublicProps() {
    try {
        const { listMaintenanceSupportEntries  } = await __webpack_require__.e(/* import() */ 5021).then(__webpack_require__.bind(__webpack_require__, 5021));
        const services = await listMaintenanceSupportEntries(60);
        return {
            props: {
                services
            }
        };
    } catch (error) {
        throw error;
    }
}
const getServerSideProps = async ({ res  })=>{
    const { servePublicCache  } = await __webpack_require__.e(/* import() */ 3868).then(__webpack_require__.t.bind(__webpack_require__, 3868, 23));
    return servePublicCache(res, "page:maintenance", loadPublicProps, ()=>({
            props: {
                services: []
            }
        }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MaintenanceSupport);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 2418:
/***/ ((module) => {

module.exports = require("mysql2/promise");

/***/ }),

/***/ 1649:
/***/ ((module) => {

module.exports = require("next-auth/react");

/***/ }),

/***/ 503:
/***/ ((module) => {

module.exports = require("next-intl");

/***/ }),

/***/ 3280:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/app-router-context.js");

/***/ }),

/***/ 2796:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/head-manager-context.js");

/***/ }),

/***/ 3539:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/i18n/detect-domain-locale.js");

/***/ }),

/***/ 4014:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/i18n/normalize-locale-path.js");

/***/ }),

/***/ 8524:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/is-plain-object.js");

/***/ }),

/***/ 8020:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/mitt.js");

/***/ }),

/***/ 4406:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/page-path/denormalize-page-path.js");

/***/ }),

/***/ 4964:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router-context.js");

/***/ }),

/***/ 3431:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/add-locale.js");

/***/ }),

/***/ 1751:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/add-path-prefix.js");

/***/ }),

/***/ 6220:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/compare-states.js");

/***/ }),

/***/ 299:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-next-pathname-info.js");

/***/ }),

/***/ 3938:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-url.js");

/***/ }),

/***/ 9565:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-asset-path-from-route.js");

/***/ }),

/***/ 5789:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-next-pathname-info.js");

/***/ }),

/***/ 1897:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/is-bot.js");

/***/ }),

/***/ 1428:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/is-dynamic.js");

/***/ }),

/***/ 8854:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-path.js");

/***/ }),

/***/ 1292:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-relative-url.js");

/***/ }),

/***/ 4567:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/path-has-prefix.js");

/***/ }),

/***/ 979:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/querystring.js");

/***/ }),

/***/ 3297:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/remove-trailing-slash.js");

/***/ }),

/***/ 6052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/resolve-rewrites.js");

/***/ }),

/***/ 4226:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-matcher.js");

/***/ }),

/***/ 5052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-regex.js");

/***/ }),

/***/ 9232:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/utils.js");

/***/ }),

/***/ 968:
/***/ ((module) => {

module.exports = require("next/head");

/***/ }),

/***/ 1853:
/***/ ((module) => {

module.exports = require("next/router");

/***/ }),

/***/ 6689:
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ 997:
/***/ ((module) => {

module.exports = require("react/jsx-runtime");

/***/ }),

/***/ 9816:
/***/ ((module) => {

module.exports = require("styled-jsx/style");

/***/ }),

/***/ 7027:
/***/ ((module) => {

module.exports = import("dangerous-html/react");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [676,1664,2097,6151,705], () => (__webpack_exec__(870)));
module.exports = __webpack_exports__;

})();