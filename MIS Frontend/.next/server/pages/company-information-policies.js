(() => {
var exports = {};
exports.id = 9234;
exports.ids = [9234,7174];
exports.modules = {

/***/ 3490:
/***/ ((module) => {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = 3490;
module.exports = webpackEmptyContext;

/***/ }),

/***/ 7768:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var motion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9468);
/* harmony import */ var motion_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4439);
/* harmony import */ var motion_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(9754);
/* harmony import */ var motion_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2883);




/**
 * Scattered photo stage for About Us (parallax image slots + centered copy).
 * Adapted from ScatteredAbout for Next pages router + CSS (no Tailwind/shadcn).
 */ const SLOTS = [
    {
        left: 0,
        top: 10,
        w: 17,
        ratio: "4 / 5",
        speed: 60
    },
    {
        left: 21,
        top: 0,
        w: 10,
        ratio: "3 / 4",
        speed: 120
    },
    {
        left: 8,
        top: 70,
        w: 12,
        ratio: "1",
        speed: 30
    },
    {
        left: 66,
        top: 12,
        w: 9,
        ratio: "1",
        speed: 110
    },
    {
        left: 79,
        top: 0,
        w: 21,
        ratio: "4 / 5",
        speed: 50
    },
    {
        left: 72,
        top: 72,
        w: 13,
        ratio: "4 / 3",
        speed: 90
    }, 
];
function Photo({ src , slot , progress , index , still  }) {
    const y = (0,motion_react__WEBPACK_IMPORTED_MODULE_3__/* .useTransform */ .H)(progress, [
        0,
        1
    ], [
        slot.speed,
        -slot.speed
    ]);
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(motion_react__WEBPACK_IMPORTED_MODULE_4__/* .motion.div */ .E.div, {
        className: "sa-photo",
        style: {
            left: `${slot.left}%`,
            top: `${slot.top}%`,
            width: `${slot.w}%`,
            aspectRatio: slot.ratio,
            y: still ? 0 : y
        },
        initial: {
            opacity: 0,
            scale: 0.92
        },
        whileInView: {
            opacity: 1,
            scale: 1
        },
        viewport: {
            once: true,
            amount: 0.3
        },
        transition: {
            duration: 1,
            ease: [
                0.42,
                0,
                0,
                1
            ],
            delay: 0.08 * index
        },
        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
            src: src,
            alt: "",
            loading: index < 3 ? "eager" : "lazy",
            decoding: "async"
        })
    });
}
function Copy({ title , body , cta  }) {
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(motion_react__WEBPACK_IMPORTED_MODULE_4__/* .motion.div */ .E.div, {
        className: "sa-copy",
        initial: {
            opacity: 0,
            y: 24
        },
        whileInView: {
            opacity: 1,
            y: 0
        },
        viewport: {
            once: true,
            amount: 0.6
        },
        transition: {
            duration: 0.9,
            ease: [
                0.42,
                0,
                0,
                1
            ]
        },
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                className: "sa-title",
                children: title
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                className: "sa-body",
                children: body
            }),
            cta ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                href: cta.href,
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("a", {
                    className: "sa-cta",
                    children: [
                        cta.label,
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("polyline", {
                                points: "9 18 15 12 9 6"
                            })
                        })
                    ]
                })
            }) : null
        ]
    });
}
const ScatteredAbout = ({ title ="Who we are" , body ="Founded in 2018, MIS Solution has worked side-by-side with enterprises across Bangladesh — delivering hardware, infrastructure, and support built around each client’s requirements. Our founder has been in the IT business since 2007." , cta ={
    label: "Contact us",
    href: "/contact"
} , images =[] ,  })=>{
    const ref = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const reduce = (0,motion_react__WEBPACK_IMPORTED_MODULE_5__/* .useReducedMotion */ .J)();
    const { scrollYProgress  } = (0,motion_react__WEBPACK_IMPORTED_MODULE_6__/* .useScroll */ .v)({
        target: ref,
        offset: [
            "start end",
            "end start"
        ]
    });
    const pics = images.slice(0, 6);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
        ref: ref,
        className: "sa-section",
        "aria-label": "About MIS Solution",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "sa-stage",
                children: [
                    pics.map((src, i)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(Photo, {
                            src: src,
                            slot: SLOTS[i],
                            progress: scrollYProgress,
                            index: i,
                            still: !!reduce
                        }, `${src}-${i}`)),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "sa-center",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(Copy, {
                            title: title,
                            body: body,
                            cta: cta
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "sa-mobile",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(Copy, {
                        title: title,
                        body: body,
                        cta: cta
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "sa-strip",
                        children: pics.map((src, i)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                src: src,
                                alt: "",
                                loading: "lazy",
                                decoding: "async"
                            }, `${src}-m-${i}`))
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ScatteredAbout);


/***/ }),

/***/ 582:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "getServerSideProps": () => (/* binding */ getServerSideProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9816);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_navigation__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(2097);
/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6151);
/* harmony import */ var _components_about_ScatteredAbout__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(7768);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_components_footer__WEBPACK_IMPORTED_MODULE_6__]);
_components_footer__WEBPACK_IMPORTED_MODULE_6__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];








