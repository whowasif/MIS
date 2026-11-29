"use strict";
(() => {
var exports = {};
exports.id = 5939;
exports.ids = [5939,7174];
exports.modules = {

/***/ 619:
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




const fallbackItems = [
    {
        id: "b2b-1",
        name: "Data Center Solution",
        slug: "data-center-solution",
        description: "End-to-end enterprise data center design and deployment."
    },
    {
        id: "b2b-2",
        name: "Structured Cabling",
        slug: "structured-cabling",
        description: "Reliable structured cabling for modern enterprise infrastructure."
    },
    {
        id: "b2b-3",
        name: "CCTV Camera / IP Camera",
        slug: "cctv-ip-camera",
        description: "Scalable surveillance architecture for corporate security."
    },
    {
        id: "b2b-4",
        name: "Corporate ID Card Printing",
        slug: "corporate-id-printing",
        description: "Bulk professional printing support for enterprise operations."
    }, 
];
/* Unique Unsplash assets for this page only (not shared with digital / maintenance). */ const IMG = {
    hero: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1800&q=80",
    storyA: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    storyB: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    frameworkIntro: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1400&q=80",
    step1: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
    step2: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    step3: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=900&q=80",
    step4: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80"
};
const EnterpriseSolutions = ({ services =[]  })=>{
    const sourceItems = Array.isArray(services) && services.length > 0 ? services : fallbackItems;
    const chapters = [
        {
            id: "story",
            num: "01",
            label: "Story",
            title: "Cloud-ready floors. Edge-ready sites. Always-on security.",
            lead: "Business & Corporate Solutions builds the physical layer modern enterprises actually run on — high-density racks, fiber backbones, IP surveillance, and zero-trust-ready networks designed for AI workloads and hybrid cloud.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.storyA,
                                    alt: "Global network and connectivity visualization for enterprise systems"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Infrastructure built for today’s compute"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "From GPU-ready racks and structured fiber to intelligent PDUs and cooling paths — we design facilities that absorb AI training, analytics clusters, and hybrid cloud burst without ripping out last year’s plant."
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
                                    alt: "Close-up of advanced circuit board and networking hardware"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Security wired into the stack"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "IP CCTV, access control, micro-segmentation, and monitored uplinks ship as one blueprint — so identity, cameras, and traffic policies are live the day the network is, not months later as an add-on."
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        },
        {
            id: "portfolio",
            num: "02",
            label: "Portfolio",
            title: "Enterprise solutions portfolio",
            lead: "Project-based B2B capability for organizations that need infrastructure that lasts.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceList */ .ZZ.serviceList,
                children: sourceItems.map((item)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                        href: `/services/${encodeURIComponent(item.slug || item.id)}?type=bus_corp_sol`,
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
                                            children: "View details →"
                                        })
                                    ]
                                })
                            ]
                        })
                    }, item.id))
            })
        },
        {
            id: "proof",
            num: "03",
            label: "Proof",
            title: "Partnership metrics",
            lead: "Indicators from multi-year corporate engagements across Bangladesh.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metrics */ .ZZ.metrics,
                children: [
                    {
                        value: "80+",
                        label: "B2B Projects"
                    },
                    {
                        value: "100%",
                        label: "Warranty Coverage"
                    },
                    {
                        value: "30+",
                        label: "Corporate Clients"
                    },
                    {
                        value: "5yr",
                        label: "Avg. Partnership"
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
            })
        },
        {
            id: "framework",
            num: "04",
            label: "Framework",
            title: "Delivery framework for modern builds",
            lead: "From laser site capture to live telemetry — one accountable chain from survey to SLA, built for cloud-hybrid and always-on facilities.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band,
                        style: {
                            marginBottom: 32
                        },
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.frameworkIntro,
                                    alt: "Engineer reviewing systems in a modern technology environment"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Digital twin before steel and fiber"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "We model capacity, latency, power, and security controls before install day — so BOQs, change windows, and commissioning checklists match the live stack you’re buying, not a paper diagram from a decade ago."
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
                                phase: "Discover",
                                title: "Site intelligence",
                                desc: "3D / laser-aware surveys, power & thermal baselines, and workload mapping for AI, storage, and edge nodes — not clipboard walkthroughs alone.",
                                tags: [
                                    "Capacity map",
                                    "Thermal",
                                    "Edge ready"
                                ],
                                image: IMG.step1,
                                alt: "Engineer assessing industrial technology systems on site"
                            },
                            {
                                num: "02",
                                phase: "Architect",
                                title: "Solution design",
                                desc: "Reference architectures for hybrid cloud, zero-trust segmentation, and smart CCTV — with BOQ, milestones, and acceptance tests you can audit.",
                                tags: [
                                    "Zero-trust",
                                    "Hybrid cloud",
                                    "BOQ"
                                ],
                                image: IMG.step2,
                                alt: "Abstract visualization of advanced AI and computing systems"
                            },
                            {
                                num: "03",
                                phase: "Deploy",
                                title: "Precision deployment",
                                desc: "Certified install, fiber & copper certification, firmware baselines, and automated smoke tests before cutover — documented for ops handoff.",
                                tags: [
                                    "Fiber cert",
                                    "Automation",
                                    "Cutover"
                                ],
                                image: IMG.step3,
                                alt: "Technician commissioning advanced industrial equipment"
                            },
                            {
                                num: "04",
                                phase: "Operate",
                                title: "Warranty & observability",
                                desc: "SLA response with proactive monitoring options — patch windows, camera health, and uplink alerts so issues surface before users do.",
                                tags: [
                                    "SLA",
                                    "Telemetry",
                                    "Proactive"
                                ],
                                image: IMG.step4,
                                alt: "Advanced AI and robotics systems representing modern operations"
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
            title: "Need a corporate IT partner?",
            lead: "From data centers to security systems — let’s scope the next build together.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaBlock */ .ZZ.ctaBlock,
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                        children: "Request a proposal for your next site."
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                        children: "Share the facility, timeline, and constraints — we’ll return a clear technical path."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaActions */ .ZZ.ctaActions,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/request-custom-quote",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnPrimary */ .ZZ.btnPrimary,
                                    children: "Request a Proposal"
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/contact",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnSecondary */ .ZZ.btnSecondary,
                                    children: "Schedule a Consultation"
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
                "Business & Corporate",
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("br", {}),
                "Solutions"
            ]
        }),
        breadcrumbLabel: "Business & Corporate",
        metaDescription: "Enterprise-grade IT infrastructure, networking, security systems, and project-based B2B solutions by MIS Solution.",
        subtitle: "Hybrid-ready infrastructure, zero-trust networking, IP surveillance, and large B2B deployments — engineered for AI-era facilities across Bangladesh.",
        heroImage: IMG.hero,
        heroImageAlt: "Enterprise data center server racks",
        primaryCta: {
            href: "/request-custom-quote",
            label: "Request a Proposal"
        },
        secondaryCta: {
            href: "/contact",
            label: "Schedule a Consultation"
        },
        chapters: chapters
    });
};
async function loadPublicProps() {
    try {
        const { listBusinessSolutionEntries  } = await __webpack_require__.e(/* import() */ 5021).then(__webpack_require__.bind(__webpack_require__, 5021));
        const services = await listBusinessSolutionEntries(120);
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
    return servePublicCache(res, "page:enterprise", loadPublicProps, ()=>({
            props: {
                services: []
            }
        }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EnterpriseSolutions);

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
var __webpack_exports__ = __webpack_require__.X(0, [676,1664,2097,6151,705], () => (__webpack_exec__(619)));
module.exports = __webpack_exports__;

})();