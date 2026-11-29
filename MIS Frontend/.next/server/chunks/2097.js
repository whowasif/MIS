"use strict";
exports.id = 2097;
exports.ids = [2097];
exports.modules = {

/***/ 2097:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9816);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var next_auth_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1649);
/* harmony import */ var next_auth_react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_auth_react__WEBPACK_IMPORTED_MODULE_5__);






const menuItems = [
    {
        href: "/",
        label: "Home"
    },
    {
        href: "/company-information-policies",
        label: "About Us"
    },
    {
        href: "/categories/desktop",
        label: "Products"
    },
    {
        href: "/core-it-solutions",
        label: "Core IT Solutions",
        children: [
            {
                href: "/digital-services",
                label: "Digital Services"
            },
            {
                href: "/enterprise-solutions",
                label: "Business & Corporate Solutions"
            },
            {
                href: "/maintenance-support",
                label: "Maintenance & Support"
            }, 
        ]
    },
    {
        href: "/solar",
        label: "Our Initiatives",
        children: [
            {
                href: "/solar",
                label: "Solar Integrated Projects"
            }, 
        ]
    },
    {
        href: "/career",
        label: "Career"
    },
    {
        href: "/contact",
        label: "Contact"
    }, 
];
const defaultSocialLinks = {
    facebookUrl: "#",
    instagramUrl: "#",
    linkedinUrl: "#",
    youtubeUrl: "#"
};
// Category nav item with hover dropdown
const CatNavItem = ({ cat , subs  })=>{
    const { 0: open , 1: setOpen  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false);
    const { 0: pos , 1: setPos  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)({
        left: 0,
        top: 0
    });
    const ref = react__WEBPACK_IMPORTED_MODULE_2___default().useRef(null);
    const handleEnter = ()=>{
        setOpen(true);
        if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            setPos({
                left: rect.left,
                top: rect.bottom
            });
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        ref: ref,
        style: {
            position: "relative"
        },
        onMouseEnter: handleEnter,
        onMouseLeave: ()=>setOpen(false),
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                href: `/categories/${cat.slug}`,
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                    style: {
                        display: "block",
                        padding: "10px 14px",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#e2e8f0",
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                    },
                    children: cat.name
                })
            }),
            subs.length > 0 && open && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                style: {
                    position: "fixed",
                    left: pos.left,
                    top: pos.top,
                    minWidth: "200px",
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    zIndex: 9999,
                    padding: "6px 0"
                },
                children: subs.map((sub)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                        href: `/categories/${sub.slug}`,
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                            style: {
                                display: "block",
                                padding: "8px 16px",
                                fontSize: "13px",
                                color: "#374151",
                                textDecoration: "none"
                            },
                            onMouseEnter: (e)=>{
                                e.currentTarget.style.background = "#f1f5f9";
                                e.currentTarget.style.color = "#1e40af";
                            },
                            onMouseLeave: (e)=>{
                                e.currentTarget.style.background = "transparent";
                                e.currentTarget.style.color = "#374151";
                            },
                            children: sub.name
                        })
                    }, sub.id))
            })
        ]
    });
};
const Navigation = ()=>{
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
    const { data: session  } = (0,next_auth_react__WEBPACK_IMPORTED_MODULE_5__.useSession)();
    const isHome = router.pathname === "/";
    const isSolar = router.pathname === "/solar";
    const isCoreIt = router.pathname === "/core-it-solutions";
    const isPillarDetail = [
        "/digital-services",
        "/enterprise-solutions",
        "/maintenance-support"
    ].includes(router.pathname);
    const isHeroPage = isHome || isSolar || isCoreIt || isPillarDetail;
    const { 0: isMenuOpen , 1: setIsMenuOpen  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false);
    const { 0: isSearchOpen , 1: setIsSearchOpen  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false);
    const { 0: searchTerm , 1: setSearchTerm  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("");
    const { 0: cartCount , 1: setCartCount  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(0);
    const { 0: socialLinks , 1: setSocialLinks  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(defaultSocialLinks);
    const { 0: categories , 1: setCategories  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]);
    const { 0: openSubmenu , 1: setOpenSubmenu  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null);
    const { 0: headerTone , 1: setHeaderTone  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(isHeroPage ? "top" : "solid");
    const toggleSubmenu = (key)=>setOpenSubmenu((prev)=>prev === key ? null : key);
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        if (!isHeroPage) {
            setHeaderTone("solid");
            return undefined;
        }
        const hero = document.querySelector(".hero-section, .cit-hero-split");
        if (!hero) {
            setHeaderTone("solid");
            return undefined;
        }
        const syncHeaderTone = ()=>{
            const headerH = window.matchMedia("(max-width: 767px)").matches ? 64 : 72;
            const heroBottom = hero.getBoundingClientRect().bottom;
            if (heroBottom <= headerH) {
                setHeaderTone("solid");
                return;
            }
            setHeaderTone(window.scrollY > 8 ? "blur" : "top");
        };
        syncHeaderTone();
        window.addEventListener("scroll", syncHeaderTone, {
            passive: true
        });
        window.addEventListener("resize", syncHeaderTone);
        const observer = new IntersectionObserver(()=>syncHeaderTone(), {
            threshold: [
                0,
                0.01,
                1
            ]
        });
        observer.observe(hero);
        return ()=>{
            observer.disconnect();
            window.removeEventListener("scroll", syncHeaderTone);
            window.removeEventListener("resize", syncHeaderTone);
        };
    }, [
        isHeroPage
    ]);
    // Load categories for the nav bar
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        fetch("/api/categories").then((r)=>r.json()).then((data)=>{
            if (data.categories) setCategories(data.categories);
        }).catch(()=>{});
    }, []);
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return ()=>{
            document.body.style.overflow = "";
        };
    }, [
        isMenuOpen
    ]);
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        const syncCartCount = ()=>{
            try {
                const parsed = JSON.parse(window.localStorage.getItem("misCart") || "[]");
                const count = parsed.reduce((sum, item)=>sum + (item.quantity || 0), 0);
                setCartCount(count);
            } catch (error) {
                setCartCount(0);
            }
        };
        // Load saved cart from DB if signed in
        const loadCartFromDB = async ()=>{
            if (!session?.user) return;
            try {
                const res = await fetch("/api/cart");
                if (!res.ok) return;
                const data = await res.json();
                if (data.cart && data.cart.length > 0) {
                    const localCart = JSON.parse(window.localStorage.getItem("misCart") || "[]");
                    // Merge: DB items + any local items not already in DB
                    const merged = [
                        ...data.cart
                    ];
                    localCart.forEach((localItem)=>{
                        if (!merged.find((m)=>m.id === localItem.id)) {
                            merged.push(localItem);
                        }
                    });
                    window.localStorage.setItem("misCart", JSON.stringify(merged));
                    syncCartCount();
                    window.dispatchEvent(new Event("mis-cart-updated"));
                    // Save merged back to DB
                    saveCartToDB(merged);
                }
            } catch (e) {}
        };
        const saveCartToDB = async (items)=>{
            if (!session?.user) return;
            try {
                await fetch("/api/cart", {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        items
                    })
                });
            } catch (e) {}
        };
        // On cart update, save to DB
        const handleCartUpdate = ()=>{
            syncCartCount();
            if (session?.user) {
                try {
                    const items = JSON.parse(window.localStorage.getItem("misCart") || "[]");
                    saveCartToDB(items);
                } catch (e) {}
            }
        };
        syncCartCount();
        loadCartFromDB();
        const handleStorage = (event)=>{
            if (!event || event.key === "misCart") {
                handleCartUpdate();
            }
        };
        window.addEventListener("storage", handleStorage);
        window.addEventListener("mis-cart-updated", handleCartUpdate);
        return ()=>{
            window.removeEventListener("storage", handleStorage);
            window.removeEventListener("mis-cart-updated", handleCartUpdate);
        };
    }, [
        session
    ]);
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        let isMounted = true;
        const loadSocialLinks = async ()=>{
            try {
                const response = await fetch("/api/company-contact");
                const payload = await response.json();
                if (!isMounted) return;
                if (payload?.success && payload.contact) {
                    setSocialLinks((prev)=>({
                            ...prev,
                            facebookUrl: payload.contact.facebookUrl || "#",
                            linkedinUrl: payload.contact.linkedinUrl || "#"
                        }));
                }
            } catch (error) {
            // Ignore API failures, keep default links
            }
        };
        loadSocialLinks();
        return ()=>{
            isMounted = false;
        };
    }, []);
    const closeMenu = ()=>{
        document.body.style.overflow = "";
        setIsMenuOpen(false);
        setOpenSubmenu(null);
    };
    const handleMenuNavigation = (href)=>{
        closeMenu();
        router.push(href);
    };
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        const query = searchTerm.trim();
        if (!query) {
            setIsSearchOpen(false);
            return;
        }
        router.push({
            pathname: "/search",
            query: {
                q: query
            }
        });
        setIsSearchOpen(false);
        setSearchTerm("");
    };
    const { 0: cartOpen , 1: setCartOpen  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false);
    const { 0: cartItems , 1: setCartItems  } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]);
    const handleCartClick = ()=>{
        try {
            const items = JSON.parse(window.localStorage.getItem("misCart") || "[]");
            setCartItems(items);
        } catch (e) {
            setCartItems([]);
        }
        setCartOpen(true);
    };
    // Listen for open-mis-cart event
    (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(()=>{
        const openCart = ()=>{
            try {
                setCartItems(JSON.parse(window.localStorage.getItem("misCart") || "[]"));
            } catch (e) {
                setCartItems([]);
            }
            setCartOpen(true);
        };
        window.addEventListener("open-mis-cart", openCart);
        return ()=>window.removeEventListener("open-mis-cart", openCart);
    }, []);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
                className: "jsx-34cfd3de62652eca" + " " + ([
                    "menu-nav-header",
                    headerTone === "top" || headerTone === "blur" ? "is-over-hero" : "",
                    headerTone === "blur" && !isSolar && !isCoreIt ? "is-hero-blur" : "",
                    isSolar && (headerTone === "top" || headerTone === "blur") ? "is-over-solar-hero" : "",
                    isSolar && headerTone === "blur" ? "is-solar-hero-blur" : "",
                    isCoreIt && (headerTone === "top" || headerTone === "blur") ? "is-over-core-it-hero" : "",
                    isCoreIt && headerTone === "blur" ? "is-core-it-hero-blur" : "", 
                ].filter(Boolean).join(" ") || ""),
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-left",
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                type: "button",
                                "aria-label": "Open menu",
                                "aria-expanded": isMenuOpen,
                                onClick: ()=>{
                                    setIsSearchOpen(false);
                                    document.body.style.overflow = "hidden";
                                    setIsMenuOpen(true);
                                },
                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-toggle",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                    viewBox: "0 0 24 24",
                                    width: "20",
                                    height: "20",
                                    "aria-hidden": "true",
                                    className: "jsx-34cfd3de62652eca",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                        d: "M4 7h16M4 12h16M4 17h16",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        className: "jsx-34cfd3de62652eca"
                                    })
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                "aria-label": "Social media links",
                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-socials",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: socialLinks.facebookUrl,
                                        "aria-label": "Facebook",
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-social-link",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "16",
                                            height: "16",
                                            "aria-hidden": "true",
                                            className: "jsx-34cfd3de62652eca",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                                d: "M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1",
                                                fill: "currentColor",
                                                className: "jsx-34cfd3de62652eca"
                                            })
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: "#",
                                        "aria-label": "Instagram",
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-social-link",
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "16",
                                            height: "16",
                                            "aria-hidden": "true",
                                            className: "jsx-34cfd3de62652eca",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("rect", {
                                                    x: "3",
                                                    y: "3",
                                                    width: "18",
                                                    height: "18",
                                                    rx: "5",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    strokeWidth: "2",
                                                    className: "jsx-34cfd3de62652eca"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "4",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    strokeWidth: "2",
                                                    className: "jsx-34cfd3de62652eca"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("circle", {
                                                    cx: "17",
                                                    cy: "7",
                                                    r: "1.2",
                                                    fill: "currentColor",
                                                    className: "jsx-34cfd3de62652eca"
                                                })
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: socialLinks.linkedinUrl,
                                        "aria-label": "LinkedIn",
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-social-link",
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "16",
                                            height: "16",
                                            "aria-hidden": "true",
                                            className: "jsx-34cfd3de62652eca",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("rect", {
                                                    x: "3",
                                                    y: "9",
                                                    width: "4",
                                                    height: "11",
                                                    fill: "currentColor",
                                                    className: "jsx-34cfd3de62652eca"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("circle", {
                                                    cx: "5",
                                                    cy: "5",
                                                    r: "2",
                                                    fill: "currentColor",
                                                    className: "jsx-34cfd3de62652eca"
                                                }),
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                                    d: "M11 9h4v1.7A4.3 4.3 0 0 1 19 8.8C22 8.8 22 11.5 22 15v5h-4v-4.5c0-2.1-.1-3.8-2.3-3.8c-2.3 0-2.7 1.7-2.7 3.6V20h-4z",
                                                    fill: "currentColor",
                                                    className: "jsx-34cfd3de62652eca"
                                                })
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        href: "#",
                                        "aria-label": "YouTube",
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-social-link",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "16",
                                            height: "16",
                                            "aria-hidden": "true",
                                            className: "jsx-34cfd3de62652eca",
                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                                d: "M21.8 8.2s-.2-1.6-.9-2.2c-.9-.9-1.8-.9-2.3-1C15.3 4.8 12 4.8 12 4.8h0s-3.3 0-6.6.2c-.5.1-1.4.1-2.3 1c-.7.6-.9 2.2-.9 2.2S2 10 2 11.8v.4c0 1.8.2 3.6.2 3.6s.2 1.6.9 2.2c.9.9 2.1.9 2.7 1c1.9.2 6.2.2 6.2.2s3.3 0 6.6-.2c.5-.1 1.4-.1 2.3-1c.7-.6.9-2.2.9-2.2s.2-1.8.2-3.6v-.4c0-1.8-.2-3.6-.2-3.6M10 15.2V8.8l5.5 3.2z",
                                                fill: "currentColor",
                                                className: "jsx-34cfd3de62652eca"
                                            })
                                        })
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                        href: "/",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                            onClick: closeMenu,
                            className: "jsx-34cfd3de62652eca" + " " + "menu-nav-logo",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                src: "/mis_logo_cut-w.png",
                                alt: "MIS Solution logo",
                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-logo-image"
                            })
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-right",
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("form", {
                                onSubmit: handleSearchSubmit,
                                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-search-inline ${isSearchOpen ? "is-open" : ""}`,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("input", {
                                    type: "search",
                                    value: searchTerm,
                                    onChange: (e)=>setSearchTerm(e.target.value),
                                    placeholder: "Search products, services, or SKUs",
                                    "aria-label": "Search products and services",
                                    className: "jsx-34cfd3de62652eca" + " " + "menu-nav-search-input"
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                type: "button",
                                "aria-label": "Toggle site search",
                                "aria-expanded": isSearchOpen,
                                onClick: ()=>setIsSearchOpen((prev)=>!prev),
                                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-icon-btn ${isSearchOpen ? "is-active" : ""}`,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                    viewBox: "0 0 24 24",
                                    width: "20",
                                    height: "20",
                                    "aria-hidden": "true",
                                    className: "jsx-34cfd3de62652eca",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                        d: "m21 21-4.3-4.3M11 19a8 8 0 1 1 0-16a8 8 0 0 1 0 16",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        className: "jsx-34cfd3de62652eca"
                                    })
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                type: "button",
                                "aria-label": session ? "Go to profile" : "Sign in",
                                onClick: ()=>session ? router.push("/profile") : (0,next_auth_react__WEBPACK_IMPORTED_MODULE_5__.signIn)(undefined, {
                                        callbackUrl: router.asPath
                                    }),
                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-icon-link",
                                children: session?.user?.image ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                    src: session.user.image,
                                    alt: "",
                                    style: {
                                        width: 24,
                                        height: 24,
                                        borderRadius: "50%",
                                        objectFit: "cover"
                                    },
                                    className: "jsx-34cfd3de62652eca"
                                }) : /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                    viewBox: "0 0 24 24",
                                    width: "20",
                                    height: "20",
                                    className: "jsx-34cfd3de62652eca",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                        d: "M12 12a4 4 0 1 0-4-4a4 4 0 0 0 4 4m-7 8a7 7 0 0 1 14 0",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        className: "jsx-34cfd3de62652eca"
                                    })
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", {
                                type: "button",
                                "aria-label": "Open cart",
                                onClick: handleCartClick,
                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-icon-link menu-nav-cart-link",
                                children: [
                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                        viewBox: "0 0 24 24",
                                        width: "20",
                                        height: "20",
                                        className: "jsx-34cfd3de62652eca",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                            d: "M6 6h15l-1.2 7.2a2 2 0 0 1-2 1.7H9.1a2 2 0 0 1-2-1.6L5.7 4.7A1 1 0 0 0 4.7 4H3m6 16a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 9 20m8 0a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 17 20",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            className: "jsx-34cfd3de62652eca"
                                        })
                                    }),
                                    cartCount > 0 && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-cart-count",
                                        children: cartCount
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            categories.length > 0 && (router.pathname.startsWith("/categories") || router.pathname.startsWith("/products")) && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("nav", {
                "aria-label": "Product categories",
                className: "jsx-34cfd3de62652eca" + " " + "cat-nav-bar",
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                    className: "jsx-34cfd3de62652eca" + " " + "cat-nav-inner",
                    children: categories.filter((c)=>!c.parent_id).map((cat)=>{
                        const subs = categories.filter((c)=>Number(c.parent_id) === Number(cat.id));
                        return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(CatNavItem, {
                            cat: cat,
                            subs: subs
                        }, cat.id);
                    })
                })
            }),
            !isHeroPage && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-spacer"
            }),
            categories.length > 0 && (router.pathname.startsWith("/categories") || router.pathname.startsWith("/products")) && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: "jsx-34cfd3de62652eca" + " " + "cat-nav-spacer"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                onClick: closeMenu,
                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-overlay ${isMenuOpen ? "is-active" : ""}`
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("aside", {
                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-drawer ${isMenuOpen ? "is-active" : ""}`,
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-drawer-head",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                            type: "button",
                            "aria-label": "Close menu",
                            onClick: closeMenu,
                            className: "jsx-34cfd3de62652eca" + " " + "menu-nav-close",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                viewBox: "0 0 24 24",
                                width: "18",
                                height: "18",
                                "aria-hidden": "true",
                                className: "jsx-34cfd3de62652eca",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                    d: "M6 6l12 12M18 6l-12 12",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    className: "jsx-34cfd3de62652eca"
                                })
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("nav", {
                        "aria-label": "Main Navigation",
                        className: "jsx-34cfd3de62652eca",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("ul", {
                            className: "jsx-34cfd3de62652eca" + " " + "menu-nav-list",
                            children: menuItems.map((item)=>{
                                const isProducts = item.label === "Products";
                                const hasChildren = item.children && item.children.length > 0;
                                if (isProducts && categories.length > 0) {
                                    const isOpen = openSubmenu === "Products";
                                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-hover-parent",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-parent-row",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        onClick: ()=>handleMenuNavigation("/categories"),
                                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-link menu-nav-link-btn",
                                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                            className: "jsx-34cfd3de62652eca",
                                                            children: "Products"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        "aria-label": isOpen ? "Collapse Products submenu" : "Expand Products submenu",
                                                        "aria-expanded": isOpen,
                                                        onClick: ()=>toggleSubmenu("Products"),
                                                        className: "jsx-34cfd3de62652eca" + " " + `menu-nav-chevron-btn ${isOpen ? "is-open" : ""}`,
                                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                                            viewBox: "0 0 24 24",
                                                            width: "18",
                                                            height: "18",
                                                            "aria-hidden": "true",
                                                            className: "jsx-34cfd3de62652eca",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                                                d: "M9 6l6 6-6 6",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                className: "jsx-34cfd3de62652eca"
                                                            })
                                                        })
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-hover-children ${isOpen ? "is-open" : ""}`,
                                                children: categories.filter((c)=>!c.parent_id).map((cat)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        onClick: ()=>handleMenuNavigation(`/categories/${cat.slug}`),
                                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-sub-link",
                                                        children: cat.name
                                                    }, cat.id))
                                            })
                                        ]
                                    }, item.href);
                                }
                                if (hasChildren) {
                                    const isOpen1 = openSubmenu === item.label;
                                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-hover-parent",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "jsx-34cfd3de62652eca" + " " + "menu-nav-parent-row",
                                                children: [
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        onClick: ()=>handleMenuNavigation(item.href),
                                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-link menu-nav-link-btn",
                                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                                            className: "jsx-34cfd3de62652eca",
                                                            children: item.label
                                                        })
                                                    }),
                                                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        "aria-label": isOpen1 ? `Collapse ${item.label} submenu` : `Expand ${item.label} submenu`,
                                                        "aria-expanded": isOpen1,
                                                        onClick: ()=>toggleSubmenu(item.label),
                                                        className: "jsx-34cfd3de62652eca" + " " + `menu-nav-chevron-btn ${isOpen1 ? "is-open" : ""}`,
                                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
                                                            viewBox: "0 0 24 24",
                                                            width: "18",
                                                            height: "18",
                                                            "aria-hidden": "true",
                                                            className: "jsx-34cfd3de62652eca",
                                                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                                                                d: "M9 6l6 6-6 6",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                className: "jsx-34cfd3de62652eca"
                                                            })
                                                        })
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                                className: "jsx-34cfd3de62652eca" + " " + `menu-nav-hover-children ${isOpen1 ? "is-open" : ""}`,
                                                children: item.children.map((child)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                                        type: "button",
                                                        onClick: ()=>handleMenuNavigation(child.href),
                                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-sub-link",
                                                        children: child.label
                                                    }, child.href))
                                            })
                                        ]
                                    }, item.href);
                                }
                                return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                                    className: "jsx-34cfd3de62652eca",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                        type: "button",
                                        onClick: ()=>handleMenuNavigation(item.href),
                                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-link menu-nav-link-btn",
                                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "jsx-34cfd3de62652eca",
                                            children: item.label
                                        })
                                    })
                                }, item.href);
                            })
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: "jsx-34cfd3de62652eca" + " " + "menu-nav-drawer-footer",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                            href: "/request-custom-quote",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                onClick: closeMenu,
                                className: "jsx-34cfd3de62652eca" + " " + "btn btn-primary menu-nav-cta",
                                children: "Request Quote"
                            })
                        })
                    })
                ]
            }),
            cartOpen && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                onClick: ()=>setCartOpen(false),
                className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-overlay",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("aside", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "jsx-34cfd3de62652eca" + " " + "cart-drawer",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-head",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h3", {
                                    className: "jsx-34cfd3de62652eca",
                                    children: "Your Cart"
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                    onClick: ()=>setCartOpen(false),
                                    className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-close",
                                    children: "✕"
                                })
                            ]
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-body",
                            children: cartItems.length === 0 ? /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                className: "jsx-34cfd3de62652eca" + " " + "cart-empty",
                                children: "Your cart is empty."
                            }) : cartItems.map((item, idx)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-item",
                                    children: [
                                        item.image && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("img", {
                                            src: item.image,
                                            alt: item.name,
                                            className: "jsx-34cfd3de62652eca" + " " + "cart-item-img"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "jsx-34cfd3de62652eca" + " " + "cart-item-info",
                                            children: [
                                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("strong", {
                                                    className: "jsx-34cfd3de62652eca",
                                                    children: item.name
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                                                    className: "jsx-34cfd3de62652eca",
                                                    children: [
                                                        "৳",
                                                        Number(item.price || 0).toLocaleString(),
                                                        " \xd7 ",
                                                        item.quantity
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                            onClick: ()=>{
                                                const updated = cartItems.filter((_, i)=>i !== idx);
                                                setCartItems(updated);
                                                window.localStorage.setItem("misCart", JSON.stringify(updated));
                                                window.dispatchEvent(new Event("mis-cart-updated"));
                                            },
                                            className: "jsx-34cfd3de62652eca" + " " + "cart-item-remove",
                                            children: "✕"
                                        })
                                    ]
                                }, idx))
                        }),
                        cartItems.length > 0 && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-footer",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "jsx-34cfd3de62652eca" + " " + "cart-drawer-total",
                                    children: [
                                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                            className: "jsx-34cfd3de62652eca",
                                            children: "Subtotal"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("strong", {
                                            className: "jsx-34cfd3de62652eca",
                                            children: [
                                                "৳",
                                                cartItems.reduce((s, i)=>s + i.price * i.quantity, 0).toLocaleString()
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                                    href: "/confirm-order",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("a", {
                                        onClick: ()=>setCartOpen(false),
                                        className: "jsx-34cfd3de62652eca" + " " + "cart-checkout-btn",
                                        children: "Proceed to Checkout"
                                    })
                                })
                            ]
                        })
                    ]
                })
            }),
            react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((styled_jsx_style__WEBPACK_IMPORTED_MODULE_1___default()), {
                id: "34cfd3de62652eca",
                children: "html{scrollbar-gutter:stable}.menu-nav-header.jsx-34cfd3de62652eca{top:0;left:0;width:100%;height:72px;display:grid;z-index:1200;position:fixed;padding:0 20px;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;grid-template-columns:1fr auto 1fr;color:#111;border-bottom:1px solid rgba(0,0,0,.14);background:var(--color-primary);-webkit-transition:background-color.28s ease,border-color.28s ease,color.28s ease,backdrop-filter.28s ease,-webkit-backdrop-filter.28s ease;-moz-transition:background-color.28s ease,border-color.28s ease,color.28s ease,backdrop-filter.28s ease,-webkit-backdrop-filter.28s ease;-o-transition:background-color.28s ease,border-color.28s ease,color.28s ease,backdrop-filter.28s ease,-webkit-backdrop-filter.28s ease;transition:background-color.28s ease,border-color.28s ease,color.28s ease,backdrop-filter.28s ease,-webkit-backdrop-filter.28s ease}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca{color:#f8fafc;background:transparent;border-bottom-color:transparent;backdrop-filter:none;-webkit-backdrop-filter:none}.menu-nav-header.is-hero-blur.jsx-34cfd3de62652eca{background:rgba(11,16,24,.28);border-bottom-color:rgba(255,255,255,.08);backdrop-filter:blur(14px)saturate(1.15);-webkit-backdrop-filter:blur(14px)saturate(1.15)}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-close.jsx-34cfd3de62652eca{color:#f8fafc;background:rgba(255,255,255,.12)}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca:hover{background:rgba(255,255,255,.22)}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.is-active.jsx-34cfd3de62652eca{background:#f7e500;color:#111}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca{color:#f8fafc}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca:hover{color:#f7e500}.menu-nav-header.is-over-hero.jsx-34cfd3de62652eca .menu-nav-cart-count.jsx-34cfd3de62652eca{color:#111;background:#f7e500}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-solar-hero.is-solar-hero-blur.jsx-34cfd3de62652eca{color:#111;background:#fff;border:0!important;border-bottom:0!important;backdrop-filter:none;-webkit-backdrop-filter:none;-webkit-box-shadow:none!important;-moz-box-shadow:none!important;box-shadow:none!important}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca{color:#111;background:transparent;border-bottom-color:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;-webkit-box-shadow:none;-moz-box-shadow:none;box-shadow:none}.menu-nav-header.is-over-hero.is-over-core-it-hero.is-core-it-hero-blur.jsx-34cfd3de62652eca{background:rgba(248,248,248,.72);border-bottom-color:rgba(10,16,27,.08);backdrop-filter:blur(14px)saturate(1.1);-webkit-backdrop-filter:blur(14px)saturate(1.1)}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-logo-image.jsx-34cfd3de62652eca{-webkit-filter:none;filter:none}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-close.jsx-34cfd3de62652eca{color:#111;background:rgba(10,16,27,.06)}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca:hover{background:rgba(10,16,27,.12)}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.is-active.jsx-34cfd3de62652eca{background:#f7e500;color:#111}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca{color:#111}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca:hover{color:#111;opacity:.7}.menu-nav-header.is-over-hero.is-over-core-it-hero.jsx-34cfd3de62652eca .menu-nav-cart-count.jsx-34cfd3de62652eca{color:#111;background:#f7e500}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-logo-image.jsx-34cfd3de62652eca{-webkit-filter:none;filter:none}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca,.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-close.jsx-34cfd3de62652eca{color:#111;background:rgba(255,255,255,.7);-webkit-box-shadow:inset 0 0 0 1px rgba(0,0,0,.1);-moz-box-shadow:inset 0 0 0 1px rgba(0,0,0,.1);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-icon-link.jsx-34cfd3de62652eca:hover,.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-toggle.jsx-34cfd3de62652eca:hover{background:rgba(255,255,255,.95)}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-icon-btn.is-active.jsx-34cfd3de62652eca{background:#f7e500;color:#111}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca{color:#111}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-social-link.jsx-34cfd3de62652eca:hover{color:#050505}.menu-nav-header.is-over-hero.is-over-solar-hero.jsx-34cfd3de62652eca .menu-nav-cart-count.jsx-34cfd3de62652eca{color:#111;background:#f7e500}.menu-nav-left.jsx-34cfd3de62652eca,.menu-nav-right.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;gap:12px}.menu-nav-right.jsx-34cfd3de62652eca{-webkit-box-pack:end;-webkit-justify-content:flex-end;-moz-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;color:#111;position:relative}.menu-nav-search-inline.jsx-34cfd3de62652eca{position:absolute;right:140px;top:50%;-webkit-transform:translateY(-50%);-moz-transform:translateY(-50%);-ms-transform:translateY(-50%);-o-transform:translateY(-50%);transform:translateY(-50%);max-width:0;opacity:0;overflow:hidden;pointer-events:none;-webkit-transition:max-width.25s ease,opacity.2s ease;-moz-transition:max-width.25s ease,opacity.2s ease;-o-transition:max-width.25s ease,opacity.2s ease;transition:max-width.25s ease,opacity.2s ease;z-index:10}.menu-nav-search-inline.is-open.jsx-34cfd3de62652eca{opacity:1;max-width:min(50vw,480px);pointer-events:auto}.menu-nav-icon-btn.jsx-34cfd3de62652eca{border:0;width:32px;height:32px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;cursor:pointer;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-border-radius:999px;-moz-border-radius:999px;border-radius:999px;background:rgba(0,0,0,.08);color:#111;-webkit-transition:background-color.2s ease,-webkit-transform.2s ease;-moz-transition:background-color.2s ease,-moz-transform.2s ease;-o-transition:background-color.2s ease,-o-transform.2s ease;transition:background-color.2s ease,-webkit-transform.2s ease;transition:background-color.2s ease,-moz-transform.2s ease;transition:background-color.2s ease,-o-transform.2s ease;transition:background-color.2s ease,transform.2s ease}.menu-nav-icon-link.jsx-34cfd3de62652eca{border:0;width:32px;height:32px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;cursor:pointer;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-border-radius:999px;-moz-border-radius:999px;border-radius:999px;background:transparent;color:#111;-webkit-transition:background-color.2s ease,-webkit-transform.2s ease;-moz-transition:background-color.2s ease,-moz-transform.2s ease;-o-transition:background-color.2s ease,-o-transform.2s ease;transition:background-color.2s ease,-webkit-transform.2s ease;transition:background-color.2s ease,-moz-transform.2s ease;transition:background-color.2s ease,-o-transform.2s ease;transition:background-color.2s ease,transform.2s ease}.menu-nav-icon-link.jsx-34cfd3de62652eca:hover{-webkit-transform:translateY(-1px);-moz-transform:translateY(-1px);-ms-transform:translateY(-1px);-o-transform:translateY(-1px);transform:translateY(-1px);background:rgba(0,0,0,.11)}.menu-nav-cart-link.jsx-34cfd3de62652eca{position:relative}.menu-nav-cart-count.jsx-34cfd3de62652eca{top:-5px;right:-5px;color:#fff;width:17px;height:17px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;position:absolute;font-size:.62rem;font-weight:700;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-border-radius:999px;-moz-border-radius:999px;border-radius:999px;background:#14161b}.menu-nav-icon-btn.jsx-34cfd3de62652eca:hover{-webkit-transform:translateY(-1px);-moz-transform:translateY(-1px);-ms-transform:translateY(-1px);-o-transform:translateY(-1px);transform:translateY(-1px);background:rgba(0,0,0,.16)}.menu-nav-icon-btn.is-active.jsx-34cfd3de62652eca{background:#111;color:#f7e500}.menu-nav-toggle.jsx-34cfd3de62652eca,.menu-nav-close.jsx-34cfd3de62652eca{border:0;width:32px;height:32px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;cursor:pointer;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-border-radius:6px;-moz-border-radius:6px;border-radius:6px;background:rgba(0,0,0,.1);color:#111}.menu-nav-socials.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;gap:10px}.menu-nav-social-link.jsx-34cfd3de62652eca{width:22px;height:22px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;color:#111;text-decoration:none;-webkit-transition:color.2s ease,-webkit-transform.2s ease;-moz-transition:color.2s ease,-moz-transform.2s ease;-o-transition:color.2s ease,-o-transform.2s ease;transition:color.2s ease,-webkit-transform.2s ease;transition:color.2s ease,-moz-transform.2s ease;transition:color.2s ease,-o-transform.2s ease;transition:color.2s ease,transform.2s ease}.menu-nav-social-link.jsx-34cfd3de62652eca:hover{color:#0a0a0a;-webkit-transform:translateY(-1px);-moz-transform:translateY(-1px);-ms-transform:translateY(-1px);-o-transform:translateY(-1px);transform:translateY(-1px)}.menu-nav-logo.jsx-34cfd3de62652eca{display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;height:42px;max-height:42px;min-width:0;min-height:0;overflow:hidden;justify-self:center;text-decoration:none;color:#111;font-weight:800;white-space:nowrap}.menu-nav-logo-image.jsx-34cfd3de62652eca{height:42px;width:auto;max-width:180px;display:block;-o-object-fit:contain;object-fit:contain}.menu-nav-logo-text.jsx-34cfd3de62652eca{font-size:clamp(1rem,1.1vw,1.85rem);letter-spacing:.03em}.menu-nav-overlay.jsx-34cfd3de62652eca{inset:0;opacity:0;z-index:1300;position:fixed;pointer-events:none;-webkit-transition:opacity.25s ease;-moz-transition:opacity.25s ease;-o-transition:opacity.25s ease;transition:opacity.25s ease;background:-webkit-linear-gradient(left,rgba(0,0,0,.62)0%,rgba(0,0,0,.22)45%,rgba(0,0,0,.06)100%);background:-moz-linear-gradient(left,rgba(0,0,0,.62)0%,rgba(0,0,0,.22)45%,rgba(0,0,0,.06)100%);background:-o-linear-gradient(left,rgba(0,0,0,.62)0%,rgba(0,0,0,.22)45%,rgba(0,0,0,.06)100%);background:linear-gradient(90deg,rgba(0,0,0,.62)0%,rgba(0,0,0,.22)45%,rgba(0,0,0,.06)100%)}.menu-nav-search-input.jsx-34cfd3de62652eca{width:min(50vw,480px);min-width:240px;height:38px;border:2px solid#f7e500;-webkit-border-radius:10px;-moz-border-radius:10px;border-radius:10px;padding:0 14px;background:#fff;color:#111;font-size:.9rem;-webkit-box-shadow:0 4px 16px rgba(0,0,0,.1);-moz-box-shadow:0 4px 16px rgba(0,0,0,.1);box-shadow:0 4px 16px rgba(0,0,0,.1)}.menu-nav-search-input.jsx-34cfd3de62652eca:focus{outline:none;border-color:#111;-webkit-box-shadow:0 4px 20px rgba(0,0,0,.15);-moz-box-shadow:0 4px 20px rgba(0,0,0,.15);box-shadow:0 4px 20px rgba(0,0,0,.15)}.menu-nav-overlay.is-active.jsx-34cfd3de62652eca{opacity:1;pointer-events:auto}.menu-nav-drawer.jsx-34cfd3de62652eca{top:0;left:0;width:min(310px,90vw);height:100%;color:#f7f7f7;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;z-index:1401;position:fixed;pointer-events:none;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-transform:translate3d(-100%,0,0);-moz-transform:translate3d(-100%,0,0);transform:translate3d(-100%,0,0);-webkit-transition:-webkit-transform.25s ease;-moz-transition:-moz-transform.25s ease;-o-transition:-o-transform.25s ease;transition:-webkit-transform.25s ease;transition:-moz-transform.25s ease;transition:-o-transform.25s ease;transition:transform.25s ease;will-change:transform;background:#161d28;border-right:1px solid rgba(255,255,255,.08);padding:16px 16px 24px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.15)transparent}.menu-nav-drawer.jsx-34cfd3de62652eca::-webkit-scrollbar{width:4px}.menu-nav-drawer.jsx-34cfd3de62652eca::-webkit-scrollbar-track{background:transparent}.menu-nav-drawer.jsx-34cfd3de62652eca::-webkit-scrollbar-thumb{background:rgba(255,255,255,.15);-webkit-border-radius:4px;-moz-border-radius:4px;border-radius:4px}.menu-nav-drawer.jsx-34cfd3de62652eca::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.3)}.menu-nav-drawer.is-active.jsx-34cfd3de62652eca{pointer-events:auto;-webkit-transform:translate3d(0,0,0);-moz-transform:translate3d(0,0,0);transform:translate3d(0,0,0);background:rgba(10,16,27,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);-webkit-transition:-webkit-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;-moz-transition:-moz-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;-o-transition:-o-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;transition:-webkit-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;transition:-moz-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;transition:-o-transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s;transition:transform.25s ease,background 0s linear.25s,backdrop-filter 0s linear.25s,-webkit-backdrop-filter 0s linear.25s}.menu-nav-drawer-head.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:start;-webkit-justify-content:flex-start;-moz-box-pack:start;-ms-flex-pack:start;justify-content:flex-start;margin-bottom:16px}.menu-nav-close.jsx-34cfd3de62652eca{color:#f5f5f5;background:rgba(255,255,255,.09)}.menu-nav-list.jsx-34cfd3de62652eca{margin:0;padding:0;list-style:none;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:4px}.menu-nav-link.jsx-34cfd3de62652eca{color:#f3f3f3;display:block;text-decoration:none;padding:10px 6px;font-size:1.12rem;font-weight:500;-webkit-border-radius:6px;-moz-border-radius:6px;border-radius:6px;-webkit-transition:background-color.2s ease,color.2s ease;-moz-transition:background-color.2s ease,color.2s ease;-o-transition:background-color.2s ease,color.2s ease;transition:background-color.2s ease,color.2s ease}.menu-nav-link-btn.jsx-34cfd3de62652eca{width:100%;border:0;background:transparent;text-align:left;cursor:pointer;font:inherit}.menu-nav-link.jsx-34cfd3de62652eca:hover{color:var(--color-primary);background:rgba(255,255,255,.06)}.menu-nav-drawer-footer.jsx-34cfd3de62652eca{margin-top:auto;padding-top:18px;border-top:1px solid rgba(255,255,255,.1)}.menu-nav-products-dropdown.jsx-34cfd3de62652eca{margin:0}.menu-nav-products-dropdown.jsx-34cfd3de62652eca>summary.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between}.menu-nav-products-dropdown.jsx-34cfd3de62652eca>summary.jsx-34cfd3de62652eca::-webkit-details-marker{display:none}details[open].jsx-34cfd3de62652eca>summary.jsx-34cfd3de62652eca>.menu-nav-chevron.jsx-34cfd3de62652eca{-webkit-transform:rotate(90deg);-moz-transform:rotate(90deg);-ms-transform:rotate(90deg);-o-transform:rotate(90deg);transform:rotate(90deg)}.menu-nav-sub-list.jsx-34cfd3de62652eca{padding:4px 0 8px 12px;border-left:2px solid rgba(255,255,255,.08);margin-left:8px}.menu-nav-cat-item.jsx-34cfd3de62652eca{margin-bottom:1px}.menu-nav-cat-item.jsx-34cfd3de62652eca>summary.jsx-34cfd3de62652eca::-webkit-details-marker{display:none}.menu-nav-cat-link.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;padding:7px 8px;-webkit-border-radius:4px;-moz-border-radius:4px;border-radius:4px;font-size:13px;color:#cbd5e1;cursor:pointer;list-style:none;-webkit-transition:background.12s,color.12s;-moz-transition:background.12s,color.12s;-o-transition:background.12s,color.12s;transition:background.12s,color.12s}.menu-nav-cat-link.jsx-34cfd3de62652eca:hover{background:rgba(255,255,255,.06);color:#fff}.menu-nav-sub-subs.jsx-34cfd3de62652eca{padding:2px 0 4px 14px;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.menu-nav-sub-link.jsx-34cfd3de62652eca{border:none;background:transparent;text-align:left;font:inherit;font-size:12px;color:#94a3b8;padding:5px 8px;-webkit-border-radius:4px;-moz-border-radius:4px;border-radius:4px;cursor:pointer;-webkit-transition:color.12s,background.12s;-moz-transition:color.12s,background.12s;-o-transition:color.12s,background.12s;transition:color.12s,background.12s}.menu-nav-sub-link.jsx-34cfd3de62652eca:hover{color:#fff;background:rgba(255,255,255,.05)}.menu-nav-hover-parent.jsx-34cfd3de62652eca{position:relative}.menu-nav-parent-row.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;width:100%}.menu-nav-parent-row.jsx-34cfd3de62652eca .menu-nav-link-btn.jsx-34cfd3de62652eca{-webkit-box-flex:1;-webkit-flex:1 1 auto;-moz-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0}.menu-nav-chevron-btn.jsx-34cfd3de62652eca{-webkit-box-flex:0;-webkit-flex:0 0 auto;-moz-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;margin-left:auto;width:36px;height:36px;display:-webkit-inline-box;display:-webkit-inline-flex;display:-moz-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;border:0;-webkit-border-radius:6px;-moz-border-radius:6px;border-radius:6px;background:transparent;color:#f3f3f3;cursor:pointer;-webkit-transition:-webkit-transform.22s ease,background-color.2s ease,color.2s ease;-moz-transition:-moz-transform.22s ease,background-color.2s ease,color.2s ease;-o-transition:-o-transform.22s ease,background-color.2s ease,color.2s ease;transition:-webkit-transform.22s ease,background-color.2s ease,color.2s ease;transition:-moz-transform.22s ease,background-color.2s ease,color.2s ease;transition:-o-transform.22s ease,background-color.2s ease,color.2s ease;transition:transform.22s ease,background-color.2s ease,color.2s ease}.menu-nav-chevron-btn.jsx-34cfd3de62652eca:hover{background:rgba(255,255,255,.1);color:var(--color-primary)}.menu-nav-chevron-btn.is-open.jsx-34cfd3de62652eca{-webkit-transform:rotate(90deg);-moz-transform:rotate(90deg);-ms-transform:rotate(90deg);-o-transform:rotate(90deg);transform:rotate(90deg)}.menu-nav-hover-children.jsx-34cfd3de62652eca{display:none;padding:4px 0 8px 12px;border-left:2px solid rgba(247,229,0,.3);margin-left:8px;margin-top:2px;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.menu-nav-hover-children.is-open.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex}.menu-nav-cta.jsx-34cfd3de62652eca{width:100%;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center}.menu-nav-spacer.jsx-34cfd3de62652eca{height:72px;width:100%}.cat-nav-spacer.jsx-34cfd3de62652eca{height:40px;width:100%}.cat-nav-bar.jsx-34cfd3de62652eca{position:fixed;top:72px;left:0;right:0;z-index:1100;background:#1e293b;border-bottom:1px solid#334155;overflow-x:auto;overflow-y:visible;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.35)transparent;-webkit-overflow-scrolling:touch}.cat-nav-bar.jsx-34cfd3de62652eca::-webkit-scrollbar{height:4px}.cat-nav-bar.jsx-34cfd3de62652eca::-webkit-scrollbar-track{background:transparent}.cat-nav-bar.jsx-34cfd3de62652eca::-webkit-scrollbar-thumb{background:rgba(255,255,255,.35);-webkit-border-radius:4px;-moz-border-radius:4px;border-radius:4px}.cat-nav-inner.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-moz-box-pack:center;-ms-flex-pack:center;justify-content:center;width:-webkit-max-content;width:-moz-max-content;width:max-content;min-width:100%;margin:0 auto;padding:0 16px;gap:0;white-space:nowrap}.cat-nav-item.jsx-34cfd3de62652eca{position:relative}.cat-nav-link.jsx-34cfd3de62652eca{display:block;padding:10px 14px;font-size:13px;font-weight:500;color:#e2e8f0;text-decoration:none;white-space:nowrap;-webkit-transition:color.12s,background.12s;-moz-transition:color.12s,background.12s;-o-transition:color.12s,background.12s;transition:color.12s,background.12s}.cat-nav-link.jsx-34cfd3de62652eca:hover{color:#fff;background:#334155}.cat-nav-dropdown.jsx-34cfd3de62652eca{position:absolute;top:100%;left:0;min-width:200px;background:#fff;border:1px solid#e2e8f0;-webkit-border-radius:6px;-moz-border-radius:6px;border-radius:6px;-webkit-box-shadow:0 8px 24px rgba(0,0,0,.12);-moz-box-shadow:0 8px 24px rgba(0,0,0,.12);box-shadow:0 8px 24px rgba(0,0,0,.12);z-index:1200;padding:6px 0}.cat-nav-item.jsx-34cfd3de62652eca:hover .cat-nav-dropdown.jsx-34cfd3de62652eca{display:block}.cat-nav-sub.jsx-34cfd3de62652eca{display:block;padding:8px 16px;font-size:13px;color:#374151;text-decoration:none;-webkit-transition:background.12s;-moz-transition:background.12s;-o-transition:background.12s;transition:background.12s}.cat-nav-sub.jsx-34cfd3de62652eca:hover{background:#f1f5f9;color:#1e40af}@media(max-width:767px){.menu-nav-header.jsx-34cfd3de62652eca{height:64px;padding:0 14px}.menu-nav-logo.jsx-34cfd3de62652eca,.menu-nav-logo-image.jsx-34cfd3de62652eca{height:34px;max-height:34px}.menu-nav-logo-text.jsx-34cfd3de62652eca{font-size:.95rem}.menu-nav-socials.jsx-34cfd3de62652eca{display:none}.menu-nav-spacer.jsx-34cfd3de62652eca{height:64px}.cat-nav-bar.jsx-34cfd3de62652eca{top:64px}.menu-nav-search-inline.is-open.jsx-34cfd3de62652eca{max-width:min(60vw,260px)}.menu-nav-search-input.jsx-34cfd3de62652eca{width:min(60vw,260px);min-width:140px}}.cart-drawer-overlay.jsx-34cfd3de62652eca{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:2000}.cart-drawer.jsx-34cfd3de62652eca{position:fixed;top:0;right:0;width:min(400px,90vw);height:100vh;background:#fff;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;-moz-box-orient:vertical;-moz-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-shadow:-8px 0 24px rgba(0,0,0,.15);-moz-box-shadow:-8px 0 24px rgba(0,0,0,.15);box-shadow:-8px 0 24px rgba(0,0,0,.15)}.cart-drawer-head.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;padding:18px 20px;border-bottom:1px solid#e5e7eb}.cart-drawer-head.jsx-34cfd3de62652eca h3.jsx-34cfd3de62652eca{margin:0;font-size:18px;color:#111827}.cart-drawer-close.jsx-34cfd3de62652eca{border:none;background:transparent;font-size:22px;cursor:pointer;color:#6b7280}.cart-drawer-body.jsx-34cfd3de62652eca{-webkit-box-flex:1;-webkit-flex:1;-moz-box-flex:1;-ms-flex:1;flex:1;overflow-y:auto;padding:16px 20px}.cart-empty.jsx-34cfd3de62652eca{color:#9ca3af;text-align:center;padding:40px 0}.cart-drawer-item.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid#f3f4f6}.cart-item-img.jsx-34cfd3de62652eca{width:50px;height:50px;-webkit-border-radius:8px;-moz-border-radius:8px;border-radius:8px;-o-object-fit:cover;object-fit:cover;background:#f3f4f6}.cart-item-info.jsx-34cfd3de62652eca{-webkit-box-flex:1;-webkit-flex:1;-moz-box-flex:1;-ms-flex:1;flex:1}.cart-item-info.jsx-34cfd3de62652eca strong.jsx-34cfd3de62652eca{display:block;font-size:13px;color:#111827;line-height:1.3}.cart-item-info.jsx-34cfd3de62652eca span.jsx-34cfd3de62652eca{font-size:12px;color:#6b7280}.cart-item-remove.jsx-34cfd3de62652eca{border:none;background:transparent;color:#dc2626;font-size:16px;cursor:pointer}.cart-drawer-footer.jsx-34cfd3de62652eca{padding:16px 20px;border-top:1px solid#e5e7eb}.cart-drawer-total.jsx-34cfd3de62652eca{display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;margin-bottom:12px;font-size:15px;color:#111827}.cart-checkout-btn.jsx-34cfd3de62652eca{display:block;text-align:center;padding:12px;-webkit-border-radius:8px;-moz-border-radius:8px;border-radius:8px;background:#111827;color:#fff;font-weight:700;font-size:14px;text-decoration:none}.cart-checkout-btn.jsx-34cfd3de62652eca:hover{background:#1f2937}"
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Navigation);


/***/ })

};
;