const ABOUT_IMAGES = [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80", 
];
const clientLogos = [
    "/client%20logo/Picture1.png",
    "/client%20logo/Picture4.png",
    "/client%20logo/Picture5.png",
    "/client%20logo/Picture6.png",
    "/client%20logo/Picture7.png",
    "/client%20logo/Picture9.png",
    "/client%20logo/Picture10.png",
    "/client%20logo/Picture11.png",
    "/client%20logo/Picture12.png",
    "/client%20logo/Picture16.png",
    "/client%20logo/Picture18.png",
    "/client%20logo/Picture20.png",
    "/client%20logo/Picture21.png",
    "/client%20logo/Picture22.png",
    "/client%20logo/Picture26.png",
    "/client%20logo/Picture27.png",
    "/client%20logo/Picture28.png",
    "/client%20logo/Picture1.jpg",
    "/client%20logo/Picture8.jpg",
    "/client%20logo/Picture13.jpg",
    "/client%20logo/Picture14.jpg",
    "/client%20logo/Picture15.jpg",
    "/client%20logo/Picture17.jpg",
    "/client%20logo/Picture19.jpg",
    "/client%20logo/Picture23.jpg",
    "/client%20logo/Picture24.jpg",
    "/client%20logo/Picture25.jpg", 
];
const CompanyInformationPolicies = ({ clientProjects =[]  })=>{
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "jsx-2c797125ab24268e" + " " + "company-info-page",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)((next_head__WEBPACK_IMPORTED_MODULE_3___default()), {
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                                className: "jsx-2c797125ab24268e",
                                children: "Company Information & Policies | MIS Solution"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                                name: "description",
                                content: "Learn about MIS Solution, our client projects, and our structured warranty, EMI, and return policies.",
                                className: "jsx-2c797125ab24268e"
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_navigation__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Z, {}),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("main", {
                        className: "jsx-2c797125ab24268e" + " " + "company-main",
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_about_ScatteredAbout__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .Z, {
                                title: "Who we are",
                                body: "Founded in 2018, MIS Solution has worked side-by-side with enterprises across Bangladesh — delivering hardware, infrastructure, and support built around each client’s requirements. Our founder has been in the IT business since 2007.",
                                cta: {
                                    label: "Talk to our team",
                                    href: "/contact"
                                },
                                images: ABOUT_IMAGES
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
                                className: "jsx-2c797125ab24268e" + " " + "about-projects-half",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "jsx-2c797125ab24268e" + " " + "shell",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
                                            className: "jsx-2c797125ab24268e" + " " + "page-header page-header-continue",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "jsx-2c797125ab24268e" + " " + "eyebrow",
                                                    children: "Company Information"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "jsx-2c797125ab24268e",
                                                    children: "Built around your requirements"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "jsx-2c797125ab24268e",
                                                    children: "With leadership rooted in IT since 2007, we help customers seize new opportunities with end-to-end products and solutions. Our focus is a superior customer value proposition — always devoted to the best services and products."
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "jsx-2c797125ab24268e" + " " + "mission-grid",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "panel-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Our Mission"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "To design, deploy, and support reliable IT systems that improve business continuity, security posture, and daily operational efficiency for organizations of every scale."
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "panel-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Our Vision"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "To be the most trusted systems partner for enterprises that demand secure, scalable, and future-ready infrastructure across networking, hardware, and managed services."
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
                                            className: "jsx-2c797125ab24268e" + " " + "ceo-section",
                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "jsx-2c797125ab24268e" + " " + "ceo-strip",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "jsx-2c797125ab24268e" + " " + "ceo-avatar-ring",
                                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                                            src: "/ceo-profile.jpeg?v=20261125b",
                                                            alt: "Mohammad Ibrahim Sikder",
                                                            className: "jsx-2c797125ab24268e"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "jsx-2c797125ab24268e" + " " + "ceo-speech-wrap",
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                                            className: "jsx-2c797125ab24268e" + " " + "ceo-speech",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                    className: "jsx-2c797125ab24268e" + " " + "ceo-mark",
                                                                    children: "“"
                                                                }),
                                                                "At MIS Solution, we believe technology should simplify, not complicate. Our commitment is to stand beside every client as a long-term partner — understanding their unique challenges and delivering services that are not just functional, but transformational. Whether it's building a company's digital presence from scratch, deploying enterprise-grade infrastructure, or ensuring systems run flawlessly year-round through our maintenance contracts — we approach every engagement with the same dedication. We don't just deliver solutions; we build lasting relationships, empower businesses to scale, and drive meaningful progress through innovation, expertise, and integrity.”"
                                                            ]
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "jsx-2c797125ab24268e" + " " + "ceo-sig",
                                                        children: [
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "jsx-2c797125ab24268e" + " " + "ceo-sig-line"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("strong", {
                                                                className: "jsx-2c797125ab24268e",
                                                                children: "Mohammad Ibrahim Sikder"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                className: "jsx-2c797125ab24268e",
                                                                children: "Founder & Managing Director"
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                                                href: "mailto:ceo@missolution.com.bd",
                                                                style: {
                                                                    fontSize: "12px",
                                                                    color: "#6b7280",
                                                                    marginTop: "2px",
                                                                    textDecoration: "none"
                                                                },
                                                                className: "jsx-2c797125ab24268e",
                                                                children: "ceo@missolution.com.bd"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                            className: "jsx-2c797125ab24268e" + " " + "projects-block",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "jsx-2c797125ab24268e" + " " + "section-head",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Client Projects & Case Studies"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Real-world implementations for leading institutions and enterprises across Bangladesh."
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "jsx-2c797125ab24268e" + " " + "project-list",
                                                    children: clientProjects.length > 0 ? clientProjects.map((project, idx)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_4___default()), {
                                                            href: `/projects/${encodeURIComponent(project.slug || project.id)}`,
                                                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("a", {
                                                                className: "jsx-2c797125ab24268e" + " " + `project-card-alt ${idx % 2 === 0 ? "text-first" : "img-first"}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                        className: "jsx-2c797125ab24268e" + " " + "pca-text",
                                                                        children: [
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                                                className: "jsx-2c797125ab24268e",
                                                                                children: project.name
                                                                            }),
                                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                                                                className: "jsx-2c797125ab24268e",
                                                                                children: [
                                                                                    project.description?.substring(0, 140),
                                                                                    project.description?.length > 140 ? "..." : ""
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                                className: "jsx-2c797125ab24268e" + " " + "pca-client",
                                                                                children: project.client_name
                                                                            }),
                                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                                                className: "jsx-2c797125ab24268e" + " " + "pca-link",
                                                                                children: "View Full Story →"
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                        className: "jsx-2c797125ab24268e" + " " + "pca-img",
                                                                        children: project.icon_url ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                                                            src: project.icon_url,
                                                                            alt: project.name,
                                                                            className: "jsx-2c797125ab24268e"
                                                                        }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                            className: "jsx-2c797125ab24268e" + " " + "pca-placeholder",
                                                                            children: project.name.charAt(0)
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        }, project.id)) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                        className: "jsx-2c797125ab24268e" + " " + "project-card-alt text-first",
                                                        children: [
                                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                                className: "jsx-2c797125ab24268e" + " " + "pca-text",
                                                                children: [
                                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                                        className: "jsx-2c797125ab24268e",
                                                                        children: "Enterprise Project"
                                                                    }),
                                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                                        className: "jsx-2c797125ab24268e",
                                                                        children: "Details coming soon."
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "jsx-2c797125ab24268e" + " " + "pca-img",
                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                    className: "jsx-2c797125ab24268e" + " " + "pca-placeholder",
                                                                    children: "E"
                                                                })
                                                            })
                                                        ]
                                                    })
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                                            className: "jsx-2c797125ab24268e" + " " + "logo-block",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                    className: "jsx-2c797125ab24268e" + " " + "section-head",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Trusted by Clients"
                                                        }),
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Proudly serving organizations across industries — from banking and healthcare to manufacturing and education."
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                    className: "jsx-2c797125ab24268e" + " " + "logo-marquee",
                                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                        className: "jsx-2c797125ab24268e" + " " + "logo-track",
                                                        children: [
                                                            ...clientLogos,
                                                            ...clientLogos
                                                        ].map((src, idx)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                                className: "jsx-2c797125ab24268e" + " " + "logo-item",
                                                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                                                    src: src,
                                                                    alt: `Client ${idx % clientLogos.length + 1}`,
                                                                    className: "jsx-2c797125ab24268e"
                                                                })
                                                            }, idx))
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
                                className: "jsx-2c797125ab24268e" + " " + "policies-half",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "jsx-2c797125ab24268e" + " " + "shell",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
                                            className: "jsx-2c797125ab24268e" + " " + "section-head",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                                    className: "jsx-2c797125ab24268e",
                                                    children: "Warranty & EMI Policy"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "jsx-2c797125ab24268e",
                                                    children: "A structured overview of warranty coverage, claims process, installment options, and return terms."
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "jsx-2c797125ab24268e" + " " + "policy-grid",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "policy-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Product Warranty Conditions"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Standard warranty applies from the invoice date unless a product-specific period is stated."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Coverage includes manufacturing defects under normal, intended use."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Exclusions: physical damage, liquid damage, unauthorized modifications."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Original purchase documents are required for validation."
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "policy-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Warranty Claim Process"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ol", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Register the issue with invoice number and serial ID."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Remote triage is completed by the MIS support team."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Device inspection and diagnostics are scheduled."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Repair, replacement, or OEM escalation is initiated."
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "policy-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "EMI Payment Options"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Flexible tenures: 3, 6, 9, 12, and 24 months."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Eligible cards and approved finance partners supported."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Zero-interest campaigns may apply to selected products."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Early closure terms follow finance-provider policies."
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                                                    className: "jsx-2c797125ab24268e" + " " + "policy-card",
                                                    children: [
                                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: "Return Policy"
                                                        }),
                                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                                                            className: "jsx-2c797125ab24268e",
                                                            children: [
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Return requests must be raised within the approved return window."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Products must be returned with original accessories and packaging."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Open-box software and custom-built solutions are non-returnable."
                                                                }),
                                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                                                    className: "jsx-2c797125ab24268e",
                                                                    children: "Refund or replacement confirmed after technical verification."
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "jsx-2c797125ab24268e" + " " + "policy-note",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                                    className: "jsx-2c797125ab24268e",
                                                    children: "Need policy clarification for a specific product or project?"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                                    href: "/contact",
                                                    className: "jsx-2c797125ab24268e" + " " + "btn btn-primary btn-lg",
                                                    children: "Contact Policy Desk"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_footer__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .Z, {})
                ]
            }),
            react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default()), {
                id: "2c797125ab24268e",
                children: ".company-info-page.jsx-2c797125ab24268e{background:#fff;color:#2f2f2f;min-height:100vh}.company-main.jsx-2c797125ab24268e{background:#fff}.shell.jsx-2c797125ab24268e{width:100%;max-width:76rem;margin:0 auto;padding:3.5rem 1.5rem}.page-header.jsx-2c797125ab24268e{max-width:54rem;margin-bottom:2rem}.page-header-continue.jsx-2c797125ab24268e{max-width:46rem}.eyebrow.jsx-2c797125ab24268e{color:var(--color-primary);font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.5rem}h1.jsx-2c797125ab24268e,h2.jsx-2c797125ab24268e,h3.jsx-2c797125ab24268e{color:#232323;margin:0;line-height:1.2}h1.jsx-2c797125ab24268e{font-size:clamp(2rem,3.8vw,3.2rem);margin-bottom:1rem}h2.jsx-2c797125ab24268e{font-size:clamp(1.5rem,2.2vw,2.1rem);margin-bottom:.7rem}.page-header-continue.jsx-2c797125ab24268e h2.jsx-2c797125ab24268e{font-size:clamp(1.6rem,2.6vw,2.4rem);margin-bottom:.85rem}h3.jsx-2c797125ab24268e{font-size:1.2rem;margin-bottom:.6rem}p.jsx-2c797125ab24268e{color:#454545;margin:0;line-height:1.7}.mission-grid.jsx-2c797125ab24268e{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-bottom:2.2rem}.panel-card.jsx-2c797125ab24268e{border:1px solid#d9d9d9;border-top:4px solid var(--color-primary);-webkit-border-radius:12px;-moz-border-radius:12px;border-radius:12px;padding:1.2rem;background:#fff}.ceo-section.jsx-2c797125ab24268e{margin:3rem 0}.ceo-strip.jsx-2c797125ab24268e{background:#f0f4f8;-webkit-border-radius:24px;-moz-border-radius:24px;border-radius:24px;padding:48px 40px 40px;text-align:center;border:1px solid#e2e8f0}.ceo-avatar-ring.jsx-2c797125ab24268e{width:180px;height:180px;-webkit-border-radius:50%;-moz-border-radius:50%;border-radius:50%;padding:4px;background:#f7e500;margin:0 auto 28px;overflow:hidden}.ceo-avatar-ring.jsx-2c797125ab24268e img.jsx-2c797125ab24268e{width:100%;height:100%;-webkit-border-radius:50%;-moz-border-radius:50%;border-radius:50%;-o-object-fit:cover;object-fit:cover;-o-object-position:center center;object-position:center center;display:block;border:3px solid#f0f4f8}.ceo-speech-wrap.jsx-2c797125ab24268e{max-width:680px;margin:0 auto}.ceo-speech.jsx-2c797125ab24268e{margin:0;font-size:15px;font-style:italic;color:#374151;line-height:1.9;text-align:left}.ceo-mark.jsx-2c797125ab24268e{font-size:52px;font-weight:900;color:#f7e500;font-family:Georgia,serif;line-height:.5;vertical-align:-.15em;margin-right:4px;font-style:normal}.ceo-sig.jsx-2c797125ab24268e{margin-top:28px;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;gap:4px}.ceo-sig-line.jsx-2c797125ab24268e{width:40px;height:3px;-webkit-border-radius:2px;-moz-border-radius:2px;border-radius:2px;background:#f7e500;margin-bottom:8px}.ceo-sig.jsx-2c797125ab24268e strong.jsx-2c797125ab24268e{font-size:16px;font-weight:700;color:#111827}.ceo-sig.jsx-2c797125ab24268e span.jsx-2c797125ab24268e{font-size:12px;color:#6b7280}.section-head.jsx-2c797125ab24268e{margin-bottom:1rem}.projects-block.jsx-2c797125ab24268e,.logo-block.jsx-2c797125ab24268e{margin-top:2.2rem}.project-list.jsx-2c797125ab24268e{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:16px}.project-card-alt.jsx-2c797125ab24268e{display:grid;grid-template-columns:1fr 1fr;-webkit-border-radius:16px;-moz-border-radius:16px;border-radius:16px;overflow:hidden;border:1px solid#e2e8f0;background:#fff;text-decoration:none;color:inherit;-webkit-transition:box-shadow.2s,-webkit-transform.15s;-moz-transition:box-shadow.2s,-moz-transform.15s;-o-transition:box-shadow.2s,-o-transform.15s;transition:box-shadow.2s,-webkit-transform.15s;transition:box-shadow.2s,-moz-transform.15s;transition:box-shadow.2s,-o-transform.15s;transition:box-shadow.2s,transform.15s;height:220px}.project-card-alt.jsx-2c797125ab24268e:hover{-webkit-box-shadow:0 12px 32px rgba(0,0,0,.08);-moz-box-shadow:0 12px 32px rgba(0,0,0,.08);box-shadow:0 12px 32px rgba(0,0,0,.08);-webkit-transform:translateY(-2px);-moz-transform:translateY(-2px);-ms-transform:translateY(-2px);-o-transform:translateY(-2px);transform:translateY(-2px)}.project-card-alt.img-first.jsx-2c797125ab24268e{direction:rtl}.project-card-alt.img-first.jsx-2c797125ab24268e>*.jsx-2c797125ab24268e{direction:ltr}.pca-text.jsx-2c797125ab24268e{padding:24px;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;gap:8px}.pca-text.jsx-2c797125ab24268e h3.jsx-2c797125ab24268e{margin:0;font-size:17px;color:#111827;font-weight:700}.pca-text.jsx-2c797125ab24268e p.jsx-2c797125ab24268e{margin:0;font-size:13px;color:#4b5563;line-height:1.7}.pca-client.jsx-2c797125ab24268e{font-size:12px;font-weight:600;color:#6366f1}.pca-link.jsx-2c797125ab24268e{font-size:13px;font-weight:700;color:#4f46e5}.pca-img.jsx-2c797125ab24268e{background:#f1f5f9;overflow:hidden;height:100%}.pca-img.jsx-2c797125ab24268e img.jsx-2c797125ab24268e{width:100%;height:100%;-o-object-fit:cover;object-fit:cover;display:block}.pca-placeholder.jsx-2c797125ab24268e{width:100%;height:100%;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;font-size:48px;font-weight:800;color:#cbd5e1;background:-webkit-linear-gradient(315deg,#f8fafc 0%,#e2e8f0 100%);background:-moz-linear-gradient(315deg,#f8fafc 0%,#e2e8f0 100%);background:-o-linear-gradient(315deg,#f8fafc 0%,#e2e8f0 100%);background:linear-gradient(135deg,#f8fafc 0%,#e2e8f0 100%)}.logo-marquee.jsx-2c797125ab24268e{overflow:hidden;padding:1rem 0}.logo-track.jsx-2c797125ab24268e{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;gap:2rem;width:-webkit-max-content;width:-moz-max-content;width:max-content;-webkit-animation:scroll-logos 40s linear infinite;-moz-animation:scroll-logos 40s linear infinite;-o-animation:scroll-logos 40s linear infinite;animation:scroll-logos 40s linear infinite}.logo-track.jsx-2c797125ab24268e:hover{-webkit-animation-play-state:paused;-moz-animation-play-state:paused;-o-animation-play-state:paused;animation-play-state:paused}@-webkit-keyframes scroll-logos{0%{-webkit-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-50%);transform:translateX(-50%)}}@-moz-keyframes scroll-logos{0%{-moz-transform:translateX(0);transform:translateX(0)}100%{-moz-transform:translateX(-50%);transform:translateX(-50%)}}@-o-keyframes scroll-logos{0%{-o-transform:translateX(0);transform:translateX(0)}100%{-o-transform:translateX(-50%);transform:translateX(-50%)}}@keyframes scroll-logos{0%{-webkit-transform:translateX(0);-moz-transform:translateX(0);-o-transform:translateX(0);transform:translateX(0)}100%{-webkit-transform:translateX(-50%);-moz-transform:translateX(-50%);-o-transform:translateX(-50%);transform:translateX(-50%)}}.logo-item.jsx-2c797125ab24268e{-webkit-flex-shrink:0;-ms-flex-negative:0;flex-shrink:0;width:160px;height:100px;border:1px solid#e5e7eb;-webkit-border-radius:12px;-moz-border-radius:12px;border-radius:12px;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;padding:16px;background:#fff;-webkit-transition:box-shadow.2s,-webkit-transform.2s;-moz-transition:box-shadow.2s,-moz-transform.2s;-o-transition:box-shadow.2s,-o-transform.2s;transition:box-shadow.2s,-webkit-transform.2s;transition:box-shadow.2s,-moz-transform.2s;transition:box-shadow.2s,-o-transform.2s;transition:box-shadow.2s,transform.2s}.logo-item.jsx-2c797125ab24268e:hover{-webkit-box-shadow:0 4px 16px rgba(0,0,0,.08);-moz-box-shadow:0 4px 16px rgba(0,0,0,.08);box-shadow:0 4px 16px rgba(0,0,0,.08);-webkit-transform:scale(1.05);-moz-transform:scale(1.05);-ms-transform:scale(1.05);-o-transform:scale(1.05);transform:scale(1.05)}.logo-item.jsx-2c797125ab24268e img.jsx-2c797125ab24268e{max-width:100%;max-height:100%;-o-object-fit:contain;object-fit:contain}.policies-half.jsx-2c797125ab24268e{background:#fff}.policy-grid.jsx-2c797125ab24268e{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}.policy-card.jsx-2c797125ab24268e{border:1px solid#d6d6d6;border-left:5px solid#1f2329;-webkit-border-radius:12px;-moz-border-radius:12px;border-radius:12px;padding:1.1rem;background:#fff}.policy-card.jsx-2c797125ab24268e ul.jsx-2c797125ab24268e,.policy-card.jsx-2c797125ab24268e ol.jsx-2c797125ab24268e{margin:0;padding-left:1.1rem;color:#444;line-height:1.7;display:grid;gap:.5rem}.policy-note.jsx-2c797125ab24268e{margin-top:1.6rem;border-top:2px solid#1f2329;padding-top:1.2rem;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:1rem}@media(max-width:991px){.mission-grid.jsx-2c797125ab24268e,.policy-grid.jsx-2c797125ab24268e{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:767px){.shell.jsx-2c797125ab24268e{padding-top:2.4rem;padding-bottom:2.4rem}.mission-grid.jsx-2c797125ab24268e,.policy-grid.jsx-2c797125ab24268e{grid-template-columns:1fr}.policy-note.jsx-2c797125ab24268e{-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:start;-webkit-align-items:flex-start;-moz-box-align:start;-ms-flex-align:start;align-items:flex-start}.project-card-alt.jsx-2c797125ab24268e{grid-template-columns:3fr 2fr;height:auto;min-height:180px}.project-card-alt.img-first.jsx-2c797125ab24268e{direction:rtl}.project-card-alt.img-first.jsx-2c797125ab24268e>*.jsx-2c797125ab24268e{direction:ltr}.pca-img.jsx-2c797125ab24268e{height:100%;min-height:180px}.pca-text.jsx-2c797125ab24268e{padding:14px}.pca-text.jsx-2c797125ab24268e h3.jsx-2c797125ab24268e{font-size:14px}.pca-text.jsx-2c797125ab24268e p.jsx-2c797125ab24268e{font-size:12px;-webkit-line-clamp:3;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}.ceo-strip.jsx-2c797125ab24268e{padding:36px 20px 32px}.ceo-avatar-ring.jsx-2c797125ab24268e{width:156px;height:156px}.ceo-mark.jsx-2c797125ab24268e{font-size:40px}}"
            })
        ]
    });
};
async function loadPublicProps() {
    try {
        const { getDbPool  } = await __webpack_require__.e(/* import() */ 2984).then(__webpack_require__.bind(__webpack_require__, 2984));
        const db = getDbPool();
        const [rows] = await db.query(`SELECT id, name, slug, description, icon_url, client_name FROM client_projects WHERE deleted_at IS NULL AND status = 'active' ORDER BY display_order ASC, created_at DESC LIMIT 20`);
        return {
            props: {
                clientProjects: JSON.parse(JSON.stringify(rows))
            }
        };
    } catch (e) {
        throw e;
    }
}
const getServerSideProps = async ({ res  })=>{
    const { servePublicCache  } = await __webpack_require__.e(/* import() */ 3868).then(__webpack_require__.t.bind(__webpack_require__, 3868, 23));
    return servePublicCache(res, "page:company-info", loadPublicProps, ()=>({
            props: {
                clientProjects: []
            }
        }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CompanyInformationPolicies);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 2418:
/***/ ((module) => {

"use strict";
module.exports = require("mysql2/promise");

/***/ }),

/***/ 1649:
/***/ ((module) => {

"use strict";
module.exports = require("next-auth/react");

/***/ }),

/***/ 503:
/***/ ((module) => {

"use strict";
module.exports = require("next-intl");

/***/ }),

/***/ 3280:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/app-router-context.js");

/***/ }),

/***/ 2796:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/head-manager-context.js");

/***/ }),

/***/ 3539:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/i18n/detect-domain-locale.js");

/***/ }),

/***/ 4014:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/i18n/normalize-locale-path.js");

/***/ }),

/***/ 8524:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/is-plain-object.js");

/***/ }),

/***/ 8020:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/mitt.js");

/***/ }),

/***/ 4406:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/page-path/denormalize-page-path.js");

/***/ }),

/***/ 4964:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router-context.js");

/***/ }),

/***/ 3431:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/add-locale.js");

/***/ }),

/***/ 1751:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/add-path-prefix.js");

/***/ }),

/***/ 6220:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/compare-states.js");

/***/ }),

/***/ 299:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/format-next-pathname-info.js");

/***/ }),

/***/ 3938:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/format-url.js");

/***/ }),

/***/ 9565:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/get-asset-path-from-route.js");

/***/ }),

/***/ 5789:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/get-next-pathname-info.js");

/***/ }),

/***/ 1897:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/is-bot.js");

/***/ }),

/***/ 1428:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/is-dynamic.js");

/***/ }),

/***/ 8854:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/parse-path.js");

/***/ }),

/***/ 1292:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/parse-relative-url.js");

/***/ }),

/***/ 4567:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/path-has-prefix.js");

/***/ }),

/***/ 979:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/querystring.js");

/***/ }),

/***/ 3297:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/remove-trailing-slash.js");

/***/ }),

/***/ 6052:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/resolve-rewrites.js");

/***/ }),

/***/ 4226:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/route-matcher.js");

/***/ }),

/***/ 5052:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/route-regex.js");

/***/ }),

/***/ 9232:
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/utils.js");

/***/ }),

/***/ 968:
/***/ ((module) => {

"use strict";
module.exports = require("next/head");

/***/ }),

/***/ 1853:
/***/ ((module) => {

"use strict";
module.exports = require("next/router");

/***/ }),

/***/ 6689:
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ 997:
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-runtime");

/***/ }),

/***/ 9816:
/***/ ((module) => {

"use strict";
module.exports = require("styled-jsx/style");

/***/ }),

/***/ 7027:
/***/ ((module) => {

"use strict";
module.exports = import("dangerous-html/react");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [676,1664,4917,9468,2883,2097,6151], () => (__webpack_exec__(582)));
module.exports = __webpack_exports__;

})();