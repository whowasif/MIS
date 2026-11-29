"use strict";
(() => {
var exports = {};
exports.id = 431;
exports.ids = [431,7174];
exports.modules = {

/***/ 8438:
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
        id: "digital-1",
        name: "Website Design & Development",
        slug: "website-design-development",
        description: "Modern business websites with responsive UI, SEO-friendly structure, and conversion-focused design."
    },
    {
        id: "digital-2",
        name: "Web Domain & Hosting",
        slug: "web-domain-hosting",
        description: "Domain setup, DNS, secure hosting, SSL, and performance optimization for reliable uptime."
    },
    {
        id: "digital-3",
        name: "Domain Registration",
        slug: "domain-registration",
        description: "Secure your brand with local and international domain registration and renewal support."
    },
    {
        id: "digital-4",
        name: "Digital Marketing",
        slug: "digital-marketing",
        description: "SEO, social campaigns, and paid ads to increase leads, visibility, and online revenue."
    },
    {
        id: "digital-5",
        name: "Mobile App Development",
        slug: "mobile-app-development",
        description: "Custom mobile app solutions for Android and iOS integrated with your existing systems."
    },
    {
        id: "digital-6",
        name: "AI Development & Integration",
        slug: "ai-development-integration",
        description: "Custom AI/ML solutions including chatbots, predictive analytics, NLP, computer vision, and intelligent automation for your business."
    }, 
];
/* Unique Unsplash assets for this page only (not shared with enterprise / maintenance). */ const IMG = {
    hero: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80",
    storyA: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1400&q=80",
    storyB: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80",
    methodIntro: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    step1: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=900&q=80",
    step2: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    step3: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    step4: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80"
};
const DigitalServices = ({ services =[]  })=>{
    const digitalServices = Array.isArray(services) && services.length > 0 ? services : fallbackServices;
    const chapters = [
        {
            id: "story",
            num: "01",
            label: "Story",
            title: "Product-grade web. AI-ready apps. Growth that measures.",
            lead: "Digital Services is MIS Solution’s build-and-grow studio — composable websites, cloud hosting, conversion systems, and AI features that ship into production, not slide decks.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.band */ .ZZ.band,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandMedia */ .ZZ.bandMedia,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: IMG.storyA,
                                    alt: "Developer coding a modern web application"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Interfaces that feel finished"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "We ship responsive product UI, Core Web Vitals budgets, and clean CMS/hosting stacks — so your brand loads fast on mobile networks and still looks intentional on a boardroom screen."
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
                                    alt: "Software engineer working with code on dual screens"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Intelligence in the product loop"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "From SEO and paid acquisition to chatbots, recommendations, and automation — growth and AI plug into the same analytics and CRM paths, so every experiment has an owner and a metric."
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        },
        {
            id: "capabilities",
            num: "02",
            label: "Capabilities",
            title: "What we offer",
            lead: "Full-spectrum digital services to establish, grow, and maintain your online presence.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceList */ .ZZ.serviceList,
                children: digitalServices.map((service)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                        href: `/services/${encodeURIComponent(service.slug || service.id)}?type=digi_services`,
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("a", {
                            className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceCard */ .ZZ.serviceCard,
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceThumb */ .ZZ.serviceThumb,
                                    children: service.iconUrl ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                        src: service.iconUrl,
                                        alt: ""
                                    }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceThumbLetter */ .ZZ.serviceThumbLetter,
                                        children: service.name.charAt(0)
                                    })
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceBody */ .ZZ.serviceBody,
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                            children: service.name
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                            children: service.description
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.serviceMore */ .ZZ.serviceMore,
                                            children: "Learn more →"
                                        })
                                    ]
                                })
                            ]
                        })
                    }, service.id))
            })
        },
        {
            id: "proof",
            num: "03",
            label: "Proof",
            title: "Numbers that keep us honest",
            lead: "Delivery metrics from websites, hosting, and ongoing digital programs.",
            content: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.metrics */ .ZZ.metrics,
                children: [
                    {
                        value: "200+",
                        label: "Websites Delivered"
                    },
                    {
                        value: "99%",
                        label: "Uptime Guarantee"
                    },
                    {
                        value: "50+",
                        label: "Active Clients"
                    },
                    {
                        value: "24/7",
                        label: "Support Available"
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
            id: "method",
            num: "04",
            label: "Method",
            title: "Delivery method for modern products",
            lead: "Discover → prototype → ship → learn — with CI, analytics, and growth hooks baked in from day one.",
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
                                    src: IMG.methodIntro,
                                    alt: "Product team collaborating around laptops"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.bandCopy */ .ZZ.bandCopy,
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                        children: "Ship the learning loop, not just the launch"
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                        children: "Interactive prototypes and staging environments come before heavy build. After go-live, SEO, events, and experiments stay in the same backlog as features — so the product keeps compounding."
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
                                title: "Strategy & research",
                                desc: "Audience jobs-to-be-done, competitive scans, and a measurable roadmap — including AI opportunities that are realistic for your data.",
                                tags: [
                                    "JTBD",
                                    "Analytics",
                                    "Roadmap"
                                ],
                                image: IMG.step1,
                                alt: "Laptop showing code during discovery and planning"
                            },
                            {
                                num: "02",
                                phase: "Design",
                                title: "Prototype & validate",
                                desc: "High-fidelity flows and clickable prototypes for stakeholder sign-off before engineering burn rate climbs.",
                                tags: [
                                    "UX",
                                    "Prototype",
                                    "Sign-off"
                                ],
                                image: IMG.step2,
                                alt: "Modern frontend development environment"
                            },
                            {
                                num: "03",
                                phase: "Build",
                                title: "Develop & harden",
                                desc: "Modern stack, automated checks, device QA, and performance budgets so launch day is boring in the best way.",
                                tags: [
                                    "CI/CD",
                                    "QA",
                                    "CWV"
                                ],
                                image: IMG.step3,
                                alt: "Code editor with active software development"
                            },
                            {
                                num: "04",
                                phase: "Grow",
                                title: "Launch & optimize",
                                desc: "Production deploy, SEO, conversion instrumentation, and iteration cycles driven by real traffic — not guesswork.",
                                tags: [
                                    "SEO",
                                    "Ads",
                                    "Iterate"
                                ],
                                image: IMG.step4,
                                alt: "Mobile and digital marketing analytics workspace"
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
            title: "Have a digital project in mind?",
            lead: "Tell us what you’re shipping — we’ll reply with a clear path and quote.",
            content: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaBlock */ .ZZ.ctaBlock,
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                        children: "Let’s turn the brief into a product."
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                        children: "Website, app, hosting, growth, or AI integration — one team from concept to uptime."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.ctaActions */ .ZZ.ctaActions,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/request-custom-quote",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnPrimary */ .ZZ.btnPrimary,
                                    children: "Get a Free Quote"
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/contact",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                    className: _components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .pillarDetailStyles.btnSecondary */ .ZZ.btnSecondary,
                                    children: "Talk to Our Team"
                                })
                            })
                        ]
                    })
                ]
            })
        }, 
    ];
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_ui_PillarDetailLayout__WEBPACK_IMPORTED_MODULE_3__/* .PillarDetailLayout */ .vY, {
        title: "Digital Services",
        breadcrumbLabel: "Digital Services",
        metaDescription: "Website design, web hosting, domain registration, digital marketing, mobile apps, and AI integration by MIS Solution.",
        subtitle: "Composable websites, cloud hosting, growth systems, and AI features — built for how Bangladesh businesses actually sell and operate today.",
        heroImage: IMG.hero,
        heroImageAlt: "Analytics dashboard on a laptop",
        primaryCta: {
            href: "/request-custom-quote",
            label: "Get a Free Quote"
        },
        secondaryCta: {
            href: "/contact",
            label: "Talk to Our Team"
        },
        chapters: chapters
    });
};
async function loadPublicProps() {
    try {
        const { listDigitalServiceEntries  } = await __webpack_require__.e(/* import() */ 5021).then(__webpack_require__.bind(__webpack_require__, 5021));
        const services = await listDigitalServiceEntries(50);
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
    return servePublicCache(res, "page:digital-services", loadPublicProps, ()=>({
            props: {
                services: []
            }
        }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DigitalServices);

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
var __webpack_exports__ = __webpack_require__.X(0, [676,1664,2097,6151,705], () => (__webpack_exec__(8438)));
module.exports = __webpack_exports__;

})();