/* =========================================================
   RAGHAV VALUE MART
   PART 3C — HOMEPAGE FUNCTIONALITY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       NAVBAR SCROLL EFFECT
    ===================================================== */

    const navbar = document.getElementById("mainNavbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const mobileMenuBtn =
        document.getElementById("mobileMenuBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {

        mobileMenuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("open");

            const icon =
                mobileMenuBtn.querySelector("i");

            if (!icon) return;

            if (mobileMenu.classList.contains("open")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");

            } else {

                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");

            }

        });


        /* Close menu after clicking a link */

        mobileMenu
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener("click", () => {

                    mobileMenu.classList.remove("open");

                    const icon =
                        mobileMenuBtn.querySelector("i");

                    if (icon) {

                        icon.classList.remove("fa-times");
                        icon.classList.add("fa-bars");

                    }

                });

            });

    }


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", event => {

                const targetId =
                    link.getAttribute("href");

                if (!targetId || targetId === "#") {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });


    /* =====================================================
       MEGA SALE COUNTDOWN
    ===================================================== */

    const daysElement =
        document.getElementById("offerDays");

    const hoursElement =
        document.getElementById("offerHours");

    const minutesElement =
        document.getElementById("offerMinutes");

    const secondsElement =
        document.getElementById("offerSeconds");


    /*
       Keep the offer for 2 days from first visit.
       Saved in localStorage so refresh doesn't reset it.
    */

    const COUNTDOWN_KEY =
        "rvm_offer_end_time";


    let offerEndTime =
        localStorage.getItem(COUNTDOWN_KEY);


    if (!offerEndTime) {

        offerEndTime =
            Date.now() +
            (2 * 24 * 60 * 60 * 1000);

        localStorage.setItem(
            COUNTDOWN_KEY,
            offerEndTime
        );

    }


    offerEndTime =
        Number(offerEndTime);


    function updateCountdown() {

        const now = Date.now();

        let difference =
            offerEndTime - now;


        if (difference <= 0) {

            difference =
                2 * 24 * 60 * 60 * 1000;

            offerEndTime =
                Date.now() + difference;

            localStorage.setItem(
                COUNTDOWN_KEY,
                offerEndTime
            );

        }


        const days =
            Math.floor(
                difference /
                (1000 * 60 * 60 * 24)
            );


        const hours =
            Math.floor(
                (difference %
                (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
            );


        const minutes =
            Math.floor(
                (difference %
                (1000 * 60 * 60)) /
                (1000 * 60)
            );


        const seconds =
            Math.floor(
                (difference %
                (1000 * 60)) /
                1000
            );


        if (daysElement) {
            daysElement.textContent =
                String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent =
                String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent =
                String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent =
                String(seconds).padStart(2, "0");
        }

    }


    updateCountdown();

    setInterval(updateCountdown, 1000);


    /* =====================================================
       CATEGORY SHOWCASE
    ===================================================== */

    const categoryCards =
        document.querySelectorAll(
            ".category-showcase-card"
        );


    categoryCards.forEach(card => {

        card.addEventListener("click", () => {

            const category =
                card.dataset.homeCategory;


            /*
               Try to find the existing category
               system created in PART 2.
            */

            const categoryButtons =
                document.querySelectorAll(
                    ".category-chip"
                );


            let matchingButton = null;


            categoryButtons.forEach(button => {

                const text =
                    button.textContent
                        .trim()
                        .toLowerCase();

                if (
                    text ===
                    category.toLowerCase()
                ) {

                    matchingButton =
                        button;

                }

            });


            if (matchingButton) {

                matchingButton.click();

            }


            const productsSection =
                document.getElementById(
                    "productsSection"
                );


            if (productsSection) {

                productsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================================
       SEARCH BUTTON
    ===================================================== */

    const navSearchBtn =
        document.getElementById(
            "navSearchBtn"
        );


    if (navSearchBtn) {

        navSearchBtn.addEventListener(
            "click",
            () => {

                const searchInput =
                    document.getElementById(
                        "searchInput"
                    );


                const productsSection =
                    document.getElementById(
                        "productsSection"
                    );


                if (productsSection) {

                    productsSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }


                setTimeout(() => {

                    if (searchInput) {

                        searchInput.focus();

                    }

                }, 500);

            }
        );

    }


    /* =====================================================
       CART BUTTON
    ===================================================== */

    const cartNavBtn =
        document.getElementById(
            "cartNavBtn"
        );


    if (cartNavBtn) {

        cartNavBtn.addEventListener(
            "click",
            () => {

                /*
                   Compatible with multiple
                   possible cart drawer IDs.
                */

                const possibleCart =
                    document.querySelector(
                        "#cartDrawer, .cart-drawer"
                    );


                if (possibleCart) {

                    possibleCart.classList.add(
                        "active"
                    );

                    possibleCart.classList.add(
                        "open"
                    );

                    return;

                }


                /*
                   If cart.js exposes an
                   openCart function.
                */

                if (
                    typeof window.openCart ===
                    "function"
                ) {

                    window.openCart();

                }

            }
        );

    }


    /* =====================================================
       WISHLIST BUTTON
    ===================================================== */

    const wishlistNavBtn =
        document.getElementById(
            "wishlistNavBtn"
        );


    if (wishlistNavBtn) {

        wishlistNavBtn.addEventListener(
            "click",
            () => {

                /*
                   Find active wishlist products.
                */

                const wishlistItems =
                    document.querySelectorAll(
                        ".product-wishlist.active"
                    );


                if (
                    wishlistItems.length === 0
                ) {

                    showHomeToast(
                        "❤️ Your wishlist is empty"
                    );

                    return;

                }


                showHomeToast(
                    `❤️ ${wishlistItems.length} item(s) in wishlist`
                );

            }
        );

    }


    /* =====================================================
       TRENDING PRODUCTS
    ===================================================== */

    const trendingGrid =
        document.getElementById(
            "trendingGrid"
        );


    function renderTrendingProducts() {

        if (!trendingGrid) return;


        /*
           Use global product data if
           products.js exposes it.
        */

        let sourceProducts = [];


        if (
            Array.isArray(window.products)
        ) {

            sourceProducts =
                window.products;

        } else if (
            Array.isArray(window.productData)
        ) {

            sourceProducts =
                window.productData;

        }


        /*
           If product database exists,
           use first 4 products.
        */

        if (sourceProducts.length > 0) {

            const trendingProducts =
                sourceProducts.slice(0, 4);


            trendingGrid.innerHTML =
                trendingProducts
                    .map(product =>
                        createTrendingCard(product)
                    )
                    .join("");

            return;

        }


        /*
           Fallback demo cards
        */

        trendingGrid.innerHTML = `
        
            <div class="trend-placeholder">
                🔥
                <strong>Trending Products</strong>
                <span>Explore our latest products</span>
            </div>

            <div class="trend-placeholder">
                ⭐
                <strong>Best Sellers</strong>
                <span>Most loved by customers</span>
            </div>

            <div class="trend-placeholder">
                ⚡
                <strong>Flash Deals</strong>
                <span>Limited time offers</span>
            </div>

            <div class="trend-placeholder">
                🛍️
                <strong>New Arrivals</strong>
                <span>Fresh products every week</span>
            </div>
        
        `;

    }


    function createTrendingCard(product) {

        const id =
            product.id ?? "";


        const title =
            product.name ??
            product.title ??
            "Premium Product";


        const image =
            product.image ??
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80";


        const price =
            product.price ??
            999;


        return `

            <article class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${image}"
                        alt="${title}"
                        class="product-image"
                        loading="lazy"
                    >

                    <span class="product-badge">
                        TRENDING
                    </span>

                </div>


                <div class="product-card-body">

                    <div class="product-category">
                        Trending
                    </div>

                    <h3 class="product-title">
                        ${title}
                    </h3>

                    <div class="product-price-row">

                        <span class="product-price">
                            ₹${Number(price).toLocaleString("en-IN")}
                        </span>

                    </div>

                    <button
                        class="add-to-cart-btn"
                        data-product-id="${id}"
                    >

                        <i class="fas fa-shopping-bag"></i>

                        Add to Cart

                    </button>

                </div>

            </article>

        `;

    }


    renderTrendingProducts();


    /* =====================================================
       TRENDING EXPLORE BUTTON
    ===================================================== */

    const trendingViewAll =
        document.getElementById(
            "trendingViewAll"
        );


    if (trendingViewAll) {

        trendingViewAll.addEventListener(
            "click",
            () => {

                const productsSection =
                    document.getElementById(
                        "productsSection"
                    );


                if (productsSection) {

                    productsSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }


    /* =====================================================
       HOME TOAST
    ===================================================== */

    function showHomeToast(message) {

        let toast =
            document.getElementById(
                "homeToast"
            );


        if (!toast) {

            toast =
                document.createElement(
                    "div"
                );

            toast.id =
                "homeToast";

            toast.style.position =
                "fixed";

            toast.style.left =
                "50%";

            toast.style.bottom =
                "30px";

            toast.style.transform =
                "translateX(-50%) translateY(20px)";

            toast.style.zIndex =
                "99999";

            toast.style.padding =
                "13px 20px";

            toast.style.borderRadius =
                "50px";

            toast.style.background =
                "#0b1f3a";

            toast.style.color =
                "#fff";

            toast.style.fontSize =
                "12px";

            toast.style.fontWeight =
                "800";

            toast.style.boxShadow =
                "0 15px 40px rgba(0,0,0,.2)";

            toast.style.opacity =
                "0";

            toast.style.transition =
                ".3s ease";

            document.body.appendChild(
                toast
            );

        }


        toast.textContent =
            message;


        requestAnimationFrame(() => {

            toast.style.opacity =
                "1";

            toast.style.transform =
                "translateX(-50%) translateY(0)";

        });


        clearTimeout(
            toast._timer
        );


        toast._timer =
            setTimeout(() => {

                toast.style.opacity =
                    "0";

                toast.style.transform =
                    "translateX(-50%) translateY(20px)";

            }, 2200);

    }


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".category-showcase-card, " +
            ".mega-offer-section, " +
            ".trending-section"
        );


    if (
        "IntersectionObserver" in window
    ) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "home-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: .12
                }
            );


        revealElements.forEach(element => {

            element.classList.add(
                "home-reveal"
            );

            observer.observe(element);

        });

    }


    /* =====================================================
       ACTIVE NAV LINK
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );


    const navLinks =
        document.querySelectorAll(
            ".desktop-nav .nav-link"
        );


    if (
        sections.length &&
        navLinks.length &&
        "IntersectionObserver" in window
    ) {

        const sectionObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            !entry.isIntersecting
                        ) {
                            return;
                        }


                        const id =
                            entry.target.id;


                        navLinks.forEach(link => {

                            link.classList.remove(
                                "active"
                            );


                            if (
                                link.getAttribute(
                                    "href"
                                ) === `#${id}`
                            ) {

                                link.classList.add(
                                    "active"
                                );

                            }

                        });

                    });

                },
                {
                    rootMargin:
                        "-30% 0px -60% 0px"
                }
            );


        sections.forEach(section => {

            sectionObserver.observe(
                section
            );

        });

    }


    /* =====================================================
       CONSOLE STATUS
    ===================================================== */

    console.log(
        "%c RAGHAV VALUE MART ",
        "background:#ff7a00;color:#fff;font-size:16px;font-weight:bold;padding:8px 14px;border-radius:8px;"
    );

    console.log(
        "Premium homepage system loaded successfully."
    );

});